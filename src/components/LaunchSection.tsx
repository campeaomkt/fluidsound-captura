import { CalendarPlus } from 'lucide-react';
import { useEffect, useState } from 'react';

// 14/12/2026 20:00:00 Horário de Brasília (UTC-3)
const LAUNCH_TARGET_MS = new Date('2026-12-14T20:00:00-03:00').getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function getTimeRemaining(): TimeRemaining {
  const diff = LAUNCH_TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isLive: false };
}

export function downloadLaunchCalendarReminder(): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FluidSound Player//Lancamento Oficial//PT-BR',
    'BEGIN:VEVENT',
    'UID:fluidsound-launch-20261214@fluidsound.app',
    'DTSTAMP:20261212T120000Z',
    'DTSTART:20261214T230000Z',
    'DTEND:20261215T000000Z',
    'SUMMARY:Lançamento Oficial FluidSound Player (20h Horário de Brasília)',
    'DESCRIPTION:Abertura do Grupo de Lançamento do FluidSound Player com demonstração dos timbres e condição de fundador.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'lancamento-fluidsound-14-12.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function LaunchSection({ onNavigateObrigado }: { onNavigateObrigado: () => void }) {
  const [countdown, setCountdown] = useState<TimeRemaining>(getTimeRemaining);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'Dias', value: countdown.days },
    { label: 'Horas', value: countdown.hours },
    { label: 'Minutos', value: countdown.minutes },
    { label: 'Segundos', value: countdown.seconds },
  ];

  return (
    <section id="lancamento" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0B101D]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Visual Column */}
          <div className="relative min-h-64 bg-[#070A12] lg:col-span-5">
            {!heroImgFailed ? (
              <img
                src="/assets/aistudio/FLUIDSOUND__Sintetizador_Neon_Azul_bdd8a215.png"
                alt="Identidade visual do FluidSound Player com teclado e medidores de áudio em azul"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-64 items-center justify-center p-8 text-center">
                <p className="font-display text-2xl font-bold text-cyan-300">FLUIDSOUND PLAYER</p>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B101D] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B101D]/90"
              aria-hidden="true"
            />
          </div>

          {/* Right Launch Offer & Countdown */}
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <p className="font-mono-tabular text-[11px] sm:text-xs text-cyan-300">
                14 de Dezembro · 20:00 Horário de Brasília
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Entre no Grupo VIP de Lançamento
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                O acesso oficial e a condição exclusiva de lançamento serão liberados primeiro dentro
                do grupo no dia 14/12 às 20h00 (BRT). Garanta sua vaga antes da abertura.
              </p>

              {/* Countdown Grid */}
              <div className="mt-6">
                {countdown.isLive ? (
                  <p className="font-display text-lg font-semibold text-cyan-300">
                    O lançamento oficial começou — acesse o grupo agora.
                  </p>
                ) : (
                  <div className="grid grid-cols-4 gap-2.5 sm:max-w-md sm:gap-3">
                    {units.map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-lg border border-slate-800 bg-[#070A12] px-3 py-3 text-center"
                      >
                        <div className="font-mono-tabular text-2xl font-semibold text-white sm:text-3xl">
                          {String(unit.value).padStart(2, '0')}
                        </div>
                        <div className="mt-1 text-[11px] font-medium text-slate-400">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Concrete Group Benefits */}
              <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-6 text-sm text-slate-300">
                <li>01. Link prioritário com condição especial de fundador às 20:00 BRT.</li>
                <li>02. Demonstração ao vivo de .SF2, .NPNO, .NSMP4, Hammond B-3 e Model Pro.</li>
                <li>03. Orientações diretas de instalação para Windows, Mac e plugins VST3/CLAP.</li>
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/obrigado"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateObrigado();
                }}
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-cyan-400 px-6 py-3 text-sm sm:text-base font-semibold text-slate-950 transition-colors hover:bg-cyan-300 active:scale-[0.99] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-300"
              >
                Entrar no Grupo de Lançamento
              </a>

              <button
                type="button"
                onClick={downloadLaunchCalendarReminder}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#070A12] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <CalendarPlus className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>Salvar lembrete (14/12 · 20h)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
