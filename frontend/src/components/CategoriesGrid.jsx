import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const categories = [
  { key: 'video', icon: 'Video', label: 'Video Editing' },
  { key: 'writing', icon: 'PenLine', label: 'Writing' },
  { key: 'errands', icon: 'ShoppingBag', label: 'Errands' },
  { key: 'design', icon: 'Palette', label: 'Design' },
  { key: 'tutoring', icon: 'GraduationCap', label: 'Tutoring' },
  { key: 'coding', icon: 'Code2', label: 'Coding' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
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

function CategoryCard({ icon, label }) {
  const IconComponent = Icons[icon] || Icons.HelpCircle;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        scale: 1.045,
        transition: { duration: 0.18, ease: 'easeOut' },
      }}
      className="group relative flex flex-col items-center justify-center gap-5 rounded-2xl border border-blue-500/20 bg-white/5 backdrop-blur-[16px] px-8 py-10 cursor-pointer overflow-hidden"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-blue-600/10 to-indigo-600/5 pointer-events-none" />

      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-blue-400/10 group-hover:ring-blue-400/30 transition-all duration-300 pointer-events-none" />

      <div className="relative flex items-center justify-center w-16 h-16 rounded-xl bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors duration-300">
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md bg-blue-500/40 pointer-events-none" />
        <IconComponent
          className="relative z-10 text-blue-400 group-hover:text-blue-300 transition-colors duration-300"
          size={28}
          strokeWidth={1.5}
        />
      </div>

      <span className="relative z-10 text-white font-inter font-semibold text-base tracking-tight text-center leading-snug">
        {label}
      </span>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}

function CategoriesGrid() {
  return (
    <section className="w-full bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/8 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[200px] bg-indigo-700/6 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-8 md:px-12 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.42, ease: 'easeOut' }}
          className="mb-12 md:mb-16 text-center"
        >
          <p className="text-blue-400 font-inter text-xs font-semibold tracking-[0.18em] uppercase mb-3">
            Explore Skills
          </p>
          <h2 className="text-white font-inter text-3xl md:text-4xl font-bold tracking-tight">
            What can you get done?
          </h2>
          <p className="mt-4 text-white/40 font-inter text-base font-normal max-w-md mx-auto leading-relaxed">
            Tap into campus talent across every discipline.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12"
        >
          {categories.map((cat) => (
            <CategoryCard key={cat.key} icon={cat.icon} label={cat.label} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default CategoriesGrid;
