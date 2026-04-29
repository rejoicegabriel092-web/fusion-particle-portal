import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function PwaCtaBanner() {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:px-8 md:pb-6"
        >
          <div className="max-w-screen-xl mx-auto">
            <div
              className="relative flex items-center justify-between gap-4 rounded-2xl border border-[#2E5BFF]/40 bg-[#0d0d22]/80 backdrop-blur-xl px-5 py-4 md:px-8 md:py-5 shadow-[0_8px_40px_0_rgba(46,91,255,0.18)]"
            >
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                aria-hidden="true"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#2E5BFF]/10 via-transparent to-transparent" />
              </div>

              <button
                onClick={() => setVisible(false)}
                aria-label="Dismiss banner"
                className="absolute top-3 right-3 md:top-4 md:right-4 z-10 flex items-center justify-center w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 transition-colors duration-150"
              >
                <Icons.X className="w-4 h-4 text-white/60" />
              </button>

              <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0 pr-8">
                <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-2xl bg-[#2E5BFF]/20 border border-[#2E5BFF]/30">
                  <Icons.Download className="w-5 h-5 text-[#2E5BFF]" />
                </div>

                <div className="flex items-center gap-4 min-w-0">
                  <div className="min-w-0">
                    <p className="text-white font-inter font-semibold text-sm md:text-base leading-tight truncate">
                      Add CampusGig to your Home Screen
                    </p>
                    <p className="text-white/45 font-inter text-xs mt-0.5 leading-snug hidden sm:block">
                      Instant access to campus micro-jobs — no browser needed.
                    </p>
                  </div>

                  <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                    <div className="relative flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2">
                      <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#2E5BFF] flex-shrink-0">
                        <Icons.Briefcase className="w-3.5 h-3.5 text-white" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-white font-inter font-semibold text-[10px] leading-none">
                            CampusGig
                          </span>
                          <span className="relative flex h-2 w-2 flex-shrink-0">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2E5BFF] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2E5BFF]" />
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="h-1.5 w-8 rounded-full bg-white/20" />
                          <div className="h-1.5 w-5 rounded-full bg-[#2E5BFF]/50" />
                        </div>
                      </div>
                      <div className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#2E5BFF] border-2 border-[#0d0d22]">
                        <span className="text-white font-inter font-bold text-[8px] leading-none">3</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <motion.button
                onClick={() => setVisible(false)}
                aria-label="Install CampusGig PWA"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="flex-shrink-0 flex items-center gap-2 rounded-full bg-[#2E5BFF] hover:bg-[#4B74FF] text-white font-inter font-semibold text-sm px-5 py-2.5 md:px-6 md:py-3 shadow-[0_4px_24px_0_rgba(46,91,255,0.45)] transition-colors duration-150"
              >
                <Icons.Download className="w-4 h-4" />
                <span className="hidden sm:inline">Add Now</span>
                <span className="sm:hidden">Add</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}