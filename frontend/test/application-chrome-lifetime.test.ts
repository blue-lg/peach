import { afterEach, expect, it, vi } from 'vitest';

const probes = vi.hoisted(() => ({
  menus: vi.fn(() => ({ setOpen: vi.fn(), isOpen: () => false, dispose: vi.fn() })),
  paintGlow: vi.fn(), theme: vi.fn(), openDrawer: vi.fn(),
  preferences: {
    appSettings: { theme: 'dark', homeGlow: { on: false } }, saveSettings: vi.fn(), settingsStore: {},
    sidebarChrome: null as Record<string, unknown> | null,
    placeSidebarHead: undefined as (() => void) | undefined,
    syncGlassOptics: undefined as (() => void) | undefined,
  },
}));
vi.mock('../src/ui-kit', () => ({ closeAnchoredMenu: vi.fn(), wireAnchoredMenu: probes.menus }));
vi.mock('../src/application/layout.js', () => ({ narrowShell: () => false, openDrawer: probes.openDrawer, openSettings: vi.fn() }));
vi.mock('../src/application/playlists.js', () => ({ openConfigurationSection: vi.fn() }));
vi.mock('../src/application/preferences.js', () => ({ preferencesState: probes.preferences }));
vi.mock('../src/appearance/theme', () => ({ applyTheme: probes.theme }));
vi.mock('../src/appearance/glow', () => ({ paintGlowButton: probes.paintGlow }));
vi.mock('../src/react/application-residents', () => ({ loadGlowPicker: () => Promise.resolve() }));

afterEach(async () => {
  const effects = await import('../src/application/effects');
  effects.applicationEffects.dispose();
  document.body.innerHTML = ''; document.documentElement.classList.remove('dark');
  vi.restoreAllMocks(); vi.unstubAllGlobals();
});

it('侧栏原生节点复位、自建节点清退，交给组件的头尾接口随卸载撤回', async () => {
  probes.menus.mockClear(); probes.paintGlow.mockClear(); probes.preferences.sidebarChrome = null;
  vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Firefox');
  document.body.innerHTML = '<header><a id="brandHome"><span class="mark"></span><h1>原品牌</h1></a><button id="filterBtn"></button><button id="settingsBtn"></button><i id="tail"></i></header><aside id="drawer"><div id="drawerScroll"><div data-sidebar-head></div></div></aside><main id="main"></main>';
  const nativeNodes = ['brandHome', 'filterBtn', 'settingsBtn'].map(id => document.getElementById(id)!);
  const original = nativeNodes.map(node => ({ parent: node.parentNode, next: node.nextSibling }));
  document.documentElement.classList.add('dark');
  const effects = await import('../src/application/effects');
  effects.renewApplicationEffects();
  const chrome = await import('../src/application/chrome.js'); chrome.installChrome25();

  /* 组件接管前底栏已是完整骨架：明暗两档、配色钮（当场按配色画好）与挪进来的设置钮。 */
  const foot = document.querySelector('#drawer > .board-sidebar-foot')!;
  expect(foot.querySelectorAll('[data-sidebar-foot-skeleton]')).toHaveLength(2);
  expect(foot.querySelector('[data-theme-toggle="dark"] [data-board-theme="dark"]')?.getAttribute('aria-pressed')).toBe('true');
  expect(foot.querySelector('[data-sidebar-foot-actions] > #settingsBtn')).toBe(nativeNodes[2]);
  expect(probes.paintGlow).toHaveBeenCalledWith(foot.querySelector('[data-glow-toggle]'), probes.preferences.appSettings.homeGlow);
  const handed = probes.preferences.sidebarChrome as Record<string, unknown> | null;
  expect(handed?.foot).toBe(foot);
  expect(handed?.libraryMenu).toBe(document.querySelector('#boardLibraryMenu'));

  const scope = effects.applicationEffects;
  document.querySelector('[data-sidebar-head]')!.remove();
  scope.dispose();
  for (const [index, node] of nativeNodes.entries()) {
    expect(node.parentNode).toBe(original[index]?.parent);
    expect(node.nextSibling).toBe(original[index]?.next);
  }
  expect(nativeNodes[0]?.querySelector('h1')?.textContent).toBe('原品牌');
  expect(document.querySelectorAll('#boardLibraryMenu,#boardGlowMenu,.board-sidebar-foot,.board-library-chevron')).toHaveLength(0);
  expect(probes.menus.mock.results.every(result => result.type === 'return' && result.value.dispose.mock.calls.length === 1)).toBe(true);
  expect(probes.preferences.sidebarChrome).toBeNull();
  effects.renewApplicationEffects();
  chrome.installChrome25();
  expect(document.querySelectorAll('#boardLibraryMenu')).toHaveLength(1);
  effects.applicationEffects.dispose();
});
