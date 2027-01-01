/* 壳打开的表单弹层：保存为播放列表、加入播放列表、批量判定产地。 */
import { act } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { openBatchRegionDialog } from '../../src/react/batch-dock/batch-region-dialog';
import { openAddToPlaylistDialog, openSavePlaylistDialog } from '../../src/react/playlists/playlist-dialogs';
import { click, settle, type } from './render';

afterEach(() => document.body.replaceChildren());

const surface = (name: string) => document.querySelector<HTMLElement>(`[data-modal-surface]${name}`)!;
const confirm = (root: HTMLElement) => root.querySelector<HTMLButtonElement>('[data-modal-confirm]')!;
async function opened<T>(open: () => Promise<T>) {
  let pending!: Promise<T>;
  await act(async () => { pending = open() });
  await settle();
  return { pending };
}

it('保存为播放列表：预填标题并整段选中，限 80 字，空名称时原因留在弹层里', async () => {
  const save = vi.fn(async (name: string) => ({ id: 7, name }));
  const { pending } = await opened(() => openSavePlaylistDialog({ title: '周末 Mix', count: 12, save }));
  const dialog = surface('[data-playlist-dialog="save"]');
  const input = dialog.querySelector<HTMLInputElement>('input[name="name"]')!;
  expect(input.value).toBe('周末 Mix');
  expect(input.maxLength).toBe(80);
  expect(document.activeElement).toBe(input);
  expect([input.selectionStart, input.selectionEnd]).toEqual([0, '周末 Mix'.length]);
  await type(input, '   ');
  await click(confirm(dialog));
  await settle();
  expect(dialog.querySelector('[data-modal-error] [role="alert"]')?.textContent).toBe('播放列表名称不能为空');
  expect(save).not.toHaveBeenCalled();
  await type(input, ' 夜里看 ');
  await click(confirm(dialog));
  expect(await pending).toEqual({ confirmed: true, result: { id: 7, name: '夜里看' } });
});

it('加入播放列表：名称为空又没勾选时确认不可用，新建与勾选可同时提交', async () => {
  const add = vi.fn(async (pick: { name: string; chosen: number[] }) => pick);
  const { pending } = await opened(() => openAddToPlaylistDialog({ add,
    lists: [{ id: 1, name: '收藏', item_count: 3 }, { id: 2, name: '待看', item_count: 0 }] }));
  const dialog = surface('[data-playlist-dialog="add"]');
  expect(confirm(dialog).disabled).toBe(true);
  const boxes = [...dialog.querySelectorAll<HTMLInputElement>('[role="group"] input[type="checkbox"]')];
  expect(boxes).toHaveLength(2);
  await click(boxes[1]);
  expect(confirm(dialog).disabled).toBe(false);
  await type(dialog.querySelector<HTMLInputElement>('input[name="name"]'), ' 新列表 ');
  await click(confirm(dialog));
  expect(await pending).toEqual({ confirmed: true, result: { name: '新列表', chosen: [2] } });
});

it('加入播放列表：还没有列表时给提示，取消不写入', async () => {
  const add = vi.fn();
  const { pending } = await opened(() => openAddToPlaylistDialog({ add, lists: [] }));
  const dialog = surface('[data-playlist-dialog="add"]');
  expect(dialog.textContent).toContain('还没有播放列表，填个名称就能新建一份。');
  await click(dialog.querySelector('[data-modal-cancel]'));
  expect(await pending).toEqual({ confirmed: false });
  expect(add).not.toHaveBeenCalled();
});

it('批量判定产地：选中一项前确认不可用，交回选中的那一项', async () => {
  const apply = vi.fn(async (choice: { key: string; label: string }) => choice.key);
  const { pending } = await opened(() => openBatchRegionDialog({ description: '选中的 3 项归为同一产地。', apply,
    choices: [{ key: 'jp', label: '日本' }, { key: 'none', label: '清除判定' }] }));
  const dialog = surface('[data-batch-region-dialog]');
  expect(confirm(dialog).disabled).toBe(true);
  const radios = [...dialog.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  expect(radios).toHaveLength(2);
  await click(radios[1]);
  expect(confirm(dialog).disabled).toBe(false);
  await click(confirm(dialog));
  expect(await pending).toEqual({ confirmed: true, result: 'none' });
  expect(apply).toHaveBeenCalledWith({ key: 'none', label: '清除判定' });
});
