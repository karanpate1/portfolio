export type LutMode = 'rec709' | 'raw' | 'noir'

export type VisualKind =
  | 'traffic'
  | 'election'
  | 'rag'
  | 'agent'
  | 'caption'
  | 'deepfake'

export interface ProjectItem {
  id: string
  scene: string
  title: string
  category: string
  summary: string
  zStop: number
  side: 'left' | 'right'
  metric: string
  stack: string[]
  visual: VisualKind
  repoUrl?: string
  architecture: string[]
  challenge: string
}

export interface PipelineStage {
  id: string
  layer: string
  title: string
  tech: string
  detail: string
  metric: string
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-traffic',
    scene: '01',
    title: 'Smart Traffic Control',
    category: 'COMPUTER VISION · REAL-TIME',
    summary:
      'Automated surveillance pipeline using YOLOv8 + DeepSORT to flag wrong-way driving and lane violations in real time.',
    zStop: 1.6,
    side: 'left',
    metric: '30 FPS · YOLOv8 + DeepSORT',
    stack: ['Python', 'YOLOv8', 'DeepSORT', 'OpenCV'],
    visual: 'traffic',
    repoUrl: 'https://github.com/karanpate1/Smart-Traffic-Control-System',
    architecture: [
      'RTSP Frame Ingest',
      'YOLOv8 Vehicle Detection',
      'DeepSORT Multi-Object Tracking',
      'Vector Direction & Violation Flagging',
    ],
    challenge:
      'Maintained stable track IDs across occlusions and low-light intersections while keeping per-frame inference under real-time budgets.',
  },
  {
    id: 'election-monitor',
    scene: '02',
    title: 'Election Monitor',
    category: 'SCALE VISION · 1,000+ STREAMS',
    summary:
      'Mass-scale crowd analysis deployed across 1,000+ live camera feeds for real-time polling anomaly detection.',
    zStop: 2.6,
    side: 'right',
    metric: '1,000+ CAMERAS · VAST.AI',
    stack: ['YOLO', 'Vast.ai', 'OpenCV', 'Python'],
    visual: 'election',
    architecture: [
      'Multi-Stream Ingestion',
      'GPU Worker Pool (Vast.ai)',
      'Crowd Density & Anomaly Scoring',
      'Live Operator Alert Feed',
    ],
    challenge:
      'Orchestrated concurrent video decoding and batched GPU inference across 1,000+ live streams without dropping critical anomaly frames.',
  },
  {
    id: 'cricket-rag',
    scene: '03',
    title: 'Cricket RAG Bot',
    category: 'RAG · VECTOR RETRIEVAL',
    summary:
      'Context-aware LLM assistant built with LangChain & ChromaDB to query historical match data for grounded analytics.',
    zStop: 3.6,
    side: 'left',
    metric: 'LANGCHAIN · CHROMADB',
    stack: ['LangChain', 'ChromaDB', 'Python', 'Embeddings'],
    visual: 'rag',
    repoUrl: 'https://github.com/karanpate1/Cricket-Guru-RAG-Powered-Chatbot-',
    architecture: [
      'Match Stat Chunking',
      'Vector Embedding Index (ChromaDB)',
      'Semantic Top-K Retrieval',
      'Grounded LLM Synthesis',
    ],
    challenge:
      'Prevented statistical hallucinations by constraining generation strictly to retrieved historical scorecard chunks.',
  },
  {
    id: 'mobile-assistant',
    scene: '04',
    title: 'Mobile Assistant AI',
    category: 'AGENTIC · TOOL CALLING',
    summary:
      'Conversational agent utilizing Gemini API Function Calling to fetch live pricing data and structured comparisons.',
    zStop: 4.6,
    side: 'right',
    metric: 'GEMINI FUNCTION CALLING',
    stack: ['Gemini API', 'Function Calling', 'Python', 'NLP'],
    visual: 'agent',
    repoUrl: 'https://github.com/karanpate1/Noob_chatbot-',
    architecture: [
      'Natural Language Intent Parse',
      'Typed Tool Schema Dispatch',
      'Live Pricing API Execution',
      'Structured User Response',
    ],
    challenge:
      'Designed deterministic JSON tool schemas so multi-turn user queries reliably triggered live external price lookups.',
  },
  {
    id: 'video-captioning',
    scene: '05',
    title: 'Video Captioning',
    category: 'MULTIMODAL · SEQ2SEQ',
    summary:
      'CNN-LSTM encoder-decoder architecture trained on MSR-VTT to generate natural language descriptions of video clips.',
    zStop: 5.6,
    side: 'left',
    metric: 'MSR-VTT · CNN-LSTM',
    stack: ['PyTorch', 'CNN', 'LSTM', 'OpenCV'],
    visual: 'caption',
    repoUrl: 'https://github.com/karanpate1/video_captioning',
    architecture: [
      'Temporal Frame Sampling',
      'CNN Spatial Feature Extraction',
      'LSTM Sequence Decoding',
      'Beam-Search Caption Output',
    ],
    challenge:
      'Balanced frame sampling stride against sequence memory so temporal actions translated cleanly into concise natural language.',
  },
  {
    id: 'deepfake-detector',
    scene: '06',
    title: 'Deepfake Detector',
    category: 'FORENSICS · TRANSFORMER',
    summary:
      'Transformer + neural network architecture detecting facial manipulation artifacts across FaceForensics++ datasets.',
    zStop: 6.6,
    side: 'right',
    metric: 'FACEFORENSICS++ · ViT',
    stack: ['Transformers', 'PyTorch', 'Computer Vision', 'Deep Learning'],
    visual: 'deepfake',
    architecture: [
      'Face Alignment & Crop',
      'Patch Tokenization',
      'Transformer Artifact Attention',
      'Real vs. Synthetic Classification',
    ],
    challenge:
      'Captured subtle high-frequency blending seams around facial landmarks that survive video compression.',
  },
]

