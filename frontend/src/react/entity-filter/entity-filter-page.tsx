/* 实体资料页资料卡下面那一整块：交集条，加一块两排的玻璃浮层（上排视图键、观看状态与标签，
 * 下排读数与这一屏的排序、版式和换一批）。三种视图（名册、作品、照片）共用这一块，下排按视图换内容。
 *
 * 状态全在壳里：这一页的筛选、当前视图、排序与读数都当 props 递进来，点下去的动作回壳，壳在发
 * 请求之前先推一份新的按下态，所以 选中态与滑动玻璃当场就到位，不等这一趟取数。
 *
 * 两排「你在哪儿」各有一块滑动玻璃（视图键那块是圆的），由 `use-view-glide.ts` 挪；它们是浮层根上
 * 的常驻节点，换筛选、换视图都只挪不重建。源文件那两枚键仍由遗留层拼（照片详情里复用的是同一对），
 * 那一格用 `dangerouslySetInnerHTML`，React 不拥有里面的节点。 */
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Radio } from 'react-aria-components';
import { icon } from '@peach/legacy/core';

import { FilterGlassRows, FilterIconButton, FilterSearch, FilterTagStrip, FilterToolbarControls } from '../components/filter-glass';
import { FilterDropdown } from '../components/filter-dropdown';
import { LibraryShortcuts } from '../library-shortcuts/shortcut-controls';
import { AsyncText } from '../components/async-text';
import { FolderBrowseToggle } from '../catalog-folders/catalog-folders-page';
import { SEGMENTED_GLASS_TRACK, SEGMENT_GLASS } from '../components/segmented';
import { GlassSegmentGroup } from '../components/glass-segments';
import { spriteGlyph } from '../components/sprite-glyph';
import { SortKeys } from '../components/sort-controls';
import { useViewGlide } from '../components/use-view-glide';
import { radioGroupKeys, radioKey } from '../components/radio-keys';
import { CatalogDisplayControls } from '../catalog-grid/catalog-view-toggle';
import { sourceIcon } from '../follow-feed/follow-marks';
import {
  videoOnly, type EntityComboItem, type EntityFilterActions, type EntityFilterHelpers, type EntityFilterProps, type EntityOnlineHead,
  type EntityPhotoHead, type EntityVideoHead, type EntityView, type EntityViewKeys, type SegmentOption,
} from './entity-filter';
import { t } from '../../i18n';

const Sep = () => <span data-entity-sep="" aria-hidden="true" />;
const ShuffleIcon = spriteGlyph('shuffle');
export { SortKeys } from '../components/sort-controls';

