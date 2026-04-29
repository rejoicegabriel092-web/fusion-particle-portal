import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const GIG_DOTS = [
  { id: 1, cx: '18%', cy: '32%', delay: 0 },
  { id: 2, cx: '35%', cy: '55%', delay: 0.3 },
  { id: 3, cx: '52%', cy: '28%', delay: 0.6 },
  { id: 4, cx: '67%', cy: '62%', delay: 0.15 },
  { id: 5, cx: '78%', cy: '38%', delay: 0.45 },
  { id: 6, cx: '44%', cy: '72%', delay: 0.75 },
  { id: 7, cx: '88%', cy: '55%', delay: 0.2 },
  { id: 8, cx: '25%', cy: '80%', delay: 0.55 },
];

const pulseVariants = {
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
};

const ringVariants = {
  initial: { scale: 1, opacity: 0.6 },
  animate: { scale: 2.8, opacity: 0 },
};

const floatVariants = {
  initial: { y: 0 },
  animate: { y: -6 },
};

function MissionMapPreview() {
  const LearnMoreIcon = Icons.ArrowRight;
  const MapPinIcon = Icons.MapPin;

  return (
    <section className="w-full px-6 md:px-10 py-6">
      <motion.div
        variants={floatVariants}
        initial="initial"
        animate="animate"
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        className="relative w-full h-[300px] rounded-2xl overflow-hidden border border-[#2E5BFF]/40 bg-[#0d0d1f]/80 backdrop-blur-xl shadow-[0_0_40px_0_rgba(46,91,255,0.18)] group"
      >
        <div className="absolute inset-0 rounded-2xl pointer-events-none" style={undefined}>
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#2E5BFF]/8 via-transparent to-[#2E5BFF]/4" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2E5BFF]/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2E5BFF]/20 to-transparent" />
          <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-transparent via-[#2E5BFF]/30 to-transparent" />
          <div className="absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-transparent via-[#2E5BFF]/20 to-transparent" />
        </div>

        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          viewBox="0 0 800 300"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2E5BFF" strokeWidth="0.3" strokeOpacity="0.4" />
            </pattern>
          </defs>
          <rect width="800" height="300" fill="url(#grid)" />
          <rect x="60" y="40" width="120" height="80" rx="4" fill="#1a1a3e" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.5" />
          <rect x="200" y="20" width="80" height="60" rx="4" fill="#161630" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.4" />
          <rect x="290" y="40" width="140" height="100" rx="4" fill="#1a1a3e" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.5" />
          <rect x="450" y="20" width="100" height="70" rx="4" fill="#161630" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.3" />
          <rect x="560" y="30" width="90" height="55" rx="4" fill="#1a1a3e" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.4" />
          <rect x="660" y="15" width="110" height="90" rx="4" fill="#161630" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.5" />
          <rect x="80" y="150" width="160" height="100" rx="4" fill="#1a1a3e" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.4" />
          <rect x="260" y="165" width="90" height="75" rx="4" fill="#161630" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.3" />
          <rect x="370" y="150" width="130" height="110" rx="4" fill="#1a1a3e" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.5" />
          <rect x="520" y="130" width="80" height="90" rx="4" fill="#161630" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.4" />
          <rect x="620" y="145" width="140" height="120" rx="4" fill="#1a1a3e" stroke="#2E5BFF" strokeWidth="0.8" strokeOpacity="0.3" />
          <line x1="60" y1="130" x2="800" y2="130" stroke="#2E5BFF" strokeWidth="1.2" strokeOpacity="0.25" />
          <line x1="240" y1="0" x2="240" y2="300" stroke="#2E5BFF" strokeWidth="1.2" strokeOpacity="0.2" />
          <line x1="450" y1="0" x2="450" y2="300" stroke="#2E5BFF" strokeWidth="1.2" strokeOpacity="0.2" />
          <line x1="620" y1="0" x2="620" y2="300" stroke="#2E5BFF" strokeWidth="1.2" strokeOpacity="0.15" />
          <ellipse cx="400" cy="150" rx="280" ry="130" fill="none" stroke="#2E5BFF" strokeWidth="0.6" strokeOpacity="0.15" strokeDasharray="6 8" />
        </svg>

        {GIG_DOTS.map((dot) => (
          <motion.div
            key={dot.id}
            className="absolute"
            style={{
              left: dot.cx,
              top: dot.cy,
              transform: 'translate(-50%, -50%)',
            }}
            variants={pulseVariants}
            initial="initial"
            animate="animate"
            transition={{
              duration: 0.4,
              delay: dot.delay,
              ease: 'easeOut',
            }}
          >
            <motion.div
              className="absolute rounded-full border border-[#2E5BFF]/50 bg-[#2E5BFF]/10"
              style={{
                width: 28,
                height: 28,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              variants={ringVariants}
              initial="initial"
              animate="animate"
              transition={{
                duration: 1.8,
                delay: dot.delay + 0.2,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
            <div className="relative w-3 h-3 rounded-full bg-[#2E5BFF] shadow-[0_0_10px_2px_rgba(46,91,255,0.7)]" />
          </motion.div>
        ))}

        <div className="absolute top-5 left-6 flex items-center gap-2">
          <MapPinIcon className="w-4 h-4 text-[#2E5BFF]" strokeWidth={2} />
          <span className="text-white/90 text-sm font-semibold tracking-widest uppercase font-inter">
            Campus Missions
          </span>
        </div>

        <div className="absolute bottom-5 right-6">
          <motion.button
            whileHover={{ scale: 1.05, x: 2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E5BFF]/10 border border-[#2E5BFF]/30 hover:bg-[#2E5BFF]/20 hover:border-[#2E5BFF]/60 transition-all duration-150 group/btn"
          >
            <span className="text-[#2E5BFF] text-xs font-semibold tracking-wide font-inter">
              Learn more
            </span>
            <LearnMoreIcon className="w-3 h-3 text-[#2E5BFF] transition-transform duration-150 group-hover/btn:translate-x-0.5" strokeWidth={2.5} />
          </motion.button>
        </div>

        <div className="absolute bottom-5 left-6 flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#2E5BFF] animate-pulse" />
            <span className="text-white/40 text-xs font-inter tracking-wide">
              {GIG_DOTS.length} active gigs nearby
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default MissionMapPreview;
