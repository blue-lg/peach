/* `confirmModal` 的实现：一次写操作落库前的确认，BoardUI Modal（`ModalFrame` + `ModalHeader`）加 Button。
 *
 * 接口与调用约定在 `ui-kit/modal.ts`；本模块装载时登记进去，壳与 React 页面调的是同一份。
 * 不可撤销的确认读作 alertdialog，焦点先落在取消上；按住确认的主键要按满两秒才执行。
 * `choices` 是同一件事的几种范围，每种一行说明加一个按钮，取消留在底栏。
 * 写入期间点中的那个键进忙态，其余键标 `aria-disabled`，Escape 与点空处都不关；失败时原因留在原位等重试。 */
import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/components/base/buttons/button';
import { t } from '../../i18n';
import { attachHoldToConfirm } from '../../ui-kit/hold-to-confirm';
import { provideConfirmModal, type ConfirmModalOptions, type ConfirmModalResult } from '../../ui-kit/modal';
import { playUiSound } from '../../ui-kit/sounds';
import { busyProps } from '../settings/busy-props';
import { mountModal } from './form-modal';
import { ModalFrame, ModalHeader, useModalExit } from './modal-frame';
import { Note } from './note';
import { useOverlayScrollbar } from './overlay-scrollbar';

interface Action { key?: string; label: string; description?: string; danger: boolean; hold: boolean; run: (() => unknown) | null }

function ActionButton({ action, busy, blocked, onRun }: {
  action: Action; busy: boolean; blocked: boolean; onRun(): void;
}) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => action.hold && button.current ? attachHoldToConfirm(button.current) : undefined, [action.hold]);
  return <Button ref={button} variant={action.danger ? 'danger' : 'primary'} className="shrink-0"
    data-modal-confirm={action.key ?? ''} {...busyProps(busy)}
    aria-disabled={blocked || busy || undefined} onClick={onRun}>
    {action.hold ? t('shell:holdToConfirm.label', { action: action.label }) : action.label}
  </Button>;
}

export function ConfirmDialog({ options, portal, close }: {
  options: ConfirmModalOptions; portal: Element; close(result: ConfirmModalResult): void;
}) {
  const { title, body, items = [], confirmLabel, cancelLabel = t('shell:shared.cancel'), onConfirm = null,
    danger = false, holdToConfirm = false, choices = [] } = options;
  const outcome = useRef<ConfirmModalResult>({ confirmed: false });
  const modal = useModalExit(() => close(outcome.current));
  const [running, setRunning] = useState<number | null>(null);
  const pending = useRef(false);
  const [failure, setFailure] = useState('');
  const bodyId = useId();
  const actions: Action[] = choices.length
    ? choices.map(choice => ({ key: choice.key, label: choice.label, description: choice.description,
      danger: Boolean(choice.danger), hold: Boolean(choice.holdToConfirm), run: choice.onConfirm }))
    : [{ label: confirmLabel, danger, hold: holdToConfirm, run: onConfirm }];
  const closable = !danger && !holdToConfirm && !choices.length;
  const finish = (result: ConfirmModalResult) => { outcome.current = result; modal.dismiss() };
  const dismiss = () => { if (!pending.current) finish({ confirmed: false }) };
  const panel = useRef<HTMLDivElement>(null);
  const scroller = useOverlayScrollbar<HTMLDivElement>();
  const list = useOverlayScrollbar<HTMLUListElement>();
  useEffect(() => {
    playUiSound('pop');
    panel.current?.querySelector<HTMLElement>(danger ? '[data-modal-cancel]' : '[data-modal-confirm]')?.focus();
  }, [danger]);
  const run = async (index: number) => {
    const action = actions[index]!;
    if (pending.current || !modal.isOpen) return;
    if (!action.run) { finish({ confirmed: true }); return }
    setFailure('');
    pending.current = true;
    setRunning(index);
    try {
      finish({ confirmed: true, result: await action.run(), ...(action.key ? { choice: action.key } : {}) });
    } catch (error) {
      setFailure(error instanceof Error && error.message ? error.message : t('shell:confirmModal.actionFailed'));
    } finally {
      pending.current = false;
      setRunning(null);
    }
  };
  const button = (index: number) => <ActionButton key={index} action={actions[index]!} busy={running === index}
    blocked={running !== null && running !== index} onRun={() => { void run(index) }} />;
  return <ModalFrame isOpen={modal.isOpen} onExited={modal.exited} width="form" surfaceClassName="peach-react"
    role={danger ? 'alertdialog' : 'dialog'} describedBy={bodyId} portalContainer={portal}
    surfaceData={{ 'data-confirm-modal': '', 'data-modal-choices': choices.length ? '' : undefined }}
    onOpenChange={open => { if (!open) dismiss() }}
    shouldCloseOnInteractOutside={() => !pending.current}>
    <div ref={panel} className="flex min-h-0 min-w-0 flex-col">
      <ModalHeader title={title} {...(closable ? { onClose: dismiss, closeDisabled: running !== null } : {})} />
      <div ref={scroller} data-modal-body="footer" data-modal-content="" className="flex min-h-0 flex-col gap-3 overflow-y-auto text-body-regular text-text-secondary">
        <p id={bodyId} className="whitespace-pre-line wrap-anywhere">{body}</p>
        {items.length ? <ul ref={list} aria-label={t('shell:confirmModal.selectedItems')} tabIndex={0}
          className="max-h-80 min-w-0 list-disc overflow-auto overscroll-contain py-1 pr-4 pl-5 wrap-anywhere outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring">
          {items.map((text, index) => <li key={index} className="py-1">{text}</li>)}
        </ul> : null}
        {choices.length ? <div className="flex flex-col gap-4">
          {actions.map((action, index) => <div key={action.key} data-modal-choice=""
            className="flex items-center justify-between gap-4 max-[600px]:flex-col max-[600px]:items-stretch max-[600px]:gap-2">
            <p className="min-w-0 flex-1 wrap-anywhere">{action.description}</p>
            {button(index)}
          </div>)}
        </div> : null}
        <div data-modal-error="">{failure ? <Note tone="error">{failure}</Note> : null}</div>
      </div>
      <footer data-modal-footer={choices.length ? 'choices' : 'actions'} data-copy-interact="">
        <Button variant="secondary" data-modal-cancel="" aria-disabled={running !== null || undefined}
          onClick={dismiss}>{cancelLabel}</Button>
        {choices.length ? null : button(0)}
      </footer>
    </div>
  </ModalFrame>;
}

/** 弹出确认框；关掉（取消、Escape、点空处或确认成功）且退场走完后兑现。 */
export function confirmModal(options: ConfirmModalOptions): Promise<ConfirmModalResult> {
  return mountModal<ConfirmModalResult>((close, portal) => <ConfirmDialog options={options} portal={portal} close={close} />);
}

provideConfirmModal(confirmModal);
