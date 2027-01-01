/* 「保存为播放列表」与「加入播放列表」两个表单弹层，由壳的 playlists 域（`application/playlists.js`）打开。
 *
 * 名称最多 80 字；保存为列表时预填 Mix 的标题并整段选中，直接敲就是改名。加入列表时可以同时新建一份、
 * 勾选几份已有的，名称为空又一份没勾时确认键不可用。写入与回执仍由壳负责，这里只收字段、交回结果。 */
import { useEffect, useRef, useState } from 'react';
import { CheckboxCard } from '@/components/base/checkbox/checkbox-card';
import { Input } from '@/components/base/input/input';
import { t } from '../../i18n';
import { FormModal, mountModal, type FormModalResult } from '../components/form-modal';
import { Note } from '../components/note';

const NAME_LIMIT = 80;

function NameField({ value, onChange, selectOnOpen = false }: { value: string; onChange(value: string): void; selectOnOpen?: boolean }) {
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { if (selectOnOpen) field.current?.select() }, [selectOnOpen]);
  return <Input ref={field} name="name" label={t('shell:playlistDialog.nameLabel')} value={value} onChange={onChange}
    maxLength={NAME_LIMIT} placeholder={t('catalog:playlistsPage.enterName')} />;
}

function SavePlaylistDialog<T>({ title, count, save, close }: {
  title: string; count: number; save(name: string): Promise<T>; close(result: FormModalResult<T>): void;
}) {
  const [name, setName] = useState(title);
  return <FormModal<T> title={t('shell:playlistDialog.saveAsTitle')} description={t('shell:playlistDialog.saveMixHint', { count })}
    confirmLabel={t('shell:playlistDialog.saveAsTitle')} surfaceData={{ 'data-playlist-dialog': 'save' }} focusField
    onConfirm={() => {
      const value = name.trim();
      if (!value) throw new Error(t('shell:playlistDialog.nameRequired'));
      return save(value);
    }}
    onClose={close}>
    <NameField value={name} onChange={setName} selectOnOpen />
  </FormModal>;
}

/** 把 Mix 存成播放列表；`save` 收到去掉首尾空白的名称。 */
export function openSavePlaylistDialog<T>(options: { title: string; count: number; save(name: string): Promise<T> }) {
  return mountModal<FormModalResult<T>>(close => <SavePlaylistDialog {...options} close={close} />);
}

export interface PlaylistChoice { id: number; name: string; item_count: number }
export interface PlaylistPick { name: string; chosen: number[] }

function AddToPlaylistDialog<T>({ lists, add, close }: {
  lists: readonly PlaylistChoice[]; add(pick: PlaylistPick): Promise<T>; close(result: FormModalResult<T>): void;
}) {
  const [name, setName] = useState('');
  const [chosen, setChosen] = useState<number[]>([]);
  const toggle = (id: number, on: boolean) => setChosen(current => on ? [...current, id] : current.filter(value => value !== id));
  return <FormModal<T> title={t('shell:playlistDialog.addTitle')} description={t('shell:playlistDialog.addHint')}
    confirmLabel={t('shell:shared.save')} confirmDisabled={!name.trim() && !chosen.length}
    surfaceData={{ 'data-playlist-dialog': 'add' }} focusField
    onConfirm={() => add({ name: name.trim(), chosen: lists.filter(list => chosen.includes(list.id)).map(list => list.id) })}
    onClose={close}>
    <NameField value={name} onChange={setName} />
    {lists.length ? <div role="group" aria-label={t('shell:playlistDialog.existingLists')}
      className="flex max-h-70 flex-col gap-2 overflow-y-auto overscroll-contain">
      {lists.map(list => <CheckboxCard key={list.id} data-pick-playlist={list.id} isSelected={chosen.includes(list.id)}
        onChange={on => toggle(list.id, on)} aria-label={list.name}
        title={list.name} description={t('shell:mixCard.videoCount', { count: list.item_count })} />)}
    </div> : <Note tone="neutral">{t('shell:playlistDialog.emptyHint')}</Note>}
  </FormModal>;
}

/** 把一部加进已有列表或新建一份；`add` 收到去掉首尾空白的新名称（可为空）与勾选的列表。 */
export function openAddToPlaylistDialog<T>(options: { lists: readonly PlaylistChoice[]; add(pick: PlaylistPick): Promise<T> }) {
  return mountModal<FormModalResult<T>>(close => <AddToPlaylistDialog {...options} close={close} />);
}
