import type { ReactNode } from "react";
import ProjectGallery from "@/components/ProjectGallery";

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
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue mb-5">
              Lagos, Nigeria (GMT+1) · Open to remote &amp; international roles
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight">
              Yessiho Gbenahon Peter
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-muted max-w-xl leading-relaxed">
              Fullstack developer, QA engineer, and workflow automation
              specialist. I build full&#8209;stack products, then automate
              the workflows and tests that keep them running — QA discipline
              in, working software out.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Tag>Next.js</Tag>
              <Tag>Elixir</Tag>
              <Tag>Python</Tag>
              <Tag>PHP</Tag>
              <Tag>Node.js</Tag>
              <Tag>n8n</Tag>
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
                href="https://github.com/yessiho"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-line text-sm px-5 py-3 rounded-md hover:border-blue hover:text-blue transition"
              >
                GitHub ↗
              </a>
              <a
                href="tel:+2348135487096"
                className="text-sm text-muted hover:text-text transition"
              >
                +234 813 548 7096
              </a>
            </div>
          </div>

          {/* SIGNATURE VISUAL: three disciplines flowing into one shipped result,
              like nodes on an automation canvas. This is the one true "signature"
              element — everything else on the page stays quiet. */}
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
          <SectionEyebrow>Summary</SectionEyebrow>
          <p className="text-base sm:text-lg leading-relaxed max-w-3xl text-text/90">
            Results-driven fullstack developer with a growing specialisation
            in workflow automation — delivering end-to-end web applications
            and automated business processes with JavaScript, Next.js,
            Node.js, Elixir, Python, and PHP. I design RESTful APIs, build
            CI/CD pipelines, integrate third-party services, and script
            no-code/low-code workflows that remove manual effort. On the QA
            side, I write manual and automated test coverage, including
            Playwright end-to-end suites — to keep releases reliable.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-14 border-t border-line">
        <div className="rail pl-8 relative mb-10">
          <Node />
          <SectionEyebrow>Projects</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">Selected work</h2>
        </div>

        <ProjectGallery />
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
              <Tag>Python / Django</Tag>
              <Tag>PHP</Tag>
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wide text-blue mb-3">Data</h3>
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
            <h3 className="font-mono text-xs uppercase tracking-wide text-amber mb-3">QA &amp; Testing</h3>
            <div className="flex flex-wrap gap-2">
              <Tag>Playwright</Tag>
              <Tag>Manual QA</Tag>
              <Tag>API Testing</Tag>
              <Tag>Docker / Git / CI-CD</Tag>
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
              <h3 className="font-display font-semibold text-lg"><pre> Full-Stack Developer &amp; QA Tester</pre></h3>
              <span className="font-mono text-xs text-muted">2023 – Present</span>
            </div>
            <p className="text-sm text-blue mb-3">Figours Innovation Limited</p>
            <ul className="text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5 max-w-2xl">
              <li>Develop and maintain full-stack web applications using Next.js, Node.js, Express.js, and PostgreSQL.</li>
              <li>Design and implement automated API integration workflows connecting internal services to third-party platforms.</li>
              <li>Build and maintain CI/CD pipelines with GitHub Actions for automated testing, staging, and production deploys.</li>
              <li>Perform comprehensive QA testing, manual and automated, to ensure product reliability and performance.</li>
              <li>Lead debugging, performance optimisation, and iterative feature delivery within Agile sprints.</li>
            </ul>
          </div>

          <div className="relative">
            <Node />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display font-semibold text-lg"><pre> Software Development Intern</pre></h3>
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
            Open to fullstack, QA, and workflow automation roles — remote,
            international, or Lagos-based. Based in GMT+1, comfortable
            overlapping with EU and US time zones.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:gbenahonyessiho@gmail.com"
              className="inline-flex items-center gap-2 bg-amber text-[#10131a] font-medium text-sm px-5 py-3 rounded-md hover:brightness-110 transition"
            >
              gbenahonyessiho@gmail.com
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
          Yessiho Gbenahon Peter · Lagos, Nigeria (GMT+1)
        </p>
      </section>
    </main>
  );
}
