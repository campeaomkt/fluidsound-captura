import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LAUNCH_GROUP_URL } from '../config';

interface ObrigadoPageProps {
  onBackHome: () => void;
}

const REDIRECT_SECONDS = 3;

export function ObrigadoPage({ onBackHome }: ObrigadoPageProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(REDIRECT_SECONDS);
  const [redirectTriggered, setRedirectTriggered] = useState<boolean>(false);

  useEffect(() => {
    document.title = 'Redirecionando para o Grupo VIP — FluidSound Player';

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setRedirectTriggered(true);
          try {
            window.location.assign(LAUNCH_GROUP_URL);
          } catch {
            // Fallback handled by manual button below
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(timer);
      document.title = 'FluidSound Player — Lançamento Oficial 14/12 às 20h BRT';
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#070A12] px-4 py-12 text-slate-100">
      <div className="w-full max-w-lg rounded-xl border border-slate-800 bg-[#0B101D] p-6 sm:p-10 text-center shadow-2xl shadow-black/60">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
          <CheckCircle2 className="h-7 w-7" />
        </div>

        <p className="mt-5 font-mono-tabular text-xs font-medium text-cyan-300">
          Lançamento 14/12 às 20:00 BRT · Grupo VIP WhatsApp
        </p>

        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
          Tudo certo! Redirecionando para o Grupo de Lançamento
        </h1>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
          {redirectTriggered
            ? 'Se o WhatsApp não abriu automaticamente, toque no botão abaixo para entrar agora:'
            : 'Você será encaminhado automaticamente para o grupo oficial do WhatsApp em:'}
        </p>

        {/* 3-second countdown display */}
        <div className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-xl border border-cyan-400/40 bg-[#070A12]">
          <span className="font-mono-tabular text-4xl font-bold text-cyan-300">
            {secondsLeft}s
          </span>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <a
            href={LAUNCH_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-300"
          >
            <span>Entrar no Grupo Agora</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#070A12] px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span>Voltar para a página do FluidSound</span>
          </button>
        </div>
      </div>
    </div>
  );
}
