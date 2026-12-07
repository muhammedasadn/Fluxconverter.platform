export interface NavLinkItem {
  label: string;
  href: string;
}

export interface BenefitItem {
  id: string;
  icon: "scale" | "ban" | "dumbbell";
  title: string;
  description: string;
  wide?: boolean;
}

export interface FeatureItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  mockupAngle: "right" | "left";
  screenSrc: string;
  screenAlt: string;
  fadePosition: "bottom" | "top";
  shaderPoster: string;
}

export interface PillBadgeItem {
  id: string;
  icon: "formats" | "offline" | "shield";
  label: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface AppEditionPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  period: string;
  ctaLabel: string;
  ctaHref: string;
  includedTitle: string;
  features: Array<{
    icon: "video" | "offline" | "history" | "player" | "shield" | "desktop" | "analytics" | "trim" | "sparkles" | "updater";
    text: string;
  }>;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DownloadBuild {
  id: string;
  name: string;
  subtitle: string;
  size: string;
  badge?: string;
  href: string;
}

export interface BlogArticle {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
}

export const SITE_META = {
  brandName: "FluxConvert",
  wordmarkText: "Fluxconvert",
  tagline:
    "FluxConvert brings our open-source MediaConverter apps for Android and Desktop together in one fast, private download hub.",
  copyright: "© 2026 FluxConvert. Open source under GPLv3.",
  siteUrl: "https://fluxconvert.app",
  androidReleaseUrl: "https://github.com/muhammedasadn/mediaconverter/releases/latest",
  desktopReleaseUrl:
    "https://github.com/muhammedasadn/mediaconverter-desktop/releases/latest",
  androidRepoUrl: "https://github.com/muhammedasadn/mediaconverter",
  desktopRepoUrl: "https://github.com/muhammedasadn/mediaconverter-desktop",
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Download", href: "/download" },
  { label: "Contact", href: "/contact" },
];

export const HERO_CONTENT = {
  ratingScore: "4.9",
  ratingLabel: "across 200+ reviews",
  headline: "Convert Any File in Seconds",
  subtitle:
    "The simplest way to convert videos, audio, images, documents, and more.",
  ctaLabel: "Download for free",
  ctaHref: "/download",
  screenSrc: "/assets/screens/screen-search.jpg",
  screenAlt: "MediaConverter Android app search and URL extractor screen",
};

export const BENEFITS_CONTENT: BenefitItem[] = [
  {
    id: "no-signup",
    icon: "scale",
    title: "No sign-up",
    description: "convert everything without signing up.",
  },
  {
    id: "no-ads",
    icon: "ban",
    title: "No ads.",
    description: "Enjoy a completely ad-free experience.",
  },
  {
    id: "fast-conversion",
    icon: "dumbbell",
    title: "Just fast conversion.",
    description: "Convert everything instantly with lightning-fast speed.",
    wide: true,
  },
];

export const FEATURES_CONTENT: FeatureItem[] = [
  {
    id: "video-audio",
    eyebrow: "Video",
    title: "Download from 1,500+ sites.",
    description:
      "Paste any link or search directly to fetch up to 4K video, audio tracks, and playlists — no ads, no guesswork.",
    mockupAngle: "right",
    screenSrc: "/assets/screens/screen-formats.jpg",
    screenAlt: "MediaConverter format and 4K codec selector",
    fadePosition: "bottom",
    shaderPoster: "/assets/shaders/feature-poster-1.png",
  },
  {
    id: "offline-engine",
    eyebrow: "Offline",
    title: "Convert locally with FFmpeg",
    description:
      "Turn local videos and audio into MP3, M4A, OPUS, FLAC, WAV, or MP4 right on your device — zero internet needed.",
    mockupAngle: "left",
    screenSrc: "/assets/screens/screen-history.jpg",
    screenAlt: "MediaConverter offline library and converted media cards",
    fadePosition: "top",
    shaderPoster: "/assets/shaders/feature-poster-2.png",
  },
  {
    id: "cross-platform",
    eyebrow: "Cross-Platform",
    title: "Built for Android and Desktop.",
    description:
      "Pick exact bitrates, multi-language audio tracks, subtitles, and gallery carousels on mobile, Windows, Linux, and macOS.",
    mockupAngle: "right",
    screenSrc: "/assets/screens/screen-audio.jpg",
    screenAlt: "MediaConverter multi-language audio track selector",
    fadePosition: "bottom",
    shaderPoster: "/assets/shaders/feature-poster-2.png",
  },
];

export const LARGE_FEATURE_CONTENT = {
  eyebrow: "Conversion made easy",
  title: "Media conversion that actually keeps up with you.",
  description:
    "Extract streams in seconds, convert formats offline automatically, and always get the exact quality you want.",
  screenSrc: "/assets/screens/screen-formats.jpg",
  screenAlt: "MediaConverter format ladder and quality selector",
  pills: [
    { id: "sites", icon: "formats", label: "1,500+ supported sites" },
    { id: "offline", icon: "offline", label: "100% offline FFmpeg" },
    { id: "privacy", icon: "shield", label: "Zero ads or trackers" },
  ] as PillBadgeItem[],
};

export const TESTIMONIALS_HEADER = {
  eyebrow: "Trusted by over 10k+ users",
  title: "What our users have to say",
  description:
    "Real stories from people who switched to fast, ad-free local media downloading and conversion.",
};

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      '"I would recommend this app to almost anyone looking to download and convert media without ads or limits"',
    author: "Max Anderson",
    role: "Freelancer",
    avatar: "/assets/avatars/max-anderson.jpg",
  },
  {
    id: "t2",
    quote:
      '"Converting lectures to MP3 used to be a chore. Now offline FFmpeg finishes in seconds on my laptop"',
    author: "Andrew Parker",
    role: "Developer",
    avatar: "/assets/avatars/andrew-parker.jpg",
  },
  {
    id: "t3",
    quote:
      '"Never thought a free open-source desktop converter could feel this fast and native, but Tauri nails it"',
    author: "Marcus Reid",
    role: "Video Editor",
    avatar: "/assets/avatars/marcus-reid.jpg",
  },
  {
    id: "t4",
    quote:
      '"I\'ve tried every downloader app out there — MediaConverter is the first one I actually stuck with"',
    author: "Alex Johnson",
    role: "Software engineer",
    avatar: "/assets/avatars/alex-johnson.jpg",
  },
  {
    id: "t5",
    quote:
      '"Picking exact 4K VP9 streams and remuxing directly on Android saves me so much workflow time"',
    author: "David Adams",
    role: "Creator",
    avatar: "/assets/avatars/david-adams.jpg",
  },
  {
    id: "t6",
    quote:
      '"The kind of utility that replaces five bloated websites with one clean, private desktop app"',
    author: "Tyler Brooks",
    role: "Audio Producer",
    avatar: "/assets/avatars/tyler-brooks.jpg",
  },
  {
    id: "t7",
    quote:
      '"Zero trackers, SponsorBlock trimming, and automatic GitHub updates keep both my phone and PC synced"',
    author: "Richard Jones",
    role: "Entrepreneur",
    avatar: "/assets/avatars/richard-jones.jpg",
  },
  {
    id: "t8",
    quote:
      '"I finally get lossless FLAC and OPUS exports straight from local video files with zero internet required"',
    author: "Henry Peterson",
    role: "Sound Designer",
    avatar: "/assets/avatars/henry-peterson.jpg",
  },
  {
    id: "t9",
    quote:
      '"Honestly changed how I archive research clips and podcasts, and the speed speaks for itself"',
    author: "James Whitfield",
    role: "Content Strategist",
    avatar: "/assets/avatars/james-whitfield.jpg",
  },
];

