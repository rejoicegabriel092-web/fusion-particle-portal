import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';

const generateJobCards = () => [
  {
    id: faker.string.uuid(),
    role: 'Video Editing',
    task: faker.helpers.arrayElement(['Edit 3-min reel', 'YouTube intro cut', 'Reel montage']),
    price: `$${faker.number.int({ min: 25, max: 80 })}`,
    icon: 'Video',
    tag: 'Creative',
  },
  {
    id: faker.string.uuid(),
    role: 'Essay Writing',
    task: faker.helpers.arrayElement(['500-word blog post', 'Research summary', 'Cover letter']),
    price: `$${faker.number.int({ min: 15, max: 60 })}`,
    icon: 'PenLine',
    tag: 'Writing',
  },
  {
    id: faker.string.uuid(),
    role: 'Campus Errand',
    task: faker.helpers.arrayElement(['Library book pickup', 'Print & deliver', 'Parcel drop-off']),
    price: `$${faker.number.int({ min: 8, max: 25 })}`,
    icon: 'Package',
    tag: 'Errand',
  },
];

const jobCards = generateJobCards();

const floatingVariants = {
  initial: { opacity: 0, y: 24, scale: 0.94 },
  animate: (i) => ({
    opacity: 1,
    y: [0, -10, 0],
    scale: 1,
    transition: {
      opacity: { duration: 0.35, delay: 0.6 + i * 0.15, ease: 'easeOut' },
      scale: { duration: 0.35, delay: 0.6 + i * 0.15, ease: 'easeOut' },
      y: {
        delay: 1.2 + i * 0.2,
        duration: 3.2 + i * 0.4,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut',
      },
    },
  }),
};

const headlineVariants = {
  initial: { opacity: 0, y: 32 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const subtitleVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: 0.18, ease: 'easeOut' },
  },
};

const ctaVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.34, ease: 'easeOut' },
  },
};

const pulseVariants = {
  rest: { scale: 1 },
  hover: {
    scale: [1, 1.06, 0.97, 1.03, 1],
    transition: { duration: 0.38, ease: 'easeInOut' },
  },
};

const glassHoverVariants = {
  rest: { scale: 1, borderColor: 'rgba(46,91,255,0.25)' },
  hover: {
    scale: [1, 1.05, 0.98, 1.02, 1],
    transition: { duration: 0.38, ease: 'easeInOut' },
  },
};

function JobCard({ card, index }) {
  const IconComponent = Icons[card.icon] || Icons.HelpCircle;
  return (
    <motion.div
      custom={index}
      variants={floatingVariants}
      initial="initial"
      animate="animate"
      className="relative flex flex-col gap-3 rounded-2xl p-5 w-52 border border-[#2E5BFF]/30 bg-white/5 backdrop-blur-2xl shadow-lg shadow-[#2E5BFF]/10 cursor-default"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#2E5BFF]/15 border border-[#2E5BFF]/25">
          <IconComponent className="w-4 h-4 text-[#2E5BFF]" strokeWidth={2} />
        </span>
        <span className="text-xs font-medium tracking-wide text-[#2E5BFF] bg-[#2E5BFF]/10 border border-[#2E5BFF]/20 rounded-full px-2.5 py-0.5">
          {card.tag}
        </span>
      </div>
      <div>
        <p className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-0.5">{card.role}</p>
        <p className="text-sm font-medium text-white/80 leading-snug">{card.task}</p>
      </div>
      <div className="flex items-center justify-between mt-1">
        <span className="text-lg font-bold text-white">{card.price}</span>
        <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
          <Icons.CheckCircle className="w-3.5 h-3.5" strokeWidth={2.5} />
          Open
        </span>
      </div>
    </motion.div>
  );
}

