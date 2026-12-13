import { useState } from 'react';
import { DemoVideoPlayer } from './DemoVideoPlayer';

export function CapabilitiesShowcase({ onNavigateObrigado }: { onNavigateObrigado: () => void }) {
  const [mixerImgFailed, setMixerImgFailed] = useState(false);
  const [synthImgFailed, setSynthImgFailed] = useState(false);

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* Section 1: Core Architecture Bento Grid */}
      <section id="recursos" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[11px] sm:text-xs font-medium text-cyan-300">
            Arquitetura de Palco &amp; Estúdio · Windows e Mac · VST3 e CLAP
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Tudo o que seu teclado precisa em um único motor de ultrabaixa latência
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
            Substitua múltiplos plugins pesados por uma central unificada. Abra suas bibliotecas
            favoritas, empilhe layers com efeitos dedicados e toque ao vivo sem cortes de nota.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 01: Leitor Multi-Formato (Span 2 on desktop) */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:p-8 lg:col-span-2">
            <div>
              <p className="font-mono-tabular text-xs text-cyan-300">
                01. Leitor Multi-Formato · Biblioteca Unificada
              </p>
              <h3 className="mt-2 font-display text-lg sm:text-2xl font-semibold text-white">
                Importe e toque .SF2, .NPNO e .NSMP diretamente no app
              </h3>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                Carregue bibliotecas SoundFont (.SF2) com acesso a todos os timbres internos, kits
                de bateria e troca rápida no estilo teclado arranjador, além de leitura nativa dos
                formatos daquela marca famosa: Piano (.NPNO) e Sample (.NSMP4, .NSMP3 e .NSMP).
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono-tabular text-sm font-semibold text-white">.SF2 SoundFont</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Leitura completa de bancos, kits de bateria e troca instantânea de presets.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-sm font-semibold text-white">
                  .NPNO (Aquela marca famosa)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Pianos acústicos e elétricos com resposta dinâmica fiel ao toque.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-sm font-semibold text-white">
                  .NSMP4 / .NSMP3 / .NSMP
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Compatibilidade direta com bibliotecas de samples multi-camadas.
                </p>
              </div>
            </div>
          </article>

          {/* Card 02: Standalone & DAWs */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:p-8">
            <div>
              <p className="font-mono-tabular text-xs text-cyan-300">
                02. Standalone + VST3 / CLAP
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                Para Windows e Mac: no palco sem DAW ou como plugin
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Rode como aplicativo Standalone leve para Windows e Mac, ou carregue como plugin
                VST3 e CLAP no REAPER, FL Studio, Ableton Live, Cubase e Logic.
              </p>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-5 text-xs text-slate-300">
              <p className="font-medium text-white">Drivers de áudio suportados</p>
              <p className="font-mono-tabular mt-1 text-slate-400">
                WASAPI · ASIO · CoreAudio
              </p>
            </div>
          </article>

          {/* Card 03: Mixer de Layers Simultâneos + Fade Suave (Full-width feature split) */}
          <article className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0B101D] md:col-span-2 lg:col-span-3">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="font-mono-tabular text-xs text-cyan-300">
                    03. Mixer de Layers Simultâneos
                  </p>
                  <h3 className="mt-2 font-display text-lg sm:text-2xl font-semibold text-white">
                    Empilhe timbres com Fade Suave e Rack de Efeitos por canal
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                    Combine piano, pad, brass e synth ao mesmo tempo. Cada layer tem volume, pan,
                    Mute/Solo, oitava, roteamento independente de controlador/canal MIDI e o recurso
                    de Fade Suave para trocar de timbre mantendo notas presas no sustain sem cortes.
                  </p>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-5 text-xs">
                  <div>
                    <dt className="font-semibold text-white">Rack por Layer</dt>
                    <dd className="mt-1 text-slate-400">
                      Compressor, Reverb, Delay, Modulação e EQ/Drive dedicados.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white">Roteamento MIDI</dt>
                    <dd className="mt-1 text-slate-400">
                      Controlador e canal MIDI independentes para cada timbre.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="relative min-h-64 bg-[#070A12] lg:col-span-7">
                {!mixerImgFailed ? (
                  <img
                    src="/assets/aistudio/Interface_futurista_de_mixagem_musical_b90d51c5.png"
                    alt="Mixer de layers simultâneos do FluidSound Player com canais coloridos e medidores"
                    referrerPolicy="no-referrer"
                    onError={() => setMixerImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-64 items-center justify-center p-8 text-center">
                    <p className="text-sm text-slate-400">
                      Mixer de Layers Simultâneos com Controle de Volume, Pan, Mute/Solo e Efeitos
                    </p>
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* Card 04: Pads Contínuos (Drone) nos 12 Tons - SEM prévia de áudio */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:p-8 lg:col-span-2">
            <div>
              <p className="font-mono-tabular text-xs text-cyan-300">
                04. Pads Contínuos (Drone) nos 12 Tons
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                Ambientação contínua de C a B com crossfade configurável
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                Sistema dedicado para preencher transições e momentos de ambientação ao vivo nos 12
                tons musicais, com ajuste fino de brilho (filtro), oitava, múltiplos voicings e
                compatibilidade total com timbres personalizados.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-3 text-xs">
              <div>
                <p className="font-semibold text-white">Crossfade Suave</p>
                <p className="mt-1 text-slate-400">
                  Mudança de tonalidade sem degraus ou cortes audíveis.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Filtro &amp; Voicings</p>
                <p className="mt-1 text-slate-400">
                  Controle direto de brilho, oitava e abertura harmônica.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Timbres Próprios</p>
                <p className="mt-1 text-slate-400">
                  Carregue seus pads favoritos ou use os bancos internos.
                </p>
              </div>
            </div>
          </article>

          {/* Card 05: MIDI Learn & Multi-Controladores */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:p-8">
            <div>
              <p className="font-mono-tabular text-xs text-cyan-300">
                05. MIDI Learn &amp; Multi-Controladores
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                Mapeie qualquer controle com o botão direito
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Associe rapidamente faders, botões, drawbars, parâmetros de efeito ou tons de pad
                para múltiplos controladores MIDI USB conectados ao mesmo tempo.
              </p>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
              Suporte simultâneo a múltiplos teclados e superfícies MIDI
            </div>
          </article>
        </div>
      </section>

      {/* Section 2: Dedicated Analog Synthesizer (Model Pro) Showcase */}
      <section id="sintetizador" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-cyan-400/25 bg-[#0B101D]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Specs & Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono-tabular text-xs text-cyan-300">
                  Sintetizador Analógico Integrado · Model Pro
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-white sm:text-3xl [text-wrap:balance]">
                  Motor subtrativo polifônico com 3 osciladores, Unison x5 e Filtro Ladder 24dB
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  Crie leads cortantes, pads worship profundos, baixos analógicos e brass encorpados
                  sem depender de plugins externos. Edite e salve seus próprios presets direto no
                  set.
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-white">Oscillator Bank &amp; Sub Bass</dt>
                  <dd className="mt-1 leading-relaxed text-slate-400">
                    3 osciladores (SIN, TRI, SAW, SQR, PLS) de 64&apos; a 4&apos;, Sync, PWM,
                    Sub-oscilador e Noise (White/Pink).
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Filter Ladder &amp; Envelopes</dt>
                  <dd className="mt-1 leading-relaxed text-slate-400">
                    Filtro ressonante LP24, LP12, BP e HP com Drive, Keyboard Track, LFO e envelopes
                    ADSR dedicados para filtro e volume.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Modos &amp; Unison</dt>
                  <dd className="mt-1 leading-relaxed text-slate-400">
                    Polifonia de 16 vozes (POLY, MONO, LEGATO), Unison x5, UniDetune e abertura
                    estéreo (Spread).
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Rack de Efeitos Integrado</dt>
                  <dd className="mt-1 leading-relaxed text-slate-400">
                    Distortion (Warm/Tube/Fuzz), Chorus, Stereo Delay, Stereo Reverb e galeria de
                    presets editáveis.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Real Screenshot of Model Pro */}
            <div className="relative min-h-64 bg-[#070A12] lg:col-span-7">
              {!synthImgFailed ? (
                <img
                  src="/assets/aistudio/image_083d80b8.png"
                  alt="Interface completa do Sintetizador Analógico Model Pro no FluidSound Player"
                  referrerPolicy="no-referrer"
                  onError={() => setSynthImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-64 items-center justify-center p-8 text-center">
                  <p className="font-display text-lg text-cyan-200">
                    Sintetizador Analógico Model Pro · 3 Osciladores · Filtro 24dB
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Dedicated Hammond B-3 & Leslie 122 Showcase com Vídeo */}
      <section id="hammond" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-amber-500/25 bg-[#0B101D] p-5 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <DemoVideoPlayer
                youtubeId="pneX2QRKi5k"
                posterSrc="/assets/aistudio/Motor_Hammond_no_Fluid_Sound_34003585.png"
                posterAlt="Capa do vídeo de demonstração do Motor de Hammond no FluidSound Player"
                buttonLabel="Assistir demonstração do Hammond B-3"
                iframeTitle="Demonstração do Órgão Hammond B-3 no FluidSound Player"
                accent="amber"
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono-tabular text-xs text-amber-400">
                  Órgão Hammond B-3 Integrado · Leslie 122
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-white sm:text-3xl [text-wrap:balance]">
                  91 tonewheels, 9 drawbars físicos e rotor Leslie 122
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  Simulação fiel do clássico eletromecânico pronta para gospel, rock, jazz e blues,
                  com controle direto por drawbars MIDI ou teclado controlador.
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-5 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-white">91 Tonewheels &amp; 9 Drawbars</dt>
                  <dd className="mt-1 leading-relaxed text-slate-400">
                    Combinação harmônica completa de 16&apos; a 1&apos; com resposta orgânica.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Percussion &amp; Key Click</dt>
                  <dd className="mt-1 leading-relaxed text-slate-400">
                    Harmônicos 2nd/3rd configuráveis, decay e ataque mecânico característico.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Vibrato / Chorus &amp; Overdrive</dt>
                  <dd className="mt-1 leading-relaxed text-slate-400">
                    Modos V1, V2, C1, C2 e saturação valvulada com timbre quente.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Leslie 122 via Mod Wheel</dt>
                  <dd className="mt-1 leading-relaxed text-slate-400">
                    Corneta (48/400 RPM) e Tambor (40/340 RPM) com aceleração progressiva.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Recording, Backup & Offline Licensing */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:p-8">
            <p className="font-mono-tabular text-xs text-cyan-300">
              06. Gravador Multipista &amp; Backup Único
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-white">
              Exporte em WAV/MP3 e salve todo o setup em .fluidsound.json
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Grave suas performances direto no app, conte com salvamento automático de cena e
              exporte ou importe toda a sua biblioteca, layers e mapeamentos MIDI em um arquivo único
              de backup.
            </p>
          </article>

          <article className="rounded-xl border border-slate-800/90 bg-[#0B101D] p-6 sm:p-8">
            <p className="font-mono-tabular text-xs text-cyan-300">07. Licença Segura Offline</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-white">
              Ativação por chave sem depender de internet no palco
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Ativação vinculada ao computador com entrega automática via webhook. Depois de ativado,
              o FluidSound funciona 100% offline em igrejas, shows e turnês sem risco de bloqueios.
            </p>
          </article>
        </div>

        {/* Mid-page conversion reminder */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-xl border border-cyan-400/25 bg-[#0B101D] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs text-cyan-300">
              Lançamento Oficial · 14/12 às 20:00 (Horário de Brasília)
            </p>
            <h3 className="mt-1.5 font-display text-lg font-semibold text-white sm:text-2xl">
              Quer garantir a condição especial de lançamento na abertura do grupo?
            </h3>
          </div>
          <a
            href="/obrigado"
            onClick={(e) => {
              e.preventDefault();
              onNavigateObrigado();
            }}
            className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            Entrar no Grupo de Lançamento
          </a>
        </div>
      </section>
    </div>
  );
}
