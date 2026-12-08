import React, { useEffect, useRef, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { LANGUAGE_OPTIONS } from '../data/i18n';
import { VxcodersLogo } from './VxcodersLogo';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, lang, setLang, t } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setLangMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/work', label: t.nav.work },
    { to: '/experience', label: t.nav.experience },
    { to: '/services', label: t.nav.services },
    { to: '/about', label: t.nav.about },
  ];

  const currentLangOption = LANGUAGE_OPTIONS.find((item) => item.code === lang) ?? LANGUAGE_OPTIONS[0];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 dark:border-slate-100/10 bg-white/80 dark:bg-[#050816]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Lockup */}
        <Link
          to="/"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-md"
          aria-label="Vxcoders Home"
        >
          <VxcodersLogo variant="full" size="md" />
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 ${
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language / Theme controls & Primary Action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Language Switcher */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-label="Select language"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-900/10 dark:border-slate-100/15 bg-slate-100/80 dark:bg-slate-900/70 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
              <span>{currentLangOption.native}</span>
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                className="absolute end-0 mt-2 w-40 rounded-xl glass-panel-strong shadow-xl py-1.5 z-50"
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setLang(option.code);
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-start text-sm transition-colors ${
                      lang === option.code
                        ? 'bg-blue-600/10 text-blue-600 dark:text-cyan-300 font-semibold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="font-mono-nums text-xs opacity-70">{option.native}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.theme.toggleLabel}
            title={theme === 'dark' ? t.theme.light : t.theme.dark}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-900/10 dark:border-slate-100/15 bg-slate-100/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
          </button>

          {/* Primary Action CTA */}
          <Link
            to="/request"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-4 text-sm font-semibold text-white shadow-sm hover:brightness-110 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            {t.nav.request}
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-900/10 dark:border-slate-100/15 text-slate-700 dark:text-slate-200 shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-900/10 dark:border-slate-100/10 bg-white/95 dark:bg-[#050816]/95 backdrop-blur-xl px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-600/10 text-blue-600 dark:text-cyan-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-900/10 dark:border-slate-100/10">
            <Link
              to="/request"
              className="flex h-11 w-full items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-4 text-sm font-semibold text-white"
            >
              {t.nav.request}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
