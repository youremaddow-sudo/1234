import React from 'react';
import { AppProject } from '../data/portfolio';
import { useAppContext } from '../context/AppContext';

interface AppVisualCardProps {
  app: AppProject;
  className?: string;
}

/**
 * Renders generated product photography if available, or a sleek coded interface
 * mockup with resilient CSS/SVG fallback so no image slot is ever broken.
 */
export const AppVisualCard: React.FC<AppVisualCardProps> = ({ app, className = '' }) => {
  const { lang } = useAppContext();

  if (app.image) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={app.image}
          alt={app.title[lang]}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${app.accentGradient} p-6 ${className}`}
    >
      <div className="w-full max-w-[260px] rounded-2xl border border-white/20 bg-slate-950/85 p-4 text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="text-xs font-semibold tracking-wide text-cyan-300">{app.city}</span>
          <span className="font-mono-nums text-[11px] text-slate-400">{app.year}</span>
        </div>
        <div className="mt-3 space-y-2">
          <p className="font-display text-sm font-semibold leading-snug">{app.title[lang]}</p>
          <div className="space-y-1.5 pt-1">
            <div className="h-2 w-5/6 rounded-full bg-white/15" />
            <div className="h-2 w-2/3 rounded-full bg-white/10" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-[10px] text-slate-400">{app.platforms[0]}</div>
              <div className="font-mono-nums text-xs font-semibold text-cyan-300">
                {app.metrics[0]?.value}
              </div>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-[10px] text-slate-400">{app.metrics[1]?.label[lang]}</div>
              <div className="font-mono-nums text-xs font-semibold text-violet-300">
                {app.metrics[1]?.value}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ScreenPreviewProps {
  type: 'dashboard' | 'mobile' | 'analytics';
  title: string;
  caption: string;
  app: AppProject;
}

export const ScreenPreviewFrame: React.FC<ScreenPreviewProps> = ({
  type,
  title,
  caption,
  app,
}) => {
  return (
    <div className="rounded-2xl glass-panel p-5 space-y-4">
      <div className="rounded-xl border border-slate-900/10 dark:border-white/10 bg-slate-950 p-4 text-slate-100">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-cyan-400">{title}</span>
          </div>
          <span className="font-mono-nums text-[11px] text-slate-400">{app.platforms.join(' · ')}</span>
        </div>

        {type === 'mobile' && (
          <div className="mx-auto max-w-[230px] rounded-2xl border border-white/15 bg-slate-900 p-3.5 space-y-3">
            <div className="h-2.5 w-16 mx-auto rounded-full bg-slate-700" />
            <div className={`h-20 rounded-xl bg-gradient-to-r ${app.accentGradient} p-3 flex flex-col justify-between`}>
              <span className="text-[10px] font-medium text-white/80">{app.city}</span>
              <span className="font-mono-nums text-sm font-bold text-white">{app.metrics[0]?.value}</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-2 text-[11px]">
                <span className="text-slate-300 truncate">{app.metrics[1]?.label.en}</span>
                <span className="font-mono-nums text-cyan-300">{app.metrics[1]?.value}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-2 text-[11px]">
                <span className="text-slate-300 truncate">{app.metrics[2]?.label.en}</span>
                <span className="font-mono-nums text-violet-300">{app.metrics[2]?.value}</span>
              </div>
            </div>
          </div>
        )}

        {type === 'dashboard' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {app.metrics.map((m, idx) => (
                <div key={idx} className="rounded-lg bg-white/5 p-2.5">
                  <div className="font-mono-nums text-sm font-bold text-white">{m.value}</div>
                  <div className="text-[10px] text-slate-400 truncate">{m.label.en}</div>
                </div>
              ))}
            </div>
            <div className="h-24 rounded-lg bg-white/5 p-3 flex items-end gap-2">
              {[42, 68, 54, 82, 76, 94, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-cyan-400"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {type === 'analytics' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Performance & Adoption</span>
              <span className="font-mono-nums text-xs text-cyan-400">{app.metrics[0]?.value}</span>
            </div>
            <div className="space-y-2">
              {[86, 72, 94].map((pct, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${app.accentGradient}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div>
        <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">{title}</h4>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{caption}</p>
      </div>
    </div>
  );
};
