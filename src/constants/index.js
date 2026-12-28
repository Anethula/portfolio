export const myProjects = [
  {
    "id": 1,
    "title": "CVM4X",
    "description": "A real-time home monitoring platform that turns camera footage into searchable activity, summaries, and prioritized alerts.",
    "subDescription": [
      "Built a Python and Flask backend with Socket.IO event streaming and an OpenCV / YOLOv8 vision pipeline.",
      "Connected Gemini summaries, identity validation, and severity-based email alerts to a browser dashboard.",
      "Integrated Supabase authentication and account-based alert subscriptions, with a Raspberry Pi deployment workflow."
    ],
    "href": "",
    "image": `${import.meta.env.BASE_URL}assets/projects/cvm4x.png`,
    "tags": ["Python", "Flask", "OpenCV", "YOLOv8", "Gemini API", "Supabase"]
  },
  {
    "id": 2,
    "title": "RAISE-26",
    "description": "An NLP research project exploring how AI is portrayed in the news and how those narratives relate to work, society, and everyday life.",
    "subDescription": [
      "Compared sentiment and emotion signals with Hugging Face models, including RoBERTa, DeBERTa, and a custom DeBERTa–BiLSTM model.",
      "Explored topics, narrative framing, and stakeholder perspectives through BERTopic, zero-shot classification, and semantic networks.",
      "Used Mistral-powered agents to generate and discuss possible AI headlines from research, business, and ethics perspectives."
    ],
    "href": "",
    "image": `${import.meta.env.BASE_URL}assets/projects/raise.png`,
    "tags": ["NLP", "Hugging Face", "BERTopic", "DeBERTa", "Mistral"]
  },
  {
    "id": 3,
    "title": "Table-Gen RAG",
    "description": "A clinical reporting tool that uses retrieval-augmented generation to turn study documents into editable table shells.",
    "subDescription": [
      "Extracted and organized trial variables from statistical analysis plans and case report forms.",
      "Used Llama 3.3 through the Groq API to map variables into table templates, with Pandas and CSV preprocessing for structured tables.",
      "Provided a human review interface for refining variables and validating table mappings before export."
    ],
    "href": "https://github.com/Sravya-Pogiri/table_shells",
    "image": `${import.meta.env.BASE_URL}assets/projects/tablerag.png`,
    "tags": ["RAG", "Llama 3.3", "Groq API", "Pandas"]
  },
  {
    "id": 4,
    "title": "FinWise",
    "description": "A personal finance web demo combining goal-based budgeting with an AI assistant for conversational guidance.",
    "subDescription": [
      "Created a TypeScript, HTML, and CSS interface to bring budgeting, transaction breakdowns, and financial goals into one workspace.",
      "Integrated Gemini for personalized budgeting conversations and ElevenLabs for spoken responses and quick summaries.",
      "Designed an assistant users can interact with through text or voice to better understand their finances."
    ],
    "href": "",
    "image": `${import.meta.env.BASE_URL}assets/projects/finwise.png`,
    "tags": ["TypeScript", "Gemini API", "ElevenLabs", "HTML / CSS"]
  },
  {
    "id": 5,
    "title": "Maritime Security & Risk Assessment",
    "description": "A vessel monitoring and risk assessment system that combines movement patterns, vessel identity, and sanctions information in one dashboard.",
    "subDescription": [
      "Built a Python pipeline with Pandas and NumPy to process AIS data and flag unusual vessel movement, GPS spoofing signals, and gaps in tracking.",
      "Combined AIS observations with registry and sanctions data to assess vessel identity risks and produce overall risk scores.",
      "Presented anomaly detections and risk levels through a unified dashboard to support maritime security analysis."
    ],
    "href": "",
    "image": `${import.meta.env.BASE_URL}assets/projects/MaritimeRiskSecurity.png`,
    "tags": ["Python", "Pandas", "NumPy", "Risk analysis"]
  },
  {
    "id": 6,
    "title": "Delivery Truck Damage Detection",
    "description": "A YOLOv8 computer vision system for identifying visible damage in images of Amazon distribution trucks.",
    "subDescription": [
      "Detects vehicle damage such as dents, scratches, and breakage, with bounding boxes and detailed reports.",
      "Supports batch image processing, configurable confidence thresholds, and both command-line and Python API workflows.",
      "Currently focuses on individual images. Before-and-after route comparison has a basic implementation and remains in development."
    ],
    "href": "",
    "image": `${import.meta.env.BASE_URL}assets/projects/CVDamageDetection.png`,
    "tags": ["Python", "YOLOv8", "Computer Vision"]
  }
];

