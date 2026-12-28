import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description:
    "Conheça a OLD Construções, fundada em 2017 em Tete, Moçambique. A nossa missão, visão, valores e compromisso com a engenharia sustentável.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-28 bg-[#0B2922] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B69C] mb-4">
              Perfil Institucional · Desde {COMPANY_INFO.foundedYear}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase max-w-4xl leading-[1.02]">
              CONSTRUÇÃO CONFIÁVEL. CONSTRUÇÃO SUSTENTÁVEL.
            </h1>
            <p className="mt-6 text-lg text-white/75 max-w-2xl leading-relaxed">
              Sediada na Cidade de Tete, Zona Centro de Moçambique, a OLD
              Construções entrega soluções de engenharia civil e infraestruturas
              para os sectores público e privado.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="aspect-[4/3] overflow-hidden bg-[#F2F3F0]">
                  <img
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85"
                    alt="Engenharia arquitectónica e planeamento estrutural"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-6 space-y-6">
              <Reveal delay={0.1}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A]">
                  História e Fundação
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#151918]">
                  Sediada em Tete. Construindo em Moçambique.
                </h2>
                <p className="mt-4 text-base text-[#747B77] leading-relaxed">
                  Fundada em {COMPANY_INFO.foundedYear}, a OLD Construções
                  encontra-se localizada na Avenida da Independência, Bairro
                  Josina Machel, Cidade de Tete, operando no coração do corredor
                  de infraestruturas e recursos de Moçambique.
                </p>
                <p className="text-base text-[#747B77] leading-relaxed">
                  A nossa estrutura multidisciplinar integra construção civil,
                  engenharia de estradas e pontes, engenharia eléctrica, energia
                  renovável, serviços de mineração e frota própria de aluguer de
                  equipamentos.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#F2F3F0] border-y border-[#151918]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Reveal>
              <div className="bg-white p-9 border border-[#151918]/10 h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A] mb-4">
                  01 / Missão
                </p>
                <h3 className="font-display text-2xl font-bold text-[#151918] mb-4">
                  Qualidade e Inovação
                </h3>
                <p className="text-sm text-[#747B77] leading-relaxed">
                  {COMPANY_INFO.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bg-white p-9 border border-[#151918]/10 h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A] mb-4">
                  02 / Visão
                </p>
                <h3 className="font-display text-2xl font-bold text-[#151918] mb-4">
                  Referência Nacional
                </h3>
                <p className="text-sm text-[#747B77] leading-relaxed">
                  {COMPANY_INFO.vision}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="bg-[#0B2922] text-white p-9 h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A5B69C] mb-4">
                  03 / Lema e Valores
                </p>
                <h3 className="font-display text-2xl font-bold mb-5">
                  Princípios Orientadores
                </h3>
                <ul className="space-y-3">
                  {COMPANY_INFO.values.map((val) => (
                    <li key={val} className="flex items-center gap-3 text-sm text-white/85">
                      <CheckCircle2 className="w-4 h-4 text-[#A5B69C] shrink-0" />
                      {val}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A] mb-3">
                  Objectivos Estratégicos
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#151918] mb-8">
                  Como Executamos Cada Obra
                </h2>
                <ul className="space-y-4">
                  {COMPANY_INFO.objectives.map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 pb-4 border-b border-[#151918]/10"
                    >
                      <span className="font-display text-xs font-bold text-[#174B3A] mt-1">
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base text-[#151918]/85 leading-relaxed">
                        {obj}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="bg-[#F2F3F0] p-9 lg:p-12 border border-[#151918]/10 h-full flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A] mb-3">
                      Política de Sustentabilidade
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#151918] mb-5">
                      Responsabilidade Ambiental e Social
                    </h3>
                    <p className="text-base text-[#747B77] leading-relaxed">
                      {COMPANY_INFO.sustainabilityPolicy}
                    </p>
                  </div>
                  <div className="mt-10 pt-6 border-t border-[#151918]/10 flex flex-wrap gap-3">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services#${s.slug}`}
                        className="px-3.5 py-2 bg-white border border-[#151918]/10 text-xs font-semibold text-[#151918] hover:border-[#174B3A] hover:text-[#174B3A] transition-colors"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
