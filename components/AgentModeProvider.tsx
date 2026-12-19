"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { Check, Copy, X } from "lucide-react";

interface AgentModeContextValue {
  agentMode: boolean;
  toggleAgentMode: () => void;
}

const AgentModeContext = createContext<AgentModeContextValue | null>(null);

export function useAgentMode() {
  const ctx = useContext(AgentModeContext);
  if (!ctx) {
    throw new Error("useAgentMode must be used inside <AgentModeProvider>");
  }
  return ctx;
}

export function AgentModeProvider({
  markdown,
  children,
}: {
  markdown: string;
  children: ReactNode;
}) {
  const [agentMode, setAgentMode] = useState(false);

  return (
    <AgentModeContext.Provider
      value={{
        agentMode,
        toggleAgentMode: () => setAgentMode((prev) => !prev),
      }}
    >
      <MarkdownContext.Provider value={markdown}>
        {children}
      </MarkdownContext.Provider>
    </AgentModeContext.Provider>
  );
}

const MarkdownContext = createContext<string>("");

export function AgentModeMain({ children }: { children: ReactNode }) {
  const { agentMode, toggleAgentMode } = useAgentMode();
  const markdown = useContext(MarkdownContext);
  const [copied, setCopied] = useState(false);

  if (!agentMode) {
    return <>{children}</>;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section aria-label="Agent mode markdown view" className="py-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2">
        <span className="font-mono text-xs text-muted-foreground">
          Agent mode ·{" "}
          <a
            href="/index.md"
            className="text-foreground underline decoration-primary/70 underline-offset-4 hover:decoration-primary"
          >
            /index.md
          </a>
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-status-open" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" aria-hidden="true" />
                <span>Copy markdown</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={toggleAgentMode}
            className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-3.5" aria-hidden="true" />
            <span>Exit</span>
          </button>
        </div>
      </div>

      <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground sm:p-6 sm:text-sm">
        {markdown}
      </pre>
    </section>
  );
}
