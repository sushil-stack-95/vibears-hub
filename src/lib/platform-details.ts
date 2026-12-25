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
      "Vibears Shayari web and mobile interface preview showing Hindi, Hinglish, English, and Punjabi poetry filters, 10s Reel Studio, and digital gift cards",
    screenshotCaption:
      "Concept preview of the Vibears Shayari reading experience across desktop and mobile browsers, featuring multilingual filters and quick visual creation tools.",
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
      "Divya Granth spiritual reading interface preview showing calm typography, structured scripture chapters, and soft amber visual accents on desktop and tablet",
    screenshotCaption:
      "Concept preview of Divya Granth highlighting structured chapter navigation, serene contrast, and distraction-free verse typography.",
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
      "Bal Kadam kids storytelling and learning platform preview with friendly illustrated story thumbnails, emerald accents, and clean category filters",
    screenshotCaption:
      "Concept preview of Bal Kadam showcasing friendly story categories, approachable card layouts, and calm family-safe reading.",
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
    seoTitle: "HomePulse — Smart Home & Utility App",
    seoDescription:
      "Meet HomePulse: a lightweight smart home and household utility web app built to keep everyday routines, checklists, and reminders clear.",
    heroHeadline: "Lightweight everyday organization built for modern households.",
    heroSubtitle:
      "HomePulse simplifies daily home routines with a clean, fast web utility designed to keep checklists, reminders, and small household details effortlessly organized.",
    screenshot: "/platforms/homepulse.png",
    screenshotAlt:
      "HomePulse smart home utility app preview displaying clean household checklist widgets, progress ring, maintenance reminders, and indigo-blue dashboard cards",
    screenshotCaption:
      "Concept preview of HomePulse illustrating calm household organization widgets across desktop and mobile screens.",
    overviewParagraphs: [
      "Keeping a household running smoothly involves dozens of small recurring tasks, checklists, and reminders that too often end up scattered across chat threads and paper slips. HomePulse tackles that everyday friction with a calm, practical web interface anyone at home can understand at a glance.",
      "Rather than copying bloated enterprise dashboards with steep learning curves, HomePulse prioritizes speed, clarity, and instant access. Clean cards and straightforward interactions make checking off routines or reviewing upcoming household items feel effortless.",
      "Built as the practical utility pillar of Vibears.in, HomePulse runs smoothly right inside mobile and desktop browsers — bringing modern, dependable organization to families without complicated setup.",
    ],
    highlights: [
      {
        title: "Clean Household Overview",
        description:
          "See daily routines, home checklists, and upcoming items together in one structured, easy-to-scan dashboard.",
      },
      {
        title: "Instant Browser Access",
        description:
          "Lightweight engineering keeps loading quick on everyday phones and laptops with zero bulky software downloads.",
      },
      {
        title: "Zero Steep Learning Curve",
        description:
          "Thoughtful spacing and clear labels make the app intuitive for every family member from day one.",
      },
      {
        title: "Built for Real Routines",
        description:
          "Focused on practical day-to-day usefulness rather than cluttered features you never actually touch.",
      },
    ],
    howToUse: [
      {
        step: "01",
        title: "Launch HomePulse",
        description:
          "Open homepulse.vibears.in directly in your phone or desktop browser for fast access.",
      },
      {
        step: "02",
        title: "Review your daily view",
        description:
          "Check ongoing household tasks, routines, and organized utility cards from the clean main dashboard.",
      },
      {
        step: "03",
        title: "Keep routines effortless",
        description:
          "Stay on top of recurring home details smoothly in just a minute or two each day.",
      },
    ],
    useCases: [
      "Simplifying recurring household checklists and reminders",
      "Keeping shared everyday details easy to find on mobile",
      "Replacing scattered sticky notes and chat reminders",
      "Quick browser-based home organization with zero bloat",
    ],
    faqs: [
      {
        question: "What is HomePulse used for?",
        answer:
          "HomePulse is a lightweight home and utility web app within the Vibears ecosystem focused on simplifying everyday household organization, checklists, and routines.",
      },
      {
        question: "Does HomePulse work on both mobile and desktop?",
        answer:
          "Yes. HomePulse is built responsively so you can view and manage household utilities smoothly across smartphones, tablets, and desktop browsers.",
      },
      {
        question: "Why choose a lightweight web utility over heavy apps?",
        answer:
          "A fast browser-based utility opens instantly, stays simple for everyone at home to use, and avoids the clutter and storage overhead of oversized apps.",
      },
    ],
    relatedArticleSlug: "everyday-home-utilities-simpler-routines",
    appCategory: "UtilitiesApplication",
  },
};
