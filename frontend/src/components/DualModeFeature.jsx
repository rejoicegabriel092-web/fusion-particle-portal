import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const CLIENT_POWERS = [
  { icon: 'PlusCircle', label: 'Post micro-gigs in under 60 seconds' },
  { icon: 'Users', label: 'Browse verified campus talent' },
  { icon: 'Star', label: 'Rate and approve deliverables' },
  { icon: 'ShieldCheck', label: 'Escrow-protected milestone payments' },
  { icon: 'BarChart2', label: 'Track gig progress in real time' },
  { icon: 'MessageSquare', label: 'Direct encrypted in-app messaging' },
];

const FREELANCER_POWERS = [
  { icon: 'Zap', label: 'Claim gigs that match your skills' },
  { icon: 'DollarSign', label: 'Instant payout on gig approval' },
  { icon: 'Award', label: 'Build a verified campus portfolio' },
  { icon: 'Clock', label: 'Flexible hours, zero commute required' },
  { icon: 'TrendingUp', label: 'Grow your on-campus reputation score' },
  { icon: 'Bell', label: 'Smart alerts for new opportunities' },
];

const TRUST_BADGES = [
  { icon: 'Shield', label: '256-bit Encrypted' },
  { icon: 'Globe', label: 'Campus Verified' },
  { icon: 'Lock', label: 'Escrow Protected' },
];

