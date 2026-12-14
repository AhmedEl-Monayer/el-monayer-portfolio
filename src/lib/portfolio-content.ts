import projectMath from "../assets/project-math.asset.json";
import projectMufek from "../assets/project-mufek.asset.json";
import projectPendulum from "../assets/project-pendulum.asset.json";
import projectSynexis from "../assets/project-synexis.asset.json";
import projectZaker from "../assets/project-zaker.asset.json";
import certificateAmbassador from "../assets/certificate-ambassador.asset.json";
import certificateCisco from "../assets/certificate-cisco.asset.json";
import certificateIsef2025 from "../assets/certificate-isef-2025.asset.json";
import certificateIsef2026 from "../assets/certificate-isef-2026.asset.json";
import certificateNasaBootcamp from "../assets/certificate-nasa-bootcamp.asset.json";
import certificateNasaIndividual from "../assets/certificate-nasa-individual.asset.json";
import certificateNasaTeam from "../assets/certificate-nasa-team.asset.json";

export type PortfolioLanguage = "en" | "ar";
export type ProjectCategory = "space" | "research" | "github";
export type CertificateCategory = "nasa" | "cyber" | "isef" | "leadership";
export type LocalizedText = Record<PortfolioLanguage, string>;

export interface PortfolioProject {
  id: string;
  category: ProjectCategory;
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  image: string | null;
  imageAlt: LocalizedText;
  tags: Record<PortfolioLanguage, string[]>;
  href: string | null;
  action: LocalizedText | null;
}

export interface PortfolioCertificate {
  id: string;
  category: CertificateCategory;
  image: string;
  title: LocalizedText;
  issuer: LocalizedText;
}

