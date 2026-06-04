/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Experience, Project, ResearchPaper, SkillCategory, AchievementBadge } from './types';

export const PERSONAL_BIO = {
  name: "Rajiv Ratan Pydi",
  role: "AI Engineer & Full-Stack Developer",
  tagline: "Application-focused AI Engineering student building responsive web applications, AI-powered systems, scalable APIs, and real-world intelligent solutions.",
  email: "rrratan123@gmail.com",
  github: "https://github.com/rajiv-ratan",
  linkedin: "https://linkedin.com/in/rajiv-ratan-pydi",
  resumeUrl: "#", // Standard download-triggerable local asset file
  titles: [
    "Founding Engineer",
    "AI Engineer",
    "Researcher",
    "Full-Stack Developer",
    "Builder"
  ],
  aboutMe: "I am an application-focused AI Engineering student with a strong foundation in object-oriented programming, TypeScript, JavaScript, AI systems, API integrations, cloud technologies, and full-stack development.\n\nI enjoy building scalable products that combine intelligent systems with exceptional user experiences. My work focuses on bridging advanced AI capabilities and practical real-world applications through research, engineering, and product thinking.\n\nI thrive in Agile startup environments where rapid iteration, collaboration, and high-velocity problem-solving are essential."
};

export const EXPERIENCES: Experience[] = [
  {
    year: "2025",
    company: "Cliperact Technologies",
    role: "AI & Data Engineer",
    period: "September 2025 – Present",
    responsibilities: [
      "AI system development and optimization of commercial LLM workflows.",
      "LLM integration & orchestration utilizing custom retrieval-augmented frameworks.",
      "Product engineering of high-traffic frontend dashboards using React & TypeScript.",
      "Data engineering pipeline construction to parse heterogeneous enterprise telemetry.",
      "Enterprise-scale scalable solutions designed for highly collaborative Agile workflows."
    ],
    xpEarned: 2500
  },
  {
    year: "2025",
    company: "Vegrow",
    role: "Data Analyst Intern",
    period: "June 2025 – July 2025",
    responsibilities: [
      "SQL analytics over millions of rows of supply chain and procurement records.",
      "Interactive executive dashboard creation using modern visual BI tools.",
      "Deriving critical data-driven insights pointing to logistics bottlenecks.",
      "Business intelligence reports directly fueling business-operations decision-making."
    ],
    xpEarned: 800
  }
];

export const PROJECTS: Project[] = [
  {
    id: "mediscan",
    title: "MediScan.exe",
    description: "AI-powered medication identification system using computer vision, OCR, image processing, explainable AI, and medical knowledge graphs.",
    status: "Patent Applied",
    technologies: ["Python", "OpenCV", "Deep Learning", "OCR", "Knowledge Graphs"],
    githubUrl: "https://github.com/rajiv-ratan/mediscan-explainable"
  },
  {
    id: "multimodalllama",
    title: "MultimodalLlama.exe",
    description: "Multimodal chatbot supporting image understanding, OCR, object detection, captioning, and conversational intelligence powered by Llama 3.",
    technologies: ["React", "FastAPI", "Llama 3", "QLoRA", "HuggingFace"],
    githubUrl: "https://github.com/rajiv-ratan/multimodal-llama3-qlora"
  },
  {
    id: "sentinelai",
    title: "SentinelAI.exe",
    description: "Real-time log anomaly detection platform for educational systems, registrations, events, results, and traffic monitoring.",
    technologies: ["React", "BERT", "LSTM", "Tailwind CSS", "Recharts"],
    githubUrl: "https://github.com/rajiv-ratan/sentinel-log-anomaly"
  },
  {
    id: "airesumebuilder",
    title: "AIResumeBuilder.exe",
    description: "AI-assisted resume generation platform with responsive editing, content generation, and export workflows.",
    technologies: ["React", "Node.js", "TypeScript", "Tailwind CSS", "Gemini API"],
    githubUrl: "https://github.com/rajiv-ratan/ai-resume-creator"
  },
  {
    id: "soccertracker",
    title: "SoccerTracker.exe",
    description: "Computer vision player tracking system using YOLOv8, StrongSORT, and custom ReID models for performance telemetry.",
    technologies: ["YOLOv8", "StrongSORT", "PyTorch", "OpenCV", "Python"],
    githubUrl: "https://github.com/rajiv-ratan/soccer-telemetry-tracker"
  }
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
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
    category: "Programming",
    skills: [
      { name: "Python", score: 95 },
      { name: "JavaScript", score: 90 },
      { name: "TypeScript", score: 90 },
      { name: "SQL", score: 90 },
      { name: "Java", score: 80 }
    ]
  },
  {
    category: "AI Engineering",
    skills: [
      { name: "LLMs / RAG", score: 95 },
      { name: "Transformers", score: 92 },
      { name: "QLoRA / PEFT", score: 90 },
      { name: "Multimodal AI", score: 90 },
      { name: "FastAPI", score: 88 }
    ]
  },
  {
    category: "Web Development",
    skills: [
      { name: "React (Vite/Next)", score: 92 },
      { name: "Node.js Platform", score: 85 },
      { name: "HTML5 / CSS3", score: 90 }
    ]
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", score: 90 },
      { name: "MongoDB", score: 85 },
      { name: "ClickHouse OLAP", score: 80 }
    ]
  },
  {
    category: "Cloud Services",
    skills: [
      { name: "AWS Suite", score: 75 },
      { name: "Azure Services", score: 75 },
      { name: "GCP Platform", score: 70 }
    ]
  }
];

export const ACHIEVEMENTS: AchievementBadge[] = [
  {
    id: "patent",
    title: "Patent Filed",
    category: "Invention",
    description: "MediScan: AI-powered explainable medication analysis system using CV, OCR, and medical knowledge graphs.",
    iconName: "FileSpreadsheet",
    unlockedAt: "Sept 2025"
  },
  {
    id: "hackathon",
    title: "Hackathon Winner",
    category: "Competition",
    description: "Winner of AIC ALEAP Innovation Hackathon for outstanding clinical assistant AI prototype.",
    iconName: "Trophy",
    unlockedAt: "July 2024"
  },
  {
    id: "researcher",
    title: "Research Author",
    category: "Publications",
    description: "3 peer-reviewed / preprint publications covering clinical QLoRA fine-tuning and telemetry log anomalies.",
    iconName: "BookOpen",
    unlockedAt: "Continuous"
  },
  {
    id: "founding_eng",
    title: "Founding Engineer",
    category: "Startup Career",
    description: "Leading product & data pipelines architecture at Cliperact Technologies since Sept 2025.",
    iconName: "Cpu",
    unlockedAt: "Active"
  },
  {
    id: "dl_cert",
    title: "ML Specialist",
    category: "Certification",
    description: "Advanced Deep Learning, Neural Networks & Natural Language Processing credentials.",
    iconName: "Award",
    unlockedAt: "Jan 2024"
  },
  {
    id: "workshops",
    title: "Cloud & Devops",
    category: "Infrastructure",
    description: "Hands-on engineering workshops completed on AWS SageMaker pipelines and Azure VMs.",
    iconName: "Cloud",
    unlockedAt: "Nov 2024"
  },
  {
    id: "leadership",
    title: "AI Hub Leader",
    category: "Mentorship",
    description: "Core member of campus developer society, teaching Python, Git workflows, and Web Dev.",
    iconName: "Users",
    unlockedAt: "Academic Term"
  }
];
