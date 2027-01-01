/* 侧栏的头尾两处（常驻组件 `sidebar` 的一部分）：媒体库切换弹层里的内容，与底栏的明暗、配色两枚键。
 *
 * 结构照 Board UI Sidebar 的头部切换器（`dashboard-team-menu`：标题、一列可选行、底部一枚动作键）和
 * 底部区（`theme-toggle` 的 `sidebar-segmented` 那一档：两枚圆键与一块随选中项滑动的底）。上游
 * `ThemeToggle` 自己存一份 `boardui:theme`、只认 `<html class="dark">`，Peach 的主题是三档（含跟随系统）
 * 且随界面偏好同步，所以借结构、不装源码；样式仍是 `web/board.css` 里那几条玻璃规则。
 *
 * 宿主不包 `.peach-react`：明暗键、配色钮与媒体库那几行都是玻璃面上的定制件，用 React Aria 的无样式
 * `Button` 拿键盘与按压语义，外观按 data 属性写在 `web/board.css`，和壳先画的那份骨架共用。
 * 只有「管理媒体库」是一枚标准按钮，单独套一层 `.peach-react` 画成 Board UI `Button`。
 *
 * 弹层与卡的外壳、锚定、开合和 Esc 归壳（`application/chrome.js`）：它们与品牌键、设置钮一样是壳里
 * 几张浮层共用的那一套，换成 React Aria 的 Popover 要把玻璃材质与开合动效再复刻一遍。 */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { Button as AriaButton } from 'react-aria-components';

import { subscribeTheme, themeIsDark, wireGlowButton } from '@peach/appearance';
import { api, esc, icon } from '@peach/legacy/core';
import { MEDIA_SOURCE_ICONS, wireAnchoredMenu } from '@peach/legacy/ui';
import { Button } from '@/components/base/buttons/button';

import { orderLibraries, publishLibraries, type LibraryRow } from '../../library-catalog';
import { transitionTheme } from '../../theme-transition';
import { t } from '../../i18n';
import { useViewGlide } from '../components/use-view-glide';
import { Icon } from '../settings-panel/icon';
import type { SidebarChrome, SidebarHost } from './sidebar-api';

/* ── 底栏 ── */

/** 骨架那几个节点带着这枚标记，组件画上之后撤掉。 */
export const FOOT_SKELETON = 'data-sidebar-foot-skeleton';

/** 底栏：明暗两档一组，配色钮与壳的设置钮一组。展开时从左到右、收起成图标列时从上到下，键盘焦点同一顺序。 */
export function SidebarFoot({ chrome }: { chrome: SidebarChrome }) {
  /* 主题一换就同步画完，不等 React 排期：`applyTheme` 挂的「关过渡」样式只留到下一帧，明暗键滑块的位移
     要在这一帧里起步（关过渡那条规则唯独放过它），晚一拍就成了瞬移。 */
  const [dark, setDark] = useState(themeIsDark);
  useLayoutEffect(() => {
    setDark(themeIsDark());
    return subscribeTheme(() => flushSync(() => setDark(themeIsDark())));
  }, []);
  const actions = useRef<HTMLDivElement | null>(null);
  const glow = useRef<HTMLButtonElement | null>(null);

  /* 骨架撤掉、设置钮挪进来放在同一个布局阶段：画上的那一帧底栏就是完整的，尺寸与骨架相同。
     卸下时设置钮先放回底栏外壳，不跟着这一层一起离开页面；壳收起时它自己再回顶栏。 */
  useLayoutEffect(() => {
    const row = actions.current;
    const { foot, settings } = chrome;
    if (row) row.append(settings);
    foot.querySelectorAll(`:scope > [${FOOT_SKELETON}]`).forEach(node => node.remove());
    return () => { if (settings.parentElement === row && foot.isConnected) foot.append(settings) };
  }, [chrome]);

  /* 配色钮上画的就是它管的那两样（光晕色与强调色）；卡锚在整条底栏上，和媒体库弹层互斥。 */
  useEffect(() => {
    const button = glow.current;
    if (!button) return;
    const unpaint = wireGlowButton(button);
    const floating = wireAnchoredMenu(chrome.foot, button, chrome.glowMenu);
    return () => { floating.dispose(); unpaint() };
  }, [chrome]);

  const choose = (mode: 'light' | 'dark', button: HTMLElement) => {
    if (dark === (mode === 'dark')) return;
    // 换主题走整页的视图过渡：新状态那一帧里明暗键也得已经换好，订阅那一头同步画完。
    void transitionTheme(button, () => chrome.setTheme(mode));
  };
  return createPortal(<>
    <div data-theme-toggle={dark ? 'dark' : 'light'} role="group" aria-label={t('shell:themeToggle.group')}>
      <span data-theme-thumb="" aria-hidden="true" />
      <AriaButton data-board-theme="light" aria-label={t('shell:themeToggle.light')} aria-pressed={!dark}
        onPress={event => choose('light', event.target as HTMLElement)}><Icon name="sun" /></AriaButton>
      <AriaButton data-board-theme="dark" aria-label={t('shell:themeToggle.dark')} aria-pressed={dark}
        onPress={event => choose('dark', event.target as HTMLElement)}><Icon name="moon" /></AriaButton>
    </div>
    {/* 字形引 `#ri-palette-line`：它和设置分区「界面」那一枚是同一个意思，卡底部「详细设置」开的正是那一页。 */}
    {/* 开合归 `wireAnchoredMenu`（它直接听这枚键的 click），这里不接 `onPress`。 */}
    <div data-sidebar-foot-actions="" ref={actions}>
      <AriaButton ref={glow} data-glow-toggle="" id="boardGlowBtn" aria-label={t('settings:sidebarGlow.palette')}
        aria-haspopup="dialog" aria-expanded="false" aria-controls={chrome.glowMenu.id}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ri-palette-line" /></svg>
        <span data-glow-mark="" aria-hidden="true"><span data-glow-dot="glow" /><span data-glow-dot="accent" /></span>
      </AriaButton>
    </div>
  </>, chrome.foot);
}

