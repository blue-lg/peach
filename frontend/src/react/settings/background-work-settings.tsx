import { useEffect, useId, useState } from 'react';
import { parseTime, type Time } from '@internationalized/date';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/base/buttons/button';
import { SegmentedControl, SegmentedControlItem } from '@/components/base/segmented-control/segmented-control';
import { Switch } from '@/components/base/switch/switch';
import { TimeField } from '@/components/base/time-field/time-field';

import { apiGet, apiSend } from '../../api';
import { t } from '../../i18n';
import { FieldErrorText } from '../components/configuration-fields';
import { QueryErrorNote } from '../components/query-error-note';
import { SettingsRow } from '../components/settings-row';
import { queryClient } from '../query';
import { ErrorText, Footer, Rows, Section, Stack } from './section';
import { useAction } from './use-action';

const URL = '/api/configuration/background-work';
const KEY = ['background-work-settings'];
const TASKS = {
  loudness_idle: 'loudness',
  playback_cache_idle: 'playbackCache',
  previews_idle: 'previews',
  timeline_idle: 'timeline',
  images_idle: 'images',
  precompute_idle: 'idlePages',
  precompute: 'precompute',
} as const;
type Task = keyof typeof TASKS;
type Window = { start: string; end: string };
type BackgroundWork = Record<Task, boolean> & { window: Window | null };
const message = (key: string) => t('settings:backgroundWork.' + key);

function Copy({ name, control = false }: { name: string; control?: boolean }) {
  return <span data-copy-key={'settings.backgroundWork.' + name} data-copy-interact={control ? '' : undefined}>
    {message(name)}
  </span>;
}

function WindowSettings({ saved, ready, disabled, save }: {
  saved: Window | null; ready: boolean; disabled: boolean; save(window: Window | null): void;
}) {
  const [limited, setLimited] = useState(Boolean(saved));
  const [start, setStart] = useState<Time | null>(() => parseTime(saved?.start ?? '01:00'));
  const [end, setEnd] = useState<Time | null>(() => parseTime(saved?.end ?? '06:00'));
  useEffect(() => {
    setLimited(Boolean(saved));
    setStart(parseTime(saved?.start ?? '01:00'));
    setEnd(parseTime(saved?.end ?? '06:00'));
  }, [saved?.start, saved?.end]);
  const startTime = start?.toString().slice(0, 5);
  const endTime = end?.toString().slice(0, 5);
  const same = Boolean(startTime) && startTime === endTime;
  const errorId = useId();
  const invalid = limited && (!startTime || !endTime || same);
  const changed = limited
    ? startTime !== saved?.start || endTime !== saved?.end
    : saved !== null;
  return (
    <form aria-label={message('windowLabel')} noValidate className="border-b border-separator-border" onSubmit={event => {
      event.preventDefault();
      if (!ready || disabled || !changed) return;
      if (!limited) save(null);
      else if (startTime && endTime && !invalid) save({ start: startTime, end: endTime });
    }}>
      <Stack>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-40 flex-1">
            <p className="text-body-regular text-text-primary"><Copy name="windowLabel" /></p>
            <p className="text-body-2-regular text-text-secondary"><Copy name="windowHelp" /></p>
          </div>
          <SegmentedControl aria-label={message('windowLabel')} selectedKeys={[limited ? 'range' : 'all']}
            isDisabled={!ready || disabled} onSelectionChange={keys => setLimited(keys.has('range'))}>
            <SegmentedControlItem id="all" data-copy-interact=""><Copy name="allHours" /></SegmentedControlItem>
            <SegmentedControlItem id="range" data-copy-interact=""><Copy name="setHours" /></SegmentedControlItem>
          </SegmentedControl>
        </div>
      </Stack>
      {limited ? <Stack divided>
        <div className="flex max-w-xs gap-3">
          <TimeField className="min-w-0 flex-1" label={<Copy name="startTime" control />} hourCycle={24} value={start}
            onChange={setStart} isDisabled={disabled} validationBehavior="aria" isInvalid={same}
            aria-describedby={same ? errorId : undefined} />
          <TimeField className="min-w-0 flex-1" label={<Copy name="endTime" control />} hourCycle={24} value={end}
            onChange={setEnd} isDisabled={disabled} validationBehavior="aria" isInvalid={same}
            aria-describedby={same ? errorId : undefined} />
        </div>
        {same ? <FieldErrorText id={errorId} role="alert">{message('differentTimes')}</FieldErrorText> : null}
      </Stack> : null}
      {changed ? <Footer className="rounded-b-none">
        <Button type="submit" size="small" disabled={!ready || disabled || invalid}>
          <Copy name="saveWindow" control />
        </Button>
      </Footer> : null}
    </form>
  );
}

export function BackgroundWorkSettings({ receipt }: { receipt(message: string): void }) {
  const query = useQuery({ queryKey: KEY, queryFn: ({ signal }) => apiGet<BackgroundWork>(URL, signal) });
  const action = useAction();
  const save = (changes: Partial<BackgroundWork>) => void action.run('save',
    (signal) => apiSend<BackgroundWork>(URL, changes, 'POST', signal),
    (saved) => {
      queryClient.setQueryData(KEY, saved);
      receipt(t('settings:shared.settingsSaved'));
    });
  return (
    <Section id="backgroundWork" title={message('title')}>
      <WindowSettings saved={query.data?.window ?? null} ready={Boolean(query.data)} disabled={Boolean(action.busy)}
        save={window => save({ window })} />
      <Rows>
        {(Object.keys(TASKS) as Task[]).map(task => <SettingsRow key={task}
          label={<Copy name={TASKS[task]} control />} description={<Copy name={TASKS[task] + 'Help'} />}>
          <Switch aria-label={message(TASKS[task])} isSelected={query.data?.[task] ?? false}
            isDisabled={!query.data || Boolean(action.busy)} onChange={value => save({ [task]: value })} />
        </SettingsRow>)}
      </Rows>
      {query.error ? <Stack divided><QueryErrorNote titleKey="settings:backgroundWork.loadFailed" query={query} /></Stack> : null}
      {action.error ? <Stack divided><ErrorText>{action.error}</ErrorText></Stack> : null}
    </Section>
  );
}
