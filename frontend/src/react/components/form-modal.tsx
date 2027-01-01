/* 要填一份表再提交的弹层：BoardUI Modal（`ModalFrame` + `ModalHeader`）加一行取消与主按钮。
 *
 * 提交时主按钮进忙态，期间取消、关闭键、Escape 与点空处都不关；`onConfirm` 抛错时弹层留着，
 * 原因写在字段下面等重试。弹层收起、退场动画走完才回调 `onClose`，焦点由 React Aria 还给触发它的控件。
 *
 * 壳里那几处（播放列表、批量设地区）没有自己的 React 树，用 `mountModal` 临时挂一棵：
 * 从舞台这类已打开的原生 dialog 里打开时挂进它的顶层，否则挂到 `body`。 */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { UNSAFE_PortalProvider } from 'react-aria';
import { Button } from '@/components/base/buttons/button';
import { t } from '../../i18n';
import { playUiSound } from '../../ui-kit/sounds';
import { InterfaceLocale } from '../interface-locale';
import { Providers } from '../providers';
import { busyProps } from '../settings/busy-props';
import { ModalFrame, ModalHeader, useModalExit } from './modal-frame';
import { Note } from './note';
import { overlayHost } from './overlay-host';
import { useOverlayScrollbar } from './overlay-scrollbar';

export interface FormModalResult<T> { confirmed: boolean; result?: T }

/** `focusField` 时打开就落在第一个可输入字段上；默认落在主按钮上，手机上不弹键盘。 */
const FIRST_FIELD = 'input:not([type="checkbox"],[type="radio"],[type="file"],[type="hidden"],[type="range"]),textarea';

export function FormModal<T = unknown>({ title, description, confirmLabel, cancelLabel = t('shell:shared.cancel'),
  confirmDisabled = false, danger = false, backdropCloses = true, focusField = false, validate, onConfirm, onClose, footer,
  surfaceData, portalContainer, children }: {
  title: ReactNode;
  description?: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  confirmDisabled?: boolean;
  /** 撤不回的写入（合并档案）用危险样式。 */
  danger?: boolean;
  /** 表单长、填了一半点空处就丢的，传 false；传函数则每次点空处问一次（没改动才关）。 */
  backdropCloses?: boolean | (() => boolean);
  /** 只填一个名字就提交的小表单传 true：打开即聚焦输入框。 */
  focusField?: boolean;
  /** 提交前的本地校验：返回 false 时不进忙态，由字段自己标出哪里不对。 */
  validate?(): boolean;
  onConfirm?(): T | Promise<T>;
  onClose(result: FormModalResult<T>): void;
  /** 底栏主按钮左侧的附加动作。 */
  footer?(state: { busy: boolean; dismiss(): void }): ReactNode;
  surfaceData?: Record<`data-${string}`, string | undefined>;
  portalContainer?: Element;
  children?: ReactNode;
}) {
  const outcome = useRef<FormModalResult<T>>({ confirmed: false });
  const modal = useModalExit(() => onClose(outcome.current));
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const [failure, setFailure] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const confirm = useRef<HTMLButtonElement>(null);
  const body = useOverlayScrollbar<HTMLDivElement>();
  const finish = (result: FormModalResult<T>) => { outcome.current = result; modal.dismiss() };
  const dismiss = () => { if (!pending.current) finish({ confirmed: false }) };
  useEffect(() => {
    playUiSound('pop');
    const field = focusField ? form.current?.querySelector<HTMLElement>(`[data-modal-fields] :is(${FIRST_FIELD})`) : null;
    (field ?? confirm.current)?.focus();
  }, []);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (pending.current || confirmDisabled || !modal.isOpen) return;
    if (validate && !validate()) return;
    if (!onConfirm) { finish({ confirmed: true }); return }
    setFailure('');
    pending.current = true;
    setBusy(true);
    try {
      finish({ confirmed: true, result: await onConfirm() });
    } catch (error) {
      setFailure(error instanceof Error && error.message ? error.message : t('shell:confirmModal.actionFailed'));
    } finally {
      pending.current = false;
      setBusy(false);
    }
  };
  return <ModalFrame isOpen={modal.isOpen} onExited={modal.exited} width="form" surfaceClassName="peach-react"
    surfaceData={{ ...surfaceData, 'data-form-modal': '' }} portalContainer={portalContainer}
    onOpenChange={open => { if (!open) dismiss() }}
    shouldCloseOnInteractOutside={() => !pending.current && (typeof backdropCloses === 'function' ? backdropCloses() : backdropCloses)}>
    <form ref={form} noValidate className="flex min-h-0 min-w-0 flex-col" onSubmit={event => { void submit(event) }}>
      <ModalHeader title={title} description={description} onClose={dismiss} closeDisabled={busy} />
      <div ref={body} data-modal-body="footer" data-modal-content="" className="flex min-h-0 flex-col gap-3 overflow-y-auto text-body-regular text-text-secondary">
        <div data-modal-fields="" className="flex min-w-0 flex-col gap-3.5">{children}</div>
        <div data-modal-error="">{failure ? <Note tone="error">{failure}</Note> : null}</div>
      </div>
      <footer data-modal-footer="actions">
        <Button variant="secondary" data-modal-cancel="" disabled={busy} onClick={dismiss}>{cancelLabel}</Button>
        {footer?.({ busy, dismiss })}
        <Button ref={confirm} type="submit" variant={danger ? 'danger' : 'primary'} data-modal-confirm=""
          disabled={confirmDisabled} {...busyProps(busy)}>{confirmLabel}</Button>
      </footer>
    </form>
  </ModalFrame>;
}

/** 壳里没有 React 树的地方临时挂一个弹层，`close` 之后卸掉，Promise 带回结果。 */
export function mountModal<R>(render: (close: (value: R) => void, portal: HTMLElement) => ReactNode): Promise<R> {
  const trigger = document.activeElement;
  const portal = overlayHost(trigger);
  const host = document.createElement('div');
  host.className = 'peach-react';
  host.hidden = true;
  portal.append(host);
  const root = createRoot(host);
  return new Promise(resolve => {
    let closed = false;
    const close = (value: R) => {
      if (closed) return;
      closed = true;
      root.unmount();
      host.remove();
      const focused = document.activeElement;
      if (trigger instanceof HTMLElement && trigger.isConnected && (!focused || focused === document.body)) trigger.focus();
      resolve(value);
    };
    root.render(<InterfaceLocale><Providers><UNSAFE_PortalProvider getContainer={() => portal}>
      {render(close, portal)}
    </UNSAFE_PortalProvider></Providers></InterfaceLocale>);
  });
}
