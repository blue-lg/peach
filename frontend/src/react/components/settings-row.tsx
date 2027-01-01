/* 设置行：BoardUI `SettingsRow` 的 Peach 组合。
 *
 * 上游那一枚的标签与说明只收字符串，也没有行首图标的位置；BoardUI 副本只读（ADR-0031），
 * 所以要放原位编辑的 `<span data-copy-key>`、浏览器标志、状态行或终端图标时用这一枚。
 * 行距、分隔线与字级和上游同一套（`SETTINGS_ROW`），放进 `SettingsCard` 里与上游行混排看不出差别。
 *
 * 只要那套行距和分隔线、内容自己排的行（左勾选右读数的存储类别）直接取 `SETTINGS_ROW`。 */
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@/utils/cx';

/** 最小高 52px，上下 10px、右 10px，行底一条分隔线，末行不画；左边距归卡片。 */
export const SETTINGS_ROW = 'flex min-h-13 w-full items-center justify-between gap-4 border-b border-separator-border py-2.5 pr-2.5 last:border-b-0';

export function SettingsRow({ label, description, icon, children, className, ...rest }: {
  label: ReactNode;
  description?: ReactNode;
  /** 行首图标，竖向居中，与文字隔 12px。 */
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>) {
  const text = (
    <div className="flex min-w-0 flex-col">
      <p className="text-body-regular text-text-primary">{label}</p>
      {description ? <p className="text-body-2-regular text-text-secondary">{description}</p> : null}
    </div>
  );
  return (
    <div {...rest} className={cx(SETTINGS_ROW, className)}>
      {icon ? <div className="flex min-w-0 items-center gap-3">{icon}{text}</div> : text}
      {children}
    </div>
  );
}
