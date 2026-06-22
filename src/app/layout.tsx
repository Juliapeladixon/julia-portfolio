import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Julia Ndawi | AI & Data Engineering Portfolio",
  description:
    "Portfolio of Julia Ndawi — BSc AI & Machine Learning student, AI/Data Engineering intern at Econet Wireless Zimbabwe.",
  keywords: ["Julia Ndawi", "AI", "Data Engineering", "Machine Learning", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