export const PRICING_HEADER = {
  eyebrow: "Applications",
  title: "Free, open-source apps",
  description:
    "Download for Android and Desktop. Zero subscriptions, zero ads, GPLv3 licensed.",
  fineprint: "100% free and open source. Official builds hosted on GitHub Releases.",
};

export const APP_EDITIONS: AppEditionPlan[] = [
  {
    id: "android",
    name: "Android App",
    subtitle: "Android 7.0 – 15+ · Jetpack Compose M3.",
    price: "$0",
    period: "/free",
    ctaLabel: "Download APK",
    ctaHref: "/download#android",
    includedTitle: "Included on Android",
    features: [
      { icon: "video", text: "1,500+ sites via yt-dlp & NewPipe" },
      { icon: "offline", text: "Offline FFmpeg audio conversion" },
      { icon: "history", text: "Gallery saver via gallery-dl" },
      { icon: "player", text: "Built-in Media3 ExoPlayer" },
      { icon: "shield", text: "Incognito & HTTP/SOCKS5 proxy" },
    ],
  },
  {
    id: "desktop",
    name: "Desktop App",
    subtitle: "Windows · Linux · macOS · Tauri v2.",
    price: "$0",
    period: "/free",
    ctaLabel: "Download Desktop",
    ctaHref: "/download#desktop",
    includedTitle: "Included on Desktop",
    features: [
      { icon: "desktop", text: "Ultra-light ~10 MB native shell" },
      { icon: "analytics", text: "100% offline FFmpeg converter" },
      { icon: "trim", text: "SponsorBlock & trim timestamps" },
      { icon: "sparkles", text: "One-click yt-dlp & FFmpeg setup" },
      { icon: "updater", text: "In-app GitHub auto-updater" },
    ],
  },
];

