import { cx } from '@/utils/cx';
import { SpinnerGlyph } from '@/components/base/spinner/spinner';

/** 操作进行中的转圈。当 `leadingIcon` 用时只是图形；单独摆着、旁边没有说进行中的文字时给 `label`，
 *  读屏把它念成一条状态（「正在定位」）。 */
export function ActionSpinner({ className, label }: { className?: string; label?: string }) {
  return <span data-action-spinner="" {...(label ? { role: 'status', 'aria-label': label } : { 'aria-hidden': true })}
    className={cx('inline-flex shrink-0 items-center justify-center', className)}>
    <SpinnerGlyph size="sm" />
  </span>;
}
