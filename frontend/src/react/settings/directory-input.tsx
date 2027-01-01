import { InputBase, TextField, type TextFieldProps } from '@/components/base/input/input';
import { Label } from '@/components/base/input/label';
import { HintText } from '@/components/base/input/hint-text';
import { IconButton } from '@/components/base/buttons/icon-button';
import { apiSend } from '../../api';
import { PICK_FOLDER_URL } from '../../configuration-endpoints';
import { t } from '../../i18n';
import { pickServerFolder, type FolderReply } from '../components/server-path-dialog';
import { FolderSearchIcon } from './folder-rows';
import { ErrorText } from './section';
import { busyProps, useAction } from './use-action';

export function DirectoryInput({ label, hint, placeholder, value, onChange, canBrowse = true, ...field }: TextFieldProps & {
  label: string; hint?: string; placeholder?: string; value: string; onChange(path: string): void; canBrowse?: boolean;
}) {
  const picker = useAction();
  const choose = () => void picker.run('pick', signal => pickServerFolder(value,
    body => apiSend<FolderReply>(PICK_FOLDER_URL, body, 'POST', signal)),
  path => { if (path) onChange(path); });
  return <TextField {...field} value={value} onChange={onChange} isReadOnly={Boolean(picker.busy)}>
    <Label>{label}</Label>
    <div className="flex w-full items-center gap-2">
      <div className="min-w-0 flex-1"><InputBase placeholder={placeholder} /></div>
      {canBrowse && <IconButton type="button" icon={FolderSearchIcon} size={field.size}
        aria-label={t('settings:folderRow.pickDirectory')} title={t('settings:folderRow.pickDirectory')}
        disabled={field.isDisabled} onClick={choose} {...busyProps(Boolean(picker.busy))} />}
    </div>
    {hint && <HintText isInvalid={field.isInvalid}>{hint}</HintText>}
    {picker.error && <ErrorText>{picker.error}</ErrorText>}
  </TextField>;
}
