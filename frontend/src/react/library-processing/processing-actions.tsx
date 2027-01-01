import { useCallback, useEffect, useRef, useState } from 'react';
import { RiArrowRightLine } from '@remixicon/react';
import { MenuChevron } from '../components/menu-chevron';
import { Button } from '@/components/base/buttons/button';
import { LinkButton } from '@/components/base/buttons/link-button';
import { FormModal } from '../components/form-modal';
import { ActionMenu, ActionMenuItem, ActionMenuSection } from '../components/action-menu';
import { busyProps } from '../settings/use-action';
import { errorMessage } from '../../api';
import { fetchProcessingEstimate, type LibraryProcessingCommand, type ProcessingSpeed, type ProcessingTraffic } from './library-processing';
import { ProcessingEffort } from './processing-effort';
import { TrafficProgress } from './processing-traffic';
import { ScanDirectoryPicker } from './scan-directory-picker';
import { quoted, t } from '../../i18n';

interface ProcessingOption {
  label: string; description: string; command: LibraryProcessingCommand; disabled?: boolean;
}

/** 一行同步方式。媒体库没开视频预览时，「只补视频预览」这一行不可用，原因直接写在说明行里：
 *  菜单里禁用的行拿不到焦点，悬停提示键盘和读屏都看不到。 */
function processingMenuItem(option: ProcessingOption, metadataOnly: boolean, onRun: (command: LibraryProcessingCommand) => void) {
  const blocked = metadataOnly && option.command.stage === 'previews';
  return <ActionMenuItem key={option.label} id={option.label} isDisabled={blocked || option.disabled}
    description={blocked ? t('manage:completionPrompt.previewsDisabled') : option.description}
    onAction={() => onRun(option.command)}>{option.label}</ActionMenuItem>;
}

function ProcessingPrompt({ command, speed, onReady, onSpeed, busy, libraryName }: {
  libraryName?: string;
  command: LibraryProcessingCommand; speed: ProcessingSpeed; onReady(): void;
  onSpeed(value: ProcessingSpeed): void; busy: boolean;
}) {
  const [mode, setMode] = useState(speed);
  const [traffic, setTraffic] = useState<ProcessingTraffic>();
  const [failure, setFailure] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    const load = async (inventory?: string) => {
      try {
        const result = await fetchProcessingEstimate(command, controller.signal, inventory);
        if (!result.traffic) throw new Error(t('manage:syncPrompt.noEstimate'));
        if (controller.signal.aborted) return;
        setTraffic(result.traffic);
        onReady();
        if (result.traffic.inventory?.token) timer = setTimeout(() => { void load(result.traffic.inventory?.token) }, 250);
      } catch (error) {
        if (!controller.signal.aborted) {
          setFailure(errorMessage(error));
          onReady();
        }
      }
    };
    void load();
    return () => { controller.abort(); clearTimeout(timer) };
  }, [command, onReady]);
  const scope = command.incremental ? command.stage === 'scan' ? t('manage:syncPrompt.scopeNewFiles') : t('manage:syncPrompt.scopeNewAndPending')
    : command.scope === 'new' ? t('manage:syncPrompt.scopePending')
    : command.stage === 'previews' ? t('manage:syncPrompt.scopePreviews') : t('manage:syncPrompt.scopeAll');
  return <div className="flex flex-col gap-4">
    <p data-processing-scope className="text-body-2-medium text-text-primary">{t('manage:syncPrompt.scopeLine', { library: libraryName || t('manage:scanFetch.allLibraries'), scope })}</p>
    <div className="flex justify-center"><ProcessingEffort value={mode} busy={busy} onChange={value => { setMode(value); onSpeed(value) }} /></div>
    {traffic ? <TrafficProgress traffic={traffic} initial /> : null}
    {failure || !traffic ? <p role="status" className="text-body-2-regular text-text-secondary">{failure ? t('manage:syncPrompt.estimateFailed', { error: failure }) : t('manage:syncPrompt.estimating')}</p> : null}
  </div>;
}

/** 扫描和已有作品补全共用资料流水线，视频预览由媒体库设置决定。
 *
 * `busy` 是这次启动还在路上，按钮标 `aria-busy`，点击由共享的忙碌拦截吞掉。`occupied` 是已有
 * 任务在跑：按钮只标 `aria-disabled`，点击仍会到达，由 `onOccupied` 告诉人为什么没有开始。 */
