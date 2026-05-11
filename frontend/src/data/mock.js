// Portfolio content (mock data) — single source of truth for site copy
export const profile = {
  name: "Meghashyam Adimallam",
  shortName: "Meghashyam",
  title: "AI/ML Engineer",
  subtitle: "LLM Systems · RAG Pipelines · Inference Optimization",
  location: "Birmingham, AL · Open to Remote",
  email: "meghashyamadimallam311@gmail.com",
  linkedin: "https://www.linkedin.com/in/meghashyam-adimallam-931327264/",
  github: "https://github.com/Meghashyam-adimallam",
  website: "https://meghashyamadimallam.com/",
  resumeUrl: "/Meghashyam_Resume.pdf",
  photoUrl:
    "https://customer-assets.emergentagent.com/job_567d72b0-6a32-4256-8c91-8278a4e7aa73/artifacts/u0k7l5w0_Suit_Photo.jpeg",
  hero: {
    intro:
      "Building scalable AI systems focused on LLM inference, Retrieval-Augmented Generation, multi-agent workflows, and real-time ML deployment.",
    stack:
      "Python · PyTorch · FastAPI · LangChain · vLLM · TensorRT-LLM · AWS",
  },
  about: [
    "AI/ML Engineer and Data Science graduate from the University of Alabama at Birmingham, with experience building scalable AI systems across Machine Learning, NLP, Generative AI, and real-time inference engineering.",
    "I work on production-ready ML and LLM applications — Retrieval-Augmented Generation systems, NLP automation pipelines, real-time inference APIs, and computer vision services — using Python, PyTorch, FastAPI, LangChain, Hugging Face Transformers, OpenCV, AWS, Docker, and Kubernetes.",
    "Professionally, I’ve shipped NLP classification systems with BERT and SpaCy, predictive maintenance models with scikit-learn and XGBoost, and optimized LLM inference pipelines with vLLM for high-throughput GPU-backed serving. I enjoy the engineering side: scalability, latency, throughput, and reliability under load.",
    "My focus areas are Generative AI, LLM inference optimization, AI agents, RAG architectures, and MLOps. I care about building efficient, reliable, measurable AI systems — not demos.",
    "Open to roles in AI/ML Engineering, Generative AI, Applied Machine Learning, and MLOps where I can ship real systems and grow alongside strong engineers and researchers.",
  ],
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export const experiences = [
  {
    role: "AI/ML Engineer",
    company: "Independent / Contract",
    location: "Remote",
    period: "May 2025 — Present",
    bullets: [
      "Built production-grade RAG pipelines using LangChain, OpenAI GPT-4, and vector retrieval for contextual document intelligence.",
      "Optimized real-time LLM inference with vLLM for efficient, high-throughput GPU-backed serving.",
      "Developed scalable FastAPI AI services deployed on AWS for production workloads.",
      "Improved NLP model quality with BERT fine-tuning and inference optimization techniques.",
    ],
    stack: ["Python", "PyTorch", "FastAPI", "AWS", "LangChain", "vLLM", "Hugging Face"],
  },
  {
    role: "Machine Learning Engineer",
    company: "Gridlogic",
    location: "India",
    period: "Jan 2023 — Jul 2024",
    bullets: [
      "Developed ML systems for predictive maintenance and anomaly detection using supervised and unsupervised learning.",
      "Built real-time computer vision pipelines with OpenCV and YOLO for automated defect detection.",
      "Designed scalable NLP preprocessing and feature-engineering pipelines for large-scale operational datasets.",
      "Deployed ML services on AWS (EC2, Lambda) for scalable real-time inference.",
    ],
    stack: ["Python", "Scikit-learn", "OpenCV", "YOLO", "AWS", "NLP"],
  },
  {
    role: "AI/ML Engineer Trainee",
    company: "Pegasystems",
    location: "India",
    period: "Jun 2022 — Dec 2022",
    bullets: [
      "Built NLP text-classification pipelines with BERT and SpaCy for internal automation workflows.",
      "Implemented scalable data preprocessing and ML pipelines using MLflow and Kubeflow.",
      "Supported model training, deployment, and experiment tracking workflows for production ML systems.",
    ],
    stack: ["Python", "BERT", "SpaCy", "MLflow", "Kubeflow"],
  },
];

export const projects = [
  {
    id: "inference",
    index: "01",
    category: "Systems · Inference",
    title: "Systems-Level Optimization of LLM Inference on a Single Consumer GPU",
    description:
      "A systems-focused LLM inference pipeline on a single NVIDIA RTX 4060. Async dynamic batching, KV-cache optimization, INT8/FP16 quantization, and a FastAPI serving layer engineered for throughput and latency.",
    highlights: [
      "Async dynamic batching",
      "KV cache optimization",
      "INT8/FP16 quantization",
      "FastAPI inference serving",
    ],
    metrics: [
      { label: "Throughput", value: "3×", caption: "improvement" },
      { label: "Latency", value: "−74%", caption: "p50 latency" },
      { label: "GPU Util.", value: "25→75%", caption: "utilization" },
      { label: "Cost / 1K req", value: "−69%", caption: "reduction" },
    ],
    stack: ["Python", "PyTorch", "CUDA", "FastAPI", "Hugging Face", "Quantization"],
    image:
      "https://static.prod-images.emergentagent.com/jobs/567d72b0-6a32-4256-8c91-8278a4e7aa73/images/19f47431683496d9f48c53f22d68529ded8abc91df3327ddd3ee348252f06663.png",
    github:
      "https://github.com/Meghashyam-adimallam/Systems-Level-Optimization-of-LLM-Inference-on-a-Single-Consumer-GPU",
  },
  {
    id: "rag",
    index: "02",
    category: "RAG · Multi-Agent",
    title: "Multi-Agent Verified RAG System for Hallucination Reduction",
    description:
      "Multi-agent RAG architecture combining hybrid retrieval and verification workflows. BM25 + dense retrieval, NLI verification agent, orchestration layer, and an evaluation backend with automated comparative testing.",
    highlights: [
      "BM25 + dense retrieval",
      "NLI verification agent",
      "Multi-agent orchestration",
      "Automated evaluation harness",
    ],
    metrics: [
      { label: "Hallucination", value: "50→0%", caption: "evaluated claims" },
      { label: "Retrieval", value: "Hybrid", caption: "BM25 + dense" },
      { label: "Verification", value: "NLI", caption: "agent loop" },
    ],
    stack: ["LangChain", "FAISS", "FastAPI", "PyTorch", "NLP"],
    image:
      "https://static.prod-images.emergentagent.com/jobs/567d72b0-6a32-4256-8c91-8278a4e7aa73/images/8a60de8e4f4e98caacf0d078d5324b7ebbdf3507193a7dbfd18c499cda725d77.png",
    github:
      "https://github.com/Meghashyam-adimallam/A-Multi-Agent-Grounded-System-for-Hallucination-Reduction-and-Measurable-LLM-Evaluation",
  },
  {
    id: "qa",
    index: "03",
    category: "RAG · Research Tooling",
    title: "Research Paper Q&A Bot",
    description:
      "Interactive research assistant that answers contextual questions from uploaded papers. PDF ingestion, semantic retrieval, conversational memory, FAISS vector search, and local LLM inference.",
    highlights: [
      "PDF ingestion",
      "Semantic retrieval",
      "Conversational memory",
      "Local LLM inference",
    ],
    metrics: [
      { label: "Embedding", value: "FAISS", caption: "vector index" },
      { label: "Runtime", value: "Local", caption: "via Ollama" },
      { label: "UX", value: "Streamlit", caption: "live UI" },
    ],
    stack: ["LangChain", "Streamlit", "FAISS", "Hugging Face", "Ollama"],
    image:
      "https://static.prod-images.emergentagent.com/jobs/567d72b0-6a32-4256-8c91-8278a4e7aa73/images/b9a67196487b7212018fa24bb8c568d2ade78999fa7893b16d2a95dc82d63851.png",
    github: "https://github.com/Meghashyam-adimallam/Research-paper-qa-bot",
  },
];

export const techStack = [
  {
    category: "AI / LLM Systems",
    items: [
      "LLMs", "RAG", "LangChain", "LangGraph", "Prompt Engineering",
      "vLLM", "TensorRT-LLM", "Hugging Face", "AI Agents",
    ],
  },
  {
    category: "Machine Learning",
    items: [
      "PyTorch", "Scikit-learn", "NLP", "Computer Vision",
      "BERT", "YOLO", "Model Optimization",
    ],
  },
  {
    category: "Backend & Deployment",
    items: [
      "FastAPI", "Flask", "Docker", "Kubernetes",
      "REST APIs", "AWS", "GCP", "CI/CD",
    ],
  },
  {
    category: "Data & Infrastructure",
    items: [
      "Python", "SQL", "Pandas", "NumPy", "Kafka",
      "ETL", "CUDA", "Git",
    ],
  },
];

export const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2024" },
  { name: "IBM Data Science Professional Certificate", issuer: "IBM", year: "2023" },
  { name: "IBM AI Engineering Professional Certificate", issuer: "IBM", year: "2023" },
  { name: "Generative AI with Large Language Models", issuer: "DeepLearning.AI · AWS", year: "2024" },
];

export const education = {
  school: "University of Alabama at Birmingham",
  degree: "Master of Science in Data Science",
  gpa: "4.0 / 4.0",
  period: "Aug 2024 — May 2026",
  location: "Birmingham, AL",
  focus: [
    "Machine Learning & Deep Learning",
    "Natural Language Processing",
    "Data Engineering & MLOps",
    "Applied Statistics & Optimization",
  ],
};

export const tickerWords = [
  "RAG", "vLLM", "TensorRT-LLM", "LangGraph", "FastAPI",
  "PyTorch", "CUDA", "INT8", "FP16", "KV-Cache",
  "BM25", "FAISS", "Embeddings", "Agents", "MLOps",
  "Kubernetes", "AWS", "Hugging Face", "BERT", "Quantization",
];
