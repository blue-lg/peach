import { expect, it, vi } from 'vitest';

import { MeasuredReading } from '../../src/react/follow-manage/measured-reading';
import { mountRoot } from './render';

it('未取得的读数显示同形骨架且不可交互，已取得的相邻读数先显示', async () => {
  const { host, rerender } = await mountRoot(<>
    <MeasuredReading field="creators" accent={0} figure={26} />
    <MeasuredReading field="subscriptions" accent={1} figure={undefined} />
  </>);
  const ready = host.querySelector('[data-measured-reading="creators"]')!;
  const waiting = host.querySelector('[data-measured-reading="subscriptions"]')!;
  expect(ready.textContent).toContain('26 位');
  expect(ready.querySelector('[aria-busy="true"]')).toBeNull();
  expect(waiting.getAttribute('aria-busy')).toBe('true');
  expect(waiting.querySelector('[inert]')?.getAttribute('aria-hidden')).toBe('true');
  expect(waiting.querySelector('button, a, input, img, video')).toBeNull();
  await rerender(<>
    <MeasuredReading field="creators" accent={0} figure={26} />
    <MeasuredReading field="subscriptions" accent={1} figure={0} />
  </>);
  expect(host.querySelector('[aria-busy="true"]')).toBeNull();
  expect(host.querySelector('[data-measured-reading="subscriptions"]')?.textContent).toContain('0 位');
});

it('首次读取失败显示读数不可用，后台重读失败保留已有数值', async () => {
  const { host, rerender } = await mountRoot(<MeasuredReading field="updates" accent={0} figure={undefined} failed />);
  expect(host.textContent).toContain('读数不可用');
  expect(host.querySelector('[aria-busy="true"]')).toBeNull();
  await rerender(<MeasuredReading field="updates" accent={0} figure={1250} failed />);
  expect(host.textContent).toContain((1250).toLocaleString());
  expect(host.textContent).not.toContain('读数不可用');
});

it('启用来源读作「已启用 / 总数」；有去处的读数整张卡可点', async () => {
  const open = vi.fn();
  const { host } = await mountRoot(<>
    <MeasuredReading field="enabled" accent={0} figure={8} total={12} onOpen={open} />
    <MeasuredReading field="releases" accent={1} figure={3} href="/jav" />
  </>);
  const enabled = host.querySelector<HTMLButtonElement>('button[data-measured-reading="enabled"]')!;
  expect(enabled.textContent).toContain('8 / 12');
  enabled.click();
  expect(open).toHaveBeenCalledOnce();
  expect(host.querySelector('a[data-measured-reading="releases"]')?.getAttribute('href')).toBe('/jav');
});
