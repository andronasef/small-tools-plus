export interface Tool {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  file: string;
  filename: string;
  category: "Productivity" | "Wellbeing" | "Finance";
  badge: string;
  description: string;
  keywords: string;
  icon: string;
  iconFile: string;
  accentColor: string;
  bgGradientEnd: string;
  mobile: boolean;
  manifest?: string;
  lang?: string;
  dir?: "ltr" | "rtl";
}

export const tools: Tool[] = [
  {
    id: "calendar",
    number: "01",
    title: "WeekTrack Calendar",
    shortTitle: "Calendar",
    file: "tools/interactive_week_month_calendar.html",
    filename: "interactive_week_month_calendar.html",
    category: "Productivity",
    badge: "ISO 8601",
    description: "Smart Week & Month ISO 8601 Calendar and scheduling tool",
    keywords: "calendar week month iso-8601 schedule date time year planning",
    icon: "calendar",
    iconFile: "tool-calendar.svg",
    accentColor: "#2563eb",
    bgGradientEnd: "#1d4ed8",
    mobile: true,
    manifest: "manifest-calendar.webmanifest",
  },
  {
    id: "feelings-wheel",
    number: "02",
    title: "Arabic Feelings Wheel",
    shortTitle: "المشاعر",
    file: "tools/feelings-wheel-ar.html",
    filename: "feelings-wheel-ar.html",
    category: "Wellbeing",
    badge: "Interactive SVG",
    description: "عجلة مشاعر تفاعلية باللغة العربية للوعي النفسي والمشاعر",
    keywords:
      "feelings emotion wheel arabic gloria willcox literacy mental psychology مشاعر عواطف",
    icon: "smile",
    iconFile: "tool-feelings.svg",
    accentColor: "#e11d48",
    bgGradientEnd: "#be123c",
    lang: "ar",
    dir: "rtl",
    mobile: true,
    manifest: "manifest-feelings.webmanifest",
  },
  {
    id: "notion-helper",
    number: "03",
    title: "Notion Block Formatter",
    shortTitle: "Notion",
    file: "tools/notion-copy-helper.html",
    filename: "notion-copy-helper.html",
    category: "Productivity",
    badge: "Text Engine",
    description: "مصلح ومنظم نصوص نوشن لتنظيف وتنسيق الفقرات والقوائم",
    keywords:
      "notion text copy formatter cleaner blocks markdown lists paste arabic english",
    icon: "file-text",
    iconFile: "tool-notion.svg",
    accentColor: "#4f46e5",
    bgGradientEnd: "#4338ca",
    mobile: false,
  },
  {
    id: "daily-workout",
    number: "04",
    title: "DevFit Workout Guide",
    shortTitle: "DevFit",
    file: "tools/daily-workout.html",
    filename: "daily-workout.html",
    category: "Wellbeing",
    badge: "15-Min Routine",
    description:
      "15-Minute daily routine with videos and offline timers for developers",
    keywords:
      "workout exercise fitness developer stretching health 15 minute devfit تمارين رياضة",
    icon: "dumbbell",
    iconFile: "tool-workout.svg",
    accentColor: "#059669",
    bgGradientEnd: "#047857",
    mobile: true,
    manifest: "manifest-workout.webmanifest",
  },
  {
    id: "store-localizer",
    number: "05",
    title: "Store Localizer",
    shortTitle: "Localizer",
    file: "tools/store-localizer.html",
    filename: "store-localizer.html",
    category: "Productivity",
    badge: "Listing Editor",
    description: "Google Play Store listing translation & metadata manager",
    keywords:
      "google play store listing localization translate metadata app languages ترجمة متجر",
    icon: "languages",
    iconFile: "tool-localizer.svg",
    accentColor: "#0284c7",
    bgGradientEnd: "#0369a1",
    mobile: false,
  },
  {
    id: "tithe-forever",
    number: "06",
    title: "Tithe Forever",
    shortTitle: "العشور",
    file: "tools/tithe-forever.html",
    filename: "tithe-forever.html",
    category: "Finance",
    badge: "Monthly +1%",
    description: "حاسبة وتتبع نسبة العشور الشهرية التراكمية وسجل العطاء",
    keywords:
      "tithe forever badge عشور زكاة مالية حساب تتبع نسبة مئوية monthly percentage finance charity donation",
    icon: "badge-percent",
    iconFile: "tool-tithe.svg",
    accentColor: "#d97706",
    bgGradientEnd: "#b45309",
    lang: "ar",
    dir: "rtl",
    mobile: true,
    manifest: "manifest-tithe.webmanifest",
  },
  {
    id: "sleep-calculator",
    number: "07",
    title: "Sleep Cycle Calculator",
    shortTitle: "Sleep",
    file: "tools/sleep-calculator.html",
    filename: "sleep-calculator.html",
    category: "Wellbeing",
    badge: "90-Min Cycles",
    description:
      "Optimal bedtime and wake-up calculator based on 90-minute natural sleep cycles",
    keywords:
      "sleep calculator cycles wake up bed time nap rest circadian health نوم استيقاظ دورات النوم",
    icon: "moon",
    iconFile: "tool-sleep.svg",
    accentColor: "#6366f1",
    bgGradientEnd: "#4f46e5",
    mobile: true,
    manifest: "manifest-sleep.webmanifest",
  },
  {
    id: "task-organizer",
    number: "08",
    title: "Task Triage Organizer",
    shortTitle: "Triage",
    file: "tools/task-organizer.html",
    filename: "task-organizer.html",
    category: "Productivity",
    badge: "Dynamic Zones",
    description:
      "Visual mini-task triage board with quick backlog capture and 3 dynamic priority zones",
    keywords:
      "task organizer todo priority triage backlog kanban drag drop productivity mini tasks",
    icon: "kanban",
    iconFile: "tool-organizer.svg",
    accentColor: "#8b5cf6",
    bgGradientEnd: "#6d28d9",
    mobile: true,
    manifest: "manifest-organizer.webmanifest",
  },
  {
    id: "work",
    number: "09",
    title: "Work System",
    shortTitle: "Work",
    file: "tools/work-system.html",
    filename: "work-system.html",
    category: "Productivity",
    badge: "Cloud Sync",
    description:
      "Daily work line with credited time, earned days off, and point rewards; syncs across devices",
    keywords:
      "work system timer daily plan credited time days off rewards points productivity sync",
    icon: "briefcase",
    iconFile: "tool-work.svg",
    accentColor: "#d7262e",
    bgGradientEnd: "#b91c1c",
    mobile: true,
    manifest: "manifest-work.webmanifest",
  },
  {
    id: "player",
    number: "10",
    title: "Resume Player",
    shortTitle: "Player",
    file: "tools/player.html",
    filename: "player.html",
    category: "Productivity",
    badge: "Cloud Sync",
    description:
      "YouTube and SoundCloud queue that remembers where you stopped and resumes on any device",
    keywords:
      "player youtube soundcloud podcast queue resume progress listen watch later sync",
    icon: "list-video",
    iconFile: "tool-player.svg",
    accentColor: "#f97316",
    bgGradientEnd: "#c2410c",
    mobile: true,
    manifest: "manifest-player.webmanifest",
  },
  {
    id: "bible",
    number: "11",
    title: "قراية الكتاب المقدس",
    shortTitle: "الكتاب المقدس",
    file: "tools/bible-reading.html",
    filename: "bible-reading.html",
    category: "Wellbeing",
    badge: "Cloud Sync",
    description:
      "Bible reading plans: pick books and days, see today's chapters, track what you missed",
    keywords:
      "bible reading plan tracker chapters old new testament الكتاب المقدس قراءة اصحاحات اسفار عهد",
    icon: "book-open",
    iconFile: "tool-bible.svg",
    accentColor: "#0d9488",
    bgGradientEnd: "#0f766e",
    mobile: true,
    manifest: "manifest-bible.webmanifest",
    lang: "ar",
    dir: "rtl",
  },
  {
    id: "basouma",
    number: "12",
    title: "فكّرت في بسومة كام مرّة",
    shortTitle: "بسومة",
    file: "tools/basouma-counter.html",
    filename: "basouma-counter.html",
    category: "Wellbeing",
    badge: "Cloud Sync",
    description: "عدّاد يومي: كل مرة تفكّر دوس زائد، وتقدر تسجّل أيام قديمة",
    keywords:
      "basouma counter daily tally log history بسومة فكرت كام مرة عداد سجل ايام",
    icon: "heart",
    iconFile: "tool-basouma.svg",
    accentColor: "#7c3aed",
    bgGradientEnd: "#6d28d9",
    mobile: true,
    manifest: "manifest-basouma.webmanifest",
    lang: "ar",
    dir: "rtl",
  },
];

export const categories = [
  { id: "all", label: "All", count: tools.length },
  {
    id: "productivity",
    label: "Productivity",
    count: tools.filter((t) => t.category === "Productivity").length,
  },
  {
    id: "wellbeing",
    label: "Wellbeing",
    count: tools.filter((t) => t.category === "Wellbeing").length,
  },
  {
    id: "finance",
    label: "Finance",
    count: tools.filter((t) => t.category === "Finance").length,
  },
  {
    id: "mobile",
    label: "📱 Mobile",
    count: tools.filter((t) => t.mobile).length,
  },
];
