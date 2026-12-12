import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { EditorialImage } from '../components/EditorialImage';
import { EMBASSY_IMAGES, EMBASSY_PROFILE } from '../data/embassyData';
import { PageRoute } from '../types/embassy';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F8F6F1]">
      <Breadcrumb currentLabel="Chancery Contact & Office Hours" onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16 space-y-12">
        <header className="space-y-4 border-b border-[#DCD6CA] pb-8">
          <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
            Nairobi Chancery Directory
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
            Contact & Visiting Information
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#57534E]">
            Located on State House Avenue in Kilimani Ward, Nairobi. Visitors are advised to confirm public holiday closures and document drop-off hours before attending the Chancery in person.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 7 columns: Unboxed Institutional Directory Ledger */}
          <div className="lg:col-span-7 border-t-2 border-b-2 border-[#1A1917]">
            <dl className="divide-y divide-[#DCD6CA]">
              <div className="py-6 grid grid-cols-1 gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-[#57534E] flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#114B2F]" aria-hidden="true" />
                  <span>Chancery Address</span>
                </dt>
                <dd className="sm:col-span-8 space-y-1 text-sm text-[#1A1917]">
                  <p className="font-medium">{EMBASSY_PROFILE.physicalAddress}</p>
                  <p className="text-[#57534E]">{EMBASSY_PROFILE.postalAddress}</p>
                  <a
                    href={EMBASSY_PROFILE.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-2 text-xs font-medium text-[#114B2F] underline underline-offset-4"
                  >
                    <span>Locate State House Avenue on Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-6 grid grid-cols-1 gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  Working Hours
                </dt>
                <dd className="sm:col-span-8 space-y-1.5 text-sm text-[#1A1917]">
                  <p className="font-medium">{EMBASSY_PROFILE.officeHours.days}</p>
                  <p className="font-mono text-xs tabular-nums text-[#1A1917]">
                    Morning Session: {EMBASSY_PROFILE.officeHours.morning}
                  </p>
                  <p className="font-mono text-xs tabular-nums text-[#1A1917]">
                    Afternoon Session: {EMBASSY_PROFILE.officeHours.afternoon}
                  </p>
                  <p className="text-xs text-[#57534E] pt-1">
                    Closed: {EMBASSY_PROFILE.officeHours.closed}.
                  </p>
                </dd>
              </div>

              <div className="py-6 grid grid-cols-1 gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-[#57534E] flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#114B2F]" aria-hidden="true" />
                  <span>Telephone & Fax</span>
                </dt>
                <dd className="sm:col-span-8 space-y-2 text-sm">
                  <div>
                    <a
                      href={`tel:${EMBASSY_PROFILE.telephonePrimary.replace(/\s+/g, '')}`}
                      className="font-mono text-sm font-medium tabular-nums text-[#114B2F] underline-offset-4 hover:underline"
                    >
                      {EMBASSY_PROFILE.telephonePrimary}
                    </a>
                    <span className="ml-2 text-xs text-[#57534E]">(Primary Chancery Line)</span>
                  </div>
                  <p className="font-mono text-xs tabular-nums text-[#57534E]">
                    Secondary: {EMBASSY_PROFILE.telephoneSecondary} · Fax: {EMBASSY_PROFILE.fax}
                  </p>
                  <p className="text-xs text-[#57534E]">
                    Additional directory listings: {EMBASSY_PROFILE.telephoneAdditional}
                  </p>
                </dd>
              </div>

              <div className="py-6 grid grid-cols-1 gap-2 sm:grid-cols-12">
                <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-[#57534E] flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#114B2F]" aria-hidden="true" />
                  <span>Email & Channels</span>
                </dt>
                <dd className="sm:col-span-8 space-y-2 text-sm">
                  <div>
                    <a
                      href={`mailto:${EMBASSY_PROFILE.emailPrimary}`}
                      className="font-medium text-[#114B2F] underline-offset-4 hover:underline"
                    >
                      {EMBASSY_PROFILE.emailPrimary}
                    </a>
                    <span className="ml-2 text-xs text-[#57534E]">(Official Ministry Address)</span>
                  </div>
                  <p className="text-xs text-[#57534E]">
                    Legacy directory email: {EMBASSY_PROFILE.emailLegacy}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4 text-xs">
                    <a
                      href={EMBASSY_PROFILE.officialDomain}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#114B2F] underline underline-offset-4"
                    >
                      <span>nairobi.mfa.gov.et</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <a
                      href={EMBASSY_PROFILE.youtubeChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#114B2F] underline underline-offset-4"
                    >
                      <span>Official YouTube Channel</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <EditorialImage
              src={EMBASSY_IMAGES.nairobiAvenue}
              alt="Tree-lined diplomatic avenue near State House Avenue in Nairobi"
              caption="Fig. 7 — State House Avenue diplomatic precinct, Kilimani Ward, Nairobi."
              aspectClass="aspect-[4/3]"
            />

            <div className="border border-[#DCD6CA] bg-[#EFECE4] p-6 space-y-2">
              <h2 className="font-serif text-lg font-semibold text-[#1A1917]">
                Official Transactions Notice
              </h2>
              <p className="text-xs leading-relaxed text-[#57534E]">
                This independent portfolio prototype does not collect personal data, passport numbers, or online bookings. Use the Chancery phone/email channels above or verified federal portals (<span className="font-mono">evisa.gov.et</span>, <span className="font-mono">digitalmofa.com</span>) for official submissions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
