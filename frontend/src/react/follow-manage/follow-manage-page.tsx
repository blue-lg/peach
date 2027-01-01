/* 关注管理页：加来源、检查更新、移除来源与管理 JAV 订阅源。
 *
 * 来源凭据由 Peach 配置管理，想要清单位于 JAV 分区。
 *
 * 地址栏与个人偏好各管各的（ADR-0031「迁移桥接」）：
 * - `tab`、`page`、`sort`、`dir` 在地址栏上。判据是「外面链接得过来吗」——把一条关注列表
 *   的地址发给自己在另一台机器上打开，看到的要是同一批、同一顺序的那一页；排序决定了
 *   哪些来源落在第二页，所以它和页码是同一件事的两半，不能一个在地址栏一个不在。
 * - `pageSize`、`layout` 是这台浏览器的个人偏好，跟着 `appSettings` 走，由壳读写；它们
 *   换一个值不会改变「这一页是哪一批」的含义，挂到地址栏上只会让分享出去的链接把自己的
 *   习惯也一并带给对方。
 * 两边都只有一份真相：React 拿着实时状态，写回哪儿由 props 上的那两个回调说了算。
 *
 * 版式判据来自 docs/reference-sources.json 的 vercel-report-design：要避开卡片套卡片、用
 * 边框补救层级、成排通栏空条、细小灰字加随意字号。所以分组靠标题和一条发丝分隔线，行与
 * 行之间也只用分隔线，不各自套框；字号只取 BoardUI 排好的那几档 token。 */
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { RiRssLine } from '@remixicon/react';

import { resolveFollowSort } from '../../follow-sort';
import { errorMessage } from '../../api';
import type { FollowManageProps } from '../bundle';
import { Note } from '../components/note';
import { EmptyState } from '../components/empty-state';
import { Page } from '../components/page';
import { SortableBoardTabs } from '../components/navigation-order';
import { STAT_STRIP_SIX } from '../components/stat-card';
import { ExternalLink } from '../settings/section';
import { AddSource } from './add-source';
import { AddFeed } from './add-feed';
import { AliasManager } from './alias-manager';
import { Button, ButtonLink } from '@/components/base/buttons/button';
import { FeedSources } from './feed-sources';
import { followListSurfaceSkeleton } from '../../board-skeleton';
import {
  credentialDone, DEFAULT_SORT, FEEDS_KEY, fetchCredentials, fetchFeeds, fetchFollow, FOLLOW_CREDENTIALS_KEY,
  FOLLOW_MANAGE_KEY, groupByAuthor, isBroken, isLayout, keepSelected, pageSizeOf,
  SORT_DEFAULT_DIR, type CredentialData, type FollowData, type Layout, type SortDir, type SortKey,
} from './follow-manage';
import { SourceList } from './source-list';
import { MeasuredReading } from './measured-reading';
import { FOLLOW_MANAGE_NAV as TABS } from './manage-route';
import { t } from '../../i18n';
import { enterPageSelection, usePageSelection } from '../components/page-selection';

type TabKey = (typeof TABS)[number][0];

const isTab = (value: unknown): value is TabKey => TABS.some(([key]) => key === value);

