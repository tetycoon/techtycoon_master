import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Layers,
  Infinity as InfinityIcon,
  CheckCircle2,
  ArrowRight,
  Tag,
  Lock,
  ExternalLink,
  X,
  Check,
  ShieldCheck,
  Award,
  ChevronDown,
  Mail,
  Rocket,
  Clock,
} from 'lucide-react';
import logo from '../assets/tech_tycoon_logo.png';
import antonyImage from '../assets/trainer-photo.png';
import { countryCodes } from '../lib/countryCodes';
import { startCommunityCheckout } from '../lib/communityCheckout';

const COMBINED_ORIGINAL_PRICE = 70000; // ₹70,000 (20,000 + 30,000 + 20,000)
const VALID_COUPONS = new Set(['AIANTONY']);

const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

const COMMUNITY_FAQS = [
  {
    q: 'What is included in the 3-in-1 Community Bundle?',
    a: 'You get full access to the 20-Day Advance Live Claude Masterclass (/advance_claude), 10+ AI Bundle Platform Access (https://course.techtycoon.in/ai-bundle/), and the Lifetime Access upgrade for the 10+ AI Bundle Platform.',
  },
  {
    q: 'Is this a one-time payment or a recurring subscription?',
    a: 'It is a one-time payment with no recurring renewal fees for your Lifetime Access to the 10+ AI Bundle Platform.',
  },
  {
    q: 'How do I receive access after payment?',
    a: 'Immediately after Razorpay payment confirmation, you receive an automated confirmation email with your official PDF invoice and onboarding instructions.',
  },
];

