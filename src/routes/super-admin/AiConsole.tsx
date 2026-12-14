import React, { useEffect, useState } from 'react';
import { Activity, AlertCircle, Bot, Cpu, Loader2, MessageSquare, Power, Save } from 'lucide-react';
import { api, ApiClientError } from '../../lib/api';
import { MetricCard, PortalPageHeader } from '../../components/shared/PortalPageHeader';

type Tier = 'chat' | 'grading' | 'qgen' | 'vision';

interface TierSetting {
  tier: Tier;
  envDefault: string;
  modelOverride: string | null;
  effectiveModel: string;
  enabled: boolean;
}

interface AiSettings {
  cloudConfigured: boolean;
  tiers: TierSetting[];
}

interface UsageSeriesPoint {
  key: string;
  label: string;
  calls: number;
  promptTokens: number;
  completionTokens: number;
}

interface AiUsage {
  totals: { calls: number; promptTokens: number; completionTokens: number };
  series: UsageSeriesPoint[];
}

type GroupBy = 'day' | 'month' | 'school';

const GROUP_BY_HEADER: Record<GroupBy, string> = {
  day: 'Date',
  month: 'Month',
  school: 'School',
};

const AI_TUTOR_MODELS = [
  { value: 'qwen3.5:2b', label: 'Qwen 3.5:2B' },
  { value: 'qwen3.5:8b', label: 'Qwen 3.5:8B' },
  { value: 'gemma3:4b', label: 'Gemma 3:4B' },
] as const;

const isApprovedTutorModel = (value: string | null | undefined) =>
  AI_TUTOR_MODELS.some((model) => model.value === value);

const formatNumber = (value: number) => value.toLocaleString('en-IN');

