"use client";

import { useMemo, useRef, useState } from "react";
import { SubjectGradeCard, type SubjectEntry } from "./subject-grade-card";

function emptySubject(id: string): SubjectEntry {
  return {
    id,
    name: "",
    instructor: "",
    dateMeta: "",
    prelim: "",
    midterm: "",
    prefinals: "",
    finals: "",
  };
}

/**
 * Transmutes overall percentage (0–100) to grade point using STI-style bands.
 * Output is always the **start** of the grade range for that % band (e.g. 1.25–1.49 → 1.25).
 * 0.00–69.99% → 5.00 (F).
 */
function percentageToGradePoint(pct: number): number {
  if (pct < 70) return 5.0;

  /** Cap at 100% for the highest band; scores below 70 are handled above. */
  const p = Math.min(100, pct);

  const segments: readonly (readonly [number, number, number])[] = [
    [96, 100, 1.0],
    [94, 95.99, 1.25],
    [91, 93.99, 1.5],
    [89, 90.99, 1.75],
    [86, 88.99, 2.0],
    [83, 85.99, 2.25],
    [80, 82.99, 2.5],
    [77, 79.99, 2.75],
    [75, 76.99, 3.0],
    [70, 74.99, 4.0],
  ];

  for (const [lo, hi, gpStart] of segments) {
    if (p >= lo && p <= hi) {
      return gpStart;
    }
  }

  return 5.0;
}

function parseQuarter(v: string): number | null {
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return null;
  return n;
}

/** Prelim×20% + Midterm×20% + Prefinals×20% + Finals×40% → transmuted grade point, or null if incomplete. */
function computeFinalGradePointNumber(subject: SubjectEntry): number | null {
  const prelim = parseQuarter(subject.prelim);
  const midterm = parseQuarter(subject.midterm);
  const prefinals = parseQuarter(subject.prefinals);
  const finals = parseQuarter(subject.finals);

  if (
    prelim === null ||
    midterm === null ||
    prefinals === null ||
    finals === null
  ) {
    return null;
  }

  const weightedPct =
    prelim * 0.2 + midterm * 0.2 + prefinals * 0.2 + finals * 0.4;
  return percentageToGradePoint(weightedPct);
}

function computeFinalGradePoint(subject: SubjectEntry): string {
  const gp = computeFinalGradePointNumber(subject);
  return gp === null ? "—" : gp.toFixed(2);
}

export function GWACalculator() {
  const nextIdRef = useRef(1);
  const [subjects, setSubjects] = useState<SubjectEntry[]>([]);

  function addSubject() {
    const id = `s-${nextIdRef.current}`;
    nextIdRef.current += 1;
    setSubjects((prev) => [...prev, emptySubject(id)]);
  }

  function updateSubject(
    id: string,
    field: keyof Omit<SubjectEntry, "id">,
    value: string,
  ) {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
  }

  function removeSubject(id: string) {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  }

  const finalById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const s of subjects) {
      map[s.id] = computeFinalGradePoint(s);
    }
    return map;
  }, [subjects]);

  const { gwaValue, subjectsWithGradeCount } = useMemo(() => {
    const grades: number[] = [];
    for (const s of subjects) {
      const gp = computeFinalGradePointNumber(s);
      if (gp !== null) grades.push(gp);
    }
    if (grades.length === 0) {
      return { gwaValue: null as number | null, subjectsWithGradeCount: 0 };
    }
    const sum = grades.reduce((a, b) => a + b, 0);
    return {
      gwaValue: sum / grades.length,
      subjectsWithGradeCount: grades.length,
    };
  }, [subjects]);

  return (
    <div id="subjects" className="flex w-full max-w-6xl flex-col gap-8">
      <div className="flex w-full justify-center">
        <button
          type="button"
          onClick={addSubject}
          className="rounded-full bg-[#E7C01D] px-8 py-3 text-sm font-semibold text-[#0B5793] shadow-md transition hover:bg-[#f0cd2f] md:text-base"
        >
          Add Subject
        </button>
      </div>

      {subjects.length > 0 && (
        <>
          <section
            className="w-full rounded-2xl border border-[#0B5793]/20 bg-white p-6 text-left shadow-[0_8px_30px_rgba(11,87,147,0.08)] md:p-8"
            aria-labelledby="gwa-summary-heading"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 max-w-2xl">
                <h2
                  id="gwa-summary-heading"
                  className="text-left text-lg font-semibold text-[#0B5793] md:text-xl"
                >
                  General Weighted Average (GWA)
                </h2>
                <p className="mt-1 text-left text-sm text-zinc-600">
                  {subjectsWithGradeCount > 0 ? (
                    <>
                      Averaging final grades from{" "}
                      <span className="font-medium text-zinc-800">
                        {subjectsWithGradeCount}
                      </span>{" "}
                      subject
                      {subjectsWithGradeCount !== 1 ? "s" : ""} with complete period
                      scores. Subjects still missing grades are excluded.
                    </>
                  ) : (
                    <>
                      Enter Prelim through Finals on a subject to get its final grade;
                      those subjects are then included here.
                    </>
                  )}
                </p>
              </div>
              <div className="shrink-0 text-right md:self-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  GWA
                </p>
                <p className="mt-1 text-4xl font-bold tabular-nums text-[#0B5793] md:text-5xl">
                  {gwaValue !== null ? gwaValue.toFixed(4) : "—"}
                </p>
              </div>
            </div>
          </section>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
            {subjects.map((subject) => (
              <SubjectGradeCard
                key={subject.id}
                subject={subject}
                onChange={updateSubject}
                onRemove={removeSubject}
                finalGradeDisplay={finalById[subject.id] ?? "—"}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