const Community: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponFeedback, setCouponFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState<{ paymentId: string; amount: number } | null>(
    null
  );

  const discountAmount = appliedCoupon ? Math.round(COMBINED_ORIGINAL_PRICE * 0.5) : 0;
  const finalPrice = COMBINED_ORIGINAL_PRICE - discountAmount;

  const applyCouponCode = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      setCouponFeedback({ type: 'error', text: 'Please enter a coupon code.' });
      return;
    }
    if (VALID_COUPONS.has(code)) {
      setAppliedCoupon(code);
      setCouponInput(code);
      setCouponFeedback({
        type: 'success',
        text: `Coupon ${code} applied! 50% OFF (₹35,000 saved) unlocked.`,
      });
    } else {
      setAppliedCoupon(null);
      setCouponFeedback({
        type: 'error',
        text: `Invalid coupon "${code}". Please check and try again.`,
      });
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponFeedback(null);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (cleanPhone.length < 6 || cleanPhone.length > 14) {
      setFormError('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);
    await startCommunityCheckout({
      name: cleanName,
      email: cleanEmail,
      countryCode,
      phoneDigits: cleanPhone,
      product: 'community',
      route: '/community',
      description: appliedCoupon
        ? `Community All-Access Bundle (50% OFF: ${appliedCoupon})`
        : 'Community All-Access Bundle (3-in-1)',
      couponCode: appliedCoupon,
      amount: finalPrice,
      originalPrice: COMBINED_ORIGINAL_PRICE,
      themeColor: '#0284C7',
      onSuccess: ({ paymentId, amount }) => {
        setSubmitting(false);
        setPaymentSuccess({ paymentId, amount });
      },
      onError: (msg) => {
        setSubmitting(false);
        setFormError(msg);
      },
      onDismiss: () => {
        setSubmitting(false);
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1B3F] font-sans selection:bg-sky-200 selection:text-[#0B1B3F]">
      <Helmet>
        <title>Tech Tycoon AI Community — 3-in-1 All-Access Bundle</title>
        <link rel="canonical" href="https://course.techtycoon.in/community" />
        <meta
          name="description"
          content="Join Tech Tycoon AI Community: Advance Live Claude Masterclass (20 Days), 10+ AI Bundle Platform Access, and Lifetime Access. Combined value ₹70,000 — 50% OFF (₹35,000) with coupon."
        />
      </Helmet>

      {/* Top Promo Strip */}
      <div className="bg-[#0B1B3F] text-white py-2.5 px-4 text-center text-xs sm:text-sm font-medium border-b border-sky-500/30">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-sky-400" />
            <span>
              <strong className="text-sky-300">EXCLUSIVE COMMUNITY BUNDLE:</strong> Combined 3-in-1
              Access — Have a coupon code? Unlock <strong className="text-amber-300">50% OFF</strong>
            </span>
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/95 border-b border-slate-200/90 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Tech Tycoon Academy" className="h-9 w-auto object-contain" />
            <div>
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-[#0B1B3F] block leading-none">
                Tech Tycoon Academy
              </span>
              <span className="text-[11px] text-sky-600 font-semibold">AI Community Bundle</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#programs" className="hover:text-sky-600 transition-colors">
              3 Programs
            </a>
            <a href="#bundle-pricing" className="hover:text-sky-600 transition-colors">
              Bundle Offer
            </a>
            <a href="#faq" className="hover:text-sky-600 transition-colors">
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] hover:from-[#0369A1] hover:to-[#1E40AF] text-white text-xs sm:text-sm font-bold shadow-md shadow-sky-500/25 transition-all"
          >
            Claim Bundle
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 bg-gradient-to-b from-sky-50/80 via-white to-[#F8FAFC] border-b border-slate-200/70">
        {/* Subtle Architectural Grid + Ambient Glows */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ y: [0, -16, 0], x: [0, 12, 0], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-20 left-1/4 w-[480px] h-[340px] bg-sky-200/60 blur-[110px] rounded-full"
          />
          <motion.div
            animate={{ y: [0, 16, 0], x: [0, -14, 0], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-10 right-1/4 w-[420px] h-[280px] bg-blue-200/50 blur-[110px] rounded-full"
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sky-200 shadow-sm text-sky-700 text-xs font-bold uppercase tracking-wider"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Tech Tycoon Exclusive AI Community
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#0B1B3F] leading-[1.08]"
            >
              Master AI Agents &amp; Automation{' '}
              <span className="bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#0B1B3F] bg-clip-text text-transparent">
                in One Unified Community.
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Get our <strong className="text-[#0B1B3F]">15-Day Live AI Agent Masterclass</strong>,{' '}
              <strong className="text-[#0B1B3F]">10+ AI Bundle Platform Access</strong>, and{' '}
              <strong className="text-[#0B1B3F]">Lifetime Access</strong> together in one complete ecosystem led by{' '}
              <strong className="text-sky-700">Antony Praveen</strong>.
            </motion.p>

            {/* Primary & Secondary Hero CTAs */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] hover:from-[#0369A1] hover:to-[#1E40AF] text-white font-bold text-base shadow-xl shadow-sky-500/25 transition-all"
              >
                Claim All-Access Bundle — {formatINR(finalPrice)}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('programs');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0B1B3F] font-bold text-sm shadow-sm transition-all"
              >
                Explore 3 Programs
              </button>
            </motion.div>

            {/* 4-Metric Trust Bar (Divided into 2 Color-Coded Groups) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
            >
              {[
                {
                  icon: <Clock className="w-4 h-4 text-sky-600" />,
                  label: 'Live Cohort',
                  val: '15 Days Live',
                  cardCls: 'bg-sky-50/90 border-sky-200',
                  labelCls: 'text-sky-700',
                  valCls: 'text-[#0B1B3F]',
                },
                {
                  icon: <Sparkles className="w-4 h-4 text-sky-600" />,
                  label: 'Schedule',
                  val: '1 Hr Daily Online',
                  cardCls: 'bg-sky-50/90 border-sky-200',
                  labelCls: 'text-sky-700',
                  valCls: 'text-[#0B1B3F]',
                },
                {
                  icon: <Layers className="w-4 h-4 text-emerald-600" />,
                  label: 'Platform',
                  val: '10+ AI Courses',
                  cardCls: 'bg-emerald-50/90 border-emerald-200',
                  labelCls: 'text-emerald-700',
                  valCls: 'text-[#064E3B]',
                },
                {
                  icon: <InfinityIcon className="w-4 h-4 text-emerald-600" />,
                  label: 'Validity',
                  val: 'Lifetime Access',
                  cardCls: 'bg-emerald-50/90 border-emerald-200',
                  labelCls: 'text-emerald-700',
                  valCls: 'text-[#064E3B]',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`${stat.cardCls} border rounded-xl p-3 text-left shadow-sm`}
                >
                  <div className={`flex items-center gap-1.5 text-[11px] font-bold mb-0.5 ${stat.labelCls}`}>
                    {stat.icon}
                    <span>{stat.label}</span>
                  </div>
                  <div className={`text-xs sm:text-sm font-extrabold ${stat.valCls}`}>{stat.val}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Ecosystem Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-white border border-slate-200/90 shadow-2xl shadow-sky-900/10 overflow-hidden">
              {/* Deep Navy Card Header */}
              <div className="bg-gradient-to-r from-[#0B1B3F] to-[#132E63] px-6 py-4 text-white flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
                    3-in-1 All-Access Pass
                  </span>
                  <h2 className="text-lg font-extrabold leading-tight">
                    Community Ecosystem
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-400/20 border border-sky-300/30 text-sky-200 text-xs font-bold">
                  {appliedCoupon ? '50% OFF' : '3 Programs'}
                </span>
              </div>

              {/* 3 Stacked Items */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0B1B3F]">Build Your AI Agent in 15 Days</div>
                      <div className="text-[11px] text-slate-500">Daily 1-Hr Online Live Session</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-extrabold text-[#0B1B3F]">
                      {appliedCoupon ? '₹10,000' : '₹20,000'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0B1B3F]">10+ AI Bundle Platform</div>
                      <div className="text-[11px] text-slate-500">10+ Full-Length AI Courses</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-extrabold text-[#0B1B3F]">
                      {appliedCoupon ? '₹15,000' : '₹30,000'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <InfinityIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0B1B3F]">Lifetime Platform Access</div>
                      <div className="text-[11px] text-slate-500">All Future Updates Included</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-extrabold text-[#0B1B3F]">
                      {appliedCoupon ? '₹10,000' : '₹20,000'}
                    </div>
                  </div>
                </div>

                <div className="pt-3 mt-1 border-t border-slate-100 flex items-center justify-between px-1">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Total Bundle Value
                    </div>
                    <div className="flex items-baseline gap-2">
                      {appliedCoupon && (
                        <span className="text-sm text-slate-400 line-through font-semibold">
                          ₹70,000
                        </span>
                      )}
                      <span className="text-2xl font-extrabold text-[#0B1B3F]">
                        {formatINR(finalPrice)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="px-5 py-2.5 rounded-xl bg-[#0B1B3F] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-md transition-colors"
                  >
                    Register Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3 Cards Section */}
      <section id="programs" className="scroll-mt-20 py-10 px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {/* CARD 1: Advance Live Claude Masterclass 20 Days */}
            <div className="group flex flex-col rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-200/60 hover:shadow-xl hover:border-sky-300 transition-all overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-[#0B1B3F] to-sky-500" />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    Live Cohort
                  </span>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    15 Days
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B3F] leading-snug">
                  Build Your AI Agent in 15 Days
                </h2>
                <p className="text-xs font-bold text-sky-600 mt-1">
                  Advance Live Claude • Daily 1-Hr Online Live
                </p>

                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Master Claude AI, Claude Code, custom MCP servers, 250+ Skills, and autonomous multi-agent workflows live with Antony Praveen.
                </p>

                <ul className="space-y-2.5 mt-5 mb-6 text-xs sm:text-sm text-slate-700 flex-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    15 Daily 1-Hour Online Live Sessions + Recordings
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    Claude Code, MCP Integrations &amp; Automation
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    Live Capstone Project &amp; Certification
                  </li>
                </ul>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-slate-500">Individual Value</span>
                    <span className="text-2xl font-extrabold text-[#0B1B3F]">₹20,000</span>
                  </div>
                  <Link
                    to="/build_agent"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[#0369A1] font-bold text-sm transition-colors"
                  >
                    View /build_agent Page
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* CARD 2: 10+ AI Bundle Platform Access */}
            <div className="group flex flex-col rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-200/60 hover:shadow-xl hover:border-blue-300 transition-all overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-sky-500 to-blue-600" />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-bold uppercase tracking-wider">
                    <Layers className="w-3.5 h-3.5" />
                    Platform Access
                  </span>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    10+ Courses
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B3F] leading-snug">
                  10+ AI Bundle Platform Access
                </h2>
                <p className="text-xs font-bold text-blue-600 mt-1">
                  All-in-One AI Learning Platform
                </p>

                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Complete access to 10+ advanced AI courses covering filmmaking, business automation, marketing, design, finance, and prompt engineering.
                </p>

                <ul className="space-y-2.5 mt-5 mb-6 text-xs sm:text-sm text-slate-700 flex-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    10+ Full-Length Advanced AI Courses
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    AI Filmmaking, Automation &amp; Passive Income
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    Zero Coding • Business-First Curriculum
                  </li>
                </ul>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-slate-500">Platform Access Value</span>
                    <span className="text-2xl font-extrabold text-[#0B1B3F]">₹30,000</span>
                  </div>
                  <a
                    href="https://course.techtycoon.in/ai-bundle/"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold text-sm transition-colors"
                  >
                    View /ai-bundle Page
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* CARD 3: Combined with 2nd Card — Lifetime Access */}
            <div className="group flex flex-col rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-200/60 hover:shadow-xl hover:border-emerald-300 transition-all overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-emerald-500 to-teal-500" />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold uppercase tracking-wider">
                    <InfinityIcon className="w-3.5 h-3.5" />
                    Lifetime Upgrade
                  </span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    No Renewals
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B3F] leading-snug">
                  Lifetime Access
                </h2>
                <p className="text-xs font-bold text-emerald-600 mt-1">
                  Combined with 10+ AI Bundle Platform
                </p>

                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  Upgrade your 10+ AI Bundle Platform Access to permanent Lifetime Access — keep every course, future update, and new AI module forever.
                </p>

                <ul className="space-y-2.5 mt-5 mb-6 text-xs sm:text-sm text-slate-700 flex-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    Lifetime Access to 10+ AI Bundle Platform
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    All Future Course Additions &amp; Updates Free
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    Priority Community Support &amp; Resource Vault
                  </li>
                </ul>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-slate-500">Lifetime Upgrade Price</span>
                    <span className="text-2xl font-extrabold text-[#0B1B3F]">₹20,000</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold text-sm transition-colors"
                  >
                    Claim Combined Bundle
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Combined Bundle Pricing + 50% Coupon Section */}
      <section id="bundle-pricing" className="py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/70 p-6 sm:p-10">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Left Breakdown */}
            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                Complete 3-in-1 Community Bundle
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B3F]">
                Get All 3 Together in One Bundle
              </h2>

              <div className="space-y-2.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4">
                <div className="flex items-center justify-between text-slate-700">
                  <span>1. Advance Live Claude Masterclass (20 Days)</span>
                  <span className="font-bold text-[#0B1B3F]">
                    {appliedCoupon ? (
                      <>
                        <span className="line-through text-slate-400 font-normal mr-1.5">₹20,000</span>
                        ₹10,000
                      </>
                    ) : (
                      '₹20,000'
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span>2. 10+ AI Bundle Platform Access</span>
                  <span className="font-bold text-[#0B1B3F]">
                    {appliedCoupon ? (
                      <>
                        <span className="line-through text-slate-400 font-normal mr-1.5">₹30,000</span>
                        ₹15,000
                      </>
                    ) : (
                      '₹30,000'
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span>3. Lifetime Access (10+ AI Bundle Platform)</span>
                  <span className="font-bold text-[#0B1B3F]">
                    {appliedCoupon ? (
                      <>
                        <span className="line-through text-slate-400 font-normal mr-1.5">₹20,000</span>
                        ₹10,000
                      </>
                    ) : (
                      '₹20,000'
                    )}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between font-bold text-base">
                  <span className="text-[#0B1B3F]">Combined Total Price</span>
                  <span className={appliedCoupon ? 'line-through text-slate-400' : 'text-[#0B1B3F]'}>
                    ₹70,000
                  </span>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-emerald-700 font-bold">
                    <span>Coupon Applied ({appliedCoupon} — 50% OFF)</span>
                    <span>- ₹35,000</span>
                  </div>
                )}
              </div>

              {/* Coupon Box */}
              <div className="space-y-2">
                <label htmlFor="community-coupon" className="block text-xs font-bold text-slate-700">
                  Have a Coupon Code?
                </label>

                <div className="flex gap-2">
                  <input
                    id="community-coupon"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        applyCouponCode(couponInput);
                      }
                    }}
                    placeholder="Enter your coupon code"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-[#0B1B3F] text-sm font-mono uppercase placeholder:normal-case placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
                  />
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => applyCouponCode(couponInput)}
                      className="px-5 py-2.5 rounded-xl bg-[#0B1B3F] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors"
                    >
                      Apply
                    </button>
                  )}
                </div>

                {couponFeedback && (
                  <p
                    className={`text-xs font-semibold flex items-center gap-1.5 ${
                      couponFeedback.type === 'success' ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {couponFeedback.type === 'success' && <Check className="w-3.5 h-3.5" />}
                    {couponFeedback.text}
                  </p>
                )}
              </div>
            </div>

            {/* Right Navy Brand Price & CTA Box */}
            <div className="md:col-span-5 rounded-2xl bg-gradient-to-b from-[#0B1B3F] to-[#0F295C] text-white p-6 text-center space-y-5 shadow-xl">
              <div>
                <p className="text-xs uppercase tracking-widest text-sky-300 font-bold">
                  {appliedCoupon ? '50% Offer Unlocked' : 'Combined Bundle Price'}
                </p>
                <div className="mt-2 flex items-center justify-center gap-2.5">
                  {appliedCoupon && (
                    <span className="text-lg text-slate-400 line-through font-semibold">
                      ₹70,000
                    </span>
                  )}
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    {formatINR(finalPrice)}
                  </span>
                </div>
                <p className="text-xs text-sky-200 font-medium mt-2">
                  {appliedCoupon
                    ? 'You save ₹35,000 with 50% OFF coupon!'
                    : 'Enter your coupon code to unlock 50% OFF'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] hover:from-[#7DD3FC] hover:to-[#38BDF8] text-[#0B1B3F] font-extrabold text-sm sm:text-base shadow-lg shadow-sky-500/30 transition-all inline-flex items-center justify-center gap-2"
              >
                Register Now
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Instant Access • Secure Razorpay Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens After Enrollment */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B3F] text-center mb-8">
            How Onboarding Works
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: <Mail className="w-5 h-5 text-sky-600" />,
                step: 'Step 01',
                title: 'Instant Confirmation & Invoice',
                desc: 'Receive your payment confirmation and official PDF invoice immediately in your inbox.',
              },
              {
                icon: <Layers className="w-5 h-5 text-blue-600" />,
                step: 'Step 02',
                title: '10+ AI Platform Lifetime Access',
                desc: 'Unlock all 10+ AI courses and future platform updates in one unified dashboard.',
              },
              {
                icon: <Rocket className="w-5 h-5 text-emerald-600" />,
                step: 'Step 03',
                title: 'Join 15-Day Live AI Agent Cohort',
                desc: 'Get your live session schedule, community group invite, and starter templates.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                    {item.step}
                  </span>
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-[#0B1B3F]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Strip */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-200 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 rounded-2xl bg-white border border-slate-200 shadow-sm p-6">
          <img
            src={antonyImage}
            alt="Antony Praveen"
            className="w-24 h-24 rounded-2xl object-cover object-top border-2 border-sky-200 shrink-0"
          />
          <div className="text-center sm:text-left space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Led by Antony Praveen
            </span>
            <h3 className="text-lg font-extrabold text-[#0B1B3F]">
              AI Engineer, Founder &amp; Trainer at Tech Tycoon Academy
            </h3>
            <p className="text-sm text-slate-600">
              Learn practical AI engineering, Claude automation, and business growth systems inside one unified community.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 px-4 sm:px-6 border-t border-slate-200 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1B3F] text-center mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {COMMUNITY_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-slate-50 border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0B1B3F]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-10 pb-24 sm:pb-10 px-4 text-center border-t border-slate-200 bg-[#F8FAFC] text-xs text-slate-500">
        <div className="max-w-4xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-4 text-slate-600 font-medium">
            <Link to="/privacy-policy" className="hover:text-[#0B1B3F]">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-[#0B1B3F]">
              Terms of Service
            </Link>
            <Link to="/refund-policy" className="hover:text-[#0B1B3F]">
              Refund Policy
            </Link>
          </div>
          <p>© {new Date().getFullYear()} Tech Tycoon Academy. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Compact Single-Screen Register Now Popup (Portal to document.body, Non-Scrollable) */}
      {modalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-[#0B1B3F]/70 backdrop-blur-sm"
              onClick={() => {
                setModalOpen(false);
                setPaymentSuccess(null);
              }}
            />
            <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-5 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                setPaymentSuccess(null);
              }}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 text-slate-400 hover:text-[#0B1B3F] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {paymentSuccess ? (
              <div className="text-center py-5 space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B1B3F]">
                  Welcome to Tech Tycoon Community!
                </h3>
                <p className="text-sm text-slate-600">
                  Your payment of{' '}
                  <strong className="text-[#0B1B3F]">{formatINR(paymentSuccess.amount)}</strong> is
                  confirmed. Payment ID:{' '}
                  <span className="font-mono text-sky-700 font-semibold">
                    {paymentSuccess.paymentId}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="mb-3 pb-2.5 border-b border-slate-100 pr-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                      Combined 3-in-1 Community Bundle
                    </span>
                    <div className="text-right">
                      {appliedCoupon && (
                        <span className="line-through text-slate-400 text-xs mr-1.5">₹70,000</span>
                      )}
                      <strong className="text-[#0B1B3F] text-base">{formatINR(finalPrice)}</strong>
                    </div>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B1B3F]">Register Now</h3>
                </div>

                <form onSubmit={handleCheckoutSubmit} className="space-y-3">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-[#0B1B3F] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-[#0B1B3F] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      WhatsApp / Phone Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="w-28 px-2 py-2 rounded-xl bg-slate-50 border border-slate-300 text-[#0B1B3F] text-xs focus:outline-none focus:border-sky-500"
                      >
                        {countryCodes.map((c) => (
                          <option key={`${c.code}-${c.name}`} value={c.code}>
                            {c.code} ({c.name.slice(0, 12)})
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-[#0B1B3F] text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Coupon Code (Optional)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            applyCouponCode(couponInput);
                          }
                        }}
                        placeholder="Enter coupon code"
                        className="flex-1 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-300 text-[#0B1B3F] text-xs font-mono uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-sky-500"
                      />
                      {appliedCoupon ? (
                        <button
                          type="button"
                          onClick={removeCoupon}
                          className="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold"
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => applyCouponCode(couponInput)}
                          className="px-4 py-1.5 rounded-xl bg-[#0B1B3F] hover:bg-slate-800 text-white text-xs font-bold"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                    {couponFeedback && (
                      <p
                        className={`text-[11px] mt-1 font-semibold ${
                          couponFeedback.type === 'success' ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {couponFeedback.text}
                      </p>
                    )}
                  </div>

                  {formError && (
                    <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] hover:from-[#0369A1] hover:to-[#1E40AF] text-white font-bold text-sm shadow-lg shadow-sky-500/25 transition-all disabled:opacity-60"
                  >
                    {submitting ? 'Opening Checkout...' : `Pay ${formatINR(finalPrice)} Now`}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>100% Secure Razorpay Checkout • Instant Access</span>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* Mobile Sticky CTA Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <div>
          <div className="text-[11px] text-slate-500 font-semibold leading-none">
            {appliedCoupon ? '50% OFF Applied' : '3-in-1 Bundle'}
          </div>
          <div className="text-lg font-extrabold text-[#0B1B3F] leading-tight">
            {formatINR(finalPrice)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] text-white font-bold text-sm inline-flex items-center gap-1.5 shadow-md"
        >
          Claim Bundle
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Community;
