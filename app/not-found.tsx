import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="py-12">
      <div className="space-y-3">
        <p className="text-sm font-mono text-muted-foreground">
          404 · Page not found
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Nothing here.
        </h1>

        <p className="text-base text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>

        <div className="pt-2">
          <Link href="/" className={cn(buttonVariants(), "rounded-sm")}>
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
