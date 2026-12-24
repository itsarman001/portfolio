import { HandUnderline } from "@/components/desk/DeskAccents";

export const SectionHeading = ({ children }: { children: React.ReactNode }) => {
  return (
    <h2 className="relative inline-block font-heading text-xl font-bold tracking-tight text-foreground dark:font-sans dark:text-base dark:font-medium dark:tracking-normal dark:text-primary/90">
      <span>{children}</span>
      <HandUnderline className="mt-0.5" />
    </h2>
  );
};
