import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContextCompactionSettingsPage } from '@/features/settings/pages/context-compaction-settings-page';
import { ChatSessionCompactionDialog } from '@/features/chat';

const api = vi.hoisted(() => ({ request: vi.fn() }));
vi.mock('@/shared/lib/api/context-compaction-settings.utils', () => ({ requestContextCompactionSettings: api.request }));
const defaults = { timeoutSeconds: 300, retainRecentRatio: 0.16, summaryMaxTokens: null, instructions: '' };
function show(element = <ContextCompactionSettingsPage />) {
  return render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })}>{element}</QueryClientProvider>);
}
beforeEach(() => {
  let settings = { ...defaults };
  api.request.mockReset().mockImplementation(async (method, sessionId, patch) => {
    if (method === 'PUT') settings = { ...settings, ...patch };
    if (method === 'DELETE') settings = { ...defaults };
    return { settings, supported: true, instructionsSource: 'global', ...(sessionId ? { sessionId } : {}) };
  });
});

describe('compaction settings interaction', () => {
  it('saves all four settings and restores unsaved edits even when the server was already at defaults', async () => {
    show();
    const timeout = await screen.findByLabelText('Compaction timeout (seconds)');
    fireEvent.change(timeout, { target: { value: '600' } });
    fireEvent.change(screen.getByLabelText('Recent raw context (%)'), { target: { value: '20' } });
    fireEvent.change(screen.getByLabelText('Maximum summary length (tokens)'), { target: { value: '12000' } });
    fireEvent.change(screen.getByLabelText('Additional compaction instructions'), { target: { value: 'Keep failed experiments' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(api.request).toHaveBeenCalledWith('PUT', undefined, { timeoutSeconds: 600, retainRecentRatio: 0.2, summaryMaxTokens: 12000, instructions: 'Keep failed experiments' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save' }).hasAttribute('disabled')).toBe(false));
    fireEvent.click(screen.getByRole('button', { name: 'Restore defaults' }));
    await waitFor(() => expect((screen.getByLabelText('Compaction timeout (seconds)') as HTMLInputElement).value).toBe('300'));
    fireEvent.change(screen.getByLabelText('Compaction timeout (seconds)'), { target: { value: '900' } });
    fireEvent.click(screen.getByRole('button', { name: 'Restore defaults' }));
    await waitFor(() => expect((screen.getByLabelText('Compaction timeout (seconds)') as HTMLInputElement).value).toBe('300'));
  });

  it('preserves draft values after a failed save', async () => {
    show();
    const input = await screen.findByLabelText('Compaction timeout (seconds)');
    fireEvent.change(input, { target: { value: '900' } });
    api.request.mockRejectedValueOnce(new Error('Disk unavailable'));
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save' }).hasAttribute('disabled')).toBe(false));
    expect((input as HTMLInputElement).value).toBe('900');
  });

  it('only edits instructions for the selected session and can restore inheritance', async () => {
    show(<ChatSessionCompactionDialog sessionId="one" onOpenChange={() => {}} />);
    const input = await screen.findByLabelText('Additional compaction instructions');
    expect(screen.queryByLabelText('Compaction timeout (seconds)')).toBeNull();
    fireEvent.change(input, { target: { value: 'Session focus' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(api.request).toHaveBeenCalledWith('PUT', 'one', { instructions: 'Session focus' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Use global instructions' }).hasAttribute('disabled')).toBe(false));
    fireEvent.click(screen.getByRole('button', { name: 'Use global instructions' }));
    await waitFor(() => expect(api.request).toHaveBeenCalledWith('DELETE', 'one', undefined));
  });
});
