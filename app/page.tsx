import { GWACalculator } from "./components/gwa-calculator";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-white/10 bg-[#0B5793] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <span className="text-lg font-semibold tracking-tight">
            STI <span className="text-[#E7C01D]">GWA</span> Calculator
          </span>
          <a
            href="#subjects"
            className="rounded-full bg-[#E7C01D] px-4 py-2 text-sm font-semibold text-[#0B5793] transition hover:bg-[#f0cd2f]"
          >
            Try it
          </a>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 md:gap-14">
          <section className="flex w-full flex-col items-center text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0B5793]">
              For STI students
            </p>
            <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight text-[#0B5793] md:text-4xl lg:text-5xl">
              Know your{" "}
              <span className="relative inline-block">
                <span className="relative z-10">General Weighted Average</span>
                <span
                  className="absolute bottom-1 left-0 right-0 z-0 h-3 bg-[#E7C01D]/45 md:h-4"
                  aria-hidden
                />
              </span>{" "}
              in seconds
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg">
              Tap Add Subject, then fill in each class: subject name, optional instructor
              and date, and all four period scores. Final grade uses Prelim 20%, Midterm
              20%, Prefinals 20%, Finals 40%, then maps to the 1.00–5.00 scale using each
              range&apos;s minimum grade (e.g. 1.25–1.49 → 1.25).
            </p>
            <div className="mt-8 w-full">
              <GWACalculator />
            </div>
          </section>

          <section className="w-full max-w-3xl rounded-2xl border border-[#0B5793]/10 bg-white/80 px-5 py-6 text-center text-sm text-zinc-600 md:px-8">
            <p>
              This tool is for quick estimates. Always confirm official grades and
              policies with your registrar or student portal.
            </p>
          </section>
        </div>
      </main>

      <footer className="mt-auto border-t border-zinc-200 bg-white py-6 text-center text-xs text-zinc-500">
        <p>STI GWA Calculator — unofficial helper for weighted GWA math</p>
      </footer>
    </div>
  );
}
