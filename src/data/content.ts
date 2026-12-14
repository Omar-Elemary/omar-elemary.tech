/**
 * Every piece of copy on the site lives here. Edit this file to update the
 * portfolio; components read from it and never hardcode text.
 */

export const profile = {
  name: 'Omar Elemary',
  role: 'AI & Software Engineer',
  /** Rendered as display type; text inside <em> picks up the accent colour. */
  headline: 'I build AI that plans, acts, and <em>shows its receipts.</em>',
  pitch:
    'Most AI demos answer a question and stop there. I build the other kind: systems that break a goal into steps, call real tools, pull real evidence, and hand you an answer you can trace back to its source.',
  bio: 'Computer Science at Ain Shams University, Cairo. AI Engineer at Finaira.ai on FinTech proofs of concept, AI Research Fellow at the United Nations on climate-finance RAG, software engineer at EgyCon, and internships across AI product work, banking data science, and applied ML.',
  photo: `${import.meta.env.BASE_URL}img/Gemini_Generated_Image_l6fn4el6fn4el6fn-modified.png`,
  photoAlt: 'Portrait of Omar Elemary',
  location: 'Cairo, Egypt',
  email: 'omarelemary99@gmail.com',
  phone: '+20 112 768 3199',
  whatsapp: 'https://wa.me/201127683199',
  github: 'https://github.com/Omar-Elemary',
  linkedin: 'https://www.linkedin.com/in/omar-elemaryy/',
  resume: `${import.meta.env.BASE_URL}Omar-Elemary-Resume.pdf?v=4`,
  availability: 'Open to agentic AI, software engineering, and data science roles',
}

export const navSections = [
  { id: 'education', label: 'Education' },
  { id: 'approach', label: 'Approach' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'credentials', label: 'Certificates' },
  { id: 'extracurricular', label: 'Extracurricular' },
  { id: 'contact', label: 'Contact' },
]

/** Short facts shown as an inline row under the hero. */
export const heroFacts = [
  { value: 'Winner', label: 'NASA Space Apps 2026, Global Nominee' },
  { value: 'Top 5', label: 'worldwide, HERE Geospatial AI Hackathon' },
  { value: '2nd', label: 'IECC Competition, Nile University' },
  { value: 'Finalist', label: 'DevOps Day 2026 Hackathon' },
]

/** The agentic pipeline rendered as a stepper in the Approach section. */
export const pipeline = [
  'Understand intent',
  'Plan',
  'Call tools',
  'Ground in evidence',
  'Validate',
  'Act',
]

export const focusAreas = [
  {
    icon: 'Workflow',
    title: 'Agents that stay on the rails',
    body: 'Specialised agents with explicit state, dependency-aware execution, bounded loops, retries, and a human gate before anything irreversible.',
  },
  {
    icon: 'Search',
    title: 'Retrieval that earns its keep',
    body: 'Retrieval workflows, context engineering, and source-aware output, so the model answers from what it found rather than what it remembers.',
  },
  {
    icon: 'Wrench',
    title: 'Tools, not vibes',
    body: 'Typed tool calls with structured inputs and outputs, real API integration, and a hard line between reasoning and execution.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Built to survive production',
    body: 'Pydantic validation, honest evaluation, observability, cost and latency budgets, and fallbacks that are actually tested.',
  },
]

export const principles = [
  'If an answer cannot point at its evidence, it is a guess wearing a suit.',
  'A bounded loop that fails loudly beats an open loop that fails quietly.',
  'Notebooks are where ideas start, not where they should live.',
  'Evaluate honestly, including the runs that went badly.',
]

export type Experience = {
  role: string
  org: string
  period: string
  /** One-line summary shown before the detail bullets. */
  summary: string
  bullets: string[]
  photo?: string
}

