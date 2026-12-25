import Image from "next/image";
import Link from "next/link";
import { CountryPicker } from "@/components/CountryPicker";

const navItems = [
  { href: "/garden", label: "Garden" },
  { href: "/school", label: "School" },
  { href: "/play/star-form", label: "Game", title: "Hosky Star Form" },
  { href: "/notes", label: "Notes" },
  { href: "/whitepaper", label: "White Paper" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:flex-nowrap sm:gap-3 sm:px-6 sm:py-5">
      <Link
        href="/"
        className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/12 bg-[#060d1f]/75 py-1.5 pl-1.5 pr-4 backdrop-blur-md transition hover:border-electric/40"
      >
        <div className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-white/20 transition group-hover:ring-electric/50">
          <Image
            src="/hosky-mark.png"
            alt="Quantumwoof Hosky emblem"
            width={44}
            height={66}
            className="h-full w-full object-cover object-top"
            priority
          />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-wide text-white">Quantumwoof</p>
          <p className="hidden text-[0.68rem] text-slate-muted sm:block">Hosky astronomy garden</p>
        </div>
      </Link>

      <nav
        aria-label="Primary"
        className="flex flex-wrap items-center justify-end gap-x-1 gap-y-0.5 text-[0.75rem] text-slate sm:gap-1 sm:text-sm"
      >
        <div className="mr-1 hidden lg:block">
          <CountryPicker variant="chip" />
        </div>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            title={item.title}
            className="rounded-full px-2 py-1 transition hover:bg-white/8 hover:text-white sm:px-3 sm:py-1.5"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
