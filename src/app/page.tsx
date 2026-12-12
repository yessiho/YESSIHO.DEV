import type { ReactNode } from "react";

function Node({ color = "amber" }: { color?: "amber" | "blue" }) {
  return <span className={`node ${color === "blue" ? "blue" : ""}`} />;
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[0.7rem] tracking-wide uppercase text-muted border border-line rounded-full px-3 py-1 whitespace-nowrap">
      {children}
    </span>
  );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-amber mb-3">
      {children}
    </div>
  );
}

/* ── Project preview illustrations ───────────────────────────────────── */

function MarketplacePreview() {
  return (
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* Nav bar */}
      <rect x="0" y="0" width="400" height="180" fill="var(--bg)" />
      <rect x="12" y="12" width="376" height="26" rx="5" fill="var(--surface)" stroke="var(--line)" strokeWidth="0.8" />
      <rect x="22" y="20" width="52" height="10" rx="3" fill="var(--amber)" opacity="0.5" />
      <rect x="84" y="22" width="34" height="6" rx="2" fill="var(--line)" />
      <rect x="124" y="22" width="34" height="6" rx="2" fill="var(--line)" />
      <rect x="164" y="22" width="34" height="6" rx="2" fill="var(--line)" />
      <rect x="338" y="20" width="40" height="10" rx="3" fill="var(--amber)" opacity="0.6" />

      {/* Product cards */}
      {[0, 1, 2].map((i) => {
        const x = 12 + i * 130;
        const hue = i === 1 ? "var(--blue)" : "var(--amber)";
        return (
          <g key={i}>
            <rect x={x} y={50} width={118} height={120} rx="5" fill="var(--surface)" stroke="var(--line)" strokeWidth="0.8" />
            {/* image placeholder */}
            <rect x={x} y={50} width={118} height={58} rx="5" fill={hue} opacity="0.12" />
            <rect x={x + 10} y={50} width={118} height={4} rx="2" fill={hue} opacity="0.08" />
            {/* leaf / icon shape */}
            <ellipse cx={x + 59} cy={79} rx="14" ry="14" fill={hue} opacity="0.25" />
            <ellipse cx={x + 59} cy={79} rx="8" ry="8" fill={hue} opacity="0.4" />
            {/* text lines */}
            <rect x={x + 10} y={118} width={80} height={7} rx="3" fill="var(--text)" opacity="0.5" />
            <rect x={x + 10} y={130} width={55} height={5} rx="2" fill="var(--muted)" opacity="0.5" />
            <rect x={x + 10} y={144} width={38} height={10} rx="3" fill={hue} opacity="0.55" />
            <rect x={x + 83} y={144} width={25} height={10} rx="4" fill="var(--surface-alt)" stroke="var(--line)" strokeWidth="0.5" />
          </g>
        );
      })}
      {/* Auth badge */}
      <rect x="12" y="175" width="376" height="1" rx="0" fill="var(--line)" opacity="0.4" />
    </svg>
  );
}

