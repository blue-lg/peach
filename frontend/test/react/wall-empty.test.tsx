import { describe, expect, it, vi } from 'vitest';
import { EmptyStateView } from '../../src/react/components/empty-state';
import { WALL_LOAD_MORE, wallEmpty } from '../../src/react/video-wall/wall-empty';
import { click, mountRoot } from './render';

describe('播放墙空状态', () => {
  it('空媒体库沿用壳给的那一份空态', () => {
    const shell = { icon: 'play', title: '还没有视频', hint: '', actions: [{ label: '添加内容', href: '/settings/library' }] };
    expect(wallEmpty({ libraryEmpty: true, matches: 0, hasMore: false, catalogEmpty: shell })).toBe(shell);
    expect(wallEmpty({ libraryEmpty: true, matches: 0, hasMore: false }).title).toBe('还没有视频');
  });

  it('筛选无结果提供清除条件入口，画成链接按钮', async () => {
    const { host } = await mountRoot(<EmptyStateView content={wallEmpty({ libraryEmpty: false, matches: 0, hasMore: false })} />);
    expect(host.querySelector('h3')?.textContent).toBe('没有符合筛选条件的视频');
    expect(host.querySelector('a')?.textContent).toBe('清除筛选');
    expect(host.textContent).not.toContain('封面');
  });

  it('已有匹配视频时说明封面缺失，还有下一页时可当场续页', async () => {
    const onAction = vi.fn();
    const { host, rerender } = await mountRoot(<EmptyStateView onAction={onAction}
      content={wallEmpty({ libraryEmpty: false, matches: 13, hasMore: true })} />);
    expect(host.textContent).toContain('这些视频还没有封面');
    expect(host.querySelector('a')?.textContent).toBe('补全封面');
    const more = host.querySelector<HTMLButtonElement>(`[data-empty-action="${WALL_LOAD_MORE}"]`)!;
    await click(more);
    expect(onAction).toHaveBeenCalledWith(WALL_LOAD_MORE);
    await rerender(<EmptyStateView onAction={onAction} busy={WALL_LOAD_MORE}
      content={wallEmpty({ libraryEmpty: false, matches: 13, hasMore: true })} />);
    expect(host.querySelector(`[data-empty-action="${WALL_LOAD_MORE}"]`)?.getAttribute('aria-busy')).toBe('true');
    expect(host.textContent).not.toContain('没有符合筛选条件');
  });
});
