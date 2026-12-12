import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { getSiteStrings } from '../i18n/strings';
import { PageRoute } from '../types/embassy';
import { EthiopianFlag } from './EthiopianFlag';

interface SiteHeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  currentRoute,
  onNavigate,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const strings = getSiteStrings();

  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'mission', label: strings.nav.mission },
    { route: 'consular', label: strings.nav.consular },
    { route: 'economy', label: strings.nav.economy },
    { route: 'dispatches', label: strings.nav.dispatches },
    { route: 'contact', label: strings.nav.contact },
  ];

  const handleSelectRoute = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCD6CA] bg-[#F8F6F1]">
      <div className="h-[2px] w-full bg-[#114B2F]" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 lg:gap-8">
        {/* Zone 1: Single-line institutional wordmark + accurate national flag */}
        <button
          type="button"
          onClick={() => handleSelectRoute('home')}
          className="flex min-w-0 items-center gap-2.5 text-left whitespace-nowrap shrink-0 group"
        >
          <EthiopianFlag className="w-7 h-[19px] sm:w-8 sm:h-[22px]" label={strings.header.flagAria} />
          <span className="font-serif text-base font-semibold tracking-tight text-[#1A1917] group-hover:text-[#114B2F] transition-colors sm:text-lg">
            {strings.brandTitle}
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links (1024px+ to prevent 768px tablet overflow) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navItems.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleSelectRoute(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#114B2F] border-b-2 border-[#114B2F]'
                    : 'text-[#57534E] hover:text-[#1A1917] border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search trigger + responsive drawer trigger (<1024px) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={strings.header.searchAria}
            className="inline-flex h-10 items-center justify-center gap-2 border border-[#DCD6CA] bg-white px-3 text-xs font-medium text-[#1A1917] hover:border-[#114B2F] hover:text-[#114B2F] transition-colors whitespace-nowrap shrink-0 sm:h-9 sm:px-3.5"
          >
            <Search className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{strings.header.searchLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? strings.header.closeMenuAria : strings.header.openMenuAria}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DCD6CA] bg-white text-[#1A1917] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive tablet & mobile navigation drawer */}
      {mobileMenuOpen ? (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#DCD6CA] bg-[#F8F6F1] px-4 sm:px-6 py-3 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#DCD6CA]">
            <button
              type="button"
              onClick={() => handleSelectRoute('home')}
              className={`py-3 text-left text-base font-medium ${
                currentRoute === 'home' ? 'text-[#114B2F]' : 'text-[#1A1917]'
              }`}
            >
              {strings.nav.home}
            </button>
            {navItems.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleSelectRoute(item.route)}
                className={`py-3 text-left text-base font-medium ${
                  currentRoute === item.route ? 'text-[#114B2F]' : 'text-[#1A1917]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleSelectRoute('audit')}
              className={`py-3 text-left text-sm font-medium ${
                currentRoute === 'audit' ? 'text-[#114B2F]' : 'text-[#57534E]'
              }`}
            >
              {strings.nav.audit}
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
};
