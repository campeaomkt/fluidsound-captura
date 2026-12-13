import { Play } from 'lucide-react';
import { useState } from 'react';

interface DemoVideoPlayerProps {
  youtubeId?: string;
  posterSrc?: string;
  posterAlt?: string;
  buttonLabel?: string;
  iframeTitle?: string;
  accent?: 'cyan' | 'amber';
}

export function DemoVideoPlayer({
  youtubeId = 'jNcZQZ6DTwg',
  posterSrc = '/assets/aistudio/Baixe_Timbres_Nord_no_Fluid_Sound_520e3a24.png',
  posterAlt = 'Capa do vídeo de demonstração do FluidSound Player',
  buttonLabel = 'Assistir vídeo de demonstração',
  iframeTitle = 'Vídeo de demonstração do FluidSound Player',
  accent = 'cyan',
}: DemoVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const isAmber = accent === 'amber';
  const playBtnBg = isAmber
    ? 'bg-amber-400 text-slate-950 shadow-amber-500/25'
    : 'bg-cyan-400 text-slate-950 shadow-cyan-500/25';
  const borderAccent = isAmber ? 'border-amber-500/30' : 'border-slate-800';
  const focusAccent = isAmber ? 'focus-visible:outline-amber-400' : 'focus-visible:outline-cyan-400';

  const embedUrl = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;

  return (
    <div className="w-full">
      <div
        className={`relative overflow-hidden rounded-xl border ${borderAccent} bg-[#0B101D] shadow-2xl shadow-black/60`}
      >
        <div className="relative aspect-video w-full overflow-hidden bg-[#070A12]">
          {isPlaying ? (
            <iframe
              src={embedUrl}
              title={iframeTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <>
              {!posterFailed ? (
                <img
                  src={posterSrc}
                  alt={posterAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPosterFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B101D] via-[#0F172A] to-[#070A12] p-6 text-center">
                  <p className="font-display text-xl font-semibold text-white">{iframeTitle}</p>
                </div>
              )}

              {/* Measured contrast scrim */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A12]/80 via-[#070A12]/25 to-[#070A12]/20"
                aria-hidden="true"
              />

              {/* Centered Play Overlay */}
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={buttonLabel}
                className={`group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/20 transition-colors hover:bg-black/10 cursor-pointer focus-visible:outline-2 ${focusAccent}`}
              >
                <span
                  className={`flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full shadow-xl transition-transform duration-200 group-hover:scale-105 ${playBtnBg}`}
                >
                  <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-current" />
                </span>
                <span className="rounded-lg bg-[#070A12]/85 px-4 py-2 text-xs sm:text-sm font-medium text-slate-100 backdrop-blur-sm">
                  {buttonLabel}
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
