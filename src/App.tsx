import { ArrowRight } from 'lucide-react';
import { CapabilitiesShowcase } from './components/CapabilitiesShowcase';
import { DemoVideoPlayer } from './components/DemoVideoPlayer';
import { Navbar } from './components/Navbar';
import { SalesConversionSections } from './components/SalesConversionSections';

const HERO_SPECS = [
  {
    value: '.SF2 · .NPNO · .NSMP4',
    label: 'Leitura direta de bibliotecas na mesma interface',
  },
  {
    value: 'Model Pro · 3 Osciladores',
    label: 'Sintetizador analógico 24dB com Unison x5 e efeitos',
  },
  {
    value: '91 Tonewheels · B-3',
    label: 'Órgão Hammond B-3 com Leslie 122 e 9 drawbars',
  },
  {
    value: '7 Dias de Garantia · Suporte WhatsApp',
    label: 'Envio imediato por e-mail (chave + arquivos) e suporte personalizado no WhatsApp',
  },
];

export default function App() {
  return (
    <div id="topo" className="min-h-screen bg-[#070A12] text-slate-100">
      <Navbar />

      <main className="space-y-20 pb-20 sm:space-y-28 sm:pb-28">
        {/* First Fold: Hero with Demo Video & Offer Anchor CTA */}
        <section
          id="demonstracao"
          className="border-b border-slate-800/70 bg-gradient-to-b from-[#0B101D] to-[#070A12] pt-5 pb-10 sm:pt-12 sm:pb-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-7">
              {/* Copy Block */}
              <div className="order-1 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
                <p className="font-mono-tabular text-[11px] sm:text-xs font-medium text-cyan-300">
                  Oferta de Lançamento · De R$ 397,00 por R$ 197,00 · Termina em breve
                </p>

                <h1 className="mt-2.5 sm:mt-3 font-display text-[1.6rem] sm:text-[clamp(2.15rem,4vw,3.35rem)] font-bold leading-[1.16] sm:leading-[1.1] tracking-tight text-white [text-wrap:balance]">
                  Toque ao vivo com timbres .SF2, aquela marca famosa, Sintetizador e Hammond B-3
                </h1>

                <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
                  Transforme seu notebook em um teclado profissional de ultrabaixa latência no
                  Windows e Mac. Empilhe layers com Fade Suave, toque o motor Model Pro, Hammond B-3
                  com Leslie 122 e leve dezenas de timbres e bibliotecas completas de bônus.
                </p>
              </div>

              {/* Focal Video Demonstration (above CTA on mobile, right column on desktop) */}
              <div className="order-2 sm:order-3 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
                <DemoVideoPlayer
                  youtubeId="jNcZQZ6DTwg"
                  posterSrc="/assets/aistudio/Baixe_Timbres_Nord_no_Fluid_Sound_520e3a24.png"
                  posterAlt="Demonstração em vídeo do FluidSound Player"
                  buttonLabel="Assistir vídeo de demonstração"
                />
              </div>

              {/* CTA & Offer Info (below video on mobile only, under copy on tablet/desktop) */}
              <div className="order-3 sm:order-2 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#oferta"
                    className="inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 active:scale-[0.99] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    <span>Quero Garantir com Desconto</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>

                <p className="mt-2.5 sm:mt-3 font-mono-tabular text-[11px] sm:text-xs text-slate-400">
                  De R$ 397,00 por R$ 197,00 (preço de lançamento) · Windows e Mac · 7 dias de
                  garantia
                </p>
              </div>
            </div>

            {/* Clean 4-column specification strip below hero split */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_SPECS.map((spec) => (
                <div key={spec.value} className="space-y-1">
                  <p className="font-mono-tabular text-sm font-semibold text-white">
                    {spec.value}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-400">{spec.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities & Engine Showcases */}
        <CapabilitiesShowcase />

        {/* Bonus, Offer (#oferta), Guarantee, Bio & FAQ */}
        <SalesConversionSections />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/80 bg-[#070A12] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-base font-bold text-white">FluidSound</p>
            <p className="mt-1 text-xs text-slate-400">
              FluidSound Player · Standalone (Windows/Mac) e VST3/CLAP · © 2026
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a href="#demonstracao" className="transition-colors hover:text-cyan-300">
              Demonstração
            </a>
            <a href="#recursos" className="transition-colors hover:text-cyan-300">
              Recursos
            </a>
            <a href="#sintetizador" className="transition-colors hover:text-cyan-300">
              Model Pro
            </a>
            <a href="#hammond" className="transition-colors hover:text-cyan-300">
              Hammond B-3
            </a>
            <a href="#oferta" className="transition-colors hover:text-cyan-300">
              Oferta
            </a>
            <a href="#faq" className="transition-colors hover:text-cyan-300">
              Dúvidas
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
