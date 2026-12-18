/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Experience, Project, ResearchPaper, SkillCategory, AchievementBadge } from './types';

export const PERSONAL_BIO = {
  name: "Rajiv Ratan Pydi",
  role: "Software Engineer · AI & Full-Stack",
  location: "Andhra Pradesh, India",
  tagline: "I build and ship full-stack web apps and AI products: React and TypeScript up front, Node.js, APIs and data pipelines behind, deployed to the cloud.",
  email: "rajivratanpydi@gmail.com",
  github: "https://github.com/RajivRatan27",
  linkedin: "https://www.linkedin.com/in/rajivratanp/",
  resumeUrl: "/Rajiv_Ratan_Pydi_Resume.pdf", // served from /public
  titles: [
    "Software Engineer",
    "AI Engineer",
    "Full-Stack Developer",
    "Researcher",
    "Builder"
  ],
  aboutMe: "I'm a Software Engineer at Cliperact in Bengaluru, where I started as an AI Engineer. I build full-stack products end to end: React and TypeScript interfaces, Node.js and Express backends, REST APIs, MongoDB and ClickHouse data, and the Azure infrastructure they run on.\n\nI care about the engineering behind a feature, not just the feature: clean API contracts, data models that hold up as usage grows, and code the next person can read. I like owning a problem from the design discussion through code review, deployment and the bug report after launch.\n\nRight now I'm most interested in data-heavy products, where good backend design and query performance make the difference between a dashboard people trust and one they ignore."
};

export const EXPERIENCES: Experience[] = [
  {
    year: "2026",
    company: "Cliperact",
    role: "Software Engineer",
    period: "May 2026 – Present",
    location: "Bengaluru, India",
    responsibilities: [
      "Build end-to-end product features across React, TypeScript, Node.js, Express.js and MongoDB.",
      "Designed media analytics: interaction data capture, processing pipelines, backend services, REST APIs and the frontend that shows it.",
      "Build backend architecture and data pipelines for video processing, behavioural analytics and product intelligence.",
      "Write reusable React components and responsive interfaces wired to backend services.",
      "Take part in architecture discussions, code reviews and Agile sprint delivery."
    ],
    loot: ["Media analytics shipped", "Full-stack ownership"],
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    xpEarned: 1500
  },
  {
    year: "2025",
    company: "Cliperact",
    role: "AI Engineer",
    period: "Sept 2025 – April 2026",
    location: "Bengaluru, India",
    responsibilities: [
      "Built a production video summarizer combining frame-level visual analysis with transcription, improving contextual coverage by 70%.",
      "Built real-time data ingestion pipelines into ClickHouse on Microsoft Azure for marketing intelligence analytics.",
      "Built an automated marketing analytics dashboard for Kalahari Resorts & Conventions on Rockerbox data, with weekly performance reports.",
      "Channel-level analytics for revenue, conversions, ad spend, ROAS and CPA, with YoY and WoW comparisons, AI insights and trend forecasts.",
      "Managed Azure infrastructure, deployments and backend services alongside product, QA and UX teams."
    ],
    loot: ["+70% video context coverage", "Client dashboard: Kalahari Resorts"],
    stack: ["ClickHouse", "Azure", "LLMs", "React", "Node.js"],
    xpEarned: 2500
  },
  {
    year: "2025",
    company: "Vegrow",
    role: "Data Analyst Intern",
    period: "June 2025 – July 2025",
    location: "Bengaluru, India",
    responsibilities: [
      "Built SQL-driven ETL pipelines over 10M+ weekly supply chain records, cutting query runtime by 35%.",
      "Automated data ingestion, reducing manual work and improving data freshness by 30%.",
      "Built Tableau dashboards that supported pricing decisions and reduced excess inventory by 15%.",
      "Ran exploratory analysis and added validation checks to improve data quality and reporting."
    ],
    loot: ["-35% query runtime", "+30% data freshness", "-15% excess inventory"],
    stack: ["SQL", "ETL", "Tableau", "Python"],
    xpEarned: 800
  }
];