/* ── 媒体库切换 ── */

interface Choice { id: string; name: string; glyph: string }

const ALL_LIBRARIES = '';

function markHtml(glyph: string): string {
  const source = MEDIA_SOURCE_ICONS[glyph];
  return source?.startsWith('data:') ? `<img src="${esc(source)}" alt="">` : icon(source || glyph);
}

function LibraryMark({ glyph }: { glyph: string }) {
  const source = MEDIA_SOURCE_ICONS[glyph];
  return source?.startsWith('data:') ? <img src={source} alt="" /> : <Icon name={source || glyph} />;
}

/** 当前选的是哪个媒体库：会话里记的那个 id，空串是全部。 */
const currentLibrary = () => sessionStorage.getItem('peach.library') || ALL_LIBRARIES;

/** 媒体库切换弹层里的内容：标题、一列媒体库与「管理媒体库」。取回媒体库后顺手把品牌键的名字与记号换成
 *  当前那一个；会话里记的媒体库已经不在了就按同名的那个改记、或回到全部，然后整页重载。 */
export function LibraryMenu({ chrome, store }: { chrome: SidebarChrome; store: SidebarHost['store'] }) {
  const [libraries, setLibraries] = useState<readonly LibraryRow[] | null>(null);
  const version = useSyncExternalStore(store.subscribe, store.version);
  const rows = useRef<HTMLDivElement | null>(null);
  const pane = useRef<HTMLSpanElement | null>(null);
  const [opened, setOpened] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    (api('/api/libraries', { signal: abort.signal }) as Promise<{ libraries: LibraryRow[] }>).then(data => {
      if (abort.signal.aborted) return;
      publishLibraries(data.libraries);
      const selected = currentLibrary();
      if (selected && !data.libraries.some(row => row.id === selected)) {
        const matching = data.libraries.filter(row => row.name === selected);
        if (matching.length === 1) sessionStorage.setItem('peach.library', matching[0]!.id);
        else sessionStorage.removeItem('peach.library');
        sessionStorage.removeItem('peach.library-label');
        location.reload();
        return;
      }
      setLibraries(data.libraries);
    }).catch(() => { if (!abort.signal.aborted) chrome.libraryMenu.hidden = true });
    return () => abort.abort();
  }, [chrome]);

  const current = currentLibrary();
  const choices: Choice[] | null = libraries ? orderLibraries([
    { id: ALL_LIBRARIES, name: t('shell:libraryPicker.allLibraries'), glyph: 'database' },
    ...libraries.map(row => ({ id: row.id, name: row.name, glyph: row.icon || 'database' })),
  ], [ALL_LIBRARIES, ...store.value.libraryOrder ?? []], choice => choice.id) : null;
  const shown = choices?.find(choice => choice.id === current);

  /* 品牌键是壳的节点：名字与记号照当前媒体库写，名字记进会话，下次首帧就先写它。 */
  useLayoutEffect(() => {
    if (!shown) return;
    const name = shown.name;
    sessionStorage.setItem('peach.library-label', name);
    const title = chrome.brand.querySelector('h1');
    if (title) title.textContent = name;
    const mark = chrome.brand.querySelector('.mark');
    if (mark) mark.innerHTML = markHtml(shown.glyph);
  }, [chrome, shown?.name, shown?.glyph]);

  /* 弹层打开时焦点落到第一行，玻璃按这一刻量得到的尺寸落位（收着时量不到，玻璃先收起来）。 */
  useEffect(() => {
    const menu = chrome.libraryMenu;
    const toggled = (event: Event) => {
      if ((event as ToggleEvent).newState !== 'open') return;
      menu.querySelector<HTMLElement>('button')?.focus();
      setOpened(count => count + 1);
    };
    menu.addEventListener('toggle', toggled);
    return () => menu.removeEventListener('toggle', toggled);
  }, [chrome]);

  /* 指到哪一行玻璃就滑到哪一行，离开这一列滑回当前那一个；`aria-pressed` 全程不动，移过去不是选中。
     同侧栏导航与筛选条是同一块玻璃、同一段位移。 */
  const glide = useViewGlide(pane, rows, 'button[aria-pressed="true"]', `${opened}:${version}:${choices?.length ?? 0}`, { axis: 'y' });

  const pick = (choice: Choice) => {
    sessionStorage.setItem('peach.library', choice.id);
    sessionStorage.setItem('peach.library-label', choice.name);
    location.assign('/');
  };
  return createPortal(<>
    <p>{t('shell:shared.library')}</p>
    <div data-library-rows="" ref={rows} onPointerLeave={glide.leave}>
      <span data-view-glide="" aria-hidden="true" ref={pane} />
      {(choices || []).map(choice => (
        <AriaButton key={choice.id} data-library={choice.id} aria-pressed={choice.id === current}
          onPointerEnter={glide.hover} onPress={() => pick(choice)}>
          <span data-library-avatar=""><LibraryMark glyph={choice.glyph} /></span>
          <span>{choice.name}</span>
        </AriaButton>
      ))}
    </div>
    <footer>
      <div className="peach-react">
        <Button size="medium" variant="primary" className="w-full" data-library-manage=""
          onClick={() => chrome.manageLibraries()}>{t('manage:syncMenu.manageLibraries')}</Button>
      </div>
    </footer>
  </>, chrome.libraryMenu);
}
