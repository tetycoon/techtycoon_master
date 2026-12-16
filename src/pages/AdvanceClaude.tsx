import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowRight,
  Terminal,
  Cpu,
  Layers,
  Zap,
  Users,
  Award,
  Code2,
  Bot,
  BookOpen,
  ChevronDown,
  X,
  Lock,
  Flame,
  ArrowLeft,
} from 'lucide-react';
import logo from '../assets/tech_tycoon_logo.png';
import antonyImage from '../assets/trainer-photo.png';
import { countryCodes } from '../lib/countryCodes';
import { startCommunityCheckout } from '../lib/communityCheckout';

interface Phase {
  phase: string;
  days: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  topics: string[];
}

const CURRICULUM_PHASES: Phase[] = [
  {
    phase: 'Phase 01',
    days: 'Days 1 – 4',
    title: 'Prompt Architecture & Context Engineering',
    subtitle: 'Move beyond basic chat into deterministic, high-precision Claude outputs.',
    icon: <Sparkles className="w-5 h-5 text-amber-400" />,
    topics: [
      'Day 1: Claude Ecosystem Deep Dive — Opus, Sonnet, Haiku & Extended Thinking',
      'Day 2: XML-Structured Prompting, System Instructions & Output Contracts',
      'Day 3: Claude Projects, Knowledge Bases & Interactive Artifacts',
      'Day 4: Business Research, SOP Generation & Multi-Document Synthesis',
    ],
  },
  {
    phase: 'Phase 02',
    days: 'Days 5 – 8',
    title: 'Claude Skills, Workflows & Business Automation',
    subtitle: 'Package repeatable expertise into plug-and-play Claude Skills & pipelines.',
    icon: <Layers className="w-5 h-5 text-orange-400" />,
    topics: [
      'Day 5: Designing Modular Claude Skills for Marketing, Sales & Operations',
      'Day 6: Automated Content Engines — Brand Voice, Copywriting & Visual Briefs',
      'Day 7: Data Analysis, Financial Modeling & Automated Executive Reporting',
      'Day 8: Connecting Claude with Google Workspace, Sheets, Docs & Webhooks',
    ],
  },
  {
    phase: 'Phase 03',
    days: 'Days 9 – 12',
    title: 'Claude Code, MCP Servers & Tool Integrations',
    subtitle: 'Build real software, automate terminals, and connect Claude to live APIs.',
    icon: <Terminal className="w-5 h-5 text-rose-400" />,
    topics: [
      'Day 9: Claude Code Mastery — Agentic Coding from Terminal to Production',
      'Day 10: Model Context Protocol (MCP) Architecture & Custom Server Setup',
      'Day 11: Connecting Claude to Databases, CRMs, GitHub & Internal Tools',
      'Day 12: Security, Guardrails, Automated Testing & Token Optimization',
    ],
  },
  {
    phase: 'Phase 04',
    days: 'Days 13 – 15',
    title: 'Build & Deploy Your Autonomous AI Agent',
    subtitle: 'Ship your multi-agent system and monetize your AI engineering capabilities.',
    icon: <Bot className="w-5 h-5 text-emerald-400" />,
    topics: [
      'Day 13: Multi-Agent Orchestration — Coordinator & Specialist Subagents',
      'Day 14: Packaging, Pricing & Deploying AI Agents for Clients & Businesses',
      'Day 15: Live AI Agent Capstone Showcase, Review & Certification',
    ],
  },
];

