import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Wissam Mahmoud | GenAI & AI Agent Engineer",
  description: "Portfolio of Wissam Mahmoud, a dedicated GenAI Engineer specialized in Agentic AI and RAG-based systems.",
  keywords: ["GenAI", "AI Agent", "RAG", "Engineer", "Wissam Mahmoud", "Machine Learning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans min-h-screen flex flex-col`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
