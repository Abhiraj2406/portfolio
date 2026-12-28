import { PROFILE } from '../data/profiles';

export function Education() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
        Education
      </h2>
      <article className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-2">
        <span className="text-[13px] font-medium font-mono tabular-nums text-on-surface-variant">
          {PROFILE.education.period}
        </span>
        <h3 className="text-[20px] leading-[28px] font-semibold text-on-surface">
          {PROFILE.education.institution}
        </h3>
        <p className="text-[16px] leading-[26px] text-on-surface-variant">
          {PROFILE.education.degree}
        </p>
      </article>
    </div>
  );
}
