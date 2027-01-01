import { expect, it, vi } from 'vitest';

import { UserscriptStatus, userscriptVersionSupported } from '../../src/react/settings/userscript-status';
import { linkNamed, mount } from './render';

const release = { version: '0.8.0', minimum_version: '0.6.0', install_url: '/peach.user.js' };

async function render(version: string, paired = true, canPair = true, published: string | null = release.version) {
  const probe = { frame: { current: null }, attempt: 0, status: { version, paired, canPair }, retry: vi.fn(), exchange: vi.fn() };
  return mount(<UserscriptStatus enabled release={{ ...release, version:published }} probe={probe} connect={vi.fn()} recheck={vi.fn()} connecting={false} disabled={false} />);
}

it('未配对的旧脚本先提供更新入口，更新后可连接', async () => {
  const host = await render('0.7.20', false, false);
  expect(host.textContent).toContain('可更新');
  const actions = Array.from(host.querySelectorAll('a,button'), item => item.textContent);
  expect(actions).toEqual(['更新用户脚本', '重新检测']);
  expect(linkNamed('更新用户脚本', host)?.getAttribute('href')).toBe(release.install_url);
  const current = await render(release.version, false);
  expect(Array.from(current.querySelectorAll('a,button'), item => item.textContent)).toEqual(['连接此浏览器', '重新检测']);
});

it('兼容但低于最新版的脚本提供更新链接和可更新状态', async () => {
  const host = await render('0.7.0');
  expect(host.textContent).toContain('可更新');
  expect(host.textContent).toContain('Sleazy 已发布用户脚本 v0.8.0。');
  expect(host.textContent).not.toContain('需更新');
  expect(linkNamed('更新用户脚本', host)?.getAttribute('href')).toBe(release.install_url);
  expect(host.querySelector('[data-copy-key="userscript.available.message"]')).not.toBeNull();
});

it('低于最低兼容版本的脚本标明需更新和最低版本', async () => {
  const host = await render('0.5.0');
  expect(host.textContent).toContain('需更新');
  expect(host.textContent).toContain('请更新至 v0.6.0 或更高版本。');
  expect(linkNamed('更新用户脚本', host)).not.toBeNull();
});

it.each(['0.8.0', '0.9.0'])('版本 %s 满足当前发行版时保持连接状态', async (version) => {
  const host = await render(version);
  expect(host.textContent).toContain('已连接');
  expect(linkNamed('更新用户脚本', host)).toBeNull();
});

it('按版本分段比较兼容范围', () => {
  expect(userscriptVersionSupported('0.10.0', '0.9.0')).toBe(true);
  expect(userscriptVersionSupported('0.8.0', '0.8.1')).toBe(false);
});

it('公开最新版仍未支持配对时不重复提示更新，查询失败也不推断版本', async () => {
  for (const published of ['0.7.23', null]) {
    const host = await render('0.7.23', false, false, published);
    expect(host.textContent).toContain('暂不支持直接连接');
    expect(linkNamed('更新用户脚本', host)).toBeNull();
    expect(host.textContent?.includes('未能取得 Sleazy 公开版本')).toBe(published === null);
  }
});
