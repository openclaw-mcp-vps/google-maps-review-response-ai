import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReviewReply AI – AI-Powered Google Maps Review Responses",
  description: "Generate contextual, brand-appropriate responses to your Google Maps reviews in seconds. Save time and boost your local SEO."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b61d6688-90cf-41f9-8523-b2508f3d2799"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
