import React, { Suspense, lazy } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3 } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import universityHelperImg from '../assets/images/app_university_helper_1796719139194.jpg';
import { AppVisualCard } from '../components/AppVisualCard';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { AnimatedCounter, TiltCard } from '../components/InteractivePrimitives';
import { useAppContext } from '../context/AppContext';
import { APPS_DATA, STUDIO_STATS } from '../data/portfolio';

const HeroScene3D = lazy(() =>
  import('../components/HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

export const HomePage: React.FC = () => {
  const { lang, t, isRtl, reducedMotion } = useAppContext();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const featuredApps = APPS_DATA.filter((app) => app.featured);

  const { scrollY } = useScroll();
  const heroParallaxY = useTransform(scrollY, [0, 500], [0, reducedMotion ? 0 : -28]);

  const statsItems = [
    { value: STUDIO_STATS.appsBuilt, suffix: '+', label: t.home.stats.built },
    { value: STUDIO_STATS.stillRunning, suffix: '', label: t.home.stats.running },
    { value: STUDIO_STATS.activeUsers, suffix: '+', label: t.home.stats.users },
    { value: STUDIO_STATS.citiesServed, suffix: '', label: t.home.stats.cities },
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Split-Screen Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-6 space-y-7">
            <p className="text-xs font-semibold tracking-wide text-blue-600 dark:text-cyan-400">
              {t.home.kicker}
            </p>
            <h1
              className="font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {t.home.headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.home.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/request"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:brightness-110 transition-all duration-150 whitespace-nowrap"
              >
                <span>{t.home.ctaPrimary}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/work"
                className="inline-flex h-12 items-center justify-center rounded-xl glass-panel px-6 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/40 transition-colors whitespace-nowrap"
              >
                {t.home.ctaSecondary}
              </Link>
            </div>
          </div>

          {/* Right Interactive 3D Showcase */}
          <motion.div style={{ y: heroParallaxY }} className="lg:col-span-6 space-y-2">
            <ErrorBoundary
              fallback={
                <div className="relative flex h-[420px] lg:h-[520px] w-full items-center justify-center rounded-3xl glass-panel overflow-hidden p-8">
                  <img
                    src={universityHelperImg}
                    alt="Vxcoders mobile and web application showcase"
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-2xl object-cover"
                  />
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="relative flex h-[420px] sm:h-[480px] lg:h-[540px] w-full items-center justify-center rounded-3xl glass-panel overflow-hidden p-8">
                    <img
                      src={universityHelperImg}
                      alt="Vxcoders mobile and web application showcase"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-2xl object-cover opacity-80"
                    />
                  </div>
                }
              >
                <HeroScene3D />
              </Suspense>
            </ErrorBoundary>
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              {t.home.interactiveHint}
            </p>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Animated Stats Row */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {statsItems.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-2xl glass-panel px-6 py-6"
            >
              <div className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Applications */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              {t.home.featuredTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              {t.home.featuredSubtitle}
            </p>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0"
          >
            <span>{t.home.viewAllWork}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredApps.map((app, index) => (
            <motion.div
              key={app.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <Link to={`/work/${app.slug}`} className="group block h-full focus-visible:outline-2 focus-visible:outline-blue-500 rounded-2xl">
                <TiltCard className="h-full flex flex-col">
                  <AppVisualCard app={app} className="aspect-[16/10] w-full" />
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span>{t.work.categories[app.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.city}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          {app.status === 'live' ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Clock3 className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                          )}
                          {app.status === 'live' ? t.work.statusLive : t.work.statusDev}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                        {app.title[lang]}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {app.summary[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-900/10 dark:border-slate-100/10 text-xs">
                      <span className="font-mono-nums text-slate-600 dark:text-slate-400">
                        {app.usersCount}+ {t.work.usersLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-blue-600 dark:text-cyan-400">
                        <span>{t.work.viewDetails}</span>
                        <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom Call To Action */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl glass-panel p-8 sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-blue-600/25 via-violet-600/20 to-cyan-400/20 blur-2xl"
          />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <h2
                className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {t.home.ctaBandTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {t.home.ctaBandBody}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/services#pricing"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-900/15 dark:border-white/15 px-6 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/40 transition-colors whitespace-nowrap"
              >
                {t.services.pricingTitle}
              </Link>
              <Link
                to="/request"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-7 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:brightness-110 transition-all whitespace-nowrap"
              >
                <span>{t.home.ctaBandButton}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
