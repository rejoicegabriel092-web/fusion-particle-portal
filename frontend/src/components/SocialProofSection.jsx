import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';

const generateTestimonial = (index) => ({
  id: faker.string.uuid(),
  name: index === 0 ? 'Aisha Mensah' : 'Luca Ferretti',
  university: index === 0 ? 'NYU Stern, Economics' : 'UCLA, Computer Science',
  role: index === 0 ? 'Video Editor' : 'Essay Writer',
  avatar: index === 0
    ? 'https://placehold.co/120x120/1a1a3e/60a5fa?text=AM'
    : 'https://placehold.co/120x120/1a1a3e/60a5fa?text=LF',
  quote:
    index === 0
      ? 'CampusGig helped me land 12 editing gigs in my first month. The trust system is unmatched—clients know I\'m a verified student, and I know they\'re legit. Earned my entire semester\'s grocery budget.'
      : 'I turned my writing skills into a real income stream between classes. The platform is incredibly smooth, and the gig matching is scarily accurate. This is what student freelancing should feel like.',
  earnings: index === 0 ? '$1,240' : '$960',
  gigs: index === 0 ? 12 : 9,
  rating: 4.9,
});

const TESTIMONIALS = [generateTestimonial(0), generateTestimonial(1)];

const STATS = [
  { label: 'Gigs Completed', value: '48,000+', icon: 'Briefcase' },
  { label: 'Total Student Earnings', value: '$2.1M+', icon: 'TrendingUp' },
  { label: 'Universities', value: '320+', icon: 'GraduationCap' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.18,
      duration: 0.52,
      ease: 'easeOut',
    },
  }),
};

const statVariants = {
  hidden: { opacity: 0, x: 64 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.1 + i * 0.14,
      duration: 0.46,
      ease: 'easeOut',
    },
  }),
};

function StarRating({ rating }) {
  const StarIcon = Icons?.['Star'] || Icons.HelpCircle;
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <StarIcon
          key={s}
          size={13}
          className={s <= Math.round(rating) ? 'text-blue-400 fill-blue-400' : 'text-slate-600'}
        />
      ))}
      <span className="ml-1 text-xs font-semibold text-blue-400 tracking-wide">{rating}</span>
    </div>
  );
}

function TestimonialCard({ testimonial, index }) {
  const QuoteIcon = Icons?.['Quote'] || Icons.HelpCircle;
  const BriefcaseIcon = Icons?.['Briefcase'] || Icons.HelpCircle;
  const DollarIcon = Icons?.['DollarSign'] || Icons.HelpCircle;
  const ShieldIcon = Icons?.['ShieldCheck'] || Icons.HelpCircle;

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className="relative flex flex-col sm:flex-row gap-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 overflow-hidden group hover:border-blue-500/30 transition-colors duration-300"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/8 via-transparent to-indigo-900/10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex-shrink-0 flex flex-col items-center gap-3">
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-lg scale-110" />
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-blue-500/30"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/120x120/1a1a3e/60a5fa?text=CG';
            }}
          />
          <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-1">
            <ShieldIcon size={11} className="text-white" />
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{testimonial.role}</p>
        </div>
        <div className="flex flex-col items-center gap-1.5 w-full">
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5">
            <BriefcaseIcon size={11} className="text-blue-400" />
            <span className="text-xs font-bold text-white">{testimonial.gigs} gigs</span>
          </div>
          <div className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 rounded-xl px-3 py-1.5">
            <DollarIcon size={11} className="text-blue-400" />
            <span className="text-xs font-bold text-blue-300">{testimonial.earnings}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 flex-1 min-w-0">
        <div className="relative">
          <QuoteIcon size={20} className="text-blue-500/40 mb-3" />
          <p className="text-slate-300 font-inter text-sm sm:text-base leading-relaxed font-medium">
            {testimonial.quote}
          </p>
        </div>
        <div className="flex flex-col gap-1 pt-2 border-t border-white/8">
          <StarRating rating={testimonial.rating} />
          <p className="text-white font-inter font-bold text-base tracking-tight mt-0.5">
            {testimonial.name}
          </p>
          <p className="text-slate-500 text-xs font-medium">{testimonial.university}</p>
        </div>
      </div>
    </motion.article>
  );
}

function StatItem({ stat, index }) {
  const IconComponent = Icons?.[stat.icon] || Icons.HelpCircle;
  return (
    <motion.div
      custom={index}
      variants={statVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      className="flex flex-col items-center gap-2 px-8 py-2 relative"
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="p-2 rounded-xl bg-blue-500/15 border border-blue-500/20">
          <IconComponent size={16} className="text-blue-400" />
        </div>
      </div>
      <span className="text-3xl sm:text-4xl font-inter font-black text-white tracking-tight leading-none">
        {stat.value}
      </span>
      <span className="text-xs sm:text-sm font-inter font-semibold text-slate-400 uppercase tracking-widest text-center">
        {stat.label}
      </span>
    </motion.div>
  );
}

function SocialProofSection() {
  const CheckIcon = Icons?.['CheckCircle2'] || Icons.HelpCircle;

  return (
    <section className="relative w-full bg-[#0A0A0A] py-24 px-4 sm:px-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-blue-600/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-indigo-800/8 rounded-full blur-[100px] pointer-events-none" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{}}
        aria-hidden="true"
      >
        <div className="absolute inset-0 opacity-[0.015]" style={{backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-5">
            <CheckIcon size={13} className="text-blue-400" />
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest font-inter">Verified Student Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-inter font-black text-white tracking-tight leading-tight">
            Real Students,
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400"> Real Results</span>
          </h2>
          <p className="mt-4 text-slate-400 font-inter text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Join thousands of campus freelancers already earning on CampusGig—no experience required, just your skills.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="relative w-full rounded-2xl border border-white/10 bg-white/4 backdrop-blur-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-[#181828]/60 to-indigo-900/20" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

          <div className="relative flex flex-col sm:flex-row items-center justify-around gap-8 py-10 px-6 sm:px-12">
            {STATS.map((stat, i) => (
              <div key={stat.label} className="flex flex-col items-center w-full sm:w-auto">
                {i > 0 && (
                  <div className="hidden sm:block absolute" aria-hidden="true" />
                )}
                <StatItem stat={stat} index={i} />
                {i < STATS.length - 1 && (
                  <div className="sm:hidden w-16 h-px bg-white/10 mt-6" aria-hidden="true" />
                )}
              </div>
            ))}

            <div className="hidden sm:block absolute left-1/3 top-8 bottom-8 w-px bg-white/8" aria-hidden="true" />
            <div className="hidden sm:block absolute left-2/3 top-8 bottom-8 w-px bg-white/8" aria-hidden="true" />
          </div>

          <div className="relative flex items-center justify-center gap-2 pb-6">
            <CheckIcon size={13} className="text-blue-400" />
            <span className="text-xs font-inter text-slate-500 font-medium">Data updated weekly · Verified by CampusGig Trust Engine</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SocialProofSection;
