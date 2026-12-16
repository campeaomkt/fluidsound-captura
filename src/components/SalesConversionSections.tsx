import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { CHECKOUT_URL } from '../config';

const BONUS_CATEGORIES = [
  {
    title: 'Pianos Acústicos e Elétricos',
    description: 'Grands de palco, uprights quentes, Rhodes, Wurlitzer e DX prontos para layer.',
  },
  {
    title: 'Órgãos & Drawbars Completos',
    description: 'Registros clássicos para gospel, rock e jazz prontos para usar com o motor B-3.',
  },
  {
    title: 'Strings, Metais e Madeiras',
    description: 'Seções orquestrais, brass encorpado e sopros expressivos para arranjos ao vivo.',
  },
  {
    title: 'Synth Leads, Bass e Worship Pads',
    description: 'Timbres modernos de sintetizador, sub-baixos e ambiências contínuas.',
  },
  {
    title: 'Guitarras, Baixos e Percussão',
    description: 'Kits de bateria completos em .SF2 e instrumentos de base para produções.',
  },
  {
    title: 'Bibliotecas Completas Multi-Formato',
    description: 'Dezenas de timbres em .SF2 e outros formatos compatíveis para baixar e tocar na hora.',
  },
];

const OFFER_ITEMS = [
  '01. FluidSound Player Standalone (Windows e Mac) + Plugin VST3 / CLAP para DAWs.',
  '02. Leitor Multi-Formato (.SF2, .NPNO, .NSMP4, .NSMP3 e .NSMP) com troca rápida.',
  '03. Mixer de Layers Simultâneos com Fade Suave e Rack de Efeitos dedicado por canal.',
  '04. Sintetizador Analógico Model Pro + Órgão Hammond B-3 (Leslie 122) + Pads nos 12 tons.',
  '05. Gravador WAV/MP3 integrado, MIDI Learn completo e backup único (.fluidsound.json).',
  '06. BÔNUS INCLUSO: Dezenas de timbres de alta qualidade e Bibliotecas Completas (.SF2 e outros formatos).',
  '07. Licença vitalícia vinculada ao computador — funciona 100% offline após ativação.',
  '08. Suporte personalizado via WhatsApp para instalação, configuração de MIDI e dúvidas.',
];

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'O FluidSound Player funciona tanto no Windows quanto no Mac?',
    answer:
      'Sim. Você recebe as versões nativas para Windows e macOS, podendo rodar como aplicativo Standalone (sem precisar abrir DAW) ou como plugin VST3 e CLAP no REAPER, FL Studio, Ableton Live, Logic e Cubase.',
  },
  {
    question: 'Preciso de internet para tocar ao vivo nos cultos ou shows?',
    answer:
      'Não. A conexão é necessária apenas no momento da ativação inicial da sua chave de licença. Depois de ativado no seu computador, o FluidSound Player funciona 100% offline no palco e no estúdio.',
  },
  {
    question: 'Quais formatos de timbres e bibliotecas ele consegue abrir?',
    answer:
      'Ele importa e toca diretamente arquivos .SF2 (com leitura de todos os timbres internos e kits de bateria), .NPNO e .NSMP4 / .NSMP3 / .NSMP, além de já trazer os motores internos Model Pro, Hammond B-3 e Pads Contínuos.',
  },
  {
    question: 'Como recebo o acesso ao aplicativo e às bibliotecas bônus?',
    answer:
      'Assim que o pagamento é confirmado na Cakto, você recebe imediatamente um e-mail com a sua chave de ativação exclusiva e os arquivos de instalação para Windows e Mac, além das bibliotecas bônus.',
  },
  {
    question: 'Consigo mapear os controles do meu teclado controlador MIDI?',
    answer:
      'Sim. Basta clicar com o botão direito em qualquer fader, botão, drawbar, efeito ou tom de pad para mapear via MIDI Learn. O app também suporta múltiplos controladores MIDI USB e interfaces de áudio (WASAPI, ASIO e CoreAudio) ao mesmo tempo.',
  },
  {
    question: 'Vou ter suporte se precisar de ajuda para instalar ou configurar?',
    answer:
      'Sim. Você terá suporte personalizado via WhatsApp para auxiliar na instalação, ativação da chave, escolha do driver de áudio e configuração do seu teclado MIDI.',
  },
  {
    question: 'A compra tem garantia caso não funcione bem no meu setup?',
    answer:
      'Sim. Você conta com 7 dias de garantia incondicional a partir da compra para testar no seu computador, interface e controlador MIDI. Se não ficar satisfeito, basta pedir o reembolso dentro do prazo.',
  },
];

