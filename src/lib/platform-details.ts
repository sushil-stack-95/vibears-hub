import type { PlatformId } from "./site-data";

export interface PlatformDetail {
  id: PlatformId;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSubtitle: string;
  screenshot: string;
  screenshotAlt: string;
  screenshotCaption: string;
  overviewParagraphs: string[];
  highlights: {
    title: string;
    description: string;
  }[];
  howToUse: {
    step: string;
    title: string;
    description: string;
  }[];
  useCases: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedArticleSlug: string;
  appCategory: string;
}

export const PLATFORM_DETAILS: Record<PlatformId, PlatformDetail> = {
  shayari: {
    id: "shayari",
    seoTitle: "Vibears Shayari — Poetry & 10s Reel Studio",
    seoDescription:
      "Explore Vibears Shayari: curated Hindi, Hinglish, English, and Punjabi poetry paired with a built-in 10s Reel Studio and shareable digital gift cards.",
    heroHeadline: "Multilingual poetry designed for reading, reels & heartfelt sharing.",
    heroSubtitle:
      "Vibears Shayari brings together Hindi, Hinglish, English, and Punjabi couplets in a calm, distraction-free anthology — complete with a built-in 10-second Reel Studio and custom digital gift cards.",
    screenshot: "/platforms/shayari.png",
    screenshotAlt:
      "Live screenshot of shayari.vibears.in showing mood filter pills, search bar, Hinglish poetry cards, WhatsApp sharing, Write Your Own, and Photo / Reel Studio",
    screenshotCaption:
      "Live screenshot from shayari.vibears.in showing mood filter pills, search, Hinglish poetry cards, WhatsApp sharing, Write Your Own, and the Photo / Reel Studio.",
    overviewParagraphs: [
      "Whether you are looking for a poetic two-liner for a quiet evening, a warm birthday message in Hinglish, classic Hindi verse, or expressive Punjabi couplets, Vibears Shayari keeps every mood thoughtfully organized in one clean place. Instead of scattering favorites across noisy feeds, readers can browse curated categories designed around genuine human emotions.",
      "What sets Vibears Shayari apart is the bridge between reading and creative expression. Any favorite line can be elevated inside the built-in 10s Reel Studio — turning words into crisp vertical visual stories ready for sharing with friends and family. When a celebration or milestone calls for something personal, lightweight digital gift cards make sending poetry feel memorable.",
      "Every page is tuned for fast mobile loading, comfortable typography, and family-safe browsing. You can discover new verses directly inside your browser without heavy downloads or cluttered pop-ups.",
    ],
    highlights: [
      {
        title: "Four Languages, One Home",
        description:
          "Switch seamlessly across Hindi, Hinglish, English, and Punjabi poetry collections curated by mood, theme, and occasion.",
      },
      {
        title: "10s Reel Studio",
        description:
          "Transform favorite couplets into tasteful 10-second vertical story frames with balanced typography and clean visual pacing.",
      },
      {
        title: "Shareable Digital Gifts",
        description:
          "Turn meaningful shayari into thoughtful digital gift cards for birthdays, festivals, anniversaries, and everyday appreciation.",
      },
      {
        title: "Calm Mobile Reader",
        description:
          "Generous spacing and lightweight pages keep browsing quick and pleasant even on compact smartphones and slower networks.",
      },
    ],
    howToUse: [
      {
        step: "01",
        title: "Pick a language or mood",
        description:
          "Open shayari.vibears.in and browse curated sections across Hindi, Hinglish, English, or Punjabi.",
      },
      {
        step: "02",
        title: "Save or copy your verse",
        description:
          "Read distraction-free and choose couplets that fit a reflection, greeting, or social caption.",
      },
      {
        step: "03",
        title: "Create a reel or gift card",
        description:
          "Use the built-in 10s Reel Studio or gift card maker to share your chosen lines in a polished visual format.",
      },
    ],
    useCases: [
      "Daily reading across classic and modern Indian poetry",
      "Creating 10-second vertical poetry clips for WhatsApp Status or Reels",
      "Sending personalized birthday, friendship, or festive verse cards",
      "Exploring expressive couplets in four familiar languages",
    ],
    faqs: [
      {
        question: "Which languages are available on Vibears Shayari?",
        answer:
          "Vibears Shayari organizes curated collections across Hindi, Hinglish, English, and Punjabi so readers can enjoy verses in the script and style that feels most natural.",
      },
      {
        question: "What is the 10s Reel Studio?",
        answer:
          "The 10s Reel Studio is a lightweight visual creation feature inside Vibears Shayari that helps turn favorite couplets into clean 10-second vertical cards suitable for sharing.",
      },
      {
        question: "Is Vibears Shayari free to use on mobile?",
        answer:
          "Yes. Vibears Shayari works directly in mobile and desktop browsers and is free to browse with no app installation required.",
      },
    ],
    relatedArticleSlug: "art-of-multilingual-shayari-digital-age",
    appCategory: "EntertainmentApplication",
  },
  divyagranth: {
    id: "divyagranth",
    seoTitle: "Divya Granth — Sacred Texts & Spiritual Reader",
    seoDescription:
      "Read sacred literature and timeless spiritual reflections on Divya Granth — a calm, clutter-free scripture platform designed for every screen.",
    heroHeadline: "A serene digital sanctuary for sacred texts and daily reflection.",
    heroSubtitle:
      "Divya Granth presents timeless spiritual literature, structured chapters, and quiet verse reflections inside a calm interface crafted for slow, focused reading on any device.",
    screenshot: "/platforms/divyagranth.png",
    screenshotAlt:
      "Live screenshot of divyagranth.vibears.in displaying Bhakti Granth library, Bhajan & Aarti audio, Sadhana Tracker, Upcoming Festivals & Vrats, and AI Jyotish button",
    screenshotCaption:
      "Live screenshot from divyagranth.vibears.in featuring the Bhakti Granth Library, Bhajan & Aarti audio, Sadhana Tracker, Upcoming Festivals & Vrats, and AI Jyotish assistant.",
    overviewParagraphs: [
      "Sacred texts deserve a slower, more respectful rhythm than ordinary web pages offer. Divya Granth was built inside the Vibears ecosystem to bring spiritual literature and classical wisdom into a clean, accessible reading experience that feels peaceful from the very first glance.",
      "Instead of overwhelming readers with dense walls of text or distracting banners, chapters and verses are arranged with clear hierarchy, generous margins, and soft warm contrast. That clarity helps both longtime readers returning to familiar passages and younger family members exploring heritage literature for the first time.",
      "Whether opened during a quiet morning routine, a daily commute, or an evening study session, Divya Granth works seamlessly on phones, tablets, and desktop browsers — turning timeless teachings into a calm, portable companion.",
    ],
    highlights: [
      {
        title: "Structured Sacred Library",
        description:
          "Navigate cleanly across organized chapters, verses, and thematic reflections without losing your place.",
      },
      {
        title: "Eye-Friendly Typography",
        description:
          "Balanced line height, soft warm tones, and uncluttered layouts make extended reading sessions comfortable.",
      },
      {
        title: "Cross-Generation Clarity",
        description:
          "Simple menus and direct headings keep classical literature approachable for elders, students, and new readers alike.",
      },
      {
        title: "Read Anywhere, Anytime",
        description:
          "Lightweight browser-based access works effortlessly across mobile phones, tablets, and laptops with zero setup.",
      },
    ],
    howToUse: [
      {
        step: "01",
        title: "Visit Divya Granth",
        description:
          "Open divyagranth.vibears.in from any browser to enter the structured spiritual library.",
      },
      {
        step: "02",
        title: "Select a text or chapter",
        description:
          "Browse thoughtfully organized sections to move smoothly to the passage or theme you wish to explore.",
      },
      {
        step: "03",
        title: "Read at your own pace",
        description:
          "Enjoy calm typography designed for mindful daily reading and quiet contemplation.",
      },
    ],
    useCases: [
      "Peaceful morning or evening spiritual reading routines",
      "Exploring sacred verses and reflections on mobile while traveling",
      "Introducing younger family members to heritage literature",
      "Quick chapter lookup with uncluttered, readable formatting",
    ],
    faqs: [
      {
        question: "What kind of content is featured on Divya Granth?",
        answer:
          "Divya Granth focuses on sacred texts, spiritual literature, and timeless philosophical reflections organized for calm, respectful reading.",
      },
      {
        question: "Can I read Divya Granth comfortably on my smartphone?",
        answer:
          "Yes. The reading layout uses responsive typography and generous spacing so verses and chapter menus stay clear on smartphones, tablets, and desktops.",
      },
      {
        question: "Do I need to install an app or register to read?",
        answer:
          "No heavy installation is required — you can open divyagranth.vibears.in directly in your browser and start reading immediately.",
      },
    ],
    relatedArticleSlug: "reading-sacred-texts-on-modern-screens",
    appCategory: "EducationalApplication",
  },
  balkadam: {
    id: "balkadam",
    seoTitle: "Bal Kadam — Kids Stories & Early Learning",
    seoDescription:
      "Discover Bal Kadam: family-safe kids stories, moral fables, and gentle early-learning activities crafted for curious young minds and parents.",
    heroHeadline: "Wholesome stories and gentle learning crafted for curious young minds.",
    heroSubtitle:
      "Bal Kadam creates a warm, parent-trusted reading corner full of imaginative tales, moral fables, and clear early-learning pages designed for calm, joyful screen time.",
    screenshot: "/platforms/balkadam.png",
    screenshotAlt:
      "Live screenshot of balkadam.vibears.in showing the ad-free, DPDP-safe Kids Learning & Sanskar landing page for ages 1 to 6 with 3-in-1 age-adaptive paths",
    screenshotCaption:
      "Live screenshot from balkadam.vibears.in showcasing the 100% ad-free, DPDP-safe Kids Learning & Sanskar experience with 3-in-1 age-adaptive paths (1–6 years).",
    overviewParagraphs: [
      "Parents today look for digital spaces that spark imagination and kindness without overstimulating young readers. Bal Kadam focuses on the quieter charm of classic storytelling — clear plots, relatable characters, and thoughtful morals that encourage curiosity long after reading time ends.",
      "Every page is intentionally approachable for early readers and families reading aloud together. Short paragraphs, crisp typography, and warm visual accents help children follow along confidently whether during bedtime routines, relaxed weekend afternoons, or guided practice.",
      "As part of the family-safe Vibears.in hub, Bal Kadam emphasizes trust, clarity, and gentle pacing — making it easy for parents and educators to find wholesome stories and learning themes with complete peace of mind.",
    ],
    highlights: [
      {
        title: "Wholesome Story Library",
        description:
          "Imaginative tales, bedtime stories, and timeless moral fables selected around kindness, honesty, and curiosity.",
      },
      {
        title: "Early-Learning Friendly",
        description:
          "Clear sentence spacing and structured layouts help young learners build confidence and reading rhythm.",
      },
      {
        title: "Parent-Child Reading Ready",
        description:
          "Designed to feel warm and inviting when read aloud together during bedtime or weekend family time.",
      },
      {
        title: "Calm, Safe Browsing",
        description:
          "Zero chaotic flashing feeds — just simple category navigation inside a wholesome family-first environment.",
      },
    ],
    howToUse: [
      {
        step: "01",
        title: "Open Bal Kadam",
        description:
          "Visit balkadam.vibears.in on a tablet, laptop, or phone for instant access to the story corner.",
      },
      {
        step: "02",
        title: "Choose a story theme",
        description:
          "Pick from moral fables, gentle bedtime tales, or early-learning reading sections suited to your child's mood.",
      },
      {
        step: "03",
        title: "Read & talk together",
        description:
          "Enjoy the story together and use its gentle takeaway to spark fun questions and real-world curiosity.",
      },
    ],
    useCases: [
      "Calm bedtime story routines with parents or grandparents",
      "Weekend moral fables that encourage empathy and creativity",
      "Early independent reading practice on tablets and phones",
      "Wholesome, structured screen time trusted by families",
    ],
    faqs: [
      {
        question: "Is Bal Kadam safe for young children?",
        answer:
          "Yes. Bal Kadam is designed specifically as a family-safe, calm reading environment focused on wholesome stories, moral fables, and gentle early-learning content.",
      },
      {
        question: "What ages is Bal Kadam best suited for?",
        answer:
          "Bal Kadam works well for early readers, young children reading alongside parents or teachers, and families looking for relaxed moral stories.",
      },
      {
        question: "Can kids use Bal Kadam on tablets and phones?",
        answer:
          "Yes. Its responsive layout keeps cards, menus, and text comfortably sized across tablets, smartphones, and desktop screens.",
      },
    ],
    relatedArticleSlug: "building-safe-digital-stories-for-children",
    appCategory: "EducationalApplication",
  },
  homepulse: {
    id: "homepulse",
    seoTitle: "HomePulse — Privacy-First Family Safety & SOS",
    seoDescription:
      "HomePulse offers privacy-first family check-ins, on-demand pings, shared alarms, Senior Simple Mode, and one-tap SOS with 112 dialer and SMS fallback.",
    heroHeadline: "Jasoosi nahi, Parivaar ki Dekhbhaal.",
    heroSubtitle:
      "HomePulse brings private family check-ins, shared meal & medicine alarms, Safe Zones, Senior Simple Mode, and one-tap SOS together — 100% ad-free and built to protect both battery and privacy.",
    screenshot: "/platforms/homepulse.png",
    screenshotAlt:
      "Live screenshot of HomePulse showing privacy-first family safety features including On-Demand Ping, Shared Alarms, One-Tap SOS, and Senior Mode",
    screenshotCaption:
      "Live screenshot from homepulse.vibears.in displaying On-Demand Ping, Shared Alarms, One-Tap SOS, Senior Simple Mode, and Android/iOS beta download links.",
    overviewParagraphs: [
      "Many family tracking apps feel intrusive, drain phone batteries nonstop, or monetize location data behind the scenes. HomePulse takes the opposite approach — built around 'Jasoosi nahi, Parivaar ki Dekhbhaal' with zero 24/7 spy tracking, zero data selling, and 100% ad-free protection.",
      "Family members can send simple on-demand check-in pings (with transparent pause controls and visibility into who viewed a pin), set shared reminders for meals, medicines, or heading home, and trigger a one-tap SOS featuring a 3-second countdown override, live alerts, 112 dialer, and offline SMS fallback.",
      "For elders, Senior Simple Mode presents an oversized, high-contrast 3-button safety screen in both English and Hindi so getting help or checking in feels effortless for every generation.",
    ],
    highlights: [
      {
        title: "On-Demand Ping",
        description:
          "Zero invasive 24/7 spy tracking. Pause anytime with a reason and always see who viewed your pin.",
      },
      {
        title: "Shared Family Alarms",
        description:
          "Send calm family reminders for heading home, meal times, and daily medicine schedules.",
      },
      {
        title: "One-Tap SOS",
        description:
          "Includes a 3-second countdown override, live alerts, instant 112 dialer, and offline SMS fallback.",
      },
      {
        title: "Senior Simple Mode",
        description:
          "Oversized, high-contrast 3-button safety screen designed clearly in both English and Hindi.",
      },
    ],
    howToUse: [
      {
        step: "01",
        title: "Open HomePulse",
        description:
          "Visit homepulse.vibears.in to download the Android (APK) or iOS (Beta) build or explore family safety features.",
      },
      {
        step: "02",
        title: "Connect trusted family",
        description:
          "Set up private check-ins, shared meal/medicine alarms, and optional Safe Zones without intrusive tracking.",
      },
      {
        step: "03",
        title: "Stay reassured every day",
        description:
          "Use On-Demand Ping, Senior Simple Mode, or One-Tap SOS whenever your family needs quick peace of mind.",
      },
    ],
    useCases: [
      "Checking in on parents or kids without 24/7 spy tracking",
      "Sending shared reminders for medicines, meals, and reaching home",
      "Giving elders a clear 3-button English/Hindi safety screen",
      "Emergency one-tap SOS with 112 dialer & offline SMS fallback",
    ],
    faqs: [
      {
        question: "Does HomePulse track family members 24/7 secretly?",
        answer:
          "No. HomePulse is built strictly around consent and privacy — it uses On-Demand Ping with zero invasive 24/7 spy tracking, zero data selling, and 100% ad-free design.",
      },
      {
        question: "How does One-Tap SOS work during an emergency?",
        answer:
          "One-Tap SOS includes a 3-second countdown override to prevent accidental taps, live FCM alerts, quick 112 dialer access, and offline SMS fallback.",
      },
      {
        question: "Is HomePulse easy for senior citizens to use?",
        answer:
          "Yes. Senior Mode provides an oversized, high-contrast 3-button safety interface available in both English and Hindi.",
      },
    ],
    relatedArticleSlug: "everyday-home-utilities-simpler-routines",
    appCategory: "UtilitiesApplication",
  },
};
