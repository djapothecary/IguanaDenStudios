// All of the site's wording lives here, so copy can change without touching layout.

export const links = {
  email: 'mailto:djapothecary@gmail.com',
  github: 'https://github.com/djapothecary',
  linkedin: 'https://www.linkedin.com/in/david-waidmann-ab065a93',
  reason: 'https://github.com/djapothecary/ReasonMCP',
}

export interface Project {
  name: string
  summary: string
  stack: string
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'The Refinery and PawsPals',
    summary:
      'The Refinery is a set of headless .NET libraries for social apps: accounts, messaging, local AI chat, and a matcher built on the 37% optimal-stopping rule. PawsPals, an app for dog owners, is built on it and adds its own pet profiles. Both are works in progress.',
    stack: 'C#, .NET, EF Core, NetTopologySuite, React',
    links: [
      { label: 'Refinery code', href: 'https://github.com/djapothecary/Refinery' },
      { label: 'PawsPals code', href: 'https://github.com/djapothecary/PawsPals' },
    ],
  },
  {
    name: 'Agentic procure-to-pay sandbox',
    summary:
      'A controlled way to compare AI coding tools. Each tool starts from the same clean Minimal API scaffold and works on its own branch, so the difference between GitHub Copilot and ReasonMCP is a diff you can read.',
    stack: 'C#, Minimal APIs, EF Core',
    links: [
      { label: 'Sandbox code', href: 'https://github.com/djapothecary/Agentic-P2P-API-Sandbox' },
    ],
  },
]

export interface Job {
  company: string
  role: string
  dates: string
  points: string[]
}

export const jobs: Job[] = [
  {
    company: 'Iguana Den Studios',
    role: 'Principal AI Architect and Founder',
    dates: '2015 – Present',
    points: [
      'Built and open-sourced ReasonMCP, a multi-agent MCP server in .NET that runs on local models.',
      'Built The Refinery, a set of reusable .NET libraries for social apps, and PawsPals on top of it.',
    ],
  },
  {
    company: 'M’Eat Up Inc.',
    role: 'Forward Deployed Engineer, contract',
    dates: 'Jan – Apr 2026',
    points: [
      'Led the rewrite of a Node.js prototype into a .NET 10 platform on a fixed three-month term.',
      'Built a real-time SignalR assistant that helps groups agree on where to eat.',
      'Handed over a CI/CD-ready codebase with JWT and OIDC authentication to the in-house team.',
    ],
  },
  {
    company: 'Glumac',
    role: 'Senior Software Engineer',
    dates: '2024 – 2025',
    points: [
      'Took AI agents from prototype to production in under a quarter, cutting manual processing time by 30%.',
      'Designed a distributed file index for 24 offices that removed 5 TB of duplicate data.',
      'Led a phased move from a legacy ASP interface to React and .NET Core.',
    ],
  },
  {
    company: 'Sandia National Laboratories',
    role: 'Senior Software Developer',
    dates: '2021 – 2024',
    points: [
      'Strengthened internal authentication with Microsoft Entra ID and OIDC under federal compliance rules.',
      'Migrated more than 10,000 lines of Web Forms to ASP.NET Core MVC with zero downtime.',
      'Designed a pilot that moved SOAP product-data interfaces to REST APIs.',
    ],
  },
  {
    company: 'Doxcelerate',
    role: 'Senior Software Developer',
    dates: '2020 – 2021',
    points: [
      'Designed large-scale document indexing and search on Apache Solr for government clients.',
      'Introduced automated testing and structured code review across product teams.',
    ],
  },
  {
    company: 'Frontier Airlines',
    role: 'Lead Software Developer',
    dates: '2015 – 2020',
    points: [
      'Led the rental car product and automated the intake of seasonal route data.',
      'Served as lead accessibility architect, running WCAG 2.1 audits that influenced the corporate brand.',
    ],
  },
  {
    company: 'Earlier roles',
    role: 'Archway Technologies, Kaiser Permanente, ChannelInsight, Echostar',
    dates: '2006 – 2014',
    points: ['Full-stack .NET and database work in healthcare, telecom and logistics.'],
  },
]

export const skills = [
  { area: 'Backend', items: 'C#, .NET 10, ASP.NET Core, microservices, Dapper, Python, TypeScript' },
  { area: 'AI', items: 'Semantic Kernel, Model Context Protocol, RAG, Roslyn, Azure OpenAI, Ollama, ONNX' },
  { area: 'Data', items: 'SQL Server, PostgreSQL, SQLite and sqlite-vec, Redis, NetTopologySuite' },
  { area: 'Cloud', items: 'Azure App Services, AKS, AWS, Docker, GitHub Actions, OpenTelemetry' },
  { area: 'Identity', items: 'Microsoft Entra ID, OIDC, JWT' },
  { area: 'Frontend', items: 'React 19, TypeScript, backend-for-frontend, WCAG 2.1' },
]
