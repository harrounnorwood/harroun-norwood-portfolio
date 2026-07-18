import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harroun — Tech EA & AI Automation Specialist",
  description:
    "BSIT student and Tech EA based in Bulacan, Philippines. I combine executive-assistant skills with Node.js, REST APIs, and automation tools (Make, n8n, Zapier) to take repetitive work off founders' plates.",
  metadataBase: new URL("https://harrounnorwood.dev"),
  openGraph: {
    title: "Harroun — Tech EA & AI Automation Specialist",
    description:
      "Executive Assistant with a builder mindset. I combine traditional EA skills with IT expertise to automate workflows, manage inboxes, and keep remote teams moving.",
    url: "https://harrounnorwood.dev",
    siteName: "Harroun Norwood Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harroun — Tech EA & AI Automation Specialist",
    description:
      "Executive Assistant based in the Philippines. MERN-stack background + automation tools (Make, n8n, Zapier) to handle the ops so you can focus on growth.",
    creator: "@harrounnorwood",
  },
  keywords: [
    "Executive Assistant",
    "Virtual Assistant",
    "EA Philippines",
    "Remote EA",
    "Automation",
    "Make.com",
    "n8n",
    "Zapier",
    "Google Workspace",
    "Notion",
    "MERN stack",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-body text-ink antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
