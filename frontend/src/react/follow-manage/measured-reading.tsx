import {
  RiErrorWarningLine, RiFilmLine, RiNotification3Line, RiRssLine, RiUserHeartLine, RiUserStarLine,
} from '@remixicon/react';

import { SnapshotStat } from '../components/snapshot-stat';
import { StatButton, statHostClass, statSkeletonHtml } from '../components/stat-card';
import type { Glyph } from '../components/sprite-glyph';
import { t } from '../../i18n';

const FIELDS: Record<string, [term: string, unit: string, icon: Glyph]> = {
  creators: [t('follow:followOverview.creators'), t('follow:followOverview.creatorUnit'), RiUserStarLine],
  enabled: [t('follow:followOverview.enabledSources'), '', RiRssLine],
  failed: [t('follow:followCheck.checkFailed'), t('follow:followOverview.sourceUnit'), RiErrorWarningLine],
  updates: [t('follow:followOverview.unwatchedUpdates'), t('follow:followOverview.itemUnit'), RiNotification3Line],
  subscriptions: [t('follow:feedSources.footerLabel'), t('follow:followOverview.actressUnit'), RiUserHeartLine],
  releases: [t('follow:followOverview.unwatchedReleases'), t('follow:followOverview.itemUnit'), RiFilmLine],
};
export type ReadingField = 'creators' | 'enabled' | 'failed' | 'updates' | 'subscriptions' | 'releases';

const bar = (width: string) => `<span class="skeleton skeleton-text" style="width:${width}"></span>`;

/** 关注管理顶上的一格读数，卡面与统计、口味、数据管理同一张（`SnapshotStat`）。
 *  每格独立等数据：没数时画同形骨架，取到就换真卡，后台重读保留已取得的数值；首次读取失败写「未找到」。
 *  有去处的读数整张卡可点：`href` 去别的页，`onOpen` 在本页跳到对应清单。 */
export function MeasuredReading({ field, figure, total, failed = false, accent, href, onOpen }: {
  field: ReadingField; figure: number | undefined; total?: number; failed?: boolean; accent: number;
  href?: string; onOpen?: () => void;
}) {
  const [term, unit, icon] = FIELDS[field]!;
  if (figure === undefined && !failed) {
    return <div data-measured-reading={field} role="status" aria-busy="true" aria-label={t('follow:followOverview.loading', { term })}>
      <div aria-hidden="true" inert dangerouslySetInnerHTML={{ __html: statSkeletonHtml(term, bar, false, false) }} />
    </div>;
  }
  const value = figure === undefined ? t('follow:shared.notFound')
    : field === 'enabled' ? `${figure.toLocaleString()} / ${(total ?? 0).toLocaleString()}`
    : `${figure.toLocaleString()} ${unit}`;
  const stat = <SnapshotStat label={term} icon={icon} accent={accent} figure={value} />;
  if (href) return <a href={href} data-measured-reading={field} data-stat-host="" className={statHostClass()}>{stat}</a>;
  if (onOpen) return <StatButton onPress={onOpen} attrs={{ 'data-measured-reading': field }}>{stat}</StatButton>;
  return <div data-measured-reading={field}>{stat}</div>;
}