function AutomationPreview() {
  const nodes = [
    { x: 20, label: "Webhook", color: "var(--blue)" },
    { x: 120, label: "Transform", color: "var(--amber)" },
    { x: 220, label: "Route", color: "var(--amber)" },
    { x: 320, label: "Netlify", color: "var(--blue)" },
  ];
  return (
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <rect x="0" y="0" width="400" height="180" fill="var(--bg)" />

      {/* Grid dots */}
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 16 }, (_, col) => (
          <circle key={`${row}-${col}`} cx={col * 26 + 13} cy={row * 22 + 11} r="1" fill="var(--line)" opacity="0.6" />
        ))
      )}

      {/* Connection wires */}
      {nodes.slice(0, -1).map((n, i) => (
        <g key={i}>
          <line x1={n.x + 80} y1={90} x2={nodes[i + 1].x} y2={90} stroke="var(--line)" strokeWidth="1.5" />
          <line
            x1={n.x + 80} y1={90} x2={nodes[i + 1].x} y2={90}
            stroke={i % 2 === 0 ? "var(--amber)" : "var(--blue)"}
            strokeWidth="1.5"
            strokeDasharray="6 8"
            className="flow-dash"
            style={{ animationDelay: `${i * 2}s` }}
          />
        </g>
      ))}

      {/* Second row for Route → CRM */}
      <line x1={220} y1={110} x2={220} y2={135} stroke="var(--line)" strokeWidth="1.2" />
      <rect x={170} y={135} width={100} height={28} rx="5" fill="var(--surface)" stroke="var(--line)" strokeWidth="0.8" />
      <circle cx={184} cy={149} r="4" fill="var(--blue)" opacity="0.7" />
      <text x={194} y={153} fill="var(--muted)" fontSize="10" fontFamily="var(--font-mono)">CRM sync</text>

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={i}>
          <rect x={n.x} y={68} width={80} height={44} rx="6" fill="var(--surface)" stroke="var(--line)" strokeWidth="0.8" />
          <circle cx={n.x + 14} cy={90} r="5" fill={n.color} opacity="0.8" />
          <text x={n.x + 24} y={94} fill="var(--text)" fontSize="10" fontFamily="var(--font-mono)">{n.label}</text>
          {i === nodes.length - 1 && (
            <text x={n.x + 10} y={106} fill="var(--amber)" fontSize="8" fontFamily="var(--font-mono)">✓ sent</text>
          )}
        </g>
      ))}
    </svg>
  );
}

function CiCdPreview() {
  const stages = [
    { label: "Push", icon: "↑", color: "var(--blue)" },
    { label: "Lint", icon: "✓", color: "var(--amber)" },
    { label: "Test", icon: "✓", color: "var(--amber)" },
    { label: "Build", icon: "✓", color: "var(--amber)" },
    { label: "Deploy", icon: "✓", color: "var(--blue)" },
  ];
  return (
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <rect x="0" y="0" width="400" height="180" fill="var(--bg)" />

      {/* Title bar */}
      <rect x="12" y="14" width="376" height="22" rx="4" fill="var(--surface)" stroke="var(--line)" strokeWidth="0.7" />
      <circle cx="25" cy="25" r="4" fill="#ff5f57" opacity="0.8" />
      <circle cx="39" cy="25" r="4" fill="#febc2e" opacity="0.8" />
      <circle cx="53" cy="25" r="4" fill="#28c840" opacity="0.8" />
      <text x="68" y="29" fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)">GitHub Actions · portfolio / deploy.yml</text>

      {/* Pipeline stages */}
      {stages.map((s, i) => {
        const x = 20 + i * 74;
        return (
          <g key={i}>
            {i < stages.length - 1 && (
              <line x1={x + 54} y1={95} x2={x + 74} y2={95} stroke="var(--line)" strokeWidth="1.5" />
            )}
            <rect x={x} y={72} width={54} height={46} rx="6" fill="var(--surface)" stroke={s.color} strokeWidth="1" opacity="0.9" />
            <text x={x + 27} y={91} fill={s.color} fontSize="14" fontFamily="var(--font-mono)" textAnchor="middle">{s.icon}</text>
            <text x={x + 27} y={107} fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">{s.label}</text>
          </g>
        );
      })}

      {/* Duration label */}
      <text x="200" y="142" fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">
        Run #147 · 2m 38s · main · all checks passed
      </text>

      {/* Progress bar */}
      <rect x="80" y="152" width="240" height="4" rx="2" fill="var(--surface-alt)" />
      <rect x="80" y="152" width="240" height="4" rx="2" fill="var(--blue)" opacity="0.5" />
    </svg>
  );
}

