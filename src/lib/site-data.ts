export const SITE_CONFIG = {
  name: "Vibears",
  domain: "vibears.in",
  url: "https://vibears.in",
  title: "Vibears.in — Culture, Poetry, Learning & Smart Apps",
  description:
    "Vibears.in unites Vibears Shayari, Divya Granth, Bal Kadam, and HomePulse — poetry, sacred texts, kids stories, and smart home apps.",
  tagline: "Culture, Poetry, Learning & Smart Apps",
  email: "support@sushilkumar.tech",
  adsenseClient: "ca-pub-4092338212854824",
  adsTxtLine: "google.com, pub-4092338212854824, DIRECT, f08c47fec0942fa0",
  ogImage: "https://vibears.in/og-image.png",
  lastUpdated: "December 26, 2026",
} as const;

export type PlatformId = "shayari" | "divyagranth" | "balkadam" | "homepulse";

export interface PlatformItem {
  id: PlatformId;
  name: string;
  subdomain: string;
  url: string;
  category: string;
  shortTagline: string;
  description: string;
  features: string[];
  audience: string;
  accentHex: string;
  badgeBg: string;
  badgeText: string;
  softSurface: string;
  borderTint: string;
  gradientFrom: string;
  gradientTo: string;
  sampleLabel: string;
  sampleText: string;
}

export const PLATFORMS: PlatformItem[] = [
  {
    id: "shayari",
    name: "Vibears Shayari",
    subdomain: "shayari.vibears.in",
    url: "https://shayari.vibears.in",
    category: "Poetry & Creative Studio",
    shortTagline: "Hindi & Hinglish Shayari, Photo Cards, 9:16 Reel Studio & Gifts.",
    description:
      "A modern digital anthology for Hindi, Hinglish, English, and Punjabi shayari across categories like Zindagi, Classic Urdu, Bhakti, Birthday, and New Year. Switch scripts in one tap, copy or share to WhatsApp, write your own lines, and create Photo Cards or 9:16 Reels free.",
    features: [
      "One-tap Hindi (Devanagari) & Hinglish switching",
      "Built-in Photo Card & 9:16 Reel Studio",
      "Write Your Own shayari & save favorites locally",
      "Curated Gifts Deals & instant WhatsApp sharing",
    ],
    audience: "Poetry lovers & creators",
    accentHex: "#E11D48",
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-700",
    softSurface: "from-rose-50/90 via-white to-orange-50/40",
    borderTint: "hover:border-rose-200",
    gradientFrom: "#E11D48",
    gradientTo: "#FB7185",
    sampleLabel: "Verse Highlight",
    sampleText: "Words bridge seasons, languages, and quiet moments.",
  },
  {
    id: "divyagranth",
    name: "Divya Granth",
    subdomain: "divyagranth.vibears.in",
    url: "https://divyagranth.vibears.in",
    category: "Daily Devotional Companion",
    shortTagline: "Gita, Hanuman Chalisa, Bhajan, Aarti, Sadhana Tracker & Festivals.",
    description:
      "A daily Sanatan devotional companion bringing together Bhagavad Gita verses, Hanuman Chalisa, Bhajan & Aarti audio, a Sadhana progress tracker, upcoming festival & vrat dates, Quote Studio, and Vedic Jyotish reflections in a calm reading space.",
    features: [
      "Bhakti Granth library: Gita, Chalisa, Mantra & Stotra",
      "Bhajan & Aarti audio with offline-friendly listening",
      "Daily Sadhana Tracker with streaks & reading goals",
      "Upcoming festivals, vrat calendar & daily shlok",
    ],
    audience: "Readers & lifelong seekers",
    accentHex: "#D97706",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-800",
    softSurface: "from-amber-50/90 via-white to-yellow-50/40",
    borderTint: "hover:border-amber-200",
    gradientFrom: "#D97706",
    gradientTo: "#F59E0B",
    sampleLabel: "Daily Reflection",
    sampleText: "Stillness turns everyday reading into lasting clarity.",
  },
  {
    id: "balkadam",
    name: "Bal Kadam",
    subdomain: "balkadam.vibears.in",
    url: "https://balkadam.vibears.in",
    category: "Kids Learning & Sanskar (1–6 Saal)",
    shortTagline: "100% ad-free, offline-first learning & moral stories for ages 1–6.",
    description:
      "A digital sanskar and learning world that grows with your child from ages 1 to 6. Featuring interactive mini-games, Bal Ganesha/Krishna/Hanuman audio stories, Nature cards, daily good-habit stars, and 3-in-1 age-adaptive paths — 100% ad-free and DPDP safe.",
    features: [
      "100% Ad-Free, Offline-First & DPDP-safe for kids",
      "3-in-1 age adaptive paths (1–2, 3–4, and 5–6 yrs)",
      "Moral & cultural audio stories in Hindi + English",
      "Daily good-habit stars & up to 3 sibling profiles",
    ],
    audience: "Kids, parents & educators",
    accentHex: "#059669",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    softSurface: "from-emerald-50/90 via-white to-teal-50/40",
    borderTint: "hover:border-emerald-200",
    gradientFrom: "#059669",
    gradientTo: "#10B981",
    sampleLabel: "Story Corner",
    sampleText: "Every small step sparks curiosity and kindness.",
  },
  {
    id: "homepulse",
    name: "HomePulse",
    subdomain: "homepulse.vibears.in",
    url: "https://homepulse.vibears.in",
    category: "Family Safety & SOS",
    shortTagline: "Privacy-first family check-ins, shared alarms & one-tap SOS.",
    description:
      "Built on the philosophy 'Jasoosi nahi, Parivaar ki Dekhbhaal', HomePulse offers private family check-ins, on-demand pings (zero 24/7 spy tracking), shared meal & medicine alarms, Safe Zones, Senior Simple Mode, and one-tap SOS with 112 dialer and offline SMS fallback.",
    features: [
      "100% Ad-Free, zero data selling & privacy-first",
      "On-Demand Ping — no invasive 24/7 spy tracking",
      "One-Tap SOS with 112 dialer & offline SMS fallback",
      "Shared family alarms & high-contrast Senior Mode",
    ],
    audience: "Families, parents & seniors",
    accentHex: "#2563EB",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    softSurface: "from-blue-50/90 via-white to-indigo-50/40",
    borderTint: "hover:border-blue-200",
    gradientFrom: "#2563EB",
    gradientTo: "#6366F1",
    sampleLabel: "Core Philosophy",
    sampleText: "Jasoosi nahi, Parivaar ki Dekhbhaal.",
  },
];