export function FollowManagePage(props: FollowManageProps) {
  const {
    route, savePreference, toast, openFollow, readOnly, readOnlyMessage, writerUrl,
  } = props;
  const [tab, setTab] = useState<TabKey>(isTab(props.tab) ? props.tab : 'list');
  const [page, setPage] = useState(Math.max(1, Math.floor(props.page) || 1));
  const [sort, setSort] = useState<SortKey>(() => resolveFollowSort(props.sort, props.dir).sort);
  const [dir, setDir] = useState<SortDir>(() => resolveFollowSort(props.sort, props.dir).dir);
  const [layout, setLayout] = useState<Layout>(isLayout(props.layout) ? props.layout : 'default');
  const [pageSize, setPageSize] = useState(pageSizeOf(props.pageSize));
  /* 勾选跨页也跨视图，身份是来源 ID：换页、换排序、从卡片切到表格，选中的仍是同一批。
     它不进地址栏——那是这一刻手里的一批东西，不是这一页的身份。 */
  const [selected, setSelected] = useState<ReadonlySet<number>>(new Set<number>());
  const [feedSelected, setFeedSelected] = useState<ReadonlySet<number>>(new Set<number>());
  /* 关注列表与订阅源的勾选接右上角多选开关：勾了就进入多选，点开关退出时两份都清空。 */
  const selecting = usePageSelection(() => { setSelected(new Set<number>()); setFeedSelected(new Set<number>()) });
  useEffect(() => { if (selected.size || feedSelected.size) enterPageSelection() }, [selected, feedSelected]);

  const follow = useQuery({ queryKey: FOLLOW_MANAGE_KEY, queryFn: ({ signal }) => fetchFollow(signal) });
  const credentials = useQuery({
    queryKey: FOLLOW_CREDENTIALS_KEY, queryFn: ({ signal }) => fetchCredentials(signal),
  });
  /* 读数与 JAV 订阅表格共用一次读取。 */
  const feeds = useQuery({ queryKey: FEEDS_KEY, queryFn: ({ signal }) => fetchFeeds(signal) });
  const data: FollowData = follow.data || { sources: [] };
  const creds: CredentialData = credentials.data || { root: '', providers: [] };
  const sources = data.sources;

  /* 删掉的来源不该还占着计数：清单换一份就把已经不在里面的 ID 丢掉。 */
  useEffect(() => {
    setSelected((now) => {
      const next = keepSelected(now, sources);
      return next.size === now.size ? now : next;
    });
  }, [sources]);

  /* 默认值传空串：哪一项算默认只有这一边知道（`DEFAULT_SORT` 与每一档的默认方向都在
     数据层），壳照这个判据决定写不写进地址栏，不必在它那边再抄一份默认表。 */
  const go = (next: Partial<{ tab: TabKey; page: number; sort: SortKey; dir: SortDir }>) => {
    const nextSort = next.sort ?? sort;
    const nextDir = next.dir ?? dir;
    route({
      tab: next.tab ?? tab,
      page: next.page ?? page,
      sort: nextSort === DEFAULT_SORT ? '' : nextSort,
      dir: nextDir === SORT_DEFAULT_DIR[nextSort] ? '' : nextDir,
    });
  };

  const groups = groupByAuthor(sources);
  const broken = sources.filter(isBroken).length;
  const enabled = sources.filter((source) => source.enabled).length;
  const pending = (creds.providers || []).filter(
    (row) => row.requirement === 'required' && !credentialDone(row)).length;
  /* 按人数：一位女优常有本名页和旧艺名页两条源，订的是她这个人。没挂人物的源各算一位。 */
  const subscribed = new Set((feeds.data?.sources || []).map(
    (source) => source.entity_id ?? `source-${source.id}`)).size;
  const empty = Boolean(follow.data && feeds.data && !sources.length && !subscribed);
  /* 读数卡点进本页的清单：先回到「关注列表」页签，等它画出来再滚过去，焦点跟着过去。 */
  const openList = (id: string) => {
    if (tab !== 'list') { setTab('list'); go({ tab: 'list' }) }
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
    });
  };

  return (
    <Page>
      {readOnly ? (
        <Note tone="warning" title={t('follow:followManagePage.readOnly')}
          extra={writerUrl
            ? <p className="text-body-2-regular">
                <ExternalLink href={writerUrl}>{t('follow:followManagePage.goToPrimary')}</ExternalLink>
              </p>
            : undefined}>
          {readOnlyMessage}
        </Note>
      ) : null}

      {/* 前四张是关注，后两张是 JAV 订阅源：订了几位、拉回来的新作还有几条没看。 */}
      <div className={STAT_STRIP_SIX} aria-label={t('follow:followManagePage.overview')}>
        <MeasuredReading field="creators" accent={0} figure={follow.data ? groups.length : undefined} failed={follow.isError}
          onOpen={() => openList('follow-source-list')} />
        <MeasuredReading field="enabled" accent={1} figure={follow.data ? enabled : undefined} total={sources.length} failed={follow.isError}
          onOpen={() => openList('follow-source-list')} />
        <MeasuredReading field="failed" accent={3} figure={follow.data ? broken : undefined} failed={follow.isError}
          onOpen={() => openList('follow-source-list')} />
        <MeasuredReading field="updates" accent={2} figure={follow.data ? data.counts?.new || 0 : undefined} failed={follow.isError} href="/follow" />
        <MeasuredReading field="subscriptions" accent={4} figure={feeds.data ? subscribed : undefined} failed={feeds.isError}
          onOpen={() => openList('follow-feed-list')} />
        <MeasuredReading field="releases" accent={0} figure={feeds.data ? feeds.data.unread || 0 : undefined} failed={feeds.isError} href="/jav" />
      </div>

      <div className="flex flex-col gap-6">
        <div data-section-nav>
          <SortableBoardTabs group="follow" label={t('follow:followManagePage.sectionTabs')} value={tab} panelPrefix="follow" sectionItems
            tabs={TABS.map(([value, label]) => ({ value, label }))} className=""
            itemClassName="cursor-pointer whitespace-nowrap" onChange={next => {
              setSelected(new Set()); setFeedSelected(new Set()); setTab(next); go({ tab: next });
            }} />
        </div>

        {tab === 'list' ? <div role="tabpanel" id="follow-panel-list" aria-labelledby="follow-tab-list" className="flex flex-col gap-4">
          {empty ? <EmptyState icon={RiRssLine} title={t('follow:sourceList.empty')}
            actions={!readOnly ? <Button variant="primary" size="small" onClick={() => {
              setTab('add'); go({ tab: 'add' });
            }}>{t('follow:followFeed.addFollow')}</Button> : undefined}>
            {t('follow:followManagePage.emptyBody')}
          </EmptyState> : null}
          {/* 订阅读数负责反馈首次等待，确认有订阅或读取失败后才显示订阅区。 */}
          {!empty && (subscribed > 0 || feeds.isError) ? <div id="follow-feed-list" tabIndex={-1} className="scroll-mt-20 outline-none">
            <FeedSources readOnly={readOnly} toast={toast}
              selection={{ ids: feedSelected, onChange: setFeedSelected, onActivate: () => setSelected(new Set()) }} />
          </div> : null}
          <div id="follow-source-list" tabIndex={-1} className="scroll-mt-20 outline-none">
          {follow.data ? sources.length > 0 && <SourceList data={data} sort={sort} dir={dir} page={page} layout={layout}
            pageSize={pageSize} selected={selected} selecting={selecting} readOnly={readOnly} toast={toast}
            openFollow={openFollow}
            onSort={(nextSort, nextDir) => {
              setSort(nextSort);
              setDir(nextDir);
              setPage(1);
              go({ sort: nextSort, dir: nextDir, page: 1 });
            }}
            onPage={(next) => { setPage(next); go({ page: next }) }}
            onSelected={(next) => { setSelected(next); setFeedSelected(new Set()) }}
            onLayout={(next, nextPage) => {
              setLayout(next);
              savePreference({ layout: next });
              /* 换算出的页码与当前相同时不动地址栏：同一地址再走一次路由，壳会当作重新进入这一页，
                 按存下的偏好把视图还原回去。 */
              if (nextPage !== page) {
                setPage(nextPage);
                go({ page: nextPage });
              }
            }}
            onPageSize={(next) => {
              setPageSize(next);
              setPage(1);
              savePreference({ pageSize: next });
              go({ page: 1 });
            }} /> : follow.isError ? <Note tone="error" title={t('follow:followManagePage.listFailed')}
              action={<Button variant="secondary" size="small" onClick={() => void follow.refetch()}>{t('catalog:shared.retryNow')}</Button>}>
              {errorMessage(follow.error)}</Note>
            : <div role="status" aria-label={t('follow:followManagePage.listLoading')} data-skeleton="">
              <div aria-hidden="true" inert dangerouslySetInnerHTML={{ __html: followListSurfaceSkeleton({ followLayout: layout, followSort: sort, followDir: dir, followPageSize: pageSize }) }} />
            </div>}
          </div>
        </div> : null}

        {tab === 'add' ? <div role="tabpanel" id="follow-panel-add" aria-labelledby="follow-tab-add" className="flex flex-col gap-8">
          {credentials.data && follow.data ? <AddSource data={data} credentials={creds} readOnly={readOnly} toast={toast} />
            : credentials.isError || follow.isError ? <>
              {credentials.isError ? <Note tone="error" title={t('follow:followManagePage.credentialsFailed')}
                action={<Button variant="secondary" size="small" onClick={() => void credentials.refetch()}>{t('catalog:shared.retryNow')}</Button>}>
                {errorMessage(credentials.error)}</Note> : null}
              {follow.isError ? <Note tone="error" title={t('follow:followManagePage.listFailed')}
                action={<Button variant="secondary" size="small" onClick={() => void follow.refetch()}>{t('catalog:shared.retryNow')}</Button>}>
                {errorMessage(follow.error)}</Note> : null}
            </>
            : <div role="status" aria-label={t('follow:followManagePage.credentialsLoading')} data-skeleton="" className="skeleton-sheen h-32 rounded-lg" />}
          <AddFeed readOnly={readOnly} toast={toast} initialName={new URLSearchParams(location.search).get('performer') || ''}
            onAdded={() => { void feeds.refetch(); setTab('list'); go({ tab: 'list' }) }} />
          {follow.data ? <AliasManager groups={data.author_aliases || []} readOnly={readOnly} toast={toast}
            suggestions={data.alias_suggestions || []} sources={data.sources} /> : null}
        </div> : null}

      </div>
      <div><ButtonLink variant="secondary" href="/settings/subscriptions">{pending ? t('follow:followManagePage.feedSettingsPending', { count: pending }) : t('follow:followManagePage.feedSettings')}</ButtonLink></div>
    </Page>
  );
}