function QaPreview() {
  const tests = [
    { label: "Admin PO/CO/PM OIDC auth", pass: true },
    { label: "Cross-browser: Firefox, WebKit", pass: true },
    { label: "iPhone 13 mobile viewport", pass: true },
    { label: "WCAG 2.1 AA axe-core scans", pass: true },
    { label: "Security headers & XSS probes", pass: true },
    { label: "OTP via IMAP (automated)", pass: true },
  ];
  return (
    <svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <rect x="0" y="0" width="400" height="180" fill="var(--bg)" />

      {/* Left: test list */}
      <text x="20" y="22" fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)">PLAYWRIGHT · e2e suite</text>
      {tests.map((t, i) => (
        <g key={i}>
          <text x="20" y={42 + i * 20} fill={t.pass ? "var(--blue)" : "#e55"} fontSize="11" fontFamily="var(--font-mono)">
            {t.pass ? "✓" : "✗"}
          </text>
          <text x="36" y={42 + i * 20} fill="var(--text)" fontSize="9.5" fontFamily="var(--font-mono)" opacity="0.85">
            {t.label}
          </text>
        </g>
      ))}

      {/* Divider */}
      <line x1="250" y1="14" x2="250" y2="166" stroke="var(--line)" strokeWidth="0.8" />

      {/* Right: stats */}
      <text x="268" y="30" fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)">RESULTS</text>

      {[
        { label: "Passing", value: "393+", color: "var(--blue)" },
        { label: "Failed", value: "0", color: "var(--muted)" },
        { label: "Phases", value: "22/22", color: "var(--amber)" },
        { label: "Smoke", value: "< 5m", color: "var(--muted)" },
      ].map((stat, i) => (
        <g key={i}>
          <text x="268" y={60 + i * 28} fill="var(--muted)" fontSize="8.5" fontFamily="var(--font-mono)">{stat.label}</text>
          <text x="268" y={76 + i * 28} fill={stat.color} fontSize="18" fontFamily="var(--font-mono)" fontWeight="600">{stat.value}</text>
        </g>
      ))}

      {/* Coverage bar */}
      <rect x="268" y="158" width="112" height="5" rx="2" fill="var(--surface-alt)" />
      <rect x="268" y="158" width="105" height="5" rx="2" fill="var(--amber)" opacity="0.6" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* NAV */}
      <header className="sticky top-0 z-20 backdrop-blur bg-bg/80 border-b border-line">
        <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#top" className="font-display font-semibold tracking-tight text-sm">
            YESSIHO<span className="text-amber">.</span>DEV
          </a>
          <div className="hidden sm:flex items-center gap-6 font-mono text-xs uppercase tracking-wide text-muted">
            <a href="#projects" className="hover:text-text transition-colors">Projects</a>
            <a href="#skills" className="hover:text-text transition-colors">Skills</a>
            <a href="#experience" className="hover:text-text transition-colors">Experience</a>
            <a href="#contact" className="hover:text-text transition-colors">Contact</a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="max-w-5xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/SAVE.jpeg"
                alt="Yessiho Gbenahon Peter"
                width={64}
                height={64}
                className="w-16 h-16 rounded-full object-cover object-top border-2 border-amber/40 shrink-0"
              />
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue">
                Lagos, Nigeria · Available for work
              </p>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight">
              Yessiho Gbenahon Peter
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-muted max-w-xl leading-relaxed">
              I build full&#8209;stack products, then automate the workflows
              and tests that keep them running. QA discipline in, working
              software out.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Tag>Next.js</Tag>
              <Tag>Node.js</Tag>
              <Tag>Elixir</Tag>
              <Tag>Python</Tag>
              <Tag>PHP</Tag>
              <Tag>n8n</Tag>
              <Tag>PostgreSQL</Tag>
              <Tag>Playwright</Tag>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="mailto:gbenahonyessiho@gmail.com"
                className="inline-flex items-center gap-2 bg-amber text-[#10131a] font-medium text-sm px-5 py-3 rounded-md hover:brightness-110 transition"
              >
                Email me
              </a>
              <a
                href="/Yessiho_Peter_CV.pdf"
                download
                className="inline-flex items-center gap-2 bg-surface border border-line text-sm px-5 py-3 rounded-md hover:border-amber hover:text-amber transition"
              >
                Download CV
              </a>
              <a
                href="https://github.com/yessiho"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-line text-sm px-5 py-3 rounded-md hover:border-blue hover:text-blue transition"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* SIGNATURE VISUAL: three disciplines flowing into one shipped result */}
          <div className="relative">
            <svg
              viewBox="0 0 360 300"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram: QA, Automation, and Fullstack Development flowing into one shipped product"
            >
              <defs>
                <marker id="dot" markerWidth="8" markerHeight="8" refX="4" refY="4">
                  <circle cx="4" cy="4" r="3" fill="var(--amber)" />
                </marker>
              </defs>

              {/* wires */}
              <path d="M40 40 C 140 40, 140 150, 230 150" fill="none" stroke="var(--line)" strokeWidth="1.5" />
              <path d="M40 40 C 140 40, 140 150, 230 150" fill="none" stroke="var(--amber)" strokeWidth="1.5" className="flow-dash" />

              <path d="M40 150 L 230 150" fill="none" stroke="var(--line)" strokeWidth="1.5" />
              <path d="M40 150 L 230 150" fill="none" stroke="var(--blue)" strokeWidth="1.5" className="flow-dash" />

              <path d="M40 260 C 140 260, 140 150, 230 150" fill="none" stroke="var(--line)" strokeWidth="1.5" />
              <path d="M40 260 C 140 260, 140 150, 230 150" fill="none" stroke="var(--amber)" strokeWidth="1.5" className="flow-dash" />

              <path d="M245 150 L 320 150" fill="none" stroke="var(--line)" strokeWidth="1.5" />

              {/* input nodes */}
              <g>
                <rect x="10" y="24" width="140" height="32" rx="7" fill="var(--surface)" stroke="var(--line)" />
                <circle cx="26" cy="40" r="4" fill="var(--amber)" className="pulse-dot" />
                <text x="40" y="44" fill="var(--text)" fontSize="12" fontFamily="var(--font-mono)">QA &amp; Testing</text>
              </g>
              <g>
                <rect x="10" y="134" width="140" height="32" rx="7" fill="var(--surface)" stroke="var(--line)" />
                <circle cx="26" cy="150" r="4" fill="var(--blue)" className="pulse-dot" />
                <text x="40" y="154" fill="var(--text)" fontSize="12" fontFamily="var(--font-mono)">Fullstack Dev</text>
              </g>
              <g>
                <rect x="10" y="244" width="140" height="32" rx="7" fill="var(--surface)" stroke="var(--line)" />
                <circle cx="26" cy="260" r="4" fill="var(--amber)" className="pulse-dot" />
                <text x="40" y="264" fill="var(--text)" fontSize="12" fontFamily="var(--font-mono)">Automation</text>
              </g>

              {/* junction */}
              <circle cx="232" cy="150" r="6" fill="var(--bg)" stroke="var(--amber)" strokeWidth="2" />

              {/* output node */}
              <g>
                <rect x="230" y="134" width="120" height="32" rx="7" fill="var(--surface-alt)" stroke="var(--amber)" />
                <text x="245" y="154" fill="var(--text)" fontSize="12" fontFamily="var(--font-mono)" fontWeight={600}>Shipped, tested</text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-5xl mx-auto px-6 py-14 border-t border-line">
        <div className="rail pl-8 relative">
          <Node />
          <SectionEyebrow>About me</SectionEyebrow>

          <div className="mt-6 grid lg:grid-cols-[260px_1fr] gap-10 items-start">
            {/* Photo */}
            <div className="relative shrink-0">
              <div className="rounded-xl overflow-hidden border border-line aspect-[4/5] bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/SAVE.jpeg"
                  alt="Yessiho Gbenahon Peter"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-full h-full rounded-xl border border-amber/20 -z-10 pointer-events-none" />
            </div>

            {/* Bio */}
            <div className="space-y-5">
              <p className="text-base sm:text-lg leading-relaxed text-text/90">
                I&rsquo;m a Full-Stack Developer and QA Engineer passionate about building reliable software
                applications, improving software quality, and solving real-world problems through technology.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-text/80">
                I have professional experience working across software development and quality assurance —
                contributing to the development, testing, integration, and deployment of web applications.
                Currently I work with{" "}
                <span className="text-blue font-medium">Figours Innovation Limited</span>{" "}
                as a Full-Stack Developer and QA Tester, handling everything from API integrations and
                workflow automation to software testing, debugging, and CI/CD.
              </p>

              {/* Three pillars */}
              <div className="grid sm:grid-cols-3 gap-4 pt-1">
                <div className="border border-line rounded-lg p-4 bg-surface">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-blue mb-3">Full-Stack Dev</p>
                  <ul className="text-sm text-muted space-y-1 leading-relaxed">
                    {[
                      "JavaScript / TypeScript",
                      "React.js / Next.js",
                      "Node.js / Express.js",
                      "Elixir",
                      "Python / Django",
                      "PHP",
                      "REST APIs · PostgreSQL",
                      "Git · GitHub · Docker",
                    ].map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
                <div className="border border-line rounded-lg p-4 bg-surface">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-amber mb-3">QA Engineering</p>
                  <ul className="text-sm text-muted space-y-1 leading-relaxed">
                    {[
                      "Functional & regression",
                      "Exploratory testing",
                      "REST API testing (Postman)",
                      "Android & iOS testing",
                      "Test case design · Jira",
                      "Release testing & sign-off",
                    ].map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
                <div className="border border-line rounded-lg p-4 bg-surface">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-amber mb-3">Automation</p>
                  <ul className="text-sm text-muted space-y-1 leading-relaxed">
                    {[
                      "n8n · Make · Zapier",
                      "GitHub Actions",
                      "Custom webhook flows",
                      "API integration pipelines",
                      "Playwright E2E suite",
                    ].map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              </div>

              <p className="text-sm text-muted leading-relaxed pt-1">
                I enjoy learning new technologies, collaborating with engineering teams, and building
                solutions that make a meaningful impact. Open to{" "}
                <span className="text-text/80">remote international opportunities</span>,
                professional collaborations, and connections across software engineering and QA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-14 border-t border-line">
        <div className="rail pl-8 relative mb-10">
          <Node />
          <SectionEyebrow>Projects</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">Selected work</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Emgo Farms */}
          <div className="rounded-lg border border-line bg-surface p-6 flex flex-col gap-4">
            <div className="aspect-video w-full rounded-md overflow-hidden border border-line/50">
              <MarketplacePreview />
            </div>
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold">Emgo Farms</h3>
                <a
                  href="https://emgo-farms.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-blue hover:underline"
                >
                  Live site ↗
                </a>
              </div>
              <p className="text-sm text-muted mt-1">Agricultural web platform</p>
            </div>
            <ul className="text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5">
              <li>Designed and deployed a full-stack agricultural marketplace with a responsive UI and optimised backend APIs.</li>
              <li>Implemented authentication, role-based access control, and third-party payment and notification workflows.</li>
              <li>Maintain production infrastructure with automated monitoring alerts for uptime and performance.</li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <Tag>Next.js</Tag>
              <Tag>Node.js</Tag>
              <Tag>PostgreSQL</Tag>
            </div>
          </div>

          {/* Automation workflows */}
          <div className="rounded-lg border border-line bg-surface p-6 flex flex-col gap-4">
            <div className="aspect-video w-full rounded-md overflow-hidden border border-line/50">
              <AutomationPreview />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">Client Onboarding Automation</h3>
              <p className="text-sm text-muted mt-1">Internal business-process automation</p>
            </div>
            <ul className="text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5">
              <li>Built n8n-based workflows automating client onboarding — cutting setup time from hours to minutes.</li>
              <li>Created API integration pipelines in Node.js with Postman-verified REST endpoints for real-time sync.</li>
              <li>Automated weekly report generation delivered straight to stakeholder inboxes.</li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <Tag>n8n</Tag>
              <Tag>Node.js</Tag>
              <Tag>Webhooks</Tag>
            </div>
          </div>

          {/* CI/CD */}
          <div className="rounded-lg border border-line bg-surface p-6 flex flex-col gap-4">
            <div className="aspect-video w-full rounded-md overflow-hidden border border-line/50">
              <CiCdPreview />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">CI/CD &amp; Release Automation</h3>
              <p className="text-sm text-muted mt-1">Figours Innovation Limited</p>
            </div>
            <ul className="text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5">
              <li>Designed GitHub Actions workflows for automated testing, linting, and deploys to Vercel and Netlify.</li>
              <li>Cut deployment time by over 60% versus the prior manual release process.</li>
              <li>Added Playwright end-to-end checks to the pipeline to catch UI regressions before they ship.</li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <Tag>GitHub Actions</Tag>
              <Tag>Docker</Tag>
              <Tag>Playwright</Tag>
            </div>
          </div>

          {/* QA */}
          <div className="rounded-lg border border-line bg-surface p-6 flex flex-col gap-4">
            <div className="aspect-video w-full rounded-md overflow-hidden border border-line/50">
              <QaPreview />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">QA &amp; Test Automation</h3>
              <p className="text-sm text-muted mt-1">Figours Innovation Limited</p>
            </div>
            <ul className="text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5">
              <li>Completed all 22 phases of a Playwright + TypeScript QA automation suite — <strong className="text-text">393+ tests passing</strong> across admin roles, user portal, and APIs.</li>
              <li>Coverage includes cross-browser (Chromium/Firefox/WebKit), mobile (iPhone 13), WCAG 2.1 AA accessibility, visual regression, and security testing (HTTP headers, authz, XSS).</li>
              <li>Automated OTP capture via IMAP; security pipelines run automatically on every GitLab CI/CD preprod merge request.</li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              <Tag>Playwright</Tag>
              <Tag>TypeScript</Tag>
              <Tag>axe-core</Tag>
              <Tag>GitLab CI</Tag>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-14 border-t border-line">
        <div className="rail pl-8 relative mb-10">
          <Node color="blue" />
          <SectionEyebrow>Capabilities</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">Skills</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wide text-blue mb-3">Languages &amp; Frameworks</h3>
            <div className="flex flex-wrap gap-2">
              <Tag>JavaScript / TypeScript</Tag>
              <Tag>Next.js / React</Tag>
              <Tag>Node.js / Express</Tag>
              <Tag>Elixir</Tag>
              <Tag>PHP</Tag>
              <Tag>Python / Django</Tag>
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wide text-blue mb-3">Data &amp; APIs</h3>
            <div className="flex flex-wrap gap-2">
              <Tag>REST API Design</Tag>
              <Tag>PostgreSQL</Tag>
              <Tag>MongoDB</Tag>
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wide text-amber mb-3">Automation &amp; Integration</h3>
            <div className="flex flex-wrap gap-2">
              <Tag>n8n</Tag>
              <Tag>Make (Integromat)</Tag>
              <Tag>Zapier</Tag>
              <Tag>Node-RED</Tag>
              <Tag>GitHub Actions</Tag>
              <Tag>Custom Webhooks</Tag>
              <Tag>Airtable Automation</Tag>
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wide text-amber mb-3">QA &amp; DevOps</h3>
            <div className="flex flex-wrap gap-2">
              <Tag>Playwright</Tag>
              <Tag>Manual QA</Tag>
              <Tag>API Testing</Tag>
              <Tag>Docker</Tag>
              <Tag>Git / CI-CD</Tag>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-5xl mx-auto px-6 py-14 border-t border-line">
        <div className="rail pl-8 relative mb-10">
          <Node />
          <SectionEyebrow>Career</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">Experience</h2>
        </div>

        <div className="rail pl-8 relative space-y-10">
          <div className="relative">
            <Node color="blue" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display font-semibold text-lg">Full-Stack Developer &amp; QA Tester</h3>
              <span className="font-mono text-xs text-muted">2023 – Present</span>
            </div>
            <p className="text-sm text-blue mb-3">Figours Innovation Limited</p>
            <ul className="text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5 max-w-2xl">
              <li>Develop and maintain full-stack web applications using Next.js, Node.js, Express.js, and PostgreSQL; design and implement automated API integration workflows connecting internal services to third-party platforms.</li>
              <li>Architected and completed all 22 phases of a Playwright + TypeScript QA automation suite from scratch — <strong className="text-text">393+ tests passing</strong> across admin (PO/CO/PM roles), user portal, and API layers on staging and pre-production.</li>
              <li>Built cross-browser and mobile coverage for all three admin roles and the authenticated portal: Chromium, Firefox, WebKit, and iPhone 13 viewport.</li>
              <li>Implemented WCAG 2.1 AA accessibility scans (axe-core) across admin and user portal; added security suites covering HTTP headers, authorisation boundaries, session cookie flags, and XSS probes — integrated into GitLab CI/CD so every preprod merge request is covered automatically.</li>
              <li>Engineered OTP automation via IMAP to eliminate manual session capture in pre-production, and built a visual regression suite with pixel-diff snapshots cached in GitLab CI.</li>
            </ul>
          </div>

          <div className="relative">
            <Node />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display font-semibold text-lg">Software Development Intern</h3>
              <span className="font-mono text-xs text-muted">2022 – 2023</span>
            </div>
            <p className="text-sm text-blue mb-3">NACOS Tech Club, Yaba College of Technology</p>
            <ul className="text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5 max-w-2xl">
              <li>Completed intensive hands-on fullstack development training across modern frontend and backend tech.</li>
              <li>Applied engineering best practices: version control, code review, and deployment workflows.</li>
              <li>Won 1st place at the NACOS &amp; GOMYCODE Tech Contest (2022).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* EDUCATION + CERTIFICATIONS */}
      <section className="max-w-5xl mx-auto px-6 py-14 border-t border-line grid sm:grid-cols-2 gap-12">
        <div className="rail pl-8 relative">
          <Node color="blue" />
          <SectionEyebrow>Education</SectionEyebrow>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-medium">HND, Computer Science</p>
              <p className="text-muted">Yaba College of Technology · 2024 – 2026</p>
            </div>
            <div>
              <p className="font-medium">ND, Computer Science</p>
              <p className="text-muted">Yaba College of Technology · 2021 – 2023</p>
            </div>
            <div>
              <p className="font-medium">SSCE</p>
              <p className="text-muted">Lagos State, Nigeria · 2017 – 2020</p>
            </div>
          </div>
        </div>

        <div className="rail pl-8 relative">
          <Node />
          <SectionEyebrow>Certifications</SectionEyebrow>
          <ul className="space-y-2.5 text-sm text-text/85">
            <li>1st Place — NACOS &amp; GOMYCODE Tech Contest (2022)</li>
            <li>Backend Development Workshop — NACOS (2022)</li>
            <li>Emgo Farms — Production Platform Deployment</li>
            <li>Project Manager — Certified by Dexa</li>
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20 border-t border-line">
        <div className="rounded-xl border border-line bg-surface p-10 sm:p-14 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">
            Let&#8217;s build something reliable.
          </h2>
          <p className="text-muted mt-3 max-w-md mx-auto">
            Open to fullstack, QA, and workflow automation roles — remote or Lagos-based.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:gbenahonyessiho@gmail.com"
              className="inline-flex items-center gap-2 bg-amber text-[#10131a] font-medium text-sm px-5 py-3 rounded-md hover:brightness-110 transition"
            >
              gbenahonyessiho@gmail.com
            </a>
            <a
              href="tel:+2348135487096"
              className="inline-flex items-center gap-2 border border-line text-sm px-5 py-3 rounded-md hover:border-amber hover:text-amber transition"
            >
              +234 813 548 7096
            </a>
            <a
              href="https://github.com/yessiho"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-line text-sm px-5 py-3 rounded-md hover:border-blue hover:text-blue transition"
            >
              github.com/yessiho ↗
            </a>
          </div>
        </div>
        <p className="text-center font-mono text-xs text-muted mt-10">
          Yessiho Gbenahon Peter · Lagos, Nigeria
        </p>
      </section>
    </main>
  );
}
