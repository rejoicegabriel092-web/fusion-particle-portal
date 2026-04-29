import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Privacy', href: '/#privacy' },
  { label: 'Terms', href: '/#terms' },
];

const SOCIAL_LINKS = [
  { icon: 'Instagram', href: 'https://instagram.com', label: 'Instagram' },
  { icon: 'Twitter', href: 'https://twitter.com', label: 'Twitter' },
  { icon: 'Linkedin', href: 'https://linkedin.com', label: 'LinkedIn' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: 'easeOut',
    },
  },
};

function Footer() {
  return (
    <footer className="relative w-full border-t border-[#2E5BFF]/40 bg-black/95 backdrop-blur-[16px] shadow-[0_-4px_32px_0_rgba(46,91,255,0.08)]">
      <div className="max-w-screen-xl mx-auto px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-8">

        <motion.div
          className="flex flex-col items-center md:items-start gap-1 min-w-[160px]"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <span className="text-white text-xl font-bold tracking-tight font-inter select-none">
            Campus<span className="text-[#2E5BFF]">Gig</span>
          </span>
          <span className="text-white/40 text-[11px] uppercase tracking-[0.15em] font-inter font-medium">
            Campus micro-jobs, redefined.
          </span>
        </motion.div>

        <nav aria-label="Footer navigation">
          <motion.ul
            className="flex flex-wrap items-center justify-center gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {NAV_LINKS.map((link) => (
              <motion.li key={link.label} variants={itemVariants}>
                <a
                  href={link.href}
                  className="text-white/60 text-[11px] uppercase tracking-[0.14em] font-inter font-medium hover:text-white transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#2E5BFF] group-hover:w-full transition-all duration-200" />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </nav>

        <motion.div
          className="flex items-center gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {SOCIAL_LINKS.map((social) => {
            const IconComponent = Icons[social.icon] || Icons.HelpCircle;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ scale: 1.18, color: '#2E5BFF' }}
                whileTap={{ scale: 0.93 }}
                className="text-white/50 hover:text-[#2E5BFF] transition-colors duration-200"
              >
                <IconComponent size={18} strokeWidth={1.75} />
              </motion.a>
            );
          })}
        </motion.div>

      </div>

      <div className="max-w-screen-xl mx-auto px-8 pb-5 flex justify-center">
        <span className="text-white/20 text-[10px] uppercase tracking-[0.18em] font-inter">
          &copy; {new Date().getFullYear()} CampusGig. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
