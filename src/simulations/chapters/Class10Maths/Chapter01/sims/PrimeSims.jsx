import { Caption, PrimeTile, Stage } from './mathKit';

function DotRect({ x, y, cols, count }) {
  const rows = Math.ceil(count / cols);
  return (
    <g>
      {Array.from({ length: count }, (_, index) => (
        <circle
          key={index}
          cx={x + (index % cols) * 14}
          cy={y + Math.floor(index / cols) * 14}
          r="4"
          fill="#0f766e"
        />
      ))}
      <Caption x={x + ((cols - 1) * 14) / 2} y={y + rows * 14 + 16}>{`${cols} × ${rows}`}</Caption>
    </g>
  );
}

export function Sim01Primes({ preset = 'twelve' }) {
  if (preset === 'sieve') {
    const marked = [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24];
    return (
      <Stage title="Keep 2. Cross out its later multiples.">
        {Array.from({ length: 24 }, (_, index) => {
          const n = index + 1;
          const crossed = marked.includes(n);
          const col = index % 8;
          const row = Math.floor(index / 8);
          return (
            <g key={n}>
              <circle cx={80 + col * 64} cy={80 + row * 70} r="18" fill={n === 2 ? '#99f6e4' : n === 1 ? '#fef3c7' : '#f8fafc'} stroke="#0f172a" />
              <text x={80 + col * 64} y={84 + row * 70} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{n}</text>
              {crossed && <line x1={68 + col * 64} y1={68 + row * 70} x2={92 + col * 64} y2={92 + row * 70} stroke="#e11d48" strokeWidth="2" />}
            </g>
          );
        })}
      </Stage>
    );
  }
  if (preset === 'one') {
    return (
      <Stage title="1 has only one positive divisor. It is neither prime nor composite.">
        <circle cx="320" cy="160" r="28" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
        <text x="320" y="166" textAnchor="middle" className="fill-slate-900 text-[18px] font-bold">1</text>
      </Stage>
    );
  }
  const prime = preset === 'thirteen';
  return (
    <Stage title={prime ? '13 has only the row 1 × 13' : '12 makes more than one rectangle'}>
      {prime ? <DotRect x={160} y={120} cols={13} count={13} /> : (
        <g>
          <DotRect x={40} y={90} cols={12} count={12} />
          <DotRect x={250} y={110} cols={6} count={12} />
          <DotRect x={430} y={100} cols={4} count={12} />
        </g>
      )}
      <Caption x={320} y={300}>{prime ? 'Factors: 1 and 13' : 'Factors: 1, 2, 3, 4, 6, 12'}</Caption>
    </Stage>
  );
}

function TreeNode({ x, y, label, prime = false }) {
  return (
    <g>
      <rect x={x - 22} y={y - 16} width="44" height="28" rx="6" fill={prime ? '#ccfbf1' : '#f8fafc'} stroke={prime ? '#0f766e' : '#0f172a'} />
      <text x={x} y={y + 4} textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">{label}</text>
    </g>
  );
}

export function Sim02Tree({ preset = 'sixty' }) {
  const powers = preset === 'powers';
  return (
    <Stage title={powers ? '60 = 2² × 3 × 5' : '60 = 6 × 10 = 2 × 3 × 2 × 5'}>
      <TreeNode x={320} y={70} label="60" />
      <line x1="300" y1="86" x2="220" y2="120" stroke="#64748b" />
      <line x1="340" y1="86" x2="420" y2="120" stroke="#64748b" />
      <TreeNode x={220} y={136} label="6" />
      <TreeNode x={420} y={136} label="10" />
      <line x1="200" y1="152" x2="160" y2="186" stroke="#64748b" />
      <line x1="240" y1="152" x2="280" y2="186" stroke="#64748b" />
      <line x1="400" y1="152" x2="360" y2="186" stroke="#64748b" />
      <line x1="440" y1="152" x2="480" y2="186" stroke="#64748b" />
      <TreeNode x={160} y={204} label="2" prime />
      <TreeNode x={280} y={204} label="3" prime />
      <TreeNode x={360} y={204} label="2" prime />
      <TreeNode x={480} y={204} label="5" prime />
      <Caption x={320} y={280}>{powers ? 'Same primes, written as powers' : 'Every leaf is prime. Their product is 60.'}</Caption>
    </Stage>
  );
}

export function Sim03Unique({ preset = 'both' }) {
  const showFive = preset === 'five';
  return (
    <Stage title={showFive ? 'A factor tree for 72 cannot grow a 5' : 'Both trees end as 2³ × 3²'}>
      <Caption x={160} y={60}>8 × 9</Caption>
      <Caption x={480} y={60}>6 × 12</Caption>
      {['2', '2', '2', '3', '3'].map((label, index) => (
        <PrimeTile key={`l${label}${index}`} x={70 + index * 36} y={140} label={label} />
      ))}
      {['2', '3', '2', '2', '3'].map((label, index) => (
        <PrimeTile key={`r${label}${index}`} x={400 + index * 36} y={140} label={label} />
      ))}
      <Caption x={160} y={190}>Sorted: 2, 2, 2, 3, 3</Caption>
      <Caption x={480} y={190}>Sorted: 2, 2, 2, 3, 3</Caption>
      {showFive && <PrimeTile x={320} y={250} label="5" on={false} />}
      {showFive && <line x1="304" y1="238" x2="336" y2="262" stroke="#e11d48" strokeWidth="3" />}
    </Stage>
  );
}
