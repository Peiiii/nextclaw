import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/shared/components/ui/dialog';
import { useContextCompactionSettings } from '@/shared/hooks/use-context-compaction-settings';
import { ContextCompactionSettingsForm } from '@/features/settings';
import { Button } from '@/shared/components/ui/button';
import { t } from '@/shared/lib/i18n';

export function ChatSessionCompactionDialog({ sessionId, onOpenChange, onCloseFocus }: { sessionId: string; onOpenChange: (open: boolean) => void; onCloseFocus?: () => void }) {
  const { query, mutation, revision } = useContextCompactionSettings(sessionId);
  return (
    <Dialog open onOpenChange={open => { if (!mutation.isPending) onOpenChange(open); }}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl" onCloseAutoFocus={event => {
        if (onCloseFocus) { event.preventDefault(); onCloseFocus(); }
      }}>
        <DialogHeader><DialogTitle>{t('compactionSessionTitle')}</DialogTitle><DialogDescription>{t('compactionSessionDescription')}</DialogDescription></DialogHeader>
        {query.isPending ? <p role="status">{t('compactionLoading')}</p> : null}
        {query.isError ? <div role="alert" className="space-y-3"><p>{query.error.message}</p><Button variant="outline" onClick={() => void query.refetch()}>{t('compactionRetry')}</Button></div> : null}
        {query.data ? <ContextCompactionSettingsForm key={`${revision}:${JSON.stringify(query.data)}`} view={query.data} isSaving={mutation.isPending}
          onSave={patch => mutation.mutateAsync(patch)} onReset={() => mutation.mutateAsync(null)} /> : null}
      </DialogContent>
    </Dialog>
  );
}
