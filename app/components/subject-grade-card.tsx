"use client";

export type SubjectEntry = {
  id: string;
  name: string;
  instructor: string;
  dateMeta: string;
  prelim: string;
  midterm: string;
  prefinals: string;
  finals: string;
};

type SubjectGradeCardProps = {
  subject: SubjectEntry;
  onChange: (id: string, field: keyof Omit<SubjectEntry, "id">, value: string) => void;
  onRemove: (id: string) => void;
  finalGradeDisplay: string;
};

export function SubjectGradeCard({
  subject,
  onChange,
  onRemove,
  finalGradeDisplay,
}: SubjectGradeCardProps) {
  return (
    <article className="relative w-full rounded-2xl border border-zinc-200 bg-white shadow-[0_8px_30px_rgba(11,87,147,0.08)]">
      <button
        type="button"
        onClick={() => onRemove(subject.id)}
        className="absolute right-4 top-4 rounded-lg px-2 py-1 text-xs font-medium text-zinc-400 transition hover:bg-red-50 hover:text-red-600"
        aria-label="Remove subject"
      >
        Remove
      </button>

      <div className="pr-20 pl-6 pt-6">
        <label className="sr-only">Subject name</label>
        <input
          type="text"
          value={subject.name}
          onChange={(e) => onChange(subject.id, "name", e.target.value)}
          placeholder="Subject Name Here"
          className="w-full border-0 border-b-2 border-transparent bg-transparent text-xl font-bold leading-snug text-[#0B5793] outline-none transition placeholder:text-[#0B5793]/35 focus:border-[#0B5793]/30 md:text-2xl"
        />

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-500 md:text-xs">
          <label className="sr-only">Instructor</label>
          <input
            type="text"
            value={subject.instructor}
            onChange={(e) => onChange(subject.id, "instructor", e.target.value)}
            placeholder="Instructor name"
            className="min-w-0 flex-1 border-0 bg-transparent uppercase tracking-[0.12em] text-zinc-500 outline-none placeholder:text-zinc-400 focus:ring-0 md:max-w-[55%]"
          />
          <span className="shrink-0 text-zinc-400" aria-hidden>
            •
          </span>
          <label className="sr-only">Date</label>
          <input
            type="text"
            value={subject.dateMeta}
            onChange={(e) => onChange(subject.id, "dateMeta", e.target.value)}
            placeholder="DATE HERE"
            className="min-w-0 flex-1 border-0 bg-transparent uppercase tracking-[0.12em] text-zinc-500 outline-none placeholder:text-zinc-400 focus:ring-0"
          />
        </div>
      </div>

      <div className="mx-6 mt-5 h-0.5 bg-[#E7C01D]" role="presentation" />

      <div className="px-6 pb-2 pt-5">
        <div className="overflow-hidden rounded-t-lg bg-zinc-100 px-2 py-3 md:px-4">
          <div className="grid grid-cols-4 gap-2 text-center">
            {(
              [
                ["prelim", "PRELIM"],
                ["midterm", "MIDTERM"],
                ["prefinals", "PRE FINALS"],
                ["finals", "FINALS"],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-500 md:text-[11px]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 border border-t-0 border-zinc-100 bg-white px-2 py-4 md:gap-3 md:px-4">
          {(["prelim", "midterm", "prefinals", "finals"] as const).map((field) => (
            <div key={field} className="flex justify-center">
              <label className="sr-only">
                {field === "prelim"
                  ? "Prelim grade"
                  : field === "midterm"
                    ? "Midterm grade"
                    : field === "prefinals"
                      ? "Pre finals grade"
                      : "Finals grade"}
              </label>
              <input
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0"
                max="100"
                value={subject[field]}
                onChange={(e) => onChange(subject.id, field, e.target.value)}
                placeholder="—"
                className="w-full max-w-22 border-0 bg-transparent text-center text-lg font-bold tabular-nums text-[#0B5793] outline-none placeholder:font-normal placeholder:text-zinc-300 focus:ring-0 md:text-xl"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-6 border-t border-zinc-100" />

      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
        <span className="inline-flex items-center rounded-full bg-[#0B5793] px-4 py-2 text-sm font-semibold text-white">
          Final Grade
        </span>
        <p className="text-3xl font-bold tabular-nums text-zinc-900 md:text-4xl">
          {finalGradeDisplay}
        </p>
      </div>
    </article>
  );
}
