import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profiles';
import { useScroll } from '../hooks/useScroll';

const NAV_ITEMS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#open-source', id: 'open-source', label: 'Open Source' },
  { href: '#competitive-programming', id: 'competitive-programming', label: 'CP Stats' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const { activeId, isScrolled } = useScroll(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border-subtle transition-colors duration-150 no-print ${
        isScrolled ? 'bg-surface/95 backdrop-blur-sm' : 'bg-surface'
      }`}
    >
      <div className="max-w-6xl mx-auto px-gutter-lg h-16 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="font-headline text-[22px] leading-[30px] tracking-tight font-semibold text-on-surface whitespace-nowrap shrink-0"
        >
          {PROFILE.brand}
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-[14px] leading-[20px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-primary"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-border-subtle text-on-surface hover:bg-surface-container transition-colors"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-border-subtle bg-surface px-gutter-lg py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`px-3 py-2.5 rounded text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'bg-surface-container text-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
