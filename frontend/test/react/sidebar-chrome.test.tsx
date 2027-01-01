/* 侧栏头尾（`react/sidebar/sidebar-chrome.tsx`）：底栏接过壳的骨架、明暗键跟主题走、配色钮接上配色卡；
 * 媒体库弹层按存好的顺序列出媒体库、写回品牌键、选一个就记进会话。
 * 玻璃滑块与视图过渡要量布局，由 e2e 在浏览器里走（`e2e/theme-switch.test.ts`）。 */
import { act } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { createSettingsStore } from '../../src/settings-store';
import { sidebarFootSkeletonHtml } from '../../src/sidebar-skeleton';
import { LibraryMenu, SidebarFoot } from '../../src/react/sidebar/sidebar-chrome';
import type { SidebarChrome } from '../../src/react/sidebar/sidebar-api';
import { click, mountRoot, settle } from './render';

const theme = vi.hoisted(() => ({ listeners: new Set<() => void>(), unpaint: vi.fn(), painted: [] as Element[] }));
vi.mock(import('@peach/appearance'), async (importOriginal) => ({
  ...await importOriginal(),
  subscribeTheme: (listener: () => void) => { theme.listeners.add(listener); return () => { theme.listeners.delete(listener) } },
  wireGlowButton: (button: HTMLElement) => { theme.painted.push(button); return theme.unpaint },
}));
const api = vi.hoisted(() => vi.fn());
vi.mock(import('@peach/legacy/core'), async (importOriginal) => ({ ...await importOriginal(), api }));

afterEach(() => {
  document.documentElement.classList.remove('dark');
  theme.listeners.clear(); theme.painted.length = 0; theme.unpaint.mockClear(); api.mockReset();
  sessionStorage.clear();
});

function shell(): SidebarChrome {
  const foot = document.createElement('div');
  foot.className = 'board-sidebar-foot';
  foot.innerHTML = sidebarFootSkeletonHtml(false);
  const settings = document.createElement('button');
  settings.id = 'settingsBtn';
  foot.querySelector('[data-sidebar-foot-actions]')!.append(settings);
  const glowMenu = document.createElement('div'); glowMenu.id = 'boardGlowMenu'; glowMenu.hidden = true;
  const libraryMenu = document.createElement('div'); libraryMenu.id = 'boardLibraryMenu';
  const brand = document.createElement('a'); brand.innerHTML = '<span class="mark"></span><h1></h1>';
  document.body.append(foot, glowMenu, libraryMenu, brand);
  return {
    foot, settings, glowMenu, libraryMenu, brand, closeLibraryMenu: vi.fn(), manageLibraries: vi.fn(),
    setTheme: vi.fn((mode: 'light' | 'dark') => {
      document.documentElement.classList.toggle('dark', mode === 'dark');
      theme.listeners.forEach(listener => listener());
    }),
  };
}

describe('侧栏底栏', () => {
  it('接过骨架：撤掉骨架、设置钮挪进同一组，配色钮接上配色卡；卸下时设置钮留在底栏', async () => {
    const chrome = shell();
    const { unmount } = await mountRoot(<SidebarFoot chrome={chrome} />);
    expect(chrome.foot.querySelectorAll('[data-sidebar-foot-skeleton]')).toHaveLength(0);
    expect(chrome.foot.querySelectorAll('[data-theme-toggle]')).toHaveLength(1);
    const glow = chrome.foot.querySelector<HTMLElement>('#boardGlowBtn')!;
    expect(glow.parentElement?.lastElementChild).toBe(chrome.settings);
    expect(glow.getAttribute('aria-controls')).toBe('boardGlowMenu');
    expect(theme.painted).toEqual([glow]);
    await click(glow);
    expect(chrome.glowMenu.hidden).toBe(false);
    expect(glow.getAttribute('aria-expanded')).toBe('true');
    await unmount();
    expect(chrome.settings.parentElement).toBe(chrome.foot);
    expect(theme.unpaint).toHaveBeenCalledTimes(1);
  });

  it('明暗两档报当前主题，点另一档换主题、点当前那档不动', async () => {
    const chrome = shell();
    await mountRoot(<SidebarFoot chrome={chrome} />);
    const pressed = () => chrome.foot.querySelector('[data-board-theme][aria-pressed="true"]')?.getAttribute('data-board-theme');
    expect(pressed()).toBe('light');
    await click(chrome.foot.querySelector('[data-board-theme="light"]'));
    expect(chrome.setTheme).not.toHaveBeenCalled();
    await click(chrome.foot.querySelector('[data-board-theme="dark"]'));
    expect(chrome.setTheme).toHaveBeenCalledWith('dark');
    expect(pressed()).toBe('dark');
    expect(chrome.foot.querySelector('[data-theme-toggle]')?.getAttribute('data-theme-toggle')).toBe('dark');
  });
});

describe('媒体库切换弹层', () => {
  const libraries = [{ id: 'a', name: '电影', icon: 'film' }, { id: 'b', name: '剧集' }];

  it('按存好的顺序列出媒体库，品牌键写当前那一个，选一个就记进会话', async () => {
    const chrome = shell();
    sessionStorage.setItem('peach.library', 'a');
    api.mockResolvedValue({ libraries });
    const assign = vi.fn();
    vi.stubGlobal('location', { ...location, assign, reload: vi.fn() });
    const store = createSettingsStore('test', { sidebarOrder: [] as string[], libraryOrder: ['b', 'a'] });
    await mountRoot(<LibraryMenu chrome={chrome} store={store} />);
    await settle();
    const rows = [...chrome.libraryMenu.querySelectorAll<HTMLElement>('[data-library]')];
    expect(rows.map(row => row.getAttribute('data-library'))).toEqual(['', 'b', 'a']);
    expect(rows.map(row => row.getAttribute('aria-pressed'))).toEqual(['false', 'false', 'true']);
    expect(chrome.brand.querySelector('h1')?.textContent).toBe('电影');
    expect(sessionStorage.getItem('peach.library-label')).toBe('电影');
    await click(rows[1]);
    expect(sessionStorage.getItem('peach.library')).toBe('b');
    expect(assign).toHaveBeenCalledWith('/');
    await click(chrome.libraryMenu.querySelector('[data-library-manage]'));
    expect(chrome.manageLibraries).toHaveBeenCalledTimes(1);
  });

  it('会话里记的媒体库已经不在：按同名改记后重载', async () => {
    const chrome = shell();
    sessionStorage.setItem('peach.library', '剧集');
    api.mockResolvedValue({ libraries });
    const reload = vi.fn();
    vi.stubGlobal('location', { ...location, reload, assign: vi.fn() });
    const store = createSettingsStore('test', { sidebarOrder: [] as string[] });
    await mountRoot(<LibraryMenu chrome={chrome} store={store} />);
    await act(async () => { await settle() });
    expect(sessionStorage.getItem('peach.library')).toBe('b');
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
