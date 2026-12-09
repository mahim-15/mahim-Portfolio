export type ProficiencyLevel = "Core" | "Working" | "Research" | "Familiar";

export interface SkillItem {
  name: string;
  level: ProficiencyLevel;
  evidence: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    summary: "Problem solving, systems coursework, full-stack, and mobile development.",
    skills: [
      { name: "C++", level: "Core", evidence: "548+ Codeforces problems, DSA & Algorithms, IUPC" },
      { name: "C", level: "Core", evidence: "Strong procedural foundations, OS labs & pointers" },
      { name: "Python", level: "Core", evidence: "Deep learning gait research, Compiler Design, AI Assistant" },
      { name: "JavaScript", level: "Core", evidence: "PUST Bus Tracker React frontend & Express backend" },
      { name: "Dart", level: "Working", evidence: "Kichukini Flutter e-commerce mobile app" },
      { name: "Java", level: "Working", evidence: "Object-oriented programming, Design Patterns & JAVA repo" },
      { name: "SQL", level: "Working", evidence: "MySQL schemas in PUST Bus Tracker & DBMS" },
      { name: "C#", level: "Familiar", evidence: "ASP.NET Core Web API project" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    summary: "Responsive web interfaces, real-time map dashboards, and component architecture.",
    skills: [
      { name: "React", level: "Core", evidence: "PUST Bus Tracker (React 19) & MamaUthen" },
      { name: "Tailwind CSS", level: "Working", evidence: "Utility-first UI styling in web applications" },
      { name: "HTML & CSS", level: "Core", evidence: "Semantic markup and responsive layouts" },
      { name: "Next.js", level: "Familiar", evidence: "App Router & TypeScript portfolio architecture" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    summary: "RESTful services, real-time WebSocket telemetry, and authentication.",
    skills: [
      { name: "Node.js", level: "Core", evidence: "PUST Bus Tracker server runtime" },
      { name: "Express.js", level: "Core", evidence: "REST endpoints, JWT auth, OTP email verification" },
      { name: "REST APIs", level: "Core", evidence: "Multi-role API design & FakeStoreAPI integration" },
      { name: "Socket.IO", level: "Working", evidence: "Real-time bus GPS location broadcasting" },
      { name: "ASP.NET Core", level: "Familiar", evidence: "MamaUthen Web API with JWT auth" },
    ],
  },
  {
    id: "database",
    title: "Databases & Mobile",
    summary: "Relational data modeling, cloud NoSQL, and cross-platform mobile apps.",
    skills: [
      { name: "MySQL", level: "Working", evidence: "Users, buses, routes, schedules & contributions" },
      { name: "Firebase & Firestore", level: "Working", evidence: "Auth, Firestore, Storage & FCM in Kichukini" },
      { name: "Flutter", level: "Working", evidence: "Cross-platform mobile UI, Geolocator & Google Maps" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    summary: "Computer vision pipelines and supervised modeling for academic research.",
    skills: [
      { name: "Deep Learning", level: "Research", evidence: "2 IEEE PECCII 2026 papers (EfficientNet-B0)" },
      { name: "Computer Vision", level: "Research", evidence: "Silhouette & MediaPipe Pose aerial gait analysis" },
      { name: "Supervised ML", level: "Working", evidence: "DeepLearning.AI certified regression & classification" },
      { name: "PyTorch / TensorFlow", level: "Research", evidence: "Model training & fine-tuning workflows" },
      { name: "Scikit-learn / NumPy / Pandas", level: "Research", evidence: "Data preprocessing & evaluation metrics" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Environment",
    summary: "Version control, spatial tooling, and development workflows.",
    skills: [
      { name: "Git & GitHub", level: "Core", evidence: "23 public repositories & collaborative workflows" },
      { name: "Design Patterns", level: "Working", evidence: "Object-oriented software design patterns & Java" },
      { name: "VS Code", level: "Core", evidence: "Primary IDE across C++, Python, JS & Dart" },
      { name: "Leaflet / OpenStreetMap", level: "Working", evidence: "Interactive campus transit map & Turf.js" },
      { name: "Linux & Docker", level: "Familiar", evidence: "Command-line workflow & OS fundamentals" },
    ],
  },
];
