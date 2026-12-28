import { ACHIEVEMENTS } from '../data/experience';

export function Achievements() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-headline text-[32px] leading-[40px] tracking-[-0.4px] font-semibold text-on-surface">
        Achievements
      </h2>
      {ACHIEVEMENTS.map((achievement) => (
        <article
          key={achievement.title}
          className="bg-surface border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-1.5"
        >
          <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
            {achievement.title}
          </h3>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">
            {achievement.description}
          </p>
        </article>
      ))}
    </div>
  );
}
