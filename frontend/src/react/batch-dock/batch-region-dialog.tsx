/* 多选浮栏的「判定产地」：选一个产地，确认后整批写入。由壳的 selection 域（`application/selection.js`）打开。
 *
 * 六个选项都很短，横排成一行单选；打开时一项都不选，确认键不可用；「撤回判定」与各产地并列。写入与回执由壳负责，这里交回选中的那一项。 */
import { useState } from 'react';
import { Radio, RadioGroup } from '@/components/base/radio/radio';
import { t } from '../../i18n';
import { FormModal, mountModal, type FormModalResult } from '../components/form-modal';

export interface RegionChoice { key: string; label: string }

function BatchRegionDialog<T>({ description, choices, apply, close }: {
  description: string; choices: readonly RegionChoice[]; apply(choice: RegionChoice): Promise<T>;
  close(result: FormModalResult<T>): void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const choice = choices.find(item => item.key === picked);
  return <FormModal<T> title={t('shell:batchRegion.title')} description={description} confirmLabel={t('shell:batchRegion.title')}
    confirmDisabled={!choice} surfaceData={{ 'data-batch-region-dialog': '' }}
    onConfirm={() => {
      if (!choice) throw new Error(t('shell:batchRegion.pickFirst'));
      return apply(choice);
    }}
    onClose={close}>
    <RadioGroup aria-label={t('navigation:sidebarFilters.region')} value={picked} onChange={setPicked} orientation="horizontal">
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        {choices.map(item => <Radio key={item.key} value={item.key}>{item.label}</Radio>)}
      </div>
    </RadioGroup>
  </FormModal>;
}

export function openBatchRegionDialog<T>(options: { description: string; choices: readonly RegionChoice[]; apply(choice: RegionChoice): Promise<T> }) {
  return mountModal<FormModalResult<T>>(close => <BatchRegionDialog {...options} close={close} />);
}
