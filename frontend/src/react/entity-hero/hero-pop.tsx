/* 资料卡上那几枚浮层：别名与标签的「+N」，以及订阅新作的说明。
 *
 * 「+N」走 React Aria 的非模态 Popover，说明走 Board 的 Tooltip：两者都挂到 body 上，不被资料卡的
 * `overflow:hidden` 裁掉，也不被卡底同台艺人那条压住；贴锚点下方 8px，下面放不下翻到上方，左右
 * 夹在视口内 8px。页面滚动时 Popover 自己收起。 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Popover, Switch, TooltipTriggerStateContext } from 'react-aria-components';

import { Tooltip } from '@/components/base/tooltip/tooltip';
import { Glyph } from './glyph';
import { t } from '../../i18n';

/** 「+N」和它的浮层。
 *
 *  指针悬停或键盘聚焦就出，指针挪到浮层上读名字时不收；点一下钉住（触屏只有这一条路），
 *  再点、点别处或 Escape 收起。 */
export function MorePop({ id, rest, label, heading, hook, children }: {
  id: string;
  rest: number;
  /** 按钮给读屏的名字：「另外 N 个别名」。 */
  label: string;
  /** 浮层标题：「7 个别名」。 */
  heading: string;
  /** 按钮自己的样式钩子：`alias`／`fact`。 */
  hook: 'alias' | 'fact';
  children: ReactNode;
}) {
  const more = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const closing = useRef(0);

  const hide = () => {
    clearTimeout(closing.current);
    pinned.current = false;
    setOpen(false);
  };
  const show = () => {
    clearTimeout(closing.current);
    setOpen(true);
  };
  const later = () => {
    clearTimeout(closing.current);
    closing.current = window.setTimeout(() => {
      if (!pinned.current && !more.current?.matches(':hover,:focus-visible') && !pop.current?.matches(':hover')) hide();
    }, 150);
  };
  // 点在按钮和浮层以外的地方就收。
  useEffect(() => {
    if (!open) return undefined;
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!more.current?.contains(target) && !pop.current?.contains(target)) hide();
    };
    addEventListener('pointerdown', outside, true);
    return () => removeEventListener('pointerdown', outside, true);
  }, [open]);
  useEffect(() => () => clearTimeout(closing.current), []);

  return (
    <>
      <button ref={more} type="button" data-hero-more={hook} aria-expanded={open} aria-controls={open ? id : undefined}
        aria-label={label}
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') show() }}
        onPointerLeave={later}
        onFocus={() => { if (more.current?.matches(':focus-visible')) show() }}
        onBlur={later}
        onClick={() => { if (pinned.current) hide(); else { show(); pinned.current = true } }}
        onKeyDown={(event) => { if (event.key === 'Escape' && open) { event.preventDefault(); hide() } }}>
        +{rest}
      </button>
      <Popover triggerRef={more} isOpen={open} onOpenChange={(next) => { if (!next) hide() }} isNonModal
        placement="bottom start" offset={8} containerPadding={8} className="peach-react">
        <div ref={pop} id={id} role="group" aria-label={heading} data-hero-pop=""
          onPointerEnter={() => clearTimeout(closing.current)} onPointerLeave={later}>
          <p data-hero-pop-head="">{heading}</p>
          {children}
        </div>
      </Popover>
    </>
  );
}

/** 「订阅新作」开关：React Aria 的 Switch 画成一枚 RSS 图标，说明浮层悬停和键盘聚焦都出。
 *
 *  Escape 只收起这一次；指针离开或焦点移走后，下一次悬停照常出现。写回中开关标成忙且不接受拨动，
 *  仍留在 Tab 序列里。 */
export function FeedSwitch({ following, busy, onToggle, tip }: {
  following: boolean;
  busy: boolean;
  onToggle(on: boolean): void;
  tip: string;
}) {
  const label = useRef<HTMLLabelElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const dismissed = useRef(false);

  const showTip = () => { if (!dismissed.current) setOpen(true) };
  const restore = () => { dismissed.current = false; setOpen(false) };
  // Switch 不把 aria-busy／aria-disabled 交给 input；开关音效靠 aria-disabled 认出这一下没拨动。
  useEffect(() => {
    const node = input.current;
    if (!node) return;
    if (busy) {
      node.setAttribute('aria-busy', 'true');
      node.setAttribute('aria-disabled', 'true');
    } else {
      node.removeAttribute('aria-busy');
      node.removeAttribute('aria-disabled');
    }
  }, [busy]);

  return (
    <>
      <Switch ref={label} inputRef={input} data-entry-feed="" aria-label={t('catalog:entityHero.subscribeNewReleases')}
        aria-describedby={open ? 'entityFeedTip' : undefined} isSelected={following} isReadOnly={busy}
        onChange={(on) => { if (!busy) onToggle(on) }}
        onHoverStart={showTip}
        onHoverEnd={() => { if (!input.current?.matches(':focus-visible')) restore() }}
        onKeyDown={(event) => { if (event.key === 'Escape') { dismissed.current = true; setOpen(false) } }}
        onFocus={() => { if (input.current?.matches(':focus-visible')) showTip() }}
        onBlur={restore}>
        <Glyph name="rss" />
      </Switch>
      {/* 没有 TooltipTrigger 包着时，React Aria 的 Tooltip 内层只从这份上下文读开合状态。 */}
      <TooltipTriggerStateContext.Provider value={{ isOpen: open, shouldSkipAnimation: false, open: showTip, close: () => setOpen(false) }}>
        <Tooltip triggerRef={label} placement="bottom" offset={8} containerPadding={8} data-entry-feed-tip="">
          <span id="entityFeedTip">{tip}</span>
        </Tooltip>
      </TooltipTriggerStateContext.Provider>
    </>
  );
}
