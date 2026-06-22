import Link from 'next/link';
import { Container } from '@/components/container';
import ExperienceSection from '@/components/experience-section';

const ARROW = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);

const tickerItems = [
  'Python', 'Claude', 'OpenAI', 'Gemini', 'RAG', 'pgvector', 'ChromaDB', 'FastAPI',
  'Spring Boot', 'PostgreSQL', 'Bloomberg API', 'AWS', 'Docker', 'Next.js', 'NATS', 'Deepgram',
];

const stack = [
  { group: 'Languages', items: ['Python', 'Java', 'TypeScript', 'SQL'] },
  { group: 'AI / LLM', items: ['Claude · OpenAI · Gemini', 'RAG (pgvector, ChromaDB)', 'Prompt engineering', 'Model evaluation'] },
  { group: 'Backend & Data', items: ['FastAPI', 'Spring Boot', 'PostgreSQL', 'NATS / SQS'] },
  { group: 'Markets & Infra', items: ['Bloomberg API', 'AWS (S3, SQS, RDS)', 'Docker', 'React / Next.js'] },
];

const featured = [
  {
    slug: 'earnings-platform',
    tag: 'FLAGSHIP',
    title: 'Earnings-Intelligence Platform',
    description:
      'End-to-end LLM system that turns earnings press releases and live calls into analyst-ready reports. '
      + 'Multi-provider orchestration, a templated prompt system scaling across hundreds of companies, and real-time call transcription with summarization.',
    metrics: ['Multi-LLM', 'Real-time', 'Python'],
  },
  {
    slug: 'merger-agreement-analyzer',
    tag: 'AI / RAG',
    title: 'Merger Agreement Analyzer',
    description:
      'LLM-powered analyzer for SEC merger filings that answers a standardized set of deal-risk questions, '
      + 'using retrieval-augmented generation for long documents and robust structured-output handling.',
    metrics: ['RAG', 'SEC filings', 'Desktop app'],
  },
];

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_-10%,hsl(var(--primary)/0.16),transparent_70%)]" />

        <Container className="relative py-24 md:py-32">
          <div className="max-w-3xl animate-rise">
            {/* status bar */}
            <div className="inline-flex items-center gap-3 rounded-md border border-border bg-card/60 px-3 py-1.5 backdrop-blur">
              <span className="flex items-center gap-2 mono-label !text-primary">
                <span className="h-2 w-2 rounded-full bg-primary live-dot" />
                Open to opportunities
              </span>
              <span className="h-3 w-px bg-border" />
              <span className="mono-label">Ankara, TR · Remote</span>
            </div>

            <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.05]">
              Quantitative Developer specializing in{' '}
              <span className="text-primary">AI-Powered Financial Systems</span> and{' '}
              <span className="text-primary">Trading Infrastructure</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Architecting AI-powered financial analysis systems for quantitative trading strategies,
              with a focus on merger arbitrage and special situations. I build LLM orchestration,
              real-time market-data systems, and automated research tooling that run in production every day.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                View Projects {ARROW}
              </Link>
              <a
                href="/Kaan_Can_Yildirim_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-6 py-3 text-sm font-semibold text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Download CV
              </a>
            </div>

            {/* mono spec strip */}
            <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {[
                ['Focus', 'Capital-markets AI'],
                ['Core', 'Python · LLMs'],
                ['Markets', 'Merger arb'],
                ['Experience', '4.5 years'],
              ].map(([k, v]) => (
                <div key={k} className="bg-card px-4 py-3">
                  <dt className="mono-label">{k}</dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ---------------- TICKER ---------------- */}
      <div className="border-b border-border bg-card/40 py-3 ticker-mask">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span key={i} className="mx-5 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground">
              <span className="text-primary">▸</span>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ---------------- CORE STACK ---------------- */}
      <section className="py-20 border-b border-border">
        <Container>
          <div className="mb-10">
            <p className="mono-label">// core stack</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">The tools I build with</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stack.map(col => (
              <div key={col.group} className="rounded-lg border border-border bg-card p-5 hover:border-primary/40 transition-colors">
                <h3 className="font-mono text-xs uppercase tracking-widest text-primary mb-4">{col.group}</h3>
                <ul className="space-y-2.5">
                  {col.items.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground/90">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------- FEATURED PROJECTS ---------------- */}
      <section className="py-20 border-b border-border">
        <Container>
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="mono-label">// featured work</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">Production systems</h2>
            </div>
            <Link href="/projects" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              All projects {ARROW}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {featured.map(p => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group relative flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-[0_0_0_1px_hsl(var(--primary)/0.3)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.65rem] tracking-widest text-primary">{p.tag}</span>
                  <span className="text-muted-foreground transition-transform group-hover:translate-x-1">{ARROW}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.metrics.map(m => (
                    <span key={m} className="rounded-md border border-primary/20 bg-primary/10 px-2 py-1 font-mono text-[0.7rem] text-primary">
                      {m}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------- EXPERIENCE ---------------- */}
      <section>
        <Container>
          <ExperienceSection featured={true} showTimeline={true} showViewAll={true} />
        </Container>
      </section>
    </>
  );
}
