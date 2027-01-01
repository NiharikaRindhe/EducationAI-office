import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH05_S05_BAG_PAIRS, gcd, primeFactorsList } from './ch05Configs';

const TREE_TARGETS = [36, 56, 72];

function nontrivialFactorPairs(n) {
  const pairs = [];
  for (let d = 2; d * d <= n; d += 1) {
    if (n % d === 0) pairs.push([d, n / d]);
  }
  return pairs;
}

function makeInitialTrees(target) {
  const pairs = nontrivialFactorPairs(target);
  const splitA = pairs[0] || [2, Math.floor(target / 2)];
  const splitB = pairs[pairs.length - 1] || splitA;
  return {
    treeA: {
      id: 'A-root',
      value: target,
      left: { id: 'A-L', value: splitA[0], left: null, right: null },
      right: { id: 'A-R', value: splitA[1], left: null, right: null },
    },
    treeB: {
      id: 'B-root',
      value: target,
      left: { id: 'B-L', value: splitB[0], left: null, right: null },
      right: { id: 'B-R', value: splitB[1], left: null, right: null },
    },
  };
}

function splitNodeById(node, targetId, pair) {
  if (!node) return node;
  if (node.id === targetId && !node.left && !node.right) {
    return {
      ...node,
      left: { id: `${node.id}-L`, value: pair[0], left: null, right: null },
      right: { id: `${node.id}-R`, value: pair[1], left: null, right: null },
    };
  }
  return {
    ...node,
    left: splitNodeById(node.left, targetId, pair),
    right: splitNodeById(node.right, targetId, pair),
  };
}

function collectLeaves(node) {
  if (!node) return [];
  if (!node.left && !node.right) return [node.value];
  return [...collectLeaves(node.left), ...collectLeaves(node.right)];
}

const SUPERSCRIPTS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];

function toSuperscript(num) {
  return String(num)
    .split('')
    .map((ch) => SUPERSCRIPTS[Number(ch)] || ch)
    .join('');
}

function formatPrimePower(factors) {
  if (!factors.length) return '';
  const counts = new Map();
  factors.forEach((f) => counts.set(f, (counts.get(f) || 0) + 1));
  return [...counts.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([p, exp]) => (exp > 1 ? `${p}${toSuperscript(exp)}` : `${p}`))
    .join(' × ');
}

function TreeNodeView({ node, selectedId, onSelect }) {
  const isLeaf = !node.left && !node.right;
  const pairs = isLeaf ? nontrivialFactorPairs(node.value) : [];
  const isPrimeLeaf = isLeaf && pairs.length === 0;
  const isSelected = selectedId === node.id;

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        disabled={!isLeaf || isPrimeLeaf}
        onClick={() => onSelect(node)}
        className={`min-w-[2rem] rounded-xl px-2 py-1 font-mono text-xs font-bold transition ${
          isPrimeLeaf
            ? 'bg-emerald-500 text-white cursor-default'
            : isLeaf
              ? isSelected
                ? 'bg-amber-100 text-amber-900 ring-2 ring-amber-400'
                : 'bg-amber-50 text-amber-900 hover:bg-amber-100 cursor-pointer'
              : 'bg-slate-100 text-slate-600 cursor-default'
        }`}
      >
        {node.value}
      </button>

      {!isLeaf && (
        <div className="mt-2 flex items-start gap-2 border-t border-slate-300 pt-2">
          <TreeNodeView node={node.left} selectedId={selectedId} onSelect={onSelect} />
          <TreeNodeView node={node.right} selectedId={selectedId} onSelect={onSelect} />
        </div>
      )}
    </div>
  );
}

