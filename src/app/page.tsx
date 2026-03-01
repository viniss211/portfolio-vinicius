import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { profile } from "./data/profile";
import { ProjectCard } from "./components/ProjectCard";

export default function Home() {
  return (
    <main className="min-h-screen text-white">
      <Hero />

      <Section
        id="projects"
        title="Projetos"
        subtitle="Seleção do que melhor mostra meu retorno ao desenvolvimento (com foco em produto e entrega)."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <ProjectCard
            title="Controle de Acesso (Raspberry Pi Pico + Python)"
            desc="Projeto de IoT com integração e organização de código, focado em produto e entrega."
            tags={["Python", "IoT", "Git", "Testes"]}
          />
          <ProjectCard
            title="SmartFarm (IoT + MQTT)"
            desc="Coleta e publicação de dados, integração de dispositivos e camadas bem definidas."
            tags={["MQTT", "ESP32", "Backend", "SQL"]}
          />
          <ProjectCard
            title="Reconhecimento Facial (YOLO + Edge)"
            desc="Pipeline de visão computacional aplicado com foco em performance e uso no mundo real."
            tags={["YOLO", "Computer Vision", "Edge", "Python"]}
          />
          <ProjectCard
            title="Automação E2E (Cypress)"
            desc="Estrutura de testes end-to-end com boas práticas e organização de cenários."
            tags={["Cypress", "E2E", "CI/CD", "QA→Dev"]}
          />
        </div>
      </Section>
      <Section
        id="about"
        title="Sobre"
        subtitle="Um pouco do meu caminho e do porquê estou voltando forte para dev."
      >
        <div className="glass rounded-2xl p-6 text-neutral-300">
          <p>
            {`Sou ${profile.role}. Estou migrando de QA de volta para desenvolvimento, trazendo comigo uma mentalidade forte de qualidade, automação e entrega.`}
          </p>
        </div>
      </Section>

      <Section id="contact" title="Contato" subtitle="Vamos conversar?">
        <div className="glass rounded-2xl p-6">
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
