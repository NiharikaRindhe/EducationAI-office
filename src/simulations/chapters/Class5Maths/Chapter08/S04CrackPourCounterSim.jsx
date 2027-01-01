import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Crown,
  PackagePlus,
  RotateCcw,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, JugIcon, SackIcon } from './Ch08Art';
import { fmtIN, fmtSplit1000, REGROUP_STORIES } from './ch08Configs';

function pad3(n) {
  return String(Math.max(0, Math.trunc(n))).padStart(3, '0');
}

function BigUnitsTray({ unit, count, accent = 'default' }) {
  const maxIcons = 8;
  const shown = Math.min(Math.max(0, count), maxIcons);
  const cols = 4;
  const stroke = accent === 'amber' ? '#d97706' : accent === 'emerald' ? '#059669' : '#b45309';
  const fill = accent === 'amber' ? '#fef3c7' : accent === 'emerald' ? '#d1fae5' : '#fef3c7';
  const liquid = accent === 'amber' ? '#f59e0b' : accent === 'emerald' ? '#10b981' : '#0284c7';

  return (
    <g>
      {count === 0 ? (
        <text x="148" y="128" textAnchor="middle" fontSize="13" fontWeight="700" fill="#94a3b8">
          0 {unit}
        </text>
      ) : (
        <g>
          {Array.from({ length: shown }).map((_, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = 66 + col * 48;
            const y = 78 + row * 50;
            return unit === 'l' ? (
              <JugIcon key={i} x={x} y={y} capacityMl={1000} fillMl={1000} w={30} h={38} liquid={liquid} />
            ) : (
              <SackIcon key={i} x={x} y={y} w={36} h={40} fill={fill} stroke={stroke} label="1" />
            );
          })}
          {count > maxIcons && (
            <text x="148" y="182" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">
              + {fmtIN(count - maxIcons)} more {unit}
            </text>
          )}
        </g>
      )}
    </g>
  );
}

