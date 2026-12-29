import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ExperienceCard from "@/components/ExperienceCard";
import TagPill from "@/components/TagPill";
import { experience, leadership, skills, education, excites, links } from "@/data/content";

export default function Home() {
  return (
    <>
      <Hero />

      <Section title="what i do">
        {experience.map((e) => <ExperienceCard key={e.title} {...e} />)}
      </Section>

      <Section title="leadership">
        {leadership.map((e) => <ExperienceCard key={e.title} {...e} />)}
      </Section>

      <Section title="skills i have">
        <div className="space-y-4">
          {skills.map((group) => (
            <div key={group.category} className="space-y-2">
              <h3 className="text-sm font-medium text-fg">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <TagPill key={s}>{s}</TagPill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="education">
        {education.map((e) => <ExperienceCard key={e.title} {...e} />)}
      </Section>

      <Section title="what excites me">
        <p className="leading-relaxed text-muted">{excites}</p>
      </Section>

      <Section title="let's connect">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target={l.href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer"
                 className="text-accent underline-offset-4 hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
