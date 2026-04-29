import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const featureVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.38,
      ease: 'easeOut',
    },
  }),
};

const features = [
  {
    id: 'fee',
    icon: 'Percent',
    label: 'Platform Fee',
    value: '10%',
    valueColor: 'text-[#2E5BFF]',
    description: 'Transparent, flat commission on every completed gig. No hidden charges, ever.',
    badge: 'No Hidden Fees',
    badgeBg: 'bg-[#2E5BFF]/15',
    badgeText: 'text-[#2E5BFF]',
    accentGlow: 'shadow-[0_0_24px_0_rgba(46,91,255,0.18)]',
  },
  {
    id: 'verified',
    icon: 'BadgeCheck',
    label: 'Verified Student Badge',
    value: 'ID Verified',
    valueColor: 'text-emerald-400',
    description: 'Every user on CampusGig is verified with their university email and student ID.',
    badge: 'Trusted Network',
    badgeBg: 'bg-emerald-500/12',
    badgeText: 'text-emerald-400',
    accentGlow: 'shadow-[0_0_24px_0_rgba(52,211,153,0.15)]',
  },
  {
    id: 'payment',
    icon: 'Lock',
    label: 'Secured by Paystack',
    value: 'PCI DSS',
    valueColor: 'text-sky-400',
    description: 'All transactions are encrypted and processed through Paystack secure payment rails.',
    badge: 'Bank-Grade Security',
    badgeBg: 'bg-sky-500/12',
    badgeText: 'text-sky-400',
    accentGlow: 'shadow-[0_0_24px_0_rgba(56,189,248,0.15)]',
  },
];

function FeatureCard({ feature, index }) {
  const IconComponent = Icons[feature.icon] || Icons.HelpCircle;
  const CheckIcon = Icons.CheckCircle2;
  const ShieldIcon = Icons.ShieldCheck;

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={featureVariants}
      className={`flex-1 min-w-0 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm p-6 flex flex-col gap-4 ${
        feature.accentGlow
      } transition-shadow duration-300 hover:border-white/14`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center shrink-0">
            <IconComponent className="w-5 h-5 text-white/70" strokeWidth={1.6} />
          </div>
          <span className="text-xs font-medium tracking-widest uppercase text-white/40 font-inter">
            {feature.label}
          </span>
        </div>
        {feature.id === 'verified' && (
          <CheckIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2} />
        )}
        {feature.id === 'payment' && (
          <ShieldIcon className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" strokeWidth={2} />
        )}
      </div>

      <div className="flex flex-col gap-1">
        <span
          className={`text-3xl font-bold tracking-tight font-inter leading-none ${
            feature.valueColor
          }`}
        >
          {feature.value}
        </span>
        <p className="text-sm text-white/50 font-inter leading-relaxed mt-1">
          {feature.description}
        </p>
      </div>

      <div className="mt-auto pt-1">
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-medium font-inter px-3 py-1.5 rounded-full ${
            feature.badgeBg
          } ${feature.badgeText}`}
        >
          <Icons.Check className="w-3 h-3" strokeWidth={2.5} />
          {feature.badge}
        </span>
      </div>
    </motion.div>
  );
}

function RevenueTrustSection() {
  return (
    <section className="w-full py-20 md:py-28 px-4 md:px-8 bg-[#0A0A0A] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full bg-[#2E5BFF]/8 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[300px] rounded-full bg-sky-600/5 blur-[90px]" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="rounded-2xl border border-white/8 bg-white/3 backdrop-blur-md px-8 py-10 md:px-12 md:py-12 flex flex-col gap-10 shadow-[0_8px_48px_0_rgba(0,0,0,0.45)]"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-1">
              <Icons.ShieldCheck className="w-4 h-4 text-[#2E5BFF]" strokeWidth={2} />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2E5BFF] font-inter">
                Trust &amp; Transparency
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white font-inter tracking-tight leading-snug">
              Built for students.
              <span className="text-white/40"> Secured for everyone.</span>
            </h2>
            <p className="text-sm text-white/45 font-inter max-w-xl leading-relaxed">
              CampusGig is designed from the ground up to be radically transparent — simple fees, verified identities, and bank-grade payment security.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            {features.map((feature, i) => (
              <FeatureCard key={feature.id} feature={feature} index={i} />
            ))}
          </div>

          <div className="flex items-start gap-2 border-t border-white/6 pt-6">
            <Icons.Info className="w-3.5 h-3.5 text-white/25 shrink-0 mt-0.5" strokeWidth={1.8} />
            <p className="text-[12px] text-white/30 font-inter leading-relaxed">
              The 10% platform fee is deducted automatically from the gig payout upon completion and confirmation by both parties. Paystack processes all payments under PCI DSS Level 1 compliance. Student verification requires a valid university email address. CampusGig does not store card details.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default RevenueTrustSection;
