"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmailCopyLinkProps {
  email: string;
  className?: string;
}

export function EmailCopyLink({ email, className }: EmailCopyLinkProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <span className="group relative inline-block">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `Copied ${email}` : `Copy ${email}`}
        className={cn(
          "cursor-pointer rounded-sm text-muted-foreground underline decoration-foreground/30 decoration-1 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className,
        )}
      >
        {email}
      </button>

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-1 right-0 inline-flex items-center gap-1 rounded-sm text-[11px] leading-none text-muted-foreground transition-all duration-150 [motion-reduce:transition-none]",
          copied
            ? "translate-y-0 text-foreground opacity-100"
            : "translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100",
        )}
      >
        {copied ? (
          <>
            <Check className="size-3" />
            <span>Copied</span>
          </>
        ) : (
          <Copy className="size-3" />
        )}
      </span>
    </span>
  );
}
