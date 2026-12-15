/**
 * skills.js — skills grouped by the kind of work, with links to project examples.
 * Each project ID points to an entry in projects.js.
 */
export const skillGroups = [
  {
    title: 'AI workflows',
    items: [
      'LangGraph',
      'LangChain',
      'Pydantic AI',
      'Claude Agent SDK',
      'MCP',
      'Multi-agent orchestration',
      'RAG',
      'Tool calling',
      'Structured output',
      'Model switching',
      'Human-in-the-loop',
    ],
    projectIds: ['hire-a-mind', 'guildforge', 'elx'],
  },
  {
    title: 'Web apps and APIs',
    items: ['React', 'TypeScript', 'Angular', '.NET Core', 'C#', 'Python', 'FastAPI', 'Authentication', 'CLI tools', 'YAML'],
    projectIds: ['hire-a-mind', 'elx', 'guildforge'],
  },
  {
    title: 'Data and search',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'SQLite',
      'dbt',
      'pgvector',
      'ChromaDB',
      'Search and retrieval',
      'Query tuning',
      'Web scraping',
      'Data cleaning',
    ],
    projectIds: ['elx', 'hire-a-mind', 'pencil'],
  },
  {
    title: 'Cloud and DevOps',
    items: ['AWS (EC2, S3, CloudFront)', 'Terraform', 'Docker', 'CI/CD', 'Shell scripting', 'Observability (SigNoz)', 'Cost tracking'],
    projectIds: ['hire-a-mind', 'elx'],
  },
  {
    title: 'Testing AI answers',
    items: ['Scoring guides', 'Query validation', 'Human review', 'Audit trails', 'Model evaluation', 'pytest', 'TDD'],
    projectIds: ['hire-a-mind', 'guildforge'],
  },
  {
    title: 'Speech and on-device AI',
    items: [
      'Speech recognition',
      'Detecting who spoke',
      'LoRA fine-tuning',
      '4-bit quantization',
      'llama.cpp',
      'MediaPipe',
      'Gemma 3',
      'Small language models',
    ],
    projectIds: ['hire-a-mind', 'pencil'],
  },
];