export function ProcessingActions({ busy, occupied = false, scan = false, metadataOnly = false, speedMode = 'standard', pendingCount = 0, libraryId, libraryName, onRun, onOccupied }: {
  libraryId?: string; libraryName?: string;
  busy: boolean; occupied?: boolean; scan?: boolean; metadataOnly?: boolean; speedMode?: ProcessingSpeed; pendingCount?: number;
  onRun(command: LibraryProcessingCommand): void | Promise<unknown>;
  onOccupied?(): void;
}) {
  const [prompt, setPrompt] = useState<{ title: string; description: string; command: LibraryProcessingCommand } | null>(null);
  const [promptReady, setPromptReady] = useState(false);
  const ready = useCallback(() => setPromptReady(true), []);
  const selectedSpeed = useRef(speedMode);
  const selectedDirectory = useRef<string>(undefined);
  const selectDirectory = useCallback((path?: string) => { selectedDirectory.current = path }, []);
  const [open, setOpen] = useState(false);
  const primary: ProcessingOption = { label: scan ? t('manage:syncMenu.syncNewFiles') : t('manage:syncMenu.syncTheseVideos'), description: '',
    command: scan ? {incremental:true} : { stage: 'collect' as const } };
  const dailyOptions: ProcessingOption[] = [
    {label:t('manage:syncMenu.findNewOnly'), description:t('manage:syncMenu.findNewOnlyHint'), command:{stage:'scan',incremental:true}},
    {label:t('manage:syncMenu.scanDirectory'), description:t('manage:syncMenu.scanDirectoryHint'), command:{stage:'scan',directory:''}},
    {label:t('manage:syncMenu.fillPending'), description:libraryId ? t('manage:syncMenu.fillPendingHintLibrary')
      : pendingCount ? t('manage:syncMenu.fillPendingHintCount', { count: pendingCount }) : t('manage:syncMenu.noPending'),
      command:{stage:'collect',scope:'new'}, disabled:!pendingCount},
  ];
  const options: ProcessingOption[] = [
    ...(scan ? [{label:libraryId ? t('manage:syncMenu.syncSelectedLibrary') : t('manage:syncMenu.syncAllLibraries'),description:t('manage:syncMenu.syncLibraryHint'),command:{}}] : []),
    ...(scan ? [{ label: t('manage:syncMenu.scanAllTitle'), description: t('manage:syncMenu.scanOnlyHint'), command: { stage: 'scan' as const } }] : []),
    ...(scan ? [{ label: t('manage:syncMenu.fillMetadataPreviews'), description: metadataOnly ? t('manage:syncMenu.fillMetadataHintNoPreviews') : t('manage:syncMenu.fillMetadataHint'), command: { stage: 'collect' as const } }] : []),
    { label: t('manage:syncMenu.metadataOnly'), description: t('manage:syncMenu.metadataOnlyHint'), command: { stage: 'metadata' as const } },
    { label: t('manage:syncMenu.coversOnly'), description: t('manage:syncMenu.coversOnlyHint'), command: { stage: 'covers' as const } },
    { label: t('manage:syncMenu.previewsOnly'), description: t('manage:syncMenu.previewsOnlyHint'), command: { stage: 'previews' as const } },
  ];
  const blocked = busy || occupied;
  const blockedProps = busy ? busyProps(true) : occupied ? { 'aria-disabled': true } as const : {};
  const run = (command: LibraryProcessingCommand) => {
    if (busy) return;
    if (occupied) { onOccupied?.(); return }
    command = { ...command, ...(libraryId ? { library_id: libraryId } : {}) };
    setOpen(false);
    if (!scan) {
      void Promise.resolve(onRun(command)).catch(() => { /* 错误由任务入口留在原位 */ });
      return;
    }
    if (prompt) return;
    selectedSpeed.current = speedMode;
    selectedDirectory.current = undefined;
    const chooseDirectory = command.directory === '';
    const previews = command.stage === 'previews';
    const title = chooseDirectory ? t('manage:syncMenu.scanDirectory')
      : command.scope === 'new' ? t('manage:syncMenu.fillPending')
      : command.incremental ? command.stage === 'scan' ? t('manage:syncMenu.findNewTitle') : t('manage:syncMenu.syncNewFiles')
      : previews ? t('manage:syncMenu.previewsOnly') : command.stage === 'scan' ? t('manage:syncMenu.scanAllTitle')
      : command.stage === 'metadata' ? t('manage:syncMenu.metadataOnly') : command.stage === 'covers' ? t('manage:syncMenu.coversOnly')
      : command.stage === 'collect' ? t('manage:syncMenu.fillImportedTitle')
      : libraryId ? t('manage:syncMenu.syncSelectedLibrary') : t('manage:syncMenu.syncAllLibraries');
    const work = command.scope === 'new' ? t('manage:syncMenu.workPending')
      : command.incremental
      ? command.stage === 'scan' ? t('manage:syncMenu.workFindNew')
      : metadataOnly ? t('manage:syncMenu.workSyncNewNoPreviews') : t('manage:syncMenu.workSyncNew')
      : previews ? t('manage:syncMenu.workPreviews')
      : command.stage === 'scan' ? t('manage:syncMenu.workScan')
      : command.stage === 'metadata' ? t('manage:syncMenu.workMetadata')
      : command.stage === 'covers' ? t('manage:syncMenu.workCovers')
      : command.stage === 'collect'
        ? metadataOnly ? t('manage:syncMenu.workCollectNoPreviews') : t('manage:syncMenu.workCollect')
        : metadataOnly ? t('manage:syncMenu.workFullNoPreviews') : t('manage:syncMenu.workFull');
    setPromptReady(false);
    setPrompt({ title, command, description: chooseDirectory ? t('manage:syncMenu.scanDirectoryHint') : t('manage:syncPrompt.description', {
      scope: libraryName ? t('manage:syncPrompt.namedLibrary', { name: quoted(libraryName) }) : t('manage:scanFetch.allLibraries'), work,
    }) });
  };
  const confirmPrompt = async (command: LibraryProcessingCommand) => {
    if (command.directory === '') {
      if (selectedDirectory.current) await onRun({ ...command, directory: selectedDirectory.current });
      return;
    }
    await onRun({ ...command, ...(selectedSpeed.current === speedMode ? {} : { speed_mode: selectedSpeed.current }) });
  };
  return <>
    {prompt ? <FormModal title={prompt.title} description={prompt.description} confirmLabel={prompt.title}
      confirmDisabled={!promptReady} onConfirm={() => confirmPrompt(prompt.command)} onClose={() => setPrompt(null)}
      footer={({ busy: confirming, dismiss }) => <span className="flex items-center">
        <LinkButton href="/settings/library" size="small" variant="primary" trailingIcon={RiArrowRightLine} disabled={blocked}
          onClick={event => {
            if (confirming) { event.preventDefault(); return }
            dismiss();
          }}>{t('manage:syncMenu.manageLibraries')}</LinkButton>
      </span>}>
      {prompt.command.directory === '' ?
        <ScanDirectoryPicker libraryId={libraryId} onReady={setPromptReady} onSelect={selectDirectory} /> :
        <ProcessingPrompt libraryName={libraryName} command={prompt.command} onReady={ready}
          speed={speedMode} busy={blocked} onSpeed={value => { selectedSpeed.current = value }} />}
    </FormModal> : null}
    <span data-button-group data-split-button data-variant="primary">
      <Button {...blockedProps} onClick={() => run(primary.command)}>{primary.label}</Button>
      <ActionMenu label={t('manage:syncMenu.optionsLabel')} className="w-80" surface={false} isOpen={open} onOpenChange={next => {
        if (!next) { setOpen(false); return }
        if (busy) return;
        if (occupied) onOccupied?.(); else setOpen(true);
      }} trigger={<Button iconOnly leadingIcon={MenuChevron} aria-label={t('manage:syncMenu.moreOptions')} {...blockedProps} />}>
        {scan ? <ActionMenuSection title={t('manage:syncMenu.routineGroup')}>
          {dailyOptions.map(option => processingMenuItem(option, metadataOnly, run))}
        </ActionMenuSection> : null}
        <ActionMenuSection data-processing-maintenance={scan || undefined} className={scan ? 'mt-2' : undefined}
          title={scan ? t('manage:syncMenu.maintenanceGroup') : undefined}
          aria-label={scan ? undefined : t('manage:syncMenu.fillGroup')}>
          {options.map(option => processingMenuItem(option, metadataOnly, run))}
        </ActionMenuSection>
      </ActionMenu>
    </span>
  </>;
}
