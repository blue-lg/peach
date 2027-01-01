import { act } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { confirmModal } from '../../src/react/components/confirm-modal';
import { click, settle } from './render';

const surface = () => document.querySelector<HTMLElement>('[data-confirm-modal]');
const open = async (options: Parameters<typeof confirmModal>[0]) => {
  let pending!: ReturnType<typeof confirmModal>;
  await act(async () => { pending = confirmModal(options) });
  await settle();
  return { pending };
};

afterEach(() => { document.body.replaceChildren(); vi.useRealTimers(); vi.restoreAllMocks() });

it('确认清单逐条呈现文件名，文件名保持纯文本', async () => {
  const names = ['作品一.mp4', '<img src=x onerror=alert(1)>.mp4'];
  const { pending } = await open({title:'清理记录',body:'清理 2 项',items:names,confirmLabel:'清理记录'});
  const list = surface()!.querySelector('ul')!;
  expect([...list.children].map(item => item.textContent)).toEqual(names);
  expect(list.querySelector('img')).toBeNull();
  expect(list.getAttribute('tabindex')).toBe('0');
  await click(surface()!.querySelector('[data-modal-cancel]'));
  expect((await pending).confirmed).toBe(false);
  expect(surface()).toBeNull();
});

it('普通确认带关闭键，危险操作读作 alertdialog、聚焦取消、关闭归还焦点', async () => {
  const { pending: plain } = await open({title:'标为已看过',body:'标记 2 项',confirmLabel:'标为已看过'});
  await click(surface()!.querySelector('[data-modal-close]'));
  expect((await plain).confirmed).toBe(false);

  const trigger = document.createElement('button'); document.body.append(trigger); trigger.focus();
  const write = vi.fn();
  const { pending } = await open({title:'清理记录',body:'清理 2 项',confirmLabel:'清理记录',danger:true,onConfirm:write});
  const cancel = surface()!.querySelector<HTMLButtonElement>('[data-modal-cancel]')!;
  expect(document.activeElement).toBe(cancel);
  const dialog = document.querySelector('[role="alertdialog"]')!;
  expect(document.getElementById(dialog.getAttribute('aria-describedby')!)?.textContent).toBe('清理 2 项');
  expect(surface()!.querySelector('[data-modal-close]')).toBeNull();
  await click(cancel);
  expect((await pending).confirmed).toBe(false);
  expect(write).not.toHaveBeenCalled(); expect(document.activeElement).toBe(trigger);
});

it('等待写入时阻止重复提交和关闭，失败保留弹层可重试', async () => {
  let reject!: (error: Error) => void;
  const write = vi.fn().mockImplementationOnce(() => new Promise((_, fail) => { reject = fail; })).mockResolvedValueOnce('done');
  const { pending } = await open({title:'清理记录',body:'清理 2 项',confirmLabel:'清理记录',onConfirm:write});
  const accept = surface()!.querySelector<HTMLButtonElement>('[data-modal-confirm]')!;
  await click(accept); await click(accept);
  expect(accept.getAttribute('aria-busy')).toBe('true');
  await click(surface()!.querySelector('[data-modal-cancel]'));
  await act(async () => { document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape',bubbles:true})) });
  expect(surface()).not.toBeNull(); expect(write).toHaveBeenCalledTimes(1);
  await act(async () => { reject(new Error('磁盘离线')) }); await settle();
  expect(surface()!.querySelector('[data-modal-error] [role="alert"]')?.textContent).toContain('磁盘离线');
  expect(accept.getAttribute('aria-busy')).toBeNull();
  await click(accept); expect((await pending).result).toBe('done'); expect(write).toHaveBeenCalledTimes(2);
});

it('同一弹窗提供三个范围，每个按钮长按两秒只执行对应范围', async () => {
  vi.useFakeTimers();
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  const write = vi.fn().mockResolvedValue('done');
  const { pending } = await open({ title:'删除',body:'请选择范围',confirmLabel:'删除',danger:true,
    choices:['profile','trash','purge'].map(key => ({ key,label:key,description:`范围 ${key}`,
      danger:true,holdToConfirm:true,onConfirm:() => write(key) })) });
  expect(surface()!.hasAttribute('data-modal-choices')).toBe(true);
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-modal-confirm]')];
  expect(buttons.map(button => button.dataset.modalConfirm)).toEqual(['profile','trash','purge']);
  expect(buttons.every(button => button.hasAttribute('data-hold-confirm'))).toBe(true);
  expect(document.activeElement).toBe(document.querySelector('[data-modal-cancel]'));
  await act(async () => {
    buttons[0]!.click();
    buttons[0]!.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,button:0,isPrimary:true,pointerId:1}));
    await vi.advanceTimersByTimeAsync(1000);
    buttons[0]!.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:1}));
    await vi.advanceTimersByTimeAsync(1000);
  });
  expect(write).not.toHaveBeenCalled();
  await act(async () => {
    buttons[1]!.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
    await vi.advanceTimersByTimeAsync(1999);
  });
  expect(write).not.toHaveBeenCalled();
  await act(async () => { await vi.advanceTimersByTimeAsync(1) });
  expect(write).toHaveBeenCalledExactlyOnceWith('trash');
  await act(async () => { await vi.advanceTimersByTimeAsync(1000) });
  expect(await pending).toEqual({confirmed:true,result:'done',choice:'trash'});
});

it('危险弹窗按 Escape 会关闭并取消未完成的长按', async () => {
  vi.useFakeTimers();
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  const write = vi.fn().mockResolvedValue('done');
  const { pending } = await open({title:'删除',body:'删除所选',confirmLabel:'删除',danger:true,
    holdToConfirm:true,onConfirm:write});
  const accept = surface()!.querySelector('button[data-modal-confirm]')!;
  await act(async () => {
    accept.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}));
    await vi.advanceTimersByTimeAsync(1000);
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    await vi.advanceTimersByTimeAsync(2000);
  });
  expect(await pending).toEqual({confirmed:false});
  expect(write).not.toHaveBeenCalled();
});
