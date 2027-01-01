import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { apiSend } from '../../api';
import { queryClient } from '../../query/client';
import { downloadAddressError, trimDownloadAddress } from './field-validation';

export function downloadOrigin(value: string) {
  const address = trimDownloadAddress(value);
  if (!address || downloadAddressError(address)) return '';
  return new URL(address.includes('://') ? address : `http://${address}`).origin;
}

interface Profile {
  found: boolean;
  username: string;
  password_set: boolean;
  save_path: string;
  media_root: string;
  targets: Record<string, string>;
  pikpak_root: string;
}

export function useDownloadProfile(client: string, address: string, username: string | undefined, enabled: boolean) {
  const origin = downloadOrigin(address);
  const [settled, setSettled] = useState('');
  useEffect(() => {
    const timeout = setTimeout(() => setSettled(origin), 250);
    return () => clearTimeout(timeout);
  }, [origin]);
  return useQuery({
    queryKey: ['download-profile', client, origin, username ?? null],
    queryFn: ({ signal }) => apiSend<Profile>(`/api/configuration/downloads/local/${client}/profile`,
      { address: origin, username }, 'POST', signal),
    enabled: enabled && Boolean(origin) && origin === settled,
    gcTime: 0, retry: false,
  }, queryClient);
}

