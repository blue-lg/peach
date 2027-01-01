/* 用户脚本通过同源桥接页回报版本与当前地址的配对状态。 */
import { useEffect, useRef } from 'react';
import { Button, ButtonLink } from '@/components/base/buttons/button';
import { cardClass } from '../components/card';
import { ConnectionStatus } from '../components/connection-status';
import { StatusLabel } from '../components/status-label';
import { ExternalLink } from './section';
import { busyProps } from './busy-props';
import type { UserscriptProbeStatus, useUserscriptProbe } from './userscript-probe';
import { useCheckReceipt } from './use-check-receipt';
import { t } from '../../i18n';
import type { JavBrowserShape } from '../../configuration-skeleton';

export function userscriptVersionSupported(version: string, minimumVersion: string) {
  const current = version.split('.').map(Number);
  const minimum = minimumVersion.split('.').map(Number);
  for (let index = 0; index < 3; index++) {
    if (current[index] !== minimum[index]) return current[index]! > minimum[index]!;
  }
  return true;
}

type Release = { version?: string | null; minimum_version: string; install_url: string };

export function userscriptDisplayState(status: UserscriptProbeStatus, release: Release, enabled: boolean): JavBrowserShape['display'] {
  if (typeof status === 'string') return status;
  const connected = enabled && status.paired;
  const compatible = userscriptVersionSupported(status.version, release.minimum_version);
  if (release.version && !userscriptVersionSupported(status.version, release.version)) return compatible ? 'available' : 'required';
  if (!compatible || (!status.canPair && !connected)) return 'unsupported';
  if (connected) return 'enabled';
  return status.paired ? 'disabled' : 'unpaired';
}

export function UserscriptStatus({ enabled, release, probe, connect, connecting, disabled, recheck }: {
  enabled: boolean; release: Release;
  probe: ReturnType<typeof useUserscriptProbe>; connect(): void; connecting: boolean; disabled: boolean;
  recheck(): void;
}) {
  const { frame, attempt, status } = probe;
  const { checked } = useCheckReceipt();
  const announced = useRef(0);
  const installed = typeof status === 'object';
  const copyState = userscriptDisplayState(status, release, enabled);
  const messageState = copyState === 'unsupported' && !release.version ? 'installedNoPairing' : copyState;
  const connected = copyState === 'enabled';
  const required = copyState === 'required';
  const update = copyState === 'available';
  const tone = status === 'checking' ? 'progress' : status === 'missing' ? 'neutral'
    : required || update || !connected ? 'warning' : 'success';
  const label = status === 'checking' ? t('settings:userscriptStatus.checking') : status === 'missing' ? t('settings:mediaLibraries.dependencyMissing')
    : required ? t('settings:userscriptStatus.updateRequired') : update ? t('settings:userscriptStatus.updateAvailable')
    : copyState === 'unsupported' ? t('settings:userscriptStatus.noPairing') : connected ? t('settings:userscriptStatus.connected') : t('settings:userscriptStatus.unpaired');
  useEffect(() => {
    if (status === 'checking' || announced.current === attempt) return;
    announced.current = attempt;
    checked(t('settings:userscriptStatus.checkResult', { result: label }));
  }, [attempt, checked, label, status]);
  return <>
    <iframe ref={frame} key={attempt} title={t('settings:userscriptStatus.probeFrame')} hidden src="/integrations/peach-userscript-bridge" />
    <div aria-live="polite" data-userscript-status="" className={cardClass({ variant: 'raised', bordered: 'line', className: 'flex flex-col gap-3' })}>
      <div className="flex flex-wrap items-center justify-between gap-3"><span className="text-body-medium text-text-primary">{t('settings:userscriptStatus.title')}</span>
        <ConnectionStatus tone={tone}><span data-copy-key={`userscript.${copyState}.status`}>{label}</span></ConnectionStatus></div>
      {installed ? <p data-copy-key="userscript.installed.version" className="text-body-regular text-text-secondary">{t('settings:userscriptStatus.installedVersion')}{status.version}</p> : null}
      <div className="flex flex-wrap items-center justify-between gap-3"><span className="text-body-regular text-text-secondary">{t('settings:userscriptStatus.addFromBrowser')}</span>
        <StatusLabel tone={enabled ? 'success' : 'neutral'}><span data-copy-key={`userscript.adding.${enabled ? 'enabled' : 'disabled'}`}>{enabled ? t('settings:shared.enabled') : t('settings:shared.notEnabled')}</span></StatusLabel></div>
      <p data-copy-key={`userscript.${messageState}.message`} className="text-caption-1-regular text-text-secondary">{status === 'checking' ? t('settings:userscriptStatus.checkingHelp') : status === 'missing'
        ? t('settings:userscriptStatus.missingHelp')
        : required ? t('settings:userscriptStatus.updateRequiredHelp', { version: release.minimum_version })
        : update ? t('settings:userscriptStatus.updateAvailableHelp', { version: release.version })
        : copyState === 'unsupported' ? t(release.version ? 'settings:userscriptStatus.noPairingHelp' : 'settings:userscriptStatus.installedNoPairing')
        : status.paired ? enabled ? t('settings:userscriptStatus.readyHelp') : t('settings:userscriptStatus.addingDisabledHelp')
        : t('settings:userscriptStatus.pairHelp')}</p>
      {release.version === null ? <p data-copy-key="userscript.publicVersion.unavailable" className="text-caption-1-regular text-text-secondary">{t('settings:userscriptStatus.publicUnavailable')}</p> : null}
      <div className="flex flex-wrap items-center gap-2">
        {status === 'missing' || required || update ? <ButtonLink data-button-link="" href={release.install_url} target="_blank" rel="noopener noreferrer">
          <span data-copy-key={`userscript.${status === 'missing' ? 'install' : 'update'}.action`}>
            {status === 'missing' ? t('settings:userscriptStatus.install') : t('settings:userscriptStatus.update')}
          </span>
        </ButtonLink> : null}
        {copyState === 'unpaired' || copyState === 'disabled' ? <Button type="button" disabled={disabled}
          onClick={connect} {...busyProps(connecting)}>{t('settings:browserAdd.connect')}</Button> : null}
        {connected && installed && status.canPair ? <Button type="button" variant="secondary" disabled={disabled}
          onClick={connect} {...busyProps(connecting)}>{t('settings:browserAdd.reconnect')}</Button> : null}
        <Button variant="secondary" type="button" disabled={connecting} {...busyProps(status === 'checking')}
          onClick={recheck}>{t('settings:userscriptStatus.checkAgain')}</Button>
        {status === 'missing' ? <ExternalLink href="https://www.tampermonkey.net/faq.php#Q209">{t('settings:userscriptStatus.permissionGuide')}</ExternalLink> : null}
      </div>
    </div>
  </>;
}
