import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GreetingOverlay } from "@/components/GreetingOverlay";
import {
  AgentModeMain,
  AgentModeProvider,
} from "@/components/AgentModeProvider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { JsonLd } from "@/components/JsonLd";
import { about } from "@/data/about";
import { buildIndexMarkdown } from "@/lib/agent-markdown";
import { getCurrentAge } from "@/lib/age";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/data/site";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Md Arman",
    "Arman",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Vue.js",
    "Nuxt",
    "Portfolio",
    "India",
  ],
  authors: [{ name: "Md Arman", url: SITE_URL }],
  creator: "Md Arman",
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/index.md",
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Md Arman",
    title: "Md Arman | Frontend Developer",
    description:
      "Md Arman is a frontend developer who builds fast, accessible, and scalable web experiences with a focus on thoughtful design and quality.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Arman | Frontend Developer",
    description:
      "Md Arman is a frontend developer who builds fast, accessible, and scalable web experiences with a focus on thoughtful design and quality.",
    creator: "@mdarman_dev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const age = await getCurrentAge(about.birthDate);
  const agentMarkdown = buildIndexMarkdown(age);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd />
        <ThemeProvider
          attribute="class"
          themes={["light", "dark" /* , "warm" */]}
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AgentModeProvider markdown={agentMarkdown}>
            <GreetingOverlay />
            <div className="mx-auto w-full px-4 pt-6 sm:pt-12 lg:w-2/3 xl:w-1/2">
              <Header />
              <main className="min-h-lvh">
                <AgentModeMain>{children}</AgentModeMain>
              </main>
              <Footer />
            </div>
          </AgentModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
