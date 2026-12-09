export interface SoftwareProject {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  isPrimary?: boolean;
  description: string;
  problemStatement: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  previewType: "pust-bus" | "kichukini" | "mamauthen";
  architectureHighlights: {
    label: string;
    detail: string;
  }[];
}

export interface OngoingResearch {
  id: string;
  title: string;
  status: "Ongoing Research";
  domain: string;
  summary: string;
  technologies: string[];
  linkLabel: string;
  linkUrl: string;
}

export interface CourseworkRepo {
  name: string;
  language: string;
  focus: string;
  url: string;
}

export const softwareProjects: SoftwareProject[] = [
  {
    id: "pust-bus-tracker",
    title: "PUST Bus Tracker",
    tagline: "Real-Time University Transit & Community GPS Platform",
    badge: "Primary Project",
    isPrimary: true,
    description:
      "Full-stack campus bus tracking and route management platform for PUST with live GPS broadcasting, institutional OTP verification, and admin fleet controls.",
    problemStatement:
      "Replaced scattered informal updates with a unified real-time map and schedule system for PUST students.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "Socket.IO",
      "Leaflet",
      "OpenStreetMap",
      "Turf.js",
      "JWT",
      "Nodemailer",
    ],
    features: [
      "@pust.ac.bd email OTP verification",
      "Live GPS sharing via Socket.IO & Leaflet",
      "Public routes & schedules (/routes)",
      "Contributor points + 50-word route notes",
      "Role-protected Admin Panel (/admin)",
      "Route, active bus & schedule CRUD",
    ],
    githubUrl: "https://github.com/mahim-15/bustrackPUST",
    secondaryRepoUrl: "https://github.com/mahim-15/bustrack-pust-backend",
    secondaryRepoLabel: "Backend Repo",
    previewType: "pust-bus",
    architectureHighlights: [
      {
        label: "Live Map",
        detail: "Socket.IO streams GPS coordinates onto Leaflet/OpenStreetMap layers with Turf.js.",
      },
      {
        label: "OTP Auth",
        detail: "Nodemailer SMTP verifies @pust.ac.bd student emails before issuing JWT sessions.",
      },
      {
        label: "Admin & DB",
        detail: "MySQL relational schema manages routes, buses, schedules, points & comments.",
      },
    ],
  },
  {
    id: "kichukini",
    title: "Kichukini — E-commerce App",
    tagline: "Cross-Platform Flutter Commerce with Firebase & Maps",
    badge: "Mobile App",
    description:
      "Flutter e-commerce mobile application combining Firebase Authentication and Cloud Firestore with product browsing, cart persistence, order tracking, and location services.",
    problemStatement:
      "Synchronizes authentication, remote catalog items, persistent cart state, and delivery location context cleanly on mobile.",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase Auth",
      "Cloud Firestore",
      "Firebase Storage",
      "FakeStoreAPI",
      "SharedPreferences",
      "Geolocator",
      "Google Maps",
    ],
    features: [
      "Tabbed Firebase login & registration",
      "Product catalog & detail screens",
      "Persistent shopping cart state",
      "Order management & history",
      "Cloud Firestore & Storage sync",
      "Geolocator & Google Maps integration",
    ],
    githubUrl: "https://github.com/mahim-15/kichukinii",
    previewType: "kichukini",
    architectureHighlights: [
      {
        label: "Auth & Cloud",
        detail: "Firebase Auth tabs + Cloud Firestore + FCM messaging & Storage.",
      },
      {
        label: "Commerce",
        detail: "Structured Product, Category, CartItem & OrderManager Dart models.",
      },
      {
        label: "Location",
        detail: "Geolocator + google_maps_flutter for device location & map views.",
      },
    ],
  },
  {
    id: "mamauthen",
    title: "MamaUthen — Bus Ticket Booking",
    tagline: "ASP.NET Core Web API + React Reservation Platform",
    badge: "Full-Stack Web",
    description:
      "Bus ticket booking web application built with a layered C# ASP.NET Core Web API, SQL Server persistence, JWT authentication, and a React client.",
    problemStatement:
      "Delivers consistent trip/booking persistence behind stateless JWT-authenticated REST endpoints.",
    technologies: [
      "ASP.NET Core",
      "C#",
      "React",
      "SQL Server",
      "JWT Auth",
      "EF Migrations",
    ],
    features: [
      "RESTful Controllers & Services layer",
      "JWT authentication & role guards",
      "SQL Server schema & EF migrations",
      "React client trip booking interface",
    ],
    githubUrl: "https://github.com/mahim-15/SoftwareProject-3.1",
    secondaryRepoUrl: "https://github.com/mahim-15/mamaUthen",
    secondaryRepoLabel: "Client Repo",
    previewType: "mamauthen",
    architectureHighlights: [
      {
        label: "Web API",
        detail: "ASP.NET Core Controllers, Services, Models & EF Core Migrations.",
      },
      {
        label: "Auth & Data",
        detail: "Stateless JWT tokens backed by SQL Server relational tables.",
      },
    ],
  },
];

export const ongoingResearch: OngoingResearch[] = [
  {
    id: "privacy-aware-gait-id",
    title: "Privacy-Aware Gait Recognition & Human Identification",
    status: "Ongoing Research",
    domain: "Biometrics · Privacy-Preserving AI",
    summary:
      "Extending aerial silhouette and skeletal-pose representations toward human identification without storing raw facial appearances.",
    technologies: ["Python", "PyTorch", "Computer Vision", "Gait Representations"],
    linkLabel: "ResearchGate Profile",
    linkUrl: "https://www.researchgate.net/profile/Md-Mahim-4",
  },
];

export const courseworkRepos: CourseworkRepo[] = [
  {
    name: "Ai_assistant",
    language: "Python",
    focus: "Assistant command & client scripting modules",
    url: "https://github.com/mahim-15/Ai_assistant",
  },
  {
    name: "Algorithm & DSA",
    language: "C++",
    focus: "Competitive programming & core algorithm implementations",
    url: "https://github.com/mahim-15/Algorithm",
  },
  {
    name: "Compiler-Design3.1",
    language: "Python",
    focus: "Lexical analysis & parsing implementations",
    url: "https://github.com/mahim-15/Compiler-Design3.1",
  },
  {
    name: "Operating-System3.2",
    language: "C",
    focus: "Process scheduling & OS lab simulations",
    url: "https://github.com/mahim-15/Operating-System3.2",
  },
  {
    name: "Data-Communication-3.1",
    language: "Python",
    focus: "Signal encoding & data communication labs",
    url: "https://github.com/mahim-15/Data-Communication-3.1",
  },
  {
    name: "Numerical-Analysis3.1",
    language: "C++",
    focus: "Root-finding, interpolation & numerical methods",
    url: "https://github.com/mahim-15/Numerical-Analysis3.1",
  },
];