export const PROJECTS: Project[] = [
  {
    id: "airesumebuilder",
    title: "AIResumeBuilder.exe",
    kind: "AI-Assisted Full-Stack App",
    status: "Live",
    description: "Resume builder with live editing, live preview, PDF export, AI grammar fixes and ATS score analysis.",
    technologies: ["Lovable", "React", "TypeScript", "Node.js", "REST APIs"],
    highlights: [
      "Prototyped the UI with Lovable, then built the backend and app logic myself.",
      "Dynamic resume editing with live preview and PDF generation.",
      "AI-powered grammar enhancement and ATS score analysis.",
      "REST APIs for resume data management and end-to-end user flows."
    ],
    liveUrl: "https://resumebuildergpt.vercel.app",
    liveLabel: "resumebuildergpt.vercel.app",
    githubUrl: "https://github.com/rajiv-ratan/ai-resume-creator"
  },
  {
    id: "stackwright",
    title: "StackwrightLabs.site",
    kind: "Agency Website",
    status: "Live",
    description: "Live website for a tech agency offering performance marketing, landing pages, analytics and digital products.",
    technologies: ["Web Design", "Responsive Layout", "Content Structure"],
    highlights: [
      "Turned business requirements into a professional web presence.",
      "Structured content, responsive layouts and clear service presentation."
    ],
    liveUrl: "https://stackwrightlabs.com",
    liveLabel: "stackwrightlabs.com"
  },
  {
    id: "omnitools",
    title: "OmniTools.patch",
    kind: "Open-Source Contribution",
    status: "Merged OSS",
    description: "Contributed new tools, security hardening and fixes to OmniTools, an open-source collection of browser-based utilities.",
    technologies: ["TypeScript", "React", "Open Source"],
    highlights: [
      "Added a Date & Weekday Calculator tool.",
      "Built a URL Editor with URL generation and protocol normalization.",
      "Hardened URL generation against credential injection and protocol edge cases.",
      "Improved TypeScript safety, trailing-slash detection and fallback ID handling."
    ],
    githubUrl: "https://github.com/iib0011/omni-tools",
    liveUrl: "https://omnitools.app",
    liveLabel: "omnitools.app"
  },
  {
    id: "multimodalllama",
    title: "MultimodalLlama.exe",
    kind: "Full-Stack AI Application",
    status: "IEEE Published",
    description: "Domain-specific multimodal assistant: chat with images, roles and multi-turn context, on a QLoRA-tuned LLaMA.",
    technologies: ["React", "TypeScript", "FastAPI", "LLaMA", "QLoRA", "BLIP", "EasyOCR"],
    highlights: [
      "React + TypeScript UI with role selection, image uploads and multi-turn chat.",
      "FastAPI backend with REST endpoints for contextual chat and image analysis.",
      "BLIP image captioning and EasyOCR text extraction enrich responses.",
      "QLoRA fine-tuning for efficient domain-specific adaptation.",
      "Published as an IEEE conference paper on efficient local edge deployment."
    ],
    githubUrl: "https://github.com/rajiv-ratan/multimodal-llama3-qlora",
    liveUrl: "https://ieeexplore.ieee.org/document/11716924/",
    liveLabel: "IEEE paper"
  },
  {
    id: "mediscan",
    title: "MediScan.exe",
    kind: "Computer Vision + NLP",
    status: "Patent Applied",
    description: "Identifies medicines from damaged packaging using computer vision, OCR and a language model, at 86% accuracy.",
    technologies: ["Python", "OpenCV", "Tesseract OCR", "DistilBERT"],
    highlights: [
      "CV pipeline with OpenCV, Tesseract OCR and DistilBERT: 86% accuracy on damaged packaging.",
      "OCR correction system that recovers incomplete medicine names from noisy input."
    ],
    githubUrl: "https://github.com/rajiv-ratan/mediscan-explainable"
  },
  {
    id: "sentinelai",
    title: "SentinelAI.exe",
    kind: "Log Anomaly Detection",
    description: "Real-time log anomaly detection for educational systems: registrations, events, results and traffic monitoring.",
    technologies: ["React", "BERT", "LSTM", "Tailwind CSS", "Recharts"],
    highlights: [
      "BERT embeddings + LSTM sequence model to score log streams.",
      "React + Recharts dashboard for live monitoring."
    ],
    githubUrl: "https://github.com/rajiv-ratan/sentinel-log-anomaly"
  },
  {
    id: "soccertracker",
    title: "SoccerTracker.exe",
    kind: "Computer Vision",
    description: "Player tracking system using YOLOv8, StrongSORT and custom ReID models for performance telemetry.",
    technologies: ["YOLOv8", "StrongSORT", "PyTorch", "OpenCV", "Python"],
    highlights: [
      "YOLOv8 detection with StrongSORT tracking and custom ReID.",
      "Turns match footage into per-player movement telemetry."
    ],
    githubUrl: "https://github.com/rajiv-ratan/soccer-telemetry-tracker"
  }
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "role-aware-llama",
    title: "Role-Aware Multimodal LLaMA Adaptation using QLoRA for Efficient Local Edge Deployment",
    authors: "R. R. Pydi, et al.",
    abstract: "A role-aware multimodal assistant built on LLaMA and adapted with QLoRA so it runs efficiently on local edge hardware. It combines BLIP image captioning and EasyOCR text extraction with role-conditioned, multi-turn conversation.",
    details: "Published in IEEE conference proceedings, available on IEEE Xplore.",
    technologies: ["LLaMA", "QLoRA", "BLIP", "EasyOCR", "FastAPI"],
    researchFocus: "Efficient Multimodal LLMs on the Edge",
    published: true,
    venue: "IEEE",
    url: "https://ieeexplore.ieee.org/document/11716924/"
  },
  {
    id: "stt-llm",
    title: "Speech-to-Text using Large Language Models",
    authors: "R. R. Pydi",
    abstract: "Investigated advanced state-of-the-art multilingual speech models and transcription engines to fine-tune accuracy inside localized constraints, analyzing runtime latency optimizations.",
    details: "International Preprints on Speech AI, 2024. Explores Whisper-derived speculative decoding patterns achieving speech translation latency reduction of 30%.",
    technologies: ["PyTorch", "Whisper-v3", "HuggingFace", "Python"],
    researchFocus: "Automatic Transcription Acceleration"
  },
  {
    id: "clinical-llm",
    title: "Lightweight Clinical LLM using QLoRA on LLaMA",
    authors: "R. R. Pydi, et al.",
    abstract: "Developed a space-efficient clinical assistant LLM specialized in interpreting healthcare inquiries and mapping medical terms using fine-tuned Low-Rank Adapters quantized to 4-bit representation.",
    details: "Joint Conference on Parameter-Efficient Medical AI, 2025. Evaluates parameter efficiency of adapter weights against standard fine-tuning paradigms under low computational budgets.",
    technologies: ["QLoRA", "LLaMA 3", "Unsloth PEFT", "HuggingFace Hub"],
    researchFocus: "Clinical Domain PEFT Adapters"
  },
  {
    id: "log-anomaly",
    title: "Log Anomaly Detection using Deep Learning",
    authors: "R. R. Pydi",
    abstract: "An end-to-end telemetry system capturing system audit trails in high-throughput architectures. Uses sequential deep networks to inspect logging structure and detect drift.",
    details: "Journal of Systems Telemetry & AI-Ops, 2025. Illustrates high-accuracy detection curves exceeding classical statistical filters by 15% with zero baseline reconfiguration.",
    technologies: ["PyTorch", "BERT Embeddings", "LSTM Models", "LogParser"],
    researchFocus: "Log Telemetry Pattern Mining"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "AI-Assisted Dev",
    blurb: "Ship the UI fast, then own the logic",
    skills: ["Lovable", "Bolt", "Claude Code", "Cursor", "Prompt Engineering", "Rapid Prototyping"]
  },
  {
    category: "Frontend",
    blurb: "Interfaces people actually use",
    skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Vite", "HTML5 / CSS3", "Responsive Design"]
  },
  {
    category: "Backend",
    blurb: "APIs and the logic behind them",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "API Integration"]
  },
  {
    category: "Data",
    blurb: "Storage, pipelines and analytics",
    skills: ["MongoDB", "MySQL", "ClickHouse", "SQL", "Data Modeling", "Query Optimization", "Data Pipelines"]
  },
  {
    category: "Cloud & Deploy",
    blurb: "Getting it live and keeping it there",
    skills: ["Microsoft Azure", "AWS", "GCP", "DigitalOcean", "Vultr", "Docker", "GitHub Actions", "CI/CD"]
  },
  {
    category: "AI / ML",
    blurb: "Models, fine-tuning and retrieval",
    skills: ["LLMs", "Transformers", "QLoRA", "Multimodal AI", "LangChain", "FAISS"]
  },
  {
    category: "Languages",
    blurb: "Daily drivers",
    skills: ["TypeScript", "JavaScript", "Python", "SQL", "Java"]
  },
  {
    category: "Engineering",
    blurb: "The everyday toolkit",
    skills: ["Git", "GitHub", "Linux", "Bash", "System Design", "Third-Party Integrations"]
  }
];

