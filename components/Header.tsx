import Link from "next/link";
import { ModeToggle } from "@/components/theme/mode-toggle";
import { MyAvatar } from "@/components/Avatar";

const LINKS = [
  { label: "Exp", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
];

export const Header = () => {
  return (
    <header className="flex items-end justify-between">
      <MyAvatar />
      <nav className="flex items-center gap-2.5">
        <ul className="flex items-center gap-2">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="relative block w-fit cursor-pointer whitespace-nowrap rounded-lg p-0 text-base leading-[1.2rem] text-foreground/90 sm:px-2 sm:py-1"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ModeToggle />
      </nav>
    </header>
  );
};