export const VMUKTI_EXPERIENCE = {
  role: 'AI/ML Developer',
  company: 'VMukti Solutions',
  period: 'MAY 2025 — NOV 2025',
  summary:
    'Architected a real-time surveillance system deployed across 1,000+ cameras using YOLO and Vast.ai. Engineered multi-agent chatbots with Google ADK and automated complex video workflows with PaddleOCR and custom Deep Learning models.',
  stages: [
    {
      id: 'ingest',
      layer: 'LAYER 01',
      title: '1,000+ Camera Stream Ingest',
      tech: 'RTSP · OpenCV · Frame Batching',
      detail:
        'Normalized concurrent live video feeds with adaptive frame-skipping to keep GPU queues saturated without memory spikes.',
      metric: '1,000+ FEEDS',
    },
    {
      id: 'yolo',
      layer: 'LAYER 02',
      title: 'Distributed YOLO Inference',
      tech: 'YOLOv8 · Vast.ai · PyTorch',
      detail:
        'Scaled real-time object and anomaly detection across cloud GPU instances on Vast.ai with low-latency frame dispatch.',
      metric: 'REAL-TIME GPU',
    },
    {
      id: 'ocr',
      layer: 'LAYER 03',
      title: 'Automated Video OCR & DL',
      tech: 'PaddleOCR · Custom Deep Learning',
      detail:
        'Extracted structured text, timestamps, and visual metadata directly from raw surveillance frames to automate downstream workflows.',
      metric: 'PADDLEOCR',
    },
    {
      id: 'adk',
      layer: 'LAYER 04',
      title: 'Multi-Agent Orchestration',
      tech: 'Google ADK · Tool Routing · LLMs',
      detail:
        'Built multi-agent chatbots using Google ADK to query vision events, trigger automated responses, and summarize video incidents.',
      metric: 'GOOGLE ADK',
    },
  ] satisfies PipelineStage[],
}

export const STACK_GROUPS = [
  {
    label: 'VISION & MODELS',
    items: ['PyTorch', 'TensorFlow', 'YOLOv8', 'OpenCV', 'PaddleOCR'],
  },
  {
    label: 'LLMS & AGENTS',
    items: ['Google ADK', 'Transformers', 'LangChain', 'ChromaDB', 'Gemini API'],
  },
  {
    label: 'SYSTEMS & INFRA',
    items: ['Python', 'DeepSORT', 'Vast.ai', 'Git', 'RTSP Pipelines'],
  },
]

export const CONTACT_LINKS = [
  {
    label: 'GITHUB',
    handle: '@karanpate1',
    href: 'https://github.com/karanpate1',
  },
  {
    label: 'LINKEDIN',
    handle: 'karan-patel-aiml',
    href: 'https://linkedin.com/in/karan-patel-aiml',
  },
  {
    label: 'EMAIL',
    handle: 'karanpatel.ai2003@gmail.com',
    href: 'mailto:karanpatel.ai2003@gmail.com',
  },
]
