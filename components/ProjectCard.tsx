import SafeImage from "./SafeImage";
import TagPill from "./TagPill";
import Rich from "@/lib/rich";
import type { Project } from "@/data/content";

export default function ProjectCard({ title, logo, summary, url, prd, repo, points, tags }: Project) {
  const links = [
    { label: "Try it", href: url },
    { label: "Read the PRD", href: prd },
    { label: "View code", href: repo },
  ];

  return (
    <article className="rounded-xl border border-line bg-card p-5 transition hover:border-accent/50">
      <div className="flex items-start gap-4">
        <SafeImage src={logo} alt="" className="h-11 w-11 shrink-0 rounded-[11px] ring-1 ring-line" />
        <div className="min-w-0">
          <h3 className="font-medium">
            <a href={url} target="_blank" rel="noreferrer"
               className="text-accent underline-offset-4 hover:underline">
              {title}
            </a>
          </h3>
          <p className="mt-0.5 text-sm leading-relaxed">{summary}</p>
        </div>
      </div>
      <dl className="mt-5 space-y-3 text-sm leading-relaxed">
        {points.map((p) => (
          <div key={p.label} className="sm:flex sm:gap-4">
            <dt className="shrink-0 font-medium sm:w-20">{p.label}</dt>
            <dd className="text-muted"><Rich text={p.text} /></dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((t) => <TagPill key={t}>{t}</TagPill>)}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer"
               className="text-accent underline-offset-4 hover:underline">
              {l.label}<span className="sr-only">: {title}</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
