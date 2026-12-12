import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { CONSULAR_SERVICES, EMBASSY_PROFILE } from '../data/embassyData';
import { ConsularServiceItem, PageRoute } from '../types/embassy';
import { filterConsularServices } from '../utils/embassySearch';

interface ConsularPageProps {
  onNavigate: (route: PageRoute) => void;
}

const FILTER_TABS: { id: 'all' | ConsularServiceItem['category']; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'passport', label: 'Passports' },
  { id: 'visa', label: 'Visas & e-Visa' },
  { id: 'legalization', label: 'Power of Attorney' },
  { id: 'origin-id', label: 'Origin ID (Yellow Card)' },
  { id: 'vital-records', label: 'Vital Records' },
  { id: 'diaspora', label: 'Diaspora Support' },
];

const CATEGORY_TITLES: Record<ConsularServiceItem['category'], string> = {
  passport: 'Passports',
  visa: 'Entry Visas',
  legalization: 'Legalization',
  'origin-id': 'Origin ID',
  'vital-records': 'Civil Status',
  diaspora: 'Diaspora Support',
};

export const ConsularPage: React.FC<ConsularPageProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | ConsularServiceItem['category']>('all');
  const filteredServices = filterConsularServices(CONSULAR_SERVICES, activeFilter);

  return (
    <div className="bg-[#F8F6F1]">
      <Breadcrumb currentLabel="Consular, Visa & Passport Services" onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16 space-y-10">
        <header className="space-y-4 border-b border-[#DCD6CA] pb-8">
          <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
            Consular Section · State House Avenue
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
            Consular Services Manual
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#57534E]">
            Guidance compiled from Ministry of Foreign Affairs and Embassy procedures. This prototype does not process bookings, collect identity documents, or fabricate fee schedules; use the official government portals linked below or contact the Chancery on{' '}
            <span className="font-mono text-sm tabular-nums text-[#1A1917]">
              {EMBASSY_PROFILE.telephonePrimary}
            </span>.
          </p>

          <div
            role="tablist"
            aria-label="Filter consular services"
            className="mt-4 flex flex-wrap gap-1.5 border border-[#DCD6CA] bg-[#EFECE4] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#114B2F] text-white'
                      : 'text-[#57534E] hover:bg-white hover:text-[#1A1917]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Unboxed Editorial Consular Manual */}
        <div className="divide-y-2 divide-[#1A1917] border-b-2 border-[#1A1917]">
          {filteredServices.map((service) => (
            <section
              id={service.id}
              key={service.id}
              className="scroll-mt-24 py-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[#57534E]">
                    {CATEGORY_TITLES[service.category]}
                  </span>
                  <span aria-hidden="true" className="text-[#8A8378]">·</span>
                  {service.status === 'verified' ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#114B2F]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verified Federal Procedure</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#991B1B]">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fee Schedule Pending Chancery Verification</span>
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1917]">
                  {service.title}
                </h2>

                <p className="text-sm leading-relaxed text-[#57534E]">{service.summary}</p>

                <div className="border-t border-[#DCD6CA] pt-4 space-y-2 text-xs leading-relaxed text-[#57534E]">
                  <p>
                    <span className="font-semibold text-[#1A1917]">Eligibility:</span>{' '}
                    {service.eligibility}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1A1917]">Fee Guidance:</span>{' '}
                    {service.feeNote}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1A1917]">Verification Record:</span>{' '}
                    {service.verificationNote}
                  </p>
                </div>

                {service.officialPortal ? (
                  <div className="pt-1">
                    <a
                      href={service.officialPortal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#114B2F] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#0B3621] transition-colors whitespace-nowrap"
                    >
                      <span>Open {service.officialPortal.host}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-[#DCD6CA] lg:pl-10 space-y-7">
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
                    Required Documentation
                  </h3>
                  <ul className="max-w-prose space-y-2.5 text-sm text-[#1A1917]">
                    {service.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#114B2F]" aria-hidden="true" />
                        <span className="leading-relaxed">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#DCD6CA] pt-6 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#57534E]">
                    Application Procedure
                  </h3>
                  <ol className="max-w-prose space-y-2.5 text-sm">
                    {service.workflowSteps.map((step, idx) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="font-mono text-xs font-medium tabular-nums text-[#B5892E] pt-0.5">
                          {idx + 1}.
                        </span>
                        <span className="leading-relaxed text-[#57534E]">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