export function EntityFilterPage(props: EntityFilterProps) {
  const { view, views, state, states, tags, combo, actions, helpers } = props;
  const onVideos = videoOnly(view);
  /* 在线视图也有自己的状态、来源与标签（关注页那一套），只是数的是关注里的条目。 */
  const online = view === 'online' ? props.online : null;
  const filtered = onVideos || !!online;
  const tagChoices = (onVideos ? tags : online?.tags || []).map(tag => ({ id: tag.k, label: tag.label, count: tag.n, selected: tag.selected }));
  const toggleTag = online ? actions.onlineTag : actions.toggleTag;
  const tagsPending = filtered && props.busy && !tagChoices.length;
  const fields = online?.providers.length || tagChoices.length || tagsPending ? <>
    {online?.providers.length ? <OnlineSourceFilter orderKey="source" label={t('follow:searchResults.source')} head={online} onSelect={actions.onlineProvider} /> : null}
    {tagChoices.length || tagsPending ? <FilterDropdown id={online ? 'entity-online-tags' : 'entity-tags'} orderKey="tags" label={t('catalog:shared.tags')}
      choices={tagChoices} onSelect={toggleTag} pending={tagsPending} /> : null}
  </> : null;
  const stateNow = online ? online.status : state;
  const stateOptions = online ? online.statuses.map(([k, label]) => ({ k, label })) : states;
  const statePane = useRef<HTMLSpanElement>(null);
  const mediaPane = useRef<HTMLSpanElement>(null);
  const stateRow = useRef<HTMLDivElement>(null);
  const mediaRow = useRef<HTMLDivElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const tagRow = useRef<HTMLDivElement>(null);
  const bottomRow = useRef<HTMLDivElement>(null);
  const stateGlide = useViewGlide(statePane, stateRow, '[data-entity-state][aria-checked="true"]', `${view}:${stateNow}`);
  const mediaGlide = useViewGlide(mediaPane, mediaRow, '[data-media-view][aria-checked="true"]', `${view}:${!!views}`);
  const onlinePane = useRef<HTMLSpanElement>(null);
  const onlineRow = useRef<HTMLDivElement>(null);
  const onlineMedia = online?.mediaCounts ? online : null;
  const onlineGlide = useViewGlide(onlinePane, onlineRow, '[data-media-view][aria-checked="true"]',
    `${view}:${online?.media}:${!!onlineMedia}`);

  /* 标签那一格是 `overflow-x:auto` 加隐藏滚动条：能滚，但鼠标没有一个够得着的入口，所以登记全站
     横向行那套拖动加滚轮映射。窄屏下滚的是外面那层（观看状态跟着一起走），两层都登记：登记在
     不滚的那一层上是空转，少登记一层就会在某一个宽度上滚不动。下排窄屏下整条横滚，同一套。 */
  useEffect(() => {
    helpers.wireDrag(tagRow.current);
    helpers.wireScroller(scroll.current);
    helpers.wireDrag(bottomRow.current);
  }, [helpers]);

  return (
    <>
      <Combo items={combo} hidden={!onVideos} actions={actions} />
      <FilterGlassRows label={t('catalog:catalogFilter.filterAndSort')} topLabel={t('catalog:entityFilter.mediaAndTags')}
        attrs={{ 'data-filter-frame': '', 'data-entity-filter-glass': '' }}
        topClassName="gap-1.5 overflow-visible"
        bottomClassName="min-h-12" bottomRef={bottomRow} busy={props.busy}
        panes={<>
          <span ref={statePane} data-view-glide="" aria-hidden="true" />
          <span ref={mediaPane} data-view-glide="round" aria-hidden="true" />
          <span ref={onlinePane} data-view-glide="round" aria-hidden="true" />
        </>}
        top={!views && !filtered ? null : <>
          {views ? (
            <>
              <ViewKeys keys={views} view={view} row={mediaRow} glide={mediaGlide} onView={actions.setView} />
              {filtered ? <Sep /> : null}
            </>
          ) : null}
          {onlineMedia ? (
            <>
              <OnlineMediaKeys head={onlineMedia} row={onlineRow} glide={onlineGlide} onMedia={actions.onlineMedia} />
              <Sep />
            </>
          ) : null}
          <div ref={scroll} data-entity-scroll="">
            <div ref={stateRow} role="radiogroup" aria-label={online ? t('catalog:shared.status') : t('catalog:entityFilter.watchStatus')} data-entity-states=""
              hidden={!filtered} onPointerLeave={stateGlide.leave} onKeyDown={radioGroupKeys}>
              {stateOptions.map((option, index) => (
                <button key={option.k} type="button" data-entity-state={option.k} data-entity-press=""
                  {...radioKey(stateNow === option.k, index === 0 && !stateOptions.some(other => other.k === stateNow))}
                  onPointerEnter={stateGlide.hover}
                  onClick={() => {
                    if (stateNow === option.k) return;
                    if (online) actions.onlineStatus(option.k); else actions.setState(option.k);
                  }}>
                  {option.label}
                </button>
              ))}
              {tagChoices.length ? <Sep /> : null}
            </div>
            {/* 标签只在作品视图出：计数数的是作品，摆到名册或照片上对不上号，点一下还会把视图拨回作品。 */}
            <div ref={tagRow} data-entity-tags="">
              <FilterTagStrip choices={tagChoices} onSelect={toggleTag} pending={filtered && props.busy} />
            </div>
          </div>
        </>}
        bottom={<Head {...props} fields={fields} />}
      />
    </>
  );
}

