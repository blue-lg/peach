/* 一次写操作落库前的确认（`confirmModal`）：壳与 React 页面共用的调用接口。

   弹层本身是 React 的 BoardUI Modal（`react/components/confirm-modal.tsx`），入口装载时把实现登记进来。
   接口留在这里，壳的 JavaScript 与 `@peach/legacy/ui` 的调用方照旧从共享清单取；React 子树另有一份
   放宽过的类型配置，共享层的类型检查不跨进去。

   标题写成陈述句而不是问句；主按钮是与标题同一个动词的「动词+名词」，取消键就写「取消」；
   成功后的 Toast 与主按钮共用那个动词。onConfirm 失败时弹层不关，原因留在原位等重试。 */
export interface ConfirmChoice {
  key: string;
  label: string;
  description: string;
  danger?: boolean;
  holdToConfirm?: boolean;
  onConfirm: () => Promise<unknown>;
}

export interface ConfirmModalOptions {
  title: string; body: string; confirmLabel: string; cancelLabel?: string; danger?: boolean;
  holdToConfirm?: boolean;
  items?: readonly string[];
  choices?: readonly ConfirmChoice[];
  onConfirm?: (() => unknown) | null;
}

export interface ConfirmModalResult { confirmed: boolean; result?: unknown; choice?: string }

type ConfirmModal = (options: ConfirmModalOptions) => Promise<ConfirmModalResult>;
let present: ConfirmModal | null = null;

/** React 实现装载时调用一次。 */
export function provideConfirmModal(implementation: ConfirmModal): void {
  present = implementation;
}

export function confirmModal(options: ConfirmModalOptions): Promise<ConfirmModalResult> {
  if (!present) return Promise.reject(new Error('confirmModal is not installed'));
  return present(options);
}
