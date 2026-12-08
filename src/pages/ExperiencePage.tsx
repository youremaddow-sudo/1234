import React, { useState } from 'react';
import { Check, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedCounter } from '../components/InteractivePrimitives';
import { useAppContext } from '../context/AppContext';
import { CITIES_EXPERIENCE, type CityExperience } from '../data/portfolio';

export const ExperiencePage: React.FC = () => {
  const { lang, t, reducedMotion } = useAppContext();
  const [selectedCityId, setSelectedCityId] = useState<CityExperience['id']>('hargeisa');

  const activeCity =
    CITIES_EXPERIENCE.find((c) => c.id === selectedCityId) ?? CITIES_EXPERIENCE[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-14">
      <div className="max-w-3xl space-y-3">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          {t.experience.title}
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.experience.subtitle}
        </p>
      </div>

      {/* Interactive Map + Selected City Dossier */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Interactive Map Card */}
        <div className="lg:col-span-6 rounded-3xl glass-panel p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.experience.mapTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {t.experience.mapInstruction}
            </p>
          </div>

          {/* Stylized Horn of Africa Vector Map */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-950">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full"
              role="img"
              aria-label="Interactive regional map of Jigjiga, Hargeisa, and Mogadishu"
            >
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="45%" r="60%">
                  <stop offset="0%" stopColor="rgba(37, 99, 235, 0.28)" />
                  <stop offset="60%" stopColor="rgba(124, 58, 237, 0.14)" />
                  <stop offset="100%" stopColor="rgba(5, 8, 22, 0)" />
                </radialGradient>
                <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="50%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>

              <rect width="100" height="100" fill="#060b1c" />
              <rect width="100" height="100" fill="url(#mapGlow)" />

              {/* Subtle latitude/longitude grid */}
              {[20, 40, 60, 80].map((pos) => (
                <g key={pos} opacity="0.14">
                  <line x1="0" y1={pos} x2="100" y2={pos} stroke="#94a3b8" strokeWidth="0.25" />
                  <line x1={pos} y1="0" x2={pos} y2="100" stroke="#94a3b8" strokeWidth="0.25" />
                </g>
              ))}

              {/* Simplified Horn of Africa coastal & regional silhouette */}
              <path
                d="M 8 15 L 42 22 L 78 24 L 84 34 L 74 68 L 62 88 L 42 84 L 22 65 L 10 42 Z"
                fill="rgba(30, 41, 59, 0.55)"
                stroke="rgba(148, 163, 184, 0.25)"
                strokeWidth="0.5"
              />

              {/* Connection Arcs between Jigjiga (25,35), Hargeisa (43,31), Mogadishu (67,79) */}
              <path
                d="M 25 35 Q 34 26 43 31"
                fill="none"
                stroke="url(#routeGrad)"
                strokeWidth="0.7"
                strokeDasharray="1.8 1.4"
              />
              <path
                d="M 43 31 Q 61 50 67 79"
                fill="none"
                stroke="url(#routeGrad)"
                strokeWidth="0.7"
                strokeDasharray="1.8 1.4"
              />
              <path
                d="M 25 35 Q 40 60 67 79"
                fill="none"
                stroke="rgba(56, 189, 248, 0.32)"
                strokeWidth="0.5"
                strokeDasharray="1.5 1.8"
              />
            </svg>

            {/* Interactive DOM City Pins positioned accurately over the SVG */}
            {CITIES_EXPERIENCE.map((city) => {
              const isSelected = city.id === selectedCityId;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => setSelectedCityId(city.id)}
                  style={{
                    left: `${city.coordinates.mapX}%`,
                    top: `${city.coordinates.mapY}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/30 scale-105 z-20'
                      : 'bg-slate-900/90 text-slate-200 border border-white/20 hover:border-cyan-400/60 z-10'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{city.name[lang]}</span>
                </button>
              );
            })}
          </div>

          {/* City Selector Tabs */}
          <div className="grid grid-cols-3 gap-2">
            {CITIES_EXPERIENCE.map((city) => {
              const active = city.id === selectedCityId;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => setSelectedCityId(city.id)}
                  className={`rounded-xl px-3 py-2.5 text-center text-xs sm:text-sm font-medium transition-colors whitespace-nowrap truncate ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-900/10 dark:hover:bg-white/10'
                  }`}
                >
                  {city.name[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected City Breakdown */}
        <motion.div
          key={activeCity.id}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-6 rounded-3xl glass-panel p-6 sm:p-8 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
                  {activeCity.region[lang]}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
                  {activeCity.name[lang]}
                </h2>
              </div>
              <span className="font-mono-nums text-xs text-slate-500 dark:text-slate-400">
                {t.experience.sincePrefix} {activeCity.sinceYear}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {activeCity.summary[lang]}
            </p>

            {/* City Counters */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.03] p-4">
                <div className="font-display text-3xl font-bold text-slate-950 dark:text-white">
                  <AnimatedCounter target={activeCity.projectsCount} />
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {t.experience.projectsUnit}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.03] p-4">
                <div className="font-display text-3xl font-bold text-slate-950 dark:text-white">
                  <AnimatedCounter target={activeCity.usersCount} suffix="+" />
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {t.experience.usersUnit}
                </div>
              </div>
            </div>

            {/* Regional Highlights */}
            <div className="space-y-2.5 pt-2">
              <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                {t.experience.highlightsTitle}
              </h3>
              <ul className="space-y-2">
                {activeCity.highlights[lang].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* City Timeline */}
          <div className="space-y-3 pt-4 border-t border-slate-900/10 dark:border-slate-100/10">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              {t.experience.timelineTitle}
            </h3>
            <div className="space-y-3">
              {activeCity.timeline.map((entry, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="font-mono-nums text-xs font-bold text-blue-600 dark:text-cyan-400 pt-0.5 shrink-0">
                    {entry.year}
                  </span>
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {entry.title[lang]}
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {entry.description[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* All 3 Cities Summary Comparison */}
      <div className="grid gap-6 md:grid-cols-3">
        {CITIES_EXPERIENCE.map((city) => (
          <button
            key={city.id}
            type="button"
            onClick={() => setSelectedCityId(city.id)}
            className={`text-start rounded-2xl glass-panel p-6 space-y-3 transition-all ${
              city.id === selectedCityId
                ? 'ring-2 ring-blue-500/60'
                : 'hover:border-blue-500/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {city.name[lang]}
              </span>
              <span className="font-mono-nums text-xs text-slate-500 dark:text-slate-400">
                {city.sinceYear}
              </span>
            </div>
            <p className="text-xs text-blue-600 dark:text-cyan-400 font-medium">
              {city.region[lang]}
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs text-slate-600 dark:text-slate-300 font-mono-nums">
              <span>
                {city.projectsCount} {t.experience.projectsUnit}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {city.usersCount}+ {t.experience.usersUnit}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
