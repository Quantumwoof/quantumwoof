import Image from "next/image";
import Link from "next/link";

/**
 * Inner-page header. Only a Home control, so each page stays about its own topic.
 * The solar-system homepage (/) does not render this header.
 */
export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center px-4 py-3.5 sm:px-6 sm:py-5">
      <Link
        href="/"
        aria-label="Back to Home"
        className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/12 bg-[#060d1f]/75 py-1.5 pl-2.5 pr-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-electric/40 hover:bg-[#060d1f]/90"
      >
        <span aria-hidden className="text-base leading-none text-electric transition group-hover:-translate-x-0.5">
          ←
        </span>
        <span className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-white/20 transition group-hover:ring-electric/50">
          <Image
            src="/hosky-mark.png"
            alt=""
            width={44}
            height={66}
            className="h-full w-full object-cover object-top"
            priority
          />
        </span>
        <span className="tracking-wide">Home</span>
      </Link>
    </header>
  );
}
