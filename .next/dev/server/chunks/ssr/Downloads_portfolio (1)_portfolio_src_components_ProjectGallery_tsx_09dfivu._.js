module.exports = [
"[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/portfolio (1)/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/portfolio (1)/portfolio/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/portfolio (1)/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
;
const projects = [
    {
        id: "emgo-farms",
        category: "Product Engineering",
        name: "Emgo Farms",
        role: "Agricultural web platform · in production",
        link: {
            href: "https://emgo-farms.com",
            label: "Visit live site"
        },
        shots: [
            {
                src: "/projects/emgo-farms.jpg",
                alt: "Emgo Farms homepage",
                caption: "Homepage"
            }
        ],
        bullets: [
            "Designed and deployed a full-stack agricultural marketplace with a responsive UI and optimised backend APIs.",
            "Implemented authentication, role-based access control, and third-party payment and notification workflows.",
            "Maintain production infrastructure with automated monitoring alerts for uptime and performance."
        ],
        tags: [
            "Next.js",
            "Node.js",
            "PostgreSQL"
        ]
    },
    {
        id: "vertex-financial",
        category: "Product Engineering",
        name: "Vertex Financial Platform",
        role: "CI/CD & release pipeline · GitHub Actions",
        shots: [
            {
                src: "/projects/vertex-ci.jpg",
                alt: "GitHub Actions CI workflow runs for Vertex Financial Platform",
                caption: "CI workflow"
            },
            {
                src: "/projects/vertex-deploy.jpg",
                alt: "GitHub Actions deploy workflow runs for Vertex Financial Platform",
                caption: "Deploy workflow"
            }
        ],
        bullets: [
            "Built CI and deploy pipelines in GitHub Actions covering test, build, and release to production.",
            "Automated SSL, environment, and CORS configuration across staging and production (Render + Vercel).",
            "Shipped audit logging, team management, document handling, and custom-domain support through the pipeline."
        ],
        tags: [
            "GitHub Actions",
            "TypeScript",
            "Render",
            "Vercel"
        ]
    },
    {
        id: "qa-tracker",
        category: "QA & Testing",
        name: "QA & Transaction Testing Tracker",
        role: "Test case, bug, and coverage management system",
        shots: [
            {
                src: "/projects/qa-tracker.jpg",
                alt: "Airtable base tracking transaction modules, test cases, and bugs across web and mobile",
                caption: "Transaction modules"
            }
        ],
        bullets: [
            "Built a structured test-case and bug tracker covering web and mobile transaction modules end to end.",
            "Organised coverage by module — payments, refunds, disputes, fraud detection — with linked test cases and bugs.",
            "Used it to run manual QA cycles and keep defect status visible to the wider team."
        ],
        tags: [
            "Airtable",
            "Manual QA",
            "Test Case Design"
        ]
    },
    {
        id: "business-ops",
        category: "Automation & Ops",
        name: "Business Systems Automation",
        role: "Onboarding, inventory & sales workflows",
        shots: [
            {
                src: "/projects/inventory-system.jpg",
                alt: "Airtable base managing product inventory, sales, and orders",
                caption: "Inventory & sales"
            },
            {
                src: "/projects/airtable-workspace.jpg",
                alt: "Workspace view of QA, onboarding, and inventory systems",
                caption: "Systems overview"
            }
        ],
        bullets: [
            "Designed an inventory, sales, and order-tracking system linking products, suppliers, and invoices in one base.",
            "Built n8n workflows automating client onboarding — cutting setup time from hours to minutes.",
            "Created API integration pipelines in Node.js with Postman-verified REST endpoints for real-time sync."
        ],
        tags: [
            "n8n",
            "Airtable",
            "Node.js",
            "Webhooks"
        ]
    }
];
const filters = [
    "All",
    "Product Engineering",
    "Automation & Ops",
    "QA & Testing"
];
function ProjectGallery() {
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("All");
    const [tabIndex, setTabIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [lightbox, setLightbox] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!lightbox) return;
        const onKey = (e)=>{
            if (e.key === "Escape") setLightbox(null);
        };
        window.addEventListener("keydown", onKey);
        return ()=>window.removeEventListener("keydown", onKey);
    }, [
        lightbox
    ]);
    const visible = projects.filter((p)=>active === "All" || p.category === active);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2 mb-8",
                role: "tablist",
                "aria-label": "Filter projects by category",
                children: filters.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        role: "tab",
                        "aria-selected": active === f,
                        onClick: ()=>setActive(f),
                        className: `font-mono text-xs uppercase tracking-wide px-4 py-2 rounded-full border transition-colors cursor-pointer ${active === f ? "bg-amber text-[#10131a] border-amber" : "border-line text-muted hover:text-text hover:border-blue"}`,
                        children: f
                    }, f, false, {
                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid md:grid-cols-2 gap-8",
                children: visible.map((project)=>{
                    const idx = tabIndex[project.id] ?? 0;
                    const shot = project.shots[idx];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-lg border border-line bg-surface p-6 flex flex-col gap-4 transition-shadow hover:shadow-[0_0_0_1px_var(--blue)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setLightbox(shot),
                                className: "group relative aspect-video w-full rounded-md overflow-hidden border border-line bg-surface-alt cursor-zoom-in",
                                "aria-label": `Expand screenshot: ${shot.caption}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        src: shot.src,
                                        alt: shot.alt,
                                        fill: true,
                                        sizes: "(max-width: 768px) 100vw, 50vw",
                                        className: "object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                        lineNumber: 139,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute bottom-2 right-2 font-mono text-[0.65rem] uppercase tracking-wide bg-bg/80 text-muted px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity",
                                        children: "Click to expand"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                        lineNumber: 146,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                lineNumber: 133,
                                columnNumber: 15
                            }, this),
                            project.shots.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2 -mt-2",
                                children: project.shots.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setTabIndex((prev)=>({
                                                    ...prev,
                                                    [project.id]: i
                                                })),
                                        className: `font-mono text-[0.65rem] uppercase tracking-wide px-2.5 py-1 rounded border transition-colors cursor-pointer ${i === idx ? "border-blue text-blue" : "border-line text-muted hover:text-text"}`,
                                        children: s.caption
                                    }, s.src, false, {
                                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                        lineNumber: 154,
                                        columnNumber: 21
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                lineNumber: 152,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "font-display text-lg font-semibold",
                                                children: project.name
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                                lineNumber: 171,
                                                columnNumber: 19
                                            }, this),
                                            project.link && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: project.link.href,
                                                target: "_blank",
                                                rel: "noreferrer",
                                                className: "font-mono text-xs text-blue hover:underline whitespace-nowrap",
                                                children: [
                                                    project.link.label,
                                                    " ↗"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                                lineNumber: 173,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                        lineNumber: 170,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted mt-1",
                                        children: project.role
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                        lineNumber: 183,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                lineNumber: 169,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "text-sm text-text/85 leading-relaxed list-disc pl-4 space-y-1.5",
                                children: project.bullets.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: b
                                    }, b, false, {
                                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                        lineNumber: 188,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                lineNumber: 186,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-2 pt-1",
                                children: project.tags.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-[0.7rem] tracking-wide uppercase text-muted border border-line rounded-full px-3 py-1 whitespace-nowrap",
                                        children: t
                                    }, t, false, {
                                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                        lineNumber: 194,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                                lineNumber: 192,
                                columnNumber: 15
                            }, this)
                        ]
                    }, project.id, true, {
                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                        lineNumber: 129,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            lightbox && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-6 cursor-zoom-out",
                onClick: ()=>setLightbox(null),
                role: "dialog",
                "aria-modal": "true",
                "aria-label": lightbox.caption,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setLightbox(null),
                        className: "absolute top-5 right-5 font-mono text-xs uppercase tracking-wide text-muted hover:text-text border border-line rounded-full px-4 py-2 cursor-pointer",
                        children: "Close ✕"
                    }, void 0, false, {
                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                        lineNumber: 216,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative w-full max-w-4xl aspect-video",
                        onClick: (e)=>e.stopPropagation(),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$portfolio__$28$1$292f$portfolio$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            src: lightbox.src,
                            alt: lightbox.alt,
                            fill: true,
                            sizes: "100vw",
                            className: "object-contain"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                            lineNumber: 224,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                        lineNumber: 223,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
                lineNumber: 209,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/portfolio (1)/portfolio/src/components/ProjectGallery.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=Downloads_portfolio%20%281%29_portfolio_src_components_ProjectGallery_tsx_09dfivu._.js.map