import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onNavigateObrigado: () => void;
}

export function Navbar({ onNavigateObrigado }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#demonstracao', label: 'Demonstração' },
    { href: '#recursos', label: 'Recursos' },
    { href: '#sintetizador', label: 'Model Pro' },
    { href: '#hammond', label: 'Hammond B-3' },
    { href: '#lancamento', label: 'Lançamento' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070A12]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#topo"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          FluidSound
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-cyan-300 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile/tablet menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/obrigado"
            onClick={(e) => {
              e.preventDefault();
              onNavigateObrigado();
            }}
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-cyan-400 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-300 active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Entrar no Grupo
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800/80 bg-[#0B101D] px-4 py-4 lg:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/60 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
