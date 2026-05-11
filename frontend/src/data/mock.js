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
    caseStudy: {
      tagline:
        "Squeezing production-grade throughput out of a single RTX 4060 — a systems study in batching, caching, and quantization.",
      role: "Sole engineer · 6 weeks",
      year: "2025",
      problem:
        "Most ‘LLM inference servers’ assume cluster-class GPUs. The goal here was inverted: take a single consumer GPU (RTX 4060, 8 GB VRAM) and make it serve real workloads at production latencies. Naïve serving gave low GPU utilization, head-of-line blocking, and unstable p99 — the same pattern that hurts cost-per-request at any scale.",
      architecture: [
        { node: "FastAPI", note: "Async request gateway" },
        { node: "Batch Queue", note: "Token-bucket dynamic batching" },
        { node: "Quant Engine", note: "INT8 / FP16 weights" },
        { node: "KV Cache", note: "Paged + reused per session" },
        { node: "RTX 4060", note: "CUDA inference kernel" },
        { node: "Response Stream", note: "SSE token-by-token" },
      ],
      decisions: [
        {
          title: "Async dynamic batching over static batch size",
          body: "A static batch wastes the GPU when requests arrive sparsely. I implemented a token-bucket batcher that opens a short window (10–30 ms), groups arrivals, and fires a single forward pass — keeping the GPU saturated without starving long-running requests.",
        },
        {
          title: "INT8 weights + FP16 activations",
          body: "Pure INT8 hurt quality on long-form generation. Mixed precision — INT8 weights with FP16 activations — gave a clean 1.9× memory reduction while keeping eval quality within margin of error on internal NLI tasks.",
        },
        {
          title: "Paged KV cache with session reuse",
          body: "Tokens in a session share prefixes; recomputing them is pure waste. A paged KV cache (block-aligned) cut redundant compute on multi-turn chats and unblocked longer context windows on the same VRAM budget.",
        },
        {
          title: "FastAPI over a thin Triton wrapper",
          body: "Triton was overkill for a single GPU. A FastAPI service + asyncio worker pool gave equivalent throughput, faster iteration, and direct control over batching policy.",
        },
      ],
      results: [
        "Sustained 3× tokens/sec at p50 under load",
        "Tail latency (p99) reduced by 74%",
        "GPU utilization climbed from ~25% to ~75%",
        "Cost per 1K requests dropped 69% vs. the naïve baseline",
      ],
      lessons:
        "The biggest wins came from queuing theory, not the model. Batching policy and KV reuse moved metrics more than any kernel change. For consumer GPUs, memory pressure — not FLOPs — is the real ceiling.",
      whatNext:
        "Port the batching policy to a multi-GPU setup with tensor parallelism, and experiment with speculative decoding on top of the existing KV cache layer.",
    },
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
    caseStudy: {
      tagline:
        "If a RAG answer can’t be defended by retrieved evidence, it shouldn’t leave the system. Verification as a first-class agent.",
      role: "Sole engineer · 8 weeks",
      year: "2025",
      problem:
        "Standard RAG hallucinates confidently when retrieval is weak or partially relevant. The goal: a measurable architecture that catches hallucinations *before* they reach the user — and proves it with an evaluation harness, not vibes.",
      architecture: [
        { node: "Query", note: "User question" },
        { node: "Retriever (Hybrid)", note: "BM25 + dense (FAISS)" },
        { node: "Drafter Agent", note: "LLM proposes answer + citations" },
        { node: "Verifier Agent", note: "NLI entailment over evidence" },
        { node: "Orchestrator", note: "Routes / retries / rejects" },
        { node: "Eval Backend", note: "Tracks claim-level scores" },
      ],
      decisions: [
        {
          title: "Hybrid retrieval (BM25 + dense)",
          body: "Pure dense retrieval misses exact-match clauses; pure BM25 misses semantic neighbors. A weighted fusion (RRF) gave consistently better recall@k on the eval set, which directly raised the verifier’s acceptance rate.",
        },
        {
          title: "NLI as the verification signal",
          body: "Instead of asking an LLM ‘is this true?’, the verifier runs NLI between each generated claim and the retrieved evidence. Entailment / contradiction / neutral becomes a cheap, deterministic check — the orchestrator can act on it.",
        },
        {
          title: "Agent orchestration over chained prompts",
          body: "A graph of agents (drafter → verifier → optional re-retriever) is far more debuggable than a long prompt chain. Each edge is a measurable event with its own latency and pass-rate.",
        },
        {
          title: "Automated comparative harness",
          body: "I built an eval harness that runs vanilla-RAG and verified-RAG on the same claims and reports per-claim faithfulness — so the win is reproducible, not anecdotal.",
        },
      ],
      results: [
        "Hallucination rate on the eval set: 50% → 0% across measured claims",
        "Citation grounding rate: 100% on accepted answers",
        "Failure mode shifted from ‘confidently wrong’ to ‘politely refused’ — the right tradeoff",
        "Latency overhead: ~280 ms per query from the verifier (acceptable for the safety win)",
      ],
      lessons:
        "Trust is built with a measurement loop, not better prompts. The system improved fastest when every component had its own observable metric and could be benchmarked in isolation.",
      whatNext:
        "Replace the NLI model with a fine-tuned domain verifier and add a learned retrieval policy that picks BM25/dense weights per-query.",
    },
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
    caseStudy: {
      tagline:
        "A research companion that reads with you — local-first, semantic, and answer-grounded in the actual paper.",
      role: "Sole engineer · 3 weeks",
      year: "2024",
      problem:
        "Skimming PDFs is slow; ChatGPT doesn’t see your paper. The goal was a focused tool that reads a single paper, holds the context for an entire session, and answers from the paper — not from the LLM’s training data.",
      architecture: [
        { node: "PDF Upload", note: "Streamlit drag-drop" },
        { node: "Parser", note: "Chunk + clean text" },
        { node: "Embedder", note: "Hugging Face models" },
        { node: "FAISS Index", note: "Vector search" },
        { node: "Local LLM", note: "Ollama runtime" },
        { node: "Chat", note: "Memory-aware Q&A" },
      ],
      decisions: [
        {
          title: "Local-first inference via Ollama",
          body: "Researchers care about privacy. Running the LLM locally (no API key, no cloud round-trip) made the tool usable for unpublished or sensitive papers and removed cost-per-query as a friction point.",
        },
        {
          title: "Section-aware chunking",
          body: "Naïve fixed-size chunks straddle figure captions and equations. A section-aware splitter (using PDF outline + heuristic) kept logical units intact — retrieval quality jumped noticeably on equation-heavy ML papers.",
        },
        {
          title: "Conversational memory with rolling context",
          body: "A session-level memory window lets follow-up questions resolve (‘why does that hold?’) without forcing the user to repeat the topic, while keeping the prompt budget tight.",
        },
        {
          title: "Streamlit for the UI",
          body: "For a research-tool MVP, Streamlit was the fastest path to a usable app. The chat surface, upload, and citation panel all fit cleanly in a single file — no framework tax.",
        },
      ],
      results: [
        "Working end-to-end QA from PDF upload to answer in under 60s on commodity hardware",
        "Zero external API calls — fully local LLM inference",
        "Used during my own coursework as a daily reading companion",
      ],
      lessons:
        "Scope is the feature. A focused tool that does one thing well (paper Q&A) is more useful than a general assistant for the same task.",
      whatNext:
        "Add multi-paper cross-referencing and a citation-graph view so the tool can answer questions that span related work.",
    },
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