export interface JournalArticle {
  slug: string;
  title: string;
  metaTitle: string;
  category: string;
  relatedPlatformId: PlatformId;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  accentClass: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  takeaway: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "art-of-multilingual-shayari-digital-age",
    title: "How Multilingual Shayari Keeps South Asian Poetry Alive Online",
    metaTitle: "Multilingual Shayari in the Digital Age",
    category: "Poetry & Culture",
    relatedPlatformId: "shayari",
    readTime: "4 min read",
    publishedDate: "December 18, 2026",
    excerpt:
      "From handwritten diaries to 10-second vertical reels, modern readers now experience Hindi, Hinglish, English, and Punjabi verse side by side.",
    accentClass: "text-rose-700 bg-rose-50 border-rose-100",
    sections: [
      {
        heading: "Poetry Has Always Adapted to Its Medium",
        paragraphs: [
          "Across generations, shayari has traveled from intimate mehfils and printed anthologies to cassette tapes, radio broadcasts, and text messages. Each shift changed how a couplet was delivered, yet the core appeal remained identical: capturing a complex human feeling in just two memorable lines.",
          "Today, young readers across India and the diaspora often think in more than one language at once. A line might land sharpest in classic Hindi Devanagari, feel most natural in conversational Hinglish, resonate in rhythmic Punjabi, or translate gracefully into concise English. Rather than splitting those audiences apart, modern digital platforms bring all four traditions under one welcoming roof.",
        ],
      },
      {
        heading: "Short-Form Visuals Without Losing Editorial Respect",
        paragraphs: [
          "Visual storytelling tools such as lightweight 10-second reel studios and shareable gift cards make verse easier to pass along to a friend on a birthday, festival, or quiet evening. When typography, spacing, and pacing are treated with care, a short clip honors the poem instead of drowning it in clutter.",
          "That balance is central to Vibears Shayari: clean reading pages for people who want to linger over words, paired with thoughtful creation tools for readers who want to send a verse as a personal keepsake.",
        ],
      },
      {
        heading: "Building a Lasting Digital Archive",
        paragraphs: [
          "Good curation matters more than endless volume. Organizing verses by genuine moods, themes, and languages helps readers discover meaningful writing rather than recycled duplicates. It also protects attribution, readability, and the quiet pleasure of finding the exact sentence you needed today.",
        ],
      },
    ],
    takeaway:
      "When digital design respects language, spacing, and mood, classical and contemporary poetry naturally finds a new generation of everyday readers.",
  },
  {
    slug: "reading-sacred-texts-on-modern-screens",
    title: "Designing Calm Spaces for Sacred Texts and Timeless Reflections",
    metaTitle: "Calm Reading Spaces for Sacred Texts",
    category: "Heritage & Wisdom",
    relatedPlatformId: "divyagranth",
    readTime: "4 min read",
    publishedDate: "December 14, 2026",
    excerpt:
      "Sacred literature invites slow attention. Here is how typography, gentle contrast, and thoughtful navigation make traditional reading feel peaceful online.",
    accentClass: "text-amber-800 bg-amber-50 border-amber-100",
    sections: [
      {
        heading: "Why Screen Reading Often Feels Rushed",
        paragraphs: [
          "Most web pages are engineered to keep visitors tapping quickly from one notification to the next. That rhythm works poorly for spiritual and philosophical texts, which are meant to be revisited slowly—sometimes a single verse at a time over morning tea or before sleep.",
          "When we planned Divya Granth within the Vibears ecosystem, we asked a simple question: how do you make a phone or laptop screen feel as unhurried as turning the page of a well-loved book? The answer starts with restraint.",
        ],
      },
      {
        heading: "Comfort Begins With Hierarchy and Whitespace",
        paragraphs: [
          "Generous margins, soft background contrast, and predictable chapter menus allow the eye to settle immediately. Readers should never have to hunt past pop-ups or confusing sidebars just to find the next verse or compare a passage with its reflection.",
          "Clear structuring also helps younger family members approach classical works with confidence. Instead of feeling intimidated by dense walls of text, they can move organically from introductory themes into deeper chapters at their own pace.",
        ],
      },
      {
        heading: "Preserving Context for Modern Households",
        paragraphs: [
          "Digital access makes heritage literature portable across cities, commutes, and busy schedules. When thoughtfully presented, technology becomes a quiet bridge that keeps timeless wisdom accessible to both longtime scholars and first-time readers.",
        ],
      },
    ],
    takeaway:
      "Great digital publishing for sacred literature removes friction so the wisdom itself stays at the center of the experience.",
  },
  {
    slug: "building-safe-digital-stories-for-children",
    title: "Why Calm, Age-Appropriate Stories Matter for Young Readers",
    metaTitle: "Calm Digital Stories for Young Readers",
    category: "Kids & Family",
    relatedPlatformId: "balkadam",
    readTime: "4 min read",
    publishedDate: "December 10, 2026",
    excerpt:
      "Parents want screen time that nurtures curiosity, empathy, and vocabulary without overstimulation. Thoughtful storytelling bridges fun and healthy habits.",
    accentClass: "text-emerald-800 bg-emerald-50 border-emerald-100",
    sections: [
      {
        heading: "Slow Stories Versus Noisy Feeds",
        paragraphs: [
          "Children absorb tone and pacing far faster than adults realize. While fast-flashing clips may hold attention for a moment, gentle stories with clear beginnings, relatable characters, and warm takeaways build focus, memory, and emotional vocabulary.",
          "Bal Kadam focuses on that calmer tradition—offering stories and early-learning pages that feel inviting to read aloud together before bedtime or during a relaxed weekend afternoon.",
        ],
      },
      {
        heading: "Clarity That Helps Early Readers Gain Confidence",
        paragraphs: [
          "For young learners, layout is part of literacy. Short paragraphs, crisp fonts, and recognizable visual cues help children track sentences effortlessly without feeling overwhelmed. When a page looks friendly, kids are far more eager to read the next chapter independently.",
          "Equally important is trust: parents should know what kind of environment they are opening. Keeping family-friendly platforms clearly separated, well-moderated, and easy to navigate creates peace of mind for every household.",
        ],
      },
      {
        heading: "Encouraging Conversations Beyond the Screen",
        paragraphs: [
          "The best children's story lingers after the tab is closed—prompting questions about kindness, honesty, nature, and problem-solving. Simple digital storytelling works best when it strengthens real-world curiosity and family conversation.",
        ],
      },
    ],
    takeaway:
      "Healthy kids platforms prioritize gentle pacing, clear typography, and wholesome themes that support both independent reading and parent-child bonding.",
  },
  {
    slug: "everyday-home-utilities-simpler-routines",
    title: "Small Digital Tools That Make Everyday Home Routines Simpler",
    metaTitle: "Simple Digital Tools for Home Routines",
    category: "Productivity & Home",
    relatedPlatformId: "homepulse",
    readTime: "3 min read",
    publishedDate: "December 05, 2026",
    excerpt:
      "Not every household needs a complicated dashboard. Lightweight, browser-friendly utility apps solve real daily friction with far less setup.",
    accentClass: "text-blue-700 bg-blue-50 border-blue-100",
    sections: [
      {
        heading: "The Quiet Cost of Scattered Household Details",
        paragraphs: [
          "Every home runs on dozens of small details: recurring chores, maintenance reminders, quick checklists, and shared plans. When those items live across chat threads, sticky notes, and disconnected apps, simple errands take more mental energy than they should.",
          "HomePulse was conceived around a practical philosophy—give families one clean, lightweight web destination that opens immediately on any phone or laptop without forcing complex onboarding.",
        ],
      },
      {
        heading: "Speed and Simplicity Outperform Feature Bloat",
        paragraphs: [
          "Many productivity tools try to solve every problem at once, adding endless menus that households abandon after a week. A focused utility does the opposite: it keeps the most helpful actions right in front of you, respects your screen space, and stays fast even on modest mobile connections.",
          "When everyone at home can understand an interface at a glance, the tool actually sticks—turning small routines into smooth background habits.",
        ],
      },
      {
        heading: "Part of a Unified, Practical Ecosystem",
        paragraphs: [
          "Alongside poetry, heritage literature, and kids storytelling, HomePulse represents the practical side of Vibears.in: thoughtful digital software built to bring a little more clarity and calm to everyday life.",
        ],
      },
    ],
    takeaway:
      "The most useful home software is the kind you barely notice—fast to open, easy for the whole family to use, and built for everyday clarity.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Vibears.in?",
    answer:
      "Vibears.in is the central hub for our family-friendly digital ecosystem. From one clean homepage, you can explore four dedicated platforms covering multilingual poetry (Vibears Shayari), sacred and spiritual texts (Divya Granth), children's stories and learning (Bal Kadam), and everyday home utility tools (HomePulse), along with our original editorial journal.",
  },
  {
    question: "Are the Vibears platforms free to access?",
    answer:
      "Yes. Our core reading collections, sacred texts, children's stories, editorial articles, and everyday web utilities are free to explore online. To keep these resources open, fast, and continuously updated without mandatory paywalls, parts of the Vibears ecosystem may display family-safe advertisements such as Google AdSense.",
  },
  {
    question: "Do all Vibears apps work on mobile phones and tablets?",
    answer:
      "Yes. Every platform in the Vibears ecosystem is built with a responsive, mobile-first layout. You can read comfortably, create shareable poetry reels, browse chapters, or manage household utilities smoothly across smartphones, tablets, laptops, and desktop browsers without installing heavy software.",
  },
  {
    question: "Is Vibears.in safe for families and younger readers?",
    answer:
      "Yes. The Vibears.in root hub exclusively showcases family-safe, ad-compliant platforms focused on culture, literature, sacred wisdom, children's learning, and practical home utilities. Bal Kadam is specifically designed around gentle, age-appropriate stories for young minds and parents.",
  },
  {
    question: "How does Vibears handle privacy, cookies, and ads?",
    answer:
      "We respect reader privacy and aim for full transparency. Our Privacy Policy clearly explains what standard technical data browsers share, how cookies support site analytics and Google AdSense advertising, and how you can manage or opt out of personalized ads at any time via Google Ad Settings.",
  },
  {
    question: "How can I report an issue, suggest content, or contact support?",
    answer:
      "You can reach our team directly through the Contact page or by emailing support@sushilkumar.tech. Whether you want to report a broken link, share feedback on one of our four platforms, or send a general inquiry, we typically respond within 1–2 business days.",
  },
];

export const ECOSYSTEM_PILLARS = [
  {
    title: "Curated & Original",
    description:
      "Every hub page, guide, and journal essay is crafted for genuine reader value—clean prose, clear navigation, and zero placeholder clutter.",
  },
  {
    title: "Family-Safe By Design",
    description:
      "Only wholesome, culturally enriching, and practical platforms are featured on vibears.in so every visitor can browse with confidence.",
  },
  {
    title: "Fast & Lightweight",
    description:
      "Built as a crisp static architecture with responsive typography, minimal scripts, and smooth mobile usability across every connection speed.",
  },
  {
    title: "Transparent Policies",
    description:
      "Clear Privacy Policy, Terms of Service, Disclaimer, ads.txt verification, and direct email support keep trust front and center.",
  },
];
