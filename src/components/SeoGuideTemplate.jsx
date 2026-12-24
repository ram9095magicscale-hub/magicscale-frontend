import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronDown,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Share2,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  Globe,
  List,
  X,
  User,
  Phone,
  MapPin,
  Send,
  Sparkles,
  Square,
  CheckSquare,
  ShieldAlert,
  Lightbulb,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Footer from "./Footer";
import { contactAPI } from "../services/api";

const ACCENT_THEMES = {
  red: {
    bar: "from-[#E23744] to-rose-400",
    badge: "bg-rose-100/80 dark:bg-rose-950/60 border-rose-200 dark:border-rose-900 text-[#C81E2B] dark:text-rose-300",
    dot: "bg-[#E23744]",
    btn: "bg-[#E23744] hover:bg-[#C81E2B] shadow-rose-500/20",
    text: "text-[#E23744] dark:text-rose-400",
    activeBorder: "border-[#E23744] text-[#C81E2B] dark:text-rose-300",
    softBg: "bg-rose-50/70 dark:bg-rose-950/20",
    softBorder: "border-rose-200 dark:border-rose-900",
    heroBg: "from-rose-50/70 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950",
    blob: "bg-rose-200/30 dark:bg-rose-900/15",
    stepBg: "bg-[#E23744]",
    ring: "focus:ring-rose-500",
  },
  orange: {
    bar: "from-[#FC8019] to-amber-400",
    badge: "bg-orange-100/80 dark:bg-orange-950/60 border-orange-200 dark:border-orange-900 text-orange-700 dark:text-orange-300",
    dot: "bg-[#FC8019]",
    btn: "bg-[#FC8019] hover:bg-orange-600 shadow-orange-500/20",
    text: "text-[#FC8019] dark:text-orange-400",
    activeBorder: "border-[#FC8019] text-orange-700 dark:text-orange-300",
    softBg: "bg-orange-50/70 dark:bg-orange-950/20",
    softBorder: "border-orange-200 dark:border-orange-900",
    heroBg: "from-orange-50/70 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950",
    blob: "bg-orange-200/30 dark:bg-orange-900/15",
    stepBg: "bg-[#FC8019]",
    ring: "focus:ring-orange-500",
  },
  emerald: {
    bar: "from-emerald-600 to-teal-400",
    badge: "bg-emerald-100/80 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-600",
    btn: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20",
    text: "text-emerald-600 dark:text-emerald-400",
    activeBorder: "border-emerald-600 text-emerald-700 dark:text-emerald-300",
    softBg: "bg-emerald-50/70 dark:bg-emerald-950/20",
    softBorder: "border-emerald-200 dark:border-emerald-900",
    heroBg: "from-emerald-50/70 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950",
    blob: "bg-emerald-200/30 dark:bg-emerald-900/15",
    stepBg: "bg-emerald-600",
    ring: "focus:ring-emerald-500",
  },
  indigo: {
    bar: "from-indigo-600 to-sky-500",
    badge: "bg-indigo-100/80 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-900 text-indigo-700 dark:text-indigo-300",
    dot: "bg-indigo-600",
    btn: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20",
    text: "text-indigo-600 dark:text-indigo-400",
    activeBorder: "border-indigo-600 text-indigo-700 dark:text-indigo-300",
    softBg: "bg-indigo-50/70 dark:bg-indigo-950/20",
    softBorder: "border-indigo-200 dark:border-indigo-900",
    heroBg: "from-indigo-50/70 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950",
    blob: "bg-indigo-200/30 dark:bg-indigo-900/15",
    stepBg: "bg-indigo-600",
    ring: "focus:ring-indigo-500",
  },
};

