/* 分段条：一条按数值分段的双色（或多色）横条，下面一列一段写色点、名字、数值与占比。
 *
 * 会话用量浮层（输入与输出 Token）和 AI 设置的账户对照（Peach 与组织其他用量）共用。
 * 每段的宽度按数值占比分配，数值为 0 的段不画进条里，图例照样列出。样式见 `segment-bar.css`。 */
import type { CSSProperties, ReactNode } from 'react';

import { cx } from '@/utils/cx';
import './segment-bar.css';

/** 一段：`color` 是图表色的背景类（如 `bg-chart-4`），条和图例色点同色。 */
export type Segment = { key: string; name: ReactNode; value: number; color: string };

const percentages = new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 1 });

export function SegmentBar({ segments, format }: { segments: Segment[]; format(value: number): ReactNode }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div aria-hidden="true" data-segment-bar="" className="flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-background-tertiary-default">
        {segments.filter(segment => segment.value > 0).map(segment => <span key={segment.key}
          className={cx('min-w-0 basis-0', segment.color)} style={{ '--segment-weight': segment.value } as CSSProperties} />)}
      </div>
      <dl className="inline-grid w-full grid-cols-2 gap-3">
        {segments.map(segment => <div key={segment.key} className="flex min-w-0 flex-col gap-0.5">
          <dt className="flex min-w-0 items-center gap-1.5 text-caption-1-regular text-text-secondary">
            <span className={cx('size-2 shrink-0 rounded-full', segment.color)} aria-hidden="true" />
            {segment.name}
          </dt>
          <dd className="flex flex-wrap items-baseline gap-x-1.5 text-body-2-medium text-text-primary tabular-nums">
            {format(segment.value)}
            {total > 0 ? <span className="text-caption-1-regular text-text-secondary">{percentages.format(segment.value / total)}</span> : null}
          </dd>
        </div>)}
      </dl>
    </div>
  );
}