export default function S05FactorTreePrimeBagsSim() {
  const [mode, setMode] = useState('trees');
  const [target, setTarget] = useState(36);
  const [trees, setTrees] = useState(() => makeInitialTrees(36));
  const [selectedNode, setSelectedNode] = useState(null);
  const [pairId, setPairId] = useState('42-12');

  const leavesA = useMemo(() => collectLeaves(trees.treeA), [trees.treeA]);
  const leavesB = useMemo(() => collectLeaves(trees.treeB), [trees.treeB]);
  const sortedA = useMemo(() => [...leavesA].sort((x, y) => x - y), [leavesA]);
  const sortedB = useMemo(() => [...leavesB].sort((x, y) => x - y), [leavesB]);

  const expandedA = sortedA.join(' × ');
  const expandedB = sortedB.join(' × ');
  const powerA = formatPrimePower(sortedA);
  const powerB = formatPrimePower(sortedB);

  const doneA = leavesA.every((v) => nontrivialFactorPairs(v).length === 0);
  const doneB = leavesB.every((v) => nontrivialFactorPairs(v).length === 0);

  const handleSelectTarget = (next) => {
    setTarget(next);
    setTrees(makeInitialTrees(next));
    setSelectedNode(null);
  };

  const applySplitPair = (pair) => {
    if (!selectedNode) return;
    setTrees((prev) => ({
      ...prev,
      [selectedNode.branch]: splitNodeById(prev[selectedNode.branch], selectedNode.node.id, pair),
    }));
    setSelectedNode(null);
  };

  const activePair = useMemo(
    () => CH05_S05_BAG_PAIRS.find((p) => p.id === pairId) || CH05_S05_BAG_PAIRS[0],
    [pairId]
  );

  const bagComparison = useMemo(() => {
    const pA = primeFactorsList(activePair.a);
    const pB = primeFactorsList(activePair.b);
    const usedB = new Set();
    const matchedIndicesA = new Set();

    pA.forEach((prime, idxA) => {
      const idxB = pB.findIndex((pb, j) => pb === prime && !usedB.has(j));
      if (idxB !== -1) {
        usedB.add(idxB);
        matchedIndicesA.add(idxA);
      }
    });

    const isCoprime = matchedIndicesA.size === 0;
    const isDivisible = usedB.size === pB.length;
    const missingFromA = pB.filter((_, j) => !usedB.has(j));
    const pairGcd = gcd(activePair.a, activePair.b);

    return { pA, pB, matchedIndicesA, usedB, isCoprime, isDivisible, missingFromA, pairGcd };
  }, [activePair]);

  const splitChoices = selectedNode ? nontrivialFactorPairs(selectedNode.node.value) : [];

  return (
    <LabShell
      question="Why do any two factor trees give the exact same prime bag—and how does multiplicity decide co-primality and divisibility?"
      note={
        mode === 'trees'
          ? doneA && doneB
            ? `Unique prime factorisation: both trees reach ${expandedA}${powerA !== expandedA ? ` = ${powerA}` : ''} = ${target}.`
            : 'Click any amber composite node to split it (non-trivial factors only).'
          : bagComparison.isDivisible
            ? `${activePair.b} divides ${activePair.a} because all primes of ${activePair.b} match inside ${activePair.a}.`
            : bagComparison.isCoprime
              ? `${activePair.a} & ${activePair.b} are Co-prime (0 shared primes, gcd = 1).`
              : `Not divisible: ${activePair.a} lacks [${bagComparison.missingFromA.join(', ')}] from ${activePair.b} (gcd = ${bagComparison.pairGcd}).`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'trees'} onClick={() => setMode('trees')}>
            Factor Trees
          </Pill>
          <Pill active={mode === 'bags'} onClick={() => setMode('bags')}>
            Prime-Bag Matcher
          </Pill>
        </div>

        {mode === 'trees' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {TREE_TARGETS.map((val) => (
              <Pill key={val} active={target === val} onClick={() => handleSelectTarget(val)}>
                {val}
              </Pill>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {CH05_S05_BAG_PAIRS.map((pair) => (
              <Pill key={pair.id} active={pairId === pair.id} onClick={() => setPairId(pair.id)}>
                {pair.label}
              </Pill>
            ))}
          </div>
        )}
      </div>

      {mode === 'trees' ? (
        <Scene>
          <div className="mb-3 flex min-h-8 flex-wrap items-center justify-center gap-2 text-xs">
            {selectedNode ? (
              <>
                <span className="font-semibold text-slate-700">Split {selectedNode.node.value} into:</span>
                {splitChoices.map(([l, r]) => (
                  <Pill key={`${l}-${r}`} active={false} onClick={() => applySplitPair([l, r])}>
                    {l} × {r}
                  </Pill>
                ))}
              </>
            ) : (
              <span className="text-slate-400">Select an amber node to choose its factor split.</span>
            )}
          </div>

          <div className="grid gap-6 border-t border-slate-100 pt-3 md:grid-cols-2 md:divide-x md:divide-slate-200 md:gap-0">
            <div className="flex flex-col items-center py-1 md:pr-4">
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Tree A</div>
              <div className="w-full overflow-x-auto pb-1">
                <div className="mx-auto flex min-w-max flex-col items-center">
                  <TreeNodeView
                    node={trees.treeA}
                    selectedId={selectedNode?.branch === 'treeA' ? selectedNode.node.id : null}
                    onSelect={(node) => setSelectedNode({ branch: 'treeA', node })}
                  />
                </div>
              </div>
              <div className="mt-3 px-2 py-1 font-mono text-xs font-semibold text-slate-700">
                {expandedA}
                {doneA && powerA !== expandedA && (
                  <span className="ml-1.5 text-emerald-700">= {powerA}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center border-t border-slate-100 pt-4 md:border-t-0 md:pt-1 md:pl-4">
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Tree B</div>
              <div className="w-full overflow-x-auto pb-1">
                <div className="mx-auto flex min-w-max flex-col items-center">
                  <TreeNodeView
                    node={trees.treeB}
                    selectedId={selectedNode?.branch === 'treeB' ? selectedNode.node.id : null}
                    onSelect={(node) => setSelectedNode({ branch: 'treeB', node })}
                  />
                </div>
              </div>
              <div className="mt-3 px-2 py-1 font-mono text-xs font-semibold text-slate-700">
                {expandedB}
                {doneB && powerB !== expandedB && (
                  <span className="ml-1.5 text-emerald-700">= {powerB}</span>
                )}
              </div>
            </div>
          </div>
        </Scene>
      ) : (
        <Scene>
          <div className="grid gap-4 md:grid-cols-2 md:gap-8">
            <div className="py-1.5">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>A = {activePair.a}</span>
                <span className="font-mono text-slate-500">{formatPrimePower(bagComparison.pA)}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {bagComparison.pA.map((prime, idx) => (
                  <span
                    key={`${prime}-${idx}`}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl font-mono text-sm font-bold ${
                      bagComparison.matchedIndicesA.has(idx)
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {prime}
                  </span>
                ))}
              </div>
            </div>

            <div className="py-1.5">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>B = {activePair.b}</span>
                <span className="font-mono text-slate-500">{formatPrimePower(bagComparison.pB)}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {bagComparison.pB.map((prime, idx) => (
                  <span
                    key={`${prime}-${idx}`}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl font-mono text-sm font-bold ${
                      bagComparison.usedB.has(idx)
                        ? 'bg-emerald-500 text-white'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {prime}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center text-xs">
            <div className="py-1">
              <div className="text-[11px] text-slate-500">Shared GCD</div>
              <div className="font-mono text-base font-bold text-slate-900">{bagComparison.pairGcd}</div>
            </div>
            <div className="py-1">
              <div className="text-[11px] text-slate-500">Co-prime?</div>
              <div className={`text-base font-bold ${bagComparison.isCoprime ? 'text-teal-700' : 'text-amber-700'}`}>
                {bagComparison.isCoprime ? 'Yes' : 'No'}
              </div>
            </div>
            <div className="py-1">
              <div className="text-[11px] text-slate-500">
                Divisible? ({activePair.a} ÷ {activePair.b})
              </div>
              <div className={`text-base font-bold ${bagComparison.isDivisible ? 'text-emerald-700' : 'text-rose-600'}`}>
                {bagComparison.isDivisible ? 'Yes' : 'No'}
              </div>
            </div>
          </div>
        </Scene>
      )}
    </LabShell>
  );
}
