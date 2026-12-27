"use client";

import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as React from "react";

import { cn } from "@/lib/utils";

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  );
}

const Skiper102 = () => {
  return (
    <div className="flex flex-col">
      <div className="-mt-36 mb-36 grid content-start justify-items-center gap-6 text-center">
        <span className="after:to-foreground relative max-w-[14ch] text-xs uppercase leading-tight opacity-40 after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:from-transparent after:content-['']">
          Hover to see border arrow tooltip
        </span>
      </div>
      <Tooltip>
        <TooltipTrigger>
          <div>
            <p>Tooltip</p>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Tooltip Content</p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
};

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  );
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "origin-(--radix-tooltip-content-transform-origin) animate-in bg-background text-foreground shadow-[0_0_0_1px_var(--color-border)] fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 group z-50 w-fit min-w-[74px] text-balance rounded-full px-3 py-2 text-center text-xs leading-tight select-none",
          className,
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow asChild>
          <span className="flex items-start justify-center">
            <ArrowSvg />
          </span>
        </TooltipPrimitive.Arrow>
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export { Skiper102, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };

const ArrowSvg = (props: React.ComponentProps<"svg">) => (
  <svg
    width="31"
    height="11"
    viewBox="0 0 31 11"
    fill="none"
    className="mt-[-1px]"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M 30.547 1 C 28.932 1 24.337 1.419 20.217 5 C 19.05 6.012 17.983 7.134 17.031 8.35 C 16.241 9.363 14.567 9.363 13.777 8.35 C 12.825 7.134 11.758 6.012 10.591 5 C 6.47 1.419 2.339 1 0.424 1 L 0.424 0 L 30.547 0 Z"
      fill="var(--color-background)"
    />
    <path
      d="M 0.398 1 C 2.314 1 6.446 1.42 10.565 5 C 11.732 6.013 12.799 7.135 13.752 8.352 C 14.517 9.332 16.112 9.363 16.93 8.443 L 17.006 8.352 C 17.958 7.135 19.025 6.013 20.192 5 C 24.312 1.42 28.907 1 30.522 1 L 30.522 2 C 29.039 2 24.718 2.392 20.849 5.755 C 19.731 6.725 18.708 7.8 17.795 8.965 C 16.605 10.492 14.153 10.492 12.963 8.965 C 12.05 7.8 11.027 6.725 9.909 5.755 C 6.271 2.593 2.645 2.059 0.753 2.005 L 0.398 2 Z"
      fill="var(--color-border)"
    />
  </svg>
);
