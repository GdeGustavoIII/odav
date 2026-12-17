import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SearchModal } from './SearchModal';
import { SpoilerControl } from './SpoilerControl';

const NAV = [
  { to: '/regioes', label: 'Atlas' },
  { to: '/panteao', label: 'Panteão' },
  { to: '/personagens', label: 'Personagens' },
  { to: '/timeline', label: 'Timeline' },
  { to: '/sessoes', label: 'Sessões' },
  { to: '/homebrew', label: 'Homebrew' },
  { to: '/documentos', label: 'Documentos' },
  { to: '/cookbook', label: 'Cookbook' },
  { to: '/calendario', label: 'Calendário' },
];

export function Layout({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-gold/20 bg-abyss/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5 group">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gold/45 bg-night font-display text-lg text-gold transition group-hover:shadow-glow">
              ♢
            </span>
            <div className="leading-tight whitespace-nowrap">
              <span className="block font-display text-sm font-bold tracking-wider text-parchment group-hover:text-gold transition">
                HUB DE ODAV
              </span>
              <span className="hidden xl:block text-[10px] uppercase tracking-[0.2em] text-gold/70">
                Sobreviventes da Ruptura
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'bg-gold/15 text-gold'
                      : 'text-parchment/75 hover:bg-night hover:text-parchment'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-gold/25 bg-night/90 px-3 py-1.5 text-xs text-parchment/75 transition hover:border-gold/60 hover:text-parchment"
              title="Busca global (Ctrl+K)"
            >
              <span className="text-gold">⌕</span>
              <span className="hidden md:inline">Buscar</span>
              <kbd className="hidden xl:inline whitespace-nowrap rounded border border-gold/20 bg-abyss px-1.5 py-0.5 text-[10px] text-parchment/50">
                Ctrl K
              </kbd>
            </button>

            <SpoilerControl />

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden rounded-lg border border-gold/25 bg-night px-2.5 py-1.5 text-xs text-gold"
              aria-label="Abrir menu"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-gold/15 bg-night px-4 py-3">
            <div className="grid grid-cols-3 gap-2">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg border px-2.5 py-2 text-center text-xs font-medium ${
                      isActive
                        ? 'border-gold bg-gold/15 text-gold'
                        : 'border-gold/15 bg-abyss/60 text-parchment/80'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:py-10">
        {children}
      </main>

      <footer className="border-t border-gold/15 bg-night/60 py-6 text-center text-xs text-parchment/50">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-display tracking-wider text-gold/75">
            ♢ ODAV — OS SOBREVIVENTES DA RUPTURA · ANO 363 d.R.
          </p>
          <p className="font-serif italic">
            &ldquo;O que acontece agora não está nas mãos d&rsquo;O Escritor — está nas suas.&rdquo;
          </p>
        </div>
      </footer>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
