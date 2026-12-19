import { assetUrl } from "../utils/assetUrl";

export const myProjects = [
  {
    id: 1,
    title: "Skill Match",
    description:
      "AI Resume Analyser & Career Guider — Python, NLP, FastAPI, Next.js.",
    subDescription: [
      "Built an AI-assisted platform that analyses resumes against job descriptions, generates match scores, and surfaces strengths, weaknesses, and skill gaps.",
      "Implemented data-driven career recommendations with curated course suggestions based on profile analysis.",
    ],
    href: "https://github.com/Rohit-Doi/Skill",
    liveHref: "https://skillmatch12.vercel.app",
    categories: ["AI/ML", "Full-stack"],
    logo: "",
    image: assetUrl("assets/projects/Skill.png"),
    tags: [
      { id: 1, name: "Python", path: assetUrl("assets/logos/Python-logo-notext.svg.png") },
      { id: 2, name: "NLP", path: assetUrl("assets/logos/huggingface_logo-noborder.svg") },
      { id: 3, name: "FastAPI", path: assetUrl("assets/logos/FastAPI_logo.svg.png") },
      { id: 4, name: "Next.js", path: assetUrl("assets/logos/Nextjs-logo.svg.png") },
    ],
  },
  {
    id: 2,
    title: "AURA · Hyper-Personalized Landing Page Generator Agent",
    description:
      "An AI-powered personalization engine that dynamically generates custom landing pages for new and guest visitors on an eCommerce platform. Using predictive modeling and cold-start mitigations, it reconstructs page layouts, content banners and product modules in real time to maximize user engagement and conversion. Built for NetElixir AIgnition 2.0.",
    subDescription: [
      "Learned from 6.59M GA4-style events and 27.5k transaction lines: cleaned the data, built a 359-product catalog, personas (K-Means, k = 9) and engagement segments.",
      "Hybrid cold-start blend (kNN similar visitors, back-off priors, LightGBM) scored NDCG@10 0.225, +23.8% over a popularity baseline on a held-out month of 32,296 genuinely new visitors; after one click the item graph reaches +144.6%.",
      "Six-step Landing Page Agent (perceive, infer, plan, compose, explain, learn) with a Thompson-sampling bandit, a 90/10 A/B test and a \"Why this page?\" drawer that explains every module and product.",
      "Full Next.js storefront with Clerk sign-in, wishlist, bag, 3-step checkout, orders and a Personalization Lab, served by a FastAPI backend (Render, Neon Postgres, Vercel).",
    ],
    href: "https://github.com/Rohit-Doi/HPLPG.git",
    liveHref: null,
    categories: ["AI/ML", "Full-stack", "Hackathon"],
    featured: true,
    metric: "+23.8%",
    metricLabel: "NDCG@10 vs popularity baseline",
    logo: "",
    image: assetUrl("assets/projects/hplpg.jpg"),
    tags: [
      { id: 1, name: "Next.js", path: assetUrl("assets/logos/Nextjs-logo.svg.png") },
      { id: 2, name: "FastAPI", path: assetUrl("assets/logos/FastAPI_logo.svg.png") },
      { id: 3, name: "Python", path: assetUrl("assets/logos/Python-logo-notext.svg.png") },
      { id: 4, name: "Tailwind CSS", path: assetUrl("assets/logos/tailwindcss.svg") },
    ],
  },
  {
    id: 5,
    title: "PRAMĀṆA — Privacy-aware Enterprise Knowledge Intelligence",
    description:
      "Ask a question over your organisation's documents and get an answer in which every sentence has been checked against a source you are allowed to read — or no answer at all. Pramāṇa (Sanskrit): a means of valid knowledge; proof.",
    subDescription: [
      "Access control is a filter, not a check: role, department, sensitivity and region are compiled into every Qdrant, Neo4j and Postgres query, so unauthorised documents are never candidates. 149 unauthorised attempts, 0 leaks.",
      "Seven-agent LangGraph orchestrator with hybrid retrieval (semantic, keyword, graph) and a cascade of small local verifiers (HHEM, DeBERTa NLI, LettuceDetect) that checks each sentence; it catches 77.5% of real errors on RAGTruth and refuses when evidence is weak.",
      "Privacy layer redacts personal data before any prompt; restricted documents are never sent to an LLM. Every request is recorded in an append-only, hash-chained audit log.",
      "Includes Verify Studio for checking any AI-written text, a knowledge graph explorer, a policy simulator and a twelve-screen Next.js web app. 96.4% correct on the demo set; about 72% on blind tests with no leaks and no invented facts.",
    ],
    href: "https://github.com/Rohit-Doi/PRAMANA----Privacy-aware-enterprise-knowledge-intelligence..git",
    liveHref: null,
    categories: ["AI/ML", "Full-stack"],
    featured: true,
    metric: "0 leaks",
    metricLabel: "in 149 unauthorised access attempts",
    logo: "",
    image: assetUrl("assets/projects/pramana.svg"),
    tags: [
      { id: 1, name: "Python", path: assetUrl("assets/logos/Python-logo-notext.svg.png") },
      { id: 2, name: "FastAPI", path: assetUrl("assets/logos/FastAPI_logo.svg.png") },
      { id: 3, name: "Next.js", path: assetUrl("assets/logos/Nextjs-logo.svg.png") },
      { id: 4, name: "Docker", path: assetUrl("assets/logos/docker-xqo7wujxqilykvirnqyj59.webp") },
    ],
  },
  {
    id: 6,
    title: "Probabilistic Revenue Forecasting for E-commerce Marketing",
    description:
      "An AI-assisted forecasting utility for digital marketing agencies: P10 / P50 / P90 revenue and ROAS for the next 30, 60 and 90 days across Google Ads, Microsoft Ads and Meta Ads, at blended, channel, campaign-type and campaign level, with a budget simulator and an LLM layer that explains the forecast. Built for AIgnition 3.0 (NetElixir) with team The Trident.",
    subDescription: [
      "Three-stage model: a ridge median on log-ratio targets (exactly decomposable into drivers), LightGBM quantile models for the range, and conformal calibration, reconciled top-down across the hierarchy.",
      "Scored with a 51-origin rolling backtest: blended WAPE 40.9% / 38.2% / 34.3% (30/60/90 days) and 25% when the budget plan is known, with P10–P90 coverage of 80–87%. The previous version's 30-day blended WAPE was 56.3% under the same protocol.",
      "Streamlit dashboard with a budget simulator (response curves, optimiser, goal probability), data-quality checks and a FastAPI service. An LLM explains the forecast but never sees raw rows, and every number it writes is checked against the model's facts.",
    ],
    href: "https://github.com/Rohit-Doi/AiIgnition-3.0-Probabilistic-Revenue-Forecasting-for-E-commerce-Marketing.git",
    liveHref: null,
    categories: ["AI/ML", "Hackathon"],
    featured: true,
    metric: "25% WAPE",
    metricLabel: "30-day blended forecast with budget plan",
    logo: "",
    image: assetUrl("assets/projects/forecasting.png"),
    tags: [
      { id: 1, name: "Python", path: assetUrl("assets/logos/Python-logo-notext.svg.png") },
      { id: 2, name: "FastAPI", path: assetUrl("assets/logos/FastAPI_logo.svg.png") },
      { id: 3, name: "NLP", path: assetUrl("assets/logos/huggingface_logo-noborder.svg") },
    ],
  },
  {
    id: 3,
    title: "Passenger Counting in Transport System",
    description: "Python, YOLOv8, ResNet18, Computer Vision.",
    subDescription: [
      "Built an AI model to detect, track, and count passengers in real-time video streams, with polygon-based ROI filtering to improve data accuracy.",
      "Analysed occupancy trends to support safety monitoring — demonstrating ability to derive meaningful insights from raw sensor/video data.",
      "Currently in progress.",
    ],
    href: null,
    liveHref: null,
    categories: ["AI/ML"],
    logo: "",
    image: assetUrl("assets/projects/bus.png"),
    tags: [
      { id: 1, name: "Python", path: assetUrl("assets/logos/Python-logo-notext.svg.png") },
      { id: 2, name: "YOLO / CV", path: assetUrl("assets/logos/huggingface_logo-noborder.svg") },
      { id: 3, name: "Video", path: assetUrl("assets/logos/javascript.svg") },
    ],
  },
  {
    id: 4,
    title: "Layout Analysis – Meitei Mayek Script",
    description: "Python, Detectron2, Deep Learning.",
    subDescription: [
      "Created and labelled a custom dataset of document images, performing full data collection, annotation, and preprocessing pipeline.",
      "Trained a Detectron2 model to classify layout components, iteratively refining results through data quality improvements and hyperparameter tuning.",
      "Currently in progress.",
    ],
    href: null,
    liveHref: null,
    categories: ["AI/ML"],
    logo: "",
    image: assetUrl("assets/projects/layout.jpeg"),
    tags: [
      { id: 1, name: "Python", path: assetUrl("assets/logos/Python-logo-notext.svg.png") },
      { id: 2, name: "Detectron2", path: assetUrl("assets/logos/huggingface_logo-noborder.svg") },
      { id: 3, name: "Annotation", path: assetUrl("assets/logos/Figma-logo.svg.png") },
    ],
  },
];