function CrackPourTab() {
  const [storyId, setStoryId] = useState(REGROUP_STORIES[0].id);
  const [method, setMethod] = useState('physical');
  const [step, setStep] = useState('start');
  const [trapShown, setTrapShown] = useState(false);
  const [checkOpp, setCheckOpp] = useState(false);

  const story = REGROUP_STORIES.find((s) => s.id === storyId) || REGROUP_STORIES[0];
  const isAdd = story.op === '+';
  const aTotal = story.aBig * 1000 + story.aSmall;
  const bTotal = story.bBig * 1000 + story.bSmall;
  const finalTotal = isAdd ? aTotal + bTotal : aTotal - bTotal;
  const finalBig = Math.floor(finalTotal / 1000);
  const finalSmall = finalTotal % 1000;

  const combinedBig = story.aBig + story.bBig;
  const combinedSmall = story.aSmall + story.bSmall;
  const needsPack = isAdd && combinedSmall >= 1000;

  const isLiquid = story.big === 'l';
  const crackLabel = isLiquid ? 'Pour 1 l → 1,000 ml' : 'Crack 1 kg → 1,000 g';
  const packLabel = isLiquid ? 'Pack 1,000 ml → 1 l' : 'Pack 1,000 g → 1 kg';

  // Compute current displayed tray values
  let dispBig = story.aBig;
  let dispSmall = story.aSmall;
  let baseSmallPart = story.aSmall;
  let extraSmallPart = 0;
  let arrowDir = null; // 'pack' | 'crack'
  let bigAccent = 'default';
  let smallHighlight = 'normal'; // 'normal' | 'amber' | 'cracked' | 'done'

  if (isAdd) {
    if (step === 'combined') {
      dispBig = combinedBig;
      dispSmall = combinedSmall;
      if (needsPack) {
        baseSmallPart = 1000;
        extraSmallPart = combinedSmall - 1000;
        smallHighlight = 'amber';
        arrowDir = 'pack';
      } else {
        baseSmallPart = combinedSmall;
        smallHighlight = 'done';
      }
    } else if (step === 'done') {
      dispBig = finalBig;
      dispSmall = finalSmall;
      baseSmallPart = finalSmall;
      bigAccent = 'emerald';
      smallHighlight = 'done';
    }
  } else {
    if (step === 'cracked') {
      dispBig = story.aBig - 1;
      dispSmall = story.aSmall + 1000;
      baseSmallPart = story.aSmall;
      extraSmallPart = 1000;
      bigAccent = 'amber';
      smallHighlight = 'cracked';
      arrowDir = 'crack';
    } else if (step === 'done') {
      dispBig = finalBig;
      dispSmall = finalSmall;
      baseSmallPart = finalSmall;
      bigAccent = 'emerald';
      smallHighlight = 'done';
    }
  }

  const conservedNow = dispBig * 1000 + dispSmall;
  const maxBar = 2000;
  const barBottom = 176;
  const barMaxH = 98;
  const barH = (val) => Math.max(0, Math.min(barMaxH, (val / maxBar) * barMaxH));
  const y1000 = barBottom - barH(1000);

  function selectStory(id) {
    setStoryId(id);
    setStep('start');
    setTrapShown(false);
    setCheckOpp(false);
  }

  const doneAddNoPack = isAdd && step === 'combined' && !needsPack;
  const isComplete = step === 'done' || doneAddNoPack;

  return (
    <LabShell>
      {/* Story selector pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {REGROUP_STORIES.map((s) => (
          <Pill key={s.id} active={storyId === s.id} onClick={() => selectStory(s.id)}>
            {s.label}
          </Pill>
        ))}
      </div>

      {/* Method toggle + story context */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-black ${
              isAdd ? 'bg-sky-100 text-sky-900' : 'bg-amber-100 text-amber-900'
            }`}
          >
            {isAdd ? 'ADD +' : 'SUBTRACT −'}
          </span>
          <span className="font-mono text-sm font-extrabold text-slate-900">
            {fmtSplit1000(aTotal, story.big, story.small)} {isAdd ? '+' : '−'}{' '}
            {fmtSplit1000(bTotal, story.big, story.small)}
          </span>
        </div>

        <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5">
          <button
            type="button"
            onClick={() => setMethod('physical')}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
              method === 'physical' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-white'
            }`}
          >
            Physical
          </button>
          <button
            type="button"
            onClick={() => setMethod('column')}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
              method === 'column' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-white'
            }`}
          >
            Column & Base Units
          </button>
        </div>
      </div>

      {story.extra && (
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 px-3 py-1.5 text-center text-xs font-semibold text-sky-950">
          Step 1 already done: {story.extra}
        </div>
      )}

      {story.id === 'sam_sub' && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 text-center text-[11px] font-semibold text-slate-600">
          Tank ≥ 9 l
        </div>
      )}

      {/* Main visual area */}
      {method === 'physical' ? (
        <Scene className="p-2 sm:p-3">
          <svg
            viewBox="0 0 640 232"
            className="mx-auto block h-auto w-full max-w-[680px]"
            role="img"
            aria-label={`Tray showing ${dispBig} ${story.big} and ${dispSmall} ${story.small}`}
          >
            {/* Left Big Units Crate */}
            <rect
              x="24"
              y="18"
              width="250"
              height="182"
              rx="16"
              fill={bigAccent === 'emerald' ? '#ecfdf5' : bigAccent === 'amber' ? '#fffbeb' : '#f8fafc'}
              stroke={bigAccent === 'emerald' ? '#10b981' : bigAccent === 'amber' ? '#f59e0b' : '#cbd5e1'}
              strokeWidth="2.5"
            />
            <text x="149" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">
              Big Units ({story.big})
            </text>
            <text x="149" y="61" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a" fontFamily="ui-monospace, monospace">
              {fmtIN(dispBig)} {story.big}
            </text>
            <BigUnitsTray unit={story.big} count={dispBig} accent={bigAccent} />

            {/* Right Small Units Tray */}
            <rect
              x="366"
              y="18"
              width="250"
              height="182"
              rx="16"
              fill={
                smallHighlight === 'amber'
                  ? '#fffbeb'
                  : smallHighlight === 'cracked'
                  ? '#f0f9ff'
                  : smallHighlight === 'done'
                  ? '#ecfdf5'
                  : '#f8fafc'
              }
              stroke={
                smallHighlight === 'amber'
                  ? '#f59e0b'
                  : smallHighlight === 'cracked'
                  ? '#0284c7'
                  : smallHighlight === 'done'
                  ? '#10b981'
                  : '#cbd5e1'
              }
              strokeWidth="2.5"
            />
            <text x="491" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">
              Small Units ({story.small})
            </text>
            <text x="491" y="61" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f172a" fontFamily="ui-monospace, monospace">
              {fmtIN(dispSmall)} {story.small}
            </text>

            {/* Small unit bar gauge */}
            <rect x="406" y={barBottom - barMaxH} width="170" height={barMaxH} rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
            {baseSmallPart > 0 && (
              <rect
                x="409"
                y={barBottom - barH(baseSmallPart)}
                width="164"
                height={Math.max(2, barH(baseSmallPart))}
                rx="7"
                fill={smallHighlight === 'done' ? '#10b981' : isLiquid ? '#38bdf8' : '#0ea5e9'}
                opacity="0.88"
              />
            )}
            {extraSmallPart > 0 && (
              <rect
                x="409"
                y={barBottom - barH(baseSmallPart + extraSmallPart)}
                width="164"
                height={Math.max(2, barH(extraSmallPart) - 1)}
                rx="7"
                fill={smallHighlight === 'cracked' ? '#fbbf24' : '#f59e0b'}
                opacity="0.92"
              />
            )}

            {/* 1,000 threshold line */}
            <line x1="398" y1={y1000} x2="584" y2={y1000} stroke="#b45309" strokeWidth="2" strokeDasharray="5 4" />
            <text x="394" y={y1000 + 4} textAnchor="end" fontSize="10" fontWeight="800" fill="#92400e">
              1,000
            </text>

            {smallHighlight === 'amber' && (
              <text x="491" y="193" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
                ≥ 1,000! Ready to pack →
              </text>
            )}
            {smallHighlight === 'cracked' && (
              <text x="491" y="193" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0369a1">
                {fmtIN(story.aSmall)} + 1,000 cracked!
              </text>
            )}
            {step === 'start' && !isAdd && (
              <text x="491" y="193" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">
                Need {fmtIN(story.bSmall)} {story.small} — too little!
              </text>
            )}

            {/* Center bridge arrow */}
            <g>
              <rect x="286" y="88" width="68" height="44" rx="12" fill={arrowDir ? '#fef3c7' : '#e2e8f0'} stroke={arrowDir ? '#d97706' : '#cbd5e1'} strokeWidth="2" />
              <text x="320" y="106" textAnchor="middle" fontSize="10" fontWeight="900" fill={arrowDir ? '#92400e' : '#475569'}>
                {arrowDir === 'pack' ? '← 1,000' : arrowDir === 'crack' ? '1 →' : '1 ↔'}
              </text>
              <text x="320" y="122" textAnchor="middle" fontSize="10" fontWeight="900" fill={arrowDir ? '#92400e' : '#475569'}>
                {arrowDir === 'pack' ? 'to 1' : arrowDir === 'crack' ? '1,000' : '1,000'}
              </text>
            </g>

            {/* Conservation strip at bottom */}
            <rect x="130" y="207" width="380" height="22" rx="11" fill="#0f766e" />
            <text x="320" y="222" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
              {isComplete
                ? `Final Answer: ${fmtSplit1000(finalTotal, story.big, story.small)} = ${fmtIN(finalTotal)} ${story.small}`
                : `Total on trays: ${fmtIN(conservedNow)} ${story.small} (exact mass conserved!)`}
            </text>
          </svg>
        </Scene>
      ) : (
        /* Column & Base Units Method comparison */
        <Scene className="p-3 sm:p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {/* Column card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
              <div className="mb-2 text-center text-xs font-extrabold uppercase tracking-wide text-teal-800">
                Column Method ({story.big} | {story.small})
              </div>
              <div className="mx-auto max-w-[240px] font-mono text-sm font-bold tabular-nums text-slate-800">
                <div className="grid grid-cols-3 border-b border-slate-200 pb-1 text-center text-[11px] font-bold text-slate-500">
                  <span />
                  <span>{story.big}</span>
                  <span>{story.small}</span>
                </div>
                {step !== 'start' && (
                  <div className="grid grid-cols-3 pt-1 text-center text-[11px] font-extrabold text-amber-700">
                    <span>{isAdd ? 'carry' : 'borrow'}</span>
                    <span>
                      {isAdd
                        ? needsPack && step === 'done'
                          ? '+1'
                          : ''
                        : `${story.aBig - 1}`}
                    </span>
                    <span>
                      {isAdd
                        ? needsPack && step === 'done'
                          ? '−1,000'
                          : ''
                        : `${fmtIN(story.aSmall + 1000)}`}
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-3 py-1 text-center">
                  <span />
                  <span className={!isAdd && step !== 'start' ? 'line-through opacity-40' : ''}>
                    {story.aBig}
                  </span>
                  <span className={!isAdd && step !== 'start' ? 'line-through opacity-40' : ''}>
                    {pad3(story.aSmall)}
                  </span>
                </div>
                <div className="grid grid-cols-3 border-b-2 border-slate-700 py-1 text-center">
                  <span className="font-black text-teal-700">{isAdd ? '+' : '−'}</span>
                  <span>{story.bBig}</span>
                  <span>{pad3(story.bSmall)}</span>
                </div>
                <div className="grid grid-cols-3 pt-1.5 text-center text-base font-black text-emerald-800">
                  <span />
                  <span>{finalBig}</span>
                  <span>{pad3(finalSmall)}</span>
                </div>
              </div>
              {story.id === 'fruit' && (
                <p className="mt-2 text-center text-[11px] font-bold text-amber-800">
                  Zero holds the hundreds place: 050 g = 50 g!
                </p>
              )}
            </div>

            {/* Base Units card */}
            <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-3.5 text-center shadow-2xs">
              <div className="mb-2 text-xs font-extrabold uppercase tracking-wide text-sky-800">
                All in Base Units ({story.small})
              </div>
              <div className="space-y-1 font-mono text-sm font-bold tabular-nums text-slate-800">
                <div>{fmtIN(aTotal)} {story.small}</div>
                <div className="border-b-2 border-slate-700 pb-1">
                  <span className="mr-2 font-black text-sky-700">{isAdd ? '+' : '−'}</span>
                  {fmtIN(bTotal)} {story.small}
                </div>
                <div className="pt-1 text-lg font-black text-emerald-800">
                  {fmtIN(finalTotal)} {story.small}
                </div>
              </div>
              <div className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900">
                = {fmtSplit1000(finalTotal, story.big, story.small)}
              </div>
            </div>
          </div>
          <div className="mt-2.5 text-center text-xs font-bold text-teal-800">
            Both methods give the exact same answer: {fmtSplit1000(finalTotal, story.big, story.small)}!
          </div>
        </Scene>
      )}

      {/* Action buttons — minimal & context-aware */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {isAdd && step === 'start' && (
          <button
            type="button"
            onClick={() => setStep('combined')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sky-700 bg-sky-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-sky-700"
          >
            <PackagePlus className="h-4 w-4" /> Combine Trays
          </button>
        )}

        {isAdd && step === 'combined' && needsPack && (
          <button
            type="button"
            onClick={() => setStep('done')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-amber-600 bg-amber-400 px-4 py-2.5 text-sm font-black text-amber-950 shadow-sm hover:bg-amber-300"
          >
            <Sparkles className="h-4 w-4" /> {packLabel}
          </button>
        )}

        {!isAdd && step === 'start' && (
          <>
            <button
              type="button"
              onClick={() => {
                setStep('cracked');
                setTrapShown(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-amber-600 bg-amber-400 px-4 py-2.5 text-sm font-black text-amber-950 shadow-sm hover:bg-amber-300"
            >
              <Scissors className="h-4 w-4" /> {crackLabel}
            </button>
            <button
              type="button"
              onClick={() => setTrapShown(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-800 hover:bg-rose-100"
            >
              <AlertTriangle className="h-3.5 w-3.5" /> Subtract backwards?
            </button>
          </>
        )}

        {!isAdd && step === 'cracked' && (
          <button
            type="button"
            onClick={() => setStep('done')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-emerald-700"
          >
            <ArrowRight className="h-4 w-4" /> Take Away Load ({fmtSplit1000(bTotal, story.big, story.small)})
          </button>
        )}

        {!isAdd && step === 'done' && (
          <button
            type="button"
            onClick={() => setCheckOpp((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors ${
              checkOpp
                ? 'border-emerald-600 bg-emerald-100 text-emerald-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {checkOpp ? 'Hide Opposite + Check' : 'Check with Opposite +'}
          </button>
        )}

        {step !== 'start' && (
          <button
            type="button"
            onClick={() => {
              setStep('start');
              setTrapShown(false);
              setCheckOpp(false);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Story
          </button>
        )}
      </div>

      {/* Reverse addition verification */}
      {!isAdd && step === 'done' && checkOpp && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-center text-xs font-bold text-emerald-950 sm:text-[13px]">
          Opposite + check:{' '}
          <span className="font-mono">
            {fmtSplit1000(finalTotal, story.big, story.small)} +{' '}
            {fmtSplit1000(bTotal, story.big, story.small)} ={' '}
            {fmtSplit1000(aTotal, story.big, story.small)}
          </span>{' '}
          <span className="text-emerald-700">
            ({fmtIN(finalTotal)} + {fmtIN(bTotal)} = {fmtIN(aTotal)} {story.small}) ✓
          </span>
        </div>
      )}

      {/* Gentle contextual CoachTip */}
      {trapShown && !isAdd && step === 'start' ? (
        <CoachTip tone="oops" title="Don’t subtract backwards">
          {isLiquid ? 'Pour 1 l → 1,000 ml first.' : 'Crack 1 kg → 1,000 g first.'}
        </CoachTip>
      ) : isComplete ? (
        <CoachTip tone="aha" title="Exact">
          {fmtSplit1000(finalTotal, story.big, story.small)} ({fmtIN(finalTotal)} {story.small}).
        </CoachTip>
      ) : step === 'combined' && needsPack ? (
        <CoachTip tone="oops" title="≥ 1,000">
          {fmtIN(combinedSmall)} {story.small} — tap <strong>{packLabel}</strong>.
        </CoachTip>
      ) : step === 'cracked' ? (
        <CoachTip tone="info" title="Same total">
          {fmtIN(story.aSmall + 1000)} {story.small} ready.
        </CoachTip>
      ) : null}
    </LabShell>
  );
}

const KING_CARDS = [
  { id: 'this', label: 'This Birthday', wheatKg: 800, weightKg: 80, extra: false },
  { id: 'last', label: 'Last Birthday', wheatKg: 780, weightKg: 78, extra: false },
  { id: 'bonus', label: 'Extra Example', wheatKg: 900, weightKg: 90, extra: true },
];

function KingsWheatTab() {
  const [selectedId, setSelectedId] = useState('this');
  const [checkX10, setCheckX10] = useState(false);

  const active = KING_CARDS.find((c) => c.id === selectedId) || KING_CARDS[0];

  return (
    <LabShell>
      {/* Birthday cards */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {KING_CARDS.map((card) => {
          const isSel = card.id === selectedId;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedId(card.id)}
              className={`cursor-pointer rounded-2xl border-2 p-3 text-center transition-all ${
                isSel
                  ? 'border-teal-700 bg-teal-50/70 shadow-sm ring-2 ring-teal-200'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-center gap-1 text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                <Crown className="h-3.5 w-3.5 text-amber-500" />
                {card.label}
              </div>
              <div className="mt-1 font-mono text-base font-black text-slate-900">
                {card.wheatKg} kg wheat
              </div>
              <div className="mt-0.5 font-mono text-xs font-bold text-teal-800">
                ÷ 10 = <strong>{card.weightKg} kg</strong>
              </div>
              {checkX10 && (
                <div className="mt-1.5 rounded-lg bg-emerald-100 px-2 py-0.5 font-mono text-xs font-black text-emerald-900">
                  {card.weightKg} × 10 = {card.wheatKg} ✓
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Tactile 10-sack visual */}
      <Scene className="p-2.5 sm:p-3">
        <svg
          viewBox="0 0 640 198"
          className="mx-auto block h-auto w-full max-w-[680px]"
          role="img"
          aria-label={`${active.wheatKg} kg wheat divided by 10 equals ${active.weightKg} kg king weight`}
        >
          {/* Left: King's weight card */}
          <rect x="26" y="42" width="164" height="114" rx="18" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <path d="M 86 68 L 93 80 L 108 66 L 123 80 L 130 68 L 126 90 L 90 90 Z" fill="#f59e0b" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
          <text x="108" y="113" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">
            King’s Weight
          </text>
          <text x="108" y="140" textAnchor="middle" fontSize="24" fontWeight="900" fill="#78350f" fontFamily="ui-monospace, monospace">
            {active.weightKg} kg
          </text>

          {/* Center reversible arrow */}
          <g>
            <rect x="214" y="72" width="102" height="54" rx="14" fill={checkX10 ? '#d1fae5' : '#e0f2fe'} stroke={checkX10 ? '#059669' : '#0284c7'} strokeWidth="2.5" />
            <text x="265" y="96" textAnchor="middle" fontSize="16" fontWeight="900" fill={checkX10 ? '#065f46' : '#0c4a6e'}>
              {checkX10 ? '× 10 →' : '← ÷ 10'}
            </text>
            <text x="265" y="114" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={checkX10 ? '#047857' : '#0369a1'}>
              {checkX10 ? 'check rule' : '10 equal shares'}
            </text>
          </g>

          {/* Right: 10 equal wheat sacks */}
          <rect x="336" y="20" width="280" height="158" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.5" />
          <text x="476" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">
            Donated Wheat: <tspan fill="#b45309">{active.wheatKg} kg</tspan> (10 sacks)
          </text>
          {Array.from({ length: 10 }).map((_, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            return (
              <SackIcon
                key={i}
                x={354 + col * 50}
                y={56 + row * 56}
                w={42}
                h={46}
                fill={checkX10 ? '#d1fae5' : '#fef3c7'}
                stroke={checkX10 ? '#059669' : '#b45309'}
                label={String(active.weightKg)}
              />
            );
          })}
        </svg>
      </Scene>

      {/* Gain comparison + Check toggle */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-center text-sm font-extrabold text-emerald-950">
          Gain since last birthday:{' '}
          <span className="font-mono">80 − 78 = 2 kg</span>
          <span className="ml-2 text-xs font-semibold text-emerald-800">(wheat went up by 20 kg)</span>
        </div>

        <button
          type="button"
          onClick={() => setCheckX10((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
            checkX10
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {checkX10 ? 'Checking with ×10 ✓' : 'Check with ×10'}
        </button>
      </div>

      {checkX10 && (
        <CoachTip tone="aha" title="Checked">
          80×10 = 800 kg · 78×10 = 780 kg · 90×10 = 900 kg.
        </CoachTip>
      )}
    </LabShell>
  );
}

const TABS = [
  { id: 'regroup', label: 'Crack & Pour (+ / −)' },
  { id: 'king', label: 'King’s Wheat (×10 / ÷10)' },
];

export default function S04CrackPourCounterSim() {
  const [tab, setTab] = useState('regroup');

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'regroup' && <CrackPourTab />}
      {tab === 'king' && <KingsWheatTab />}
    </div>
  );
}
