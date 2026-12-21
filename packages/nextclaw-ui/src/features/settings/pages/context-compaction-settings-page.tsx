import { SettingsPage } from '@/shared/components/settings/settings-page';
import { Button } from '@/shared/components/ui/button';
import { useContextCompactionSettings } from '@/shared/hooks/use-context-compaction-settings';
import { ContextCompactionSettingsForm } from '@/features/settings/components/config/context-compaction-settings-form';
import { t } from '@/shared/lib/i18n';

export function ContextCompactionSettingsPage() {
  const { query, mutation, revision } = useContextCompactionSettings();
  return (
    <SettingsPage title={t('compactionTitle')} description={t('compactionDescription')}>
      {query.isPending ? <p role="status">{t('compactionLoading')}</p> : null}
      {query.isError ? <div role="alert" className="space-y-3"><p>{query.error.message}</p><Button variant="outline" onClick={() => void query.refetch()}>{t('compactionRetry')}</Button></div> : null}
      {query.data ? <ContextCompactionSettingsForm key={`${revision}:${JSON.stringify(query.data)}`} view={query.data} isSaving={mutation.isPending}
        onSave={patch => mutation.mutateAsync(patch)} onReset={() => mutation.mutateAsync(null)} /> : null}
    </SettingsPage>
  );
}
