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
  title: "Harroun | Tech Executive Assistant and Operations Partner",
  description:
    "BSIT Cum Laude graduate and Tech EA based in Bulacan, Philippines. 500 hours of administrative and data operations experience with Google Workspace, MS 365, and AI tools.",
  metadataBase: new URL("https://harrounnorwood.dev"),
  openGraph: {
    title: "Harroun | Tech Executive Assistant and Operations Partner",
    description:
      "Executive Assistant with a tech savvy mindset. I combine traditional EA skills with IT fluency to manage inboxes, process data, and keep operations running smoothly.",
    url: "https://harrounnorwood.dev",
    siteName: "Harroun Norwood Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harroun | Tech Executive Assistant and Operations Partner",
    description:
      "Executive Assistant based in Bulacan, Philippines. Google Workspace, MS 365, AI tools, and a technical background to keep your business moving forward.",
    creator: "@harrounnorwood",
  },
  keywords: [
    "Executive Assistant",
    "Virtual Assistant",
    "EA Philippines",
    "Remote EA",
    "Data Operations",
    "Google Workspace",
    "Microsoft 365",
    "Notion",
    "AI Tools",
    "BSIT Cum Laude",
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
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
