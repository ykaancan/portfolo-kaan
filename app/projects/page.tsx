import Link from 'next/link';
import { Container } from '@/components/container';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects — Kaan Can Yıldırım',
  description:
    'Case studies of production systems: LLM orchestration, retrieval-augmented generation, real-time market data, full-stack fintech platforms, and distributed backend infrastructure.',
};

type Group = 'flagship' | 'client' | 'more';

type Project = {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  group: Group;
};

const projects: Project[] = [
  {
    title: 'Earnings-Intelligence Platform',
    slug: 'earnings-platform',
    description:
      'End-to-end LLM system that turns earnings press releases and live calls into analyst-ready reports, with multi-provider orchestration and real-time transcription.',
    tags: ['Python', 'Multi-LLM', 'Speech-to-Text', 'Real-time'],
    metrics: [
      { label: 'Providers', value: 'Claude · OpenAI · Gemini' },
      { label: 'Coverage', value: 'Hundreds' },
      { label: 'Latency', value: 'Real-time' },
    ],
    group: 'flagship',
  },
  {
    title: 'Merger Agreement Analyzer',
    slug: 'merger-agreement-analyzer',
    description:
      'LLM-powered analyzer for SEC merger filings that answers a standardized set of deal-risk questions, using RAG for long documents and robust structured output.',
    tags: ['Python', 'Claude', 'RAG', 'SEC EDGAR'],
    metrics: [
      { label: 'Formats', value: 'HTML · PDF · JSON' },
      { label: 'Per filing', value: '~2 min' },
      { label: 'Questions', value: '20+' },
    ],
    group: 'flagship',
  },
  {
    title: 'Hedge-Fund Admin & Investor Portal',
    slug: 'fintech-admin-dashboard',
    description:
      'Full-stack fintech platform for a hedge-fund client: multi-role access, portfolio and transaction management, an investor self-service area, and an auditable withdrawal-approval workflow. Built and deployed end to end.',
    tags: ['Spring Boot', 'React', 'PostgreSQL', 'JWT / RBAC'],
    metrics: [
      { label: 'Roles', value: 'Admin · PM · Investor' },
      { label: 'Stack', value: 'Spring + React' },
      { label: 'Status', value: 'Live' },
    ],
    group: 'client',
  },
  {
    title: 'DGN Yapı — Real-Estate Website',
    slug: 'dgn-yapi',
    description:
      'Multilingual (TR/EN) marketing site for a real-estate developer: project showcases with 3D renders, floor plans, construction galleries, an interactive map, and an inquiry flow.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'i18n'],
    metrics: [
      { label: 'Languages', value: 'TR · EN' },
      { label: 'Framework', value: 'Next.js 16' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    group: 'client',
  },
  {
    title: 'Real-Time Price Alerts',
    slug: 'price-alerts-monitor',
    description:
      'Bloomberg-driven price-alert engine with per-ticker state machines and multiple alert types, delivered as a desktop application for non-technical users.',
    tags: ['Python', 'FastAPI', 'React', 'Bloomberg'],
    metrics: [
      { label: 'Delivery', value: 'Real-time' },
      { label: 'Alert types', value: '5' },
      { label: 'App', value: 'Desktop' },
    ],
    group: 'more',
  },
  {
    title: 'Trading-Desk Slack Bot',
    slug: 'slack-reminder',
    description:
      'Event-driven Slack automation for a trading desk: natural-language recurring reminders with snooze/dismiss, plus an email watcher that summarizes inbound alerts with an LLM.',
    tags: ['TypeScript', 'Slack Bolt', 'SQLite', 'Claude'],
    metrics: [
      { label: 'Mode', value: 'Socket Mode' },
      { label: 'State', value: 'Idempotent' },
      { label: 'Runtime', value: 'Always-on' },
    ],
    group: 'more',
  },
  {
    title: 'Bloomberg Real-Time Data',
    slug: 'bloomberg-integration',
    description:
      'Bloomberg integration using a session-per-request pattern for real-time data enrichment with zero persistence and graceful degradation.',
    tags: ['Java', 'Bloomberg API', 'Spring Security', 'JWT'],
    metrics: [
      { label: 'Persistence', value: 'Zero' },
      { label: 'Fetch', value: 'Real-time' },
      { label: 'Degradation', value: 'Graceful' },
    ],
    group: 'more',
  },
  {
    title: 'Semantic Search (pgvector + MCP)',
    slug: 'vector-search-mcp',
    description:
      'PostgreSQL pgvector semantic search with MCP integration, giving an LLM real-time access to a company database during inference.',
    tags: ['PostgreSQL', 'pgvector', 'Embeddings', 'MCP'],
    metrics: [
      { label: 'Dimensions', value: '1536' },
      { label: 'Search', value: 'Semantic' },
      { label: 'Index', value: 'Thousands' },
    ],
    group: 'more',
  },
  {
    title: 'Multi-Source File Import',
    slug: 'multi-source-import',
    description:
      'Unified async import pipeline with transaction management across AWS S3, SFTP, and local sources — no partial states, no data loss.',
    tags: ['Java', 'AWS S3', 'SQS', 'Apache Tika'],
    metrics: [
      { label: 'Sources', value: '3' },
      { label: 'Data loss', value: 'Zero' },
      { label: 'Mode', value: 'Async' },
    ],
    group: 'more',
  },
];

const ARROW = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);

export default function ProjectsPage() {
  const flagship = projects.filter(p => p.group === 'flagship');
  const client = projects.filter(p => p.group === 'client');
  const more = projects.filter(p => p.group === 'more');

  return (
    <div className="py-16">
      <Container>
        <div className="max-w-3xl mb-14">
          <p className="mono-label">// case studies</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-bold text-foreground">Projects</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Production systems with real technical decisions and measurable impact — LLM orchestration,
            retrieval-augmented generation, real-time market data, full-stack fintech platforms, and
            distributed backend infrastructure.
          </p>
        </div>

        <Section label="// flagship" cols="md:grid-cols-2">
          {flagship.map(p => <ProjectCard key={p.slug} project={p} big />)}
        </Section>

        <Section label="// client & product work" cols="md:grid-cols-2">
          {client.map(p => <ProjectCard key={p.slug} project={p} big />)}
        </Section>

        <Section label="// more work" cols="md:grid-cols-2 lg:grid-cols-3" last>
          {more.map(p => <ProjectCard key={p.slug} project={p} />)}
        </Section>
      </Container>
    </div>
  );
}

function Section({
  label,
  cols,
  last,
  children,
}: {
  label: string;
  cols: string;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={last ? '' : 'mb-14'}>
      <p className="mono-label mb-5">{label}</p>
      <div className={`grid ${cols} gap-5`}>{children}</div>
    </div>
  );
}

function ProjectCard({ project, big = false }: { project: Project; big?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-[0_0_0_1px_hsl(var(--primary)/0.3)]"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className={`font-semibold text-foreground group-hover:text-primary transition-colors ${big ? 'text-xl' : 'text-lg'}`}>
          {project.title}
        </h3>
        <span className="mt-1 text-muted-foreground transition-transform group-hover:translate-x-1">{ARROW}</span>
      </div>

      <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{project.description}</p>

      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4">
        {project.metrics.map(m => (
          <div key={m.label}>
            <div className="font-mono text-xs text-primary leading-tight">{m.value}</div>
            <div className="mono-label !text-[0.6rem] mt-1">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <span key={tag} className="rounded-md border border-border bg-secondary px-2 py-0.5 font-mono text-[0.7rem] text-secondary-foreground">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