export function SalesConversionSections() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleCheckoutClick = () => {
    const win = window as unknown as { fbq?: (...args: unknown[]) => void };
    win.fbq?.('track', 'InitiateCheckout', {
      value: 197.0,
      currency: 'BRL',
    });
  };

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* Section 1: Bônus Exclusivo */}
      <section id="bonus" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-cyan-400/25 bg-[#0B101D] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-display text-lg font-bold tracking-tight text-cyan-300 sm:text-2xl">
                Bônus Exclusivo Incluso na Condição de Lançamento
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
                Dezenas de timbres de alta qualidade e Bibliotecas Completas para começar tocando
                hoje
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                Você não compra um player vazio. Junto com o FluidSound Player, você recebe um
                pacote completo de timbres selecionados e bibliotecas no formato .SF2 e outros
                formatos compatíveis — prontos para importar e usar no palco.
              </p>
            </div>

            <div className="shrink-0">
              <p className="font-mono-tabular text-xs text-slate-400">Valor separado: R$ 197,00</p>
              <p className="font-display text-lg font-semibold text-cyan-300">
                Incluso sem custo adicional
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BONUS_CATEGORIES.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-slate-800/90 bg-[#070A12] p-5"
              >
                <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-start">
            <a
              href="#oferta"
              className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <span>Garantir Player + Bibliotecas Bônus</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>

      {/* Section 1B: Como você recebe o acesso imediatamente */}
      <section id="acesso" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:p-10">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-[11px] sm:text-xs font-medium text-cyan-300">
              Entrega Imediata por E-mail · Suporte Personalizado via WhatsApp
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Como você recebe o FluidSound Player logo após a compra
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              Sem esperar liberação manual. Assim que o pagamento é confirmado, você recebe tudo
              direto no seu e-mail para baixar, ativar e começar a tocar em minutos.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-lg border border-slate-800/90 bg-[#070A12] p-6">
              <p className="font-mono-tabular text-xs font-semibold text-cyan-300">
                01. Confirmação Imediata
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                Pagamento aprovado na hora
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Pagando por Pix ou cartão de crédito no checkout seguro da Cakto, sua compra é
                confirmada instantaneamente e o envio automático é disparado na mesma hora.
              </p>
            </div>

            <div className="rounded-lg border border-slate-800/90 bg-[#070A12] p-6">
              <p className="font-mono-tabular text-xs font-semibold text-cyan-300">
                02. E-mail com Chave e Arquivos
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                Chave de ativação e instaladores
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Imediatamente após a confirmação, chega no seu e-mail a sua chave de ativação
                exclusiva junto com os arquivos de instalação (Windows e Mac) e as bibliotecas
                bônus.
              </p>
            </div>

            <div className="rounded-lg border border-slate-800/90 bg-[#070A12] p-6">
              <p className="font-mono-tabular text-xs font-semibold text-cyan-300">
                03. Suporte via WhatsApp
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                Acompanhamento personalizado
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Ficou com dúvida para instalar, ativar sua chave ou configurar seu teclado
                controlador e interface de áudio? Você conta com suporte personalizado via WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Oferta Especial de Lançamento (#oferta) */}
      <section id="oferta" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-cyan-400/40 bg-[#0B101D] shadow-2xl shadow-black/50">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Visual Column */}
            <div className="relative min-h-60 bg-[#070A12] lg:col-span-5">
              {!heroImgFailed ? (
                <img
                  src="/assets/aistudio/FLUIDSOUND__Sintetizador_Neon_Azul_bdd8a215.png"
                  alt="FluidSound Player — Licença Completa Windows e Mac"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-60 items-center justify-center p-8 text-center">
                  <p className="font-display text-2xl font-bold text-cyan-300">FLUIDSOUND PLAYER</p>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B101D] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B101D]/90"
                aria-hidden="true"
              />
            </div>

            {/* Right Pricing & Checkout Action */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <p className="font-mono-tabular text-[11px] sm:text-xs font-medium text-cyan-300">
                  Preço de Lançamento · Termina em Breve · Economia de R$ 200,00
                </p>

                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                  Leve o FluidSound Player Completo + Todas as Bibliotecas Bônus
                </h2>

                {/* Price Anchoring Block */}
                <div className="mt-6 rounded-xl border border-slate-800 bg-[#070A12] p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-mono-tabular text-sm sm:text-base text-slate-400 line-through">
                      De R$ 397,00
                    </span>
                    <span className="text-xs font-medium text-amber-300">
                      Valor promocional por tempo limitado
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
                    <span className="text-sm font-medium text-slate-300">Por apenas 12x de</span>
                    <span className="font-display font-mono-tabular text-4xl font-bold tracking-tight text-cyan-300 sm:text-5xl">
                      R$ 20,43
                    </span>
                  </div>

                  <p className="mt-1.5 font-mono-tabular text-base font-semibold text-white sm:text-lg">
                    Ou R$ 197,00 à vista
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    Pagamento único sem mensalidades · Acesso imediato após confirmação
                  </p>
                </div>

                {/* Deliverables */}
                <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-slate-200">
                  {OFFER_ITEMS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCheckoutClick}
                  className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-4 text-sm sm:text-base font-bold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  <span>Garantir FluidSound Player por R$ 197,00</span>
                  <ArrowRight className="h-5 w-5 shrink-0" />
                </a>

                <p className="text-center text-xs text-slate-400">
                  Checkout seguro via Cakto · Envio imediato por e-mail da chave e arquivos ·
                  Suporte personalizado via WhatsApp
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Garantia Incondicional de 7 Dias */}
      <section id="garantia" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:flex-row sm:items-center sm:p-10">
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-[11px] sm:text-xs text-cyan-300">
                Risco Zero · Garantia Incondicional
              </p>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-white sm:text-2xl">
                Teste por 7 dias no seu computador, interface e teclado MIDI
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-300">
                Instale o FluidSound Player no seu Windows ou Mac, carregue as bibliotecas bônus e
                suas coleções .SF2, .NPNO e .NSMP, e toque nos seus ensaios ou estúdio. Se dentro de
                7 dias você achar que não serviu para o seu setup, basta solicitar o reembolso pela
                Cakto e devolvemos 100% do valor pago, sem perguntas.
              </p>
            </div>
          </div>

          <a
            href="#oferta"
            className="inline-flex min-h-12 w-full sm:w-auto shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070A12] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400/60 hover:text-cyan-200 whitespace-nowrap"
          >
            Testar sem Risco
          </a>
        </div>
      </section>

      {/* Section 4: Biografia do Criador */}
      <section id="biografia" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-[11px] sm:text-xs text-cyan-300">
                Quem desenvolveu o FluidSound Player
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Eliab Campos
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-400">
                Tecladista · Produtor Musical · Criador do FluidSound Player
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300 lg:col-span-7">
              <p>
                Vivendo na prática a rotina de tocar ao vivo em igrejas, palcos e gravações, Eliab
                sempre esbarrava nos mesmos gargalos que travam a maioria dos tecladistas: ter que
                abrir vários plugins pesados ao mesmo tempo, sofrer com cortes bruscos ao trocar de
                timbre no meio da música e depender de teclados caríssimos para acessar formatos
                específicos.
              </p>
              <p>
                O <strong>FluidSound Player</strong> nasceu para resolver exatamente isso em um
                único software leve e direto ao ponto — reunindo leitor multi-formato (.SF2, .NPNO e
                .NSMP), mixer de layers com Fade Suave, Sintetizador Model Pro, Hammond B-3 com
                Leslie 122 e Pads contínuos, tudo rodando de forma estável e 100% offline no Windows
                e no Mac.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Perguntas Frequentes (FAQ) */}
      <section id="faq" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-left sm:text-center">
            <p className="font-mono-tabular text-[11px] sm:text-xs text-cyan-300">
              Dúvidas Frequentes
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Perguntas antes de garantir seu acesso
            </h2>
          </div>

          <div className="mt-8 divide-y divide-slate-800/90 rounded-xl border border-slate-800/90 bg-[#0B101D]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left transition-colors hover:bg-slate-800/30 cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-cyan-300 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm leading-relaxed text-slate-300">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <a
              href="#oferta"
              className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-cyan-400 px-8 py-3.5 text-sm sm:text-base font-semibold text-slate-950 transition-colors hover:bg-cyan-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <span>Aproveitar Preço de Lançamento (R$ 197,00)</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
