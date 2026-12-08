import React from 'react';

export const AmbientBackground: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Base canvas */}
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#050816] transition-colors duration-300" />

      {/* Slowly flowing blended gradient orbs: deep blue, electric purple, cyan, soft slate */}
      <div
        className="animate-drift-slow absolute -top-36 -left-32 h-[38rem] w-[38rem] rounded-full opacity-25 dark:opacity-35 blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(37, 99, 235, 0.72), rgba(109, 40, 217, 0.4) 55%, transparent 78%)',
        }}
      />
      <div
        className="animate-drift-slow-reverse absolute top-[18%] -right-28 h-[34rem] w-[34rem] rounded-full opacity-20 dark:opacity-30 blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(circle at 60% 40%, rgba(124, 58, 237, 0.68), rgba(6, 182, 212, 0.42) 55%, transparent 78%)',
        }}
      />
      <div
        className="animate-drift-slow absolute -bottom-40 left-[24%] h-[36rem] w-[42rem] rounded-full opacity-20 dark:opacity-25 blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.55), rgba(148, 163, 184, 0.28) 55%, transparent 78%)',
        }}
      />

      {/* Subtle architectural hairline grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
    </div>
  );
};
