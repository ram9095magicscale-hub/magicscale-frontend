import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronDown,
  Clock,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Wallet,
  CalendarClock,
  TrendingUp,
  FileCheck2,
  Headphones,
  Package,
  UserCheck,
  Smartphone,
  Share2,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  Info,
  Gift,
  Users,
  Zap,
  Globe,
  List,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Footer from "../components/Footer";
import { zomatoOnboardingTranslations } from "../data/zomatoOnboardingTranslations";
import heroImg from "../assets/delivery_partner_hero.jpg";
import scooterImg from "../assets/delivery_scooter_bag.jpg";
import riderPhoneImg from "../assets/rider_checking_phone.jpg";

const PAGE_URL = "https://magicscale.in/zomato-delivery-partner-onboarding-fee";

const ZomatoOnboardingFeePage = () => {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("ms_zomato_fee_lang");
      return saved === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  });

  const [openFaq, setOpenFaq] = useState(0);
  const [activeSection, setActiveSection] = useState("what-is-fee");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null); // "yes" | "no" | null
  const [activeStep, setActiveStep] = useState(3); // 0-indexed, defaults to "Agreement"
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const t = zomatoOnboardingTranslations[lang];

  const handleLangChange = (nextLang) => {
    setLang(nextLang);
    try {
      localStorage.setItem("ms_zomato_fee_lang", nextLang);
    } catch {
      // ignore storage errors
    }
  };

  // Update document SEO meta tags & structured data dynamically
  useEffect(() => {
    document.title = t.meta.title;
    document.documentElement.lang = lang;

    const setMetaTag = (selector, attrs) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };

    setMetaTag('meta[name="description"]', {
      name: "description",
      content: t.meta.description,
    });
    setMetaTag('meta[name="keywords"]', {
      name: "keywords",
      content:
        "Zomato Delivery Partner Onboarding Fee, Zomato Joining Fees, Zomato Delivery Boy Joining Fees, Zomato Delivery Partner Registration, Zomato Onboarding Charges, Zomato Weekly Earnings Deduction, Zomato Joining Bonus, Zomato Delivery Partner Agreement",
    });

    // Open Graph
    setMetaTag('meta[property="og:type"]', { property: "og:type", content: "article" });
    setMetaTag('meta[property="og:url"]', { property: "og:url", content: PAGE_URL });
    setMetaTag('meta[property="og:title"]', { property: "og:title", content: t.meta.title });
    setMetaTag('meta[property="og:description"]', {
      property: "og:description",
      content: t.meta.description,
    });

    // Twitter
    setMetaTag('meta[property="twitter:card"]', {
      property: "twitter:card",
      content: "summary_large_image",
    });
    setMetaTag('meta[property="twitter:url"]', { property: "twitter:url", content: PAGE_URL });
    setMetaTag('meta[property="twitter:title"]', {
      property: "twitter:title",
      content: t.meta.title,
    });
    setMetaTag('meta[property="twitter:description"]', {
      property: "twitter:description",
      content: t.meta.description,
    });

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonicalHref = canonical ? canonical.getAttribute("href") : null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", PAGE_URL);

    // JSON-LD Structured Data (Article + Breadcrumb + FAQPage)
    const scriptId = "zomato-onboarding-fee-jsonld";
    let ldScript = document.getElementById(scriptId);
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.id = scriptId;
      ldScript.type = "application/ld+json";
      document.head.appendChild(ldScript);
    }

    const structuredData = [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: t.hero.title,
        description: t.meta.description,
        inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": PAGE_URL,
        },
        author: {
          "@type": "Organization",
          name: "MagicScale",
          url: "https://magicscale.in",
        },
        publisher: {
          "@type": "Organization",
          name: "MagicScale",
          url: "https://magicscale.in",
          logo: {
            "@type": "ImageObject",
            url: "https://magicscale.in/favicon.png",
          },
        },
        datePublished: "2026-12-24",
        dateModified: "2026-12-24",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://magicscale.in/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Zomato Delivery Partner Onboarding Fee",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: t.faqs.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ];

    ldScript.textContent = JSON.stringify(structuredData);

    return () => {
      if (canonical && prevCanonicalHref) {
        canonical.setAttribute("href", prevCanonicalHref);
      }
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [lang, t]);

  // Reading progress bar & active section tracking
  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "what-is-fee",
      "payment-options",
      "weekly-deductions",
      "why-charged",
      "refund-bonus",
      "check-agreement",
      "faqs",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -130;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMobileTocOpen(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href || PAGE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement("input");
      input.value = window.location.href || PAGE_URL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const whatsappHref = useMemo(() => {
    const url = typeof window !== "undefined" ? window.location.href : PAGE_URL;
    return `https://wa.me/?text=${encodeURIComponent(`${t.share.whatsappText} ${url}`)}`;
  }, [t.share.whatsappText]);

  const reasonIcons = [UserCheck, FileCheck2, ShieldAlert, Headphones, Package];
  const bonusIcons = [Wallet, Gift, Users, Zap];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-poppins transition-colors">
      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-[60] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#E23744] to-rose-400 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Main Content Wrapper (offset for fixed Header) */}
      <main className="pt-24 md:pt-28">
        {/* Sticky Sub-Header: Breadcrumb + Instant English/Hindi Switcher */}
        <div className="sticky top-[72px] md:top-[76px] z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-y border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 min-w-0"
            >
              <Link to="/" className="hover:text-[#E23744] transition-colors shrink-0">
                {t.breadcrumb.home}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
              <Link to="/blogs" className="hover:text-[#E23744] transition-colors shrink-0">
                {t.breadcrumb.guides}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
              <span className="text-slate-800 dark:text-slate-200 font-medium truncate">
                {t.breadcrumb.current}
              </span>
            </nav>

            {/* Instant Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500 ml-2 mr-0.5 hidden sm:block" />
              <button
                type="button"
                onClick={() => handleLangChange("en")}
                aria-pressed={lang === "en"}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-[#E23744] text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLangChange("hi")}
                aria-pressed={lang === "hi"}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === "hi"
                    ? "bg-[#E23744] text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/70 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-200/30 dark:bg-rose-900/10 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Hero Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900 text-[#C81E2B] dark:text-rose-300 text-xs font-semibold tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E23744]" />
                    {t.hero.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {t.hero.readTime}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.18] text-slate-900 dark:text-white">
                  {t.hero.title}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection("what-is-fee")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E23744] hover:bg-[#C81E2B] text-white font-semibold text-sm shadow-lg shadow-rose-500/20 transition-all cursor-pointer"
                  >
                    {t.hero.ctaPrimary}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("payment-options")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-[#E23744] text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all cursor-pointer"
                  >
                    {t.hero.ctaSecondary}
                  </button>
                </div>

                {/* Quick Stats Strip */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 max-w-xl">
                  {t.hero.quickStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 px-3.5 py-3 shadow-sm"
                    >
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {stat.label}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Image */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/10 border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                  <img
                    src={heroImg}
                    alt={t.hero.heroImgAlt}
                    className="w-full h-[300px] sm:h-[360px] lg:h-[400px] object-cover object-center"
                    loading="eager"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent p-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-semibold shadow">
                      <Info className="w-3.5 h-3.5 text-[#E23744]" />
                      {t.hero.updatedLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Prominent Independence & Legal Disclaimer */}
            <div className="mt-10 rounded-2xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/90 dark:bg-amber-950/30 p-4 sm:p-5 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/60 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400" />
              </div>
              <div className="space-y-1 text-xs sm:text-sm leading-relaxed">
                <p className="font-bold text-amber-900 dark:text-amber-300">
                  {t.disclaimer.title}
                </p>
                <p className="text-amber-900/85 dark:text-amber-200/90">{t.disclaimer.text}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Editorial Body with Sticky Sidebar TOC */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-36 space-y-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#E23744]" />
                  {t.toc.title}
                </h2>
                <ul className="space-y-1">
                  {t.toc.items.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all cursor-pointer border-l-2 ${
                            isActive
                              ? "border-[#E23744] bg-white dark:bg-slate-800 text-[#C81E2B] dark:text-rose-300 font-semibold shadow-sm"
                              : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/50"
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Share Box */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <Share2 className="w-3.5 h-3.5" />
                  {t.share.label}
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white text-xs font-semibold transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  {t.share.whatsapp}
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      {t.share.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      {t.share.copy}
                    </>
                  )}
                </button>
              </div>
            </aside>

            {/* Right Column: Article Sections */}
            <div className="lg:col-span-9 space-y-16 md:space-y-20">
              {/* SECTION 1: What Is Zomato Onboarding Fee? */}
              <article id="what-is-fee" className="scroll-mt-36 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E23744] mb-2">
                    {t.section1.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {t.section1.title}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
                    {t.section1.intro}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {t.section1.points.map((pt, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-[#E23744] font-bold text-xs flex items-center justify-center mb-3">
                        0{idx + 1}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                        {pt.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pt.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Editorial Photo + Note */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 overflow-hidden">
                  <div className="md:col-span-5 h-52 md:h-full">
                    <img
                      src={scooterImg}
                      alt={t.section1.imgAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="md:col-span-7 p-5 sm:p-6 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {t.section1.note}
                    </p>
                  </div>
                </div>
              </article>

              {/* SECTION 2: Payment Options */}
              <article id="payment-options" className="scroll-mt-36 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E23744] mb-2">
                    {t.section2.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {t.section2.title}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
                    {t.section2.intro}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#E23744] shrink-0 mt-0.5" />
                  <span>{t.section2.exampleBanner}</span>
                </div>

                {/* Comparison Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Option A */}
                  <div className="rounded-3xl border-2 border-[#E23744]/80 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-lg shadow-rose-500/5 relative flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#E23744]">
                        {t.section2.optionA.tag}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/70 text-[#C81E2B] dark:text-rose-300 text-[11px] font-semibold">
                        {t.section2.recommendedBadge}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      {t.section2.optionA.title}
                    </h3>
                    <div className="mt-4 pb-5 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                        {t.section2.optionA.priceLabel}
                      </p>
                      <p className="text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                        {t.section2.optionA.price}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {t.section2.optionA.sub}
                      </p>
                    </div>
                    <ul className="mt-5 space-y-3 flex-1">
                      {t.section2.optionA.features.map((f, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                      {t.section2.optionA.footnote}
                    </p>
                  </div>

                  {/* Option B */}
                  <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-6 sm:p-7 shadow-sm relative flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        {t.section2.optionB.tag}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-semibold">
                        {t.section2.flexibleBadge}
                      </span>
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      {t.section2.optionB.title}
                    </h3>
                    <div className="mt-4 pb-5 border-b border-slate-200/80 dark:border-slate-800">
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                        {t.section2.optionB.priceLabel}
                      </p>
                      <p className="text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
                        {t.section2.optionB.price}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {t.section2.optionB.sub}
                      </p>
                    </div>
                    <ul className="mt-5 space-y-3 flex-1">
                      {t.section2.optionB.features.map((f, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CalendarClock className="w-4 h-4 text-[#E23744] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                      {t.section2.optionB.footnote}
                    </p>
                  </div>
                </div>

                {/* Responsive Comparison Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                        {t.section2.comparisonRows.headers.map((h, i) => (
                          <th key={i} className="px-4 py-3 font-bold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
                      {t.section2.comparisonRows.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                          <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                            {row[0]}
                          </td>
                          <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row[1]}</td>
                          <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              {/* SECTION 3: How Weekly Deductions Work */}
              <article id="weekly-deductions" className="scroll-mt-36 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E23744] mb-2">
                    {t.section3.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {t.section3.title}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
                    {t.section3.intro}
                  </p>
                </div>

                {/* Flow Infographic */}
                <div className="rounded-3xl bg-slate-900 dark:bg-slate-900 text-white p-6 sm:p-8 shadow-xl border border-slate-800">
                  <p className="text-xs font-bold uppercase tracking-widest text-rose-400 mb-5 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    {t.section3.flowTitle}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
                    {t.section3.flowSteps.map((step, idx) => (
                      <div key={idx} className="relative flex flex-col">
                        <div className="rounded-2xl bg-white/5 border border-white/10 p-5 h-full">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
                            {step.label}
                          </span>
                          <h3 className="text-base font-bold text-white mt-1">{step.title}</h3>
                          <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                        {idx < 2 && (
                          <div className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#E23744] items-center justify-center shadow-lg">
                            <ArrowRight className="w-3.5 h-3.5 text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3-Week Timeline */}
                <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6 sm:p-8 space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {t.section3.timelineTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {t.section3.timelineSubtitle}
                    </p>
                  </div>

                  <div className="space-y-5">
                    {t.section3.weeks.map((w, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-[#C81E2B] dark:text-rose-300 text-xs font-bold">
                            {w.week}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {w.progressPct}% {lang === "hi" ? "रिकवरी प्रगति" : "recovery milestone"}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5">
                            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              {w.earnedLabel}
                            </p>
                            <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                              {w.earned}
                            </p>
                          </div>
                          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 p-3.5 border border-rose-100 dark:border-rose-900/50">
                            <p className="text-[11px] font-medium text-[#C81E2B] dark:text-rose-300">
                              {w.deductedLabel}
                            </p>
                            <p className="text-xl font-extrabold text-[#C81E2B] dark:text-rose-300 mt-0.5">
                              -{w.deducted}
                            </p>
                          </div>
                          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3.5 border border-emerald-100 dark:border-emerald-900/50">
                            <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                              {w.netLabel}
                            </p>
                            <p className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 mt-0.5">
                              {w.net}
                            </p>
                          </div>
                        </div>

                        {/* Animated Progress Bar */}
                        <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-3">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${w.progressPct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className={`h-full rounded-full ${
                              w.progressPct === 100
                                ? "bg-emerald-500"
                                : "bg-gradient-to-r from-[#E23744] to-rose-400"
                            }`}
                          />
                        </div>

                        <p className="text-xs text-slate-600 dark:text-slate-400">{w.note}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                    {t.section3.timelineFootnote}
                  </p>
                </div>
              </article>

              {/* SECTION 4: Why Does Zomato Charge an Onboarding Fee? */}
              <article id="why-charged" className="scroll-mt-36 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E23744] mb-2">
                    {t.section4.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {t.section4.title}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
                    {t.section4.intro}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>{t.section4.caveat}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {t.section4.cards.map((card, idx) => {
                    const Icon = reasonIcons[idx] || FileCheck2;
                    return (
                      <div
                        key={idx}
                        className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:border-rose-200 dark:hover:border-rose-900 transition-colors ${
                          idx === 4 ? "sm:col-span-2 lg:col-span-2" : ""
                        }`}
                      >
                        <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center mb-3.5">
                          <Icon className="w-5 h-5 text-[#E23744]" />
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                          {card.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </article>

              {/* SECTION 5: Is the Onboarding Fee Refunded? */}
              <article id="refund-bonus" className="scroll-mt-36 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E23744] mb-2">
                    {t.section5.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {t.section5.title}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
                    {t.section5.intro}
                  </p>
                </div>

                {/* Callout */}
                <div className="rounded-2xl bg-gradient-to-r from-rose-600 to-[#C81E2B] text-white p-6 shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-wider text-rose-100 mb-1.5">
                    {t.section5.calloutTitle}
                  </p>
                  <p className="text-sm sm:text-base font-medium leading-relaxed">
                    {t.section5.calloutText}
                  </p>
                </div>

                {/* 4 Comparison Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {t.section5.items.map((item, idx) => {
                    const Icon = bonusIcons[idx] || Gift;
                    const isAccent = item.tone === "accent";
                    return (
                      <div
                        key={idx}
                        className={`rounded-2xl p-5 border ${
                          isAccent
                            ? "border-rose-200 dark:border-rose-900 bg-rose-50/60 dark:bg-rose-950/25"
                            : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm">
                            <Icon
                              className={`w-4.5 h-4.5 ${
                                isAccent ? "text-[#E23744]" : "text-slate-600 dark:text-slate-300"
                              }`}
                            />
                          </div>
                          <span
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                              isAccent
                                ? "bg-[#E23744] text-white"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            {item.badge}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 italic">
                  {t.section5.bottomNote}
                </p>
              </article>

              {/* SECTION 6: How to Check Your Agreement */}
              <article id="check-agreement" className="scroll-mt-36 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E23744] mb-2">
                    {t.section6.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {t.section6.title}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
                    {t.section6.intro}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {/* Steps List */}
                  <div className="md:col-span-7 space-y-3">
                    {t.section6.steps.map((st, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setActiveStep(idx === 3 || idx === 4 ? 3 : idx === 1 ? 0 : idx)}
                        className="w-full text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-start gap-4 hover:border-[#E23744]/60 transition-colors cursor-pointer"
                      >
                        <span className="w-9 h-9 rounded-xl bg-[#E23744] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {st.num}
                        </span>
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            {st.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                            {st.desc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Interactive Phone Mockup + Authentic Rider Photo */}
                  <div className="md:col-span-5 space-y-4">
                    <div className="rounded-[2rem] border-4 border-slate-800 dark:border-slate-700 bg-slate-950 p-3 shadow-2xl">
                      <div className="w-20 h-1.5 rounded-full bg-slate-700 mx-auto mb-3" />
                      <div className="rounded-[1.4rem] bg-white dark:bg-slate-900 overflow-hidden">
                        <div className="bg-slate-900 text-white px-4 py-3 flex items-center gap-2.5">
                          <Smartphone className="w-4 h-4 text-rose-400" />
                          <span className="text-xs font-semibold">{t.section6.mockupTitle}</span>
                        </div>
                        <div className="p-3 space-y-2">
                          {t.section6.mockupItems.map((label, idx) => {
                            const selected = activeStep === idx;
                            return (
                              <button
                                type="button"
                                key={idx}
                                onClick={() => setActiveStep(idx)}
                                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                                  selected
                                    ? "bg-rose-50 dark:bg-rose-950/60 border border-[#E23744] text-[#C81E2B] dark:text-rose-300 font-bold"
                                    : "bg-slate-50 dark:bg-slate-800/60 border border-transparent text-slate-700 dark:text-slate-300"
                                }`}
                              >
                                <span>{label}</span>
                                <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-400 text-center mt-2.5 px-2">
                        {t.section6.mockupCaption}
                      </p>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
                      <img
                        src={riderPhoneImg}
                        alt={t.section6.imgAlt}
                        className="w-full h-44 object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </article>

              {/* SECTION 7: FAQs */}
              <article id="faqs" className="scroll-mt-36 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E23744] mb-2">
                    {t.faqs.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {t.faqs.title}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
                    {t.faqs.intro}
                  </p>
                </div>

                <div className="space-y-3">
                  {t.faqs.items.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={idx}
                        className={`rounded-2xl border transition-colors ${
                          isOpen
                            ? "border-rose-200 dark:border-rose-900 bg-rose-50/30 dark:bg-rose-950/15"
                            : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            {faq.q}
                          </h3>
                          <ChevronDown
                            className={`w-5 h-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#E23744]" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {faq.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </article>

              {/* Helpful / Not Helpful Feedback + Mobile Share */}
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {t.feedback.question}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {feedback === "yes"
                      ? t.feedback.thanksYes
                      : feedback === "no"
                      ? t.feedback.thanksNo
                      : t.feedback.sub}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setFeedback("yes")}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                      feedback === "yes"
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500"
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    {t.feedback.yes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFeedback("no")}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                      feedback === "no"
                        ? "bg-slate-800 border-slate-800 text-white dark:bg-slate-700"
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <ThumbsDown className="w-4 h-4" />
                    {t.feedback.no}
                  </button>
                </div>
              </div>

              {/* Mobile Share Strip */}
              <div className="lg:hidden flex flex-wrap gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-white text-sm font-semibold"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  {t.share.whatsapp}
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  {copied ? t.share.copied : t.share.copy}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Related Guides */}
        <section className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200/80 dark:border-slate-800 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E23744] mb-2">
              {t.related.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">
              {t.related.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.related.items.map((item, idx) => (
                <Link
                  key={idx}
                  to={item.to}
                  className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:shadow-lg hover:border-rose-200 dark:hover:border-rose-900 transition-all"
                >
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-[#C81E2B] dark:text-rose-300 mb-3">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#E23744] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E23744]">
                    {t.related.readMore}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-14 md:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#E23744]/25 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 space-y-5 max-w-2xl mx-auto">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-rose-300 text-xs font-semibold uppercase tracking-wider">
                  {t.cta.badge}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  {t.cta.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {t.cta.desc}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                  <Link
                    to="/blogs"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E23744] hover:bg-[#C81E2B] text-white font-semibold text-sm transition-colors shadow-lg shadow-rose-600/25"
                  >
                    {t.cta.primary}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/services/zomato"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-sm transition-colors"
                  >
                    {t.cta.secondary}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Floating Jump-to-Section Button */}
      <div className="lg:hidden fixed left-4 bottom-5 z-40">
        <button
          type="button"
          onClick={() => setMobileTocOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold shadow-xl border border-slate-700 cursor-pointer"
          aria-label="Open table of contents"
        >
          {mobileTocOpen ? <X className="w-4 h-4" /> : <List className="w-4 h-4" />}
          <span>{t.toc.title}</span>
        </button>

        <AnimatePresence>
          {mobileTocOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              className="absolute bottom-14 left-0 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-3 space-y-1"
            >
              {t.toc.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "bg-rose-50 dark:bg-rose-950/60 text-[#C81E2B] dark:text-rose-300 font-bold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
};

export default ZomatoOnboardingFeePage;
