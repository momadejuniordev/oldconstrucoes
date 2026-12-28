import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MapPin, Building2 } from "lucide-react";
import { PROJECTS } from "@/data/company";
import { ContactCTA } from "@/components/sections/ContactCTA";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Projecto Não Encontrado" };
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-[#0B2922] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A5B69C] hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar aos Projectos
          </Link>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A5B69C] mb-3">
            {project.category}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase max-w-4xl leading-[1.04]">
            {project.title}
          </h1>

          <div className="mt-8 flex flex-wrap gap-8 pt-8 border-t border-white/15 text-sm text-white/80">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#A5B69C]" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-[#A5B69C]" />
              <span>Cliente: {project.client}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="aspect-[21/9] w-full overflow-hidden bg-[#F2F3F0] mb-16">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151918]">
                Visão Geral do Projecto
              </h2>
              <p className="text-base sm:text-lg text-[#747B77] leading-relaxed">
                {project.overview}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F2F3F0] p-8 border border-[#151918]/10">
                <h3 className="font-display text-lg font-bold text-[#151918] uppercase tracking-wide mb-5">
                  Âmbito de Execução
                </h3>
                <ul className="space-y-3">
                  {project.scope.map((item) => (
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
            </div>
          </div>

          <div className="mt-24 pt-16 border-t border-[#151918]/10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151918] mb-8">
              Projectos Relacionados
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group border border-[#151918]/10 bg-white hover:border-[#174B3A]/40 transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#151918]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#174B3A]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#151918] group-hover:text-[#174B3A] flex items-center justify-between gap-2">
                      <span>{item.title}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
