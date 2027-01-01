/* 每个本地下载器独立保存连接和媒体库目录映射。 */
import { useEffect, useId, useRef, useState, type FormEvent, type MouseEvent } from 'react';

import { Button } from '@/components/base/buttons/button';
import { useQuery } from '@tanstack/react-query';
import { queryClient } from '../../query/client';
import { downloadOrigin, useDownloadProfile } from './download-profile';
import { Input } from '@/components/base/input/input';
import { Select, SelectItem } from '../components/select';

import { apiSend, errorMessage } from '../../api';
import type {
  DownloadSaveResult, DownloadSettingsState, QbittorrentCheckReport,
} from '../bundle';
import { serverLabel } from '../../core/server-text';
import { t } from '../../i18n';
import { FieldErrorText } from '../components/configuration-fields';
import { Note } from '../components/note';
import {
  ErrorText, Fact, FactList, FieldLabel, Footer, Help, Section, Stack,
} from './section';
import { busyProps, useAction } from './use-action';
import { useCheckReceipt } from './use-check-receipt';
import { downloadAddressError, hasLocalDownloader, invalidDownloadPath, trimDownloadAddress, useFieldValidation } from './field-validation';
import { SourceLabel } from '../components/source-label';
import { ActionSpinner } from '../components/action-spinner';
import { DirectoryInput } from './directory-input';

import { LOCAL_CLIENTS, isLocalClient, type LocalClient } from '../../core/local-download-clients';

function directoryKey(path: string) {
  return /^[a-z]:[\\/]|^\\\\/i.test(path)
    ? path.replaceAll('/', '\\').replace(/\\+$/, '').toLowerCase()
    : path.replace(/\/+$/, '') || path;
}

const BASE_URL = '/api/configuration/downloads';
const addressError = (value: string, label: string) => {
  const code = downloadAddressError(value);
  return code ? serverLabel(code, '', { label }) : '';
};
const pathError = (value: string) => invalidDownloadPath(value)
  ? serverLabel('errors.downloads.localTargetInvalid', '') : '';


/** 只挑 qBittorrent 自己的问题：品牌名在两种语言里都不变，按它认。 */
const clientProblems = (state: DownloadSettingsState, name: string): string[] =>
  (state.problems ?? []).map((problem, index) => {
    const coded = state.problem_codes?.[index];
    return coded?.code ? serverLabel(coded.code, problem, coded.params) : problem;
  }).filter(problem => problem.includes(name));

const reportProblems = (report: QbittorrentCheckReport): string[] =>
  report.problems.map((problem, index) => {
    const coded = report.problem_codes?.[index];
    return coded?.code ? serverLabel(coded.code, problem, coded.params) : problem;
  });

interface Detected {
  found: boolean;
  address: string;
  username: string;
  save_path: string;
  rpc_enabled: boolean | null;
}

interface LocalSettingsProps {
  active: boolean;
  state: DownloadSettingsState;
  settle(next: DownloadSettingsState): void;
  receipt(message: string): void;
}

export function LocalDownloadSettings(props: LocalSettingsProps) {
  const [client, select] = useState<LocalClient>('qbittorrent');
  return <ClientSettings key={client} {...props} client={client} select={select} />;
}

