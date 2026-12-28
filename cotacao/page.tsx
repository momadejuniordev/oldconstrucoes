import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { QuotationSystem } from "@/components/forms/QuotationSystem";

export const metadata: Metadata = {
  title: "Pedir Cotação",
  description:
    "Sistema de pedido de cotação da OLD Construções para obras civis, estradas, pontes, mineração e aluguer de equipamentos.",
};

export default function CotacaoPage() {
  return (
    <>
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 bg-[#0B2922] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B69C] mb-4">
              Sistema de Cotação
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase max-w-4xl leading-[1.02]">
              SOLICITE UMA COTAÇÃO TÉCNICA.
            </h1>
            <p className="mt-6 text-lg text-white/75 max-w-2xl leading-relaxed">
              Seleccione os serviços ou equipamentos necessários, indique a
              localização da obra e receba uma referência imediata para
              acompanhamento comercial.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="max-w-4xl">
            <QuotationSystem />
          </div>
        </div>
      </section>
    </>
  );
}
