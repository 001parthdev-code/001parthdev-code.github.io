export const portfolio = {
  identity: {
    name: "Parth Sharma",
    disciplines: ["AI Systems", "LLMs", "AI Security"],
    headline: "I BUILD TO UNDERSTAND.",
    description:
      "I'm a sophomore learning AI engineering by building systems, breaking things, and understanding how they work from the inside.",
  },

  currently: {
    building: {
      title: "CLRS-LLM & SWAR",
      description:
        "Building two systems while developing a deeper understanding of LLMs, agents, and AI engineering.",
    },

    learning: {
      title: "AI Agents & Security",
      description:
        "Learning agent architectures and computer networking while building stronger foundations in AI security.",
    },

    exploring: {
      title: "Startups & Builders",
      description:
        "Exploring startups and looking for ambitious builders to learn from, work with, and collaborate with.",
    },
  },

  capabilities: [
    {
      number: "01",
      title: "Build AI Systems",
      description:
        "I learn AI engineering by building complete systems around models, tools, APIs, memory, and interfaces.",
    },
    {
      number: "02",
      title: "Understand LLMs",
      description:
        "I'm learning language models from both directions: building them from first principles and engineering applications around them.",
    },
    {
      number: "03",
      title: "Explore AI Security",
      description:
        "I'm developing my security foundations through networking, adversarial AI, prompt injection, and understanding how intelligent systems fail.",
    },
  ],

  projects: [
  {
    id: "swar",
    number: "01",
    name: "SWAR",
    status: "IN DEVELOPMENT",
    category: "PERSONAL INTELLIGENT SYSTEM",
    description:
      "A long-term personal intelligent computing system designed to progressively understand its user, maintain persistent context and memory, reason about situations, and eventually act within the user's digital environment.",
    github:
      "https://github.com/001parthdev-code/SWAR",

    details: {
      thesis:
        "Build a personal-first intelligent system around one individual rather than another generic assistant.",

      overview:
        "SWAR is being built incrementally from first principles. Its subsystems are deliberately isolated so identity, storage, interaction, intelligence, memory, reasoning, and action can evolve independently as the problem becomes better understood.",

      focus:
        "The current focus is functionality and understanding: first develop useful capabilities, then build the understanding layer that determines what the user means and which capability should be invoked.",

      principles: [
        "Personal-first",
        "Private-by-default",
        "Modular",
        "Local-first where practical",
        "First-principles engineering",
        "Iterative development",
        "Technology-agnostic",
        "No predetermined final architecture",
      ],

      architecture: [
        "Communication",
        "Understanding",
        "Context + Memory",
        "Reasoning / Decision",
        "Action",
        "Experience",
        "Memory",
      ],
    },
  },

  {
    id: "clrs-llm",
    number: "02",
    name: "CLRS-LLM",
    status: "IN DEVELOPMENT",
    category: "LANGUAGE MODEL / FROM SCRATCH",
    description:
      "A from-scratch language model trained on Introduction to Algorithms, built to understand every stage of the LLM pipeline from raw documents and tokenization to Transformers and autoregressive generation.",
    github:
      "https://github.com/001parthdev-code/clrs-llm",

    details: {
      thesis:
        "Understand language models by implementing the complete pipeline instead of hiding the important machinery behind prebuilt abstractions.",

      overview:
        "CLRS-LLM converts the technical content of Introduction to Algorithms into a structured training corpus and progressively implements the tokenizer, training data pipeline, Transformer, optimization, and generation system from scratch.",

      pipeline: [
        "PDF",
        "Text extraction",
        "Corpus profiling",
        "Cleaning + normalization",
        "Semantic section extraction",
        "Custom BPE tokenizer",
        "Token IDs",
        "Training sequences",
        "Transformer",
        "Language model",
      ],

      metrics: [
        {
          value: "135",
          label: "Algorithm sections",
        },
        {
          value: "8,192",
          label: "Learned BPE tokens",
        },
        {
          value: "8,077",
          label: "BPE merge rules",
        },
        {
          value: "8,196",
          label: "Total tokenizer ID space",
        },
      ],

      currentStage:
        "The tokenizer is implemented and validated with reversible encode/decode round-trip tests. The next stage is constructing causal language-modeling sequences and implementing the Transformer architecture.",
    },
  },
],

stack: [
  {
    category: "Languages",
    items: [
      { name: "Python", status: "CORE" },
      { name: "C++", status: "CORE" },
    ],
  },

  {
    category: "AI / ML",
    items: [
      { name: "PyTorch", status: "WORKING" },
      { name: "NumPy", status: "WORKING" },
      { name: "scikit-learn", status: "WORKING" },
      { name: "LLMs", status: "WORKING" },
      { name: "Tokenization / BPE", status: "WORKING" },
    ],
  },

  {
    category: "Backend / Data",
    items: [
      { name: "FastAPI", status: "WORKING" },
      { name: "SQLite", status: "WORKING" },
      { name: "REST APIs", status: "WORKING" },
    ],
  },

  {
    category: "Security / Foundations",
    items: [
      { name: "AI Security", status: "LEARNING" },
      { name: "Computer Networking", status: "LEARNING" },
      {
        name: "Prompt Injection / Adversarial AI",
        status: "EXPLORING",
      },
    ],
  },

  {
    category: "Tools / Systems",
    items: [
      { name: "Git", status: "WORKING" },
      { name: "GitHub", status: "WORKING" },
      { name: "Linux", status: "WORKING" },
      { name: "VS Code", status: "WORKING" },
    ],
  },
],

  social: {
    github: "https://github.com/001parthdev-code",
    linkedin: "https://www.linkedin.com/in/parth-sharma-21b6a3376",
    email: "001.parth.dev@gmail.com",
  },
} as const;