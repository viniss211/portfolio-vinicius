import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { profile } from "./data/profile";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <Hero />

      <Section
        id="projects"
        title="Projetos"
        subtitle="Seleção do que melhor mostra meu retorno ao desenvolvimento (com foco em produto e entrega)."
      >
        {/* cards */}
      </Section>
      <Section
        id="about"
        title="Sobre"
        subtitle="Um pouco do meu caminho e do porquê estou voltando forte para dev."
      >
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-neutral-300">
          <p>
            {`Sou ${profile.role}. Estou migrando de QA de volta para desenvolvimento, trazendo comigo uma mentalidade forte de qualidade, automação e entrega.`}
          </p>
        </div>
      </Section>

      <Section id="contact" title="Contato" subtitle="Vamos conversar?">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-neutral-300">
            Me chama por e-mail e eu respondo rápido.
          </p>
          <a
            className="mt-3 inline-flex w-fit rounded-xl bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90"
            href={`mailto:${profile.email}`}
          >
            Enviar e-mail
          </a>
        </div>
      </Section>

      <footer className="border-t border-white/10 py-10 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} • Construído com Next.js
      </footer>
    </main>
  );
}
