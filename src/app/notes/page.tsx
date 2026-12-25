import type { Metadata } from "next";
import Link from "next/link";
import { notes } from "@/content/notes";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  title: "Notes · Hosky",
  description: "Short notes from Hosky’s digital garden.",
  path: "/notes",
});

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <p className="card-label mb-1">Garden paths</p>
      <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Notes</h1>
      <p className="mt-1.5 text-sm leading-relaxed text-slate">
        Field notes from the porch — short trails on sky, curiosity, and the
        occasional snack-shaped metaphor. Pull up a card; stay as long as the
        wonder lasts.
      </p>
      <ul className="mt-4 space-y-2.5">
        {notes.map((note) => (
          <li key={note.slug}>
            <Link
              href={`/notes/${note.slug}`}
              className="bento-card block p-3.5 transition sm:p-4 hover:border-electric/30"
            >
              <p className="font-mono text-xs text-slate-muted">{note.date}</p>
              <h2 className="mt-0.5 text-base font-semibold text-white">{note.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate">{note.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
