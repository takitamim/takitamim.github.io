// Content maintained from the supplied résumé, manuscripts and linked publication records.
window.PORTFOLIO_PROJECTS = [
  {
    "id": "compression",
    "title": "Teaching video to take up less space.",
    "name": "Neural Video Compression",
    "category": "ai",
    "label": "DEEP LEARNING / UNDERGRADUATE THESIS",
    "year": "2025–2026",
    "visual": "compression",
    "stack": [
      "PyTorch",
      "U-Net + ConvLSTM",
      "VVC / H.266"
    ],
    "summary": "Learning-based frame prediction that explores a more efficient future for video compression.",
    "problem": "Video consumes significant bandwidth. My undergraduate thesis explores whether learned frame prediction can reduce the bitrate and encoding cost of VVC/H.266.",
    "approach": [
      "Designed a hybrid U-Net–ConvLSTM frame-prediction network with 3.4 million parameters.",
      "Built a 20,000-sample dataset from Inter4K and evaluated 13 JVET benchmark sequences using the VTM reference encoder.",
      "The public code includes GOP-4 and GOP-8 prediction-time measurement, checkpoint loading and encoding-time comparison scripts."
    ],
    "metrics": [
      [
        "6–7%",
        "Bitrate reduction"
      ],
      [
        "−5.36%",
        "BD-BR"
      ],
      [
        "8.51%",
        "Encoding-time savings"
      ]
    ],
    "evidence": "Results are reported in my résumé and have not been independently reproduced here. The repository contains evaluation scripts and checkpoints; it is not a complete one-command training pipeline.",
    "repo": "Thesis-On-Video-Compression-using-GenAI",
    "contribution": "Designed the U-Net–ConvLSTM predictor, built the 20,000-sample Inter4K dataset and evaluated 13 JVET sequences with the VTM reference encoder for my undergraduate thesis.",
    "sources": [
      {
        "label": "GOP-8 evaluation code",
        "url": "https://github.com/takitamim/Thesis-On-Video-Compression-using-GenAI/blob/main/calculate_prediction_time.py"
      },
      {
        "label": "Encoding-time comparison",
        "url": "https://github.com/takitamim/Thesis-On-Video-Compression-using-GenAI/blob/main/delta_t_calculate.py"
      }
    ]
  },
  {
    "id": "census",
    "title": "A clearer picture of a population.",
    "name": "Census Automation System",
    "category": "software",
    "label": "FULL-STACK / DATA WORKFLOWS",
    "year": "2024",
    "visual": "census",
    "stack": [
      "Django",
      "PostgreSQL",
      "Bootstrap"
    ],
    "summary": "A demographic data platform with structured collection, validation and an administrative dashboard.",
    "problem": "Census workflows involve a wide range of personal, household, educational and employment data. I built a structured platform to make collection and administration more manageable.",
    "approach": [
      "Led full-stack development of demographic collection forms, input validation and record-update workflows.",
      "Implemented Django models for household, employment, education and housing information, tied to user accounts.",
      "Built dashboard and real-time data endpoints; deployed with Gunicorn and PostgreSQL on Render, as documented in my résumé."
    ],
    "evidence": "Implementation reviewed in the repository’s master branch. Source includes models, forms, views, migrations and tests. Deployment is a historical résumé claim; a current live service is not linked.",
    "repo": "Census_Automation_System",
    "branch": "master"
  },
  {
    "id": "eve",
    "title": "Looking beyond the image.",
    "name": "EVE-RAG · Multimodal Verification",
    "category": "ai",
    "label": "MULTIMODAL AI / EVIDENCE RETRIEVAL",
    "year": "RESEARCH",
    "visual": "eve",
    "stack": [
      "PyTorch",
      "CLIP + LoRA",
      "Evidence RAG"
    ],
    "summary": "Combining entities, visual-textual similarity and retrieved evidence to detect out-of-context images.",
    "problem": "A real photograph can become misleading when paired with the wrong caption. This project investigates image-caption context through multiple complementary evidence streams.",
    "approach": [
      "Organized experiments around entity verification, LoRA-CLIP representation learning and evidence retrieval with stance scoring.",
      "Implemented a gated stream-attention fusion module with stream-level ablations and a classifier head.",
      "Included evaluation notebooks and research figures for NewsCLIPpings, VERITE and MMFakeBench."
    ],
    "evidence": "Reviewed the fusion implementation, configurations, dataset helpers and notebook structure. The accepted MAGE-SBF manuscript explicitly describes EVE-RAG as its earlier prototype. This repository presents that evidence-retrieval and fusion research; MAGE-SBF’s final retrieval-free method is described separately.",
    "repo": "eve-rag"
  },
  {
    "id": "aero",
    "title": "Intelligence, ready for takeoff.",
    "name": "Aero-Venom · Aerial Robotics",
    "category": "robotics",
    "label": "COMPUTER VISION / TEAM LEADERSHIP",
    "year": "2024–PRESENT",
    "visual": "aero",
    "stack": [
      "YOLOv8",
      "OpenCV",
      "Raspberry Pi 5"
    ],
    "summary": "Co-founding a university aerial robotics team and developing perception for autonomous UAVs.",
    "problem": "Autonomous aircraft bring together perception, navigation, hardware constraints and close collaboration. At Aero-Venom, my work connects computer vision with team operations.",
    "approach": [
      "Co-founded the team and led operational administration, corporate pitch presentations and grant-acquisition activities.",
      "Developed hybrid YOLOv8 + KCF target tracking with PID-based visual servoing on Raspberry Pi 5 + Hailo-8L.",
      "Implemented no-fly-zone avoidance with Artificial Potential Fields, path planning and QR-code perception.",
      "Secured 2nd place in the fixed-wing category at NAGC 2026, hosted by Aviation and Aerospace University, Bangladesh.",
      "Passed the TEKNOFEST Fighter UAV Competition TQF and CDR stages in 2026, as reported in my résumé."
    ],
    "evidence": "The Aero-Venom team page identifies me as Team Manager and Computer Vision Engineer. The NAGC 2026 runner-up result is documented by the award presentation photograph, Aero-Venom’s team announcements and The Financial Post. Technical contributions and TEKNOFEST qualification milestones come from my résumé. Images are from the team website.",
    "url": "https://aero-venom.vercel.app/",
    "linkLabel": "Visit Aero-Venom",
    "sources": [
      {
        "label": "Award photograph",
        "url": "assets/nagc-2026-runner-up.jpeg"
      },
      {
        "label": "LinkedIn team announcement",
        "url": "https://www.linkedin.com/posts/aero-venom_were-proud-to-announce-that-team-aero-venom-activity-7529798509034803200-OIkf"
      },
      {
        "label": "Facebook team post",
        "url": "https://www.facebook.com/share/p/1LGEThQt41/"
      }
    ]
  },
  {
    "id": "patunet",
    "title": "Sharper boundaries. Better understanding.",
    "name": "PATU-Net · Skin Lesion Segmentation",
    "category": "ai",
    "label": "PUBLISHED PAPER / FIRST AUTHOR",
    "year": "2025",
    "visual": "patunet",
    "stack": [
      "PyTorch",
      "ResNet50",
      "OpenCV"
    ],
    "summary": "Polar-coordinate mapping and a hybrid segmentation network for skin-lesion imagery.",
    "problem": "Precise lesion boundaries are important for medical-image analysis. This research explores how representation changes and an ensemble can improve segmentation.",
    "approach": [
      "Developed PATUNet using a pretrained ResNet50 backbone and a polar-coordinate mapping pipeline.",
      "Used a four-model deep learning ensemble with test-time augmentation.",
      "First author of “A Novel Approach of Skin Lesions Segmentation Using Hybrid Polar-Attention Transformer U-Net (PATU-Net) from Dermoscopic Images,” published in the proceedings of ICCIT 2025 with Md. Sozib Hossain."
    ],
    "metrics": [
      [
        "93.51%",
        "ISIC-2018 Dice"
      ],
      [
        "4",
        "Models in ensemble"
      ],
      [
        "TTA",
        "Test-time augmentation"
      ]
    ],
    "evidence": "Title, author order and DOI verified against Crossref. The supplied final paper reports ISIC-2018 validation Dice 0.9496 and test Dice 0.9351 using four models, test-time augmentation and MC Dropout. Contributions were confirmed by me. No public source-code release is linked.",
    "emailSubject": "PATU-Net research enquiry",
    "sources": [
      {
        "label": "Publication DOI",
        "url": "https://doi.org/10.1109/ICCIT68739.2025.11491071"
      },
      {
        "label": "IEEE Xplore",
        "url": "https://ieeexplore.ieee.org/document/11491071"
      },
      {
        "label": "Indexed abstract and results",
        "url": "https://portal.eurekamag.com/research/107/727/107727797.php"
      },
      {
        "label": "Paper architecture diagram",
        "url": "assets/research/patunet-architecture.pdf"
      }
    ],
    "url": "https://doi.org/10.1109/ICCIT68739.2025.11491071",
    "linkLabel": "Read publication",
    "contribution": "First author. I completed the technical implementation, experiments and paper writing, including the model, polar-coordinate pipeline, combined loss, and ensemble evaluation."
  },
  {
    "id": "speech",
    "title": "Less noise. More of what matters.",
    "name": "Deep Learning Speech Enhancement",
    "category": "ai",
    "label": "AUDIO AI / EDGE INFERENCE",
    "year": "2025–2026",
    "visual": "audio",
    "stack": [
      "PyTorch",
      "Torchaudio",
      "CRN"
    ],
    "summary": "A lightweight convolutional recurrent network designed for low-latency speech enhancement.",
    "problem": "Speech enhancement on edge devices needs to balance signal quality and inference cost. I explored a compact convolutional recurrent architecture for that setting.",
    "approach": [
      "Designed a lightweight Convolutional Recurrent Network for low-latency edge-device deployment.",
      "Synthesized an adaptive training dataset of more than 50 hours from LibriSpeech and MUSAN.",
      "Used PyTorch, Torchaudio, FFMPEG and CUDA for the development workflow."
    ],
    "metrics": [
      [
        "25%",
        "Inference-time reduction"
      ],
      [
        "50+ h",
        "Training audio"
      ],
      [
        "CRN",
        "Model architecture"
      ]
    ],
    "evidence": "Project description and metrics come from my résumé. No standalone CRN repository was identified; the separate av-zoom repository contains MATLAB beamforming work and is presented separately.",
    "emailSubject": "Speech enhancement project enquiry"
  },
  {
    "id": "mango",
    "title": "Better records. Healthier orchards.",
    "name": "Mango Pest & Disease Surveillance",
    "category": "software",
    "label": "DJANGO / AGRICULTURAL DATA",
    "year": "SOFTWARE",
    "visual": "mango",
    "stack": [
      "Django",
      "SQLite",
      "CRUD workflows"
    ],
    "summary": "Managing growers, plants and pest observations in a connected surveillance application.",
    "problem": "Agricultural observations are more useful when connected to a plant, a grower and a location. This application organizes that relationship in a practical data-entry workflow.",
    "approach": [
      "Modeled growers, plants and surveillance records with Django relationships.",
      "Built create, read, update and delete views, with forms and templates for each resource.",
      "Added pest-name filtering and a severity breakdown on the home dashboard."
    ],
    "evidence": "Reviewed Django models, class-based views, forms and templates. This is a data-management application; it does not claim automated disease recognition.",
    "repo": "mango-surveillance"
  },
  {
    "id": "beamforming",
    "title": "Listening in the right direction.",
    "name": "Audio-Visual Zooming · Beamforming",
    "category": "ai",
    "label": "SIGNAL PROCESSING / COLLABORATIVE RESEARCH",
    "year": "TEAM PROJECT",
    "visual": "beamforming",
    "stack": [
      "MATLAB",
      "MVDR",
      "Signal processing"
    ],
    "summary": "Multichannel audio simulation, beamforming experiments and signal-quality evaluation.",
    "problem": "Capturing a desired sound in the presence of interference calls for spatial audio processing. This collaborative repository explores microphone-array simulation and beamforming.",
    "approach": [
      "Contains MVDR beamforming implementations, STFT/ISTFT helpers and steering-vector calculations.",
      "Includes a Taki workspace for multichannel simulation, mixture generation and beamforming development.",
      "Provides comparison scripts, listening tests and SI-SDR / output-SINR evaluation helpers."
    ],
    "evidence": "This repository is a fork of Hasibujjaman/av-zoom. It is credited as collaborative work, with the original provenance retained. The separate IEEE Signal Processing Cup participation is documented in the résumé.",
    "repo": "av-zoom"
  },
  {
    "id": "mage",
    "title": "Context matters. Evidence should hold up.",
    "name": "MAGE-SBF · Image-Caption Detection",
    "category": "ai",
    "label": "ACCEPTED PAPER / SECOND AUTHOR",
    "year": "ICCIT 2026",
    "visual": "mage",
    "stack": [
      "CLIP ViT-B/32",
      "Tabular ensembles",
      "Leakage auditing"
    ],
    "summary": "A retrieval-free system that detects image-caption mismatches from embedding geometry, with explicit checks against data leakage.",
    "problem": "Real images and real captions can become misleading when paired out of context. We investigated how much of that mismatch can be detected from the pair itself, without web retrieval or language-model calls at inference.",
    "approach": [
      "Second author alongside Khandoker Sefayet Alam and Barshon Sen. Accepted at the 29th ICCIT, scheduled for 18–20 December 2026 in Cox’s Bazar, Bangladesh.",
      "The system uses 110 approved inputs: 88 CLIP pair-geometry features, 16 EVE-RAG fusion features and six prior probability scores. Five tabular classifiers feed validation-selected averaging or logistic-regression stacking.",
      "Audited and excluded label fields, forgery-category metadata, file paths and source identifiers before training.",
      "Evaluated NewsCLIPpings OOC detection separately from the full original-versus-distorted MMFakeBench task; the latter uses 500 validation pairs for adaptation."
    ],
    "metrics": [
      [
        "87.43%",
        "NewsCLIPpings AUROC"
      ],
      [
        "84.21%",
        "MMFakeBench AUROC"
      ],
      [
        "88",
        "Pair-geometry features"
      ]
    ],
    "evidence": "Results and author order are taken from camera-ready paper 2224. Acceptance was confirmed by me; camera-ready submission is complete. The two benchmark scores describe different tasks and protocols. The manuscript describes EVE-RAG as the earlier prototype that informed MAGE-SBF.",
    "emailSubject": "MAGE-SBF ICCIT 2026 paper enquiry",
    "contribution": "Second author. My main contribution was paper writing; the technical investigation was carried out by first author Khandoker Sefayet Alam.",
    "sources": [
      {
        "label": "Earlier EVE-RAG prototype code (not the final MAGE-SBF implementation)",
        "url": "https://github.com/takitamim/eve-rag"
      },
      {
        "label": "Manuscript architecture diagram",
        "url": "assets/research/mage-architecture.png"
      },
      {
        "label": "MMFakeBench ROC curves",
        "url": "assets/research/mage-roc.png"
      }
    ]
  }
];
window.PORTFOLIO_ARCHIVE = [
  {
    "name": "CSE 3107 · Computer Architecture Hub",
    "description": "A Django course-materials website with lecture topics, resources and handouts.",
    "repo": "CSE-3107-Website"
  },
  {
    "name": "Blood Point · Android Coursework",
    "description": "Blood-donor search and Firebase authentication. Adapted coursework with original GPL-3.0 attribution retained.",
    "repo": "BloodBank_CSE2100",
    "branch": "master"
  },
  {
    "name": "iCoder · Bootstrap Exploration",
    "description": "An early responsive, multi-page website built with Bootstrap 5.",
    "repo": "iCoder_Bootstrap",
    "url": "https://takitamim.github.io/iCoder_Bootstrap/"
  },
  {
    "name": "Laravel · EDGE Training",
    "description": "Laravel 11 routing and Blade-view exercises from my PHP training.",
    "repo": "Laravel_Edge_Course"
  }
];
window.PORTFOLIO_JOURNEY = {
  "experience": [
    {
      "date": "MAR 2026 — PRESENT",
      "title": "Junior Software Engineer",
      "org": "Orbeetal",
      "badge": "CURRENT",
      "items": [
        "Architected a RESTful backend and marketplace platform with Django REST Framework.",
        "Integrated payment gateways and real-time push notifications.",
        "Audited Swagger documentation schemas to support front-end API integration."
      ]
    },
    {
      "date": "NOV 2026",
      "title": "NAGC 2026 · Fixed-Wing Runner-Up",
      "org": "Aero-Venom · Aviation and Aerospace University, Bangladesh",
      "badge": "2ND PLACE",
      "items": [
        "Our team secured second place in the Fixed-Wing UAV Challenge at the National Aero-Genius Competition 2026."
      ]
    },
    {
      "date": "NOV 2025 — FEB 2026",
      "title": "IEEE Signal Processing Cup 2026",
      "org": "Team RUET-MSCCP",
      "badge": "TEAM",
      "items": [
        "Passed Phase 1 and submitted the Phase 2 technical research paper on audio-visual systems."
      ]
    },
    {
      "date": "MAR 2025",
      "title": "Industrial Attachment",
      "org": "Brain Station 23",
      "badge": "TRAINING",
      "items": [
        "Collaborated in a cross-functional Agile/Scrum team.",
        "Developed a traffic-sign detection model with 84% reported accuracy and an interactive Streamlit application."
      ]
    },
    {
      "date": "AUG 2024 — FEB 2025",
      "title": "AI Apprentice",
      "org": "Intelsense.ai",
      "badge": "AI / ML",
      "items": [
        "Built OCR pipelines to extract and process structured text from unformatted document images, reducing manual data-entry effort."
      ]
    },
    {
      "date": "2024 — PRESENT",
      "title": "Co-founder, Manager & Computer Vision Engineer",
      "org": "Aero-Venom",
      "badge": "LEADERSHIP",
      "items": [
        "Led team operations, corporate pitches and grant-acquisition activities.",
        "Worked on autonomous vision and navigation for an aerial robotics platform."
      ]
    }
  ],
  "education": [
    {
      "date": "OCT 2026 — PRESENT",
      "title": "M.Sc. in Computer Science & Engineering",
      "org": "Rajshahi University of Engineering & Technology",
      "badge": "ONGOING",
      "items": [
        "Graduate study in Computer Science & Engineering at RUET."
      ]
    },
    {
      "date": "MAR 2022 — AUG 2026",
      "title": "B.Sc. in Computer Science & Engineering",
      "org": "Rajshahi University of Engineering & Technology",
      "badge": "3.74 / 4",
      "items": [
        "Rajshahi, Bangladesh. Undergraduate research in learning-based video compression."
      ]
    },
    {
      "date": "JUN 2018 — JAN 2021",
      "title": "Higher Secondary Certificate",
      "org": "New Govt. Degree College, Rajshahi",
      "badge": "5.00 / 5",
      "items": [
        "Higher secondary education."
      ]
    },
    {
      "date": "JAN 2016 — MAR 2018",
      "title": "Secondary School Certificate",
      "org": "Natore Govt. Boys High School",
      "badge": "5.00 / 5",
      "items": [
        "Secondary education in Natore, Bangladesh."
      ]
    }
  ],
  "learning": [
    {
      "date": "FEB 2025",
      "title": "PHP (Laravel) Training",
      "org": "CSE, RUET · EDGE Project · Bangladesh Computer Council",
      "badge": "80 HOURS",
      "items": [
        "An 80-hour training program under the ICT Division."
      ]
    },
    {
      "date": "DEC 2024",
      "title": "Machine Learning Specialization",
      "org": "DeepLearning.AI & Stanford University · Coursera",
      "badge": "ML",
      "items": [
        "Machine learning specialization listed in my résumé."
      ]
    },
    {
      "date": "SEP — NOV 2023",
      "title": "Data Analytics Coursework",
      "org": "Google · Coursera",
      "badge": "DATA",
      "items": [
        "Four Google course certificates: Foundations; Ask Questions; Prepare Data; and Process Data."
      ]
    },
    {
      "date": "APR 2023",
      "title": "Python Programming Modules",
      "org": "University of Michigan · Coursera",
      "badge": "PYTHON",
      "items": [
        "Python programming coursework."
      ]
    }
  ]
};
