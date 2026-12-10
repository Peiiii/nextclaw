import { usePresenter } from '@/features/chat/components/providers/chat-presenter.provider';
import { t } from '@/shared/lib/i18n';
import type { useSessionConversationInputQuery } from '@/features/chat/features/conversation/hooks/use-session-conversation-input-query';

export function SessionConversationAlerts({
  inputQuery,
}: {
  readonly inputQuery: ReturnType<typeof useSessionConversationInputQuery>;
}) {
  const presenter = usePresenter();
  const shouldShowProviderHint =
    inputQuery.isProviderStateResolved && inputQuery.modelOptions.length === 0;
  const sessionTypeUnavailableMessage =
    inputQuery.sessionTypeState.sessionTypeUnavailableMessage?.trim() || null;

  return (
    <>
      {inputQuery.compactionRequest?.status === "queued" && (
        <div className="mx-4 rounded-lg border px-3 py-2 text-sm text-muted-foreground" role="status" aria-live="polite">
          {t("chatSlashCommandCompactContextQueued")}
        </div>
      )}
      {inputQuery.compactionRequest?.status === "failed" && (
        <div className="mx-4 break-words rounded-lg border px-3 py-2 text-sm text-destructive" role="alert">
          {t("chatSlashCommandCompactContextFailed")}: {inputQuery.compactionRequest.failure}
        </div>
      )}
      {shouldShowProviderHint ? (
        <div className="px-4 py-2.5 border-b border-amber-200/70 bg-amber-50/70 flex items-center justify-between gap-3 shrink-0 sm:px-5">
          <span className="text-xs text-amber-800">
            {t("chatModelNoOptions")}
          </span>
          <button
            type="button"
            onClick={presenter.chatUiManager.goToProviders}
            className="text-xs font-semibold text-amber-900 underline-offset-2 hover:underline"
          >
            {t("chatGoConfigureProvider")}
          </button>
        </div>
      ) : null}
      {inputQuery.sessionTypeState.sessionTypeUnavailable &&
      sessionTypeUnavailableMessage ? (
        <div className="px-4 py-2.5 border-b border-amber-200/70 bg-amber-50/70 shrink-0 sm:px-5">
          <span className="text-xs text-amber-800">
            {sessionTypeUnavailableMessage}
          </span>
        </div>
      ) : null}
    </>
  );
}
