import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { toast } from 'sonner';
import { compactNcpSessionContext } from '@/shared/lib/api';
import { useSessionConversationSlashCommands } from '@/features/chat/features/conversation/hooks/use-session-conversation-slash-commands';

const mocks = vi.hoisted(() => ({
  compactNcpSessionContext: vi.fn(),
  openSideChatDraft: vi.fn(),
  sendPresetMessage: vi.fn(),
}));

vi.mock('sonner', () => ({
  toast: { error: vi.fn(), success: vi.fn(), info: vi.fn() },
}));

vi.mock('@/shared/lib/api', () => ({
  compactNcpSessionContext: mocks.compactNcpSessionContext,
}));

vi.mock('@/features/chat/components/providers/chat-presenter.provider', () => ({
  usePresenter: () => ({
    chatThreadManager: { openSideChatDraft: mocks.openSideChatDraft },
  }),
}));

describe('useSessionConversationSlashCommands', () => {
  it('reports accepted work without claiming that compaction finished', async () => {
    mocks.compactNcpSessionContext.mockResolvedValueOnce({ compacted: false, sessionId: 'session-1', requestId: 'request-1', status: 'queued' });
    const { result } = renderHook(() => useSessionConversationSlashCommands({ language: 'en', onSendPresetMessage: mocks.sendPresetMessage, selectedSessionKey: 'session-1' }));
    act(() => result.current.find(entry => entry.key === 'compact-context')?.onSelect());
    await waitFor(() => expect(toast.info).toHaveBeenCalledWith(expect.stringContaining('current step')));
    expect(toast.success).not.toHaveBeenCalled();
  });
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.compactNcpSessionContext.mockResolvedValue({
      compacted: true,
      sessionId: 'session-1',
    });
  });

  it('exposes the runtime compaction command for the selected session', async () => {
    const { result } = renderHook(() => useSessionConversationSlashCommands({
      language: 'en',
      onSendPresetMessage: mocks.sendPresetMessage,
      selectedSessionKey: ' session-1 ',
    }));
    const command = result.current.find((entry) => entry.key === 'compact-context');

    expect(result.current.map(({ key, icon }) => ({ key, icon }))).toEqual([
      { key: 'side-chat', icon: 'message-square-plus' },
      { key: 'update-session-title', icon: 'command' },
      { key: 'compact-context', icon: 'list-collapse' },
    ]);
    act(() => command?.onSelect());

    await waitFor(() => expect(compactNcpSessionContext).toHaveBeenCalledWith('session-1'));
    expect(toast.success).toHaveBeenCalledOnce();
  });

  it('reports runtime errors and suppresses duplicate in-flight requests', async () => {
    let rejectRequest!: (error: Error) => void;
    mocks.compactNcpSessionContext.mockReturnValue(new Promise((_resolve, reject) => {
      rejectRequest = reject;
    }));
    const { result } = renderHook(() => useSessionConversationSlashCommands({
      language: 'en',
      onSendPresetMessage: mocks.sendPresetMessage,
      selectedSessionKey: 'session-1',
    }));
    const command = result.current.find((entry) => entry.key === 'compact-context');

    act(() => {
      command?.onSelect();
      command?.onSelect();
    });
    expect(compactNcpSessionContext).toHaveBeenCalledOnce();
    rejectRequest(new Error('session is busy'));

    await waitFor(() => expect(toast.error).toHaveBeenCalledWith(
      expect.stringContaining('session is busy'),
    ));
  });

  it('reports visible compaction state for the lifetime of the request', async () => {
    let resolveRequest!: () => void;
    mocks.compactNcpSessionContext.mockReturnValue(new Promise((resolve) => {
      resolveRequest = () => resolve({
        compacted: true,
        sessionId: 'session-1',
      });
    }));
    const onContextCompactingChange = vi.fn();
    const { result } = renderHook(() => useSessionConversationSlashCommands({
      language: 'en',
      onSendPresetMessage: mocks.sendPresetMessage,
      selectedSessionKey: 'session-1',
      onContextCompactingChange,
    }));

    act(() => result.current.find((entry) => entry.key === 'compact-context')?.onSelect());

    expect(onContextCompactingChange).toHaveBeenCalledWith('session-1', true);
    expect(onContextCompactingChange).not.toHaveBeenCalledWith('session-1', false);

    act(() => resolveRequest());

    await waitFor(() => expect(onContextCompactingChange).toHaveBeenLastCalledWith(
      'session-1',
      false,
    ));
  });

  it('sends the localized title update prompt through the conversation callback', () => {
    const { result } = renderHook(() => useSessionConversationSlashCommands({
      language: 'en',
      onSendPresetMessage: mocks.sendPresetMessage,
      selectedSessionKey: 'session-1',
    }));

    act(() => result.current.find((entry) => entry.key === 'update-session-title')?.onSelect());

    expect(mocks.sendPresetMessage).toHaveBeenCalledWith(
      expect.stringContaining('sessions_update'),
    );
  });

  it('does not expose session commands before a session exists', () => {
    const { result } = renderHook(() => useSessionConversationSlashCommands({
      language: 'en',
      onSendPresetMessage: mocks.sendPresetMessage,
      selectedSessionKey: null,
    }));

    expect(result.current).toEqual([]);
  });
});
