import type { DOMAttributes, ReactElement, ReactNode } from 'react';
import { Focusable } from 'react-aria-components';
import { Tooltip, TooltipTrigger } from '@/components/base/tooltip/tooltip';

/** 键不可用时把原因放进 BoardUI Tooltip，悬停与键盘聚焦都看得到。
 *
 *  原生 `disabled` 的键收不到指针也拿不到焦点，写在 `title` 里的原因谁都看不到；
 *  所以有原因时调用方改用 `aria-disabled` 并自己忽略点击，键仍在 Tab 序列里。没有原因时提示关着；
 *  外层结构不随原因有无变化，键不会因此重新挂载、丢掉焦点。 */
export function DisabledReason({ reason, children }: { reason?: ReactNode; children: ReactElement<DOMAttributes<HTMLButtonElement>, string> }) {
  return <TooltipTrigger isDisabled={!reason}>
    <Focusable>{children}</Focusable>
    <Tooltip size="md">{reason}</Tooltip>
  </TooltipTrigger>;
}
