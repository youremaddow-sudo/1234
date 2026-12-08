import React from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock3 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { AppVisualCard, ScreenPreviewFrame } from '../components/AppVisualCard';
import { useAppContext } from '../context/AppContext';
import { APPS_DATA } from '../data/portfolio';

export const AppDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, isRtl } = useAppContext();
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;

  const app = APPS_DATA.find((item) => item.slug === slug);

  if (!app) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-5">
        <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white">
          {t.details.notFoundTitle}
        </h1>
        <p className="text-slate-600 dark:text-slate-400">{t.details.notFoundBody}</p>
        <Link
          to="/work"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.details.backToWork}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-16">
      <div>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.details.backToWork}</span>
        </Link>
      </div>

      {/* Hero Split */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{t.work.categories[app.category]}</span>
              <span aria-hidden="true">·</span>
              <span>{app.city}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-nums">{app.year}</span>
              <span aria-hidden="true">·</span>
              <span
                className={`inline-flex items-center gap-1 font-semibold ${
                  app.status === 'live'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {app.status === 'live' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {app.status === 'live' ? t.work.statusLive : t.work.statusDev}
              </span>
            </div>

            <h1
              className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {app.title[lang]}
            </h1>

            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {app.summary[lang]}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {app.metrics.map((metric, idx) => (
              <div key={idx} className="rounded-2xl glass-panel p-4">
                <div className="font-mono-nums text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {metric.label[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <AppVisualCard
            app={app}
            className="h-full min-h-[300px] w-full rounded-3xl border border-slate-900/10 dark:border-slate-100/10"
          />
        </div>
      </div>

      {/* Problem & Solution */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl glass-panel p-7 space-y-3">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {t.details.problemTitle}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {app.problem[lang]}
          </p>
        </section>

        <section className="rounded-2xl glass-panel p-7 space-y-3">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {t.details.solutionTitle}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {app.solution[lang]}
          </p>
        </section>
      </div>

      {/* Features & Architecture Specs */}
      <div className="grid gap-8 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-2xl glass-panel p-7 space-y-5">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {t.details.featuresTitle}
          </h2>
          <ul className="space-y-3.5">
            {app.features[lang].map((feat, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-600/15 text-blue-600 dark:text-cyan-400">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside className="lg:col-span-5 rounded-2xl glass-panel p-7 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              {t.details.platforms}
            </h3>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {app.platforms.join(' · ')}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-900/10 dark:border-slate-100/10">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              {t.details.techStack}
            </h3>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {app.stack.join(' · ')}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-900/10 dark:border-slate-100/10">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              {t.details.cityLabel}
            </h3>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {app.city}
            </p>
          </div>

          <div className="pt-2">
            <Link
              to="/request"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-5 text-sm font-semibold text-white hover:brightness-110 transition-all"
            >
              <span>{t.details.requestSimilar}</span>
              <ForwardIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>

      {/* Interface Previews / Screenshots */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
          {t.details.screensTitle}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {app.screens.map((screen, idx) => (
            <ScreenPreviewFrame
              key={idx}
              type={screen.previewType}
              title={screen.title[lang]}
              caption={screen.caption[lang]}
              app={app}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
