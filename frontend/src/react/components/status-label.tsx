import type { HTMLAttributes } from 'react';
import { Chip } from '@/components/base/badges/chip';
import { cx } from '@/utils/cx';

export type StatusTone = 'success' | 'progress' | 'warning' | 'error' | 'neutral';
export const STATUS_COLORS = {
  success: 'lime', progress: 'blue', warning: 'yellow', error: 'rose', neutral: 'neutral',
} as const;

/** 稳定结果与配置状态使用标签，连接状态由 ConnectionStatus 承担。 */
export function StatusLabel({ tone = 'neutral', ...props }: Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & { tone?: StatusTone }) {
  return <Chip data-status-tone={tone} variant="caption" color={STATUS_COLORS[tone]} {...props} />;
}

/** 计数徽标，全站一个组件，口径由调用方给，徽标自己不算数。
 *
 *  - `tab`：页签、分组标题后面挂的那一枚，12/16 半档字重、主文字色 10% 的底，整块降到五成，是附注不是读数。
 *  - `inline`：玻璃药丸、侧栏片里跟在名字后面的一串等宽数字，颜色与字号随所在那一片的状态走（各自的样式表给）。
 *
 *  给了 `badge` 才挂 `data-count-badge`：`popBadges`（`ui-kit/motion.ts`）按它的值认出同一枚，只给数变了的加淡入。 */
export function CountBadge({ value, badge, variant = 'tab', className, ...props }:
  Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & { value: number | string; badge?: string; variant?: 'tab' | 'inline' }) {
  return <span data-count-badge={badge} {...props} className={cx(variant === 'tab'
    ? 'inline-block rounded-sm bg-text-primary/10 px-1 py-px text-caption-1-medium text-text-primary tabular-nums opacity-50'
    : 'tabular-nums', className)}>
    {typeof value === 'number' ? value.toLocaleString() : value}
  </span>;
}
