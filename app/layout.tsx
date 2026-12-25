import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  GRID_LOADER_INIT_SCRIPT,
  GridLoader,
} from "@/components/desk/GridLoader";
import {
  AgentModeMain,
  AgentModeProvider,
} from "@/components/AgentModeProvider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { BlueprintGrid } from "@/components/desk/BlueprintGrid";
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
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const bricolageGrotesque = localFont({
  src: "./fonts/bricolage-grotesque/BricolageGrotesque-Variable.ttf",
  variable: "--font-bricolage-grotesque",
  weight: "200 800",
  display: "swap",
});

const instrumentSans = localFont({
  src: "./fonts/instrument-sans/InstrumentSans-Variable.ttf",
  variable: "--font-instrument-sans",
  weight: "400 700",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/caveat/Caveat-Variable.ttf",
  variable: "--font-caveat",
  weight: "400 700",
  display: "swap",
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
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0f" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const age = await getCurrentAge(about.birthDate);
  const agentMarkdown = buildIndexMarkdown(age);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bricolageGrotesque.variable} ${instrumentSans.variable} ${caveat.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: GRID_LOADER_INIT_SCRIPT }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd />
        <ThemeProvider
          attribute="class"
          themes={["light", "dark" /* , "warm" */]}
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <BlueprintGrid />
          <AgentModeProvider markdown={agentMarkdown}>
            <GridLoader />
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
