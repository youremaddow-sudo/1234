import React from 'react';
import { ArrowLeft, ArrowRight, Check, Code2, Layers, LifeBuoy, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TiltCard } from '../components/InteractivePrimitives';
import { useAppContext } from '../context/AppContext';
import { PRICING_TIERS, SERVICES_LIST, SUPPORT_RETAINER } from '../data/portfolio';

export const ServicesPage: React.FC = () => {
  const { lang, t, isRtl, reducedMotion } = useAppContext();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const iconMap: Record<string, React.ReactNode> = {
    mobile: <Smartphone className="h-5 w-5 text-blue-600 dark:text-cyan-400" aria-hidden="true" />,
    web: <Code2 className="h-5 w-5 text-violet-600 dark:text-violet-400" aria-hidden="true" />,
    design: <Layers className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />,
    support: <LifeBuoy className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          {t.services.title}
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t.services.subtitle}
        </p>
      </div>

      {/* 4 Services Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {SERVICES_LIST.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
          >
            <TiltCard className="h-full p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900/5 dark:bg-white/10">
                    {iconMap[service.id]}
                  </div>
                  <span className="font-mono-nums text-xs font-semibold text-slate-400 dark:text-slate-500">
                    {service.number}
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                  {service.title[lang]}
                </h2>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {service.description[lang]}
                </p>
              </div>

              <div className="space-y-3 pt-5 border-t border-slate-900/10 dark:border-slate-100/10">
                <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  {t.services.deliverablesLabel}
                </h3>
                <ul className="space-y-2">
                  {service.deliverables[lang].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Transparent Pricing Tiers */}
      <section id="pricing" className="space-y-8 scroll-mt-24">
        <div className="max-w-3xl space-y-2">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {t.services.pricingTitle}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {t.services.pricingSubtitle}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <TiltCard
                className={`h-full p-7 sm:p-8 flex flex-col justify-between space-y-6 ${
                  tier.recommended ? 'ring-1 ring-blue-500/60 dark:ring-cyan-400/50' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span className="text-slate-500 dark:text-slate-400">{tier.timeline[lang]}</span>
                    {tier.recommended && (
                      <span className="font-semibold text-blue-600 dark:text-cyan-400">
                        {t.services.pricingRecommended}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                      {tier.name[lang]}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t.services.pricingStartingFrom}
                      </span>
                      <span className="font-display font-mono-nums text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                        {tier.price}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {tier.tagline[lang]}
                  </p>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-900/10 dark:border-slate-100/10">
                    {tier.features[lang].map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/request?package=${tier.id}`}
                  className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all whitespace-nowrap ${
                    tier.recommended
                      ? 'bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 text-white shadow-md shadow-blue-600/20 hover:brightness-110'
                      : 'border border-slate-900/15 dark:border-white/15 text-slate-900 dark:text-white hover:border-blue-500/50 hover:bg-blue-600/5'
                  }`}
                >
                  <span>{t.services.pricingCta}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Optional Monthly Care Retainer Strip */}
        <div className="rounded-2xl glass-panel p-6 sm:p-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1 max-w-2xl">
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              {SUPPORT_RETAINER.title[lang]}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {SUPPORT_RETAINER.description[lang]}
            </p>
          </div>
          <div className="flex items-baseline gap-1.5 shrink-0">
            <span className="font-display font-mono-nums text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
              {SUPPORT_RETAINER.price}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {SUPPORT_RETAINER.period[lang]}
            </span>
          </div>
        </div>
      </section>

      {/* Shipping Process */}
      <section className="space-y-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
          {t.services.processTitle}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.processSteps.map((step) => (
            <div key={step.step} className="rounded-2xl glass-panel p-6 space-y-3">
              <span className="font-mono-nums text-xs font-bold text-blue-600 dark:text-cyan-400">
                {step.step}
              </span>
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-3xl glass-panel p-8 sm:p-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
          {t.services.ctaTitle}
        </h2>
        <Link
          to="/request"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 text-sm font-semibold text-white hover:brightness-110 transition-all whitespace-nowrap shrink-0"
        >
          <span>{t.services.ctaButton}</span>
          <ArrowIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
};
