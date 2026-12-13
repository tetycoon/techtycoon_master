import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Sparkles,
  Layers,
  Infinity as InfinityIcon,
  CheckCircle2,
  ArrowRight,
  Tag,
  ShieldCheck,
  Lock,
  ExternalLink,
  X,
  Check,
  Zap,
  Award,
  Users,
  ChevronDown,
  Mail,
  Rocket,
} from 'lucide-react';
import logo from '../assets/tech_tycoon_logo.png';
import antonyImage from '../assets/trainer-photo.png';
import { countryCodes } from '../lib/countryCodes';
import { startCommunityCheckout } from '../lib/communityCheckout';

const COMBINED_ORIGINAL_PRICE = 100000; // ₹1,00,000 (1 Lakh)
const VALID_COUPONS = new Set(['AIANTONY']);

const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

const COMMUNITY_FAQS = [
  {
    q: 'What is included in the 3-in-1 Community Bundle?',
    a: 'You get full access to the 20-Day Advance Live Claude Masterclass (/advance_claude), 10+ AI Bundle Platform Access (/ai-bundle/), and the Lifetime Access upgrade for the 10+ AI Bundle Platform.',
  },
  {
    q: 'Is this a one-time payment or a recurring subscription?',
    a: 'It is a one-time payment with no recurring renewal fees for your Lifetime Access to the 10+ AI Bundle Platform.',
  },
  {
    q: 'How do I receive access after payment?',
    a: 'Immediately after Razorpay payment confirmation, you receive an automated confirmation email with your Non-GST PDF invoice and onboarding instructions.',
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
        text: `Coupon ${code} applied! 50% OFF (₹50,000 saved) unlocked.`,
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
      themeColor: '#0EA5E9',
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
    <div className="min-h-screen bg-[#060913] text-slate-100 font-sans selection:bg-sky-500/30 selection:text-sky-200">
      <Helmet>
        <title>Tech Tycoon AI Community — 3-in-1 All-Access Bundle</title>
        <link rel="canonical" href="https://course.techtycoon.in/community" />
        <meta
          name="description"
          content="Join Tech Tycoon AI Community: Advance Live Claude Masterclass (20 Days), 10+ AI Bundle Platform Access, and Lifetime Access. Combined value ₹1,00,000 — 50% OFF with coupon."
        />
      </Helmet>

      {/* Top Promo Strip */}
      <div className="bg-gradient-to-r from-sky-600 via-indigo-600 to-amber-500 text-white py-2.5 px-4 text-center text-xs sm:text-sm font-semibold">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-1.5">
            <Tag className="w-4 h-4" />
            LIMITED COMMUNITY OFFER: Have a coupon code? Unlock <strong>50% OFF</strong> (₹1,00,000 → ₹50,000)
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#060913]/85 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="Tech Tycoon Academy" className="h-8 w-auto object-contain" />
            <div>
              <span className="font-bold text-sm sm:text-base tracking-tight text-white block leading-none">
                Tech Tycoon
              </span>
              <span className="text-[11px] text-sky-400 font-medium">AI Community</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#bundle-pricing"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-bold shadow-lg shadow-sky-500/20 transition-all"
            >
              Claim Bundle
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-12 px-4 sm:px-6">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[520px] h-[360px] bg-sky-500/15 blur-[130px] rounded-full" />
          <div className="absolute top-10 right-1/4 w-[460px] h-[320px] bg-amber-500/10 blur-[130px] rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-sky-500/30 text-sky-300 text-xs font-semibold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            Tech Tycoon Exclusive AI Community
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
            One Community.{' '}
            <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-amber-300 bg-clip-text text-transparent">
              Three Powerhouse Programs.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Get our <strong className="text-white">20-Day Advance Live Claude Masterclass</strong>,{' '}
            <strong className="text-white">10+ AI Bundle Platform Access</strong>, and{' '}
            <strong className="text-white">Lifetime Access</strong> together in one complete ecosystem built by{' '}
            <strong className="text-sky-300">Antony Praveen</strong>.
          </p>
        </div>
      </section>

      {/* 3 Cards Section */}
      <section className="py-8 px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {/* CARD 1: Advance Live Claude Masterclass 20 Days */}
            <div className="flex flex-col rounded-2xl bg-gradient-to-b from-stone-900/95 to-slate-950 border border-amber-500/40 p-6 shadow-xl hover:border-amber-400/70 transition-all">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Card 01 • Live Cohort
                </span>
                <span className="text-xs font-bold text-slate-400">20 Days</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                Advance Live Claude Masterclass
              </h2>
              <p className="text-xs font-semibold text-amber-400 mt-1">
                20 Days Intensive Live Training
              </p>

              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Master Claude AI, Claude Code, custom MCP servers, 250+ Skills, and autonomous multi-agent workflows live with Antony Praveen.
              </p>

              <ul className="space-y-2.5 mt-5 mb-6 text-xs sm:text-sm text-slate-200 flex-1">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  20 Live Daily Interactive Sessions + Recordings
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  Claude Code, MCP Integrations &amp; Automation
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  Live Capstone Project &amp; Certification
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">Individual Value</span>
                  <span className="text-2xl font-extrabold text-white">₹50,000</span>
                </div>
                <Link
                  to="/advance_claude"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 font-semibold text-sm transition-colors"
                >
                  View /advance_claude Page
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* CARD 2: 10+ AI Bundle Platform Access */}
            <div className="flex flex-col rounded-2xl bg-gradient-to-b from-slate-900/95 to-slate-950 border border-sky-500/40 p-6 shadow-xl hover:border-sky-400/70 transition-all">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-[11px] font-bold uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5" />
                  Card 02 • Platform
                </span>
                <span className="text-xs font-bold text-slate-400">10+ Courses</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                10+ AI Bundle Platform Access
              </h2>
              <p className="text-xs font-semibold text-sky-400 mt-1">
                All-in-One AI Learning Platform
              </p>

              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Complete access to 10+ advanced AI courses covering filmmaking, business automation, marketing, design, finance, and prompt engineering.
              </p>

              <ul className="space-y-2.5 mt-5 mb-6 text-xs sm:text-sm text-slate-200 flex-1">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  10+ Full-Length Advanced AI Courses
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  AI Filmmaking, Automation &amp; Passive Income
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  Zero Coding • Business-First Curriculum
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">Platform Access Value</span>
                  <span className="text-2xl font-extrabold text-white">₹30,000</span>
                </div>
                <a
                  href="https://course.techtycoon.in/ai-bundle/"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-200 font-semibold text-sm transition-colors"
                >
                  View /ai-bundle Page
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* CARD 3: Combined with 2nd Card — Lifetime Access */}
            <div className="flex flex-col rounded-2xl bg-gradient-to-b from-indigo-950/90 to-slate-950 border border-emerald-500/40 p-6 shadow-xl hover:border-emerald-400/70 transition-all relative overflow-hidden">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                  <InfinityIcon className="w-3.5 h-3.5" />
                  Card 03 • Combined Upgrade
                </span>
                <span className="text-xs font-bold text-emerald-300">No Renewals</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                Lifetime Access
              </h2>
              <p className="text-xs font-semibold text-emerald-400 mt-1">
                Combined with 10+ AI Bundle Platform
              </p>

              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                Upgrade your 10+ AI Bundle Platform Access to permanent Lifetime Access — keep every course, future update, and new AI module forever.
              </p>

              <ul className="space-y-2.5 mt-5 mb-6 text-xs sm:text-sm text-slate-200 flex-1">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  Lifetime Access to 10+ AI Bundle Platform
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  All Future Course Additions &amp; Updates Free
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  Priority Community Support &amp; Resource Vault
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">Lifetime Upgrade Price</span>
                  <span className="text-2xl font-extrabold text-white">₹20,000</span>
                </div>
                <a
                  href="#bundle-pricing"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-200 font-semibold text-sm transition-colors"
                >
                  Included in Bundle
                  <Zap className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Combined Bundle Pricing + 50% Coupon Section */}
      <section id="bundle-pricing" className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/70 border border-slate-700/80 p-6 sm:p-10 shadow-2xl">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Left Breakdown */}
            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                Complete 3-Card Community Bundle
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Get All 3 Together &amp; Save 50%
              </h2>

              <div className="space-y-2.5 text-sm bg-slate-950/70 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center justify-between text-slate-300">
                  <span>1. Advance Live Claude Masterclass (20 Days)</span>
                  <span className="font-semibold text-white">₹50,000</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>2. 10+ AI Bundle Platform Access</span>
                  <span className="font-semibold text-white">₹30,000</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>3. Lifetime Access (2nd Card Combined)</span>
                  <span className="font-semibold text-white">₹20,000</span>
                </div>
                <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between font-bold text-base">
                  <span className="text-slate-200">Combined Total Price</span>
                  <span className={appliedCoupon ? 'line-through text-slate-400' : 'text-white'}>
                    ₹1,00,000
                  </span>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-emerald-400 font-semibold">
                    <span>Coupon Applied ({appliedCoupon} — 50% OFF)</span>
                    <span>- ₹50,000</span>
                  </div>
                )}
              </div>

              {/* Coupon Box */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="community-coupon" className="text-xs font-semibold text-slate-300">
                    Have a Coupon Code?
                  </label>
                </div>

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
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm font-mono uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-sky-500"
                  />
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => applyCouponCode(couponInput)}
                      className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-bold transition-colors"
                    >
                      Apply
                    </button>
                  )}
                </div>

                {couponFeedback && (
                  <p
                    className={`text-xs font-medium flex items-center gap-1.5 ${
                      couponFeedback.type === 'success' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {couponFeedback.type === 'success' && <Check className="w-3.5 h-3.5" />}
                    {couponFeedback.text}
                  </p>
                )}
              </div>
            </div>

            {/* Right Price & CTA Box */}
            <div className="md:col-span-5 rounded-2xl bg-slate-950/90 border border-sky-500/40 p-6 text-center space-y-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
                  {appliedCoupon ? '50% Offer Unlocked' : 'Combined Bundle Price'}
                </p>
                <div className="mt-2 flex items-center justify-center gap-2.5">
                  {appliedCoupon && (
                    <span className="text-lg text-slate-500 line-through font-semibold">
                      ₹1,00,000
                    </span>
                  )}
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    {formatINR(finalPrice)}
                  </span>
                </div>
                <p className="text-xs text-emerald-400 font-semibold mt-1.5">
                  {appliedCoupon
                    ? 'You save ₹50,000 with 50% OFF coupon!'
                    : 'Enter your coupon code to unlock 50% OFF'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-bold text-sm sm:text-base shadow-xl shadow-sky-900/30 transition-all inline-flex items-center justify-center gap-2"
              >
                Unlock Community Bundle
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Instant Access • Secure Razorpay Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mentor Strip */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-800/80">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 rounded-2xl bg-slate-900/60 border border-slate-800 p-6">
          <img
            src={antonyImage}
            alt="Antony Praveen"
            className="w-24 h-24 rounded-2xl object-cover object-top border border-sky-500/40 shrink-0"
          />
          <div className="text-center sm:text-left space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              Led by Antony Praveen
            </span>
            <h3 className="text-lg font-bold text-white">
              AI Engineer, Founder &amp; Trainer at Tech Tycoon Academy
            </h3>
            <p className="text-sm text-slate-300">
              Learn practical AI engineering, Claude automation, and business growth systems inside one unified community.
            </p>
          </div>
        </div>
      </section>

      {/* What Happens After Enrollment */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-800/80 bg-slate-950/40">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white text-center mb-8">
            How Onboarding Works
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                icon: <Mail className="w-5 h-5 text-sky-400" />,
                step: 'Step 01',
                title: 'Instant Confirmation & Invoice',
                desc: 'Receive your payment confirmation and official PDF invoice immediately in your inbox.',
              },
              {
                icon: <Layers className="w-5 h-5 text-emerald-400" />,
                step: 'Step 02',
                title: '10+ AI Platform Lifetime Access',
                desc: 'Unlock all 10+ AI courses and future platform updates in one unified dashboard.',
              },
              {
                icon: <Rocket className="w-5 h-5 text-amber-400" />,
                step: 'Step 03',
                title: 'Join 20-Day Live Claude Cohort',
                desc: 'Get your live session schedule, community group invite, and starter templates.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                    {item.step}
                  </span>
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-800/80">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white text-center mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {COMMUNITY_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-slate-900/70 border border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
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
      <footer className="pt-10 pb-24 sm:pb-10 px-4 text-center border-t border-slate-800/80 text-xs text-slate-500">
        <div className="max-w-4xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-4 text-slate-400">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white">Terms of Service</Link>
            <Link to="/refund-policy" className="hover:text-white">Refund Policy</Link>
          </div>
          <p>© {new Date().getFullYear()} Tech Tycoon Academy. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Checkout Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                setPaymentSuccess(null);
              }}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {paymentSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Welcome to Tech Tycoon Community!</h3>
                <p className="text-sm text-slate-300">
                  Your payment of <strong>{formatINR(paymentSuccess.amount)}</strong> is confirmed.
                  Payment ID:{' '}
                  <span className="font-mono text-sky-300">{paymentSuccess.paymentId}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-full py-3 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    3-in-1 Community Bundle
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">Complete Your Enrollment</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Payable Amount:{' '}
                    <strong className="text-white text-sm">{formatINR(finalPrice)}</strong>{' '}
                    {appliedCoupon ? (
                      <span className="text-emerald-400 font-semibold">
                        (50% OFF via {appliedCoupon})
                      </span>
                    ) : (
                      <span className="text-slate-400">(Have a coupon? Enter below)</span>
                    )}
                  </p>
                </div>

                <form onSubmit={handleCheckoutSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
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
                        className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-sky-500"
                      />
                      {appliedCoupon ? (
                        <button
                          type="button"
                          onClick={removeCoupon}
                          className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => applyCouponCode(couponInput)}
                          className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                    {couponFeedback && (
                      <p
                        className={`text-[11px] mt-1 font-medium ${
                          couponFeedback.type === 'success' ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {couponFeedback.text}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-sky-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-sky-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      WhatsApp / Phone Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="w-28 px-2 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-sky-500"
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
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-sky-500"
                        required
                      />
                    </div>
                  </div>

                  {formError && (
                    <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-bold text-sm transition-all disabled:opacity-60"
                  >
                    {submitting ? 'Opening Checkout...' : `Pay ${formatINR(finalPrice)} Now`}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>100% Secure Razorpay Checkout • Instant Access</span>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
      {/* Mobile Sticky CTA Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#060913]/95 backdrop-blur-lg border-t border-slate-800 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="text-[11px] text-slate-400 leading-none">
            {appliedCoupon ? '50% OFF Applied' : '3-in-1 Bundle'}
          </div>
          <div className="text-lg font-extrabold text-white leading-tight">
            {formatINR(finalPrice)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-bold text-sm inline-flex items-center gap-1.5 shadow-lg"
        >
          Enroll Now
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Community;
