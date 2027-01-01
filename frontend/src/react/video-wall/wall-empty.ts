import { unfilteredWallAddress } from './wall-route';
import { catalogEmpty } from '../../catalog-onboarding';
import { t } from '../../i18n';
import type { EmptyStateContent } from '../components/empty-state-content';

/** 「继续加载」那个去处的 `id`：播放墙按它续页。 */
export const WALL_LOAD_MORE = 'wall-load-more';

/** 媒体库、筛选结果与封面各自表达当前的空状态。 */
export function wallEmpty({ libraryEmpty, matches, hasMore, catalogEmpty: shellEmpty }: {
  libraryEmpty: boolean; matches: number; hasMore: boolean; catalogEmpty?: EmptyStateContent;
}): EmptyStateContent {
  if (libraryEmpty) return shellEmpty || catalogEmpty();
  if (!matches) return { icon: 'search', title: t('catalog:wallEmpty.noMatches'), hint: t('catalog:wallEmpty.noMatchesHint'),
    actions: [{ label: t('catalog:shared.clearFilters'), href: unfilteredWallAddress(), primary: true }] };
  return { icon: 'image', title: t('catalog:wallEmpty.noCovers'),
    hint: hasMore ? t('catalog:wallEmpty.loadMoreHint') : t('catalog:wallEmpty.addCoversHint'),
    actions: [{ label: t('catalog:wallEmpty.fillCovers'), href: '/data-cleanup', primary: true },
      ...hasMore ? [{ label: t('catalog:wallEmpty.loadMoreButton'), id: WALL_LOAD_MORE }] : []] };
}
