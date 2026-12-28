// Everything on the site that isn’t a project write-up.
// Project write-ups live in src/content/projects/*.md

export const site = {
  name: "Vinayak Joshi",
  tagline: "Accelerationist · VIT Vellore, India",
  about: [
    "I build stuff, everything from AI systems and ML models to backend services and financial applications. I’m studying computer science at VIT Vellore, specialising in data science.",
    "Most of my projects are agents and pipelines, and I care about being able to check what they produce. PaperSpeedrun turns arXiv papers into short videos. Makoto takes a claim from an ML paper and runs an experiment to see if it holds up. Shirabe researches stocks, with every calculation done in code instead of by the model.",
    "I’ve built retrieval systems as an intern at Voxomos Systems, and I’ve developed trading signals as a research consultant with WorldQuant BRAIN.",
    "Other than tech, I’m also a big finance nerd and a voracious reader, mainly reading manhwa and fiction. I also love learning languages, studying math, and watching a ton of anime, especially seinen series.",
    "I’m personally of the belief that tech possesses the potential to solve most of the world’s problems and accelerate humanity forward, and I wanna be a part of that.",
  ],
  description:
    "Vinayak Joshi builds AI systems and backends: an arXiv-to-video pipeline, a stock research agent, a real-time quiz engine and more.",
  email: "vinayakjoshi1515@gmail.com",
  resume: "/resume.pdf",
  links: [
    { label: "GitHub", url: "https://github.com/vector15-05" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/vinayak-joshi-5755822a2/" },
    { label: "X", url: "https://x.com/_vector15" },
  ],
};

export const alsoBuilt = [
  {
    name: "Devspace ’26",
    url: "https://devspace.csivit.com/",
    text: "Site for CSI-VIT’s 48-hour hackathon, February 2026. I worked on the backend and mailer service, plus some of the frontend. Team project.",
    stack: "TypeScript, Express, Postgres",
  },
  {
    name: "Radiation DNA-damage classifier",
    url: "https://github.com/vector15-05/nasa-bps-radiation",
    text: "ResNet-18 that separates heavy-ion from X-ray damage in NASA cell images. 88.3% validation accuracy (0.85 F1) on 188 nuclei from three plates kept out of training.",
    stack: "PyTorch, scikit-learn, Grad-CAM",
  },
  {
    name: "GoHarness",
    url: "https://github.com/vector15-05/GoHarness",
    text: "A small coding agent that reads files, writes files and runs shell commands in a loop. Built for a CodeCrafters challenge.",
    stack: "Go",
  },
  {
    name: "Tsuchi",
    url: "https://client-eta-ten-87.vercel.app",
    text: "Tracks airing anime and emails you when a new episode is out.",
    stack: "TypeScript, Next.js, Postgres, BullMQ",
  },
];

export const experience = [
  {
    org: "Voxomos Systems",
    role: "Software Engineering Intern",
    dates: "May – June 2026",
    points: [
      "Built a retrieval-augmented question answering system on Qdrant.",
      "Improved the relevance of results with hybrid search and reranking.",
      "Built the ingestion pipeline: text processing, chunking and embeddings.",
    ],
  },
  {
    org: "WorldQuant BRAIN",
    role: "Quantitative Research Consultant",
    dates: "March – August 2026",
    points: [
      "Developed predictive signals from financial datasets using feature engineering and statistical modelling.",
      "Tuned them for Sharpe ratio while limiting overfitting and turnover. Reached Gold level in April 2026.",
    ],
  },
  {
    org: "Computer Society of India, VIT Vellore",
    role: "Senior Core, Tech",
    dates: "June 2025 – November 2026",
    points: ["Worked on the websites and email services behind the chapter’s events, including Devspace ’26."],
  },
];

export const education = [
  {
    org: "Vellore Institute of Technology",
    detail: "BTech in Computer Science Engineering, specialising in Data Science",
    dates: "July 2024 – present",
  },
  { org: "Delhi Public School Indirapuram", detail: "Class XII, CBSE", dates: "May 2023" },
];

export const certifications = [
  { name: "Supervised Machine Learning: Regression and Classification", org: "Stanford and DeepLearning.AI", dates: "May 2026" },
  { name: "McKinsey Forward Program", org: "McKinsey & Company", dates: "July 2026" },
];

export const skills = [
  { group: "LLMs and agents", items: "RAG, tool calling, evals, structured outputs, QLoRA, LangChain, LangGraph, Gemini API, Ollama" },
  { group: "Machine learning", items: "PyTorch, Unsloth, scikit-learn, pandas, NumPy, CUDA, Grad-CAM" },
  { group: "Languages", items: "Python, TypeScript, JavaScript, Go, C/C++, SQL, Java, MATLAB" },
  { group: "Backend and data", items: "FastAPI, Express, Next.js, Node.js, Bun, PostgreSQL, Redis, BullMQ, Qdrant, MongoDB" },
  { group: "Infrastructure", items: "Docker, AWS (EC2, S3), GitHub Actions, Caddy, Git, Linux" },
];
