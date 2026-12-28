import { SKILL_GROUPS } from '../data/skills';

export function Skills() {
  return (
    <section id="skills" className="bg-surface border-b border-border-subtle py-16">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
            Technical Skills
          </h2>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">
            Core languages, frameworks, databases, and developer tooling.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.title}
              className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-4"
            >
              <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded bg-surface-container text-[12px] font-medium text-on-surface"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
