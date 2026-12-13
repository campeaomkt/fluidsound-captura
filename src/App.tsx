import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CapabilitiesShowcase } from './components/CapabilitiesShowcase';
import { DemoVideoPlayer } from './components/DemoVideoPlayer';
import { LaunchSection } from './components/LaunchSection';
import { Navbar } from './components/Navbar';
import { ObrigadoPage } from './components/ObrigadoPage';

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
    value: 'Windows e Mac',
    label: 'Aplicativo Standalone e Plugin VST3 / CLAP para REAPER, FL Studio e Ableton',
  },
];

function isObrigadoPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized === '/obrigado';
}

export default function App() {
  const [showObrigado, setShowObrigado] = useState<boolean>(() =>
    isObrigadoPath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setShowObrigado(isObrigadoPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToObrigado = () => {
    if (!isObrigadoPath(window.location.pathname)) {
      window.history.pushState(null, '', '/obrigado');
    }
    setShowObrigado(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const win = window as unknown as { fbq?: (...args: unknown[]) => void };
    win.fbq?.('track', 'PageView');
  };

  const navigateBackHome = () => {
    window.history.pushState(null, '', '/');
    setShowObrigado(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (showObrigado) {
    return <ObrigadoPage onBackHome={navigateBackHome} />;
  }

  return (
    <div id="topo" className="min-h-screen bg-[#070A12] text-slate-100">
      <Navbar onNavigateObrigado={navigateToObrigado} />

      <main className="space-y-20 pb-20 sm:space-y-28 sm:pb-28">
        {/* First Fold: Hero with Demo Video & Launch Group CTA */}
        <section
          id="demonstracao"
          className="border-b border-slate-800/70 bg-gradient-to-b from-[#0B101D] to-[#070A12] pt-5 pb-10 sm:pt-12 sm:pb-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-7">
              {/* Copy Block */}
              <div className="order-1 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end">
                <p className="font-mono-tabular text-[11px] sm:text-xs font-medium text-cyan-300">
                  Lançamento 14/12 às 20:00 BRT · Windows e Mac · VST3 e CLAP
                </p>

                <h1 className="mt-2.5 sm:mt-3 font-display text-[1.6rem] sm:text-[clamp(2.15rem,4vw,3.35rem)] font-bold leading-[1.16] sm:leading-[1.1] tracking-tight text-white [text-wrap:balance]">
                  Toque ao vivo com timbres .SF2, aquela marca famosa, Sintetizador e Hammond B-3
                </h1>

                <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
                  O FluidSound Player é um hospedeiro de instrumentos virtuais e sintetizador de
                  ultrabaixa latência para Windows e Mac, no palco ou em estúdio. Empilhe layers com
                  Fade Suave, use o motor Model Pro e toque o B-3 com Leslie 122 no seu teclado MIDI.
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

              {/* CTA & Event Info (below video on mobile only, under copy on tablet/desktop) */}
              <div className="order-3 sm:order-2 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="/obrigado"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToObrigado();
                    }}
                    className="inline-flex min-h-11 sm:min-h-12 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 active:scale-[0.99] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    <span>Entrar no Grupo de Lançamento</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>

                <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs text-slate-400">
                  Evento online dia 14/12 às 20h00 (Horário de Brasília) · Versões nativas para
                  Windows e Mac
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
        <CapabilitiesShowcase onNavigateObrigado={navigateToObrigado} />

        {/* Launch Countdown & Conversion Block */}
        <LaunchSection onNavigateObrigado={navigateToObrigado} />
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
            <a href="#lancamento" className="transition-colors hover:text-cyan-300">
              Lançamento 14/12
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
