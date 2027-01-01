import { useState } from 'react';
import type { ReactNode } from 'react';
import { useMutation } from '@tanstack/react-query';
import { RiPauseLine, RiPlayLine } from '@remixicon/react';
import { DeleteIcon } from '../components/action-icons';
import { Button } from '@/components/base/buttons/button';
import { Input } from '@/components/base/input/input';
import { confirmModal } from '@peach/legacy/ui';
import { apiSend, errorMessage } from '../../api';
import { PICK_FOLDER_URL } from '../../configuration-endpoints';
import { cardClass } from '../components/card';
import { BrowserIcon } from '../components/browser-icon';
import { Note } from '../components/note';
import { queryClient } from '../query';
import { busyProps } from '../settings/use-action';
import { DirectoryInput } from '../settings/directory-input';
import { configureTasteBrowser, tasteKey, type BrowserSource, type TasteSource } from './taste';
import { t } from '../../i18n';

export const SOURCE_TILE = cardClass({ variant: 'raised', radius: 'tile', padding: 'tile', className: 'flex items-center gap-3' });

export function BrowserSources({ browsers, sources, range, children }:
  { browsers: BrowserSource[]; sources: TasteSource[]; range: string; children?: ReactNode }) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState<string | null>(null);
  const [path, setPath] = useState('');
  const folder = path.trim().replaceAll('\\', '/').replace(/\/(?:History|HistoryEx|History\.db|places\.sqlite|Bookmarks)$/i, '').replace(/\/+$/, '');
  const suggested = browsers.find(item => {
    const root = item.path.replaceAll('\\', '/').replace(/\/+$/, '');
    return folder === root || (item.automatic && folder.startsWith(root + '/'));
  })?.name || folder.split('/').at(-1) || '';
  const historyFile = useMutation({
    mutationFn: () => apiSend<{ path: string | null; mode?: string }>(PICK_FOLDER_URL, { initial:path, purpose:'browser-file' }, 'POST'),
    onSuccess: result => { if (result.path) setPath(result.path); },
  });
  const change = useMutation({
    mutationFn: (body: Parameters<typeof configureTasteBrowser>[0]) => configureTasteBrowser(body, range),
    onSuccess: result => {
      queryClient.setQueryData(tasteKey(range), result.dashboard);
      setAdding(false); setName(null); setPath(''); historyFile.reset();
    },
  });
  return <section className={cardClass({ className: 'flex flex-col gap-4' })} aria-label={t('manage:tasteSources.dataSources')}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 className="text-title-2-medium text-text-primary">{t('manage:tasteSources.dataSources')}</h3>
      <Button variant="secondary" onClick={() => setAdding(true)} disabled={adding}>{t('manage:tasteSources.addBrowser')}</Button>
    </div>
    {change.error ? <Note tone="error">{errorMessage(change.error)}</Note> : null}
    {adding ? <form className="flex flex-col gap-3" onSubmit={event => {
      event.preventDefault(); if (!change.isPending && !historyFile.isPending) change.mutate({ operation: 'add', name: name?.trim() || '', path });
    }}>
      <DirectoryInput label={t('manage:tasteSources.profilePath')} value={path} onChange={setPath} maxLength={1024} isRequired isDisabled={change.isPending}
        hint={t('manage:tasteSources.profilePathHint')} />
      <div><Button type="button" size="small" variant="secondary" onClick={() => historyFile.mutate()}
        disabled={change.isPending || historyFile.isPending} {...busyProps(historyFile.isPending)}>{t('manage:tasteSources.pickHistoryFile')}</Button></div>
      {historyFile.data?.mode === 'manual' ? <Note tone="neutral">{t('manage:tasteSources.manualHistoryPath')}</Note> : null}
      {historyFile.error ? <Note tone="error">{errorMessage(historyFile.error)}</Note> : null}
      <Input label={t('manage:tasteSources.browserName')} value={name ?? suggested.slice(0, 80)} onChange={setName} maxLength={80} isDisabled={change.isPending} />
      <div className="flex gap-2">
        <Button variant="ghost" disabled={change.isPending || historyFile.isPending} onClick={() => { setAdding(false); setPath(''); setName(null); historyFile.reset(); change.reset(); }}>{t('manage:shared.cancel')}</Button>
        <Button type="submit" variant="secondary" disabled={!path.trim() || historyFile.isPending} {...busyProps(change.isPending)}>{t('manage:shared.add')}</Button>
      </div>
    </form> : null}
    <div className="inline-grid w-full min-w-0 gap-2 sm:grid-cols-2">
      {children}
      {browsers.map(browser => {
        const records = sources.filter(source => browser.source_keys?.includes(source.source_key));
        const visits = records.reduce((total, source) => total + (source.visits || 0), 0);
        const bookmarks = records.reduce((total, source) => total + (source.bookmarks || 0), 0);
        return <div key={browser.id} data-taste-source="browser" className={SOURCE_TILE}>
        <span className="inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary">
          <BrowserIcon name={browser.name} />
        </span>
        <div className="flex min-w-0 grow flex-col gap-0.5">
          <b className="text-body-2-medium break-words text-text-primary">{browser.name}</b>
          <span className="break-all text-caption-1-regular text-text-secondary">{browser.path}</span>
          <span className="text-caption-1-regular text-text-secondary">{!browser.enabled ? t('manage:tasteSources.readingStopped') : !browser.available ? t('manage:tasteSources.profileUnavailable') : t('manage:tasteSources.profileCount', { count: browser.profiles })}</span>
          {records.length ? <span className="text-caption-1-regular text-text-secondary">{t('manage:tasteSources.historyCount', { count: visits })} · {t('manage:tasteSources.bookmarkCount', { count: bookmarks })}</span> : null}
        </div>
        <span className="flex shrink-0 gap-1">
        <Button variant="secondary" size="small" {...busyProps(change.isPending)} iconOnly
          leadingIcon={browser.enabled ? RiPauseLine : RiPlayLine}
          aria-label={`${browser.enabled ? t('manage:tasteSources.stopReading') : t('manage:customSources.enable')} ${browser.name}`}
          onClick={() => change.mutate({ operation: browser.enabled ? 'disable' : 'enable', id: browser.id })} />
        <Button variant="secondary" size="small" iconOnly leadingIcon={DeleteIcon} {...busyProps(change.isPending)}
          aria-label={t('manage:tasteSources.deleteBrowserTitle', { browser: browser.name })} onClick={() => {
            void confirmModal({ title: t('manage:tasteSources.deleteBrowserTitle', { browser: browser.name }), body: t('manage:tasteSources.deleteBrowserBody'),
              confirmLabel: t('manage:tasteSources.deleteBrowser'), danger: true, holdToConfirm: true,
              onConfirm: () => change.mutateAsync({ operation: 'delete_browser', id: browser.id }) });
          }} />
        </span>
      </div>})}
    </div>
  </section>;
}
