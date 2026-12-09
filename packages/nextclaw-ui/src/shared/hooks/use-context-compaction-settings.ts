import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useReducer } from 'react';
import type { ContextCompactionSettings } from '@/shared/lib/api';
import { toast } from 'sonner';
import { requestContextCompactionSettings } from '@/shared/lib/api';
import { t } from '@/shared/lib/i18n';

export function useContextCompactionSettings(sessionId?: string) {
  const client = useQueryClient();
  const [revision, markSaved] = useReducer((value: number) => value + 1, 0);
  const queryKey = ['context-compaction-settings', sessionId ?? null];
  const query = useQuery({ queryKey, queryFn: () => requestContextCompactionSettings('GET', sessionId), refetchOnWindowFocus: false });
  const mutation = useMutation({
    mutationFn: (patch: Partial<ContextCompactionSettings> | null) =>
      requestContextCompactionSettings(patch === null ? 'DELETE' : 'PUT', sessionId, patch ?? undefined),
    onSuccess: (view) => {
      client.setQueryData(queryKey, view);
      markSaved();
      void client.invalidateQueries({ queryKey: ['context-compaction-settings'] });
      toast.success(t('compactionSaved'));
    },
    onError: (error: Error) => toast.error(error.message),
  });
  return { query, mutation, revision };
}
