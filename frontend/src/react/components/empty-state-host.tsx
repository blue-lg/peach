/* 壳自己的宿主（`#index`）里那一屏空态：资料页找不到这个人时由壳写进去，不经路由树。
 *
 * 宿主在 Tailwind 作用域外，套一层 `.peach-react` 再画；同一个宿主再画一次时先卸下上一次的根。
 * 同步画完再返回：壳接着就要量页面、报导航完成，不能留一帧空白。 */
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';

import { EmptyStateView, type EmptyStateContent } from './empty-state';

const roots = new WeakMap<Element, Root>();

export function paintEmptyState(host: HTMLElement, content: EmptyStateContent): void {
  roots.get(host)?.unmount();
  const box = document.createElement('div');
  box.className = 'peach-react';
  host.replaceChildren(box);
  const root = createRoot(box);
  roots.set(host, root);
  flushSync(() => root.render(<EmptyStateView content={content} />));
}
