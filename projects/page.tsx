import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Projectos",
  description:
    "Explore o portfólio da OLD Construções: estradas, pontes, edifícios civis e terraplenagem em Moçambique.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 bg-[#0B2922] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B69C] mb-4">
              Portfólio e Casos de Sucesso
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase max-w-4xl leading-[1.02]">
              TRANSFORMANDO IDEIAS EM INFRAESTRUTURAS DURADOURAS.
            </h1>
            <p className="mt-6 text-lg text-white/75 max-w-2xl leading-relaxed">
              Obras públicas e privadas executadas na Província de Tete e em
              Moçambique.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ProjectsCatalog />
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
