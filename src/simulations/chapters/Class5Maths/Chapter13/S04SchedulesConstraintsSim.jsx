import { useState } from 'react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch13Art';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HIT30_JUMPS = [1, 2, 3, 4, 5, 6, 10, 15, 30];
const HIT21_35_JUMPS = [1, 3, 5, 7, 15, 21];

function evalHit30(jump) {
  const hits25 = 25 % jump === 0;
  const hits30 = 30 % jump === 0;
  if (hits25) return 'oops25';
  if (!hits30) return 'miss30';
  return 'pass';
}

function evalHit21_35(jump) {
  const hits21 = 21 % jump === 0;
  const hits35 = 35 % jump === 0;
  if (hits21 && hits35) return 'both';
  if (hits21) return 'only21';
  if (hits35) return 'only35';
  return 'none';
}

function CalendarScene({ filter, showWeekdays, onSelectDay }) {
  const cellW = 62;
  const cellH = 40;
  const gapX = 4;
  const gapY = 5;
  const gridX = 84;
  const gridY = 44;

  const showSher = filter === 'sher' || filter === 'both';
  const showBag = filter === 'bagheera' || filter === 'both';

  return (
    <svg
      viewBox="0 0 760 316"
      className="block h-auto w-full select-none"
      role="img"
      aria-label="60-day calendar for Sher Khan every 3 days and Bagheera every 5 days"
    >
      {/* Legend */}
      <g fontSize="11" fontWeight="600" fill="#475569">
        <circle cx="24" cy="21" r="5" fill="#0d9488" />
        <text x="34" y="25">Sher Khan (3)</text>
        <circle cx="130" cy="21" r="5" fill="#d97706" />
        <text x="140" y="25">Bagheera (5)</text>
        <rect x="230" y="15" width="12" height="12" rx="3" fill="#059669" />
        <text x="247" y="25">Shared after Day 0: 15, 30, 45, 60</text>
        <text x="740" y="25" textAnchor="end" fill="#64748b">
          {showWeekdays ? 'Starts Mon' : 'Starts Day 0'}
        </text>
      </g>

      {/* Day 0 Start tile */}
      <g className="cursor-pointer" onClick={() => onSelectDay(0)}>
        <rect
          x="16"
          y={gridY}
          width="58"
          height={cellH}
          rx="8"
          fill="#f0fdfa"
          stroke="#0f766e"
          strokeWidth="2"
        />
        {showWeekdays && (
          <text x="22" y={gridY + 11} fontSize="8" fontWeight="600" fill="#0f766e">
            Mon
          </text>
        )}
        <text
          x="45"
          y={gridY + 23}
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fontFamily="monospace"
          fill="#0f766e"
        >
          0
        </text>
        <text x="45" y={gridY + 34} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0d9488">
          Start
        </text>
      </g>

      {/* Days 1..60 */}
      {Array.from({ length: 60 }, (_, idx) => {
        const day = idx + 1;
        const row = Math.floor(idx / 10);
        const col = idx % 10;
        const x = gridX + col * (cellW + gapX);
        const y = gridY + row * (cellH + gapY);

        const isSher = showSher && day % 3 === 0;
        const isBag = showBag && day % 5 === 0;
        const isShared = filter === 'both' && day % 15 === 0;

        let fill = '#ffffff';
        let stroke = '#e2e8f0';
        let strokeWidth = 1.1;
        let textFill = '#64748b';

        if (isShared) {
          fill = '#d1fae5';
          stroke = '#059669';
          strokeWidth = 2.2;
          textFill = '#065f46';
        } else if (isSher && isBag) {
          fill = '#d1fae5';
          stroke = '#059669';
          strokeWidth = 2;
          textFill = '#065f46';
        } else if (isSher) {
          fill = '#f0fdfa';
          stroke = '#5eead4';
          strokeWidth = 1.5;
          textFill = '#0f766e';
        } else if (isBag) {
          fill = '#fffbeb';
          stroke = '#fcd34d';
          strokeWidth = 1.5;
          textFill = '#92400e';
        }

        return (
          <g key={day} className="cursor-pointer" onClick={() => onSelectDay(day)}>
            <rect
              x={x}
              y={y}
              width={cellW}
              height={cellH}
              rx="8"
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
            />
            {showWeekdays && (
              <text
                x={x + 6}
                y={y + 11}
                fontSize="8"
                fontWeight="600"
                fill={isShared ? '#047857' : '#94a3b8'}
              >
                {WEEKDAYS[day % 7]}
              </text>
            )}
            <text
              x={x + cellW / 2}
              y={y + (showWeekdays ? 27 : 25)}
              textAnchor="middle"
              fontSize="13.5"
              fontWeight={isShared || isSher || isBag ? '700' : '500'}
              fontFamily="monospace"
              fill={textFill}
            >
              {day}
            </text>

            {isSher && !isShared && (
              <circle cx={x + cellW - 9} cy={y + 9} r="3.5" fill="#0d9488" />
            )}
            {isBag && !isShared && (
              <circle cx={x + cellW - 9} cy={y + (isSher ? 19 : 9)} r="3.5" fill="#d97706" />
            )}
            {isShared && (
              <g>
                <circle cx={x + cellW - 10} cy={y + 10} r="6.5" fill="#059669" />
                <text
                  x={x + cellW - 10}
                  y={y + 13}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  ★
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Hit30Scene({ jump, tried }) {
  const x0 = 40;
  const x1 = 720;
  const lineY = 186;
  const maxN = 30;
  const stepX = (x1 - x0) / maxN;
  const toX = (n) => x0 + n * stepX;

  const status = jump !== null ? evalHit30(jump) : null;
  const landings = [];
  if (jump !== null) {
    for (let v = jump; v <= maxN; v += jump) landings.push(v);
  }
  const rem = jump !== null ? maxN % jump : 0;
  const crossed25 =
    jump !== null && status !== 'oops25' && landings.some((v) => v > 25 && v - jump < 25);
  const crossStart = crossed25 ? landings.find((v) => v > 25 && v - jump < 25) - jump : null;
  const crossEnd = crossed25 ? crossStart + jump : null;

  const arcH = jump === null ? 0 : jump === 1 ? 18 : Math.min(108, 26 + jump * 3.4);

  return (
    <svg
      viewBox="0 0 760 316"
      className="block h-auto w-full select-none"
      role="img"
      aria-label="0 to 30 trail: hit Baloo at 30 and avoid Sher Khan at 25"
    >
      {/* Legend / top status */}
      <g fontSize="11.5" fontWeight="600" fill="#475569">
        <rect x="28" y="16" width="12" height="12" rx="3" fill="#059669" />
        <text x="45" y="26">Goal: Baloo (30)</text>
        <rect x="162" y="16" width="12" height="12" rx="3" fill="#e11d48" />
        <text x="179" y="26">Avoid: Sher Khan (25)</text>
        {jump !== null && (
          <text
            x="732"
            y="26"
            textAnchor="end"
            fontFamily="monospace"
            fontWeight="700"
            fill={status === 'pass' ? '#059669' : '#b45309'}
          >
            Jump +{jump}:{' '}
            {status === 'pass'
              ? `PASS (${30 / jump} jumps)`
              : status === 'oops25'
              ? 'FAIL (lands on 25)'
              : `MISS 30 (R${rem})`}
          </text>
        )}
      </g>

      {/* Jump arcs */}
      {jump !== null &&
        landings.map((end) => {
          const start = end - jump;
          const sx = toX(start);
          const ex = toX(end);
          const isCross25 = status !== 'oops25' && start < 25 && end > 25;
          const isHit25 = end === 25;
          const stroke = isHit25 ? '#e11d48' : isCross25 ? '#059669' : '#0d9488';
          return (
            <path
              key={end}
              d={`M ${sx} ${lineY} Q ${(sx + ex) / 2} ${lineY - arcH * 1.45} ${ex} ${lineY}`}
              fill="none"
              stroke={stroke}
              strokeWidth={jump === 1 ? 1.5 : isCross25 || isHit25 ? 2.8 : 2}
              opacity={jump === 1 ? 0.65 : 0.9}
            />
          );
        })}

      {/* Overshoot hint when jump misses 30 */}
      {jump !== null && status === 'miss30' && (
        <g>
          <path
            d={`M ${toX(maxN - rem)} ${lineY} Q ${toX(maxN) + 8} ${lineY - 46} ${Math.min(
              746,
              toX(maxN) + 26
            )} ${lineY}`}
            fill="none"
            stroke="#d97706"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <rect
            x={toX(maxN) - 18}
            y={lineY - 58}
            width="36"
            height="18"
            rx="9"
            fill="#d97706"
          />
          <text
            x={toX(maxN)}
            y={lineY - 45.5}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#ffffff"
          >
            R{rem}
          </text>
        </g>
      )}

      {/* Crossing over 25 badge */}
      {crossed25 && (
        <g>
          <rect
            x={toX(25) - 52}
            y={lineY - arcH * 0.72 - 26}
            width="104"
            height="19"
            rx="9.5"
            fill="#d1fae5"
            stroke="#059669"
          />
          <text
            x={toX(25)}
            y={lineY - arcH * 0.72 - 13}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="#065f46"
          >
            over 25 ({crossStart}→{crossEnd}) ✓
          </text>
        </g>
      )}

      {/* Alert ring when landing on 25 */}
      {status === 'oops25' && (
        <circle
          cx={toX(25)}
          cy={lineY}
          r="16"
          fill="#ffe4e6"
          stroke="#e11d48"
          strokeWidth="2.5"
          opacity="0.85"
        />
      )}

      {/* Main trail line */}
      <line x1={x0} y1={lineY} x2={x1} y2={lineY} stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

      {/* Target / Hazard flags */}
      <g>
        {/* Sher Khan at 25 */}
        <line x1={toX(25)} y1={lineY} x2={toX(25)} y2={lineY + 34} stroke="#e11d48" strokeWidth="2" />
        <rect x={toX(25) - 33} y={lineY + 32} width="66" height="20" rx="10" fill="#ffe4e6" stroke="#e11d48" />
        <text x={toX(25)} y={lineY + 45.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#9f1239">
          Sher Khan
        </text>

        {/* Baloo at 30 */}
        <line x1={toX(30)} y1={lineY} x2={toX(30)} y2={lineY + 34} stroke="#059669" strokeWidth="2" />
        <rect x={toX(30) - 24} y={lineY + 32} width="48" height="20" rx="10" fill="#d1fae5" stroke="#059669" />
        <text x={toX(30)} y={lineY + 45.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065f46">
          Baloo
        </text>
      </g>

      {/* Ticks 0..30 */}
      {Array.from({ length: maxN + 1 }, (_, n) => {
        const cx = toX(n);
        const isLanding = jump !== null && n > 0 && landings.includes(n);
        const isKey = n === 0 || n === 25 || n === 30 || n % 5 === 0;
        const dotColor =
          n === 25 && status === 'oops25'
            ? '#e11d48'
            : n === 30 && status === 'pass'
            ? '#059669'
            : isLanding
            ? '#0d9488'
            : n === 0
            ? '#0f766e'
            : n === 25
            ? '#e11d48'
            : n === 30
            ? '#059669'
            : '#94a3b8';

        return (
          <g key={n}>
            <circle
              cx={cx}
              cy={lineY}
              r={isLanding || n === 0 || n === 25 || n === 30 ? 5.5 : 2.5}
              fill={dotColor}
              stroke="#ffffff"
              strokeWidth={isLanding || n === 25 || n === 30 ? 1.5 : 0}
            />
            <text
              x={cx}
              y={lineY + (isKey ? 21 : 19)}
              textAnchor="middle"
              fontSize={isKey ? '10.5' : '8.5'}
              fontWeight={isLanding || isKey ? '700' : '500'}
              fontFamily="monospace"
              fill={n === 25 ? '#be123c' : n === 30 ? '#047857' : isLanding ? '#0f766e' : '#64748b'}
            >
              {n}
            </text>
          </g>
        );
      })}

      {/* Tested summary strip */}
      <g>
        <rect x="24" y="256" width="712" height="44" rx="12" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="42" y="282" fontSize="11" fontWeight="700" fill="#64748b">
          Tried:
        </text>
        {HIT30_JUMPS.map((j, i) => {
          const isTried = tried.includes(j);
          const res = evalHit30(j);
          const x = 92 + i * 70;
          const active = jump === j;
          return (
            <g key={j}>
              <rect
                x={x}
                y="265"
                width="62"
                height="26"
                rx="8"
                fill={
                  !isTried
                    ? '#ffffff'
                    : res === 'pass'
                    ? '#d1fae5'
                    : '#fef3c7'
                }
                stroke={
                  active
                    ? '#0f766e'
                    : !isTried
                    ? '#e2e8f0'
                    : res === 'pass'
                    ? '#059669'
                    : '#d97706'
                }
                strokeWidth={active ? 2.2 : 1.25}
              />
              <text
                x={x + 31}
                y="282"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
                fill={
                  !isTried
                    ? '#94a3b8'
                    : res === 'pass'
                    ? '#065f46'
                    : '#92400e'
                }
              >
                {j} {isTried ? (res === 'pass' ? '✓' : res === 'oops25' ? '25!' : '✗') : ''}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function Hit21_35Scene({ jump, tried }) {
  const x0 = 40;
  const x1 = 720;
  const lineY = 186;
  const maxN = 35;
  const stepX = (x1 - x0) / maxN;
  const toX = (n) => x0 + n * stepX;

  const status = jump !== null ? evalHit21_35(jump) : null;
  const landings = [];
  if (jump !== null) {
    for (let v = jump; v <= maxN; v += jump) landings.push(v);
  }
  const rem21 = jump !== null ? 21 % jump : 0;
  const rem35 = jump !== null ? 35 % jump : 0;

  const arcH = jump === null ? 0 : jump === 1 ? 16 : Math.min(108, 24 + jump * 3.8);

  return (
    <svg
      viewBox="0 0 760 316"
      className="block h-auto w-full select-none"
      role="img"
      aria-label="0 to 35 trail: hit both Kaa at 21 and Akela at 35"
    >
      {/* Legend / top status */}
      <g fontSize="11.5" fontWeight="600" fill="#475569">
        <rect x="28" y="16" width="12" height="12" rx="3" fill="#0d9488" />
        <text x="45" y="26">Kaa (21)</text>
        <rect x="112" y="16" width="12" height="12" rx="3" fill="#059669" />
        <text x="129" y="26">Akela (35)</text>
        {jump !== null && (
          <text
            x="732"
            y="26"
            textAnchor="end"
            fontFamily="monospace"
            fontWeight="700"
            fill={status === 'both' ? '#059669' : '#b45309'}
          >
            Jump +{jump}: Kaa{' '}
            {rem21 === 0 ? `${21 / jump}j ✓` : `R${rem21} ✗`} · Akela{' '}
            {rem35 === 0 ? `${35 / jump}j ✓` : `R${rem35} ✗`}
          </text>
        )}
      </g>

      {/* Jump arcs */}
      {jump !== null &&
        landings.map((end) => {
          const start = end - jump;
          const sx = toX(start);
          const ex = toX(end);
          const isTarget = end === 21 || end === 35;
          return (
            <path
              key={end}
              d={`M ${sx} ${lineY} Q ${(sx + ex) / 2} ${lineY - arcH * 1.45} ${ex} ${lineY}`}
              fill="none"
              stroke={isTarget ? '#059669' : '#0d9488'}
              strokeWidth={jump === 1 ? 1.4 : isTarget ? 2.8 : 1.9}
              opacity={jump === 1 ? 0.6 : 0.9}
            />
          );
        })}

      {/* Remainder pills on missed targets */}
      {jump !== null && rem21 > 0 && (
        <g>
          <rect x={toX(21) - 18} y={lineY - 36} width="36" height="17" rx="8.5" fill="#d97706" />
          <text x={toX(21)} y={lineY - 24} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            R{rem21}
          </text>
        </g>
      )}
      {jump !== null && rem35 > 0 && (
        <g>
          <rect x={toX(35) - 18} y={lineY - 36} width="36" height="17" rx="8.5" fill="#d97706" />
          <text x={toX(35)} y={lineY - 24} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            R{rem35}
          </text>
        </g>
      )}

      {/* Hit jump count badges */}
      {jump !== null && rem21 === 0 && (
        <g>
          <rect x={toX(21) - 22} y={lineY - 38} width="44" height="18" rx="9" fill="#059669" />
          <text x={toX(21)} y={lineY - 25.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            {21 / jump}j ✓
          </text>
        </g>
      )}
      {jump !== null && rem35 === 0 && (
        <g>
          <rect x={toX(35) - 22} y={lineY - 38} width="44" height="18" rx="9" fill="#059669" />
          <text x={toX(35)} y={lineY - 25.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            {35 / jump}j ✓
          </text>
        </g>
      )}

      {/* Main trail line */}
      <line x1={x0} y1={lineY} x2={x1} y2={lineY} stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

      {/* Kaa (21) and Akela (35) flags */}
      <g>
        <line x1={toX(21)} y1={lineY} x2={toX(21)} y2={lineY + 34} stroke="#0d9488" strokeWidth="2" />
        <rect x={toX(21) - 24} y={lineY + 32} width="48" height="20" rx="10" fill="#ccfbf1" stroke="#0d9488" />
        <text x={toX(21)} y={lineY + 45.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#115e59">
          Kaa 21
        </text>

        <line x1={toX(35)} y1={lineY} x2={toX(35)} y2={lineY + 34} stroke="#059669" strokeWidth="2" />
        <rect x={toX(35) - 28} y={lineY + 32} width="56" height="20" rx="10" fill="#d1fae5" stroke="#059669" />
        <text x={toX(35)} y={lineY + 45.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065f46">
          Akela 35
        </text>
      </g>

      {/* Ticks 0..35 */}
      {Array.from({ length: maxN + 1 }, (_, n) => {
        const cx = toX(n);
        const isLanding = jump !== null && n > 0 && landings.includes(n);
        const isTarget = n === 21 || n === 35;
        const showLabel = n === 0 || isTarget || n % 5 === 0 || (isLanding && jump >= 3);
        const dotColor =
          isTarget && isLanding
            ? '#059669'
            : isLanding
            ? '#0d9488'
            : n === 0
            ? '#0f766e'
            : isTarget
            ? '#059669'
            : '#94a3b8';

        return (
          <g key={n}>
            <circle
              cx={cx}
              cy={lineY}
              r={isLanding || n === 0 || isTarget ? 5.2 : 2.3}
              fill={dotColor}
              stroke="#ffffff"
              strokeWidth={isLanding || isTarget ? 1.5 : 0}
            />
            {showLabel && (
              <text
                x={cx}
                y={lineY + (isTarget || n % 5 === 0 ? 21 : 19)}
                textAnchor="middle"
                fontSize={isTarget || n % 5 === 0 || n === 0 ? '10.5' : '9'}
                fontWeight={isLanding || isTarget || n % 5 === 0 ? '700' : '500'}
                fontFamily="monospace"
                fill={isTarget ? '#047857' : isLanding ? '#0f766e' : '#64748b'}
              >
                {n}
              </text>
            )}
          </g>
        );
      })}

      {/* Tested summary strip */}
      <g>
        <rect x="24" y="256" width="712" height="44" rx="12" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="42" y="282" fontSize="11" fontWeight="700" fill="#64748b">
          Tried:
        </text>
        {HIT21_35_JUMPS.map((j, i) => {
          const isTried = tried.includes(j);
          const res = evalHit21_35(j);
          const x = 104 + i * 102;
          const active = jump === j;
          return (
            <g key={j}>
              <rect
                x={x}
                y="265"
                width="90"
                height="26"
                rx="8"
                fill={!isTried ? '#ffffff' : res === 'both' ? '#d1fae5' : '#fef3c7'}
                stroke={
                  active
                    ? '#0f766e'
                    : !isTried
                    ? '#e2e8f0'
                    : res === 'both'
                    ? '#059669'
                    : '#d97706'
                }
                strokeWidth={active ? 2.2 : 1.25}
              />
              <text
                x={x + 45}
                y="282"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
                fill={!isTried ? '#94a3b8' : res === 'both' ? '#065f46' : '#92400e'}
              >
                {j}{' '}
                {isTried
                  ? res === 'both'
                    ? 'Both ✓'
                    : res === 'only21'
                    ? '21 only'
                    : res === 'only35'
                    ? '35 only'
                    : 'Neither'
                  : ''}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export default function S04SchedulesConstraintsSim() {
  const [mode, setMode] = useState('calendar'); // 'calendar' | 'hit30' | 'hit21_35'

  // Calendar state
  const [calFilter, setCalFilter] = useState('both'); // 'sher' | 'bagheera' | 'both'
  const [showWeekdays, setShowWeekdays] = useState(false);
  const [calTip, setCalTip] = useState(null);

  // Hit 30, Avoid 25 state
  const [jump30, setJump30] = useState(null);
  const [tried30, setTried30] = useState([]);

  // Hit 21 & 35 state
  const [jump21, setJump21] = useState(null);
  const [tried21, setTried21] = useState([]);

  function selectCalFilter(next) {
    setCalFilter(next);
    if (next === 'both') {
      setCalTip({
        tone: 'aha',
        title: 'Shared',
        text: 'After Day 0, Sher Khan (3) and Bagheera (5) meet on Days 15, 30, 45, 60.',
      });
    } else if (next === 'sher') {
      setCalTip({
        tone: 'info',
        title: 'Sher Khan',
        text: 'Visits every 3 days — 20 visits after Day 0 (3, 6, 9, … 60).',
      });
    } else {
      setCalTip({
        tone: 'info',
        title: 'Bagheera',
        text: 'Visits every 5 days — 12 visits after Day 0 (5, 10, 15, … 60).',
      });
    }
  }

  function handleSelectDay(day) {
    if (day === 0) {
      setCalTip({
        tone: 'info',
        title: 'Start',
        text: 'Day 0 is the starting day before the first meeting cycle.',
      });
    } else if (day % 15 === 0) {
      setCalTip({
        tone: 'aha',
        title: `Day ${day}`,
        text: `${day} is a common multiple of 3 and 5 — both animals meet!`,
      });
    } else if (day % 3 === 0) {
      setCalTip({
        tone: 'info',
        title: `Day ${day}`,
        text: `${day} ÷ 3 = ${day / 3} (Sher Khan only).`,
      });
    } else if (day % 5 === 0) {
      setCalTip({
        tone: 'info',
        title: `Day ${day}`,
        text: `${day} ÷ 5 = ${day / 5} (Bagheera only).`,
      });
    } else {
      setCalTip({
        tone: 'oops',
        title: `Day ${day}`,
        text: `Neither visits on Day ${day} (not divisible by 3 or 5).`,
      });
    }
  }

  function pickJump30(j) {
    setJump30(j);
    setTried30((prev) => (prev.includes(j) ? prev : [...prev, j]));
  }

  function pickJump21(j) {
    setJump21(j);
    setTried21((prev) => (prev.includes(j) ? prev : [...prev, j]));
  }

  // Compute triggered 1-line CoachTip (null when idle)
  let tip = null;
  if (mode === 'calendar') {
    tip = calTip;
  } else if (mode === 'hit30' && jump30 !== null) {
    const res = evalHit30(jump30);
    if (res === 'pass') {
      const lastBefore = Math.floor(25 / jump30) * jump30;
      tip = {
        tone: 'aha',
        title: 'Pass',
        text: `Jump ${jump30} crosses over 25 (${lastBefore}→${lastBefore + jump30}) and lands on Baloo (30).`,
      };
    } else if (res === 'oops25') {
      tip = {
        tone: 'oops',
        title: 'Caught',
        text: `Jump ${jump30} lands directly on Sher Khan (25) — crossing over is safe, landing is not.`,
      };
    } else {
      tip = {
        tone: 'oops',
        title: 'Missed',
        text: `Jump ${jump30} misses Baloo (30): 30 ÷ ${jump30} = ${Math.floor(30 / jump30)} R${
          30 % jump30
        }.`,
      };
    }
  } else if (mode === 'hit21_35' && jump21 !== null) {
    const res = evalHit21_35(jump21);
    if (res === 'both') {
      tip = {
        tone: 'aha',
        title: 'Both Hit',
        text: `Jump ${jump21} hits both: ${21 / jump21} jumps to 21 and ${35 / jump21} jumps to 35.`,
      };
    } else if (res === 'only21') {
      tip = {
        tone: 'oops',
        title: '21 Only',
        text: `Hits Kaa (21) in ${21 / jump21} jumps, misses Akela (35 ÷ ${jump21} = ${Math.floor(
          35 / jump21
        )} R${35 % jump21}).`,
      };
    } else if (res === 'only35') {
      tip = {
        tone: 'oops',
        title: '35 Only',
        text: `Misses Kaa (21 ÷ ${jump21} = ${Math.floor(21 / jump21)} R${
          21 % jump21
        }), hits Akela (35) in ${35 / jump21} jumps.`,
      };
    } else {
      tip = {
        tone: 'oops',
        title: 'Missed Both',
        text: `21 ÷ ${jump21} has R${21 % jump21} and 35 ÷ ${jump21} has R${35 % jump21}.`,
      };
    }
  }

  return (
    <LabShell>
      {/* 1 Pill mode bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'calendar'} onClick={() => setMode('calendar')}>
          Calendar (3 &amp; 5)
        </Pill>
        <Pill active={mode === 'hit30'} onClick={() => setMode('hit30')}>
          Hit 30, Avoid 25
        </Pill>
        <Pill active={mode === 'hit21_35'} onClick={() => setMode('hit21_35')}>
          Hit 21 &amp; 35
        </Pill>
      </div>

      {/* 1 Fixed-viewBox SVG Scene */}
      <Scene className="p-2 sm:p-3">
        {mode === 'calendar' ? (
          <CalendarScene
            filter={calFilter}
            showWeekdays={showWeekdays}
            onSelectDay={handleSelectDay}
          />
        ) : mode === 'hit30' ? (
          <Hit30Scene jump={jump30} tried={tried30} />
        ) : (
          <Hit21_35Scene jump={jump21} tried={tried21} />
        )}
      </Scene>

      {/* Fixed single-row compact controls */}
      <div className="flex min-h-[2.25rem] flex-wrap items-center justify-center gap-1.5">
        {mode === 'calendar' ? (
          <>
            <Pill active={calFilter === 'sher'} onClick={() => selectCalFilter('sher')}>
              Sher Khan (every 3)
            </Pill>
            <Pill active={calFilter === 'bagheera'} onClick={() => selectCalFilter('bagheera')}>
              Bagheera (every 5)
            </Pill>
            <Pill active={calFilter === 'both'} onClick={() => selectCalFilter('both')}>
              Both
            </Pill>
            <Pill
              active={showWeekdays}
              onClick={() => setShowWeekdays((v) => !v)}
              className="ml-1"
            >
              {showWeekdays ? 'Mon' : 'Day 0'}
            </Pill>
          </>
        ) : mode === 'hit30' ? (
          <>
            <span className="px-1 text-xs font-semibold text-slate-500">Jump:</span>
            {HIT30_JUMPS.map((j) => (
              <Pill key={j} active={jump30 === j} onClick={() => pickJump30(j)}>
                {j}
              </Pill>
            ))}
            <Pill
              onClick={() => {
                setJump30(null);
                setTried30([]);
              }}
              disabled={jump30 === null && tried30.length === 0}
            >
              Reset
            </Pill>
          </>
        ) : (
          <>
            <span className="px-1 text-xs font-semibold text-slate-500">Jump:</span>
            {HIT21_35_JUMPS.map((j) => (
              <Pill key={j} active={jump21 === j} onClick={() => pickJump21(j)}>
                {j}
              </Pill>
            ))}
            <Pill
              onClick={() => {
                setJump21(null);
                setTried21([]);
              }}
              disabled={jump21 === null && tried21.length === 0}
            >
              Reset
            </Pill>
          </>
        )}
      </div>

      {/* Reserved slot for triggered 1-line CoachTip */}
      <div className="min-h-[2.25rem]">
        {tip ? (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        ) : null}
      </div>
    </LabShell>
  );
}
