import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ChatSessionHeaderActions } from '@/features/chat/features/session/components/session-header/chat-session-header-actions';

const mocks = vi.hoisted(() => ({
  copyText: vi.fn(),
  updateSessionProject: vi.fn(),
  onDeleteSession: vi.fn(),
  onToggleWorkspace: vi.fn(),
}));

vi.mock('@nextclaw/agent-chat-ui', async (importOriginal) => ({
  ...await importOriginal<Record<string, unknown>>(),
  copyText: mocks.copyText,
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock('@/features/chat/features/session/hooks/use-chat-session-project', () => ({
  useChatSessionProject: () => mocks.updateSessionProject,
}));

vi.mock('@/features/chat/features/session/components/session-header/chat-session-project-dialog', () => ({
  ChatSessionProjectDialog: () => null,
}));

describe('ChatSessionHeaderActions', () => {
  beforeEach(() => {
    mocks.copyText.mockReset();
    mocks.updateSessionProject.mockReset();
    mocks.onDeleteSession.mockReset();
    mocks.onToggleWorkspace.mockReset();
  });

  it('copies the current session ID from the more-actions menu', async () => {
    const user = userEvent.setup();
    mocks.copyText.mockResolvedValue(true);

    render(
      <ChatSessionHeaderActions
        sessionKey="session-copy-me"
        canDeleteSession
        isDeletePending={false}
        currentPath={null}
        isWorkspaceOpen={false}
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    await user.click(screen.getByRole('button', { name: 'More actions' }));
    await user.click(screen.getByRole('button', { name: 'Copy session ID' }));

    expect(mocks.copyText).toHaveBeenCalledWith('session-copy-me');
  });

  it('keeps only the set-project action in the more-actions menu when a project is already attached', async () => {
    const user = userEvent.setup();

    render(
      <ChatSessionHeaderActions
        sessionKey="session-1"
        canDeleteSession
        isDeletePending={false}
        currentPath="/tmp/project-alpha"
        isWorkspaceOpen={false}
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    await user.click(screen.getByRole('button', { name: 'More actions' }));

    expect(screen.getByText('Set Project Directory')).toBeTruthy();
    expect(screen.queryByText('Clear Project Directory')).toBeNull();
    expect(screen.getByText('View Metadata')).toBeTruthy();
    expect(screen.getByText('Delete Session')).toBeTruthy();
  });

  it('keeps the set-project entry in the more-actions menu when no project is attached', async () => {
    const user = userEvent.setup();

    render(
      <ChatSessionHeaderActions
        sessionKey="draft-session"
        canDeleteSession={false}
        isDeletePending={false}
        currentPath={null}
        isWorkspaceOpen={false}
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    await user.click(screen.getByRole('button', { name: 'More actions' }));

    expect(screen.getByText('Set Project Directory')).toBeTruthy();
    expect(screen.queryByText('Clear Project Directory')).toBeNull();
    expect(screen.getByText('View Metadata')).toBeTruthy();
  });

  it('opens the session metadata dialog from the more-actions menu', async () => {
    const user = userEvent.setup();

    render(
      <ChatSessionHeaderActions
        sessionKey="session-codex"
        canDeleteSession
        isDeletePending={false}
        currentPath={null}
        metadata={{
          codex_thread_id: 'thread-123',
          runtime: 'codex',
        }}
        isWorkspaceOpen={false}
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    await user.click(screen.getByRole('button', { name: 'More actions' }));
    await user.click(screen.getByRole('button', { name: 'View Metadata' }));

    expect(screen.getByRole('dialog', { name: 'Session Metadata' })).toBeTruthy();
    const metadataBlock = screen.getByText(/codex_thread_id/);
    expect(metadataBlock.className).toContain('bg-muted/60');
    expect(metadataBlock.className).toContain('text-foreground');
    expect(screen.getByText(/thread-123/)).toBeTruthy();
  });

  it('opens the session workspace from one stable header action', async () => {
    const user = userEvent.setup();

    render(
      <ChatSessionHeaderActions
        sessionKey="session-children"
        canDeleteSession
        isDeletePending={false}
        currentPath={null}
        isWorkspaceOpen={false}
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Open session workspace' }));

    expect(mocks.onToggleWorkspace).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('button', { name: 'View child sessions' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'View session cron jobs' })).toBeNull();
  });

  it('keeps only the workspace action before a draft becomes a session', () => {
    render(
      <ChatSessionHeaderActions
        sessionKey={null}
        canDeleteSession={false}
        isDeletePending={false}
        currentPath="/tmp/project-alpha"
        isWorkspaceOpen={false}
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    expect(screen.getByRole('button', { name: 'Open session workspace' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'More actions' })).toBeNull();
  });

  it('uses the shared compact action density for workspace and menu buttons', () => {
    render(
      <ChatSessionHeaderActions
        sessionKey="session-actions"
        canDeleteSession
        isDeletePending={false}
        currentPath={null}
        isWorkspaceOpen={false}
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    const actionGroup = screen.getByRole('button', { name: 'More actions' }).parentElement;

    expect(actionGroup?.className).toContain('max-md:gap-0');
    expect(screen.getByRole('button', { name: 'Open session workspace' }).className).toContain('h-7');
    expect(screen.getByRole('button', { name: 'Open session workspace' }).className).toContain('w-7');
  });

  it('places more actions at the far right of the visible header actions', () => {
    render(
      <ChatSessionHeaderActions
        sessionKey="session-actions"
        canDeleteSession
        isDeletePending={false}
        currentPath={null}
        isWorkspaceOpen={false}
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    const menuButton = screen.getByRole('button', { name: 'More actions' });
    const workspaceButton = screen.getByRole('button', { name: 'Open session workspace' });

    expect(workspaceButton.compareDocumentPosition(menuButton)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('changes to a pressed close action while the workspace is open', async () => {
    const user = userEvent.setup();

    render(
      <ChatSessionHeaderActions
        sessionKey="session-actions"
        canDeleteSession
        isDeletePending={false}
        currentPath={null}
        isWorkspaceOpen
        onToggleWorkspace={mocks.onToggleWorkspace}
        onDeleteSession={mocks.onDeleteSession}
      />
    );

    const closeButton = screen.getByRole('button', {
      name: 'Close session workspace',
    });

    expect(closeButton.getAttribute('aria-pressed')).toBe('true');
    await user.click(closeButton);
    expect(mocks.onToggleWorkspace).toHaveBeenCalledTimes(1);
  });
});

vi.mock("react-router-dom", async (importOriginal) => ({ ...(await importOriginal<object>()), useNavigate: () => vi.fn(), useLocation: () => ({ pathname: '/chat', search: '' }) }));
vi.mock("@/features/panel-apps/hooks/use-panel-apps", () => ({ usePanelApps: () => ({ data: { entries: [] } }), useUpdatePanelAppPreferences: () => ({ mutate: vi.fn() }) }));
vi.mock("@/app/components/app-presenter-provider", async () => {
  const { PageResourceManager } = await import("@/features/right-panel-resources/managers/page-resource.manager");
  const app = { docBrowserManager: { openTarget: vi.fn() }, chatComposerIntentManager: { requestUiResourceReference: vi.fn() } };
  return { useAppPresenter: () => ({ ...app, pageResourceManager: new PageResourceManager(app as never) }) };
});
