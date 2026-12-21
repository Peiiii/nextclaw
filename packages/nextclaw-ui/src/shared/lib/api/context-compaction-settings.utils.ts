import { requestApiResponse } from '@/shared/lib/api/managers/client.manager';

export type ContextCompactionSettings = {
  timeoutSeconds: number;
  retainRecentRatio: number;
  summaryMaxTokens: number | null;
  instructions: string;
};

export type ContextCompactionSettingsView = {
  settings: ContextCompactionSettings;
  instructionsSource: 'global' | 'session';
  supported: boolean;
  sessionId?: string;
};

export async function requestContextCompactionSettings(
  method: 'GET' | 'PUT' | 'DELETE',
  sessionId?: string,
  patch?: Partial<ContextCompactionSettings>,
): Promise<ContextCompactionSettingsView> {
  const query = sessionId === undefined ? '' : `?sessionId=${encodeURIComponent(sessionId)}`;
  const response = await requestApiResponse<ContextCompactionSettingsView>(`/api/context-compaction/settings${query}`, {
    method,
    ...(patch === undefined ? {} : { body: JSON.stringify(patch) }),
  });
  if (!response.ok) throw new Error(response.error.message);
  return response.data;
}
