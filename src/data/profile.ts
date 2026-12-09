export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const profile = {
  fullName: "Md. Abdullah Al Mahim",
  shortName: "Mahim",
  title: "Software Engineer | AI/ML Researcher",
  status:
    "4th-Year Undergraduate Student, Department of Computer Science and Engineering (CSE), Pabna University of Science and Technology (PUST), Bangladesh.",
  shortStatus: "4th-Year CSE Undergraduate · PUST",
  location: "Pabna / Naogaon, Bangladesh",
  email: "mahim.cse0@gmail.com",
  phone: "01306192878",
  phoneHref: "tel:+8801306192878",
  availability: "Open to SWE, AI/ML & Research Collaborations",
  heroHeadline:
    "Building Software. Exploring Intelligence. Solving Real-World Problems.",
  heroIntro:
    "4th-year CSE undergraduate at Pabna University of Science and Technology building full-stack systems, solving algorithmic problems, and researching computer vision & intelligent systems.",
  aboutParagraphs: [
    "4th-year B.Sc. Engineering student in CSE at PUST (Sept 2023–Present), combining full-stack and mobile engineering with empirical computer vision research.",
    "Built real-time campus transit systems (PUST Bus Tracker), Firebase mobile commerce apps (Kichukini), and published two IEEE PECCII 2026 papers on aerial gait analysis.",
  ],
  roles: [
    "4th-Year CSE Undergraduate",
    "Software Engineering Enthusiast",
    "AI/ML Researcher",
    "Competitive Programmer",
    "Independent Project Developer",
  ],
  careerGoals: [
    "Software Engineering opportunities",
    "Full-stack development opportunities",
    "AI/ML engineering opportunities",
    "Research collaboration",
    "Graduate research opportunities",
    "Freelance software development",
  ],
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems (DBMS)",
    "Operating Systems",
    "Compiler Design",
    "Data Communication",
    "System Analysis & Design",
    "Web Engineering",
    "Digital Signal Processing (DSP)",
    "Microprocessor & Assembly Language",
    "Numerical Analysis",
    "Automata Theory & Formal Languages",
  ],
  links: {
    github: {
      label: "GitHub",
      href: "https://github.com/mahim-15",
      handle: "mahim-15",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abdullah-al-mahim-750855196/",
      handle: "abdullah-al-mahim-750855196",
    },
    codeforces: {
      label: "Codeforces",
      href: "https://codeforces.com/profile/not_MAHIM",
      handle: "not_MAHIM",
    },
    leetcode: {
      label: "LeetCode",
      href: "https://leetcode.com/u/Mahim_15/",
      handle: "Mahim_15",
    },
    researchgate: {
      label: "ResearchGate",
      href: "https://www.researchgate.net/profile/Md-Mahim-4",
      handle: "Md-Mahim-4",
    },
  } satisfies Record<string, SocialLink>,
} as const;
