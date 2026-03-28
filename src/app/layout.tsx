import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeStore | Decentralized Storage",
  description: "Secure, distributed, and user-owned decentralized storage platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
