import React from 'react';
import { ExternalLink } from 'lucide-react';
import { EMBASSY_PROFILE } from '../data/embassyData';
import { getSiteStrings } from '../i18n/strings';
import { PageRoute } from '../types/embassy';
import { EthiopianFlag } from './EthiopianFlag';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const strings = getSiteStrings();

  return (
    <footer className="border-t border-[#DCD6CA] bg-[#EFECE4] text-[#1A1917]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Chancery Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <EthiopianFlag className="w-9 h-6" label={strings.header.flagAria} />
              <div>
                <p className="font-serif text-base font-semibold text-[#1A1917]">
                  {EMBASSY_PROFILE.officialName}
                </p>
                <p className="text-xs text-[#57534E]">{strings.brandLocation}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#57534E]">
              {EMBASSY_PROFILE.multilateralAccreditation}.
            </p>
            <dl className="space-y-1.5 text-sm text-[#1A1917]">
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{EMBASSY_PROFILE.physicalAddress}</dd>
              </div>
              <div>
                <dt className="sr-only">Postal Address</dt>
                <dd className="text-[#57534E]">{EMBASSY_PROFILE.postalAddress}</dd>
              </div>
              <div className="pt-1 font-mono text-xs tabular-nums">
                <a
                  href={`tel:${EMBASSY_PROFILE.telephonePrimary.replace(/\s+/g, '')}`}
                  className="text-[#114B2F] underline-offset-4 hover:underline"
                >
                  {EMBASSY_PROFILE.telephonePrimary}
                </a>
                <span className="mx-2 text-[#8A8378]" aria-hidden="true">·</span>
                <a
                  href={`mailto:${EMBASSY_PROFILE.emailPrimary}`}
                  className="text-[#114B2F] underline-offset-4 hover:underline"
                >
                  {EMBASSY_PROFILE.emailPrimary}
                </a>
              </div>
            </dl>
          </div>

          {/* Column 2: Mission Sections */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#57534E]">
              {strings.footer.directoryHeading}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  {strings.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('mission')}
                  className="text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  Mission, Leadership & Bilateral Ties
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('consular')}
                  className="text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  Consular, Visa & Passport Desk
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('economy')}
                  className="text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  Trade, Investment & Tourism
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dispatches')}
                  className="text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  Dispatches & Official Portals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  Chancery Hours & Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('audit')}
                  className="font-medium text-[#114B2F] underline-offset-4 hover:underline"
                >
                  {strings.footer.auditAction}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Government Gateways */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#57534E]">
              {strings.footer.portalsHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={EMBASSY_PROFILE.officialDomain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  <span>Original Official Portal (nairobi.mfa.gov.et)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.evisa.gov.et/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  <span>Ethiopian e-Visa Portal (evisa.gov.et)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://digitalmofa.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  <span>DigitalMOFA E-POA & Authentication</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.ics.gov.et/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  <span>Immigration & Citizenship Service (ics.gov.et)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://mfa.gov.et/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  <span>Ministry of Foreign Affairs (mfa.gov.et)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EMBASSY_PROFILE.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                >
                  <span>Ethiopian Embassy in Kenya (YouTube)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Portfolio Transparency Notice */}
        <div className="mt-12 border-t border-[#DCD6CA] pt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-xs leading-relaxed text-[#57534E]">
            {strings.footer.disclaimer}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('audit')}
            className="self-start md:self-auto text-xs font-medium text-[#114B2F] underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            {strings.footer.auditAction}
          </button>
        </div>
      </div>
    </footer>
  );
};
