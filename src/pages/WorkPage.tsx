import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3 } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AppVisualCard } from '../components/AppVisualCard';
import { TiltCard } from '../components/InteractivePrimitives';
import { useAppContext } from '../context/AppContext';
import { APPS_DATA, type AppCategoryId } from '../data/portfolio';

type FilterId = 'all' | AppCategoryId;

export const WorkPage: React.FC = () => {
  const { lang, t, isRtl, reducedMotion } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<FilterId>('all');
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const categories: { id: FilterId; label: string }[] = [
    { id: 'all', label: t.work.categories.all },
    { id: 'student', label: t.work.categories.student },
    { id: 'gym', label: t.work.categories.gym },
    { id: 'attendance', label: t.work.categories.attendance },
    { id: 'hospitality', label: t.work.categories.hospitality },
    { id: 'more', label: t.work.categories.more },
  ];

  const filteredApps = useMemo(() => {
    if (selectedCategory === 'all') return APPS_DATA;
    return APPS_DATA.filter((app) => app.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-10">
      {/* Page Header */}
      <div className="max-w-3xl space-y-3">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          {t.work.title}
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.work.subtitle}
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter applications by category"
        className="flex flex-wrap items-center gap-2 rounded-2xl glass-panel p-2"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/5 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredApps.length === 0 ? (
        <div className="rounded-2xl glass-panel p-12 text-center text-sm text-slate-600 dark:text-slate-400">
          {t.work.emptyState}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app, index) => (
            <motion.div
              key={app.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <Link
                to={`/work/${app.slug}`}
                className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-blue-500"
              >
                <TiltCard className="h-full flex flex-col">
                  <AppVisualCard app={app} className="aspect-[4/3] w-full" />
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{t.work.categories[app.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-nums">{app.year}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`inline-flex items-center gap-1 font-medium ${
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

                      <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                        {app.title[lang]}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {app.summary[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-900/10 dark:border-slate-100/10 text-xs">
                      <span className="text-slate-500 dark:text-slate-400">
                        {app.city} · <span className="font-mono-nums">{app.usersCount}+</span> {t.work.usersLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-cyan-400 whitespace-nowrap">
                        <span>{t.work.viewDetails}</span>
                        <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