export const FAQ_CONTENT = {
  eyebrow: "FAQ",
  title: "Frequently asked questions",
  items: [
    {
      id: "faq-1",
      question: "Which Android APK build should I download?",
      answer:
        "Most modern phones (2017+) should use arm64-v8a (~85 MB). If you are using a PC emulator like BlueStacks or WSA, pick x86_64. Choose universal if you are unsure.",
    },
    {
      id: "faq-2",
      question: "Which desktop platforms are supported?",
      answer:
        "MediaConverter Desktop runs natively on Windows (.exe / .msi), Linux (.AppImage / .deb), and macOS Universal (.dmg for Apple Silicon and Intel) powered by Tauri v2 and Rust.",
    },
    {
      id: "faq-3",
      question: "Does offline conversion require an internet connection?",
      answer:
        "No. Both the Android and Desktop editions include local FFmpeg conversion into MP3, M4A, OPUS, FLAC, WAV, and MP4 completely offline on your device.",
    },
    {
      id: "faq-4",
      question: "Are the apps really free and ad-free?",
      answer:
        "Yes. Both applications are 100% free, open source under GPLv3, and ship with zero ads, zero telemetry, and zero account requirements.",
    },
  ] as FaqItem[],
};

export const BOTTOM_CTA_CONTENT = {
  eyebrow: "Get started",
  title: "Your media toolkit is one tap away.",
  description:
    "Everything you need to download, convert, and save — right on Android and Desktop.",
  ctaLabel: "Download for free",
  ctaHref: "/download",
  microCaption: "100% free · Open source GPLv3",
  screenSrc: "/assets/screens/screen-history.jpg",
  screenAlt: "MediaConverter downloads history library on Android",
};

export const FOOTER_CONTENT = {
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "Applications", href: "/#pricing" },
        { label: "Download", href: "/download" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms", href: "/legal/terms" },
        { label: "Privacy", href: "/legal/privacy" },
      ],
    },
  ],
  socials: [
    { name: "X", href: "https://x.com" },
    { name: "Instagram", href: "https://instagram.com" },
    { name: "YouTube", href: "https://youtube.com" },
  ],
};

export const ANDROID_BUILDS: DownloadBuild[] = [
  {
    id: "arm64",
    name: "Android arm64-v8a APK",
    subtitle: "Recommended for modern Android phones (2017+) · API 24–35",
    size: "84.7 MB",
    badge: "v1.2.23 · Recommended",
    href: "/api/download?platform=android&target=arm64",
  },
  {
    id: "universal",
    name: "Android Universal APK",
    subtitle: "Bundles all 4 CPU architectures (arm64, armeabi-v7a, x86, x86_64)",
    size: "224 MB",
    href: "/api/download?platform=android&target=universal",
  },
  {
    id: "x86_64",
    name: "Android x86_64 APK",
    subtitle: "Native build for PC Android Emulators & Windows Subsystem for Android",
    size: "87.6 MB",
    href: "/api/download?platform=android&target=x86_64",
  },
  {
    id: "armv7",
    name: "Android armeabi-v7a APK",
    subtitle: "Legacy 32-bit Android hardware support",
    size: "78.4 MB",
    href: "/api/download?platform=android&target=armv7",
  },
];

