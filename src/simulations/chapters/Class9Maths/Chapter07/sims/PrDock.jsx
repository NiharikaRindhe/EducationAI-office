import { PresetPills } from '../../shared/Class9Shell.jsx';

const btn =
  'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';
const selCls = 'rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700';

const events = {
  H: 'Heads',
  T: 'Tails',
  even: 'Even',
  odd: 'Odd',
  greater: 'Greater than target',
  equal: 'Equals target',
  multiple: 'Multiple of target',
  atLeast: 'At least one head',
  exactOne: 'Exactly one head',
  exactTwo: 'Exactly two heads',
  firstTwo: 'First H and two heads',
  HH: 'HH',
  all: 'All outcomes',
  none: 'Empty event',
  custom: 'Choose cells',
  red: 'Red',
  blue: 'Blue',
  green: 'Green',
  yellow: 'Yellow',
  same: 'Same colour',
  RB: 'Red then second colour',
  BB: 'Blue then blue',
  sum: 'Target sum',
  primeSum: 'Prime sums > 5',
};

export function PrDock({ sim, preset, v, m, r, show, error, busy, onPatch, onPreset, onRun, onPause, onResetRun, onShow }) {
  const kind = sim.kind;
  const control = (key, label, min, max, step = 1) => (
    <label key={key} className="flex min-w-[130px] max-w-[190px] flex-1 flex-col gap-1.5 text-xs font-semibold text-slate-600">
      <div className="flex justify-between gap-2">
        <span>{label}</span>
        <span className="font-mono text-teal-700">{v[key]}</span>
      </div>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={v[key]}
        disabled={busy}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
        onChange={(e) => onPatch({ [key]: Number(e.target.value) })}
      />
    </label>
  );

  const select = (key, label, choices, patchFn) => (
    <label key={key} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
      {label}
      <select
        className={selCls}
        value={v[key]}
        disabled={busy}
        onChange={(e) => onPatch(patchFn ? patchFn(e.target.value) : { [key]: e.target.value })}
      >
        {choices.map(([a, b]) => (
          <option key={a} value={a}>
            {b}
          </option>
        ))}
      </select>
    </label>
  );

  const toggle = (key, label) => (
    <label key={key} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
      <input
        type="checkbox"
        className="accent-teal-700"
        checked={!!v[key]}
        disabled={busy}
        onChange={(e) => onPatch({ [key]: e.target.checked })}
      />
      {label}
    </label>
  );

  const ev = (opts) => select('event', 'Event', opts.map((e) => [e, events[e]]));

  function renderControls() {
    switch (kind) {
      case 'scale':
        return control('k', 'Purple cards', 0, 6);
      case 'coin':
        return ev(['H', 'T']);
      case 'die':
        return (
          <>
            {ev(['equal', 'even', 'odd', 'greater'])}
            {['equal', 'greater'].includes(v.event) && control('target', 'Target face', 1, 6)}
          </>
        );
      case 'biased':
        return (
          <>
            {control('bias', 'Heads probability (%)', 0, 100)}
            <button type="button" className={btn} disabled={busy} onClick={() => onPatch({ bias: 50 })}>
              Fair (50%)
            </button>
            {ev(['H', 'T'])}
          </>
        );
      case 'large':
        return (
          <>
            {select('device', 'Device', [['coin', 'Coin'], ['die', 'Die']], (d) => ({ device: d, event: d === 'coin' ? 'H' : 'equal' }))}
            {ev(v.device === 'coin' ? ['H', 'T'] : ['equal', 'even', 'odd', 'greater'])}
            {v.device === 'die' && control('target', 'Target face', 1, 6)}
          </>
        );
      case 'sweet':
        return (
          <>
            {['red', 'blue', 'green', 'yellow'].map((k) => control(k, `${k} sweets`, 0, 20))}
            {ev(['red', 'blue', 'green', 'yellow'])}
            {toggle('complement', 'Complement')}
            <button type="button" className={btn} onClick={() => onShow(!show)}>
              {show ? 'Hide bag' : 'Reveal bag'}
            </button>
          </>
        );
      case 'survey':
        return (
          <>
            {control('mango', 'Mango preference (%)', 0, 100)}
            {control('size', 'Sample size', 1, v.method === 'class' ? 150 : 1500)}
            {select('method', 'Sampling', [['random', 'Random across school'], ['class', 'One group']], (method) => ({
              method,
              size: Math.min(v.size, method === 'class' ? 150 : 1500),
            }))}
            {v.method === 'class' && control('grade', 'Group', 1, 10)}
          </>
        );
      case 'subset':
        return (
          <>
            {select('device', 'Sample space', [['coins', 'Two coins'], ['die', 'Die']], (d) => ({
              device: d,
              event: d === 'die' ? 'even' : 'atLeast',
              custom: [],
            }))}
            {ev(v.device === 'die' ? ['even', 'odd', 'greater', 'custom', 'none', 'all'] : ['atLeast', 'exactOne', 'custom', 'none', 'all'])}
            {v.device === 'die' && v.event === 'greater' && control('target', 'Threshold', 1, 6)}
            {toggle('complement', 'Complement')}
          </>
        );
      case 'tree':
        return (
          <>
            {control('coins', 'Coins', 1, 3)}
            {control('depth', 'Expanded levels', 0, v.coins)}
            {ev(['atLeast', 'exactOne', 'exactTwo', 'firstTwo', 'HH', 'all'])}
          </>
        );
      case 'pens':
        return (
          <>
            {['red', 'black', 'green'].map((k) => control(k, `${k} pens`, 0, 10))}
            {select('event', 'Event', [['same', 'Same colour'], ['RB', 'Red then green']], (e) => ({ event: e, second: 'green' }))}
          </>
        );
      case 'balls':
        return (
          <>
            {toggle('numbered', 'Four numbered balls')}
            {!v.numbered && ['red', 'blue'].map((k) => control(k, `${k} balls`, 0, 20))}
            {toggle('replace', 'With replacement')}
            {ev(v.numbered ? ['all', 'same'] : ['RB', 'BB', 'same', 'all'])}
          </>
        );
      case 'pairs':
        return (
          <>
            {ev(['sum', 'primeSum', 'all', 'none'])}
            {v.event === 'sum' && control('target', 'Target sum', 2, 13)}
            {toggle('chart', 'Sum histogram')}
          </>
        );
      case 'spinner':
        return (
          <>
            {ev(['equal', 'odd', 'greater', 'multiple', 'all'])}
            {['equal', 'greater', 'multiple'].includes(v.event) && control('target', 'Target', 1, 8)}
            {toggle('weighted', 'Weighted sector')}
          </>
        );
      case 'geo':
        return (
          <>
            {control('w', 'Rectangle length (m)', 1, 6, 0.5)}
            {control('h', 'Rectangle width (m)', 1, 6, 0.5)}
            {control('d', 'Circle diameter (m)', 0.5, Math.min(v.w, v.h), 0.5)}
          </>
        );
      default:
        return null;
    }
  }

  const trials = !['scale', 'subset'].includes(kind);

  return (
    <div className="flex flex-col gap-2.5">
      <PresetPills presets={sim.presets} activeId={preset.id} onSelect={onPreset} />

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">{renderControls()}</div>

      {trials && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            className="rounded-lg bg-teal-700 px-3 py-1 text-xs font-semibold text-white disabled:opacity-40"
            disabled={busy || m.p === null}
            onClick={() => onRun(kind === 'survey' ? v.size : 1)}
          >
            {kind === 'survey' ? 'Take sample' : kind === 'spinner' ? 'Spin' : kind === 'geo' ? 'Drop point' : 'Run 1 trial'}
          </button>
          {kind !== 'survey' &&
            (kind === 'large' ? [12, 60, 600] : kind === 'geo' ? [100, 1000] : [20, 100]).map((n) => (
              <button key={n} type="button" className={btn} disabled={busy} onClick={() => onRun(n)}>
                {n} trials
              </button>
            ))}
          {busy && (
            <button type="button" className={btn} onClick={onPause}>
              Pause
            </button>
          )}
          {r.n > 0 && (
            <button type="button" className={btn} onClick={onResetRun}>
              Clear ({r.n})
            </button>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-center text-xs font-semibold text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}