export const email = "arnavnethula@gmail.com";

export const mySocials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/arnav-nethula" },
  { name: "GitHub", href: "https://www.github.com/Anethula" },
  { name: "Devpost", href: "https://devpost.com/arnavnethula" },
  { name: "Email", href: `mailto:${email}` },
];

export const extraExperiences = [
  {
    category: "Agentic AI Developer",
    title: "Rutgers Econ Labs",
    logo: "rel.jpg",
    description: "I build AI agents for the internal AI initiative at Rutgers Economics Labs."
  },
  {
    category: "Tech Chair",
    title: "USACS",
    logo: "usacs.png",
    description: "I lead technical workshops for the Undergraduate Student Alliance of Computer Scientists.",
  },
  {
    category: "Community",
    title: "AI Squads",
    logo: "ai.webp",
    description: "As a teaching assistant, I helped more than 200 students build projects.",
  },
  {
    category: "Tech Chair",
    title: "Rutgers AI Club",
    logo: "raic.jpg",
    description: "I teach club members how to build their own AI projects.",
  },
  {
    category: "Peer Mentor",
    title: "SEED2S",
    logo: "seed2s.png",
    description: "I mentor students interested in careers in data science.",
  },
  {
    category: "Exam Grader / Proctor",
    title: "Rutgers CS",
    logo: "rutgers.svg",
    description: "I grade and proctor exams for Rutgers CS111."
  }
];

export const experiences = [
  {
    title: "Software Engineering Intern",
    job: "AT&T",
    date: "Jun – Aug 2026",
    logo: "att.svg",
    contents: [
      ["Automated Jira ticket creation and routing", "with REST APIs and custom MCP servers."],
      ["Developed agentic AI workflows", "using LLMs and cloud APIs to assess infrastructure and help plan migrations."],
      ["Created Snowflake pipelines and cloud cost models", "for AWS Outposts, Azure, GCP, and other infrastructure sources."],
      ["Tracked EC2 and EBS costs", "with Snowflake tables and ETL jobs I built in AWS Outposts."],
    ],
  },
  {
    title: "AI Intern",
    job: "NeuralSeek",
    date: "Aug – Sep 2025",
    logo: "neuralseek.svg",
    contents: [
      ["Built AI agents and natural language workflows", "on NeuralSeek’s multi-agent platform."],
      ["Connected AI services to enterprise systems", "with serverless integrations using AWS Lambda, API Gateway, and SageMaker."],
      ["Built retrieval and semantic search pipelines", "that used embeddings and REST APIs to connect LLMs to enterprise knowledge."],
      ["Supported software releases", "with GitHub Actions, automated tests, and CI/CD workflows."],
    ],
  },
  {
    title: "Software Engineering / AI Developer",
    job: "IDSWG Oncology Group",
    shortName: "IDSWG",
    date: "May – Sep 2025",
    logo: "idswg.png",
    contents: [
      ["Developed retrieval-augmented document workflows", "using sentence transformers, Ollama, and Mistral models."],
      ["Built a Streamlit dashboard", "on AWS EC2 for document summaries and data visualization."],
      ["Refined PostgreSQL schemas and queries", "to support document retrieval as research datasets grew."],
      ["Contributed to radiology image analysis", "using PyTorch, convolutional neural networks, and ConvNeXt V2, with Pandas for data preparation."],
    ],
  },
];
