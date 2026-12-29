import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profiles';
import { SafeImage } from './ProjectVisuals';

export function Hero() {
  return (
    <section id="home" className="hero-section border-b border-border-subtle py-16">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-[13px] font-medium text-on-surface-variant">
            {PROFILE.greeting}
          </span>
          <h1 className="font-display text-[36px] leading-[42px] sm:text-[48px] sm:leading-[54px] tracking-[-0.75px] font-bold text-on-surface text-balance">
            {PROFILE.headline}
          </h1>
          <p className="text-[18px] leading-[26px] font-semibold text-on-surface max-w-xl">
            {PROFILE.tagline}
          </p>
          <p className="text-[16px] leading-[26px] text-on-surface-variant max-w-prose text-pretty">
            {PROFILE.summary}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-primary text-on-primary text-[14px] font-medium hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              View Projects
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-surface text-on-surface border border-border-strong text-[14px] font-medium hover:bg-surface-container transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Resume</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors whitespace-nowrap"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 text-[14px] font-medium text-on-surface underline underline-offset-4 hover:text-on-surface-variant transition-colors whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-start lg:justify-end">
          <div className="w-full max-w-sm rounded-md border border-border-subtle bg-surface-container overflow-hidden">
            <SafeImage
              src={PROFILE.photoUrl}
              alt={PROFILE.fullName}
              fallbackTitle={PROFILE.fullName}
              fallbackKind="portrait"
              className="w-full aspect-square object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
