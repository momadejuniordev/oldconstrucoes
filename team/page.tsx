import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TEAM_ROLES } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Equipa",
  description:
    "Conheça a liderança e as divisões de engenharia da OLD Construções em Tete, Moçambique.",
};

export default function TeamPage() {
  return (
    <>
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 bg-[#0B2922] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B69C] mb-4">
              A Nossa Organização
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase max-w-4xl leading-[1.02]">
              AS PESSOAS POR TRÁS DA OBRA.
            </h1>
            <p className="mt-6 text-lg text-white/75 max-w-2xl leading-relaxed">
              A nossa força reside na combinação entre talento moçambicano de
              engenharia, padrões técnicos internacionais e liderança disciplinada
              em estaleiro.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TEAM_ROLES.map((role, idx) => (
              <Reveal key={role.id} delay={idx * 0.08}>
                <div className="border border-[#151918]/10 bg-[#F2F3F0]/50 p-8 sm:p-10 flex flex-col sm:flex-row gap-8 items-start">
                  <div className="w-full sm:w-44 aspect-[4/3] sm:aspect-square bg-[#0B2922] shrink-0 flex items-center justify-center border border-[#174B3A]/30">
                    <span className="font-display text-xs tracking-[0.2em] uppercase text-[#A5B69C]">
                      Divisão OLD
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#174B3A]">
                      {role.department}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#151918]">
                      {role.roleTitle}
                    </h2>
                    <p className="mt-3 text-sm text-[#747B77] leading-relaxed">
                      {role.focus}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 p-8 sm:p-12 bg-[#F2F3F0] border border-[#151918]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#151918]">
                Trabalhe com a Nossa Equipa de Engenharia
              </h3>
              <p className="mt-2 text-sm text-[#747B77] max-w-xl">
                Colaboramos com instituições públicas, promotores privados e
                empreiteiros internacionais em todo o país.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#174B3A] hover:bg-[#0B2922] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors shrink-0"
            >
              Contactar Direcção
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
