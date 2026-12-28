import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  Compass,
  Layers,
  HardHat,
  Cpu,
  Users,
} from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { Reveal, AnimatedCounter } from "@/components/ui/Reveal";
import { ContactCTA } from "@/components/sections/ContactCTA";
import {
  COMPANY_INFO,
  SERVICES,
  PROJECTS,
  PARTNERS,
  TEAM_ROLES,
} from "@/data/company";

export default function HomePage() {
  const currentYear = 2026;
  const yearsExperience = currentYear - COMPANY_INFO.foundedYear;
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  const whyPillars = [
    {
      icon: Compass,
      title: "Experiência Técnica",
      desc: "Execução multidisciplinar em edifícios civis, pontes, estradas e terraplenagem industrial.",
    },
    {
      icon: ShieldCheck,
      title: "Compromisso com a Qualidade",
      desc: "Cumprimento rigoroso das normas técnicas vigentes, controlo de materiais e práticas construtivas duradouras.",
    },
    {
      icon: Cpu,
      title: "Eficiência Operacional",
      desc: "Frota própria de maquinaria pesada e mobilização ágil de estaleiro para cumprimento de prazos.",
    },
    {
      icon: HardHat,
      title: "Segurança e Responsabilidade",
      desc: "Saúde, segurança ocupacional e mitigação de impactos ambientais priorizadas em cada obra.",
    },
    {
      icon: Layers,
      title: "Soluções Integradas",
      desc: "Da consultoria em gestão de projectos e terraplenagem aos acabamentos e apoio de equipamentos.",
    },
    {
      icon: Users,
      title: "Equipa Profissional",
      desc: "Desenvolvimento de capacidade local através da partilha de conhecimento entre técnicos nacionais e estrangeiros.",
    },
  ];

  return (
    <>
      {/* 02 — HERO */}
      <HeroSection />

      {/* 03 — INTRODUÇÃO À EMPRESA */}
      <section id="introduction" className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#174B3A] mb-4">
                  Sobre a OLD Construções
                </p>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02] text-[#151918] uppercase">
                  ENGENHARIA QUE
                  <br />
                  IMPULSIONA.
                  <br />
                  CONSTRUINDO
                  <br />
                  <span className="text-[#174B3A]">O FUTURO.</span>
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <Reveal delay={0.1}>
                <p className="text-lg text-[#151918]/85 leading-relaxed">
                  A OLD Construções é uma empresa moçambicana de engenharia civil
                  e construção vocacionada para obras públicas e privadas.
                  Fundada em 2017 e sediada na Cidade de Tete, Moçambique,
                  entregamos soluções técnicas assentes na integridade,
                  excelência operacional e melhoria contínua.
                </p>
                <p className="mt-4 text-base text-[#747B77] leading-relaxed">
                  Desde pontes de emergência e manutenção rodoviária até
                  edifícios institucionais e apoio à mineração, o nosso trabalho
                  fortalece a conectividade regional e o crescimento industrial.
                </p>
                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#174B3A] border-b-2 border-[#174B3A] pb-1.5 hover:text-[#0B2922] hover:border-[#0B2922] transition-colors group"
                  >
                    Saiba Mais Sobre Nós
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2F3F0]">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85"
                    alt="Engenharia civil e construção de infraestruturas em Moçambique"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — INDICADORES */}
      <section className="py-16 lg:py-20 bg-[#F2F3F0] border-y border-[#151918]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div className="border-l-2 border-[#174B3A] pl-5">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#151918]">
                <AnimatedCounter value={COMPANY_INFO.foundedYear} />
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#747B77]">
                Ano de Fundação
              </p>
            </div>

            <div className="border-l-2 border-[#174B3A] pl-5">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#151918]">
                <AnimatedCounter value={yearsExperience} suffix="+" />
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#747B77]">
                Anos de Experiência
              </p>
            </div>

            <div className="border-l-2 border-[#174B3A] pl-5">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#151918]">
                <AnimatedCounter value={SERVICES.length} />
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#747B77]">
                Sectores de Actuação
              </p>
            </div>

            <div className="border-l-2 border-[#174B3A] pl-5">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#151918]">
                Tete
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#747B77]">
                Sede no Centro de Moçambique
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — SERVIÇOS */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#174B3A] mb-3">
                A Nossa Especialidade
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#151918] uppercase">
                Soluções Integradas de
                <br />
                Engenharia e Construção.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#151918] hover:bg-[#174B3A] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Todos os Serviços
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.06}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group block border border-[#151918]/10 bg-[#F2F3F0]/40 hover:bg-white hover:border-[#174B3A]/40 transition-all duration-300 h-full flex flex-col"
                >
                  <div
                    className={`overflow-hidden bg-[#151918] ${
                      idx % 2 === 0 ? "aspect-[16/10]" : "aspect-[16/11]"
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="font-display text-xs font-bold tracking-[0.2em] text-[#174B3A]">
                        {service.number}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#151918] group-hover:text-[#174B3A] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#747B77] leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#151918]/10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#151918] group-hover:text-[#174B3A]">
                      <span>Saber Mais</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — PROJECTOS EM DESTAQUE */}
      <section className="py-24 lg:py-32 bg-[#F2F3F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#174B3A] mb-3">
                Projectos Seleccionados
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#151918] uppercase">
                Transformando Ideias em
                <br />
                Infraestruturas Duradouras.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#174B3A] hover:bg-[#0B2922] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Explorar Todos os Projectos
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative block aspect-[16/11] overflow-hidden bg-[#151918]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2922]/95 via-[#151918]/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-white/10 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A5B69C]">
                        {project.category}
                      </span>
                      <span className="w-10 h-10 border border-white/25 flex items-center justify-center group-hover:bg-[#A5B69C] group-hover:text-[#0B2922] group-hover:border-[#A5B69C] transition-all">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-white/70 mb-2">
                        {project.location}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/75 line-clamp-2 max-w-lg">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — PORQUÊ A OLD CONSTRUÇÕES */}
      <section className="py-24 lg:py-32 bg-[#0B2922] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B69C] mb-3">
              Porquê Escolher a OLD?
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase max-w-3xl">
              Rigor de Engenharia, Segurança e Responsabilidade.
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-white/15">
            {whyPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.05}>
                  <div className="py-10 md:px-8 border-b border-white/15 md:border-r last:border-r-0 h-full">
                    <Icon className="w-5 h-5 text-[#A5B69C] mb-5" />
                    <h3 className="font-display text-xl font-bold mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08 — CLIENTES E PARCEIROS */}
      <section className="py-20 bg-white border-b border-[#151918]/10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#747B77] text-center">
            Confiança Construída Através de Parcerias
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="animate-marquee flex items-center gap-16 px-8">
            {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
              <div
                key={`${partner.short}-${idx}`}
                className="shrink-0 px-8 py-4 border border-[#151918]/10 bg-[#F2F3F0]/50 text-[#151918]/75 font-display font-bold text-sm tracking-[0.18em] uppercase"
              >
                {partner.short}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — EQUIPA */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#174B3A] mb-3">
                As Pessoas Por Trás da Obra
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#151918] uppercase">
                Engenharia Multidisciplinar
                <br />
                e Liderança de Estaleiro.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/team"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#174B3A] border-b-2 border-[#174B3A] pb-1.5 hover:text-[#0B2922]"
              >
                Conhecer a Nossa Estrutura
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_ROLES.map((role, idx) => (
              <Reveal key={role.id} delay={idx * 0.06}>
                <div className="border border-[#151918]/10 bg-[#F2F3F0]/50 p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="aspect-[4/3] bg-[#0B2922] mb-6 flex items-center justify-center border border-[#174B3A]/20">
                      <span className="font-display text-xs tracking-[0.2em] uppercase text-[#A5B69C]">
                        Liderança OLD
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#174B3A]">
                      {role.department}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#151918]">
                      {role.roleTitle}
                    </h3>
                    <p className="mt-2 text-sm text-[#747B77] leading-relaxed">
                      {role.focus}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10 — CTA FINAL */}
      <ContactCTA />
    </>
  );
}