export const portfolioCopy = {
  en: {
    brand: "Ahmed El-Monayer",
    nav: [
      { href: "#about", label: "Profile" },
      { href: "#experience", label: "Experience" },
      { href: "#projects", label: "Projects" },
      { href: "#certificates", label: "Certificates" },
      { href: "#skills", label: "Skills" },
      { href: "#contact", label: "Contact" },
    ],
    languageButton: "العربية",
    themeButton: "Switch color theme",
    menuButton: "Toggle navigation",
    portfolioLabel: "Portfolio",
    heroLabel: "Engineering · research · space technology",
    heroHello: "Hello, I’m",
    heroHeadline: "Ahmed El-Monayer",
    heroEdition: "PERSONAL PORTFOLIO · 2026",
    heroYear: "2026",
    heroName: "Ahmed Mohamed Salah El-Monayer",
    heroRole: "Engineering student, scientific researcher & innovator",
    heroSummary:
      "First-year engineering student passionate about space technology, cybersecurity, and scientific research. Galactic Problem Solver at NASA Space Apps 2026 (Team SYNEXIS), two-time ISEF researcher, and Ambassador at the Exploratory Center for Science and Technology.",
    heroCta: "Explore selected work",
    heroSecondary: "Meet Ahmed",
    heroExperience: "Experience",
    heroStudies: "Studies",
    heroFocus: "Focus",
    heroTools: "Tools & skills",
    heroFocusItems: ["Space technology", "Scientific research", "Cybersecurity"],
    heroToolsItems: ["JavaScript", "TypeScript", "Cisco", "Scientific writing"],
    collageTitle: "A few things I’ve worked on",
    collageItems: [
      "SYNEXIS lunar mission",
      "NASA Space Apps recognition",
      "ZAKER student workspace",
      "Engineering simulation",
    ],
    aboutIndex: "Profile",
    aboutTitle: "About me",
    aboutText1:
      "I am an engineering student specializing in the Electrical & Computer Engineering track at Menoufia University, combining academic curiosity with hands-on experience in scientific inquiry, space-tech hackathons, and cybersecurity.",
    aboutText2:
      "Beyond technical work, I actively mentor and train students as an Ambassador at the Exploratory Center for Science and Technology and as a Training Committee Member at Sanad Shabab El-Delta, helping peers turn ideas into impactful projects.",
    portraitCaption: "Menoufia · Egypt",
    stats: [
      { value: "2031", label: "Expected engineering graduation" },
      { value: "NASA", label: "Space Apps 2026 · Team SYNEXIS" },
      { value: "2", label: "ISEF research projects" },
      { value: "2024", label: "Ambassador & technical trainer since" },
    ],
    educationTitle: "Education",
    educationSchool: "Faculty of Engineering, Menoufia University",
    educationTrack: "Preparatory Year — Electrical & Computer Engineering",
    educationLocation: "Shibin El-Kom, Egypt",
    educationYear: "Class of 2031",
    experienceIndex: "Experience",
    experienceTitle: "Leadership & experience",
    projectIndex: "Selected work",
    projectTitle: "Projects & competitions",
    projectIntro: "A selection of research, space technology, and engineering work.",
    projectFilters: {
      all: "All work",
      space: "Space & tech",
      research: "Research",
      github: "GitHub & web",
    },
    projectLink: "Open project",
    certificateIndex: "Recognition",
    certificateTitle: "Certificates & achievements",
    certificateIntro: "Selected acknowledgements from research, technology, and outreach.",
    certificateFilters: {
      all: "All",
      nasa: "NASA",
      cyber: "Cybersecurity",
      isef: "ISEF",
      leadership: "Leadership",
    },
    viewCertificate: "View credential",
    closeDialog: "Close certificate preview",
    skillsIndex: "Capabilities",
    skillsTitle: "Skills & interests",
    skillsGroups: [
      {
        title: "Technical & cybersecurity",
        items: [
          { name: "Vulnerability Assessment", note: "Cisco" },
          { name: "Risk Management & Incident Response", note: "Cisco" },
          { name: "AI & Applied Mathematics", note: "Engineering" },
          { name: "JavaScript, TypeScript & HTML", note: "GitHub" },
          { name: "Virtual Robotics & Scratch", note: "2025" },
        ],
      },
      {
        title: "Research & leadership",
        items: [
          { name: "Scientific Writing", note: "" },
          { name: "Research Methodology", note: "" },
          { name: "Technical Pedagogy", note: "" },
          { name: "Competitive Strategy", note: "" },
          { name: "Peer Mentorship", note: "" },
        ],
      },
      {
        title: "Languages & focus areas",
        items: [
          { name: "Arabic", note: "Native" },
          { name: "English", note: "Working proficiency" },
          { name: "Space technology", note: "Interest" },
          { name: "Cybersecurity research", note: "Interest" },
          { name: "Scientific innovation", note: "Interest" },
        ],
      },
    ],
    contactIndex: "Contact",
    contactTitle: "Let’s connect",
    contactSummary:
      "Open to innovation programs, scientific research collaborations, technical training, and engineering opportunities.",
    contactEmail: "Email Ahmed",
    copyEmail: "Copy email address",
    copied: "Email copied",
    thankYou: "Thank you",
    socialTitle: "Find me online",
    footer: "© 2026 Ahmed Mohamed Salah Ahmed El-Monayer · Shibin El-Kom, Monufia, Egypt",
    experience: [
      {
        role: "Training Committee Member",
        organization: "Sanad Shabab El-Delta",
        date: "2026 – Present",
        description:
          "Contributing to youth training programs and capacity-building initiatives aimed at equipping students with practical technical and professional skills.",
      },
      {
        role: "Ambassador & Technical Trainer",
        organization: "Exploratory Center for Science and Technology (Monufia)",
        date: "2024 – Present",
        description:
          "Recognized as an official Ambassador for outstanding leadership and outreach. Designed and delivered workshops on identifying scientific competitions, competitive research strategies, and cybersecurity fundamentals.",
      },
      {
        role: "Scientific Researcher",
        organization: "Technology Development Centre",
        date: "2024 – 2026",
        description:
          "Conducted multi-year scientific investigations and engineering research projects adhering to international ISEF inquiry and methodology standards.",
      },
    ],
  },
  ar: {
    brand: "أحمد المنير",
    nav: [
      { href: "#about", label: "نبذة" },
      { href: "#experience", label: "الخبرات" },
      { href: "#projects", label: "المشاريع" },
      { href: "#certificates", label: "الشهادات" },
      { href: "#skills", label: "المهارات" },
      { href: "#contact", label: "التواصل" },
    ],
    languageButton: "English",
    themeButton: "تغيير ألوان الموقع",
    menuButton: "فتح قائمة التنقل",
    portfolioLabel: "معرض الأعمال",
    heroLabel: "هندسة · بحث علمي · تكنولوجيا الفضاء",
    heroHello: "أهلاً، أنا",
    heroHeadline: "أحمد المنير",
    heroEdition: "معرض أعمال شخصي · ٢٠٢٦",
    heroYear: "٢٠٢٦",
    heroName: "أحمد محمد صالح أحمد المنير",
    heroRole: "طالب هندسة وباحث علمي ومبتكر",
    heroSummary:
      "طالب بالفرقة الإعدادية بكلية الهندسة شغوف بتكنولوجيا الفضاء والأمن السيبراني والبحث العلمي. مشارك في تحدي NASA Space Apps 2026 ضمن فريق SYNEXIS، وباحث في مسابقة ISEF لدورتين، وسفير بالمركز الاستكشافي للعلوم والتكنولوجيا.",
    heroCta: "استكشف المشاريع",
    heroSecondary: "تعرّف على أحمد",
    heroExperience: "الخبرة",
    heroStudies: "الدراسة",
    heroFocus: "مجالات الاهتمام",
    heroTools: "المهارات والأدوات",
    heroFocusItems: ["تكنولوجيا الفضاء", "البحث العلمي", "الأمن السيبراني"],
    heroToolsItems: ["JavaScript", "TypeScript", "Cisco", "الكتابة العلمية"],
    collageTitle: "مختارات من أعمالي",
    collageItems: [
      "مهمة SYNEXIS القمرية",
      "تكريم NASA Space Apps",
      "منصة ذاكر الطلابية",
      "محاكاة هندسية",
    ],
    aboutIndex: "الملف الشخصي",
    aboutTitle: "نبذة عني",
    aboutText1:
      "طالب بكلية الهندسة جامعة المنوفية (تخصص كهرباء وحاسب)، أجمع بين الدراسة الهندسية والخبرة العملية في البحث العلمي، وهاكاثونات تكنولوجيا الفضاء، ومجال الأمن السيبراني.",
    aboutText2:
      "إلى جانب عملي التقني والبحثي، أشارك بفاعلية في تدريب وتوجيه الطلاب كسفير بالمركز الاستكشافي للعلوم والتكنولوجيا وعضو في لجنة التدريب بكيان سند شباب الدلتا لمساعدة الشباب على تحويل أفكارهم لمشاريع مؤثرة.",
    portraitCaption: "المنوفية · مصر",
    stats: [
      { value: "2031", label: "سنة التخرج المتوقعة" },
      { value: "NASA", label: "تحدي الفضاء 2026 · فريق SYNEXIS" },
      { value: "2", label: "مشروعان بحثيان في ISEF" },
      { value: "2024", label: "سفير ومدرب تقني منذ" },
    ],
    educationTitle: "التعليم",
    educationSchool: "كلية الهندسة، جامعة المنوفية",
    educationTrack: "الفرقة الإعدادية — قسم كهرباء وحاسب",
    educationLocation: "شبين الكوم، مصر",
    educationYear: "دفعة 2031",
    experienceIndex: "الخبرات",
    experienceTitle: "القيادة والخبرات",
    projectIndex: "أعمال مختارة",
    projectTitle: "المشاريع والمسابقات",
    projectIntro: "مجموعة من الأبحاث ومشاريع تكنولوجيا الفضاء والهندسة.",
    projectFilters: {
      all: "كل الأعمال",
      space: "الفضاء والتقنية",
      research: "البحث العلمي",
      github: "مشاريع GitHub",
    },
    projectLink: "عرض المشروع",
    certificateIndex: "التكريم",
    certificateTitle: "الشهادات والإنجازات",
    certificateIntro: "مختارات من شهادات البحث العلمي والتقنية والمشاركة المجتمعية.",
    certificateFilters: {
      all: "الكل",
      nasa: "NASA",
      cyber: "الأمن السيبراني",
      isef: "ISEF",
      leadership: "القيادة والتدريب",
    },
    viewCertificate: "عرض الشهادة",
    closeDialog: "إغلاق معاينة الشهادة",
    skillsIndex: "المهارات",
    skillsTitle: "المهارات والاهتمامات",
    skillsGroups: [
      {
        title: "المهارات التقنية والأمن السيبراني",
        items: [
          { name: "تقييم نقاط الضعف", note: "Cisco" },
          { name: "إدارة المخاطر والاستجابة للحوادث", note: "Cisco" },
          { name: "الذكاء الاصطناعي والرياضيات التطبيقية", note: "هندسة" },
          { name: "JavaScript و TypeScript و HTML", note: "GitHub" },
          { name: "الروبوتات الافتراضية وسكراتش", note: "2025" },
        ],
      },
      {
        title: "البحث العلمي والقيادة",
        items: [
          { name: "الكتابة العلمية", note: "" },
          { name: "منهجية البحث العلمي", note: "" },
          { name: "التدريب والتربية التقنية", note: "" },
          { name: "الاستراتيجية التنافسية", note: "" },
          { name: "توجيه وإرشاد الطلاب", note: "" },
        ],
      },
      {
        title: "اللغات والاهتمامات",
        items: [
          { name: "العربية", note: "اللغة الأم" },
          { name: "الإنجليزية", note: "إجادة عملية" },
          { name: "تكنولوجيا الفضاء", note: "اهتمام" },
          { name: "أبحاث الأمن السيبراني", note: "اهتمام" },
          { name: "الابتكار العلمي", note: "اهتمام" },
        ],
      },
    ],
    contactIndex: "التواصل",
    contactTitle: "يسعدني التواصل",
    contactSummary:
      "منفتح على برامج الابتكار، والأبحاث العلمية المشتركة، والتدريب التقني، والفرص الهندسية.",
    contactEmail: "راسل أحمد",
    copyEmail: "نسخ البريد الإلكتروني",
    copied: "تم نسخ البريد الإلكتروني",
    thankYou: "شكرًا لزيارتك",
    socialTitle: "تابعني عبر الإنترنت",
    footer: "© 2026 أحمد محمد صالح أحمد المنير · شبين الكوم، المنوفية، مصر",
    experience: [
      {
        role: "عضو لجنة التدريب",
        organization: "كيان سند شباب الدلتا",
        date: "2026 – حتى الآن",
        description:
          "المساهمة في تنظيم وتنفيذ البرامج التدريبية ومبادرات بناء القدرات لتطوير المهارات التقنية والمهنية للشباب والطلاب.",
      },
      {
        role: "سفير ومدرب تقني",
        organization: "المركز الاستكشافي للعلوم والتكنولوجيا (المنوفية)",
        date: "2024 – حتى الآن",
        description:
          "تم تكريمي كسفير للمركز تقديراً للقيادة والمشاركة المجتمعية. صممت وقدمت ورش عمل حول التعرف على المسابقات العلمية، واستراتيجيات المنافسة، وأساسيات الأمن السيبراني.",
      },
      {
        role: "باحث علمي",
        organization: "مركز التطوير التكنولوجي",
        date: "2024 – 2026",
        description:
          "إجراء أبحاث علمية ومشاريع هندسية متعددة السنوات وفقاً للمعايير الدولية للبحث العلمي ومنهجية مسابقة ISEF.",
      },
    ],
  },
} as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "synexis",
    category: "space",
    label: { en: "NASA Space Apps 2026", ar: "NASA Space Apps 2026" },
    title: {
      en: "SYNEXIS — Lunar Landing Site Navigator",
      ar: "SYNEXIS — ملاح مواقع الهبوط على القمر",
    },
    description: {
      en: "Built with Team SYNEXIS for the 2026 NASA Space Apps Challenge. An interactive web platform for comparing Lunar South Pole landing sites by evaluating terrain, solar illumination, and Earth visibility with live NASA/JPL Horizons data, NASA/LRO/LOLA topography, and lunar surface imagery.",
      ar: "مشروع مطوّر ضمن فريق SYNEXIS في تحدي NASA Space Apps 2026. منصة ويب تفاعلية لمقارنة مواقع الهبوط في القطب الجنوبي للقمر عبر تقييم التضاريس والإضاءة الشمسية وظهور الأرض باستخدام بيانات NASA/JPL Horizons الحية وبيانات تضاريس NASA/LRO/LOLA وصور سطح القمر.",
    },
    image: projectSynexis.url,
    imageAlt: {
      en: "SYNEXIS lunar landing site navigator website",
      ar: "موقع SYNEXIS لمقارنة مواقع الهبوط على القمر",
    },
    tags: {
      en: ["NASA / JPL", "LRO / LOLA", "Web platform"],
      ar: ["NASA / JPL", "LRO / LOLA", "منصة ويب"],
    },
    href: "https://www.synexiss.site/",
    action: { en: "Visit SYNEXIS website", ar: "زيارة موقع SYNEXIS" },
  },
  {
    id: "isef-social",
    category: "research",
    label: { en: "ISEF 2024–2025", ar: "ISEF 2024–2025" },
    title: {
      en: "Social Media & Its Impact on Adolescents",
      ar: "وسائل التواصل الاجتماعي وتأثيرها على المراهقين",
    },
    description: {
      en: "Behavioral and social scientific research presented at the ISEF Preliminary Exhibition. It explored how social media use affects adolescents’ behavior, focus, and well-being through structured scientific methodology.",
      ar: "بحث علمي اجتماعي وسلوكي قُدّم في المعرض التمهيدي لمسابقة ISEF، تناول تحليل أنماط استخدام وسائل التواصل وتأثيرها على سلوك وتركيز وصحة المراهقين وفق منهجية بحثية منضبطة.",
    },
    image: null,
    imageAlt: { en: "", ar: "" },
    tags: { en: ["Behavioral science", "Scientific writing"], ar: ["علوم سلوكية", "كتابة علمية"] },
    href: null,
    action: null,
  },
  {
    id: "isef-stealth",
    category: "research",
    label: { en: "ISEF 2025–2026", ar: "ISEF 2025–2026" },
    title: {
      en: "Stealth Engineering & Research Project",
      ar: "مشروع بحثي هندسي قيد التطوير",
    },
    description: {
      en: "Second-year scientific research project entered into the ISEF Preliminary Exhibition. Technical specifications and implementation details remain confidential while the prototype is being developed to protect intellectual property.",
      ar: "مشروع البحث العلمي للسنة الثانية والمشارك في المعرض التمهيدي لمسابقة ISEF. التفاصيل التقنية محفوظة حالياً لحين اكتمال التنفيذ وحماية الملكية الفكرية.",
    },
    image: null,
    imageAlt: { en: "", ar: "" },
    tags: { en: ["IP protected", "In progress"], ar: ["ملكية فكرية محمية", "قيد التنفيذ"] },
    href: null,
    action: null,
  },
  {
    id: "zaker",
    category: "github",
    label: { en: "GitHub · JavaScript", ar: "GitHub · JavaScript" },
    title: { en: "ZAKER", ar: "ذاكر · ZAKER" },
    description: {
      en: "Menoufia Engineering Academic Workspace — a collaborative platform for course groups, weekly summaries, and student Q&A.",
      ar: "منصة ذاكر الأكاديمية لهندسة المنوفية — مساحة تعاونية لمجموعات المواد والملخصات الأسبوعية وأسئلة الطلاب.",
    },
    image: projectZaker.url,
    imageAlt: { en: "ZAKER academic workspace preview", ar: "معاينة منصة ذاكر الأكاديمية" },
    tags: { en: ["JavaScript", "Public repo"], ar: ["JavaScript", "مستودع عام"] },
    href: "https://github.com/AhmedEl-Monayer/ZAKER",
    action: { en: "View on GitHub", ar: "عرض على GitHub" },
  },
  {
    id: "mufek",
    category: "github",
    label: { en: "GitHub · JavaScript", ar: "GitHub · JavaScript" },
    title: { en: "MUFEK", ar: "MUFEK" },
    description: {
      en: "Full-stack Menoufia Engineering academic platform with courses, real-time chat, assignments, and role-based access.",
      ar: "منصة أكاديمية متكاملة لهندسة المنوفية، تضم المواد الدراسية والمحادثات الفورية والتكليفات والصلاحيات.",
    },
    image: projectMufek.url,
    imageAlt: { en: "MUFEK academic platform preview", ar: "معاينة منصة MUFEK الأكاديمية" },
    tags: { en: ["JavaScript", "Public repo"], ar: ["JavaScript", "مستودع عام"] },
    href: "https://github.com/AhmedEl-Monayer/MUFEK",
    action: { en: "View on GitHub", ar: "عرض على GitHub" },
  },
  {
    id: "pendulum",
    category: "github",
    label: { en: "GitHub · HTML", ar: "GitHub · HTML" },
    title: { en: "Simple Pendulum", ar: "Simple-Pendulum" },
    description: {
      en: "A small physics and simulation project exploring the motion of a simple pendulum.",
      ar: "مشروع بسيط لمحاكاة فيزيائية يستكشف حركة البندول البسيط.",
    },
    image: projectPendulum.url,
    imageAlt: { en: "Simple Pendulum simulation preview", ar: "معاينة محاكاة البندول البسيط" },
    tags: { en: ["HTML", "Physics simulation"], ar: ["HTML", "محاكاة فيزيائية"] },
    href: "https://github.com/AhmedEl-Monayer/Simple-Pendulum",
    action: { en: "View on GitHub", ar: "عرض على GitHub" },
  },
  {
    id: "math",
    category: "github",
    label: { en: "GitHub · HTML", ar: "GitHub · HTML" },
    title: { en: "Math Practice", ar: "Math · مسائل رياضية" },
    description: {
      en: "A public web project for mathematics practice and problem solving.",
      ar: "مشروع ويب عام للتدريب على الرياضيات وحل المسائل.",
    },
    image: projectMath.url,
    imageAlt: { en: "Math practice project preview", ar: "معاينة مشروع التدريب على الرياضيات" },
    tags: { en: ["HTML", "Public repo"], ar: ["HTML", "مستودع عام"] },
    href: "https://github.com/AhmedEl-Monayer/math",
    action: { en: "View on GitHub", ar: "عرض على GitHub" },
  },
];

