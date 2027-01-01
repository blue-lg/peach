/* 空态在壳与网格之间传的数据（`empty-state.tsx` 的 `EmptyStateView` 照它画）。单独成一个只有类型的模块：
 * 壳那边的 TypeScript（`catalog-onboarding.ts`）也要引用它，那一份配置不认 React 子树的 `@/` 别名。 */

/** 空态的一个去处：带 `href` 的是站内链接（壳的链接委托接手），带 `id` 的交给 `onAction`。 */
export interface EmptyStateAction { label: string; primary?: boolean; href?: string; id?: string }

/** 雪碧图字形名、标题、说明与去处，不传拼好的 HTML。 */
export interface EmptyStateContent { icon: string; title: string; hint: string; actions?: readonly EmptyStateAction[] }
