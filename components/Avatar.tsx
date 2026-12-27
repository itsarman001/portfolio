import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { about } from "@/data/about";
import { cn } from "@/lib/utils";

interface MyAvatarProps {
  className?: string;
  asLink?: boolean;
}

export const MyAvatar = ({ className, asLink = true }: MyAvatarProps) => {
  const avatar = (
    <Avatar
      className={cn(
        "size-8 rounded-lg ring-1 ring-border transition-shadow after:rounded-[inherit]",
        asLink && "hover:ring-2",
        className,
      )}
    >
      <AvatarImage
        src="/avatar.webp"
        alt={about.name}
        className="rounded-[inherit]"
      />
      <AvatarFallback className="rounded-[inherit] text-sm font-semibold">
        MA
      </AvatarFallback>
    </Avatar>
  );

  if (!asLink) {
    return avatar;
  }

  return (
    <Link href="/" aria-label="Home" className="shrink-0">
      {avatar}
    </Link>
  );
};
