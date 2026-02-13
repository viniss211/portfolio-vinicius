import { profile } from "../data/profile";

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-5xl px-6 py-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-neutral-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Disponível para oportunidades em desenvolvimento
        </div>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          {profile.name}
          <span className="block text-neutral-300">{profile.role}</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300">
          {profile.headline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90"
            href="#projects"
          >
            Ver projetos
          </a>
          <a
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
            href="#contact"
          >
            Contato
          </a>
          <a
            className="rounded-xl border border-white/15 bg-transparent px-5 py-3 text-sm font-medium text-white hover:bg-white/5"
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {profile.highlights.map((h) => (
            <span
              key={h}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200"
            >
              {h}
            </span>
          ))}
        </div>
      </div>

      {/* brilho de fundo */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
    </div>
  );
}
