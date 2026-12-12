"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Shot = { src: string; alt: string; caption: string };

type Project = {
  id: string;
  category: "Product Engineering" | "Automation & Ops" | "QA & Testing";
  name: string;
  role: string;
  link?: { href: string; label: string };
  shots: Shot[];
  bullets: string[];
  tags: string[];
};

const projects: Project[] = [
  {
    id: "emgo-farms",
    category: "Product Engineering",
    name: "Emgo Farms",
    role: "Agricultural web platform · in production",
    link: { href: "https://emgo-farms.com", label: "Visit live site" },
    shots: [
      { src: "/projects/emgo-farms.jpg", alt: "Emgo Farms homepage", caption: "Homepage" },
    ],
    bullets: [
      "Designed and deployed a full-stack agricultural marketplace with a responsive UI and optimised backend APIs.",
      "Implemented authentication, role-based access control, and third-party payment and notification workflows.",
      "Maintain production infrastructure with automated monitoring alerts for uptime and performance.",
    ],
    tags: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    id: "vertex-financial",
    category: "Product Engineering",
    name: "Vertex Financial Platform",
    role: "CI/CD & release pipeline · GitHub Actions",
    shots: [
      { src: "/projects/vertex-ci.jpg", alt: "GitHub Actions CI workflow runs for Vertex Financial Platform", caption: "CI workflow" },
      { src: "/projects/vertex-deploy.jpg", alt: "GitHub Actions deploy workflow runs for Vertex Financial Platform", caption: "Deploy workflow" },
    ],
    bullets: [
      "Built CI and deploy pipelines in GitHub Actions covering test, build, and release to production.",
      "Automated SSL, environment, and CORS configuration across staging and production (Render + Vercel).",
      "Shipped audit logging, team management, document handling, and custom-domain support through the pipeline.",
    ],
    tags: ["GitHub Actions", "TypeScript", "Render", "Vercel"],
  },
  {
    id: "qa-tracker",
    category: "QA & Testing",
    name: "QA & Transaction Testing Tracker",
    role: "Test case, bug, and coverage management system",
    shots: [
      { src: "/projects/qa-tracker.jpg", alt: "Airtable base tracking transaction modules, test cases, and bugs across web and mobile", caption: "Transaction modules" },
    ],
    bullets: [
      "Built a structured test-case and bug tracker covering web and mobile transaction modules end to end.",
      "Organised coverage by module — payments, refunds, disputes, fraud detection — with linked test cases and bugs.",
      "Used it to run manual QA cycles and keep defect status visible to the wider team.",
    ],
    tags: ["Airtable", "Manual QA", "Test Case Design"],
  },
  {
    id: "business-ops",
    category: "Automation & Ops",
    name: "Business Systems Automation",
    role: "Onboarding, inventory & sales workflows",
    shots: [
      { src: "/projects/inventory-system.jpg", alt: "Airtable base managing product inventory, sales, and orders", caption: "Inventory & sales" },
      { src: "/projects/airtable-workspace.jpg", alt: "Workspace view of QA, onboarding, and inventory systems", caption: "Systems overview" },
    ],
    bullets: [
      "Designed an inventory, sales, and order-tracking system linking products, suppliers, and invoices in one base.",
      "Built n8n workflows automating client onboarding — cutting setup time from hours to minutes.",
      "Created API integration pipelines in Node.js with Postman-verified REST endpoints for real-time sync.",
    ],
    tags: ["n8n", "Airtable", "Node.js", "Webhooks"],
  },
];

const filters = ["All", "Product Engineering", "Automation & Ops", "QA & Testing"] as const;

export default function ProjectGallery() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [tabIndex, setTabIndex] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const visible = projects.filter((p) => active === "All" || p.category === active);

  return (
    <div>
      {/* filter tabs */}
      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={active === f}
            onClick={() => setActive(f)}
            className={`font-mono text-xs uppercase tracking-wide px-4 py-2 rounded-full border transition-colors cursor-pointer ${
              active === f
                ? "bg-amber text-[#10131a] border-amber"
                : "border-line text-muted hover:text-text hover:border-blue"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {visible.map((project) => {
          const idx = tabIndex[project.id] ?? 0;
          const shot = project.shots[idx];
          return (
            <div
              key={project.id}
              className="rounded-lg border border-line bg-surface p-6 flex flex-col gap-4 transition-shadow hover:shadow-[0_0_0_1px_var(--blue)]"
            >
              <button
                type="button"
                onClick={() => setLightbox(shot)}
                className="group relative aspect-video w-full rounded-md overflow-hidden border border-line bg-surface-alt cursor-zoom-in"
                aria-label={`Expand screenshot: ${shot.caption}`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 right-2 font-mono text-[0.65rem] uppercase tracking-wide bg-bg/80 text-muted px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to expand
                </span>
              </button>

              {project.shots.length > 1 && (
                <div className="flex gap-2 -mt-2">
                  {project.shots.map((s, i) => (
                    <button
                      key={s.src}
                      onClick={() => setTabIndex((prev) => ({ ...prev, [project.id]: i }))}
                      className={`font-mono text-[0.65rem] uppercase tracking-wide px-2.5 py-1 rounded border transition-colors cursor-pointer ${
                        i === idx
                          ? "border-blue text-blue"
                          : "border-line text-muted hover:text-text"
                      }`}
                    >
                      {s.caption}
                    </button>
                  ))}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold">{project.name}</h3>
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-blue hover:underline whitespace-nowrap"
                    >
                      {project.link.label} ↗
                    </a>
                  )}
                </div>
                <p className="text-sm text-muted mt-1">{project.role}</p>
              </div>

              <ul className="text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5">
                {project.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[0.7rem] tracking-wide uppercase text-muted border border-line rounded-full px-3 py-1 whitespace-nowrap"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-6 cursor-zoom-out"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 font-mono text-xs uppercase tracking-wide text-muted hover:text-text border border-line rounded-full px-4 py-2 cursor-pointer"
          >
            Close ✕
          </button>
          <div className="relative w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
