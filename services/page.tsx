import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES, PROJECTS } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Explore os serviços da OLD Construções: Construção Civil, Estradas e Pontes, Engenharia Eléctrica, Energia Renovável, Mineração e Aluguer de Equipamentos.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 bg-[#0B2922] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B69C] mb-4">
              A Nossa Especialidade
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase max-w-4xl leading-[1.02]">
              ENGENHARIA E CONSTRUÇÃO INTEGRADAS.
            </h1>
            <p className="mt-6 text-lg text-white/75 max-w-2xl leading-relaxed">
              Seis divisões operacionais especializadas que garantem execução
              chave-na-mão, infraestruturas rodoviárias e apoio de maquinaria
              pesada.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 space-y-24 lg:space-y-32">
          {SERVICES.map((service, idx) => {
            const isEven = idx % 2 === 0;
            const relatedProjects = PROJECTS.filter((p) =>
              service.relatedProjectSlugs.includes(p.slug)
            );

            return (
              <div
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Reveal>
                    <div className="aspect-[16/11] overflow-hidden bg-[#F2F3F0]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                  </Reveal>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Reveal delay={0.1}>
                    <span className="font-display text-sm font-bold tracking-[0.22em] text-[#174B3A]">
                      {service.number} / DIVISÃO
                    </span>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#151918] uppercase">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base text-[#747B77] leading-relaxed">
                      {service.fullDescription}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#151918]/10">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#151918] mb-4">
                        Âmbito de Trabalho
                      </p>
                      <ul className="space-y-2.5">
                        {service.scope.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-[#151918]/85"
                          >
                            <Check className="w-4 h-4 text-[#174B3A] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {relatedProjects.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-[#151918]/10">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747B77] mb-3">
                          Projectos Relacionados
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {relatedProjects.map((proj) => (
                            <Link
                              key={proj.slug}
                              href={`/projects/${proj.slug}`}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F2F3F0] hover:bg-[#174B3A] text-xs font-semibold text-[#151918] hover:text-white transition-colors"
                            >
                              {proj.title}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-8">
                      <Link
                        href="/cotacao"
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#174B3A] hover:bg-[#0B2922] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                      >
                        Pedir Cotação para Este Serviço
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
