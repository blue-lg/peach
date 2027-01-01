import { useQuery } from '@tanstack/react-query';
import { apiGet } from '../../api';
import { queryClient } from '../../query/client';

/** 安装程序返回时刷新缺失提示，保留用户正在编辑的目录。 */
export function useMissingMountDependencies<T extends { name: string }>(missing: T[], active: boolean, url: string): T[] {
  const query = useQuery({
    queryKey: ['mount-dependencies', url],
    queryFn: ({ signal }) => apiGet<{ name: string; available: boolean }[]>(url, signal),
    enabled: active && missing.length > 0,
    refetchOnMount: 'always', refetchOnWindowFocus: true, gcTime: 0,
    refetchInterval: result => missing.some(row => !result.state.data?.some(item => item.name === row.name && item.available)) ? 30_000 : false,
  }, queryClient);
  return missing.filter(row => !query.data?.some(item => item.name === row.name && item.available));
}
