import { FaArrowRight } from "react-icons/fa6";

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 px-6 pb-32 pt-16 text-white shadow-2xl sm:px-10 lg:px-16 lg:pb-40 lg:pt-24">
      {/* Refined Glowing Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-1/4 -top-1/4 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[100px]"></div>
        <div className="absolute -bottom-1/4 -right-1/4 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[100px]"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="mb-8 inline-flex items-center rounded-full border border-slate-700/50 bg-slate-800/50 px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-300 backdrop-blur-md">
          <span className="mr-2 flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
          Trusted by modern teams
        </div>

        <h2 className="text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Discover Innovative <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Companies</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
          Search, filter, and explore companies across industries and locations with a beautifully designed modern interface.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button className="group flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-bold text-slate-900 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-white/20 active:translate-y-0">
            Explore Directory
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>
          <button className="rounded-2xl border border-slate-700 bg-slate-800/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-slate-700/50 hover:text-white">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;