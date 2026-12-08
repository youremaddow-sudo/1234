import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { LANGUAGE_OPTIONS } from '../data/i18n';
import { CITIES_EXPERIENCE } from '../data/portfolio';
import { VxcodersLogo } from './VxcodersLogo';

export const Footer: React.FC = () => {
  const { lang, setLang, t } = useAppContext();

  return (
    <footer className="border-t border-slate-900/10 dark:border-slate-100/10 bg-white/50 dark:bg-slate-950/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <VxcodersLogo variant="full" size="md" />
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-xs">
              {t.footer.tagline}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => setLang(option.code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                    lang === option.code
                      ? 'border-blue-500/50 bg-blue-600/10 text-blue-600 dark:text-cyan-300'
                      : 'border-slate-900/10 dark:border-slate-100/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              {t.footer.pagesTitle}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  {t.nav.work}
                </Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  {t.nav.experience}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/services#pricing" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  {t.services.pricingTitle}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors">
                  {t.nav.about}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              {t.footer.citiesTitle}
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {CITIES_EXPERIENCE.map((city) => (
                <li key={city.id}>
                  <Link
                    to="/experience"
                    className="hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                  >
                    {city.name[lang]} · <span className="text-xs opacity-75">{city.region[lang]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
              <a
                href="mailto:museyusuf611@gmail.com"
                className="block hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
              >
                museyusuf611@gmail.com
              </a>
              <a
                href="tel:0939602794"
                dir="ltr"
                className="inline-block font-mono-nums hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
              >
                0939602794
              </a>
            </div>
            <Link
              to="/request"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 dark:bg-white/10 px-4 text-sm font-medium text-white hover:bg-blue-600 dark:hover:bg-blue-600 transition-colors whitespace-nowrap"
            >
              {t.nav.request}
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-900/10 dark:border-slate-100/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>{t.footer.copyright}</p>
          <VxcodersLogo variant="icon" size="sm" />
        </div>
      </div>
    </footer>
  );
};
