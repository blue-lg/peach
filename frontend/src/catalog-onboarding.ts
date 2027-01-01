import { t } from './i18n';
import { CATALOG_ANY_KEYS } from './react/catalog-grid/catalog-state';
import type { EmptyStateContent } from './react/components/empty-state-content';

type Request = (url: string) => Promise<any>;
const FILTERS = ['loc', 'creator', 'performer', 'studio', 'series', 'agency', 'tag', 'tag_match', 'len', 'dur_min', 'dur_max', 'orient', 'region', 'year', 'state', 'jav', 'thumb', 'translation_missing'];

/** 清除馆藏条件，保留当前页面、视图与本地或在线范围。 */
export function clearCatalogAddress(address = typeof location === 'undefined' ? '/' : location.href): string {
  const url = new URL(address, 'http://localhost');
  for (const key of [...FILTERS, ...CATALOG_ANY_KEYS, 'column_filters', 'exclude_vertical', 'q', 'category', 'cat']) url.searchParams.delete(key);
  url.searchParams.set('thumb', '0');
  return url.pathname + (url.search ? url.search : '') + url.hash;
}

/** 推荐与当前列表共用筛选，只留在当前筛选里搜得出东西的词。
 *
 * 筛选项本来就是按当前筛选数出来的，`n` 大于零的名字搜索必然有命中（搜索认同一批实体名）；
 * 样本里的番号和文件名取自当前列表本身。所以不再逐词发一次带总数的搜索：那是每次点开搜索框
 * 十次不走缓存的全表计数。 */
export async function catalogSuggestions(state: Record<string, string>, request: Request): Promise<string[]> {
  const params = new URLSearchParams();
  for (const key of [...FILTERS, ...CATALOG_ANY_KEYS, 'column_filters']) if (state[key]) params.set(key, state[key]);
  const [facets, sample] = await Promise.all([
    request('/api/facets?' + params), request('/api/items?' + params + '&limit=5&count=0'),
  ]);
  const counted = (rows: { k?: unknown; n?: unknown }[] | undefined) =>
    (rows || []).filter(row => Number(row.n) > 0).map(row => String(row.k || ''));
  return [...new Set<string>([
    ...counted(facets.creators), ...counted(facets.tagperformers), ...counted(facets.tags),
    ...(sample.items || []).map((row: { code?: string; name?: string }) => row.code || row.name || ''),
  ])].filter(value => value.length > 1).slice(0, 10);
}

/** 空馆藏与筛选无结果分别给出可执行入口。只交数据，由网格与播放墙用 `EmptyStateView` 画。 */
export function catalogEmpty({ filtered = false, jav = false } = {}): EmptyStateContent {
  if (jav) return { icon: 'search', title: t('onboarding:catalogEmpty.noJavMatches'), hint: t('onboarding:catalogEmpty.javNoMetadata'),
    actions: [{ label: t('onboarding:catalogEmpty.viewAll'), href: '/?loc=&thumb=0', primary: true },
      { label: t('onboarding:catalogEmpty.fillMetadata'), href: '/data-cleanup#libraryProcessing' }] };
  if (filtered) return { icon: 'search', title: t('onboarding:catalogEmpty.noMatches'), hint: t('onboarding:catalogEmpty.clearToSeeAll'),
    actions: [{ label: t('onboarding:catalogEmpty.clearFilters'), href: clearCatalogAddress(), primary: true }] };
  return { icon: 'play', title: t('onboarding:catalogEmpty.noVideos'), hint: t('onboarding:catalogEmpty.startCollection'),
    actions: [{ label: t('onboarding:catalogEmpty.addMediaLink'), href: '/settings/library', primary: true },
      { label: t('follow:followFeed.addFollow'), href: '/subscriptions?tab=add' }] };
}

