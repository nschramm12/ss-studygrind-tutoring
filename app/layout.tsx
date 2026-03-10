import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { displayFont, bodyFont, accentFont } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://studygrind.com"
  ),
  title: {
    default: "StudyGrind Tutoring | San Diego Math & Science Tutor",
    template: "%s | StudyGrind Tutoring",
  },
  description:
    "StudyGrind Tutoring helps San Diego students improve grades in math, science, and test prep with personalized 1-on-1 sessions. Book a free first session today.",
  keywords: [
    "math tutor San Diego",
    "science tutor San Diego",
    "tutoring near me San Diego",
    "high school tutor San Diego",
    "college tutor San Diego",
    "test prep tutor San Diego",
    "1-on-1 tutoring San Diego",
    "SAT ACT prep San Diego",
    "StudyGrind Tutoring",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "StudyGrind Tutoring",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${accentFont.variable}`}
    >
      <body style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md"
            style={{
              backgroundColor: "var(--color-background)",
              color: "var(--color-text)",
            }}
          >
            Skip to main content
          </a>
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
