/* 需要处理的计数，用 BoardUI caption Chip。失败数默认玫红，与来源行里的「检查失败」同色；
 * 「几个待配置」传 yellow，表示尚未配置，比失败轻一档。能点时整枚是按钮：悬停描一圈同色细线，
 * 键盘聚焦描焦点环；不画下划线，下划线是链接的写法。 */
import { cx } from '@/utils/cx';
import type { ReactNode } from 'react';
import { Button as AriaButton } from 'react-aria-components';

import { Chip } from '@/components/base/badges/chip';

const HOVER_RING = {
  rose: 'hover:ring-status-rose-text/40',
  yellow: 'hover:ring-status-yellow-text/40',
} as const;

export function StatusCount({ children, label, controls, onPress, color = 'rose', className = '' }: {
  children: ReactNode;
  /** 读屏名称：说清点了去哪，例如「1 个失败，展开 Solazola 的来源」。 */
  label: string;
  controls?: string;
  onPress(): void;
  color?: keyof typeof HOVER_RING;
  className?: string;
}) {
  return (
    <AriaButton aria-label={label} aria-controls={controls} onPress={onPress}
      className={cx('inline-flex shrink-0 cursor-pointer rounded-md outline-none hover:ring-1', HOVER_RING[color],
        'focus-visible:ring-2 focus-visible:ring-border-focus-ring', className)}>
      <Chip variant="caption" color={color}>{children}</Chip>
    </AriaButton>
  );
}
