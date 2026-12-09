export interface CompetitiveStats {
  platform: string;
  handle: string;
  profileUrl: string;
  rank: string;
  rating: number;
  maxRating: number;
  ratedContests: number;
  problemsSolved: number;
  organization: string;
}

export interface LeetCodeStats {
  platform: string;
  handle: string;
  profileUrl: string;
  contestRating: number;
  peakRating: number;
  topPercentage: string;
  contestsAttended: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  badgeHighlight: string;
}

export interface AchievementItem {
  id: string;
  date: string;
  title: string;
  category: "Competitive Programming" | "Research" | "Certification";
  organization: string;
  outcome: string;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  status: string;
  period: string;
  location: string;
  grade?: string;
  highlights: string[];
  isCurrent?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
  description: string;
}

export const codeforcesStats: CompetitiveStats = {
  platform: "Codeforces",
  handle: "not_MAHIM",
  profileUrl: "https://codeforces.com/profile/not_MAHIM",
  rank: "Pupil",
  rating: 1299,
  maxRating: 1299,
  ratedContests: 54,
  problemsSolved: 548,
  organization: "Pabna University of Science and Technology",
};

export const leetcodeStats: LeetCodeStats = {
  platform: "LeetCode",
  handle: "Mahim_15",
  profileUrl: "https://leetcode.com/u/Mahim_15/",
  contestRating: 1520,
  peakRating: 1534,
  topPercentage: "39.37%",
  contestsAttended: 4,
  totalSolved: 164,
  easySolved: 111,
  mediumSolved: 48,
  hardSolved: 5,
  badgeHighlight: "50 Days Badge 2026",
};

export const achievementTimeline: AchievementItem[] = [
  {
    id: "dl-ai-cert",
    date: "Nov 2026",
    title: "Supervised Machine Learning: Regression and Classification",
    category: "Certification",
    organization: "DeepLearning.AI (Coursera)",
    outcome: "Verified Credential · 0WG9NFYRT6LL",
    description:
      "Completed foundational supervised learning curriculum covering linear/logistic regression, gradient descent, regularization, and classification evaluation.",
  },
  {
    id: "duet-iupc-2026",
    date: "Jun 2026",
    title: "DUET Inter-University Programming Contest (IUPC) 2026",
    category: "Competitive Programming",
    organization: "Dhaka University of Engineering & Technology (DUET CSE Carnival)",
    outcome: "46th Position · Participated",
    description:
      "Competed onsite at DUET CSE Carnival 2026 (26–27 June 2026), representing Pabna University of Science and Technology and placing 46th.",
  },
  {
    id: "peccii-2026",
    date: "Jun 2026",
    title: "1st IEEE PECCII 2026 Conference Publications & Presentation",
    category: "Research",
    organization: "Pabna University of Science and Technology (IEEE Xplore)",
    outcome: "2 Published IEEE Papers · Presentation Certificate",
    description:
      "Presented first-author paper on aerial gait silhouette gender classification and co-authored companion skeleton-based drone gait paper, both published online on IEEE Xplore.",
  },
  {
    id: "codeshian-2026",
    date: "2026",
    title: "CodeShian Welcome Contest 2026",
    category: "Competitive Programming",
    organization: "CodeShian Platform",
    outcome: "2nd Place (First Runner-Up) · Prize Winner",
    description:
      "Secured 2nd place (First Runner-Up) in the inaugural programming contest hosted on the CodeShian competitive programming platform.",
  },
  {
    id: "buet-iupc",
    date: "Inter-University Contest",
    title: "BUET Inter-University Programming Contest (IUPC)",
    category: "Competitive Programming",
    organization: "Bangladesh University of Engineering and Technology (BUET)",
    outcome: "Participated",
    description:
      "Represented PUST in the national inter-university algorithmic programming contest at BUET.",
  },
];

export const educationList: EducationItem[] = [
  {
    id: "pust-bsc",
    institution: "Pabna University of Science and Technology (PUST)",
    degree: "B.Sc. Engineering in Computer Science and Engineering",
    status: "4th-Year Undergraduate Student (In Progress)",
    period: "September 2023 – Present",
    location: "Pabna, Bangladesh",
    grade: "CGPA 3.62 / 4.00 (up to 5th Semester)",
    isCurrent: true,
    highlights: [
      "CGPA 3.62 / 4.00 up to 5th semester",
      "Undergraduate CV & deep learning research (2 IEEE PECCII 2026 papers)",
      "Represented PUST at DUET IUPC 2026 & BUET IUPC",
    ],
  },
  {
    id: "rgcc-hsc",
    institution: "Rajshahi Govt. City College",
    degree: "Higher Secondary Certificate (HSC), Science",
    status: "Completed",
    period: "Completed December 2022",
    location: "Rajshahi, Bangladesh",
    grade: "GPA 5.00 / 5.00",
    highlights: ["Higher Secondary Science track prior to CSE admission at PUST"],
  },
  {
    id: "kirtipur-ssc",
    institution: "Kirtipur High School",
    degree: "Secondary School Certificate (SSC)",
    status: "Completed",
    period: "2014 – 2019",
    location: "Naogaon, Bangladesh",
    grade: "GPA 5.00 / 5.00",
    highlights: ["Secondary education in Naogaon District"],
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "supervised-ml-deeplearning",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI",
    issuedDate: "Nov 2026",
    credentialId: "0WG9NFYRT6LL",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/0WG9NFYRT6LL",
    skills: ["Regression", "Classification", "Machine Learning"],
    description:
      "Verified Coursera/DeepLearning.AI specialization course covering supervised learning algorithms, cost optimization, and generalization.",
  },
  {
    id: "peccii-2026-presentation",
    title: "Certificate of Presentation – PECCII 2026",
    issuer: "Pabna University of Science and Technology",
    issuedDate: "Jun 2026",
    skills: ["Research Skills", "Technical Presentations"],
    description:
      'Presented the research paper "A Deep Learning Approach to Silhouette-Based Gender Classification from Aerial Gait Videos" at PECCII 2026.',
  },
  {
    id: "duet-iupc-2026-cert",
    title: "Participant – Inter University Programming Contest (IUPC), DUET CSE Carnival 2026",
    issuer: "Dhaka University of Engineering & Technology (DUET)",
    issuedDate: "Jun 2026",
    skills: ["C++", "Algorithms", "Competitive Programming"],
    description:
      "Official contest participation certificate from DUET CSE Carnival 2026 held on 26–27 June 2026.",
  },
];
