import { useLayoutEffect, useRef, useState } from 'react';

/** 按真实标题行框显示展开入口。 */
export function useFoldedTitle(textKey: string) {
  const text = useRef<HTMLSpanElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [foldable, setFoldable] = useState(false);
  useLayoutEffect(() => {
    const node = text.current;
    if (!node) return;
    const measure = () => { if (!node.hasAttribute('data-expanded')) setFoldable(node.scrollHeight > node.clientHeight + 1) };
    const observer = new ResizeObserver(measure);
    // 首次布局和后续尺寸变化都由观察器回调测量。
    observer.observe(node);
    return () => observer.disconnect();
  }, [textKey]);
  return { text, expanded, foldable, toggle: () => setExpanded(open => !open) };
}
