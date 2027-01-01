import { cx } from '@/utils/cx';
/* 页面分区 Tabs：中性填充选中态，支持方向键与窄屏横向滚动。 */
import { useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { PillTabList } from './pill-tabs';

import { spriteGlyph } from './sprite-glyph';
import { useHorizontalScroller } from './use-horizontal-scroller';
import type { useSidebarReorder } from '../sidebar/use-sidebar-reorder';
import type { NavigationGroup } from '../../navigation-order';

export interface BoardTab<V extends string> {
  value: V;
  label: string;
  /** 遗留雪碧图里的字形名，只在它指向对象（厂牌、事务所、本地、订阅源）时给。 */
  symbol?: string;
  badge?: ReactNode;
}

export interface BoardTabsProps<V extends string> {
  tabs: readonly BoardTab<V>[];
  value: V;
  label: string;
  onChange(value: V): void;
  className?: string;
  itemClassName?: string;
  orientation?: 'horizontal' | 'vertical';
  disabled?: boolean;
  panelPrefix?: string;
  sectionItems?: boolean;
  listRef?: RefObject<HTMLDivElement | null>;
  reorder?: ReturnType<typeof useSidebarReorder>;
  orderGroup?: NavigationGroup;
  /** 按下页签时不抢走别处的焦点（搜索框里切范围，输入框要留着焦点）。 */
  keepFocus?: boolean;
  /** 页签条上额外的 data 属性，给所在场景的样式定位。 */
  attrs?: Record<`data-${string}`, string>;
}

type Reorder = ReturnType<typeof useSidebarReorder>;

export type SortableTabProps = Partial<ReturnType<Reorder['bindings']>> & {
  'data-dragging'?: string;
  style?: CSSProperties;
  'aria-keyshortcuts'?: string;
};

/** 可拖动排序的一枚页签：拖动中的标记、拖起那一枚的位置变量、其余几枚让位的位移与延迟、Alt+方向键的说明，
 *  以及拖动和键盘排序的事件。`prefix` 是位置变量的前缀，对应各自样式表里拖起那一枚的定位规则。
 *  `BoardTabs` 与几处自排外观的导航（设置抽屉、快捷入口、管理条）共用这一份。 */
export function sortableTabProps(reorder: Reorder | undefined, key: string, axis: 'x' | 'y', prefix = 'navigation'): SortableTabProps {
  if (!reorder) return {};
  const bounds = reorder.picked?.bounds;
  const nudge = reorder.nudge(key);
  return {
    'data-dragging': reorder.picked?.key === key ? '' : undefined,
    style: {
      [`--${prefix}-picked-left`]: `${bounds?.left || 0}px`,
      [`--${prefix}-picked-top`]: `${bounds?.top || 0}px`,
      [`--${prefix}-picked-width`]: `${bounds?.width || 0}px`,
      [`--${prefix}-picked-offset`]: `${reorder.picked?.offset || 0}px`,
      '--sidebar-nudge': `${nudge?.distance || 0}px`,
      '--sidebar-delay': `${nudge?.delay || 0}ms`,
    } as CSSProperties,
    'aria-keyshortcuts': axis === 'y' ? 'Alt+ArrowUp Alt+ArrowDown' : 'Alt+ArrowLeft Alt+ArrowRight',
    ...reorder.bindings(key),
  };
}

/** 页签之间的方向键：沿排列方向移到下一枚、上一枚，到头绕回；Home、End 到两端。`both` 两个轴都认，
 *  给窄屏会从竖排改成横排的那几处。Alt 组合留给排序。返回要去的下标，不归页签管的键返回 -1。 */
export function tabKeyTarget(event: KeyboardEvent, at: number, count: number, axis: 'x' | 'y' | 'both'): number {
  if (!count || event.altKey || event.ctrlKey || event.metaKey) return -1;
  const forward = axis === 'x' ? ['ArrowRight'] : axis === 'y' ? ['ArrowDown'] : ['ArrowRight', 'ArrowDown'];
  const backward = axis === 'x' ? ['ArrowLeft'] : axis === 'y' ? ['ArrowUp'] : ['ArrowLeft', 'ArrowUp'];
  if (event.key === 'Home') return 0;
  if (event.key === 'End') return count - 1;
  if (forward.includes(event.key)) return (at + 1 + count) % count;
  if (backward.includes(event.key)) return (at - 1 + count) % count;
  return -1;
}

/** 窄屏这一排横着滚：当前那一枚落在可见区外时把这一排挪到它露全，只动这一排，不动页面。 */
export function revealInRow(row: HTMLElement | null | undefined, item: HTMLElement | null | undefined) {
  if (!row || !item || !item.offsetWidth) return;
  const left = item.offsetLeft, right = left + item.offsetWidth;
  if (left < row.scrollLeft) row.scrollLeft = left;
  else if (right > row.scrollLeft + row.clientWidth) row.scrollLeft = right - row.clientWidth;
}

const keepFocusDown = (event: MouseEvent) => event.preventDefault();


const TAB = 'relative flex flex-none cursor-pointer items-center whitespace-nowrap rounded-md'
  + ' px-3 py-2 text-body-regular text-text-secondary outline-none'
  + ' focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-border-focus-ring'
  + ' hover:text-text-primary aria-selected:bg-background-tertiary-default aria-selected:text-text-primary'
  + ' max-board-narrow:px-2.25 max-board-narrow:text-body-2-regular';

export function BoardNavLinks<V extends string>({ tabs, value, label, hrefFor, onChange }: {
  tabs: readonly BoardTab<V>[]; value: V; label: string; hrefFor(value: V): string; onChange(value: V): void;
}) {
  const list = useRef<HTMLDivElement>(null);
  const scrollRef = useHorizontalScroller(list, true);
  useLayoutEffect(() => {
    revealInRow(list.current, list.current?.querySelector<HTMLElement>('[aria-current="page"]'));
  }, [value]);
  return <nav aria-label={label} className="mb-5.5">
    <PillTabList ref={scrollRef} data-board-tab-list="" data-pill-nav="" className="relative flex gap-1 overflow-x-auto max-board-narrow:gap-0">
      {tabs.map(tab => {
        const Glyph = tab.symbol ? spriteGlyph(tab.symbol) : null;
        const current = tab.value === value;
        return <a key={tab.value} data-tab={tab.value} href={hrefFor(tab.value)} aria-current={current ? 'page' : undefined}
          data-pill-selected={current ? '' : undefined} data-pill-variant="gray"
          className={cx(TAB, 'no-underline aria-[current=page]:bg-background-tertiary-default aria-[current=page]:text-text-primary')}
          onClick={event => {
            if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
            event.preventDefault(); if (!current) onChange(tab.value);
          }}>
          {Glyph ? <Glyph className="mr-1.5 size-(--icon-inline)" aria-hidden="true" /> : null}
          {tab.label}{tab.badge}
        </a>;
      })}
    </PillTabList>
  </nav>;
}

export function BoardTabs<V extends string>(
  { tabs, value, label, onChange, className = 'mb-5.5', itemClassName = TAB, orientation = 'horizontal',
    disabled = false, panelPrefix, sectionItems, listRef, reorder, orderGroup, keepFocus = false, attrs }: BoardTabsProps<V>,
) {
  const ownList = useRef<HTMLDivElement>(null);
  const list = listRef ?? ownList;
  const scrollRef = useHorizontalScroller(list, orientation === 'horizontal');

  useLayoutEffect(() => {
    revealInRow(list.current, list.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]'));
  }, [value]);

  /* 沿页签排列方向移动，另一轴留给页面滚动。焦点移动时同步切换对应地址。 */
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const focused = (event.target as HTMLElement).closest<HTMLElement>('[data-tab]')?.dataset.tab ?? value;
    const next = tabKeyTarget(event, tabs.findIndex((tab) => tab.value === focused), tabs.length, orientation === 'vertical' ? 'y' : 'x');
    if (next < 0) return;
    event.preventDefault();
    const target = tabs[next];
    list.current?.querySelector<HTMLElement>(`[data-tab="${target.value}"]`)?.focus();
    if (target.value !== value) onChange(target.value);
  };

  return (
    <PillTabList ref={scrollRef} role="tablist" aria-label={label} aria-orientation={orientation} {...attrs}
      data-board-tab-list="" data-pill-nav="" data-section-items={sectionItems ? '' : undefined}
      data-navigation-order={orderGroup} data-navigation-axis={orientation === 'vertical' ? 'y' : 'x'}
      data-reordering={reorder?.picked ? '' : undefined} onClickCapture={reorder?.clickCapture} onKeyDown={onKeyDown}
      className={cx('relative flex flex-none gap-1', orientation === 'vertical' ? 'flex-col items-stretch' : 'overflow-x-auto max-board-narrow:gap-0', className)}>
      {tabs.map((tab) => {
        const Glyph = tab.symbol ? spriteGlyph(tab.symbol) : null;
        const selected = tab.value === value;
        return (
          <button key={tab.value} type="button" role="tab" data-tab={tab.value} aria-selected={selected}
            id={panelPrefix ? `${panelPrefix}-tab-${tab.value}` : undefined}
            aria-controls={panelPrefix ? `${panelPrefix}-panel-${tab.value}` : undefined}
            aria-label={tab.label} disabled={disabled} data-disabled={disabled ? '' : undefined}
            data-pill-selected={selected ? '' : undefined} data-pill-variant="gray"
            {...sortableTabProps(reorder, tab.value, orientation === 'vertical' ? 'y' : 'x')}
            tabIndex={selected ? 0 : -1} className={itemClassName}
            onMouseDown={keepFocus ? keepFocusDown : undefined}
            onClick={() => { if (!selected) onChange(tab.value) }}>
            {Glyph ? <Glyph className="mr-1.5 size-(--icon-inline)" /> : null}
            {tab.label}
            {tab.badge}
          </button>
        );
      })}
      {reorder?.hint ? <span data-navigation-drop-line="" aria-hidden="true"
        style={{ '--navigation-line': `${reorder.linePosition}px` } as CSSProperties}><span /></span> : null}
    </PillTabList>
  );
}
