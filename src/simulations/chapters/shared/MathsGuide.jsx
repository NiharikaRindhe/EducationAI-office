const COPY = {
  5: {
    job: 'Your job',
    how: 'How to play',
    howText: 'Tap a big button. Watch the picture change. Then read the note.',
  },
  6: {
    job: 'Look for this',
    how: 'Try this',
    howText: 'Change one control at a time. Watch the picture, then read the note.',
  },
  7: {
    job: 'Question',
    how: 'Try this',
    howText: 'Use the buttons and sliders. Check what stays the same and what changes.',
  },
  8: {
    job: 'Goal',
    how: 'How to explore',
    howText: 'Pick a mode, change one value, and match the picture to the rule.',
  },
  9: {
    job: 'Goal',
    how: 'How to explore',
    howText: 'Start with the worked example, then change the inputs and check the observations.',
  },
  10: {
    job: 'Goal',
    how: 'How to explore',
    howText: 'Choose an example, vary one input, and connect the picture to the equation.',
  },
};

export default function MathsGuide({
  classLevel = 5,
  title,
  question,
  topic,
  howTo,
  compact = false,
}) {
  const copy = COPY[classLevel] || COPY[8];
  const prompt = question || title;
  if (!prompt && !howTo) return null;

  return (
    <div
      className={`mx-auto w-full max-w-4xl rounded-2xl border border-teal-100 bg-teal-50/80 text-center ${
        compact ? 'px-3 py-2' : 'px-4 py-3'
      }`}
    >
      {prompt ? (
        <>
          <div className="text-[11px] font-extrabold uppercase tracking-wide text-teal-800">
            {copy.job}
          </div>
          <p
            className={`mt-0.5 font-bold leading-snug text-slate-800 ${
              classLevel <= 5 ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
            }`}
          >
            {prompt}
          </p>
        </>
      ) : null}
      {topic ? (
        <p className="mt-1 text-xs font-semibold text-teal-800/80">{topic}</p>
      ) : null}
      <p className={`mt-1 font-medium text-slate-600 ${classLevel <= 6 ? 'text-sm' : 'text-xs'}`}>
        <span className="font-bold text-slate-700">{copy.how}: </span>
        {howTo || copy.howText}
      </p>
    </div>
  );
}
