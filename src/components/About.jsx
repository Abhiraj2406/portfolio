import { PROFILE } from '../data/profiles';
import { FOCUS_AREAS } from '../data/skills';

export function About() {
  return (
    <section id="about" className="bg-surface-container border-b border-border-subtle py-16">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4">
          <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
            About Me
          </h2>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-5">
          <p className="text-[16px] leading-[26px] text-on-surface text-pretty">
            {PROFILE.aboutProse}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area}
                className="bg-surface border border-border-subtle rounded p-4 text-[14px] font-medium text-on-surface"
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