const ONLINE_MEDIA = [['videos', t('catalog:shared.videos'), 'play', 'video'], ['images', t('catalog:entityFilter.images'), 'pics', 'image']] as const;

/** 在线视图左端那两枚圆键，同关注页：这一屏摆视频还是图片。 */
function OnlineMediaKeys({ head, row, glide, onMedia }: {
  head: EntityOnlineHead;
  row: RefObject<HTMLDivElement | null>;
  glide: ReturnType<typeof useViewGlide>;
  onMedia(media: 'videos' | 'images'): void;
}) {
  return (
    <div ref={row} role="radiogroup" aria-label={t('catalog:entityFilter.onlineMediaType')} data-entity-media="" data-online-media=""
      onPointerLeave={glide.leave} onKeyDown={radioGroupKeys}>
      {ONLINE_MEDIA.map(([value, text, symbol, kind]) => {
        const title = `${text} ${Math.max(0, head.mediaCounts?.[value] || 0).toLocaleString()}`;
        return (
          <button key={value} type="button" data-media-view={value} data-media-icon={kind}
            {...radioKey(head.media === value)} aria-label={title} title={title} onPointerEnter={glide.hover}
            onClick={() => { if (head.media !== value) onMedia(value) }} dangerouslySetInnerHTML={{ __html: icon(symbol) }} />
        );
      })}
    </div>
  );
}

function OnlineSourceFilter({ head, onSelect, label }: { head: EntityOnlineHead; label: string; orderKey: string; onSelect(id: string): void }) {
  return <FilterDropdown single id="entity-online-source" label={label}
    choices={head.providers.map(([id, label]) => ({ id, label, selected: head.provider === id,
      leading: <span aria-hidden className="size-4 shrink-0 [&>img]:size-full"
        dangerouslySetInnerHTML={{ __html: sourceIcon(id) }} /> }))}
    onSelect={onSelect} onClear={head.provider ? () => onSelect('') : undefined} />;
}

/** 名册、视频、照片与在线是互斥视图，共用一组圆键：它们回答的是同一个问题。键名带上数目，悬停读得到。
 *  前三样是本地数据库里的东西，在线是关注里还没入库的更新，所以排在最末。 */
function ViewKeys({ keys, view, row, glide, onView }: {
  keys: EntityViewKeys;
  view: EntityView;
  row: RefObject<HTMLDivElement | null>;
  glide: ReturnType<typeof useViewGlide>;
  onView(view: EntityView): void;
}) {
  const buttons: { value: EntityView; text: string; count: number; symbol: string; kind: string }[] = [];
  if (keys.people) buttons.push({ value: 'people', text: keys.people.label, count: keys.people.count, symbol: keys.people.icon, kind: 'people' });
  if (keys.videos) buttons.push({ value: 'videos', text: t('catalog:shared.videos'), count: keys.videos.count, symbol: 'play', kind: 'video' });
  if (keys.photos) buttons.push({ value: 'photos', text: t('catalog:entityFilter.photos'), count: keys.photos.count, symbol: 'pics', kind: 'image' });
  if (keys.online) buttons.push({ value: 'online', text: t('catalog:shared.online'), count: keys.online.count, symbol: 'rss', kind: 'online' });
  return (
    <div ref={row} role="radiogroup" aria-label={keys.label} data-entity-media="" onPointerLeave={glide.leave} onKeyDown={radioGroupKeys}>
      {buttons.map(({ value, text, count, symbol, kind }, index) => {
        const title = `${text} ${Math.max(0, count || 0).toLocaleString()}`;
        return (
          <button key={value} type="button" data-media-view={value} data-media-icon={kind}
            {...radioKey(view === value, index === 0 && !buttons.some(button => button.value === view))} aria-label={title} title={title} onPointerEnter={glide.hover}
            onClick={() => onView(value)} dangerouslySetInnerHTML={{ __html: icon(symbol) }} />
        );
      })}
    </div>
  );
}

