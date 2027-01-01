export const LOCAL_CLIENTS = { qbittorrent: 'qBittorrent', transmission: 'Transmission', aria2: 'aria2' } as const;
export type LocalClient = keyof typeof LOCAL_CLIENTS;
export const isLocalClient = (key: string): key is LocalClient => Object.hasOwn(LOCAL_CLIENTS, key);
