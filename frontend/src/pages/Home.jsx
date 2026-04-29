import { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';

import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import HowItWorks from '../components/HowItWorks';
import CategoriesGrid from '../components/CategoriesGrid';
import MissionMapPreview from '../components/MissionMapPreview';
import DualModeFeature from '../components/DualModeFeature';
import RevenueTrustSection from '../components/RevenueTrustSection';
import SocialProofSection from '../components/SocialProofSection';
import PwaCtaBanner from '../components/PwaCtaBanner';
import Footer from '../components/Footer';

const MODAL_FIELDS_SIGNUP = [
  { id: 'fullName', label: 'Full Name', type: 'text', placeholder: 'e.g. Jordan Lee', icon: 'User' },
  { id: 'email', label: 'University Email', type: 'email', placeholder: 'you@university.edu', icon: 'Mail' },
  { id: 'password', label: 'Password', type: 'password', placeholder: 'Min. 8 characters', icon: 'Lock' },
];

const MODAL_FIELDS_LOGIN = [
  { id: 'email', label: 'University Email', type: 'email', placeholder: 'you@university.edu', icon: 'Mail' },
  { id: 'password', label: 'Password', type: 'password', placeholder: 'Your password', icon: 'Lock' },
];

const validateSignup = (values) => {
  const errors = {};
  if (!values.fullName || values.fullName.trim().length < 2) errors.fullName = 'Name must be at least 2 characters.';
  if (!values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.password || values.password.length < 8) errors.password = 'Password must be at least 8 characters.';
  return errors;
};

const validateLogin = (values) => {
  const errors = {};
  if (!values.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.password || values.password.length < 1) errors.password = 'Password is required.';
  return errors;
};

function ModalOverlay({ onClose, children }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function AuthModal({ mode, onClose, onSwitch }) {
  const isSignup = mode === 'signup';
  const fields = isSignup ? MODAL_FIELDS_SIGNUP : MODAL_FIELDS_LOGIN;

  const initialValues = isSignup
    ? { fullName: '', email: '', password: '' }
    : { email: '', password: '' };

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (fieldId, val) => {
    setValues((prev) => ({ ...prev, [fieldId]: val }));
    if (touched[fieldId]) {
      const validator = isSignup ? validateSignup : validateLogin;
      const newErrors = validator({ ...values, [fieldId]: val });
      setErrors((prev) => ({ ...prev, [fieldId]: newErrors[fieldId] || '' }));
    }
  };

  const handleBlur = (fieldId) => {
    setTouched((prev) => ({ ...prev, [fieldId]: true }));
    const validator = isSignup ? validateSignup : validateLogin;
    const newErrors = validator(values);
    setErrors((prev) => ({ ...prev, [fieldId]: newErrors[fieldId] || '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validator = isSignup ? validateSignup : validateLogin;
    const newErrors = validator(values);
    const allTouched = Object.fromEntries(fields.map((f) => [f.id, true]));
    setTouched(allTouched);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1400);
  };

  const XIcon = Icons?.X || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const Loader2Icon = Icons?.Loader2 || Icons.HelpCircle;
  const EyeIcon = Icons?.Eye || Icons.HelpCircle;
  const EyeOffIcon = Icons?.EyeOff || Icons.HelpCircle;
  const ZapIcon = Icons?.Zap || Icons.HelpCircle;

  return (
    <div className="relative rounded-2xl border border-[#2E5BFF]/30 bg-[#0d0d22]/95 backdrop-blur-2xl shadow-[0_24px_80px_0_rgba(46,91,255,0.22)] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2E5BFF]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#2E5BFF]/6 via-transparent to-transparent pointer-events-none" />

      <div className="relative px-8 pt-8 pb-7">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white transition-all duration-150"
        >
          <XIcon size={15} strokeWidth={2} />
        </button>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col items-center gap-5 py-8 text-center"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2E5BFF]/15 border border-[#2E5BFF]/30 shadow-[0_0_32px_rgba(46,91,255,0.35)]">
                <CheckCircleIcon size={32} className="text-[#2E5BFF]" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-inter text-xl font-bold text-white tracking-tight">
                  {isSignup ? "You're in!" : 'Welcome back!'}
                </h3>
                <p className="font-inter text-sm text-white/50 mt-1 leading-relaxed">
                  {isSignup
                    ? 'Your CampusGig account is ready. Start earning today.'
                    : 'Logged in successfully. Your campus awaits.'}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.14 }}
                onClick={onClose}
                className="mt-2 font-inter font-semibold text-sm text-white bg-[#2E5BFF] px-8 py-3 rounded-full shadow-[0_0_20px_rgba(46,91,255,0.4)] hover:bg-blue-500 transition-colors duration-200"
              >
                Continue
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <ZapIcon size={13} className="text-[#2E5BFF]" strokeWidth={2.5} />
                  <span className="font-inter text-xs font-semibold tracking-[0.18em] uppercase text-[#2E5BFF]">
                    {isSignup ? 'Create Account' : 'Sign In'}
                  </span>
                </div>
                <h2 className="font-inter text-2xl font-bold text-white tracking-tight leading-snug">
                  {isSignup ? 'Join CampusGig' : 'Welcome Back'}
                </h2>
                <p className="font-inter text-sm text-white/45 mt-1 leading-relaxed">
                  {isSignup
                    ? 'Start posting or completing campus micro-jobs today.'
                    : 'Access your campus gig dashboard.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                {fields.map((field) => {
                  const FieldIcon = Icons?.[field.icon] || Icons.HelpCircle;
                  const isPasswordField = field.type === 'password';
                  const inputType = isPasswordField && showPassword ? 'text' : field.type;
                  const hasError = touched[field.id] && errors[field.id];

                  return (
                    <div key={field.id} className="flex flex-col gap-1.5">
                      <label
                        htmlFor={`auth-${field.id}`}
                        className="font-inter text-xs font-semibold tracking-wide text-white/60 uppercase"
                      >
                        {field.label}
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                          <FieldIcon
                            size={14}
                            className={`transition-colors duration-200 ${
                              hasError ? 'text-red-400/70' : 'text-white/30'
                            }`}
                            strokeWidth={2}
                          />
                        </span>
                        <input
                          id={`auth-${field.id}`}
                          type={inputType}
                          value={values[field.id] || ''}
                          placeholder={field.placeholder}
                          autoComplete={field.id === 'password' ? 'current-password' : field.id === 'email' ? 'email' : 'name'}
                          onChange={(e) => handleChange(field.id, e.currentTarget.value)}
                          onBlur={() => handleBlur(field.id)}
                          className={`w-full rounded-xl border bg-white/5 backdrop-blur-md font-inter text-sm text-white placeholder-white/25 pl-10 ${isPasswordField ? 'pr-10' : 'pr-4'} py-3 outline-none transition-all duration-200 focus:bg-white/8 ${
                            hasError
                              ? 'border-red-500/50 focus:border-red-400/70 focus:ring-1 focus:ring-red-400/30'
                              : 'border-white/10 focus:border-[#2E5BFF]/60 focus:ring-1 focus:ring-[#2E5BFF]/20'
                          }`}
                        />
                        {isPasswordField && (
                          <button
                            type="button"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors duration-150"
                          >
                            {showPassword
                              ? <EyeOffIcon size={14} strokeWidth={2} />
                              : <EyeIcon size={14} strokeWidth={2} />}
                          </button>
                        )}
                      </div>
                      <AnimatePresence>
                        {hasError && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16, ease: 'easeOut' }}
                            className="font-inter text-xs text-red-400 leading-snug"
                            role="alert"
                          >
                            {errors[field.id]}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={!loading ? { scale: 1.02 } : {}}
                  whileTap={!loading ? { scale: 0.98 } : {}}
                  transition={{ duration: 0.14 }}
                  className="mt-2 w-full flex items-center justify-center gap-2.5 rounded-full bg-[#2E5BFF] text-white font-inter font-semibold text-sm py-3.5 shadow-[0_0_20px_rgba(46,91,255,0.38)] hover:bg-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d22]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {loading ? (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-2"
                      >
                        <Loader2Icon size={15} className="animate-spin" strokeWidth={2.5} />
                        {isSignup ? 'Creating account...' : 'Signing in...'}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="flex items-center gap-2"
                      >
                        {isSignup ? (
                          <>
                            <Icons.UserPlus size={15} strokeWidth={2.5} />
                            Create Account
                          </>
                        ) : (
                          <>
                            <Icons.LogIn size={15} strokeWidth={2.5} />
                            Sign In
                          </>
                        )}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                <p className="text-center font-inter text-xs text-white/35 mt-1">
                  {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <button
                    type="button"
                    onClick={onSwitch}
                    className="text-[#2E5BFF] hover:text-blue-400 font-semibold transition-colors duration-150 focus-visible:outline-none underline underline-offset-2"
                  >
                    {isSignup ? 'Log in' : 'Sign up free'}
                  </button>
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Home() {
  const [modalMode, setModalMode] = useState(null);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#signup') {
        setModalMode('signup');
        window.history.replaceState(null, '', window.location.pathname);
      } else if (window.location.hash === '#login') {
        setModalMode('login');
        window.history.replaceState(null, '', window.location.pathname);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const closeModal = () => setModalMode(null);
  const switchModal = () => setModalMode((m) => (m === 'signup' ? 'login' : 'signup'));

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] font-inter">
      <Header />

      <main className="w-full">
        <div className="pt-[72px]">
          <HeroSection />
        </div>

        <div className="w-full max-w-[1440px] mx-auto">
          <HowItWorks />
          <CategoriesGrid />

          <section className="w-full px-4 md:px-8 py-8 md:py-12">
            <MissionMapPreview />
          </section>

          <DualModeFeature />
          <RevenueTrustSection />
          <SocialProofSection />
        </div>
      </main>

      <Footer />
      <PwaCtaBanner />

      <AnimatePresence>
        {modalMode !== null && (
          <ModalOverlay onClose={closeModal}>
            <AuthModal
              mode={modalMode}
              onClose={closeModal}
              onSwitch={switchModal}
            />
          </ModalOverlay>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Home;