/** 生效的作品筛选。跟浮层分开摆在它上面：它说的是「现在加了哪些」，一颗一颗撤得掉。首页那条
 *  （`catalog-filter`）是同一枚。 */
export function Combo({ items, hidden, actions }: {
  items: EntityComboItem[]; hidden: boolean; actions: Pick<EntityFilterActions, 'toggleTag' | 'clearFilter' | 'clearAll'>;
}) {
  return (
    <div data-entity-combo="" hidden={hidden}>
      {items.length ? (
        <>
          {items.map((item) => (
            <span key={`${item.kind}:${item.key}`} data-combo-chip="">
              {item.label}
              <button type="button" aria-label={t('catalog:entityFilter.removeChip', { label: item.label })}
                onClick={() => (item.kind === 'untag' ? actions.toggleTag(item.key) : actions.clearFilter(item.key))}>
                ✕
              </button>
            </span>
          ))}
          <button type="button" data-combo-clear="" onClick={actions.clearAll}>{t('catalog:entityFilter.clearAll')}</button>
        </>
      ) : null}
    </div>
  );
}

/** 下排：读数，加这一种视图自己的那几枚控件。名册只有读数。 */
function Head(props: EntityFilterProps & { fields: ReactNode }) {
  const { view, readout, busy, video, photo, actions, helpers } = props;
  return (
    <>
      {view === 'photos' && photo?.back ? (
        <button type="button" data-photo-back="" onClick={actions.photoBack}>
          <span className="contents" dangerouslySetInnerHTML={{ __html: icon('chevron-left') }} /><span>{t('catalog:entityFilter.allPhotos')}</span>
        </button>
      ) : null}
      <Readout text={readout} busy={busy} />
      <LibraryShortcuts currentHref={() => location.pathname + location.search} />
      {/* 查找框不跟着排序键走：筛到一部不剩时那一排收起，框还得留着改词。 */}
      {view === 'videos' ? (
        <FilterSearch label={t('catalog:entityFilter.search')} value={props.query}
          onQuery={(q) => { if (q !== props.query) actions.setQuery(q) }} />
      ) : null}
      {view === 'videos' && video ? <VideoControls head={video} actions={actions} fields={props.fields} /> : null}
      {view === 'photos' && photo ? <PhotoControls head={photo} actions={actions} helpers={helpers} /> : null}
      {view === 'online' && props.online ? <OnlineControls head={props.online} actions={actions} fields={props.fields} /> : null}
    </>
  );
}

/** 读数等待时保留旧文字，筛选框及其它控件保持原位。 */
function Readout({ text, busy }: { text: string; busy: boolean }) {
  return (
    <h3 data-entity-readout="">
      <AsyncText text={busy ? undefined : text} busy={busy} placeholder={<span data-skeleton="count" aria-hidden
        className="relative inline-block h-3.5 w-24 rounded-md align-middle skeleton-sheen" />} />
    </h3>
  );
}

/** 玻璃上的分段开关：卡片版式、图片布局。选中那一格是浮层选中态那块料。关注页与首页浮层用的是
 *  同一枚；`name` 给那一组单选框一个表单名（首页那组叫 `home-layout`／`jav-layout`）。 */
export function Segments({ name, label, value, options, onChange }: {
  name?: string; label: string; value: string; options: readonly SegmentOption[]; onChange(value: string): void;
}) {
  return (
    <GlassSegmentGroup name={name} aria-label={label} orientation="horizontal" value={value} onChange={onChange}
      data-entity-layout="" className={SEGMENTED_GLASS_TRACK}>
      {options.map(([option, text, symbol]) => {
        const Glyph = spriteGlyph(symbol);
        return (
          <Radio key={option} value={option} aria-label={text} data-glass-segment="" className={SEGMENT_GLASS}>
            <span title={text} className="contents"><Glyph className="size-4" /></span>
          </Radio>
        );
      })}
    </GlassSegmentGroup>
  );
}