function HeroSection() {
  const [signedUp, setSignedUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginDone, setLoginDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSignUp = () => {
    if (loading || signedUp) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSignedUp(true);
    }, 1200);
  };

  const handleLogin = () => {
    if (loginLoading || loginDone) return;
    setLoginLoading(true);
    setTimeout(() => {
      setLoginLoading(false);
      setLoginDone(true);
    }, 900);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0A]"
      aria-label="CampusGig hero section"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-18%] left-1/2 -translate-x-1/2 w-[860px] h-[560px] rounded-full bg-[#2E5BFF]/12 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[480px] h-[380px] rounded-full bg-[#2E5BFF]/8 blur-[100px]" />
        <div className="absolute top-[30%] right-[-8%] w-[320px] h-[320px] rounded-full bg-indigo-900/20 blur-[90px]" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        <div className="absolute top-[22%] left-[4%] xl:left-[7%]">
          <JobCard card={jobCards[0]} index={0} />
        </div>
        <div className="absolute top-[18%] right-[4%] xl:right-[7%]">
          <JobCard card={jobCards[1]} index={1} />
        </div>
        <div className="absolute bottom-[14%] left-1/2 -translate-x-1/2">
          <JobCard card={jobCards[2]} index={2} />
        </div>
      </div>

      <div className="relative z-20 flex flex-col items-center text-center px-6 md:px-12 max-w-3xl mx-auto gap-8">
        <motion.div
          variants={headlineVariants}
          initial="initial"
          animate={mounted ? 'animate' : 'initial'}
          className="flex flex-col items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#2E5BFF] bg-[#2E5BFF]/10 border border-[#2E5BFF]/25 rounded-full px-4 py-1.5 mb-2">
            <Icons.Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
            Campus micro-jobs, reimagined
          </span>
          <h1
            className="font-inter font-black text-5xl md:text-6xl lg:text-7xl leading-[1.06] tracking-tight text-white drop-shadow-[0_0_32px_rgba(46,91,255,0.55)]"
          >
            Your Campus.<br />
            Your Skills.<br />
            <span className="text-[#2E5BFF] drop-shadow-[0_0_48px_rgba(46,91,255,0.85)]">Your Hustle.</span>
          </h1>
        </motion.div>

        <motion.p
          variants={subtitleVariants}
          initial="initial"
          animate={mounted ? 'animate' : 'initial'}
          className="font-inter text-base md:text-lg text-white/50 max-w-md leading-relaxed"
        >
          Post micro-jobs. Find skilled peers. Earn on your schedule—video editing, writing, errands, and more. Built exclusively for university students.
        </motion.p>

        <motion.div
          variants={ctaVariants}
          initial="initial"
          animate={mounted ? 'animate' : 'initial'}
          className="flex flex-row items-center gap-4 flex-wrap justify-center"
        >
          <motion.button
            variants={pulseVariants}
            initial="rest"
            whileHover="hover"
            onClick={handleSignUp}
            disabled={loading || signedUp}
            aria-label="Sign up for CampusGig"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#2E5BFF] text-white font-inter font-semibold text-sm px-8 py-4 shadow-lg shadow-[#2E5BFF]/35 hover:bg-[#1a46e8] disabled:opacity-70 disabled:cursor-not-allowed transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {loading ? (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="flex items-center gap-2"
                >
                  <Icons.Loader2 className="w-4 h-4 animate-spin" strokeWidth={2.5} />
                  Joining...
                </motion.span>
              ) : signedUp ? (
                <motion.span
                  key="done"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="flex items-center gap-2"
                >
                  <Icons.CheckCircle className="w-4 h-4" strokeWidth={2.5} />
                  You&apos;re In!
                </motion.span>
              ) : (
                <motion.span
                  key="default"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="flex items-center gap-2"
                >
                  <Icons.UserPlus className="w-4 h-4" strokeWidth={2.5} />
                  Sign Up Free
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            variants={glassHoverVariants}
            initial="rest"
            whileHover="hover"
            onClick={handleLogin}
            disabled={loginLoading || loginDone}
            aria-label="Log in to CampusGig"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#2E5BFF]/30 bg-white/5 backdrop-blur-md text-white font-inter font-semibold text-sm px-8 py-4 hover:bg-white/10 hover:border-[#2E5BFF]/55 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {loginLoading ? (
                <motion.span
                  key="loginloading"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="flex items-center gap-2"
                >
                  <Icons.Loader2 className="w-4 h-4 animate-spin" strokeWidth={2.5} />
                  Logging in...
                </motion.span>
              ) : loginDone ? (
                <motion.span
                  key="logindone"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="flex items-center gap-2"
                >
                  <Icons.CheckCircle className="w-4 h-4 text-emerald-400" strokeWidth={2.5} />
                  Welcome Back!
                </motion.span>
              ) : (
                <motion.span
                  key="logindefault"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="flex items-center gap-2"
                >
                  <Icons.LogIn className="w-4 h-4" strokeWidth={2.5} />
                  Login
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' }}
          className="flex flex-row items-center gap-6 pt-2"
        >
          <div className="flex items-center gap-2 text-xs text-white/35 font-inter">
            <Icons.Shield className="w-3.5 h-3.5 text-[#2E5BFF]/60" strokeWidth={2} />
            Verified students only
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2 text-xs text-white/35 font-inter">
            <Icons.Smartphone className="w-3.5 h-3.5 text-[#2E5BFF]/60" strokeWidth={2} />
            PWA — install anywhere
          </div>
          <div className="w-px h-4 bg-white/10" />
          <div className="flex items-center gap-2 text-xs text-white/35 font-inter">
            <Icons.Star className="w-3.5 h-3.5 text-[#2E5BFF]/60" strokeWidth={2} />
            Zero platform fees
          </div>
        </motion.div>

        <div className="flex flex-col gap-3 w-full mt-2 lg:hidden">
          {jobCards.map((card, i) => (
            <JobCard key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 1.4, ease: 'easeOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
      >
        <span className="text-[10px] font-inter tracking-[0.2em] uppercase text-white/20">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icons.ChevronDown className="w-4 h-4 text-white/20" strokeWidth={2} />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;
