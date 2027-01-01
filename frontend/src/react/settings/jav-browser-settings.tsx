/* JAV 用户脚本的浏览器配对、默认下载渠道与没搜到资源时是否加入想要。 */
import { isLocalClient } from '../../core/local-download-clients';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { SettingsRow } from '@/components/application/settings/settings-rows';
import { Button, ButtonLink } from '@/components/base/buttons/button';
import { Select, SelectItem } from '@/components/base/select/select';
import { Switch } from '@/components/base/switch/switch';
import { apiGet, apiSend, errorMessage } from '../../api';
import { randomId } from '../../core/random-id';
import { javBrowserSkeleton, rememberShape } from '../../configuration-skeleton';
import { SourceLabel } from '../components/source-label';
import { QueryErrorNote } from '../components/query-error-note';
import { ErrorText, FieldLabel, Footer, Help, Section, SectionSkeleton, Stack } from './section';
import { useAction } from './use-action';
import { UserscriptStatus, userscriptDisplayState } from './userscript-status';
import { useUserscriptProbe } from './userscript-probe';
import { t } from '../../i18n';

const URL = '/api/configuration/jav-browser';
interface State {
  enabled: boolean; provider: string; available: boolean;
  active_provider?: string; problems?: string[]; want_on_no_match: boolean;
  userscript: { version: string; minimum_version: string; install_url: string };
  providers: { key: string; label: string; configured: boolean; target: string }[];
}

export function JavBrowserSettings({ receipt, refreshKey, hasCloud, active }: { receipt(message: string): void; refreshKey: string; hasCloud: boolean; active: boolean }) {
  const query = useQuery({ queryKey: ['jav-browser-settings', refreshKey],
    queryFn: ({ signal }) => apiGet<State>(URL, signal), enabled: active, refetchOnMount: 'always', refetchOnWindowFocus: 'always' });
  if (query.error && !query.data) return <QueryErrorNote titleKey="settings:browserAdd.loadFailed" query={query} />;
  if (query.isFetching && !query.data) return <SectionSkeleton label={t('settings:browserAdd.loading')} html={javBrowserSkeleton} />;
  return query.data ? <>
    {query.error ? <QueryErrorNote titleKey="settings:browserAdd.loadFailed" query={query} /> : null}
    <BrowserForm initial={query.data} receipt={receipt} hasCloud={hasCloud} active={active} />
  </> : null;
}

function BrowserForm({ initial, receipt, hasCloud, active }: { initial: State; receipt(message: string): void; hasCloud: boolean; active: boolean }) {
  const [state, setState] = useState(initial);
  const action = useAction();
  const probe = useUserscriptProbe();
  const published = useQuery({ queryKey:['jav-browser-public-release'],
    queryFn: ({ signal }) => apiGet<{ version: string | null }>(URL + '/release', signal), enabled:active, staleTime:60_000, retry:false });
  const release = { ...state.userscript, version:published.isError ? null : published.data?.version };
  useEffect(() => { setState(initial); }, [initial]);
  const channels = state.providers.filter(item => item.configured && item.target);
  const hasChannels = channels.length > 0;
  const display = userscriptDisplayState(probe.status, release, state.enabled);
  useEffect(() => {
    if (display !== 'checking') rememberShape('javBrowser', { enabled:state.enabled, ready:hasChannels, display, hasCloud });
  }, [state.enabled, hasChannels, display, hasCloud]);
  const connect = () => {
    void action.run('pair', async signal => {
      const key = 'peach.userscript.browser';
      const browser = localStorage.getItem(key) || randomId().replaceAll('-', '');
      localStorage.setItem(key, browser);
      const { token } = await apiSend<{ token:string }>(URL, { action:'pair', browser }, 'POST', signal);
      const nonce = randomId();
      await probe.exchange('pair', nonce, token, signal);
      await apiSend(URL, { action:'confirm', browser, token }, 'POST', signal);
      await probe.exchange('save', nonce, token, signal);
      return apiSend<State>(URL, { action:'activate', browser, token }, 'POST', signal);
    }, result => { setState(result); probe.retry(); receipt(t('settings:browserAdd.connected')); });
  };
  const save = (kind: 'destination' | 'disable', provider = '') => {
    void action.run(kind, signal => apiSend<State>(URL, { action:kind, provider }, 'POST', signal), result => {
      setState(result);
      receipt(kind === 'disable' ? t('settings:browserAdd.turnedOff') : t('settings:shared.settingsSaved'));
    });
  };
  /* 开关跟着账本走，切换即保存；失败时退回原值，报错写在本节底部。 */
  const saveWant = (enabled: boolean) => {
    if (action.busy) return;
    setState(current => ({ ...current, want_on_no_match: enabled }));
    void action.run('want', signal => apiSend('/api/settings', { javBrowserWantOnNoMatch: enabled }, 'POST', signal),
      () => receipt(t('settings:shared.settingsSaved')),
      cause => { setState(current => ({ ...current, want_on_no_match: !enabled })); action.setError(errorMessage(cause)); });
  };
  const selected = channels.find(item => item.key === state.active_provider);
  return <Section guide="browser" title={t('settings:javBrowser.title')}>
    <Stack>
      <div className="flex min-w-0 flex-col gap-4">
      <UserscriptStatus enabled={state.enabled} release={release} probe={probe} connect={connect}
        recheck={() => { probe.retry(); void published.refetch(); }}
        connecting={action.busy === 'pair'} disabled={!state.available || Boolean(action.busy)} />
      {!state.available ? <Help>{t('settings:browserAdd.readOnly')}</Help> : null}
      <Help><span data-copy-key="settings.browserAdd.lookupHelp">{t('settings:browserAdd.lookupHelp')}</span></Help>
      {hasChannels ? <div className="flex flex-col gap-1"><FieldLabel>{t('settings:browserAdd.channel')}</FieldLabel>
      <Select aria-label={t('settings:browserAdd.channel')} selectedKey={selected?.key ?? null} placeholder={t('settings:browserAdd.chooseChannel')}
        onSelectionChange={key => { if (key !== null) save('destination', String(key)); }}
        isDisabled={!state.available || Boolean(action.busy)}>
        {channels.map(item => {
          const label = t(isLocalClient(item.key) ? 'settings:browserAdd.localDestination' : 'settings:browserAdd.cloudDestination', { name:item.label });
          return <SelectItem key={item.key} id={item.key} textValue={label}><SourceLabel source={item.key} label={label} /></SelectItem>;
        })}
      </Select>{selected ? <Help>{t('settings:browserAdd.target', { path:selected.target })}</Help> : null}
      {state.active_provider && <div><Button variant="secondary" size="small" type="button" disabled={!state.available || Boolean(action.busy)}
        onClick={() => save('destination')}>{t('settings:browserAdd.clearChannel')}</Button></div>}
      </div> : null}
      {!hasChannels ? <div className="flex flex-col gap-2">
        <Help>{t('settings:browserAdd.needsCloudDrive')}</Help>
        <div className="flex flex-wrap items-center gap-2">
          {hasCloud ? <ButtonLink href="#downloads-cloud" variant="secondary" size="small">{t('settings:cloudDownload.title')}</ButtonLink> : null}
          <ButtonLink href="#downloads-local" variant="secondary" size="small">{t('settings:localDownload.title')}</ButtonLink>
        </div>
      </div> : null}
      {state.problems?.map(problem => <Help key={problem}>{problem}</Help>)}
      {state.active_provider && !selected
        ? <Help>{t('settings:browserAdd.channelUnavailable')}</Help> : null}
      <div><SettingsRow label={t('settings:browserAdd.wantOnNoMatch')} description={t('settings:browserAdd.wantOnNoMatchHelp')}>
        <Switch aria-label={t('settings:browserAdd.wantOnNoMatch')} isSelected={state.want_on_no_match}
          isDisabled={Boolean(action.busy) || !state.enabled} onChange={saveWant} />
      </SettingsRow></div>
      </div>
      {action.error ? <ErrorText>{action.error}</ErrorText> : null}
    </Stack>
    {state.enabled ? <Footer><Button variant="secondary" type="button" disabled={!state.available || Boolean(action.busy)}
      onClick={() => save('disable')}>{t('settings:javBrowser.disable')}</Button></Footer> : null}
  </Section>;
}
