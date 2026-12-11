import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yessiho Gbenahon Peter — Fullstack Developer & Automation Engineer",
  description:
    "Fullstack developer, QA engineer, and workflow automation specialist. Next.js, Elixir, Python, PHP, n8n, Playwright.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