export const SuperAdminAiConsole: React.FC = () => {
  const [settings, setSettings] = useState<AiSettings | null>(null);
  const [usage, setUsage] = useState<AiUsage | null>(null);
  const [groupBy, setGroupBy] = useState<GroupBy>('day');
  const [rangeDays, setRangeDays] = useState(30);
  const [modelDraft, setModelDraft] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const tutor = settings?.tiers.find((setting) => setting.tier === 'chat') ?? null;

  const loadSettings = () =>
    api
      .get<AiSettings>('/super-admin/ai/settings')
      .then((next) => {
        setSettings(next);
        const chat = next.tiers.find((setting) => setting.tier === 'chat');
        setModelDraft(isApprovedTutorModel(chat?.modelOverride) ? chat?.modelOverride ?? '' : '');
      })
      .catch((err) => setError(err instanceof ApiClientError ? err.message : 'Failed to load AI Tutor settings'));

  const loadUsage = (nextGroupBy: GroupBy, days: number) => {
    return api
      .get<AiUsage>('/super-admin/ai/usage', { groupBy: nextGroupBy, days, feature: 'ai_tutor' })
      .then(setUsage)
      .catch((err) => setError(err instanceof ApiClientError ? err.message : 'Failed to load AI Tutor usage'));
  };

  useEffect(() => { void loadSettings(); }, []);
  useEffect(() => {
    void loadUsage(groupBy, rangeDays);
  }, [groupBy, rangeDays]);

  const saveModel = async () => {
    setSaving(true);
    setError('');
    try {
      const updated = await api.patch<AiSettings>('/super-admin/ai/settings', { models: { chat: modelDraft } });
      setSettings(updated);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to update the AI Tutor model');
    } finally {
      setSaving(false);
    }
  };

  const toggleTutor = async () => {
    if (!tutor) return;
    setSaving(true);
    setError('');
    try {
      const updated = await api.patch<AiSettings>('/super-admin/ai/settings', { enabled: { chat: !tutor.enabled } });
      setSettings(updated);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : 'Failed to change the AI Tutor status');
    } finally {
      setSaving(false);
    }
  };

  if (error && !settings) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
        <AlertCircle size={14} /> {error}
      </div>
    );
  }

  if (!settings || !tutor) {
    return <div className="flex justify-center py-16"><Loader2 className="animate-spin text-slate-400" /></div>;
  }

  const inputTokens = usage?.totals.promptTokens ?? 0;
  const outputTokens = usage?.totals.completionTokens ?? 0;
  const totalTokens = inputTokens + outputTokens;
  const modelChanged = Boolean(modelDraft) && modelDraft !== tutor.effectiveModel;

  return (
    <div className="flex flex-col gap-5">
      <PortalPageHeader
        eyebrow="AI operations"
        title="AI Tutor console"
        description="Manage the Tutor model and track its input and output token usage across schools."
        actions={(
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 ring-inset ${
            tutor.enabled ? 'bg-emerald-50 text-emerald-700 ring-emerald-200' : 'bg-slate-100 text-slate-600 ring-slate-200'
          }`}>
            <span className={`h-1.5 w-1.5 rounded-full ${tutor.enabled ? 'bg-emerald-500' : 'bg-slate-400'}`} />
            AI Tutor {tutor.enabled ? 'enabled' : 'disabled'}
          </span>
        )}
      >
        <div className="portal-metrics-grid">
          <MetricCard label="Tutor calls" value={usage ? formatNumber(usage.totals.calls) : '—'} hint={`last ${rangeDays} days`} icon={<MessageSquare size={17} />} />
          <MetricCard label="Input tokens" value={usage ? formatNumber(inputTokens) : '—'} hint="sent to the model" icon={<Activity size={17} />} tone="amber" />
          <MetricCard label="Output tokens" value={usage ? formatNumber(outputTokens) : '—'} hint="generated by the model" icon={<Bot size={17} />} tone="emerald" />
          <MetricCard label="Total tokens" value={usage ? formatNumber(totalTokens) : '—'} hint="input + output" icon={<Cpu size={17} />} tone="slate" />
        </div>
      </PortalPageHeader>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          <AlertCircle size={14} /> {error}
          <button type="button" onClick={() => setError('')} className="ml-auto cursor-pointer font-semibold">Dismiss</button>
        </div>
      )}

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-[14px] font-semibold text-slate-900">Tutor configuration</h2>
              <p className="mt-0.5 text-[12px] text-slate-500">The active model and availability switch for AI Tutor conversations.</p>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
              settings.cloudConfigured ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}>
              {settings.cloudConfigured ? 'Cloud provider connected' : 'Using local Ollama'}
            </span>
          </div>

          <div className="p-5">
            <div className="mb-4 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
                  <Bot size={20} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">AI feature</p>
                  <h3 className="text-[15px] font-bold text-slate-900">AI Tutor</h3>
                  <p className="text-[11px] text-slate-500">This model answers student questions and explains learning content.</p>
                </div>
              </div>
              <span className="hidden shrink-0 rounded-md bg-white px-2.5 py-1 text-[10px] font-bold text-slate-700 ring-1 ring-inset ring-slate-200 sm:inline-flex">
                Tutor Chat
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
                <div className="min-w-0 flex-1">
                  <label htmlFor="tutor-model" className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">Select AI Tutor model</label>
                  <p className="mt-1 text-[11px] text-slate-400">Choose the model used specifically for every AI Tutor conversation.</p>
                  <select
                    id="tutor-model"
                    value={modelDraft}
                    onChange={(event) => setModelDraft(event.target.value)}
                    className="mt-2 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[13px] font-semibold text-slate-800 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
                  >
                    <option value="" disabled>Select an AI Tutor model</option>
                    {AI_TUTOR_MODELS.map((model) => <option key={model.value} value={model.value}>{model.label}</option>)}
                  </select>
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    Currently active: <span className="font-mono font-semibold text-slate-600">{tutor.effectiveModel}</span>
                    {!isApprovedTutorModel(tutor.effectiveModel) && ' — select one of the approved models above to replace it.'}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void toggleTutor()}
                    disabled={saving}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2.5 text-[12px] font-semibold transition disabled:opacity-50 ${
                      tutor.enabled
                        ? 'border-rose-200 bg-white text-rose-600 hover:bg-rose-50'
                        : 'border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50'
                    }`}
                  >
                    <Power size={14} /> {tutor.enabled ? 'Disable tutor' : 'Enable tutor'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void saveModel()}
                    disabled={saving || !modelDraft || !modelChanged}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-[12px] font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save model
                  </button>
                </div>
              </div>
            </div>
          </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-[14px] font-semibold text-slate-900">Token usage</h2>
            <p className="mt-0.5 text-[12px] text-slate-500">AI Tutor calls only. Input and output tokens are reported separately for accurate tracking.</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={rangeDays}
              onChange={(event) => setRangeDays(Number(event.target.value))}
              aria-label="Usage period"
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-slate-500"
            >
              <option value={30}>Last 30 days</option>
              <option value={90}>Last 90 days</option>
              <option value={365}>Last 12 months</option>
            </select>
            <select
              value={groupBy}
              onChange={(event) => setGroupBy(event.target.value as GroupBy)}
              aria-label="Group usage by"
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-slate-500"
            >
              <option value="day">By day</option>
              <option value="month">By month</option>
              <option value="school">By school</option>
            </select>
          </div>
        </div>

        {!usage ? (
          <div className="flex justify-center py-14"><Loader2 size={20} className="animate-spin text-slate-300" /></div>
        ) : usage.series.length === 0 ? (
          <div className="flex flex-col items-center py-14 text-center">
            <MessageSquare size={26} strokeWidth={1.5} className="text-slate-300" />
            <p className="mt-2 text-[13px] font-medium text-slate-500">No AI Tutor usage in this period</p>
            <p className="mt-0.5 text-[12px] text-slate-400">Token totals will appear after students begin using the tutor.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 text-left">
                  {[GROUP_BY_HEADER[groupBy], 'Tutor calls', 'Input tokens', 'Output tokens', 'Total tokens', 'Avg. / call'].map((heading) => (
                    <th key={heading} className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {usage.series.map((point) => {
                  const rowTokens = point.promptTokens + point.completionTokens;
                  return (
                    <tr key={point.key} className="border-t border-slate-100 transition-colors hover:bg-slate-50/60">
                      <td className="whitespace-nowrap px-4 py-3 text-[13px] font-semibold text-slate-800">{point.label}</td>
                      <td className="px-4 py-3 text-[13px] tabular-nums text-slate-700">{formatNumber(point.calls)}</td>
                      <td className="px-4 py-3 text-[13px] tabular-nums text-amber-700">{formatNumber(point.promptTokens)}</td>
                      <td className="px-4 py-3 text-[13px] tabular-nums text-emerald-700">{formatNumber(point.completionTokens)}</td>
                      <td className="px-4 py-3 text-[13px] font-semibold tabular-nums text-slate-800">{formatNumber(rowTokens)}</td>
                      <td className="px-4 py-3 text-[13px] tabular-nums text-slate-500">{formatNumber(Math.round(rowTokens / Math.max(1, point.calls)))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