export function Shuffle({ onPress, busy = false }: { onPress(): void; busy?: boolean }) {
  return (
    <FilterIconButton data-entity-batch="" label={t('catalog:entityFilter.shuffle')} busy={busy} busyStyle="strand" icon={ShuffleIcon} onPress={onPress} />
  );
}

/** 作品视图：换一批、JAV 语境下的卡片版式，排序键一律排在最末，挨着它说明的那批内容。 */
function VideoControls({ head, actions, fields }: { head: EntityVideoHead; actions: EntityFilterActions; fields: ReactNode }) {
  return (
    <FilterToolbarControls tools={<>
      <Shuffle onPress={() => void actions.reshuffle()} />
      <CatalogDisplayControls cardLayout={head.jav ? (
        <Segments label={t('catalog:entityFilter.javCardLayout')} value={head.jav.layout} options={head.jav.options} onChange={actions.setJavLayout} />
      ) : null} folders={<FolderBrowseToggle />} />
    </>} fields={fields} sorts={<SortKeys group={head.jav ? 'jav' : 'catalog'} sorts={head.sorts} onSort={actions.setSort} />} />
  );
}

/** 在线视图的下排，同关注页：换一批，图片墙上多图片布局与「仅显示图片」，排序键排在最末。 */
function OnlineControls({ head, actions, fields }: { head: EntityOnlineHead; actions: EntityFilterActions; fields: ReactNode }) {
  return (
    <FilterToolbarControls tools={<>
      <Shuffle onPress={actions.onlineShuffle} />
      {head.media === 'images' ? (
        <>
          <Segments label={t('catalog:entityFilter.imageLayout')} value={head.photoLayout} options={head.photoLayouts} onChange={actions.setPhotoLayout} />
          <button type="button" data-follow-images-only="" aria-pressed={head.imagesOnly} title={t('catalog:entityFilter.imagesOnly')}
            aria-label={t('catalog:entityFilter.imagesOnly')} onClick={() => actions.onlineImagesOnly(!head.imagesOnly)}>
            {head.imagesOnly ? <span data-view-glide="" aria-hidden="true" /> : null}
            <span className="contents" dangerouslySetInnerHTML={{ __html: icon('captions-off') }} />
          </button>
        </>
      ) : null}
    </>} fields={fields} sorts={<SortKeys group="follow" sorts={head.sorts} onSort={actions.onlineSort} />} />
  );
}

/** 照片视图：这一排不给排序键（数据库里图片只有文件名、体积和来源），只放换一批、图片布局，
 *  在一个图集里再加那两枚源文件键。换一批的键自己转圈，等到新的一面墙回来。 */
function PhotoControls({ head, actions, helpers }: {
  head: EntityPhotoHead; actions: EntityFilterActions; helpers: EntityFilterHelpers;
}) {
  const [shuffling, setShuffling] = useState(false);
  const tools = useRef<HTMLSpanElement>(null);
  const toolsHtml = head.back ? helpers.sourceToolsHtml(head.setId) : '';
  useEffect(() => { if (tools.current && toolsHtml) helpers.wireSourceTools(tools.current) }, [helpers, toolsHtml]);
  const shuffle = () => {
    setShuffling(true);
    actions.reshuffle().finally(() => setShuffling(false));
  };
  return (
    <span data-entity-sorts="">
      {head.shuffle ? <Shuffle onPress={shuffle} busy={shuffling} /> : null}
      <Segments label={t('catalog:entityFilter.imageLayout')} value={head.layout} options={head.layouts} onChange={actions.setPhotoLayout} />
      {toolsHtml ? <span ref={tools} data-entity-srctools="" dangerouslySetInnerHTML={{ __html: toolsHtml }} /> : null}
    </span>
  );
}
