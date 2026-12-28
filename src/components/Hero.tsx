import { CheckerFlag } from "./Navbar";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      <div aria-hidden className="absolute inset-0 bg-[url('/images/background_image.jpg')] bg-cover bg-center opacity-35" />
      <div aria-hidden className="absolute inset-0 bg-[#0c0c14]/75" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/70 mb-6">
          <CheckerFlag className="w-4 h-4 text-race-accent" />
          Your live home for Formula 1
        </p>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-white">
          WHERE{" "}
          <span className="bg-gradient-to-r from-race-accent via-orange-400 to-amber-400 bg-clip-text text-transparent">
            VELOCITY
          </span>{" "}
          LIVES.
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-white/70 leading-relaxed">
          Imagine a place where standings update in real time, the calendar never
          misses a session, and every corner fires telemetry into your hands.
          The fastest F1 information hub on the grid — free, and built for fans.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#support"
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#0c0c14] px-7 py-3.5 text-base font-semibold transition-all hover:bg-white/90 hover:shadow-xl hover:shadow-white/10 active:scale-95"
          >
            <CheckerFlag className="w-5 h-5 text-race-accent" />
            Get Started — it's free
          </a>
          <a
            href="#standings"
            className="inline-flex items-center rounded-full border border-white/25 text-white px-7 py-3.5 text-base font-semibold transition-all hover:bg-white/10 hover:border-white/40 active:scale-95"
          >
            Open F1 Hub in your Browser
          </a>
        </div>
        <p className="mt-3 text-xs text-white/40">
          No credit card required · Rock-solid uptime · Across web &amp; mobile
        </p>

      </div>
    </section>
  );
}
