import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, describe, it } from 'node:test';
import type { Browser } from 'playwright-core';
import { launch, layout, settle, visit, VIEWPORTS } from './harness.ts';

const SITES = JSON.parse(readFileSync(new URL('../../web/integrations/jav-sites.json', import.meta.url), 'utf8')).sites;
const SCRIPT = readFileSync(new URL('../../web/integrations/peach-jav.user.js', import.meta.url), 'utf8');
const RELEASE = JSON.parse(readFileSync(new URL('../../web/integrations/jav-userscript-release.json', import.meta.url), 'utf8'));
const USERSCRIPT = { version: RELEASE.version, minimum_version: RELEASE.bridge_min_version, install_url: RELEASE.install_url };

describe('浏览器添加 JAV 设置', () => {
  let browser: Browser;
  before(async () => { browser = await launch(); });
  after(async () => { await browser?.close(); });
  for (const viewport of VIEWPORTS) {
    it(`${viewport.name}：连接此浏览器并独立更改下载到网盘或本地的目标`, async () => {
      const opened = await visit(browser, '/settings/downloads', viewport);
      const { page } = opened;
      try {
        let enabled = false, provider = '', approve = false;
        const posted: string[] = [];
        await page.route('**/api/configuration/jav-browser/release', route => route.fulfill({ json:{ version:RELEASE.version } }));
        await page.route('**/integrations/peach-userscript-bridge', route => route.fulfill({
          contentType:'text/html', body:'<!doctype html><meta name="peach-userscript-bridge" content="1">'
            + '<script>window.GM_getValue=(k,d)=>JSON.parse(localStorage.getItem(k)??"null")??d;'
            + 'window.GM_setValue=(k,v)=>localStorage.setItem(k,JSON.stringify(v));</script><script>'
            + SCRIPT.replaceAll('</script', '<\\/script') + '</script>',
        }));
        await page.route('**/api/configuration/jav-browser', async route => {
          if (route.request().method() === 'POST') {
            const body = route.request().postDataJSON();
            posted.push(body.action);
            if (body.action === 'pair') return route.fulfill({ json:{ token:'t'.repeat(43) } });
            if (body.action === 'destination') provider = body.provider;
            if (body.action === 'activate') enabled = true;
            if (body.action === 'disable') enabled = false;
          }
          await route.fulfill({ json:{ enabled, provider, active_provider:provider, available:true,
            userscript:USERSCRIPT, sites:SITES, want_on_no_match:true, providers:[
              { key:'pikpak', label:'PikPak', configured:true, target:'/Movies' },
              { key:'qbittorrent', label:'qBittorrent', configured:true, target:'/local/videos' },
            ] } });
        });
        page.on('dialog', dialog => approve ? dialog.accept() : dialog.dismiss());
        await page.reload();
        const region = page.getByRole('region', { name:'浏览器添加 JAV', exact:true });
        const connect = region.getByRole('button', { name:'连接此浏览器' });
        await connect.click();
        await region.getByText('已取消连接。', { exact:true }).waitFor();
        assert.deepEqual(posted, ['pair']);
        approve = true;
        await connect.click();
        await region.locator('[data-userscript-status]').getByText('已连接', { exact:true }).waitFor();
        assert.equal(await connect.count(), 0);
        assert.equal(await region.getByRole('button', { name:'重新连接', exact:true }).isEnabled(), true);
        assert.equal(await region.locator('a[href="#downloads-local"]').count(), 0);
        assert.deepEqual(posted, ['pair', 'pair', 'confirm', 'activate']);
        const channel = region.locator('button[aria-haspopup="listbox"]');
        for (const [option, path] of [['网盘 · PikPak','/Movies'], ['本地 · qBittorrent','/local/videos']] as const) {
          await channel.click();
          assert.equal(await page.getByRole('option').count(), 2);
          const target = page.getByRole('option', { name:option, exact:true });
          assert.equal(await target.locator('img').count(), 1);
          await target.click();
          await region.getByText('目标目录：' + path, { exact:true }).waitFor();
          assert.equal(await region.locator('[data-userscript-status]').getByText('已连接', { exact:true }).isVisible(), true);
        }
        await region.getByRole('button', { name:'清除默认渠道' }).click();
        await region.getByText('选择下载渠道', { exact:true }).waitFor();
        assert.equal(provider, '');
        await region.getByRole('button', { name:'断开所有浏览器' }).click();
        await region.getByText('未启用', { exact:true }).waitFor();
        assert.deepEqual(posted, ['pair', 'pair', 'confirm', 'activate', 'destination', 'destination', 'destination', 'disable']);
        await settle(page);
        assert.ok((await layout(page)).scrollWidth <= viewport.width + 1);
        assert.deepEqual(opened.problems, []);
        await region.screenshot({ path:`../build/jav-browser-settings-${viewport.name}.png` });
      } finally { await opened.close(); }
    });
  }

  it('「没找到资源时加入想要」默认开启，切换即写入账本设置，写入失败退回原值', async () => {
    const opened = await visit(browser, '/settings/library?section=' + encodeURIComponent('下载渠道'), VIEWPORTS[0]!);
    const { page } = opened;
    try {
      await page.route('**/api/configuration/jav-browser', route => route.fulfill({ json: {
        enabled: true, provider: '115', available: true, userscript: USERSCRIPT, want_on_no_match: true,
        providers: [{ key: '115', label: '115', configured: true, target: '/Movies' }],
      } }));
      const posted: unknown[] = [];
      let failing = false;
      await page.route('**/api/settings', async route => {
        if (route.request().method() !== 'POST') return route.fallback();
        posted.push(route.request().postDataJSON());
        await (failing ? route.fulfill({ status: 500, json: { error: '写入失败' } }) : route.fulfill({ json: { ok: true } }));
      });
      await page.reload();
      const region = page.getByRole('region', { name: '浏览器添加 JAV', exact: true });
      const toggle = region.getByRole('switch', { name: '没找到资源时加入想要', exact: true });
      const face = toggle.locator('xpath=ancestor::label[1]');
      const settled = (checked: boolean) => toggle.and(page.locator(checked ? ':enabled:checked' : ':enabled:not(:checked)'))
        .waitFor({ state: 'attached', timeout: 10_000 });
      await settled(true);
      await face.click();
      await settled(false);
      assert.deepEqual(posted, [{ javBrowserWantOnNoMatch: false }]);
      failing = true;
      await face.click();
      await region.getByText('写入失败').waitFor();
      await settled(false);
      assert.deepEqual(posted, [{ javBrowserWantOnNoMatch: false }, { javBrowserWantOnNoMatch: true }]);
      assert.deepEqual(opened.problems.filter(problem => !String(problem).includes('500')), []);
    } finally { await opened.close(); }
  });

  it('桥接页延迟加载仍能检测脚本，未知来源消息不改变检测结果', async () => {
    const opened = await visit(browser, '/settings/library?section=' + encodeURIComponent('下载渠道'), VIEWPORTS[0]!);
    const { page } = opened;
    try {
      await page.route('**/api/configuration/jav-browser', route => route.fulfill({ json: {
        enabled: true, provider: '115', available: true, userscript: USERSCRIPT,
        providers: [{ key: '115', label: '115', configured: true, target: '/Movies' }],
      } }));
      let installed = true;
      await page.route('**/api/configuration/jav-browser/release', route => route.fulfill({ json:{ version:RELEASE.version } }));
      await page.route('**/integrations/peach-userscript-bridge', async route => {
        if (installed) await new Promise(resolve => setTimeout(resolve, 3500));
        await route.fulfill({ contentType: 'text/html', body: '<!doctype html><meta name="peach-userscript-bridge" content="1">'
          + (installed ? '<script>window.GM_getValue=(key,fallback)=>({"peach.jav.base":location.origin,"peach.jav.token":"test-only-stored-token"})[key]??fallback;</script><script>'
            + SCRIPT.replaceAll('</script', '<\\/script') + '</script>' : '') });
      });
      await page.reload();
      const region = page.getByRole('region', { name: '浏览器添加 JAV', exact: true });
      const connection = region.locator('[data-userscript-status] [data-connection-tone]');
      await connection.getByText('已连接', { exact: true }).waitFor();
      assert.equal(await connection.getAttribute('data-connection-tone'), 'success');
      await region.getByText(`用户脚本 v${RELEASE.version}`, { exact: true }).waitFor();
      assert.equal(await region.getByRole('link', { name: '安装 Peach 用户脚本' }).count(), 0);
      assert.equal(await region.getByLabel('浏览器添加专用令牌', { exact: true }).count(), 0);
      installed = false;
      await region.getByRole('button', { name: '重新检测', exact: true }).click();
      await connection.getByText('未检测到', { exact: true }).waitFor();
      assert.equal(await connection.getAttribute('data-connection-tone'), 'neutral');
      await page.evaluate(() => window.postMessage({ type: 'peach-userscript:ready', protocol: 1,
        version: '9.0.0', paired: true, nonce: crypto.randomUUID() }, location.origin));
      assert.equal(await connection.getByText('未检测到', { exact: true }).count(), 1);
      const install = region.getByRole('link', { name:'安装 Peach 用户脚本' });
      assert.equal(await install.getAttribute('href'), RELEASE.install_url);
      assert.equal(await region.getByRole('button', { name:'连接此浏览器', exact:true }).count(), 0);
      assert.notEqual(await install.evaluate(link => getComputedStyle(link).backgroundImage), 'none');
      assert.ok((await region.innerText()).includes('允许用户脚本'));
      assert.equal(await region.getByRole('link', { name: 'Tampermonkey 权限设置说明' }).getAttribute('href'),
        'https://www.tampermonkey.net/faq.php#Q209');
      assert.deepEqual(opened.problems, []);
    } finally { await opened.close(); }
  });
});