function PowerItem({ iconName, label, active }) {
  const IconComp = Icons[iconName] || Icons.HelpCircle;
  return (
    <motion.div
      layout
      animate={{
        opacity: active ? 1 : 0.35,
      }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 border transition-colors duration-300 ${
        active
          ? 'bg-blue-500/10 border-blue-500/25'
          : 'bg-white/4 border-white/8'
      }`}
    >
      <IconComp
        size={15}
        className={`shrink-0 transition-colors duration-300 ${
          active ? 'text-blue-400' : 'text-white/28'
        }`}
      />
      <span
        className={`text-sm font-medium leading-snug transition-colors duration-300 ${
          active ? 'text-blue-200' : 'text-white/35'
        }`}
      >
        {label}
      </span>
    </motion.div>
  );
}

function PanelContent({ mode, isActive, powers, title, modeLabel, description, ctaLabel }) {
  const iconName = mode === 'client' ? 'Crosshair' : 'Briefcase';
  const IconComp = Icons[iconName] || Icons.HelpCircle;

  return (
    <div className="relative flex flex-col h-full p-8 md:p-10 lg:p-12">
      {isActive && (
        <motion.div
          layoutId="panelHighlight"
          className="absolute inset-0 pointer-events-none rounded-none"
          style={{background: undefined}}
          transition={{ duration: 0.32, ease: 'easeOut' }}
        />
      )}

      <motion.div
        animate={{ opacity: isActive ? 1 : 0.4, scale: isActive ? 1 : 0.97 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex flex-col gap-7 h-full"
      >
        <div className="flex flex-col gap-5">
          <div
            className={`inline-flex items-center justify-center w-13 h-13 rounded-2xl border transition-all duration-300 self-start ${
              isActive
                ? 'bg-blue-500/15 border-blue-500/30 shadow-[0_0_20px_rgba(46,91,255,0.25)]'
                : 'bg-white/5 border-white/10'
            }`}
          >
            <IconComp
              size={22}
              className={`transition-colors duration-300 ${
                isActive ? 'text-blue-400' : 'text-white/25'
              }`}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <p
              className={`text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-300 ${
                isActive ? 'text-blue-400' : 'text-white/25'
              }`}
            >
              {modeLabel}
            </p>
            <h3
              className={`text-2xl md:text-3xl font-bold tracking-tight leading-tight transition-colors duration-300 ${
                isActive ? 'text-white' : 'text-white/30'
              }`}
            >
              {title}
            </h3>
            <p
              className={`text-sm leading-relaxed transition-colors duration-300 ${
                isActive ? 'text-white/55' : 'text-white/22'
              }`}
            >
              {description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 flex-1">
          {powers.map((power) => (
            <PowerItem
              key={power.label}
              iconName={power.icon}
              label={power.label}
              active={isActive}
            />
          ))}
        </div>

        <motion.button
          whileHover={isActive ? { scale: 1.015, y: -1 } : {}}
          whileTap={isActive ? { scale: 0.985 } : {}}
          transition={{ duration: 0.12 }}
          disabled={!isActive}
          aria-disabled={!isActive}
          className={`w-full py-4 px-8 rounded-2xl text-sm font-semibold tracking-wide transition-all duration-300 ${
            isActive
              ? 'bg-blue-500 text-white shadow-[0_4px_32px_rgba(46,91,255,0.42)] hover:bg-blue-400 cursor-pointer'
              : 'bg-white/5 text-white/20 cursor-default'
          }`}
        >
          {ctaLabel}
        </motion.button>
      </motion.div>
    </div>
  );
}

export default function DualModeFeature() {
  const [activeMode, setActiveMode] = useState('client');
  const isClient = activeMode === 'client';

  const RefreshIcon = Icons.RefreshCw || Icons.HelpCircle;

  return (
    <section className="relative overflow-x-hidden w-full py-24 md:py-32 px-4 md:px-8 bg-[#0A0A0A]">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 left-[15%] w-[360px] h-[260px] bg-blue-500/4 rounded-full blur-[90px]" />
        <div className="absolute top-20 right-[10%] w-[280px] h-[280px] bg-indigo-500/3 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <div className="text-center mb-14 md:mb-16 flex flex-col items-center gap-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.36, ease: 'easeOut' }}
            className="text-blue-400 text-xs font-semibold tracking-[0.22em] uppercase"
          >
            Your Role. Your Rules.
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.07 }}
            className="text-white font-bold text-4xl md:text-5xl tracking-tight leading-tight max-w-2xl"
          >
            One platform,{' '}
            <span className="text-blue-400">two modes of power.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.36, ease: 'easeOut', delay: 0.13 }}
            className="text-white/45 text-base md:text-lg max-w-lg leading-relaxed"
          >
            Command gigs as a client or complete them as a freelancer — switch roles anytime within the same account.
          </motion.p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="relative flex items-center bg-[#181828] border border-blue-500/18 rounded-full p-1.5 shadow-[0_0_36px_rgba(46,91,255,0.12)]">
            <motion.div
              className="absolute top-1.5 bottom-1.5 rounded-full bg-blue-500 shadow-[0_2px_16px_rgba(46,91,255,0.5)]"
              initial={false}
              animate={{
                left: isClient ? '6px' : '50%',
                right: isClient ? '50%' : '6px',
              }}
              transition={{ type: 'spring', stiffness: 440, damping: 38 }}
            />
            <button
              onClick={() => setActiveMode('client')}
              aria-pressed={isClient}
              className={`relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 select-none ${
                isClient ? 'text-white' : 'text-white/38 hover:text-white/60'
              }`}
            >
              <Icons.Crosshair size={13} />
              Mission Command
            </button>
            <button
              onClick={() => setActiveMode('freelancer')}
              aria-pressed={!isClient}
              className={`relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 select-none ${
                !isClient ? 'text-white' : 'text-white/38 hover:text-white/60'
              }`}
            >
              <Icons.Briefcase size={13} />
              Operative
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.48, ease: 'easeOut', delay: 0.1 }}
          className="relative rounded-2xl border border-blue-500/20 bg-[#181828]/80 backdrop-blur-xl shadow-[0_8px_80px_rgba(46,91,255,0.14)] overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-gradient-to-br from-blue-500/4 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2">
            <motion.div
              animate={{
                opacity: isClient ? 1 : 0.5,
              }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative md:border-r border-b md:border-b-0 border-white/8"
            >
              {isClient && (
                <motion.div
                  layoutId="activePanel"
                  className="absolute inset-0 bg-blue-500/5 pointer-events-none"
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                />
              )}
              <PanelContent
                mode="client"
                isActive={isClient}
                powers={CLIENT_POWERS}
                title="Mission Command"
                modeLabel="Mode 01 — Client"
                description="Post gigs, set budgets, review deliverables, and build your campus team on demand — all in one command center."
                ctaLabel="Post Your First Gig"
              />
            </motion.div>

            <motion.div
              animate={{
                opacity: !isClient ? 1 : 0.5,
              }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative"
            >
              {!isClient && (
                <motion.div
                  layoutId="activePanel"
                  className="absolute inset-0 bg-blue-500/5 pointer-events-none"
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                />
              )}
              <PanelContent
                mode="freelancer"
                isActive={!isClient}
                powers={FREELANCER_POWERS}
                title="Operative"
                modeLabel="Mode 02 — Freelancer"
                description="Claim campus gigs that match your skill set, deliver quality work, and earn real income between classes."
                ctaLabel="Browse Open Gigs"
              />
            </motion.div>
          </div>

          <div className="relative z-10 border-t border-white/8 px-8 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <RefreshIcon size={13} className="text-blue-400 shrink-0" />
              <span className="text-xs text-white/36">
                Switch roles anytime — your history and earnings stay intact.
              </span>
            </div>
            <div className="flex items-center gap-5 flex-wrap justify-center sm:justify-end">
              {TRUST_BADGES.map((badge) => {
                const BadgeIcon = Icons[badge.icon] || Icons.HelpCircle;
                return (
                  <div key={badge.label} className="flex items-center gap-1.5">
                    <BadgeIcon size={12} className="text-blue-400" />
                    <span className="text-xs text-white/34">{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
