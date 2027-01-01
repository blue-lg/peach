/* Popover API 的兼容入口。Chrome 114 之前没有 popover：`:popover-open` 选择器会让 `matches`
 * 抛 SyntaxError，`showPopover` 也不存在。这些浏览器里元素不进顶层，留在原处显示，调用方照常
 * 用 `hidden` 等属性控制显隐。 */

export const popoverSupported = typeof HTMLElement !== 'undefined'
  && typeof HTMLElement.prototype.showPopover === 'function';

/** 元素此刻是否作为 popover 打开；不支持 popover 的浏览器一律答 false。 */
export function popoverOpen(element: Element | null | undefined): boolean {
  return Boolean(element) && popoverSupported && element!.matches(':popover-open');
}

/** 还没打开时打开；不支持 popover 的浏览器什么也不做。 */
export function openPopover(element: HTMLElement | null | undefined): void {
  if (element && popoverSupported && !popoverOpen(element)) element.showPopover();
}

/** 打开着才关上。 */
export function closePopover(element: HTMLElement | null | undefined): void {
  if (element && popoverOpen(element)) element.hidePopover();
}
