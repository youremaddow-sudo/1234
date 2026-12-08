import React from 'react';
import { motion } from 'motion/react';
import studioTeamImg from '../assets/images/vxcoders_studio_team_1796719141355.jpg';
import { TiltCard } from '../components/InteractivePrimitives';
import { useAppContext } from '../context/AppContext';
import { SKILLS_AND_TOOLS, TEAM_MEMBERS } from '../data/portfolio';

export const AboutPage: React.FC = () => {
  const { lang, t, reducedMotion } = useAppContext();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-20">
      {/* Story Split */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="space-y-3">
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              {t.about.title}
            </h1>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {t.about.subtitle}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-900/10 dark:border-slate-100/10">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.about.storyTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.about.storyParagraph1}
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.about.storyParagraph2}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[300px] overflow-hidden rounded-3xl glass-panel">
            <img
              src={studioTeamImg}
              alt="Vxcoders engineering and design team collaborating"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Core Team */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {t.about.teamTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            {t.about.teamSubtitle}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
            >
              <TiltCard className="h-full p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 font-display text-lg font-bold text-white shadow-md">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-blue-600 dark:text-cyan-400">
                        {member.role[lang]}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {member.bio[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-900/10 dark:border-slate-100/10 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{member.city}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{member.specialty}</span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills & Tools Matrix */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {t.about.skillsTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            {t.about.skillsSubtitle}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS_AND_TOOLS.map((group) => (
            <div key={group.group.en} className="rounded-2xl glass-panel p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                {group.group[lang]}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {group.items.map((tool) => (
                  <li
                    key={tool}
                    className="pb-2 border-b border-slate-900/5 dark:border-white/5 last:border-0 last:pb-0"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
