import { site } from "@/content/site";

const links = [
  { label: "X / Twitter", href: site.socials.x, hint: site.socials.handle },
  { label: "GitHub", href: site.socials.github, hint: "Quantumwoof/quantumwoof" },
];

export function Socials() {
  return (
    <div id="contact">
      <h2 className="text-base font-semibold tracking-tight text-white">Socials & contact</h2>
      <p className="mt-0.5 text-sm text-slate">
        Find Hosky on the network — tips and woofs welcome.
      </p>
      <ul className="mt-3 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 py-2.5 text-sm transition hover:text-electric"
            >
              <span className="text-white">{l.label}</span>
              <span className="font-mono text-xs text-slate-muted">{l.hint}</span>
            </a>
          </li>
        ))}
        <li>
          <a
            href={`mailto:${site.contact.email}`}
            className="flex items-center justify-between gap-3 py-2.5 text-sm transition hover:text-electric"
          >
            <span className="text-white">Email</span>
            <span className="font-mono text-xs text-[#fbbf24]">{site.contact.email}</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