export const ACHIEVEMENTS: AchievementBadge[] = [
  {
    id: "cliperact",
    title: "Level Up at Cliperact",
    category: "Career",
    description: "Joined as AI Engineer in Sept 2025, moved to Software Engineer in May 2026.",
    iconName: "Cpu",
    unlockedAt: "May 2026"
  },
  {
    id: "shipped",
    title: "Shipped to Production",
    category: "Builder",
    description: "Live products: AI Resume Builder, Stackwright Labs website, and a production video summarizer at work.",
    iconName: "Rocket",
    unlockedAt: "Active"
  },
  {
    id: "oss",
    title: "Open-Source Contributor",
    category: "Community",
    description: "New tools, security hardening and bug fixes contributed to OmniTools.",
    iconName: "GitMerge",
    unlockedAt: "Active"
  },
  {
    id: "aws",
    title: "AWS Cloud Practitioner",
    category: "Certification",
    description: "AWS Certified Cloud Practitioner.",
    iconName: "Cloud",
    unlockedAt: "Certified"
  },
  {
    id: "gcp",
    title: "Google Cloud Engineer Track",
    category: "Certification",
    description: "Google Cloud Career Engineer Track: IAM, Compute Engine, BigQuery.",
    iconName: "Award",
    unlockedAt: "Certified"
  },
  {
    id: "ccna",
    title: "Cisco CCNAv7",
    category: "Certification",
    description: "CCNAv7: Introduction to Networks.",
    iconName: "Network",
    unlockedAt: "Certified"
  },
  {
    id: "patent",
    title: "Patent Filed",
    category: "Invention",
    description: "MediScan: identifying medicines from damaged packaging with CV, OCR and NLP.",
    iconName: "FileSpreadsheet",
    unlockedAt: "Sept 2025"
  },
  {
    id: "hackathon",
    title: "Hackathon Winner",
    category: "Competition",
    description: "Winner of AIC ALEAP Innovation Hackathon for a clinical assistant AI prototype.",
    iconName: "Trophy",
    unlockedAt: "July 2024"
  },
  {
    id: "researcher",
    title: "Research Author",
    category: "Publications",
    description: "IEEE-published paper on role-aware multimodal LLaMA with QLoRA for edge deployment, plus work on speech-to-text and log anomaly detection.",
    iconName: "BookOpen",
    unlockedAt: "Continuous"
  }
];
