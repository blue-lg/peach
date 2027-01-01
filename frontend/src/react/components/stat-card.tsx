/* 管理区读数卡的排法与可点宿主。卡面只有一种：`SnapshotStat`，即 Board UI StatCards 的
 * footer 档（大图标块、名字、大数、卡底说明条）。统计页的页签、数据管理的入口也用这张卡面，
 * 可点与选中由外面那层宿主负责，不再各自长一种卡。 */
import type { ReactNode } from 'react';
import { Button as AriaButton } from 'react-aria-components';

import { cardClass } from './card';

/** 一排读数卡：四张一排，窄屏折成两张一排。宿主可能是 `TabList`，所以类名也单独给一份。 */
export const STAT_STRIP = 'inline-grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4';

/** 一排六张读数卡：宽屏一排，中等宽度三张一排，窄屏两张一排。关注管理顶上那一排是四张关注
 *  读数加两张 JAV 订阅读数；放进四列那一档会折成四加二，后两张孤零零挂在第二行。 */
export const STAT_STRIP_SIX = 'inline-grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6';

/** 一排五张读数卡（数据管理的待处理入口）：窄一档起两张一排，手机上也是两张，和四张那排一致；
 *  数据管理首屏骨架用的也是这一串。 */
export const STAT_STRIP_FIVE = 'inline-grid w-full grid-cols-5 gap-3 sm:gap-4 max-plain-stat-pair:grid-cols-2';

/** 可点读数卡的宿主（页签、入口按钮）：悬停、焦点环与选中描边画在宿主上，里面放 `SnapshotStat`，
 *  宿主要同时带 `data-stat-host`，卡面底色才让给宿主（`../styles.css`）。 */
export function statHostClass({ selectable = false }: { selectable?: boolean } = {}) {
  return cardClass({ padding: 'none', radius: 'plain', interactive: true, selectable, className: 'block h-full text-left' });
}

/** 整张可按的读数卡宿主（入口、跳到本页明细）。里面放 `SnapshotStat`；去别的页用 `<a>` 加
 *  `statHostClass()`，页签用 `Tab`。`attrs` 给调用方挂自己的 data 钩子。 */
export function StatButton({ onPress, children, busy, attrs }: {
  onPress: () => void; children: ReactNode; busy?: boolean; attrs?: Record<`data-${string}`, string | undefined>;
}) {
  return <AriaButton className={statHostClass()} data-stat-host="" aria-busy={busy || undefined} onPress={onPress} {...attrs}>
    {children}
  </AriaButton>;
}

/** 首屏骨架里的读数卡，和 StatCards footer 档同一副盒子：图标块、名字、大数、说明条。
 *  真卡没有说明条的（关注管理那排）传 `caption: false`，骨架也不画，接管时高度不跳。 */
export function statSkeletonHtml(label: string, bar: (width: string) => string, selected = false, caption = true): string {
  const face = selected ? 'ring-2 ring-inset ring-border-focus-ring bg-background-secondary-default' : 'bg-background-secondary-default';
  return `<section class="flex min-w-0 flex-col rounded-2xl p-2 ${face}">`
    + '<div class="flex w-full items-start justify-between gap-2.5 p-2"><span class="flex size-10 shrink-0 rounded-2lg skeleton-sheen bg-background-tertiary-default"></span></div>'
    + `<div class="flex flex-col gap-0.5 px-2 pt-2.5 pb-3.5"><p class="truncate text-body-medium text-text-secondary">${label}</p>`
    + `<p class="text-display-4-medium">${bar('3em')}</p></div>`
    + (caption ? `<div class="mt-auto flex w-full items-center rounded-2lg bg-background-inner-default py-1.5 pe-1.5 ps-2.5 shadow-card"><p class="text-body-regular">${bar('6em')}</p></div>` : '')
    + '</section>';
}
