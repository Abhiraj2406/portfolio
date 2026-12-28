import { EXPERIENCE } from '../data/experience';

export function Experience() {
  return (
    <section id="experience" className="bg-surface border-b border-border-subtle py-16">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
            Work Experience
          </h2>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">
            Open-source engineering and freelance web development.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {EXPERIENCE.map((item) => (
            <article
              key={item.role}
              className="bg-surface-container border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-2.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                  {item.role}
                </h3>
                <span className="text-[12px] font-medium text-on-surface-variant">
                  {item.organization}
                </span>
              </div>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                {item.description}
              </p>
              <div className="mt-auto pt-3 border-t border-border-subtle text-[12px] text-on-surface-variant">
                {item.focusAreas.join(' · ')}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
