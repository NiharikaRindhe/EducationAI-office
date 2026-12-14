import REACTION_TYPES from "../constants/REACTION_TYPES";

export default function ReactionTypeBadge({ type }) {
  const meta = REACTION_TYPES[type];
  return (
    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
      {meta?.label || type}
    </span>
  );
}
