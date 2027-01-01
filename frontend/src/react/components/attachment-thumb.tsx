/* 附件缩略：AI 助手输入框里的待发附件与反馈窗里的截图共用这一副框。
 *
 * 结构借 BoardUI Composer Attachments（`docs/reference-snapshots/boardui-composer-attachments.md`）：
 * 一块 12px 圆角、一圈按钮描边的小框，图片铺满、文件画图标与名字，右上角一颗圆形移除键。
 * 框里放什么（图、进度描边、整块可点的查看键）由调用方给；移除键的去留、读屏名称也由调用方给。 */
import { RiCloseLine } from '@remixicon/react';
import type { ReactNode } from 'react';

import { Button } from '@/components/base/buttons/button';
import { cx } from '@/utils/cx';

/** 两种形：`square` 是输入框里那颗 56px 的方块；`wide` 是反馈窗里 112 × 56 的截图，横图看得全一点。 */
const SHAPE = {
  square: 'size-14',
  wide: 'h-14 w-28',
} as const;

export function AttachmentThumb(
  { shape = 'square', title, removeLabel, onRemove, removeDisabled, attrs, children }:
  {
    shape?: keyof typeof SHAPE; title?: string;
    removeLabel: string; onRemove(): void; removeDisabled?: boolean;
    /** 调用方的 data 钩子（样式与测试用），落在框上。 */
    attrs?: Record<`data-${string}`, string | boolean | undefined>;
    children: ReactNode;
  },
) {
  return (
    <div {...attrs} title={title}
      className={cx('relative shrink-0 overflow-hidden rounded-xl border border-border-button-default bg-background-secondary-default', SHAPE[shape])}>
      {children}
      <div data-attachment-remove="" className="absolute end-0.5 top-0.5 size-6 overflow-hidden rounded-full">
        <Button type="button" variant="secondary" size="xs" iconOnly leadingIcon={RiCloseLine}
          disabled={removeDisabled} onClick={onRemove} aria-label={removeLabel} title={removeLabel} />
      </div>
    </div>
  );
}
