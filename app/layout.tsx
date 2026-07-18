import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fatima Noorulain — Software Engineer",
  description: "Portfolio of Fatima Noorulain, Software Engineer specializing in Machine Learning & Full-Stack Development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-bg text-[#F1F5F9] antialiased">{children}</body>
    </html>
  );
}
