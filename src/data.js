export const RESUME_URL = '/Ben_Boby_Software_Engineer.pdf';

export const contact = {
  email: 'mailto:benbobyabraham@gmail.com',
  github: 'https://github.com/benbobyabraham',
  linkedin: 'https://www.linkedin.com/in/ben-boby-3ba0a8144',
};

export const profile = [
  { label: 'Location', value: 'San Francisco, CA' },
  { label: 'Experience', value: '7+ years, 2018 – present' },
  { label: 'Focus', value: 'Agentic systems · Data infrastructure · Edge ML' },
];

export const work = [
  {
    meta: 'FastFlyrr · 2026',
    title: 'GARUDA AI',
    body: 'Multi-agent orchestration platform for autonomous aerial mobility operations.',
    highlight: 'Sub-second incident rerouting.',
    stack: 'LangGraph · CrewAI · MCP · RAG',
  },
  {
    meta: 'Surge Credit · 2026',
    title: 'Liquidation Simulator',
    body: 'Liquidation simulation, EVM transaction reconciliation and on-chain observability on Base.',
    highlight: 'Two critical edge cases caught before mainnet.',
    stack: 'Python · EVM · Base',
  },
  {
    meta: 'UmbrellaAI · 2025',
    title: 'Edge SLM Runtime',
    body: 'Low-latency small language model inference on constrained devices.',
    highlight: '−60% retraining time.',
    stack: 'PyTorch · ONNX · TensorRT',
  },
  {
    meta: 'NTT DATA · 2022–23',
    title: 'Myki Transit Pipeline',
    body: "IoT ingestion for Victoria's transit network.",
    highlight: '20M+ records/day, 99.9% uptime.',
    stack: 'Spark · Kafka · Azure Databricks',
  },
];

// Timeline spans Jan 2018 → Dec 2026. Dates as [year, month (1-12)]; end null = present.
export const TIMELINE_START = 2018;
export const TIMELINE_YEARS = 9;

export const record = [
  { org: 'Transfer X', role: 'Mobile Developer & AI Engineer', start: [2026, 9], end: null },
  { org: 'Surge Credit', role: 'Software Engineer', start: [2026, 6], end: [2026, 9] },
  { org: 'FastFlyrr', role: 'Software Engineer, Agentic AI', start: [2026, 3], end: [2026, 6] },
  { org: 'UmbrellaAI', role: 'Software Engineer, AI/ML', start: [2025, 8], end: [2025, 12] },
  { org: 'Golden Gate University', role: 'Data Analyst, AI/ML', start: [2024, 1], end: [2025, 11] },
  { org: 'NTT DATA', role: 'Senior Software Engineer', start: [2022, 5], end: [2023, 12] },
  { org: 'Tech I.S.', role: 'Senior Data Scientist', start: [2021, 5], end: [2021, 11] },
  { org: 'Thriwe', role: 'Data Scientist', start: [2020, 8], end: [2021, 3] },
  { org: 'K.C. Jacob & Co.', role: 'Database Administrator', start: [2019, 2], end: [2020, 8] },
  { org: 'Vingyan Innovations', role: 'Research Engineer', start: [2018, 8], end: [2019, 2] },
];

export const education = [
  { title: 'M.S. Business Analytics', sub: "Golden Gate University · Dean's List", year: '2025' },
  { title: 'Adv. Certificate, Data Science', sub: 'IIT-B', year: '2023' },
  { title: 'B.Tech Mechatronics & Robotics', sub: 'Hindustan University', year: '2018' },
];

export const honors = [
  { title: 'Student Government President', sub: 'Golden Gate University', year: '2024–25' },
  { title: 'Hackathon Finalist, AI for Social Good', sub: 'Stanford HAI', year: '—' },
  { title: 'Outstanding Volunteer of the Year', sub: 'PMI', year: '2024' },
];
