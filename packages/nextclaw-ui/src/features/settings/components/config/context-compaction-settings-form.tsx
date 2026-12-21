import { useId, useState, type FormEvent } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Textarea } from '@/shared/components/ui/textarea';
import { Label } from '@/shared/components/ui/label';
import { FormActions } from '@/shared/components/ui/actions/form-actions';
import { SettingsGroup, SettingRow } from '@/shared/components/settings/setting-row';
import type { ContextCompactionSettings, ContextCompactionSettingsView } from '@/shared/lib/api';
import { t } from '@/shared/lib/i18n';

export function ContextCompactionSettingsForm({ view, isSaving, onSave, onReset }: {
  view: ContextCompactionSettingsView;
  isSaving: boolean;
  onSave: (patch: Partial<ContextCompactionSettings>) => Promise<unknown>;
  onReset: () => Promise<unknown>;
}) {
  const id = useId();
  const [timeout, setTimeout] = useState(String(view.settings.timeoutSeconds));
  const [ratio, setRatio] = useState(String(view.settings.retainRecentRatio * 100));
  const [summary, setSummary] = useState(view.settings.summaryMaxTokens === null ? '' : String(view.settings.summaryMaxTokens));
  const [instructions, setInstructions] = useState(view.settings.instructions);
  const isSession = view.sessionId !== undefined;
  const disabled = isSaving || !view.supported;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const patch = isSession ? { instructions } : {
      timeoutSeconds: Number(timeout), retainRecentRatio: Number(ratio) / 100,
      summaryMaxTokens: summary.trim() ? Number(summary) : null, instructions,
    };
    void onSave(patch).catch(() => {});
  };
  return (
    <form onSubmit={submit} className="space-y-5">
      {!view.supported ? <p role="status" className="text-sm text-muted-foreground">{t('compactionUnsupported')}</p> : null}
      <SettingsGroup>
        {!isSession ? <>
          <SettingRow title={<Label htmlFor={`${id}-timeout`}>{t('compactionTimeout')}</Label>} description={t('compactionTimeoutDescription')}
            control={<Input id={`${id}-timeout`} type="number" min={1} max={2147483} step={1} required className="w-full sm:w-36" value={timeout} onChange={event => setTimeout(event.target.value)} disabled={disabled} />} />
          <SettingRow title={<Label htmlFor={`${id}-ratio`}>{t('compactionRetainRatio')}</Label>} description={t('compactionRetainDescription')}
            control={<Input id={`${id}-ratio`} type="number" min={0} max={35} step="any" required className="w-full sm:w-36" value={ratio} onChange={event => setRatio(event.target.value)} disabled={disabled} />} />
          <SettingRow title={<Label htmlFor={`${id}-summary`}>{t('compactionSummaryLimit')}</Label>} description={t('compactionSummaryDescription')}
            control={<Input id={`${id}-summary`} type="number" min={256} step={1} className="w-full sm:w-36" placeholder={t('compactionAuto')} value={summary} onChange={event => setSummary(event.target.value)} disabled={disabled} />} />
        </> : null}
        <SettingRow layout="stacked" title={<Label htmlFor={`${id}-instructions`}>{t('compactionInstructions')}</Label>}
          description={isSession ? t(view.instructionsSource === 'global' ? 'compactionInherited' : 'compactionSessionOverride') : t('compactionInstructionsDescription')}
          control={<Textarea id={`${id}-instructions`} rows={5} value={instructions} onChange={event => setInstructions(event.target.value)} disabled={disabled} placeholder={t('compactionInstructionsPlaceholder')} />} />
      </SettingsGroup>
      <p className="text-xs text-muted-foreground">{t('compactionNextOperation')}</p>
      <FormActions>
        <Button type="button" variant="outline" disabled={disabled} onClick={() => void onReset().catch(() => {})}>{t(isSession ? 'compactionUseGlobal' : 'compactionReset')}</Button>
        <Button type="submit" disabled={disabled}>{t(isSaving ? 'compactionSaving' : 'compactionSave')}</Button>
      </FormActions>
    </form>
  );
}