export const mySocials = [
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/rohit-kamatam-b98443280/",
    icon: assetUrl("assets/socials/linkedIn.svg"),
  },
  {
    name: "GitHub",
    href: "https://github.com/Rohit-Doi",
    icon: assetUrl("assets/logos/GitHub_Invertocat_Logo.svg.png"),
  },
  {
    name: "Gmail",
    href: "https://mail.google.com/mail/?view=cm&to=rohitkamatam123@gmail.com",
    icon: assetUrl("assets/logos/gmail.png"),
  },
];

export const educationJourney = [
  {
    title: "B.Tech",
    job: "Malla Reddy College of Engineering and Technology, Hyderabad",
    date: "2023–2027",
    contents: [
      "Currently pursuing Bachelor's degree in Computer Science Engineering with focus on Artificial Intelligence and Machine Learning.",
      "Current CGPA: 9.34/10.",
    ],
  },
  {
    title: "Intermediate",
    job: "Little Flower Junior College, Hyderabad",
    date: "2021–2023",
    contents: [
      "Completed intermediate education with specialization in Mathematical Sciences.",
      "CGPA: 9.76/10.",
    ],
  },
  {
    title: "SSC",
    job: "St. Mary's High School, Hyderabad",
    date: "2019–2020",
    contents: [
      "Completed high school education with strong academic performance.",
      "CGPA: 10/10.",
    ],
  },
];

export const professionalExperiences = [
  {
    title: "Infosys Springboard",
    job: "AI/ML Intern — Internship 6.0, Remote",
    date: "Aug 2025 – Oct 2025",
    contents: [
      "Developed SkillMatch, an end-to-end AI-powered resume matching and skill recommendation tool, addressing real-world challenges in recruitment and talent acquisition.",
      "Built intelligent matching algorithms using ML to accurately align candidate profiles with job requirements.",
      "Applied NLP and text analysis techniques to extract structured insights from unstructured resume data.",
    ],
    certificateSrc: assetUrl("assets/experience/infosys.png"),
  },
];
