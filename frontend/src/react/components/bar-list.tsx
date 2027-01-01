/* 横条排行：统计页的内容标签、口味页的各榜名次与口味维度排名共用这一份。
 *
 * 结构借 BoardUI Bar List Card 的公开页面实测（`docs/reference-snapshots/boardui-pages-measured.md`
 * 「排名列表」一节，Pro 源码未取得）：一行一项，填充条铺在整行底下、从左边起，长度就是这一项相对
 * 第一名的份量；名字在左，数在右；多出来的折起，底部一颗展开键（`ExpandableRanking`）。
 * Peach 的差异：行能容两行字（名字下面一行明细），可点的行是按钮，左边可以垫名次与头像。 */
import { RiArrowRightSLine } from '@remixicon/react';
import type { ReactNode } from 'react';
import { Button as AriaButton } from 'react-aria-components';

import { cx } from '@/utils/cx';

import { ExpandableRanking } from './expandable-ranking';

export interface BarListRow {
  key: string;
  /** 填充条的长度，0 到 100：最长那一条占满。 */
  share: number;
  name: ReactNode;
  /** 名字下面那一行小字。 */
  detail?: ReactNode;
  /** 名次之后、名字之前的那一格（头像、站点圆标）。 */
  leading?: ReactNode;
  /** 行尾的数。 */
  value?: ReactNode;
  /** 给了就整行是按钮，行尾多一个向右的箭头。 */
  onPress?(): void;
}

/** 两种行高：`regular` 能容名字下面一行明细（44px 起）；`compact` 只有一行字，同上游 36px。 */
const ROW = {
  regular: 'min-h-11 py-2',
  compact: 'min-h-9 py-1.5',
} as const;

/** `inert` 由 `ExpandableRanking` 给折起的那几行加上，落在 `<li>` 上。 */
function BarRow(
  { row, rank, size, inert }: { row: BarListRow; rank?: number; size: keyof typeof ROW; inert?: boolean },
) {
  const body = (
    <>
      {/* 填充条铺满整行：`position:absolute;inset:0` 加 15% 不透明度的一块底，一眼看的是行有多长。 */}
      <svg viewBox="0 0 100 1" preserveAspectRatio="none" aria-hidden
        className="absolute inset-0 -z-10 size-full overflow-hidden rounded-lg opacity-15">
        <rect width={Math.max(0, Math.min(100, row.share))} height={1} className="fill-chart-4" />
      </svg>
      {rank ? (
        <span className="w-6 shrink-0 text-caption-1-regular tabular-nums text-text-secondary">{rank}</span>
      ) : null}
      {row.leading}
      <span className="flex min-w-0 grow flex-col gap-0.5">
        <span className={cx('min-w-0 break-words text-text-primary', row.detail ? 'text-body-medium' : 'text-body-2-regular')}>
          {row.name}
        </span>
        {row.detail ? <small className="text-caption-1-regular text-text-secondary">{row.detail}</small> : null}
      </span>
      {row.value !== undefined ? (
        <b className="shrink-0 text-body-2-medium tabular-nums text-text-secondary">{row.value}</b>
      ) : null}
      {row.onPress ? <RiArrowRightSLine aria-hidden className="size-4 shrink-0 text-text-tertiary" /> : null}
    </>
  );
  const shape = cx('relative isolate flex w-full min-w-0 items-center gap-2.5 rounded-lg px-3 text-left', ROW[size]);
  return (
    <li className="min-w-0" inert={inert}>
      {row.onPress
        ? <AriaButton onPress={row.onPress}
            className={cx(shape, 'cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring')}>
            {body}
          </AriaButton>
        : <div className={shape}>{body}</div>}
    </li>
  );
}

/** 一榜横条。`ranked` 时每行左边垫名次；`previewCount` 以后的行折起，点底部的键展开。
 *  `className` 落在 `<ol>` 上，排成一列还是两列由调用方定。 */
export function BarList(
  { rows, ranked = false, size = 'regular', previewCount = 10, className }:
  { rows: BarListRow[]; ranked?: boolean; size?: keyof typeof ROW; previewCount?: number; className?: string },
) {
  return (
    <ExpandableRanking previewCount={previewCount} className={className}>
      {rows.map((row, index) => <BarRow key={row.key} row={row} rank={ranked ? index + 1 : undefined} size={size} />)}
    </ExpandableRanking>
  );
}
