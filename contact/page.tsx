import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Entre em contacto com a OLD Construções em Tete, Moçambique. Solicite cotações, aluguer de equipamentos ou consultoria de engenharia.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 bg-[#0B2922] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B69C] mb-4">
              Fale Connosco
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase max-w-4xl leading-[1.02]">
              INICIE UMA CONVERSA.
            </h1>
            <p className="mt-6 text-lg text-white/75 max-w-2xl leading-relaxed">
              Contacte a nossa sede em Tete, Moçambique para concursos,
              consultoria de engenharia e aluguer de maquinaria pesada.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-8">
              <Reveal>
                <div className="bg-[#F2F3F0] p-8 sm:p-10 border border-[#151918]/10 space-y-7">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A] mb-2">
                      Sede
                    </p>
                    <div className="flex items-start gap-3 text-sm text-[#151918]">
                      <MapPin className="w-4 h-4 text-[#174B3A] shrink-0 mt-1" />
                      <span>{COMPANY_INFO.address}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A] mb-2">
                      Telefone
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="flex items-center gap-3 text-sm font-semibold text-[#151918] hover:text-[#174B3A]"
                    >
                      <Phone className="w-4 h-4 text-[#174B3A]" />
                      {COMPANY_INFO.phone}
                    </a>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A] mb-2">
                      Email
                    </p>
                    <div className="space-y-1.5">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="flex items-center gap-3 text-sm font-semibold text-[#151918] hover:text-[#174B3A]"
                      >
                        <Mail className="w-4 h-4 text-[#174B3A]" />
                        {COMPANY_INFO.email}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                        className="flex items-center gap-3 text-sm text-[#747B77] hover:text-[#174B3A]"
                      >
                        <Mail className="w-4 h-4 text-[#174B3A]" />
                        {COMPANY_INFO.secondaryEmail}
                      </a>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#174B3A] mb-2">
                      Horário de Atendimento
                    </p>
                    <div className="flex items-center gap-3 text-sm text-[#151918]">
                      <Clock className="w-4 h-4 text-[#174B3A]" />
                      <span>{COMPANY_INFO.hours}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#151918]/10">
                    <a
                      href={COMPANY_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0B2922] hover:bg-[#174B3A] text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#A5B69C]" />
                      Conversar no WhatsApp
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151918] mb-2">
                  Envie-nos uma Mensagem
                </h2>
                <p className="text-sm text-[#747B77] mb-8">
                  Preencha o formulário abaixo e a nossa equipa comercial
                  responderá com brevidade.
                </p>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
