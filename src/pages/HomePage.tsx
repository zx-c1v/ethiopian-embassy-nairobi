import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import {
  BILATERAL_PILLARS,
  CONSULAR_SERVICES,
  DISPATCHES,
  ECONOMY_SECTORS,
  EMBASSY_IMAGES,
  EMBASSY_PROFILE,
  LEADERSHIP_RECORDS,
  OFFICIAL_RESOURCES,
} from '../data/embassyData';
import { PageRoute } from '../types/embassy';

interface HomePageProps {
  onNavigate: (route: PageRoute, anchorId?: string) => void;
  onSelectDispatch: (dispatchId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectDispatch }) => {
  const leadDispatch = DISPATCHES[0];
  const secondaryDispatches = DISPATCHES.slice(1, 5);
  const featuredPortals = OFFICIAL_RESOURCES.slice(0, 4);

  return (
    <div>
      {/* 1. Asymmetric Diplomatic Hero */}
      <section className="border-b border-[#DCD6CA] bg-[#F8F6F1]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 lg:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-wider uppercase text-[#114B2F]">
                  Nairobi Chancery · Kenya & UNON
                </p>
                <h1 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#1A1917] sm:text-4xl lg:text-[2.65rem]">
                  Embassy of the Federal Democratic Republic of Ethiopia
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-[#57534E]">
                  Official diplomatic mission to the Republic of Kenya and Permanent Mission to the United Nations Office at Nairobi (UNON), serving Ethiopian citizens, travelers, and bilateral partners from State House Avenue.
                </p>
              </div>

              <div className="space-y-4 pt-1">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('consular')}
                    className="inline-flex items-center gap-2.5 bg-[#114B2F] px-5 py-3 text-sm font-medium text-white hover:bg-[#0B3621] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Consular Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 border-b border-[#1A1917] pb-0.5 text-sm font-medium text-[#1A1917] hover:text-[#114B2F] hover:border-[#114B2F] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Chancery Hours & Contact</span>
                  </button>
                </div>

                <p className="text-xs text-[#57534E]">
                  Official reference domain:{' '}
                  <a
                    href={EMBASSY_PROFILE.officialDomain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[#114B2F] underline-offset-4 hover:underline"
                  >
                    nairobi.mfa.gov.et
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="flex-1 overflow-hidden border border-[#DCD6CA] bg-[#EFECE4]">
                <img
                  src={EMBASSY_IMAGES.addisSkyline}
                  alt="Addis Ababa civic skyline framed by the Entoto hills at golden hour"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[250px] lg:max-h-[410px] w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                Fig. 1 — Civic skyline of Addis Ababa and the Entoto highlands, Ethiopia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Operational Chancery Strip */}
      <section aria-label="Chancery Operational Summary" className="border-b border-[#DCD6CA] bg-[#EFECE4]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#DCD6CA] px-4 sm:px-6 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="py-4 sm:pr-6">
            <p className="text-xs font-medium text-[#57534E]">Chancery Address</p>
            <p className="mt-1 text-sm font-medium text-[#1A1917]">State House Avenue, Nairobi</p>
          </div>
          <div className="py-4 sm:px-6">
            <p className="text-xs font-medium text-[#57534E]">Working Hours (Mon – Fri)</p>
            <p className="mt-1 font-mono text-xs font-medium tabular-nums text-[#1A1917]">
              08:00–12:30 · 14:00–17:30 EAT
            </p>
          </div>
          <div className="py-4 sm:pr-6 lg:px-6">
            <p className="text-xs font-medium text-[#57534E]">Telephone</p>
            <a
              href={`tel:${EMBASSY_PROFILE.telephonePrimary.replace(/\s+/g, '')}`}
              className="mt-1 block font-mono text-xs font-medium tabular-nums text-[#114B2F] underline-offset-4 hover:underline"
            >
              {EMBASSY_PROFILE.telephonePrimary}
            </a>
          </div>
          <div className="py-4 sm:pl-6">
            <p className="text-xs font-medium text-[#57534E]">Official Email</p>
            <a
              href={`mailto:${EMBASSY_PROFILE.emailPrimary}`}
              className="mt-1 block text-sm font-medium text-[#114B2F] underline-offset-4 hover:underline truncate"
            >
              {EMBASSY_PROFILE.emailPrimary}
            </a>
          </div>
        </div>
      </section>

      {/* 3. Consular Services Ledger (Asymmetric 4/8 Layout) */}
      <section className="border-b border-[#DCD6CA] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
                  Consular & Citizen Desk
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#1A1917]">
                  Passports, Visas & Legalization
                </h2>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  Procedural guidance mapped from Embassy and Ministry of Foreign Affairs requirements. Electronic visa applications and powers of attorney route directly to official federal platforms.
                </p>
              </div>

              <div className="border-t border-[#DCD6CA] pt-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                  Direct Official Gateways
                </p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a
                      href="https://www.evisa.gov.et/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#114B2F] hover:underline underline-offset-4"
                    >
                      <span>Ethiopian e-Visa (evisa.gov.et)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://digitalmofa.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#114B2F] hover:underline underline-offset-4"
                    >
                      <span>DigitalMOFA E-POA (digitalmofa.com)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.ics.gov.et/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#114B2F] hover:underline underline-offset-4"
                    >
                      <span>Immigration & Citizenship (ics.gov.et)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('consular')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#114B2F] hover:underline underline-offset-4"
                >
                  <span>Full Consular Manual</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]">
              {CONSULAR_SERVICES.map((service, index) => (
                <div
                  key={service.id}
                  className="py-5 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-1 font-mono text-xs font-medium tabular-nums text-[#B5892E]">
                    0{index + 1}
                  </div>
                  <div className="sm:col-span-8 space-y-1.5">
                    <h3 className="font-serif text-xl font-medium text-[#1A1917]">
                      <button
                        type="button"
                        onClick={() => onNavigate('consular', service.id)}
                        className="text-left hover:text-[#114B2F] transition-colors"
                      >
                        {service.title}
                      </button>
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57534E]">{service.summary}</p>
                    <p className="text-xs text-[#57534E]">
                      {service.status === 'verified'
                        ? 'Verified portal procedure'
                        : 'Fee table pending direct Chancery confirmation'}
                    </p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    <button
                      type="button"
                      onClick={() => onNavigate('consular', service.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#114B2F] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>View Checklist</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dispatches, Official Notices & Publications (Broadsheet 7/5 Split) */}
      <section className="border-b border-[#DCD6CA] bg-[#F8F6F1]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 lg:py-16">
          <div className="flex flex-col gap-3 border-b border-[#DCD6CA] pb-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-widest uppercase text-[#991B1B]">
                Official Bulletins & Press Register
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1A1917]">
                Announcements, News & Publications
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dispatches')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#114B2F] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              <span>All Dispatches & Document Register</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Lead Broadsheet Article */}
            <article className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#57534E]">
                <span className="font-medium text-[#114B2F]">{leadDispatch.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{leadDispatch.date}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#1A1917]">
                <button
                  type="button"
                  onClick={() => onSelectDispatch(leadDispatch.id)}
                  className="text-left hover:text-[#114B2F] transition-colors"
                >
                  {leadDispatch.title}
                </button>
              </h3>
              <p className="editorial-dropcap text-sm sm:text-base leading-relaxed text-[#1A1917]">
                {leadDispatch.body[0]}
              </p>
              <p className="text-sm leading-relaxed text-[#57534E]">{leadDispatch.body[1]}</p>
              <div className="border-t border-[#DCD6CA] pt-4 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#57534E]">{leadDispatch.sourceAttribution}</span>
                <button
                  type="button"
                  onClick={() => onSelectDispatch(leadDispatch.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#114B2F] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <span>Read Full Dispatch</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Right Rail: Recent Bulletins & Publications */}
            <div className="lg:col-span-5 space-y-8 border-t border-[#DCD6CA] pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <div className="space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
                  Recent Embassy Notices
                </h3>
                <div className="divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]">
                  {secondaryDispatches.map((item) => (
                    <article key={item.id} className="py-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-medium text-[#114B2F]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.date}</span>
                      </div>
                      <h4 className="font-serif text-base font-medium text-[#1A1917]">
                        <button
                          type="button"
                          onClick={() => onSelectDispatch(item.id)}
                          className="text-left hover:text-[#114B2F] transition-colors"
                        >
                          {item.title}
                        </button>
                      </h4>
                    </article>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
                  Verified Federal Portals & Publications
                </h3>
                <ul className="space-y-2 text-xs">
                  {featuredPortals.map((res) => (
                    <li key={res.id} className="flex items-center justify-between gap-2">
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#1A1917] hover:text-[#114B2F] underline-offset-4 hover:underline"
                      >
                        <span>{res.title}</span>
                        <ExternalLink className="h-3 w-3 text-[#57534E] shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Diplomatic Relations, Leadership & Trade Overview */}
      <section className="border-b border-[#DCD6CA] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 lg:py-16 space-y-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <EditorialImage
                src={EMBASSY_IMAGES.nairobiAvenue}
                alt="Sunlit tree-lined diplomatic avenue in Nairobi, Kenya"
                caption="Fig. 2 — Nairobi diplomatic precinct surrounding State House Avenue."
                aspectClass="aspect-[4/3]"
              />

              <div className="border-t border-b border-[#DCD6CA] py-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
                  Head of Mission
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1A1917]">
                  {LEADERSHIP_RECORDS.currentHeadOfMission.name}
                </h3>
                <p className="text-xs leading-relaxed text-[#57534E]">
                  {LEADERSHIP_RECORDS.currentHeadOfMission.title}
                </p>
                <p className="text-xs leading-relaxed text-[#57534E]">
                  Deputy Head of Mission: {LEADERSHIP_RECORDS.deputyHeadOfMission.name}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('mission')}
                  className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#114B2F] hover:underline underline-offset-4"
                >
                  <span>Leadership & Directory Verification Notes</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-2.5">
                <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
                  Bilateral & Multilateral Diplomacy
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#1A1917]">
                  Ethiopia–Kenya Relations & UNON Mandate
                </h2>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  Anchored by the 2012 Special Status Agreement, cross-border infrastructure corridors, renewable power integration, and joint security mechanisms, the Mission represents Ethiopia in Kenya and before UNEP and UN-Habitat.
                </p>
              </div>

              <div className="divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]">
                {BILATERAL_PILLARS.map((pillar) => (
                  <div key={pillar.id} className="py-4 grid grid-cols-1 gap-1.5 sm:grid-cols-12">
                    <div className="sm:col-span-1 font-mono text-xs font-medium tabular-nums text-[#B5892E] pt-0.5">
                      {pillar.index}
                    </div>
                    <div className="sm:col-span-11 space-y-1">
                      <h3 className="font-serif text-lg font-medium text-[#1A1917]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#57534E]">{pillar.summary}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('mission')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#114B2F] hover:underline underline-offset-4"
              >
                <span>Read Full Bilateral Dossier</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Trade, Investment & Tourism Summary Band */}
          <div className="border-t border-[#DCD6CA] pt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
                  Economic Diplomacy
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1917]">
                  Trade, Investment & Tourism Cooperation
                </h2>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  In partnership with the Kenya National Chamber of Commerce and Industry (KNCCI), the Embassy connects regional investors with Ethiopia’s liberalizing financial, telecom, manufacturing, and hospitality sectors.
                </p>
              </div>
              <ul className="divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA] text-sm">
                {ECONOMY_SECTORS.slice(0, 3).map((sector) => (
                  <li key={sector.title} className="py-3 font-medium text-[#1A1917]">
                    {sector.title}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('economy')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#114B2F] hover:underline underline-offset-4"
              >
                <span>Explore Trade, Investment & Tourism</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={EMBASSY_IMAGES.eastAfricaHighway}
                alt="Highland transport highway crossing East African savannah corridors"
                caption="Fig. 3 — Regional highway infrastructure supporting cross-border East African trade."
                aspectClass="aspect-[16/9]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Useful Chancery & Audit Transparency Strip */}
      <section className="bg-[#F8F6F1]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="border-t border-b border-[#DCD6CA] py-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-serif text-2xl font-semibold text-[#1A1917]">
                Chancery Inquiries & Source Verification
              </h2>
              <p className="text-sm leading-relaxed text-[#57534E]">
                Direct access to live pages on <span className="font-mono text-xs">nairobi.mfa.gov.et</span> was restricted in this environment; all unverified fee schedules, printable forms, and conflicting directory records are documented in the Content Audit.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="bg-[#114B2F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B3621] transition-colors whitespace-nowrap"
              >
                Chancery Contact
              </button>
              <button
                type="button"
                onClick={() => onNavigate('audit')}
                className="border border-[#DCD6CA] bg-white px-5 py-2.5 text-sm font-medium text-[#1A1917] hover:border-[#114B2F] transition-colors whitespace-nowrap"
              >
                Content Audit Map
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