export const ALL_SEO_GUIDES_LIST = [
  {
    slug: "/zomato-delivery-partner-onboarding-fee",
    categoryEn: "Delivery Partner",
    categoryHi: "डिलीवरी पार्टनर",
    titleEn: "Zomato Delivery Partner Onboarding Fee Guide",
    titleHi: "ज़ोमैटो डिलीवरी पार्टनर ऑनबोर्डिंग फीस गाइड",
    descEn: "Understand joining fee options, weekly payout deductions, joining bonuses & app agreement.",
    descHi: "जॉइनिंग फीस विकल्प, वीकली डिडक्शन, जॉइनिंग बोनस और ऐप एग्रीमेंट की जानकारी।",
    accent: "red",
  },
  {
    slug: "/how-to-register-restaurant-on-zomato",
    categoryEn: "Zomato Onboarding",
    categoryHi: "ज़ोमैटो ऑनबोर्डिंग",
    titleEn: "How to Register Your Restaurant on Zomato",
    titleHi: "ज़ोमैटो पर अपना रेस्टोरेंट कैसे रजिस्टर करें",
    descEn: "Documents checklist, verification steps, approval tips & menu setup for new partners.",
    descHi: "ज़रूरी डॉक्यूमेंट चेकलिस्ट, वेरिफिकेशन स्टेप्स, अप्रूवल टिप्स और मेनू सेटअप।",
    accent: "red",
  },
  {
    slug: "/how-to-register-restaurant-on-swiggy",
    categoryEn: "Swiggy Onboarding",
    categoryHi: "स्विगी ऑनबोर्डिंग",
    titleEn: "How to Register Your Restaurant on Swiggy",
    titleHi: "स्विगी पर अपना रेस्टोरेंट कैसे रजिस्टर करें",
    descEn: "Step-by-step partner sign-up, required licenses, photo guidelines & go-live checklist.",
    descHi: "स्टेप-बाय-स्टेप पार्टनर रजिस्ट्रेशन, ज़रूरी लाइसेंस, फोटो गाइडलाइन और गो-लाइव चेकलिस्ट।",
    accent: "orange",
  },
  {
    slug: "/fssai-license-for-cloud-kitchen",
    categoryEn: "Legal Compliance",
    categoryHi: "कानूनी अनुपालन",
    titleEn: "FSSAI License Guide for Cloud & Home Kitchens",
    titleHi: "क्लाउड और होम किचन के लिए FSSAI लाइसेंस गाइड",
    descEn: "Registration vs State vs Central license, required documents & renewal essentials.",
    descHi: "रजिस्ट्रेशन, स्टेट और सेंट्रल लाइसेंस में अंतर, डॉक्यूमेंट्स और आवेदन प्रक्रिया।",
    accent: "emerald",
  },
  {
    slug: "/zomato-swiggy-commission-charges-guide",
    categoryEn: "Payouts & Margins",
    categoryHi: "पेआउट और मार्जिन",
    titleEn: "Zomato & Swiggy Commission & Payouts Guide",
    titleHi: "ज़ोमैटो और स्विगी कमीशन और पेआउट गाइड",
    descEn: "Understand marketplace deductions, discounts, taxes & how to protect restaurant margins.",
    descHi: "कमीशन, डिस्काउंट, टैक्स कटौती समझें और अपने रेस्टोरेंट का मुनाफ़ा सुरक्षित रखें।",
    accent: "indigo",
  },
  {
    slug: "/how-to-start-cloud-kitchen-india",
    categoryEn: "Cloud Kitchen",
    categoryHi: "क्लाउड किचन",
    titleEn: "How to Start a Cloud Kitchen in India",
    titleHi: "भारत में क्लाउड किचन कैसे शुरू करें",
    descEn: "Complete roadmap covering location, equipment, legal setup, packaging & aggregator launch.",
    descHi: "लोकेशन, उपकरण, लाइसेंस, पैकेजिंग और ऑनलाइन लॉन्च की संपूर्ण स्टेप-बाय-स्टेप गाइड।",
    accent: "indigo",
  },
  {
    slug: "/gst-registration-for-restaurants-india",
    categoryEn: "Legal Compliance",
    categoryHi: "कानूनी अनुपालन",
    titleEn: "GST Registration for Restaurants & Cloud Kitchens",
    titleHi: "रेस्टोरेंट और क्लाउड किचन के लिए GST रजिस्ट्रेशन",
    descEn: "Documents, filing basics, TCS/TDS tracking & aggregator compliance.",
    descHi: "डॉक्यूमेंट्स, फाइलिंग नियम और एग्रीगेटर टैक्स अनुपालन की जानकारी।",
    accent: "emerald",
  },
  {
    slug: "/shop-and-establishment-license-restaurant",
    categoryEn: "Legal Compliance",
    categoryHi: "कानूनी अनुपालन",
    titleEn: "Shop & Establishment License (Gumasta) Guide",
    titleHi: "शॉप एंड एस्टैब्लिशमेंट (गुमास्ता) लाइसेंस गाइड",
    descEn: "State labour registration, documents & current account readiness.",
    descHi: "राज्य श्रम रजिस्ट्रेशन, डॉक्यूमेंट्स और बैंक प्रूफ जानकारी।",
    accent: "emerald",
  },
  {
    slug: "/fire-noc-for-restaurant-cloud-kitchen",
    categoryEn: "Legal Compliance",
    categoryHi: "कानूनी अनुपालन",
    titleEn: "Fire NOC & Safety Checklist for Kitchens",
    titleHi: "रेस्टोरेंट व किचन के लिए फायर NOC व सेफ्टी गाइड",
    descEn: "Extinguishers, hood cleaning, exits & inspection checklist.",
    descHi: "फायर सेफ्टी उपकरण, एग्जिट और इंस्पेक्शन चेकलिस्ट।",
    accent: "red",
  },
  {
    slug: "/fssai-license-renewal-online-guide",
    categoryEn: "Legal Compliance",
    categoryHi: "कानूनी अनुपालन",
    titleEn: "FSSAI License Renewal & Modification Guide",
    titleHi: "FSSAI लाइसेंस रिन्यूअल व मॉडिफिकेशन गाइड",
    descEn: "Renew before expiry on FoSCoS and avoid aggregator downtime.",
    descHi: "एक्सपायरी से पहले रिन्यूअल करें और ऑर्डर बंद होने से बचें।",
    accent: "emerald",
  },
  {
    slug: "/eating-house-license-india-guide",
    categoryEn: "Legal Compliance",
    categoryHi: "कानूनी अनुपालन",
    titleEn: "Eating House License Guide for Cafes & Dine-In",
    titleHi: "कैफे और रेस्टोरेंट के लिए ईटिंग हाउस लाइसेंस गाइड",
    descEn: "Dine-in police licensing overview, documents & layout prep.",
    descHi: "डाइन-इन लाइसेंसिंग, डॉक्यूमेंट्स और लेआउट तैयारी।",
    accent: "emerald",
  },
  {
    slug: "/how-to-increase-orders-on-zomato",
    categoryEn: "Growth & Marketing",
    categoryHi: "ग्रोथ व मार्केटिंग",
    titleEn: "How to Increase Orders on Zomato Organically",
    titleHi: "ज़ोमैटो पर ऑर्डर कैसे बढ़ाएं – ऑर्गेनिक गाइड",
    descEn: "Improve click rates, menu conversion, combos & repeat orders.",
    descHi: "क्लिक रेट, मेनू कन्वर्ज़न, कॉम्बो और रिपीट ऑर्डर बढ़ाएं।",
    accent: "red",
  },
  {
    slug: "/how-to-increase-orders-on-swiggy",
    categoryEn: "Growth & Marketing",
    categoryHi: "ग्रोथ व मार्केटिंग",
    titleEn: "How to Increase Orders on Swiggy Organically",
    titleHi: "स्विगी पर ऑर्डर कैसे बढ़ाएं – ग्रोथ गाइड",
    descEn: "Win local discovery with hero images, meal combos & fast prep.",
    descHi: "बेहतर फोटो, मील कॉम्बो और तेज़ प्रेप से ऑर्डर बढ़ाएं।",
    accent: "orange",
  },
  {
    slug: "/zomato-swiggy-food-photography-guide",
    categoryEn: "Growth & Marketing",
    categoryHi: "ग्रोथ व मार्केटिंग",
    titleEn: "Food Photography Guide for Swiggy & Zomato",
    titleHi: "स्विगी और ज़ोमैटो मेनू फूड फोटोग्राफी गाइड",
    descEn: "Lighting, angles & styling tips for high-converting menu shots.",
    descHi: "लाइटिंग, एंगल और आकर्षक डिश फोटो खींचने के टिप्स।",
    accent: "orange",
  },
  {
    slug: "/restaurant-menu-engineering-guide",
    categoryEn: "Payouts & Margins",
    categoryHi: "पेआउट और मार्जिन",
    titleEn: "Restaurant Menu Engineering & Combo Strategy",
    titleHi: "रेस्टोरेंट मेनू इंजीनियरिंग और कॉम्बो गाइड",
    descEn: "Boost AOV with bestseller placement, descriptions & add-ons.",
    descHi: "बेस्टसेलर प्लेसमेंट और स्मार्ट कॉम्बो से ऑर्डर वैल्यू बढ़ाएं।",
    accent: "indigo",
  },
  {
    slug: "/how-to-improve-zomato-swiggy-ratings",
    categoryEn: "Growth & Marketing",
    categoryHi: "ग्रोथ व मार्केटिंग",
    titleEn: "How to Improve Zomato & Swiggy Ratings",
    titleHi: "ज़ोमैटो और स्विगी रेटिंग व रिव्यू कैसे सुधारें",
    descEn: "Fix spills, missing items & negative reviews systematically.",
    descHi: "लीक, मिसिंग आइटम और नेगेटिव रिव्यू को सुधारने के तरीके।",
    accent: "red",
  },
  {
    slug: "/how-to-start-home-kitchen-business-india",
    categoryEn: "Cloud Kitchen",
    categoryHi: "क्लाउड किचन",
    titleEn: "How to Start a Home Kitchen or Tiffin Business",
    titleHi: "भारत में होम किचन या टिफिन बिज़नेस कैसे शुरू करें",
    descEn: "Turn home recipes into a compliant daily food business.",
    descHi: "घर की रेसिपी को कानूनी और नियमित फूड बिज़नेस में बदलें।",
    accent: "emerald",
  },
  {
    slug: "/how-to-start-cafe-business-india",
    categoryEn: "Cloud Kitchen",
    categoryHi: "क्लाउड किचन",
    titleEn: "How to Start a Cafe or Coffee Shop in India",
    titleHi: "भारत में कैफे या कॉफी शॉप कैसे शुरू करें",
    descEn: "Blend dine-in charm with strong delivery revenue.",
    descHi: "अच्छे एम्बिएंस के साथ ऑनलाइन डिलीवरी से बिक्री बढ़ाएं।",
    accent: "orange",
  },
  {
    slug: "/how-to-start-bakery-business-india",
    categoryEn: "Cloud Kitchen",
    categoryHi: "क्लाउड किचन",
    titleEn: "How to Start a Bakery Business in India",
    titleHi: "भारत में बेकरी बिज़नेस कैसे शुरू करें",
    descEn: "Launch cakes, brownies & desserts safely online.",
    descHi: "सुरक्षित पैकेजिंग के साथ केक और डेज़र्ट ऑनलाइन बेचें।",
    accent: "red",
  },
  {
    slug: "/multi-brand-cloud-kitchen-guide",
    categoryEn: "Cloud Kitchen",
    categoryHi: "क्लाउड किचन",
    titleEn: "Run Multiple Virtual Brands from One Kitchen",
    titleHi: "एक ही किचन से कई वर्चुअल ब्रांड कैसे चलाएं",
    descEn: "Maximize fixed rent and shared ingredients smartly.",
    descHi: "एक ही किराए और स्टाफ से अलग-अलग कुज़ीन चलाएं।",
    accent: "indigo",
  },
  {
    slug: "/food-packaging-guide-delivery-brands",
    categoryEn: "Operations & Tech",
    categoryHi: "ऑपरेशंस व टेक",
    titleEn: "Food Packaging Guide for Delivery Brands",
    titleHi: "डिलीवरी ब्रांड्स के लिए फूड पैकेजिंग गाइड",
    descEn: "Leak-proof tubs, vented boxes & smart branded stickers.",
    descHi: "लीक-प्रूफ बॉक्स, वेंटेड पैकिंग और ब्रांड स्टीकर टिप्स।",
    accent: "indigo",
  },
  {
    slug: "/restaurant-pos-billing-software-guide",
    categoryEn: "Operations & Tech",
    categoryHi: "ऑपरेशंस व टेक",
    titleEn: "How to Choose Restaurant POS Billing Software",
    titleHi: "रेस्टोरेंट POS और बिलिंग सॉफ्टवेयर कैसे चुनें",
    descEn: "Aggregator sync, KOT routing, stock control & GST reports.",
    descHi: "ऑर्डर सिंक, KOT, स्टॉक कंट्रोल और GST रिपोर्ट जानकारी।",
    accent: "indigo",
  },
  {
    slug: "/whatsapp-marketing-for-restaurants",
    categoryEn: "Growth & Marketing",
    categoryHi: "ग्रोथ व मार्केटिंग",
    titleEn: "WhatsApp Marketing for Repeat Restaurant Orders",
    titleHi: "रेस्टोरेंट के लिए WhatsApp मार्केटिंग गाइड",
    descEn: "Catalogs, QR opt-ins & respectful broadcast retention.",
    descHi: "कैटलॉग, QR ऑप्ट-इन और स्मार्ट ऑफर से रिपीट ऑर्डर बढ़ाएं।",
    accent: "emerald",
  },
  {
    slug: "/instagram-marketing-for-cloud-kitchen",
    categoryEn: "Growth & Marketing",
    categoryHi: "ग्रोथ व मार्केटिंग",
    titleEn: "Instagram & Reels Marketing for Food Brands",
    titleHi: "क्लाउड किचन के लिए Instagram व Reels गाइड",
    descEn: "Simple kitchen Reel ideas & local bio optimization.",
    descHi: "आसान किचन Reels और लोकल ऑर्डर लिंक ऑप्टिमाइज़ेशन।",
    accent: "red",
  },
  {
    slug: "/how-to-reduce-food-cost-restaurant",
    categoryEn: "Payouts & Margins",
    categoryHi: "पेआउट और मार्जिन",
    titleEn: "How to Reduce Food Cost & Kitchen Wastage",
    titleHi: "रेस्टोरेंट में फूड कॉस्ट और वेस्टेज कैसे घटाएं",
    descEn: "Portion control, FIFO labeling & recipe costing SOPs.",
    descHi: "पोर्शन कंट्रोल, FIFO लेबलिंग और रेसिपी कॉस्टिंग टिप्स।",
    accent: "emerald",
  },
  {
    slug: "/swiggy-zomato-account-suspension-recovery",
    categoryEn: "Operations & Tech",
    categoryHi: "ऑपरेशंस व टेक",
    titleEn: "Fix Swiggy & Zomato Account Suspension",
    titleHi: "स्विगी और ज़ोमैटो अकाउंट सस्पेंशन कैसे ठीक करें",
    descEn: "Troubleshooting checklist to resolve pauses & get live.",
    descHi: "रुकी हुई लिस्टिंग को दोबारा चालू कराने की चेकलिस्ट।",
    accent: "red",
  },
];

