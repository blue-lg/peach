/* 遗留层用字符串拼的按钮要和 Board UI `Button` 同一副外观时取这几串类名。
 *
 * 这个模块也被 React 子树外的 TypeScript 引用（`card-art/cover-state.ts`），那一份配置不认 `@/` 别名，
 * 所以不从上游 `button.tsx` 现取，照它的 `buttonStyles` 抄成常量；`test/react/button-class.test.ts`
 * 核对两边逐字一致，上游改了档位这里跟着红。工具类由 `Button` 本身生成，这里不另写样式。
 *
 * Preflight 只在 `.peach-react` 里生效，拼出来的按钮外面要套一层 `<span class="peach-react contents">`：
 * 没有它，`border` 这类工具类只给了宽度、没有线型，描边画不出来。 */

/** `<Button size="small" variant="secondary">` 那颗按钮自己的类名。 */
export const SECONDARY_SMALL_BUTTON = 'inline-flex items-center justify-center gap-0.5 whitespace-nowrap overflow-hidden'
  + ' font-sans select-none cursor-pointer button-press-motion'
  + ' outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-border-focus-ring'
  + ' disabled:cursor-not-allowed aria-disabled:cursor-not-allowed'
  + ' h-8 rounded-lg px-2 py-1.5 text-body-medium'
  + ' bg-background-primary-default text-text-primary border border-border-button-default shadow-xs'
  + ' hover:bg-background-primary-hover hover:border-border-button-hover'
  + ' active:bg-background-primary-active active:border-border-button-active'
  + ' disabled:bg-background-primary-disabled disabled:border-border-button-default disabled:text-text-tertiary disabled:shadow-none'
  + ' aria-disabled:bg-background-primary-disabled aria-disabled:border-border-button-default aria-disabled:text-text-tertiary aria-disabled:shadow-none';

/** 小档按钮里包文字的那一层，同 `Button` 的 `label.small`。 */
export const SMALL_BUTTON_LABEL = 'inline-flex items-center justify-center px-0.5 shrink-0';
