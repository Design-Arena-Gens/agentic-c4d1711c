import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Flux Clone | AI Native Design Workspace",
  description:
    "An AI-native product design workspace inspired by Flux.ai. Compose interfaces from prompts, collaborate in real-time, and ship responsive experiences effortlessly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plex.className} relative bg-slate-950`}>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
