import { ImageOff } from "lucide-react";

/**
 * Shown when a diagram's picture has not been uploaded to this server.
 *
 * This used to be a developer's screen, shown to children: the storage path of
 * the missing file, a box to upload a picture that nobody else would see, and a
 * "Mockup" button that did nothing. The notes for every part are here even
 * without the picture, so they can still be studied.
 */
export default function MissingAssetFallback({ topicTitle, components, selectedId, onSelect, isQuiz }) {
  return (
    <div className="w-full h-full overflow-y-auto p-4 xl:p-6 bg-white">
      <div className="max-w-xl mx-auto flex flex-col gap-5">
        <div className="flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <ImageOff className="w-7 h-7 shrink-0 text-amber-600" />
          <div>
            <h3 className="text-base font-bold text-slate-900">The picture for this topic is not here yet</h3>
            <p className="mt-1 text-sm text-slate-600">
              {isQuiz
                ? "The labelling quiz needs the picture. Switch to Study Mode to learn the parts."
                : `You can still learn the parts of ${topicTitle}. Choose one to read about it.`}
            </p>
          </div>
        </div>
        {!isQuiz && (
          <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
            {components.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelect(c)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  c.id === selectedId ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-slate-200 text-slate-800 hover:border-emerald-300"
                }`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">{i + 1}</span>
                <span className="min-w-0 break-words">{c.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
