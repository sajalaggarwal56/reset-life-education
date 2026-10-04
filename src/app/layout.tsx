import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Re-Set Life Education",
  description:
    "A privacy-first student wellbeing, voice, safety, and campus action platform.",
  applicationName: "Re-Set Life Education",
  keywords: [
    "student wellbeing",
    "student voice",
    "campus safety",
    "student feedback",
    "education",
    "Re-Set Life",
  ],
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