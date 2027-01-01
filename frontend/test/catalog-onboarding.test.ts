import { describe, expect, it, vi } from 'vitest';
import { catalogEmpty, catalogSuggestions, clearCatalogAddress } from '../src/catalog-onboarding';

describe('当前馆藏推荐', () => {
  it('空实例不显示示例词', async () => {
    expect(await catalogSuggestions({}, async () => ({ items: [], tags: [] }))).toEqual([]);
  });
  it('少量内容也能推荐，且每条在当前筛选内有搜索命中', async () => {
    const request = vi.fn(async (url: string) => {
      const parsed = new URL(url, 'http://localhost');
      expect(parsed.searchParams.get('jav')).toBe('1');
      expect(parsed.searchParams.has('q')).toBe(false);
      if (parsed.pathname === '/api/facets') return { tags: [{ k: '本机标签', n: 2 }, { k: '失效词', n: 0 }] };
      return { items: [{ name: '本机视频.mp4' }] };
    });
    expect(await catalogSuggestions({ jav: '1', q: '不会带入' }, request)).toEqual(['本机标签', '本机视频.mp4']);
  });
  it('点开搜索框只发筛选项和样本两次请求，不逐词搜索计数', async () => {
    const request = vi.fn(async (url: string) => url.startsWith('/api/facets')
      ? { creators: Array.from({ length: 6 }, (_, n) => ({ k: `卖家${n}`, n: 1 })),
          tags: Array.from({ length: 6 }, (_, n) => ({ k: `标签${n}`, n: 3 })) }
      : { items: [{ code: 'ABC-001' }] });
    expect(await catalogSuggestions({}, request)).toHaveLength(10);
    expect(request).toHaveBeenCalledTimes(2);
    const sample = new URL(request.mock.calls.map(([url]) => url).find(url => url.startsWith('/api/items'))!, 'http://localhost');
    expect(sample.searchParams.get('count')).toBe('0');
  });
});

describe('馆藏空状态', () => {
  it('空首页提供添加内容与来源的真实入口，只有添加媒体是主按钮', () => {
    const empty = catalogEmpty();
    expect(empty.title).toBe('还没有视频');
    expect(empty.actions?.map(action => [action.href, !!action.primary]))
      .toEqual([['/settings/library', true], ['/subscriptions?tab=add', false]]);
  });
  it('JAV 与筛选无结果可查看未筛选内容', () => {
    expect(catalogEmpty({ jav: true }).hint).toContain('尚未补充发行资料');
    expect(catalogEmpty({ filtered: true }).actions?.map(action => action.label)).toEqual(['清除筛选']);
    expect(catalogEmpty({ jav: true, filtered: true }).actions?.map(action => action.href))
      .toEqual(['/?loc=&thumb=0', '/data-cleanup#libraryProcessing']);
  });
  it('清除条件保留当前索引、视图与在线范围', () => {
    expect(clearCatalogAddress('/tags?scope=online&view=alphabet&q=missing&tag=x&category=role'))
      .toBe('/tags?scope=online&view=alphabet&thumb=0');
    expect(clearCatalogAddress('/?q=x&dur_min=60&state=seen&view=list')).toBe('/?view=list&thumb=0');
  });
});