export const portfolioCertificates: PortfolioCertificate[] = [
  {
    id: "nasa-ind",
    category: "nasa",
    image: certificateNasaIndividual.url,
    title: {
      en: "NASA Space Apps 2026 — Galactic Problem Solver",
      ar: "شهادة NASA Space Apps 2026 (فردية)",
    },
    issuer: {
      en: "NASA Space Apps Challenge · Nov 14–15, 2026",
      ar: "تحدي ناسا لتطبيقات الفضاء · 14–15 نوفمبر 2026",
    },
  },
  {
    id: "nasa-team",
    category: "nasa",
    image: certificateNasaTeam.url,
    title: {
      en: "NASA Space Apps 2026 — Team SYNEXIS",
      ar: "شهادة NASA Space Apps 2026 — فريق SYNEXIS",
    },
    issuer: {
      en: "NASA Space Apps Challenge · Team Recognition",
      ar: "تحدي ناسا لتطبيقات الفضاء · تكريم الفريق",
    },
  },
  {
    id: "nasa-boot",
    category: "nasa",
    image: certificateNasaBootcamp.url,
    title: {
      en: "NASA Space Apps Pre-Hackathon Bootcamp",
      ar: "معسكر ما قبل الهاكاثون — ناسا شبين الكوم 2026",
    },
    issuer: { en: "NASA Space Apps Shebeen El-Kom · 2026", ar: "ناسا سبيس أبس شبين الكوم · 2026" },
  },
  {
    id: "cisco",
    category: "cyber",
    image: certificateCisco.url,
    title: { en: "Cyber Threat Management", ar: "إدارة التهديدات السيبرانية (Cisco)" },
    issuer: {
      en: "Cisco Networking Academy · Jan 09, 2026",
      ar: "أكاديمية سيسكو للشبكات · 9 يناير 2026",
    },
  },
  {
    id: "isef-26",
    category: "isef",
    image: certificateIsef2026.url,
    title: {
      en: "ISEF Preliminary Exhibition (2025/2026)",
      ar: "المعرض التمهيدي لمسابقة ISEF 2025/2026",
    },
    issuer: {
      en: "Technology Development Center · Shibin El-Kom",
      ar: "مركز التطوير التكنولوجي · شبين الكوم",
    },
  },
  {
    id: "isef-25",
    category: "isef",
    image: certificateIsef2025.url,
    title: {
      en: "ISEF Preliminary Exhibition (2024–2025)",
      ar: "المعرض التمهيدي لمسابقة ISEF 2024–2025",
    },
    issuer: {
      en: "Technology Development Center · Shibin El-Kom",
      ar: "مركز التطوير التكنولوجي · شبين الكوم",
    },
  },
  {
    id: "ambassador",
    category: "leadership",
    image: certificateAmbassador.url,
    title: {
      en: "Ambassador & Technical Trainer Appreciation",
      ar: "شهادة شكر وتقدير — سفير ومدرب تقني",
    },
    issuer: {
      en: "Exploratory Center for Science and Technology",
      ar: "المركز الاستكشافي للعلوم والتكنولوجيا",
    },
  },
];

export const portfolioHighlights = [
  { image: projectSynexis.url, title: { en: "SYNEXIS lunar mission", ar: "مهمة SYNEXIS القمرية" } },
  {
    image: certificateNasaTeam.url,
    title: { en: "NASA Space Apps recognition", ar: "تكريم NASA Space Apps" },
  },
  { image: projectZaker.url, title: { en: "ZAKER student workspace", ar: "منصة ذاكر الطلابية" } },
  { image: projectPendulum.url, title: { en: "Engineering simulation", ar: "محاكاة هندسية" } },
];

export const projectFilters: Array<ProjectCategory | "all"> = [
  "all",
  "space",
  "research",
  "github",
];
export const certificateFilters: Array<CertificateCategory | "all"> = [
  "all",
  "nasa",
  "cyber",
  "isef",
  "leadership",
];