export const experience: Experience[] = [
  {
    role: 'AI Engineer',
    org: 'Finaira.ai — Cairo, Egypt',
    period: 'Oct 2026 — Present',
    summary: 'FinTech proofs of concept: agentic workflows used to test a financial idea before it becomes a product.',
    bullets: [
      'Built FinTech proofs of concept with agentic AI, LLMs, intelligent automation, and tool-using workflows to explore and validate new financial technology solutions.',
      'Conducted AI research and development in Services Engineering on multi-agent systems, LLM orchestration, evaluation, and reliability engineering.',
      'Designed and built end-to-end internal AI products, turning business requirements into working systems across AI engineering, backend development, and LLM integration.',
    ],
  },
  {
    role: 'AI Research Fellow',
    org: 'United Nations — Cairo, Egypt',
    period: 'Jul — Oct 2026',
    summary: 'Led AI fellows on a climate-finance agent that has to cite what it retrieved.',
    bullets: [
      'Led a team of AI fellows developing a Climate Finance RAG Agent.',
      'Built hybrid retrieval with pgvector, BM25, reciprocal rank fusion, and reranking.',
      'Developed multi-agent workflows with LangGraph, memory, tools, and LLM evaluation.',
    ],
  },
  {
    role: 'Software Engineer',
    org: 'EgyCon — Cairo, Egypt',
    period: 'Jun 2026 — Present',
    summary: 'Maps you can actually edit: full-stack spatial tools in a live event product.',
    bullets: [
      'Built full-stack interactive mapping and spatial editing across frontend and backend.',
      'Designed dynamic map creation, editing, and persistence workflows.',
      'Collaborated with software and game-development engineers in a multidisciplinary team.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    org: 'Nile University — Gig Skill Boost',
    period: 'Mar — Jun 2026',
    summary: 'A six-month software engineering track: React Native, a real team codebase, and shipping screens.',
    bullets: [
      'Completed the Gig Skill Boost programme at Nile University, focused on mobile development with React Native.',
      'Built and shipped mobile features in a team codebase: screens, navigation, and product behaviour.',
      'Worked through the software engineering loop — not just a tutorial app, a programme you have to finish.',
      'Also took the entrepreneurship and freelance tracks that sit beside the technical work.',
    ],
  },
  {
    role: 'Computer Vision Trainee',
    org: 'Orange Digital Center Egypt',
    period: 'Jan — Feb 2026',
    summary: 'Teaching a model to see: images in, a label you can defend out.',
    bullets: [
      'Intensive computer vision training covering image processing, CNNs, and transfer learning.',
      'Built and evaluated classification models on real image datasets rather than toy demos.',
      'Practiced the full loop: preprocessing, training, evaluation, and a demo you can click.',
    ],
  },
  {
    role: 'HCIA-AI Certification Program',
    org: 'NTI × Huawei Egyptian Talents Academy',
    period: 'Nov 2025 — Jan 2026',
    summary: 'Eighty hours of applied AI, a 95% score, and a graduation project that had to hold up.',
    bullets: [
      'Completed the 80-hour HCIA-AI programme covering machine learning, deep learning, and applied AI.',
      'Scored 95% on the certification assessment.',
      'Built a deep-learning network intrusion detector on CICIDS2017 as the graduation project.',
      'Covered the full loop: data prep, training, evaluation, and presenting the system.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'Hams.ai — Jeddah, Saudi Arabia',
    period: 'Aug — Nov 2025',
    summary: 'Sat between the business and the model, turning fuzzy asks into buildable AI requirements.',
    bullets: [
      'Worked with cross-functional teams to gather requirements and find where AI actually earned its place.',
      'Analysed business and operational data to support product strategy and decision-making.',
      'Built interactive dashboards and automated reports in Python and Power BI to track KPIs.',
      'Dug into user behaviour and business trends to surface insights stakeholders could act on.',
      'Documented business processes, AI workflows, and technical requirements for the dev team.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'Commercial International Bank (CIB)',
    period: 'Jul — Aug 2025',
    summary: 'Real financial data, real constraints, and models that had to justify themselves.',
    bullets: [
      'Collected, cleaned, and analysed financial and customer datasets with Python and SQL.',
      'Ran exploratory analysis, preprocessing, and feature engineering to get data model-ready, including customer segmentation.',
      'Explored customer behaviour and business trends through visualisation and statistical analysis.',
      'Built predictive models in Scikit-learn to support decision-making.',
      'Shipped interactive Tableau dashboards so the findings outlived the notebook.',
    ],
  },
  {
    role: 'Advanced Applied AI Trainee',
    org: 'Information Technology Institute (ITI)',
    period: '2026',
    summary: 'An intensive sprint from model training through to a deployed endpoint.',
    bullets: [
      'Built solutions using LLMs, AI agents, NLP, computer vision, and RAG.',
      'Developed models and applications with PyTorch, TensorFlow, and FastAPI.',
      'Took AI applications end to end: preprocessing, training, evaluation, and deployment.',
    ],
  },
  {
    role: 'IoT Trainee',
    org: 'National Telecommunication Institute (NTI)',
    period: 'Jun — Aug 2025',
    summary: 'Where the data comes from a sensor instead of a CSV.',
    bullets: [
      'Built IoT applications involving sensors, embedded systems, and real-time acquisition.',
      'Analysed sensor data in Python to monitor system performance and spot operational trends.',
      'Applied analytics to optimise IoT workflows for smart city use cases.',
    ],
  },
  {
    role: 'Data Analyst Trainee',
    org: 'Digital Egypt Pioneers Initiative (DEPI)',
    period: 'May — Nov 2024',
    summary: 'The foundation: SQL, statistics, and learning to make a chart say something.',
    bullets: [
      'Applied SQL and Python for data cleaning, exploratory analysis, and statistics.',
      'Performed exploratory analysis, feature engineering, and predictive modelling on real datasets.',
      'Built Tableau dashboards to communicate business insight clearly.',
    ],
  },
  {
    role: 'Data Analytics Bootcamp',
    org: 'EYouth',
    period: 'Feb — May 2025',
    summary: 'A structured pass through analytics: clean the table, then make the chart argue.',
    bullets: [
      'Completed a data analytics bootcamp covering SQL, Python, and visualisation.',
      'Practiced cleaning, exploratory analysis, and dashboarding on business datasets.',
    ],
  },
  {
    role: 'Incubated Entrepreneur',
    org: 'RFT Program — Plan International',
    period: 'Jun — Aug 2025',
    summary: 'An incubation track beside the engineering: idea, customer, and how you ship.',
    bullets: [
      'Completed the incubated entrepreneur track with Plan International.',
      'Worked the product and venture loop alongside the technical build.',
    ],
  },
  {
    role: 'Creativity and Innovation in Entrepreneurship Scholar',
    org: 'UNESCO',
    period: 'Apr — Jul 2025',
    summary: 'A scholarship track on turning a technical idea into something someone would fund.',
    bullets: [
      'Completed the UNESCO scholarship on creativity and innovation in entrepreneurship.',
    ],
  },
  {
    role: 'InnovEgypt Program',
    org: 'TIEC & ITIDA',
    period: 'Aug 2025',
    summary: 'Innovation in business: the non-code half of getting a product out the door.',
    bullets: [
      'Completed the InnovEgypt programme on innovation and business with TIEC and ITIDA.',
    ],
  },
]

export const projectTags = [
  'Agentic AI',
  'Machine learning',
  'Computer vision',
  'Backend',
  'Web',
  'Mobile',
] as const

export type ProjectTag = (typeof projectTags)[number]

export type Project = {
  name: string
  year: string
  tagline: string
  description: string
  stack: string[]
  tags: ProjectTag[]
  url?: string
  liveUrl?: string
  image?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'B2D',
    year: '2026',
    tagline: 'A business idea in, a buildable system out',
    description:
      'A multi-agent system that takes a business idea and returns validated requirements, architecture, a database schema, an API, and DevOps artifacts. Structured schemas, bounded review loops, telemetry, persistence, live SSE progress, and hermetic tests.',
    stack: ['Python', 'FastAPI', 'Pydantic', 'Docker', 'SQLite', 'LLM APIs'],
    tags: ['Agentic AI', 'Backend'],
    url: 'https://github.com/Omar-Elemary/B2D-agentic-ai',
    featured: true,
  },
  {
    name: 'EventOS',
    year: '2026',
    tagline: 'Agents plan the event; Python decides when they run',
    description:
      'Solo-built end to end. A multi-agent event planner with a policy layer in front of the graph. The LLM interprets messy briefs; Python owns ASK / CONFIRM / RUN / DECIDE so agents cannot fire until you hit proceed. Venue, vendor, budget, schedule, logistics, and a critic loop, plus what-if simulation on a copy of the plan.',
    stack: ['Python', 'LangGraph', 'FastAPI', 'React', 'SQLAlchemy'],
    tags: ['Agentic AI', 'Backend', 'Web'],
    url: 'https://github.com/Omar-Elemary/EventOS',
    liveUrl: 'https://eventos-one-lilac.vercel.app',
    featured: true,
  },
  {
    name: 'Argus',
    year: '2026',
    tagline: 'Blockchain forensics that cite their sources',
    description:
      'Solo-built end to end. A read-only investigation pipeline that pulls Ethereum data, analyses wallet activity, and writes deliberately cautious reports where every finding points at a concrete evidence record. No confident nonsense.',
    stack: ['Python', 'LangGraph', 'Web3.py', 'FastAPI', 'pytest'],
    tags: ['Agentic AI', 'Backend'],
    url: 'https://github.com/Omar-Elemary/Argus',
    featured: true,
  },
  {
    name: 'FixIt',
    year: '2026',
    tagline: 'Appliance diagnosis that has to show its homework',
    description:
      'Solo-built end to end. A bilingual Arabic/English AI repair assistant for household appliances: symptoms and photos in, a cited diagnosis out. Computer vision on the unit, display, error code, or damage, fused with RAG over manuals. Ranked causes, confidence, and safety checks — repair steps only when evidence supports them and the risk is low.',
    stack: ['Python', 'TypeScript', 'Computer vision', 'RAG', 'FastAPI', 'Docker'],
    tags: ['Agentic AI', 'Computer vision', 'Backend'],
    url: 'https://github.com/Omar-Elemary/fixit',
    featured: true,
  },
  {
    name: 'Fellows',
    year: '2026',
    tagline: 'Hire AI employees into a real company OS',
    description:
      'Solo-built end to end. An AI company operating system: found a company, hire AI employees, give them roles, tools, permissions, and work. LangGraph runs plan, delegate, execute, review with budgets and permissions enforced in code. A 3D office only plays what the backend actually did — if nobody worked, the floor stays quiet.',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Redis', 'LangGraph', 'TypeScript'],
    tags: ['Agentic AI', 'Backend', 'Web'],
    url: 'https://github.com/Omar-Elemary/Fellows',
    featured: true,
  },
  {
    name: 'Climate Finance AI Agent',
    year: '2026',
    tagline: 'Climate answers argued by specialists, not one voice',
    description:
      'A grounded climate-finance system built week by week: hybrid RAG over IPCC and related sources, a persona-agnostic agent with tools and memory, then a multi-agent discussion graph with opinion and agreement analytics instead of a single smoothed answer.',
    stack: ['Python', 'pgvector', 'BM25', 'LangGraph', 'Gemini'],
    tags: ['Agentic AI', 'Backend'],
    url: 'https://github.com/Omar-Elemary/climate-finance-ai-agent',
    featured: true,
  },
  {
    name: 'Esteshary AI',
    year: '2026',
    tagline: 'Egyptian law answers that refuse to invent articles',
    description:
      'A bilingual Arabic/English RAG assistant for Egyptian employment law. Article-aware chunking, deterministic citations from Chroma metadata, and a non-generative validator that returns a canonical not-found instead of hallucinating statutes.',
    stack: ['Python', 'FastAPI', 'ChromaDB', 'Streamlit', 'Groq'],
    tags: ['Agentic AI', 'Backend'],
    url: 'https://github.com/Omar-Elemary/Esteshary-AI',
  },
  {
    name: 'Cerebra AI',
    year: '2026',
    tagline: 'An assistant that keeps the thread',
    description:
      'A conversational assistant built on LLMs, NLP, and FastAPI, focused on holding context across a real-time conversation instead of treating every message as the first one.',
    stack: ['Python', 'LLMs', 'NLP', 'FastAPI'],
    tags: ['Agentic AI', 'Backend'],
    featured: true,
  },
  {
    name: 'Network Intrusion Detector',
    year: '2026',
    tagline: 'Catching attacks in traffic that is 99% ordinary',
    description:
      'A deep-learning intrusion detection system on CICIDS2017: 10 attack types across 2.2M+ network records. The interesting part is not the network, it is the class imbalance: SMOTE, feature selection, calibration, and per-class evaluation so rare attacks do not get averaged away.',
    stack: ['TensorFlow', 'Scikit-learn', 'SMOTE', 'Jupyter'],
    tags: ['Machine learning'],
    url: 'https://github.com/Omar-Elemary/-HCIA-AI-NTI-Huawei-Graduation-Project-Network-Cyberattack-Ai-intrusion-Detector',
  },
  {
    name: 'Credit Risk Prediction',
    year: '2026',
    tagline: 'Eight models, one honest comparison',
    description:
      'An end-to-end credit risk pipeline: exploratory analysis, preprocessing, feature engineering, cross-validation, and a like-for-like comparison across eight-plus classifiers rather than cherry-picking a winner.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost'],
    tags: ['Machine learning'],
    url: 'https://github.com/Omar-Elemary/Credit-Risk-Prediction',
  },
  {
    name: 'EuroSat Land Use',
    year: '2026',
    tagline: 'Reading land use from orbit',
    description:
      'ResNet50 transfer learning for ten-class satellite land-use classification, with stratified train, validation, and test splits, deployed as a Streamlit app you can actually click.',
    stack: ['TensorFlow', 'ResNet50', 'Streamlit'],
    tags: ['Computer vision', 'Machine learning'],
    url: 'https://github.com/Omar-Elemary/Deep-learning-EuroSat-Land-Use-Classification',
  },
  {
    name: 'YallaPadel',
    year: '2026',
    tagline: 'Book a court without the group chat',
    description:
      'A court-booking prototype from a build-a-thon: find a slot, lock it, pay, show up. Dark UI, live availability, and a booking flow built under a time box.',
    stack: ['TypeScript', 'React', 'Web'],
    tags: ['Web', 'Backend'],
    url: 'https://github.com/Omar-Elemary/yallaPadel',
    liveUrl: 'https://yalla-padel-ashen.vercel.app',
  },
  {
    name: 'Music Player',
    year: '2025',
    tagline: 'Shipping features on someone else’s codebase',
    description:
      'A React Native team project where the work was collaboration: merged pull requests covering playlists, sorting, liked songs, and a set of behaviour fixes.',
    stack: ['React Native', 'TypeScript', 'Expo'],
    tags: ['Mobile'],
    url: 'https://github.com/Radwa85/Music-Player',
  },
]

export type SkillGroup = {
  area: string
  icon: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    area: 'Agentic AI and RAG',
    icon: 'Bot',
    items: [
      'LangGraph',
      'LangChain',
      'CrewAI',
      'Google ADK',
      'Multi-agent systems',
      'RAG',
      'MCP',
      'Tool calling',
      'LLM orchestration',
      'Retrieval workflows',
      'Context engineering',
      'Evidence grounding',
      'Structured outputs',
      'Agent memory',
      'Human-in-the-loop',
    ],
  },
  {
    area: 'Machine learning and data science',
    icon: 'BrainCircuit',
    items: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'TensorFlow',
      'PyTorch',
      'XGBoost',
      'Deep learning',
      'Computer vision',
      'NLP',
      'Feature engineering',
      'Cross-validation',
    ],
  },
  {
    area: 'LLM engineering',
    icon: 'Sparkles',
    items: [
      'LLMs',
      'Prompt engineering',
      'Grounded generation',
      'Output validation',
      'Provider abstraction',
      'Embeddings',
      'Vector search',
      'Hybrid search',
      'Reranking',
      'pgvector',
      'ChromaDB',
      'Evaluation',
      'Guardrails',
    ],
  },
  {
    area: 'Backend and APIs',
    icon: 'Server',
    items: [
      'FastAPI',
      'Pydantic',
      'PostgreSQL',
      'Node.js',
      'Express',
      'REST',
      'Web3.py',
      'JSON-RPC',
      'SSE',
      'pytest',
    ],
  },
  {
    area: 'Data and BI',
    icon: 'BarChart3',
    items: [
      'SQL',
      'MySQL',
      'SQLite',
      'Firebase',
      'Power BI',
      'Tableau',
      'Matplotlib',
      'Seaborn',
      'Streamlit',
    ],
  },
  {
    area: 'Data acquisition',
    icon: 'Download',
    items: ['Beautiful Soup', 'Scrapy', 'Selenium', 'Web scraping', 'Data cleaning', 'EDA'],
  },
  {
    area: 'Web and mobile',
    icon: 'Smartphone',
    items: ['JavaScript', 'TypeScript', 'React', 'React Native', 'Expo', 'Flutter', 'Dart'],
  },
  {
    area: 'Foundations',
    icon: 'Code2',
    items: ['Java', 'C', 'C++', 'OOP', 'Data structures', 'Algorithms', 'Database design'],
  },
  {
    area: 'DevOps and platforms',
    icon: 'Container',
    items: ['Git', 'GitHub Actions', 'Docker', 'CI/CD', 'Azure', 'GCP', 'Linux', 'MLflow', 'DVC', 'Hugging Face Spaces', 'Model serving', 'Jupyter'],
  },
  {
    area: 'Geospatial and IoT',
    icon: 'Satellite',
    items: ['QGIS', 'Shapely', 'Spatial analysis', 'IoT systems', 'Sensors', 'Microcontrollers'],
  },
]

