import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { label: 'Login', href: '/#login' },
  ];

  const SunIcon = Icons?.Sun || Icons.HelpCircle;
  const MoonIcon = Icons?.Moon || Icons.HelpCircle;
  const MenuIcon = Icons?.Menu || Icons.Menu;
  const XIcon = Icons?.X || Icons.HelpCircle;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-40 w-full"
    >
      <div
        className="w-full border-b border-blue-500/30"
        style={{}}
      >
        <div
          className="w-full bg-black/80 backdrop-blur-[20px]"
        >
          <div className="max-w-screen-xl mx-auto px-8 py-4 flex items-center justify-between gap-8">

            <motion.a
              href="/"
              className="flex items-center gap-2 select-none shrink-0"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <span className="font-inter text-xl font-bold uppercase tracking-widest text-white">
                Campus
              </span>
              <span className="font-inter text-xl font-bold uppercase tracking-widest text-[#2E5BFF]">
                Gig
              </span>
            </motion.a>

            <nav className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="relative font-inter text-sm font-semibold uppercase tracking-widest text-white/70 px-4 py-2 transition-colors duration-200 hover:text-white group"
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-4 right-4 h-px bg-[#2E5BFF] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
                </motion.a>
              ))}

              <motion.a
                href="/#signup"
                className="ml-3 font-inter text-sm font-bold uppercase tracking-widest text-white bg-[#2E5BFF] px-6 py-2.5 rounded-full shadow-[0_0_18px_2px_rgba(46,91,255,0.45)] hover:shadow-[0_0_28px_6px_rgba(46,91,255,0.65)] hover:bg-blue-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2E5BFF] focus:ring-offset-2 focus:ring-offset-black"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                aria-label="Sign Up for CampusGig"
              >
                Sign Up
              </motion.a>

              <motion.button
                onClick={() => setIsDark((v) => !v)}
                className="ml-2 p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#2E5BFF]/50 text-white/60 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2E5BFF] focus:ring-offset-2 focus:ring-offset-black"
                aria-label="Toggle theme"
                whileHover={{ rotate: 18, scale: 1.1 }}
                whileTap={{ scale: 0.93 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                {isDark
                  ? <SunIcon size={17} strokeWidth={2} />
                  : <MoonIcon size={17} strokeWidth={2} />}
              </motion.button>
            </nav>

            <div className="flex md:hidden items-center gap-3">
              <motion.button
                onClick={() => setIsDark((v) => !v)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-all duration-200 focus:outline-none"
                aria-label="Toggle theme"
                whileTap={{ scale: 0.93 }}
              >
                {isDark
                  ? <SunIcon size={16} strokeWidth={2} />
                  : <MoonIcon size={16} strokeWidth={2} />}
              </motion.button>

              <motion.button
                onClick={() => setMobileOpen((v) => !v)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all duration-200 focus:outline-none"
                aria-label="Toggle mobile menu"
                whileTap={{ scale: 0.93 }}
              >
                {mobileOpen
                  ? <XIcon size={18} strokeWidth={2} />
                  : <MenuIcon size={18} strokeWidth={2} />}
              </motion.button>
            </div>
          </div>

          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-[20px]"
            >
              <div className="max-w-screen-xl mx-auto px-8 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-inter text-sm font-semibold uppercase tracking-widest text-white/70 hover:text-white py-2 border-b border-white/5 transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="/#signup"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 font-inter text-sm font-bold uppercase tracking-widest text-white text-center bg-[#2E5BFF] px-6 py-3 rounded-full shadow-[0_0_18px_2px_rgba(46,91,255,0.4)] hover:bg-blue-500 transition-all duration-200 focus:outline-none"
                  aria-label="Sign Up for CampusGig"
                >
                  Sign Up
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
}