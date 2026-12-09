export interface Publication {
  id: string;
  title: string;
  authors: string[];
  highlightedAuthor: string;
  venue: string;
  shortVenue: string;
  date: string;
  status: "Published · IEEE";
  role: "First Author" | "Co-Author";
  doi: string;
  doiUrl: string;
  ieeeUrl: string;
  abstract: string;
  keyFindings: string[];
  metricBadge: string;
  pipelineSteps: string[];
  bibtex: string;
}

export const researchInterests: string[] = [
  "Computer Vision",
  "Deep Learning",
  "Human Gait Analysis",
  "Privacy-Preserving AI",
  "Machine Learning",
  "Intelligent Systems",
];

export const publications: Publication[] = [
  {
    id: "peccii-2026-silhouette",
    title:
      "A Deep Learning Approach to Silhouette-Based Gender Classification from Aerial Gait Videos",
    authors: [
      "Abdullah Al Mahim",
      "Zareen Tasnim",
      "Mohammad Ali Sakib",
      "Nakib Aman",
      "Shah Alom",
      "Touhid Hossain",
    ],
    highlightedAuthor: "Abdullah Al Mahim",
    venue:
      "2026 International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII)",
    shortVenue: "IEEE PECCII 2026",
    date: "June 2026",
    status: "Published · IEEE",
    role: "First Author",
    doi: "10.1109/PECCII70991.2026.11662069",
    doiUrl: "https://doi.org/10.1109/peccii70991.2026.11662069",
    ieeeUrl: "https://ieeexplore.ieee.org/document/11662069",
    abstract:
      "Gait-based gender classification is a credible soft biometric method as it is non-invasive and privacy-saving in nature. In this paper, a gender framework based on silhouettes is introduced through the use of the EfficientNet-B0 deep learning model, which uses compound scaling to learn discriminative hierarchical features without manually designed descriptors or multi-dimensional classifiers. Experimental evaluation shows a test accuracy of 97.14%, strong precision, recall, F1-score, and near-perfect ROC-AUC on a self-collected aerial gait dataset.",
    keyFindings: [
      "97.14% test accuracy (EfficientNet-B0)",
      "End-to-end aerial silhouette features",
      "High precision, recall, F1 & ROC-AUC",
    ],
    metricBadge: "97.14% Accuracy",
    pipelineSteps: ["Aerial Video", "Gait Silhouettes", "EfficientNet-B0", "Gender Class"],
    bibtex: `@inproceedings{mahim2026silhouette,
  author={Al Mahim, Abdullah and Tasnim, Zareen and Sakib, Mohammad Ali and Aman, Nakib and Alom, Shah and Hossain, Touhid},
  booktitle={2026 International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII)},
  title={A Deep Learning Approach to Silhouette-Based Gender Classification from Aerial Gait Videos},
  year={2026},
  month={jun},
  doi={10.1109/PECCII70991.2026.11662069}
}`,
  },
  {
    id: "peccii-2026-skeleton",
    title:
      "A Deep Learning Framework for Skeleton-Based Gender Recognition from Drone Videos",
    authors: [
      "Mohammad Ali Sakib",
      "Rafiu Mollick",
      "Redwan Hussain",
      "Zillur Rahaman",
      "Abdullah Al Mahim",
      "Nakib Aman",
    ],
    highlightedAuthor: "Abdullah Al Mahim",
    venue:
      "2026 International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII)",
    shortVenue: "IEEE PECCII 2026",
    date: "June 2026",
    status: "Published · IEEE",
    role: "Co-Author",
    doi: "10.1109/PECCII70991.2026.11661974",
    doiUrl: "https://doi.org/10.1109/peccii70991.2026.11661974",
    ieeeUrl: "https://ieeexplore.ieee.org/document/11661974",
    abstract:
      "This study presents a deep learning framework for skeleton-based gender recognition from drone-captured gait videos. A custom dataset of 4,680 skeleton images was constructed by extracting 33 pose landmarks per frame using MediaPipe Pose and converting them into stickman representations. Fine-tuned EfficientNet-B0 with data augmentation, label smoothing, and cosine annealing achieved 92% classification accuracy, outperforming baseline CNN, MobileNetV3, ResNet18, and DenseNet121 models.",
    keyFindings: [
      "4,680 skeleton images (MediaPipe Pose)",
      "92% accuracy (fine-tuned EfficientNet-B0)",
      "Outperformed CNN, MobileNetV3, ResNet18, DenseNet121",
    ],
    metricBadge: "92% Accuracy",
    pipelineSteps: ["Drone Video", "33 Pose Landmarks", "Stickman Dataset", "EfficientNet-B0"],
    bibtex: `@inproceedings{sakib2026skeleton,
  author={Sakib, Mohammad Ali and Mollick, Rafiu and Hussain, Redwan and Rahaman, Zillur and Al Mahim, Abdullah and Aman, Nakib},
  booktitle={2026 International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII)},
  title={A Deep Learning Framework for Skeleton-Based Gender Recognition from Drone Videos},
  year={2026},
  month={jun},
  doi={10.1109/PECCII70991.2026.11661974}
}`,
  },
];