function ClientSettings({ active, state, settle, receipt, client, select }: LocalSettingsProps & {
  client: LocalClient; select(key: LocalClient): void;
}) {
  const name = LOCAL_CLIENTS[client];
  const qb = client === 'qbittorrent';
  const checkUrl = qb ? BASE_URL + '/qbittorrent/check' : BASE_URL + '/local/' + client + '/check';
  const saveUrl = BASE_URL + '/local/' + client + '/save';
  const { checked, checkFailed } = useCheckReceipt();
  const connection = t('settings:connectionCheck.action', { service: name });
  const saved = (client === 'qbittorrent' ? state.qbittorrent : state.local_clients?.[client]) ?? {
    address: '', save_path: '', media_root: '', username: '', password_set: false,
  };
  const localRoots = state.local_roots ?? [];
  const [addressInput, setAddress] = useState<string>();
  const [userInput, setUsername] = useState<string>();
  const [pathInput, setSavePath] = useState<string>();
  const [rootInput, setMediaRoot] = useState<string>();
  const savePathRevision = useRef(0);
  const intended = addressInput ?? saved.address;
  const detect = Boolean(active && state.local_client_detection && (!intended || hasLocalDownloader(intended)));
  const discovery = useQuery({
    queryKey: ['bt-local-configuration', client],
    queryFn: ({ signal }) => apiSend<Detected>(BASE_URL + '/local/' + client + '/detect', {}, 'POST', signal),
    enabled: detect, refetchOnMount: 'always', refetchOnWindowFocus: true,
    refetchInterval: detect ? 30_000 : false, gcTime: 0, retry: false,
  }, queryClient);
  const hint = detect && discovery.data?.found ? discovery.data : null;
  const address = addressInput ?? (hint?.address || saved.address);
  const sameHost = Boolean(hint && downloadOrigin(address) === downloadOrigin(hint.address));
  const sameAddress = downloadOrigin(address) === downloadOrigin(saved.address);
  const sameAccount = sameAddress && (userInput === undefined || userInput.trim() === saved.username);
  const profile = useDownloadProfile(client, address, userInput?.trim(), active && !sameAccount && Boolean(state.local_client_detection));
  const known = sameAccount ? saved : profile.data?.found ? profile.data : null;
  const username = userInput ?? (known?.username || (sameHost ? hint?.username : '') || '');
  const savePath = pathInput ?? (known?.save_path || (sameHost ? hint?.save_path : '') || '');
  const matchingRoots = (sameHost || hasLocalDownloader(address)) && savePath
    ? localRoots.filter(row => directoryKey(row.root) === directoryKey(savePath)) : [];
  const mediaRoot = rootInput ?? (known?.media_root || (matchingRoots.length === 1 ? matchingRoots[0]!.root : ''));
  const identity = JSON.stringify([downloadOrigin(address), username.trim()]);
  const [passwordInput, setPasswordInput] = useState({ identity: '', value: '' });
  const password = passwordInput.identity === identity ? passwordInput.value : '';
  const setPassword = (value: string) => setPasswordInput({ identity, value });
  const [report, setReport] = useState<QbittorrentCheckReport | null>(null);
  const [failure, setFailure] = useState('');
  const action = useAction();
  const validation = useFieldValidation<'address' | 'savePath' | 'mediaRoot'>();
  const { errors } = validation;
  const mediaRootErrorId = useId();

  useEffect(() => {
    setAddress(undefined);
    savePathRevision.current++;
    setSavePath(undefined);
    setMediaRoot(undefined);
    setUsername(undefined);
  }, [saved.address, saved.save_path, saved.media_root, saved.username]);

  const body = qb ? {
    qbittorrent_address: address,
    qbittorrent_save_path: savePath,
    qbittorrent_media_root: mediaRoot,
    qbittorrent_username: username,
    qbittorrent_password: password,
  } : { address, username, password, save_path: savePath, media_root: mediaRoot };

  const validate = (form: HTMLFormElement | null, checking: boolean) => {
    const hasAddress = Boolean(trimDownloadAddress(address));
    const keepDisconnected = !checking && !hasAddress && (Boolean(saved.address));
    const next = {
      address: !keepDisconnected && !hasAddress ? serverLabel('errors.downloadRpc.address', '', { client: name }) : addressError(address, name),
      savePath: checking || !hasAddress ? '' : !savePath.trim() ? serverLabel('errors.downloadRpc.directory', '') : pathError(savePath),
      mediaRoot: checking || !hasAddress ? '' : !mediaRoot ? serverLabel('labels.downloadsQbittorrent.mediaRootMissing', '')
        : mediaRoot && !localRoots.some(item => item.root.toLowerCase() === mediaRoot.toLowerCase())
          ? serverLabel('errors.downloads.notLocalRoot', '', { root: mediaRoot, known: localRoots.map(item => item.root) }) : '',
    };
    setFailure('');
    if (validation.check(form, next)) return true;
    setReport(null);
    return false;
  };

  const check = (event: MouseEvent<HTMLButtonElement>, reread = false) => {
    const form = event.currentTarget.form;
    if (!validate(form, true)) return;
    const revision = savePathRevision.current;
    void action.run('check', (signal) => apiSend<QbittorrentCheckReport>(
      checkUrl, { ...body, ...(reread ? { save_path: '', qbittorrent_save_path: '' } : {}) }, 'POST', signal), (next) => {
      setReport(next);
      if (revision === savePathRevision.current && (reread || !savePath.trim()) && next.save_path) setSavePath(next.save_path);
      setFailure('');
      if (next.ok) checked(t('settings:connectionCheck.passed', { service: name }));
      else checkFailed(connection, reportProblems(next)[0] || t('settings:connectionCheck.details'));
    }, (cause) => {
      const message = errorMessage(cause);
      setFailure(message);
      checkFailed(connection, message);
    });
  };

  const reread = (event: MouseEvent<HTMLButtonElement>) => {
    if (!detect) { check(event, true); return; }
    const revision = savePathRevision.current;
    void action.run('read', () => discovery.refetch({ throwOnError: true }), result => {
      if (revision !== savePathRevision.current) return;
      if (!result.data?.found) { setFailure(t('settings:localDownload.notFound', { name })); return; }
      const next = result.data;
      setAddress(next.address);
      setUsername(next.username);
      setSavePath(next.save_path);
      setMediaRoot(undefined);
      setReport(null);
    }, cause => setFailure(errorMessage(cause)));
  };
  const forget = () => void action.run('forget', signal => apiSend<DownloadSettingsState>(
    BASE_URL + '/local/' + client + '/forget', { address, username }, 'POST', signal), next => {
    settle(next);
    setPassword('');
    void queryClient.invalidateQueries({ queryKey: ['download-profile', client] });
    receipt(t('settings:localDownload.credentialRemoved'));
  }, cause => setFailure(errorMessage(cause)));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate(event.currentTarget, false)) return;
    void action.run('save', (signal) => apiSend<DownloadSaveResult>(
      saveUrl, body, 'POST', signal), (next) => {
      const { report: _cloud, qbittorrent_report: checked, ...settings } = next;
      settle(settings);
      setPassword('');
      setReport(checked || null);
      setFailure('');
      receipt(t('settings:localDownload.saved'));
    }, (cause) => setFailure(errorMessage(cause)));
  };

  const problems = clientProblems(state, name);
  return (
    <Section title={t('settings:localDownload.title')} onSubmit={submit}>
      {problems.length ? (
        <Stack><Note tone="error" title={t('settings:localDownload.needsAttention')}>{problems.join('\n')}</Note></Stack>
      ) : null}
      <Stack>
        <div className="flex flex-col gap-1">
          <FieldLabel><span data-copy-key="settings.localDownload.client">{t('settings:localDownload.client')}</span></FieldLabel>
          <Select aria-label={t('settings:localDownload.client')} selectedKey={client} isDisabled={Boolean(action.busy)}
            onSelectionChange={key => { if (typeof key === 'string' && isLocalClient(key)) select(key); }}>
            {Object.entries(LOCAL_CLIENTS).map(([id, title]) => <SelectItem key={id} id={id} textValue={title}>
              <SourceLabel source={id} label={title} />
            </SelectItem>)}
          </Select>
        </div>
        <Help>{t('settings:localDownload.help')}</Help>
        {sameHost && hint && <Help>{t(hint.rpc_enabled === false ? 'settings:localDownload.detectedDisabled' : 'settings:localDownload.detected', { name })}</Help>}
        {detect && discovery.error && <ErrorText>{errorMessage(discovery.error)}</ErrorText>}
        {profile.error && <ErrorText>{errorMessage(profile.error)}</ErrorText>}
        <Input label={t('settings:localDownload.address', { name })} placeholder={client === 'aria2' ? 'http://127.0.0.1:6800' : qb ? t('settings:localDownload.addressPlaceholder') : 'http://127.0.0.1:9091'}
          autoComplete="off" maxLength={200} value={address} isDisabled={!state.available}
          data-settings-field="address" validationBehavior="aria" isInvalid={Boolean(errors.address)} hint={errors.address}
          onBlur={() => { if (address.trim()) validation.update('address', addressError(address, name)); }}
          onChange={value => { action.cancel(); setAddress(value); savePathRevision.current++; setSavePath(undefined); setMediaRoot(undefined); setUsername(undefined); setPassword(''); setReport(null); validation.update('address'); }} />
        {client !== 'aria2' && <Input label={t('settings:localDownload.username', { name })} autoComplete="username" maxLength={200} value={username}
          isDisabled={!state.available} onChange={value => { action.cancel(); setUsername(value); setPassword(''); setSavePath(undefined); setMediaRoot(undefined); setReport(null); }} />}
        <Input label={client === 'aria2' ? t('settings:localDownload.rpcSecret') : t('settings:localDownload.password', { name })} type="password" autoComplete="current-password" maxLength={400}
          placeholder={known?.password_set ? t('settings:shared.savedLeaveBlank') : client === 'aria2' ? 'rpc-secret' : t('settings:localDownload.passwordPlaceholder', { name })}
          value={password} isDisabled={!state.available} onChange={setPassword} />
        {known?.password_set && <div><Button type="button" variant="secondary" disabled={!state.available || Boolean(action.busy)}
          onClick={forget}>{t(client === 'aria2' ? 'settings:localDownload.clearSecret' : 'settings:localDownload.clearPassword')}</Button></div>}
        <DirectoryInput key={address} canBrowse={hasLocalDownloader(address)}
          label={t('settings:localDownload.savePath')} placeholder={t('settings:localDownload.savePathPlaceholder')}
          autoComplete="off" maxLength={500} value={savePath} isDisabled={!state.available}
          data-settings-field="savePath" validationBehavior="aria" isInvalid={Boolean(errors.savePath)}
          hint={errors.savePath || t('settings:localDownload.savePathHint', { name })}
          onBlur={() => validation.update('savePath', pathError(savePath))}
          onChange={value => { savePathRevision.current++; setSavePath(value); validation.update('savePath'); }} />
        <div className="flex flex-col gap-1">
          <FieldLabel>{t('settings:localDownload.mediaRoot')}</FieldLabel>
          {localRoots.length ? (
            <Select aria-label={t('settings:localDownload.mediaRoot')} selectedKey={mediaRoot || null}
              aria-describedby={errors.mediaRoot ? mediaRootErrorId : undefined}
              data-settings-field="mediaRoot" validationBehavior="aria" isInvalid={Boolean(errors.mediaRoot)}
              isDisabled={!state.available} placeholder={t('settings:localDownload.mediaRootPlaceholder')}
              onSelectionChange={(key) => { setMediaRoot(key === null ? '' : String(key)); validation.update('mediaRoot'); }}>
              {localRoots.map((row) => (
                <SelectItem key={row.root} id={row.root} glyph="folder-open" textValue={t('shell:format.withNote', { text: row.label, note: row.root })}>
                  {row.label} · {row.root}
                </SelectItem>
              ))}
            </Select>
          ) : (
            errors.mediaRoot
              ? <ErrorText>{t('settings:localDownload.noLocalRoots', { section: t('navigation:configurationSections.library') })}</ErrorText>
              : <Help>{t('settings:localDownload.noLocalRoots', { section: t('navigation:configurationSections.library') })}</Help>
          )}
          {errors.mediaRoot && localRoots.length ? <FieldErrorText id={mediaRootErrorId} role="alert">{errors.mediaRoot}</FieldErrorText> : null}
          <Help>{t('settings:localDownload.mediaRootHelp')}</Help>
        </div>
        {failure ? <ErrorText>{failure}</ErrorText> : null}
      </Stack>
      {report ? (
        <Stack divided>
          <h4 className="text-body-medium text-text-primary" data-copy-key="settings.connectionCheck.results">{t('settings:connectionCheck.results')}</h4>
          <FactList>
            <Fact term={t('settings:localDownload.version')}>{report.version || t('settings:shared.notFound')}</Fact>
            {qb && <Fact term="WebAPI">{report.webapi_version || t('settings:shared.notFound')}</Fact>}
            <Fact term={t('settings:localDownload.savePath')}>{report.save_path || t('settings:shared.notSet')}</Fact>
            <Fact term={t('settings:localDownload.mediaRoot')}>{report.media_root || t('settings:localDownload.mappingPending')}</Fact>
          </FactList>
          {report.problems.length ? (
            <Note tone="error" title={t('settings:localDownload.checkFailed')}>{reportProblems(report).join('\n')}</Note>
          ) : null}
        </Stack>
      ) : null}
      <Footer status={state.available ? undefined : t('settings:cloudDownload.primaryOnly')}>
        <Button type="button" variant="secondary" disabled={!state.available || Boolean(action.busy)} onClick={reread}>
          {t('settings:localDownload.reread')}
        </Button>
        <Button type="button" variant="secondary" disabled={!state.available || action.busy === 'save'}
          {...busyProps(action.busy === 'check')} leadingIcon={action.busy === 'check' ? ActionSpinner : undefined} onClick={check}>
          {t('settings:cloudDownload.testConnection')}
        </Button>
        <Button type="submit" disabled={!state.available || action.busy === 'check'} {...busyProps(action.busy === 'save')}
          leadingIcon={action.busy === 'save' ? ActionSpinner : undefined}>
          {t('settings:shared.saveSettings')}
        </Button>
      </Footer>
    </Section>
  );
}