const SeoGuideTemplate = ({ guide }) => {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("ms_guide_lang") === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  });
  const [openFaq, setOpenFaq] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Lead Form State
  const [leadForm, setLeadForm] = useState({
    name: "",
    phone: "",
    city: "",
    service: guide.defaultService || "Zomato Onboarding",
  });
  const [leadStatus, setLeadStatus] = useState("idle"); // idle | loading | success | error

  const theme = ACCENT_THEMES[guide.accent] || ACCENT_THEMES.indigo;
  const t = guide[lang];
  const pageUrl = `https://magicscale.in${guide.slug}`;

  const handleLangChange = (nextLang) => {
    setLang(nextLang);
    try {
      localStorage.setItem("ms_guide_lang", nextLang);
    } catch {
      // ignore
    }
  };

  // Dynamic SEO Metadata & JSON-LD
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [guide.slug]);

  useEffect(() => {
    document.title = t.metaTitle;
    document.documentElement.lang = lang;

    const setMeta = (selector, attrs) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    };

    setMeta('meta[name="description"]', { name: "description", content: t.metaDescription });
    setMeta('meta[name="keywords"]', { name: "keywords", content: guide.keywords });
    setMeta('meta[property="og:type"]', { property: "og:type", content: "article" });
    setMeta('meta[property="og:url"]', { property: "og:url", content: pageUrl });
    setMeta('meta[property="og:title"]', { property: "og:title", content: t.metaTitle });
    setMeta('meta[property="og:description"]', { property: "og:description", content: t.metaDescription });
    setMeta('meta[property="twitter:card"]', { property: "twitter:card", content: "summary_large_image" });
    setMeta('meta[property="twitter:url"]', { property: "twitter:url", content: pageUrl });
    setMeta('meta[property="twitter:title"]', { property: "twitter:title", content: t.metaTitle });
    setMeta('meta[property="twitter:description"]', { property: "twitter:description", content: t.metaDescription });

    let canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical ? canonical.getAttribute("href") : null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", pageUrl);

    const scriptId = "ms-seo-guide-jsonld";
    let ld = document.getElementById(scriptId);
    if (!ld) {
      ld = document.createElement("script");
      ld.id = scriptId;
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }

    ld.textContent = JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: t.heroTitle,
        description: t.metaDescription,
        inLanguage: lang === "hi" ? "hi-IN" : "en-IN",
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        author: { "@type": "Organization", name: "MagicScale", url: "https://magicscale.in" },
        publisher: {
          "@type": "Organization",
          name: "MagicScale",
          url: "https://magicscale.in",
          logo: { "@type": "ImageObject", url: "https://magicscale.in/favicon.png" },
        },
        datePublished: "2026-12-24",
        dateModified: "2026-12-24",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://magicscale.in/" },
          { "@type": "ListItem", position: 2, name: "Guides", item: "https://magicscale.in/blogs" },
          { "@type": "ListItem", position: 3, name: t.breadcrumbCurrent, item: pageUrl },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ]);

    return () => {
      if (canonical && prevCanonical) canonical.setAttribute("href", prevCanonical);
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [guide, lang, t, pageUrl]);

  // Reading progress & active section tracking
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tocItems = useMemo(
    () => [
      { id: "overview", label: lang === "hi" ? "मुख्य जानकारी" : "Overview" },
      { id: "checklist", label: t.checklistTitle },
      { id: "process", label: t.stepsTitle },
      { id: "comparison", label: t.tableTitle },
      { id: "tips", label: lang === "hi" ? "ज़रूरी टिप्स" : "Tips & Mistakes" },
      { id: "get-help", label: lang === "hi" ? "फ्री सलाह पाएं" : "Free Consultation" },
      { id: "faqs", label: lang === "hi" ? "अक्सर पूछे गए सवाल" : "FAQs" },
    ],
    [lang, t]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
    );
    tocItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [tocItems]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 130;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMobileTocOpen(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
    } catch {
      // fallback ignored
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const toggleCheck = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = t.checklist.filter((_, i) => checkedItems[i]).length;

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    setLeadStatus("loading");
    const payload = {
      name: leadForm.name,
      phone: leadForm.phone,
      service: `${leadForm.service} (${leadForm.city || "India"})`,
      source: `seo_guide:${guide.slug}`,
    };
    try {
      await contactAPI.submitMessage(payload);
      fetch("https://crm.magicscale.in/api/whatsapp/leads/website", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
      setLeadStatus("success");
    } catch {
      // Still try CRM webhook directly as backup before showing WhatsApp option
      fetch("https://crm.magicscale.in/api/whatsapp/leads/website", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
      setLeadStatus("success");
    }
  };

  const relatedGuides = ALL_SEO_GUIDES_LIST.filter((g) => g.slug !== guide.slug).slice(0, 3);
  const waShareHref = `https://wa.me/?text=${encodeURIComponent(`${t.heroTitle} - ${pageUrl}`)}`;
  const waLeadHref = `https://wa.me/919311330885?text=${encodeURIComponent(
    `Hi MagicScale team, I need help with ${leadForm.service}. Name: ${leadForm.name || ""}, City: ${leadForm.city || ""}, Phone: ${leadForm.phone || ""}`
  )}`;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-poppins transition-colors">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-[60] pointer-events-none">
        <div
          className={`h-full bg-gradient-to-r ${theme.bar} transition-[width] duration-150`}
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <main className="pt-24 md:pt-28">
        {/* Sticky Sub-Header: Breadcrumb + Language Switcher */}
        <div className="sticky top-[72px] md:top-[76px] z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-y border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 min-w-0">
              <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors shrink-0">
                {lang === "hi" ? "होम" : "Home"}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
              <Link to="/blogs" className="hover:text-slate-900 dark:hover:text-white transition-colors shrink-0">
                {lang === "hi" ? "गाइड्स" : "Guides"}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
              <span className="text-slate-800 dark:text-slate-200 font-medium truncate">
                {t.breadcrumbCurrent}
              </span>
            </nav>

            <div role="group" aria-label="Language switcher" className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm shrink-0">
              <Globe className="w-3.5 h-3.5 text-slate-500 ml-2 mr-0.5 hidden sm:block" />
              <button
                type="button"
                onClick={() => handleLangChange("en")}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === "en" ? `${theme.stepBg} text-white shadow-sm` : "text-slate-600 dark:text-slate-300"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLangChange("hi")}
                className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === "hi" ? `${theme.stepBg} text-white shadow-sm` : "text-slate-600 dark:text-slate-300"
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className={`relative overflow-hidden bg-gradient-to-b ${theme.heroBg} pt-10 pb-14 md:pt-14 md:pb-20`}>
          <div className={`absolute -top-24 -right-24 w-96 h-96 ${theme.blob} rounded-full blur-3xl pointer-events-none`} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold tracking-wide ${theme.badge}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                    {t.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {t.readTime}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.18] text-slate-900 dark:text-white">
                  {t.heroTitle}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {t.heroSubtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection("get-help")}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm shadow-lg transition-all cursor-pointer ${theme.btn}`}
                  >
                    <Sparkles className="w-4 h-4" />
                    {t.ctaPrimary}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("checklist")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-slate-500 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all cursor-pointer"
                  >
                    {t.ctaSecondary}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-3 max-w-xl">
                  {t.quickStats.map((s, idx) => (
                    <div key={idx} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{s.label}</p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/10 border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                  <img
                    src={guide.heroImage}
                    alt={t.heroTitle}
                    className="w-full h-[290px] sm:h-[350px] lg:h-[390px] object-cover"
                    loading="eager"
                  />
                </div>
              </div>
            </div>

            {t.disclaimer && (
              <div className="mt-8 rounded-2xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/90 dark:bg-amber-950/30 p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                  {t.disclaimer}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Desktop Sticky Sidebar */}
            <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-36 space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
                  <BookOpen className={`w-3.5 h-3.5 ${theme.text}`} />
                  {lang === "hi" ? "इस गाइड में" : "In This Guide"}
                </h2>
                <ul className="space-y-1">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all cursor-pointer border-l-2 ${
                          activeSection === item.id
                            ? `${theme.activeBorder} bg-white dark:bg-slate-800 font-semibold shadow-sm`
                            : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Share2 className="w-3.5 h-3.5" />
                  {lang === "hi" ? "शेयर करें" : "Share Guide"}
                </p>
                <a
                  href={waShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white text-xs font-semibold transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? (lang === "hi" ? "कॉपी हो गया!" : "Copied!") : lang === "hi" ? "लिंक कॉपी करें" : "Copy Link"}
                </button>
              </div>
            </aside>

            {/* Right Column */}
            <div className="lg:col-span-9 space-y-14 md:space-y-16">
              {/* Overview */}
              <article id="overview" className="scroll-mt-36 space-y-6">
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${theme.text}`}>
                    01 • {lang === "hi" ? "ओवरव्यू" : "Overview"}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {t.overviewTitle}
                  </h2>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base">
                    {t.overviewText}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {t.highlights.map((item, idx) => (
                    <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">{item.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Interactive Checklist */}
              <article id="checklist" className="scroll-mt-36 space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${theme.text}`}>
                      02 • {lang === "hi" ? "इंटरैक्टिव चेकलिस्ट" : "Interactive Checklist"}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                      {t.checklistTitle}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t.checklistSubtitle}</p>
                  </div>
                  <span className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${theme.badge}`}>
                    {checkedCount}/{t.checklist.length} {lang === "hi" ? "तैयार" : "Ready"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {t.checklist.map((item, idx) => {
                    const checked = !!checkedItems[idx];
                    return (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => toggleCheck(idx)}
                        className={`text-left rounded-2xl border p-4 flex items-start gap-3 transition-all cursor-pointer ${
                          checked
                            ? `${theme.softBg} ${theme.softBorder}`
                            : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className={`w-5 h-5 shrink-0 mt-0.5 ${theme.text}`} />
                        ) : (
                          <Square className="w-5 h-5 shrink-0 mt-0.5 text-slate-400" />
                        )}
                        <div>
                          <p className={`text-sm font-bold ${checked ? "line-through opacity-75" : ""} text-slate-900 dark:text-white`}>
                            {item.label}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                            {item.note}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </article>

              {/* Step-by-Step Process */}
              <article id="process" className="scroll-mt-36 space-y-6">
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${theme.text}`}>
                    03 • {lang === "hi" ? "स्टेप-बाय-स्टेप प्रक्रिया" : "Step-by-Step Process"}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {t.stepsTitle}
                  </h2>
                </div>

                <div className="space-y-3.5">
                  {t.steps.map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-start gap-4 shadow-sm"
                    >
                      <span className={`w-9 h-9 rounded-xl ${theme.stepBg} text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5`}>
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">{st.title}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{st.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* Comparison / Breakdown Table */}
              <article id="comparison" className="scroll-mt-36 space-y-5">
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${theme.text}`}>
                    04 • {lang === "hi" ? "तुलनात्मक जानकारी" : "Quick Breakdown"}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {t.tableTitle}
                  </h2>
                </div>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                        {t.tableHeaders.map((h, i) => (
                          <th key={i} className="px-4 py-3.5 font-bold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
                      {t.tableRows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-300"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              {/* Tips & Mistakes to Avoid */}
              <article id="tips" className="scroll-mt-36 grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20 p-6 space-y-3">
                  <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    {lang === "hi" ? "अप्रूवल और ग्रोथ टिप्स" : "Pro Tips for Success"}
                  </h3>
                  <ul className="space-y-2.5">
                    {t.proTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-emerald-950/85 dark:text-emerald-100/90">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20 p-6 space-y-3">
                  <h3 className="text-lg font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    {lang === "hi" ? "ये गलतियाँ न करें" : "Common Mistakes to Avoid"}
                  </h3>
                  <ul className="space-y-2.5">
                    {t.mistakes.map((m, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-amber-950/85 dark:text-amber-100/90">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              {/* Inline Lead Generation Form */}
              <article id="get-help" className="scroll-mt-36">
                <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-10 shadow-2xl border border-slate-800 relative overflow-hidden">
                  <div className={`absolute -top-24 -right-24 w-72 h-72 ${theme.blob} rounded-full blur-3xl pointer-events-none opacity-60`} />
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5 space-y-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-white">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        {lang === "hi" ? "फ्री एक्सपर्ट कंसल्टेशन" : "Free Expert Consultation"}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                        {t.leadTitle}
                      </h2>
                      <p className="text-sm text-slate-300 leading-relaxed">{t.leadSubtitle}</p>
                      <ul className="space-y-2 pt-1 text-xs sm:text-sm text-slate-200">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          {lang === "hi" ? "तेज़ कॉल-बैक और WhatsApp सपोर्ट" : "Fast callback & WhatsApp support"}
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          {lang === "hi" ? "डॉक्यूमेंट्स और लिस्टिंग में पूरी मदद" : "End-to-end document & listing guidance"}
                        </li>
                      </ul>
                    </div>

                    <div className="lg:col-span-7">
                      {leadStatus === "success" ? (
                        <div className="rounded-2xl bg-white/10 border border-emerald-400/40 p-6 text-center space-y-4">
                          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                          <h3 className="text-xl font-bold text-white">
                            {lang === "hi" ? "धन्यवाद! आपकी रिक्वेस्ट मिल गई है" : "Thank you! We received your request"}
                          </h3>
                          <p className="text-sm text-slate-300">
                            {lang === "hi"
                              ? "हमारी टीम जल्द ही आपसे संपर्क करेगी। तुरंत बात करने के लिए नीचे WhatsApp पर क्लिक करें।"
                              : "Our team will reach out shortly. For instant help, message us on WhatsApp below."}
                          </p>
                          <a
                            href={waLeadHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white text-sm font-semibold"
                          >
                            <FaWhatsapp className="w-4 h-4" />
                            {lang === "hi" ? "WhatsApp पर तुरंत बात करें" : "Chat on WhatsApp Now"}
                          </a>
                        </div>
                      ) : (
                        <form onSubmit={handleLeadSubmit} className="rounded-2xl bg-white dark:bg-slate-950 p-5 sm:p-6 text-slate-900 dark:text-white space-y-4 shadow-xl">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="relative">
                              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                              <input
                                type="text"
                                required
                                value={leadForm.name}
                                onChange={(e) => setLeadForm((p) => ({ ...p, name: e.target.value }))}
                                placeholder={lang === "hi" ? "आपका नाम" : "Full Name"}
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 ${theme.ring}`}
                              />
                            </div>
                            <div className="relative">
                              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                              <input
                                type="tel"
                                required
                                pattern="[0-9+\-\s]{8,15}"
                                value={leadForm.phone}
                                onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                                placeholder={lang === "hi" ? "मोबाइल नंबर" : "Phone Number"}
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 ${theme.ring}`}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="relative">
                              <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                              <input
                                type="text"
                                required
                                value={leadForm.city}
                                onChange={(e) => setLeadForm((p) => ({ ...p, city: e.target.value }))}
                                placeholder={lang === "hi" ? "आपका शहर" : "City"}
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 ${theme.ring}`}
                              />
                            </div>
                            <select
                              value={leadForm.service}
                              onChange={(e) => setLeadForm((p) => ({ ...p, service: e.target.value }))}
                              className={`w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 ${theme.ring}`}
                            >
                              <option value="Zomato Onboarding">Zomato Onboarding</option>
                              <option value="Swiggy Onboarding">Swiggy Onboarding</option>
                              <option value="Combo Onboarding">Swiggy + Zomato Combo</option>
                              <option value="FSSAI License">FSSAI License</option>
                              <option value="Cloud Kitchen Setup">Cloud Kitchen Setup</option>
                              <option value="Growth / Marketing">Growth & Marketing</option>
                            </select>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-3">
                            <button
                              type="submit"
                              disabled={leadStatus === "loading"}
                              className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-white font-semibold text-sm shadow-lg transition-all cursor-pointer disabled:opacity-60 ${theme.btn}`}
                            >
                              <Send className="w-4 h-4" />
                              {leadStatus === "loading"
                                ? lang === "hi"
                                  ? "भेज रहे हैं..."
                                  : "Submitting..."
                                : lang === "hi"
                                ? "फ्री कॉल-बैक पाएं"
                                : "Request Free Callback"}
                            </button>
                            <a
                              href={waLeadHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white font-semibold text-sm transition-colors"
                            >
                              <FaWhatsapp className="w-4 h-4" />
                              WhatsApp
                            </a>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </article>

              {/* FAQs */}
              <article id="faqs" className="scroll-mt-36 space-y-5">
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${theme.text}`}>
                    05 • FAQ
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}
                  </h2>
                </div>

                <div className="space-y-3">
                  {t.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={idx}
                        className={`rounded-2xl border transition-colors ${
                          isOpen
                            ? `${theme.softBorder} ${theme.softBg}`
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
                          <ChevronDown className={`w-5 h-5 shrink-0 text-slate-500 transition-transform ${isOpen ? `rotate-180 ${theme.text}` : ""}`} />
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

              {/* Feedback */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === "hi" ? "क्या यह गाइड उपयोगी थी?" : "Was this guide helpful?"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {feedback === "yes"
                      ? lang === "hi"
                        ? "आपके फीडबैक के लिए धन्यवाद!"
                        : "Thanks for the feedback!"
                      : feedback === "no"
                      ? lang === "hi"
                        ? "धन्यवाद, हम इसे और बेहतर बनाएंगे।"
                        : "Thanks, we'll keep improving this guide."
                      : lang === "hi"
                      ? "हमारी गाइड्स बेहतर बनाने में मदद करें।"
                      : "Help us make our guides even more useful."}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFeedback("yes")}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                      feedback === "yes" ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    {lang === "hi" ? "हाँ" : "Helpful"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFeedback("no")}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                      feedback === "no" ? "bg-slate-800 border-slate-800 text-white" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                    {lang === "hi" ? "नहीं" : "Not really"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cross-linked Related Guides Hub */}
        <section className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200/80 dark:border-slate-800 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${theme.text}`}>
              {lang === "hi" ? "और पढ़ें" : "Keep Reading"}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8">
              {lang === "hi" ? "MagicScale की अन्य लोकप्रिय गाइड्स" : "More Free MagicScale Guides"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedGuides.map((rg) => {
                const rgTheme = ACCENT_THEMES[rg.accent] || ACCENT_THEMES.indigo;
                return (
                  <Link
                    key={rg.slug}
                    to={rg.slug}
                    className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:shadow-lg transition-all"
                  >
                    <div>
                      <span className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${rgTheme.badge}`}>
                        {lang === "hi" ? rg.categoryHi : rg.categoryEn}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {lang === "hi" ? rg.titleHi : rg.titleEn}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        {lang === "hi" ? rg.descHi : rg.descEn}
                      </p>
                    </div>
                    <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${rgTheme.text}`}>
                      {lang === "hi" ? "गाइड पढ़ें" : "Read Guide"}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Floating TOC */}
      <div className="lg:hidden fixed left-4 bottom-5 z-40">
        <button
          type="button"
          onClick={() => setMobileTocOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-xl border border-slate-700 cursor-pointer"
        >
          {mobileTocOpen ? <X className="w-4 h-4" /> : <List className="w-4 h-4" />}
          <span>{lang === "hi" ? "इस गाइड में" : "Contents"}</span>
        </button>
        <AnimatePresence>
          {mobileTocOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-14 left-0 w-64 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-3 space-y-1"
            >
              {tocItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg cursor-pointer ${
                    activeSection === item.id ? `${theme.softBg} ${theme.text} font-bold` : "text-slate-700 dark:text-slate-300"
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

export default SeoGuideTemplate;