export const education = {
  degree: 'B.Sc. Computer Science',
  school: 'Ain Shams University',
  period: '2023 — 2027',
  gpa: '3.0',
  coursework:
    'Data structures, algorithms, database systems, statistics, business analytics, data mining, machine learning, linear algebra, cryptography, abstract algebra, number theory.',
}

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.split('/').map(encodeURIComponent).join('/')}`

export type Leadership = {
  role: string
  org: string
  period: string
  bullets: string[]
}

export const leadership: Leadership[] = [
  {
    role: 'Founder & Team Captain',
    org: 'Dijkstra Crew',
    period: '2025 — Present',
    bullets: [
      'Founded and lead Dijkstra Crew, a multidisciplinary engineering team building AI and software for hackathons and international competitions.',
      'Head-hunted technical talent across developers, AI engineers, and specialists with complementary skills.',
      'Led the team across 10+ hackathons and international competitions: formation, technical direction, project strategy, and execution.',
    ],
  },
  {
    role: 'Employer Relations Team Leader',
    org: "ASU Career Center, Career EXPO '26",
    period: '2026',
    bullets: [
      'Ran employer relations for 100+ companies and led a team of 150+ volunteers.',
      'Designed and delivered training and simulation workshops on employer relations and event operations.',
      'Kept logistics moving between employers, volunteers, and organisers.',
    ],
  },
  {
    role: 'Head of Data Management and HR Lead',
    org: 'Youth Leading Youth',
    period: 'Jul 2023 — Aug 2025',
    bullets: [
      'Led the data and HR teams across organisational operations.',
      'Automated reporting workflows and built Python and Power BI dashboards for decisions that were being made on gut feel.',
      'Mentored 100+ organisers and trained 60+ HR members.',
    ],
  },
]

export type PhotoSlide = {
  src: string
  label: string
  fit?: 'cover' | 'contain'
}

const asSlides = (folder: string, files: string[], fit?: PhotoSlide['fit']): PhotoSlide[] =>
  files.map((file) => ({
    src: asset(`${folder}/${file}`),
    label: file,
    ...(fit ? { fit } : {}),
  }))

/** Training and internship stills for the Work section strip. */
export const eventSlides: PhotoSlide[] = asSlides('photos/Trainings And internships', [
  'here-event.jpg',
  '1.jpg',
  'egbank.jpg',
  '3.jpg',
  'asdfasfasda.jpg',
  'FAD08228.jpg',
  'nti-huawei-lab.jpg',
  'nti-event.jpg',
  'gig-program.jpg',
  'safddasfwwa.jpg',
  'IMG-20250802-WA0015.jpg',
  'IMG-20251016-WA0124.jpg',
  'photo_5771578994150018998_y.jpg',
  '1786890622689.jpg',
  'dev-days-egypt.jpg',
  'finaira-team.jpg',
  'nasa-space-apps-award.jpg',
  'nasa-space-apps-team.jpg',
])

/** Extracurricular stills for the leadership section strip. */
export const extracurricularSlides: PhotoSlide[] = asSlides('photos/Extracurricular activites', [
  'career-center.jpg',
  'yly-team.jpg',
  '20250504_160919.jpg',
  'IMG_20240413_105630_501.jpg',
  '5963022355300814137.jpg',
  '5963022355300814138.jpg',
  '5963022355300814135.jpg',
  'IMG_20240513_093850.jpg',
])

/** Certificates only — images in the strip, no captions or write-ups. */
export const certificateSlides: PhotoSlide[] = asSlides(
  'credentials',
  [
    'iti-ai-ml-foundations-2.jpg',
    'qubeterra-agentic-ai-agents.jpg',
    'here-hackathon.jpg',
    'unesco-educuality.jpg',
    'Depi.png',
    'depi technical english.png',
    'nti-huawei-ai.png',
    'nti-iot.jpg',
    'cib-green-leap.jpg',
    'Orange Computer Vision.png',
    'GiG mobile devlopment.png',
    'GiG entrprneurship.png',
    'gig freelance.png',
    'Tiec Innovation in Business.png',
    'PMI.png',
  ],
  'contain',
)

export const contact = {
  headline: 'Got a system that needs to <em>think for itself?</em>',
  body: 'I am open to agentic AI, software engineering, machine learning, and data science roles, and always up for collaborating on open-source agentic AI, RAG, and MLOps work. The fastest way to reach me is WhatsApp.',
}

/**
 * Copy used only when the comic style is active. Everything here is additive,
 * so the editorial version never renders it.
 */
export const comic = {
  issue: 'Issue #1',
  coverLine: 'The Origin Story',
  kicker: 'Meet your friendly neighbourhood AI engineer',
  /** Speech balloon beside the hero portrait. */
  heroBubble: 'Every demo can answer a question. Mine finish the job.',
  heroSfx: 'THWIP!',
  /** Caption box under the hero, in classic narration voice. */
  heroCaption:
    'Cairo, Egypt. While the city sleeps, a Computer Science undergraduate teaches machines to plan, act, and cite their sources...',
  /** Sound effect stamped on each section header, keyed by section id. */
  sectionSfx: {
    education: 'SNAP!',
    approach: 'ZAP!',
    work: 'BAM!',
    projects: 'KAPOW!',
    toolkit: 'WHAM!',
    credentials: 'BOOM!',
    extracurricular: 'POW!',
    contact: 'RING!',
  } as Record<string, string>,
  /** Narration captions per section, comic mode only. */
  sectionCaption: {
    education: 'The school years.',
    approach: 'Meanwhile, inside the machine...',
    work: 'Five origin stories, five very messy datasets.',
    projects: 'The case files.',
    toolkit: 'The utility belt.',
    credentials: 'The paper trail.',
    extracurricular: 'The team-up issues.',
  } as Record<string, string>,
  contactBubble: 'Send a signal. I answer faster than you would expect.',
  toBeContinued: 'To be continued...',
}