export const DESKTOP_BUILDS: DownloadBuild[] = [
  {
    id: "windows",
    name: "Windows Installer (.exe)",
    subtitle: "Windows 10 & 11 (x64) · NSIS Setup + Tauri v2 shell",
    size: "2.3 MB",
    badge: "v1.2.0 · Recommended",
    href: "/api/download?platform=desktop&target=windows",
  },
  {
    id: "windows-msi",
    name: "Windows Installer (.msi)",
    subtitle: "Windows 10 & 11 (x64) · Enterprise MSI package",
    size: "3.2 MB",
    badge: "v1.2.0",
    href: "/api/download?platform=desktop&target=windows-msi",
  },
  {
    id: "macos",
    name: "macOS Universal (.dmg)",
    subtitle: "Apple Silicon (M1–M4) & Intel Macs",
    size: "5.6 MB",
    badge: "v1.2.0 · Universal",
    href: "/api/download?platform=desktop&target=macos",
  },
  {
    id: "linux",
    name: "Linux AppImage (.AppImage)",
    subtitle: "Portable Linux binary (webkit2gtk-4.1)",
    size: "83.2 MB",
    href: "/api/download?platform=desktop&target=linux",
  },
  {
    id: "linux-deb",
    name: "Linux Debian / Ubuntu (.deb)",
    subtitle: "Ubuntu, Debian, Pop!_OS, Linux Mint",
    size: "3.7 MB",
    href: "/api/download?platform=desktop&target=linux-deb",
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "offline-ffmpeg-conversion",
    category: "Engineering",
    readTime: "4 min read",
    date: "Dec 2026",
    title: "100% offline FFmpeg conversion on Android & Desktop",
    excerpt:
      "How FluxConvert MediaConverter runs bundled FFmpeg pipelines locally with live progress streaming and zero cloud uploads.",
  },
  {
    slug: "tauri-v2-desktop-shell",
    category: "Desktop",
    readTime: "5 min read",
    date: "Dec 2026",
    title: "Why we built MediaConverter Desktop in Tauri v2 and Rust",
    excerpt:
      "Shipping a ~10 MB native desktop installer with tokio async subprocess management, probe caching, and in-app GitHub updates.",
  },
  {
    slug: "choosing-the-right-apk",
    category: "Android",
    readTime: "3 min read",
    date: "Nov 2026",
    title: "Choosing between arm64-v8a, x86_64, and Universal APKs",
    excerpt:
      "A quick guide to picking the smallest compatible Android build for physical phones, tablets, and desktop emulators.",
  },
  {
    slug: "codec-ladder-vp9-av1",
    category: "Formats",
    readTime: "4 min read",
    date: "Nov 2026",
    title: "VP9 vs AV1 vs AVC: picking the best video & audio streams",
    excerpt:
      "Understanding bitrate efficiency, container remuxing into MP4 or MKV, and lossless FLAC/OPUS audio extraction.",
  },
  {
    slug: "privacy-hardened-downloads",
    category: "Privacy",
    readTime: "3 min read",
    date: "Oct 2026",
    title: "Zero ads, incognito queues, and isolated proxy routing",
    excerpt:
      "How MediaConverter protects user privacy with TLS enforcement, isolated WebView cookies, and HTTP/SOCKS5 proxy support.",
  },
  {
    slug: "gallery-dl-and-ytdlp",
    category: "Ecosystem",
    readTime: "4 min read",
    date: "Oct 2026",
    title: "Supporting 1,500+ media sites with automatic engine updates",
    excerpt:
      "Inside our hybrid NewPipeExtractor + yt-dlp + gallery-dl pipeline and one-click binary management.",
  },
];
