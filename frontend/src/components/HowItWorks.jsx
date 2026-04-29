import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';

const steps = [
  {
    number: 1,
    headline: 'Post a Gig',
    text: 'Describe your task in seconds—video editing, writing, errands, and more. Set your budget and timeline, then publish to the campus network instantly.',
    icon: 'PlusCircle',
  },
  {
    number: 2,
    headline: 'Find a Mission',
    text: 'Browse verified student talent nearby. Filter by skill, rating, and availability. Send a request and lock in your collaborator with one tap.',
    icon: 'Search',
  },
  {
    number: 3,
    headline: 'Get Paid',
    text: 'Complete the work, confirm delivery, and receive payment directly to your campus wallet. Fast, secure, and zero hidden fees.',
    icon: 'Banknote',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.38,
      ease: 'easeOut',
    },
  },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 420,
      damping: 18,
      delay: 0.12,
    },
  },
};

function StepCard({ step }) {
  const IconComponent = Icons[step.icon] || Icons.HelpCircle;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: 'easeOut' } }}
      className="relative flex flex-col items-start px-6 py-10 rounded-2xl border border-[#2E5BFF]/30 bg-white/5 backdrop-blur-md shadow-lg shadow-[#2E5BFF]/10 group overflow-hidden"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#2E5BFF]/8 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2E5BFF]/60 to-transparent" />

      <motion.div
        variants={iconVariants}
        className="mb-6 flex items-center justify-center w-12 h-12 rounded-xl bg-[#2E5BFF]/15 border border-[#2E5BFF]/25 group-hover:bg-[#2E5BFF]/25 transition-colors duration-300"
      >
        <IconComponent
          size={22}
          strokeWidth={1.75}
          className="text-[#2E5BFF]"
        />
      </motion.div>

      <div className="mb-4 flex items-center justify-center w-7 h-7 rounded-full bg-[#2E5BFF] shadow-md shadow-[#2E5BFF]/40">
        <span className="text-white text-xs font-bold leading-none">{step.number}</span>
      </div>

      <h3 className="font-inter text-lg font-semibold text-white tracking-tight mb-3">
        {step.headline}
      </h3>

      <p className="font-inter text-sm font-normal text-white/55 leading-relaxed">
        {step.text}
      </p>
    </motion.div>
  );
}

function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative w-full bg-[#0A0A0A] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#181828]/80 via-[#0A0A0A] to-[#0A0A0A] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#2E5BFF]/40 to-transparent" />
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#2E5BFF]/6 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-screen-xl px-6 md:px-10 lg:px-16 py-24 md:py-32">
        <div className="mb-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="font-inter text-xs font-semibold uppercase tracking-[0.18em] text-[#2E5BFF] mb-4"
          >
            How It Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.42, ease: 'easeOut', delay: 0.08 }}
            className="font-inter text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-tight mb-5"
          >
            Three steps to your next campus gig
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.16 }}
            className="font-inter text-base font-normal text-white/50 max-w-xl mx-auto leading-relaxed"
          >
            CampusGig removes every barrier between a task and a talented student. Post, match, and pay—all in minutes.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {steps.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks;