import SafeImage from "./SafeImage";
import Rich from "@/lib/rich";
import type { Entry } from "@/data/content";

export default function ExperienceCard({ title, org, url, date, logo, bullets }: Entry) {
  return (
    <article className="flex gap-4 rounded-xl border border-line bg-card p-5 transition hover:border-accent/50">
      {logo && (
        <SafeImage
          src={logo}
          alt=""
          className="mt-0.5 h-10 w-10 shrink-0 rounded-md border border-line object-contain"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-medium">
            {title}
            {" • "}
            {url ? (
              <a href={url} target="_blank" rel="noreferrer"
                 className="text-accent underline-offset-4 hover:underline">
                {org}
              </a>
            ) : (
              org
            )}
          </h3>
          {date && <span className="shrink-0 text-xs text-muted">{date}</span>}
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted/60" />
              <span><Rich text={b} /></span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