const FAQS = [
  {
    q: 'Do I need prior coding experience to join the 15-Day AI Agent & Claude Masterclass?',
    a: 'No prior coding background is required. Days 1–8 focus on no-code/low-code prompt architecture, Claude Projects, and business automation, and Days 9–15 guide you step-by-step through Claude Code, MCP workflows, and building your AI Agent from scratch.',
  },
  {
    q: 'What if I miss a live session during the 15 days?',
    a: 'Every live 1-hour online session is recorded in HD and uploaded to your learning portal along with all prompts, Skill templates, and code repositories so you can review anytime.',
  },
  {
    q: 'How is this different from the 10+ AI Bundle Platform Access?',
    a: 'This 15-day program is a deep, live, cohort-based implementation intensive focused exclusively on building your AI Agent with Claude, Claude Code, MCP servers, and agentic workflows. You can also get it combined with the 10+ AI Bundle and Lifetime Access inside our /community bundle.',
  },
  {
    q: 'Will I receive a certificate upon completion?',
    a: 'Yes! Completing the 15-day masterclass and capstone project earns you an official Tech Tycoon Academy Advance Claude Masterclass certificate.',
  },
];

const AdvanceClaude: React.FC = () => {
  const [activePhase, setActivePhase] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);

  // Registration form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState<{ paymentId: string } | null>(null);

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponFeedback, setCouponFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const COURSE_PRICE = 20000;
  const VALID_COUPONS = new Set(['AIANTONY']);
  const finalPrice = appliedCoupon ? 10000 : COURSE_PRICE;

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
        text: `Coupon ${code} applied! Special price ₹10,000 unlocked.`,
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

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 25 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleEnrollSubmit = async (e: React.FormEvent) => {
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
      product: 'advance_claude',
      route: '/build_agent',
      description: appliedCoupon
        ? `Advance Live Claude Masterclass (20 Days - ${appliedCoupon})`
        : 'Advance Live Claude Masterclass (20 Days)',
      couponCode: appliedCoupon,
      amount: finalPrice,
      originalPrice: COURSE_PRICE,
      themeColor: '#D97757',
      onSuccess: ({ paymentId }) => {
        setSubmitting(false);
        setPaymentSuccess({ paymentId });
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
    <div className="min-h-screen bg-[#0B0A09] text-stone-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      <Helmet>
        <title>Build Your AI Agent in 15 Days | Tech Tycoon Academy</title>
        <link rel="canonical" href="https://course.techtycoon.in/build_agent" />
        <meta
          name="description"
          content="Build Your AI Agent in 15 Days — Daily 1-Hour Online Live Session by Antony Praveen. Master Claude AI, Claude Code, MCP Servers, Skills & Autonomous Agents live."
        />
      </Helmet>

      {/* Top Urgency Bar */}
      <div className="bg-gradient-to-r from-[#D97757] via-amber-600 to-[#D97757] text-white py-2.5 px-4 text-center text-xs sm:text-sm font-semibold tracking-wide">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <Flame className="w-4 h-4 fill-current" />
            NEXT 15-DAY LIVE COHORT FILLING FAST
          </span>
          <span className="bg-black/25 px-2.5 py-0.5 rounded-full font-mono text-xs">
            Closes in {mins}:{secs}
          </span>
          <Link
            to="/community"
            className="underline underline-offset-2 hover:text-amber-100 transition-colors"
          >
            Or save 50% in the Community 3-in-1 Bundle →
          </Link>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0B0A09]/85 border-b border-stone-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/community"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-stone-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Community Bundle</span>
            </Link>
            <div className="h-5 w-px bg-stone-800" />
            <div className="flex items-center gap-2.5">
              <img src={logo} alt="Tech Tycoon Academy" className="h-8 w-auto object-contain" />
              <span className="font-bold text-sm sm:text-base tracking-tight text-white">
                Tech Tycoon Academy
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D97757] hover:bg-[#c56647] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-amber-900/20 transition-all"
          >
            Enroll Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-20 px-4 sm:px-6">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ y: [0, -18, 0], scale: [1, 1.06, 1], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-[#D97757]/18 blur-[130px] rounded-full"
          />
          <motion.div
            animate={{ y: [0, 14, 0], x: [0, -12, 0], opacity: [0.35, 0.65, 0.35] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-0 right-10 w-[400px] h-[300px] bg-amber-500/15 blur-[120px] rounded-full"
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 border border-[#D97757]/40 text-amber-300 text-xs font-semibold uppercase tracking-wider"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              15 Days • Daily 1-Hour Online Live Session
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white"
            >
              Build Your AI Agent{' '}
              <span className="bg-gradient-to-r from-[#D97757] via-amber-400 to-orange-300 bg-clip-text text-transparent">
                in 15 Days
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl"
            >
              Master <strong className="text-white">Claude AI, Claude Code, Custom Skills, MCP Servers &amp; Autonomous Agents</strong> in <strong className="text-white">15 days with a daily 1-hour online live session</strong> led by{' '}
              <strong className="text-amber-300">Antony Praveen</strong>. Go from zero to shipping production AI agents.
            </motion.p>

            {/* Quick Stats */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
            >
              {[
                { icon: <Calendar className="w-4 h-4 text-[#D97757]" />, label: 'Duration', val: '15 Days Live' },
                { icon: <Clock className="w-4 h-4 text-amber-400" />, label: 'Schedule', val: 'Daily 1 Hr Online' },
                { icon: <Code2 className="w-4 h-4 text-emerald-400" />, label: 'Focus', val: 'Skills & MCP' },
                { icon: <Award className="w-4 h-4 text-orange-300" />, label: 'Outcome', val: 'Live AI Agent' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-stone-900/80 border border-stone-800 hover:border-[#D97757]/50 rounded-xl p-3 transition-colors"
                >
                  <div className="flex items-center gap-1.5 text-xs text-stone-400 mb-1">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <div className="text-sm font-bold text-white">{item.val}</div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#D97757] to-amber-600 hover:from-[#c76849] hover:to-amber-500 text-white font-bold text-base shadow-xl shadow-amber-950/50 transition-all"
              >
                Join 15-Day Masterclass — ₹20,000
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <Link
                to="/community"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold text-sm transition-all"
              >
                Get All 3 Programs in /community (50% Off)
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-gradient-to-b from-stone-900 to-stone-950 border border-stone-800 hover:border-[#D97757]/50 p-4 shadow-2xl transition-colors">
              <div className="overflow-hidden rounded-xl border border-stone-800/80 mb-4">
                <img
                  src="/ai-agent-15days-poster.jpg"
                  alt="Build Your AI Agent in 15 Days"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="space-y-2.5 px-1">
                <div className="flex items-center justify-between text-xs text-stone-400">
                  <span>Standalone Program Fee</span>
                  <span className="text-emerald-400 font-semibold">Live Seat Available</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-white">₹20,000</span>
                  <span className="text-xs text-stone-400">15 Days • Daily 1-Hr Online Live</span>
                </div>
                <ul className="space-y-1.5 pt-2 text-xs text-stone-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    15 Daily 1-Hour Online Live Sessions + Recordings
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    Claude Code, MCP Servers &amp; Agentic Workflows
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    250+ Ready-to-Use Claude Skills &amp; Templates
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 15-Day Curriculum */}
      <section className="py-16 px-4 sm:px-6 border-t border-stone-800/80 bg-[#0F0E0C]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D97757]">
              15-Day Structured Roadmap
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2">
              What You Will Master Day by Day
            </h2>
            <p className="text-stone-400 mt-3 text-sm sm:text-base">
              Four intensive 5-day phases designed to take you from structured prompting to autonomous multi-agent systems.
            </p>
          </div>

          {/* Phase Selector Tabs */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {CURRICULUM_PHASES.map((phase, idx) => {
              const active = activePhase === idx;
              return (
                <button
                  key={phase.phase}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    active
                      ? 'bg-stone-900 border-[#D97757] shadow-lg shadow-amber-950/30'
                      : 'bg-stone-900/40 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D97757]">
                      {phase.phase}
                    </span>
                    {phase.icon}
                  </div>
                  <div className="text-xs text-stone-400 font-medium">{phase.days}</div>
                  <div className="text-sm font-bold text-white mt-1 line-clamp-2">{phase.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Phase Details */}
          <div className="rounded-2xl bg-stone-900/80 border border-stone-800 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {CURRICULUM_PHASES[activePhase].phase} • {CURRICULUM_PHASES[activePhase].days}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  {CURRICULUM_PHASES[activePhase].title}
                </h3>
                <p className="text-sm text-stone-400 mt-1">
                  {CURRICULUM_PHASES[activePhase].subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D97757] hover:bg-[#c56647] text-white text-sm font-semibold transition-colors"
              >
                Reserve Your Seat
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid gap-3 pt-6">
              {CURRICULUM_PHASES[activePhase].topics.map((topic) => (
                <div
                  key={topic}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-stone-950/70 border border-stone-800/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#D97757] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-stone-200">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Grid */}
      <section className="py-16 px-4 sm:px-6 border-t border-stone-800/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Built for Action, Not Just Theory
            </h2>
            <p className="text-stone-400 mt-2 text-sm sm:text-base">
              Every session is engineered around real deliverables you can use immediately in your business or career.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: <Terminal className="w-6 h-6 text-[#D97757]" />,
                title: 'Claude Code Workflows',
                desc: 'Learn how to build, refactor, and ship full applications directly from your terminal using agentic coding loops.',
              },
              {
                icon: <Cpu className="w-6 h-6 text-amber-400" />,
                title: 'Custom MCP Servers',
                desc: 'Connect Claude securely to your local files, databases, Notion, Google Sheets, and custom REST APIs.',
              },
              {
                icon: <BookOpen className="w-6 h-6 text-orange-400" />,
                title: '250+ Claude Skills Vault',
                desc: 'Walk away with a curated library of battle-tested system prompts, XML templates, and reusable Skills.',
              },
              {
                icon: <Users className="w-6 h-6 text-emerald-400" />,
                title: 'Live Q&A & Debugging',
                desc: 'Bring your actual business bottlenecks to the live sessions and build solutions alongside Antony Praveen.',
              },
              {
                icon: <Zap className="w-6 h-6 text-sky-400" />,
                title: 'Multi-Agent Systems',
                desc: 'Design coordinator and specialist subagents that research, write, verify, and execute tasks autonomously.',
              },
              {
                icon: <Award className="w-6 h-6 text-rose-400" />,
                title: 'Verified Certification',
                desc: 'Complete your Day 15 AI Agent Capstone Project to earn your official Tech Tycoon Academy certification.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-2xl bg-stone-900/60 border border-stone-800 hover:border-[#D97757]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Section */}
      <section className="py-16 px-4 sm:px-6 border-t border-stone-800/80 bg-[#0F0E0C]">
        <div className="max-w-5xl mx-auto rounded-3xl bg-stone-900/70 border border-stone-800 p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border-2 border-[#D97757]/50 bg-stone-950">
              <img
                src={antonyImage}
                alt="Antony Praveen — AI Engineer & Founder"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="md:col-span-7 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D97757]">
              Your Mentor
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Antony Praveen</h2>
            <p className="text-sm font-medium text-amber-300">
              AI Engineer • Founder &amp; Lead Trainer at Tech Tycoon Academy
            </p>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Antony has trained thousands of founders, working professionals, and creators across India and globally to harness practical AI systems. Over 15 live days (1 hour daily), he breaks down complex Claude engineering into clear, repeatable AI agent workflows you can deploy immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Community Bundle Upsell Banner */}
      <section className="py-14 px-4 sm:px-6 border-t border-stone-800/80">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-[#D97757]/20 via-amber-500/10 to-sky-500/15 border border-[#D97757]/40 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-4 h-4" />
              Best Value Upgrade
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Want this 15-Day AI Agent Masterclass + 10+ AI Bundle + Lifetime Access?
            </h3>
            <p className="text-sm text-stone-300">
              Unlock all 3 programs together on our Community Bundle page — combined value ₹1,00,000, or just{' '}
              <strong className="text-emerald-400">₹50,000 with the 50% OFF coupon code</strong>!
            </p>
          </div>
          <Link
            to="/community"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-stone-950 hover:bg-amber-100 font-bold text-sm transition-colors"
          >
            View /community Bundle
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 border-t border-stone-800/80 bg-[#0F0E0C]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-stone-900/70 border border-stone-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-stone-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-stone-300 leading-relaxed border-t border-stone-800/60 pt-3">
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
      <footer className="pt-10 pb-24 sm:pb-10 px-4 text-center border-t border-stone-800/80 text-xs text-stone-500">
        <div className="max-w-4xl mx-auto space-y-2">
          <div className="flex items-center justify-center gap-4 text-stone-400">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white">Terms of Service</Link>
            <Link to="/refund-policy" className="hover:text-white">Refund Policy</Link>
          </div>
          <p>© {new Date().getFullYear()} Tech Tycoon Academy. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Compact Single-Screen Enrollment Modal (Portal to document.body, Non-Scrollable) */}
      {modalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
              onClick={() => {
                setModalOpen(false);
                setPaymentSuccess(null);
              }}
            />
            <div className="relative z-10 w-full max-w-lg rounded-2xl bg-stone-900 border border-stone-700 p-5 shadow-2xl">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  setPaymentSuccess(null);
                }}
                aria-label="Close modal"
                className="absolute top-3.5 right-3.5 text-stone-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {paymentSuccess ? (
                <div className="text-center py-5 space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Seat Confirmed!</h3>
                  <p className="text-sm text-stone-300">
                    Welcome to Build Your AI Agent in 15 Days (Advance Live Claude Masterclass). Your Payment ID is{' '}
                    <span className="font-mono text-amber-300">{paymentSuccess.paymentId}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-[#D97757] text-white font-semibold text-sm"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-3 pb-2.5 border-b border-stone-800 pr-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97757]">
                        15-Day Live Cohort • Daily 1-Hr Online
                      </span>
                      <div className="text-right">
                        {appliedCoupon && (
                          <span className="line-through text-stone-500 text-xs mr-1.5">₹20,000</span>
                        )}
                        <strong className="text-white text-base">
                          ₹{finalPrice.toLocaleString('en-IN')}
                        </strong>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-white">Build Your AI Agent in 15 Days</h3>
                  </div>

                  <form onSubmit={handleEnrollSubmit} className="space-y-3">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-stone-300 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm focus:outline-none focus:border-[#D97757]"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-stone-300 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm focus:outline-none focus:border-[#D97757]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-stone-300 mb-1">
                        WhatsApp / Phone Number
                      </label>
                      <div className="flex gap-2">
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="w-28 px-2 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-[#D97757]"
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
                          className="flex-1 px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm focus:outline-none focus:border-[#D97757]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-stone-300 mb-1">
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
                          className="flex-1 px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs font-mono uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-[#D97757]"
                        />
                        {appliedCoupon ? (
                          <button
                            type="button"
                            onClick={removeCoupon}
                            className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold"
                          >
                            Remove
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => applyCouponCode(couponInput)}
                            className="px-4 py-1.5 rounded-xl bg-[#D97757] hover:bg-[#c56647] text-white text-xs font-bold"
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

                    {formError && (
                      <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D97757] to-amber-600 hover:from-[#c56647] hover:to-amber-500 text-white font-bold text-sm transition-all disabled:opacity-60"
                    >
                      {submitting
                        ? 'Opening Checkout...'
                        : `Proceed to Pay ₹${finalPrice.toLocaleString('en-IN')}`}
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
                      <Lock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>100% Secure Razorpay Checkout • Instant Confirmation</span>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>,
          document.body
        )}
      {/* Mobile Sticky CTA Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B0A09]/95 backdrop-blur-lg border-t border-stone-800 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="text-[11px] text-stone-400 leading-none">
            {appliedCoupon ? 'Coupon Applied' : '15-Day Live Cohort'}
          </div>
          <div className="text-lg font-extrabold text-white leading-tight">
            ₹{finalPrice.toLocaleString('en-IN')}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D97757] to-amber-600 text-white font-bold text-sm inline-flex items-center gap-1.5 shadow-lg"
        >
          Reserve Seat
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AdvanceClaude;
