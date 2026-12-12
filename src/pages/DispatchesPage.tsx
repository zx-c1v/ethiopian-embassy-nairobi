import React, { useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { DISPATCHES, OFFICIAL_RESOURCES } from '../data/embassyData';
import { DispatchItem, PageRoute } from '../types/embassy';
import { filterDispatches } from '../utils/embassySearch';

interface DispatchesPageProps {
  onNavigate: (route: PageRoute) => void;
  selectedDispatchId: string | null;
  onSelectDispatch: (dispatchId: string | null) => void;
}

const DISPATCH_CATEGORIES: ('All' | DispatchItem['category'])[] = [
  'All',
  'Bilateral & Security',
  'Consular Directives',
  'Economic Diplomacy',
  'Diaspora Notices',
];

export const DispatchesPage: React.FC<DispatchesPageProps> = ({
  onNavigate,
  selectedDispatchId,
  onSelectDispatch,
}) => {
  const [category, setCategory] = useState<'All' | DispatchItem['category']>('All');
  const filtered = filterDispatches(DISPATCHES, category);
  const activeDispatch = DISPATCHES.find((d) => d.id === selectedDispatchId) ?? null;

  return (
    <div className="bg-[#F8F6F1]">
      <Breadcrumb currentLabel="Dispatches, Notices & Official Portals" onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16 space-y-16">
        <header className="space-y-4 border-b border-[#DCD6CA] pb-8">
          <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
            Press, Announcements & Official Register
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
            Dispatches & Public Notices
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#57534E]">
            Verified diplomatic updates, consular directives, bilateral agreements, and an index of official Ethiopian federal portals and document resources.
          </p>

          <div
            role="tablist"
            aria-label="Filter dispatches by category"
            className="mt-4 flex flex-wrap gap-1.5 border border-[#DCD6CA] bg-[#EFECE4] p-1.5"
          >
            {DISPATCH_CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[#114B2F] text-white'
                      : 'text-[#57534E] hover:bg-white hover:text-[#1A1917]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </header>

        {/* Press Room Split: Chronological Index + Wide Reading Sheet */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div
            className={`${
              activeDispatch ? 'lg:col-span-5' : 'lg:col-span-12'
            } divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]`}
          >
            {filtered.map((item) => {
              const isOpen = activeDispatch?.id === item.id;
              return (
                <article
                  id={item.id}
                  key={item.id}
                  className={`scroll-mt-24 py-6 px-3 transition-colors ${
                    isOpen ? 'bg-white' : 'hover:bg-white/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#114B2F]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.date}</span>
                    {item.status !== 'verified' ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#991B1B]">
                          {item.status === 'pending-chancery'
                            ? 'Local Circular Verification Pending'
                            : 'Summary Only — Live Archive Unreachable'}
                        </span>
                      </>
                    ) : null}
                  </div>
                  <h2 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#1A1917]">
                    {item.title}
                  </h2>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#57534E]">
                    {item.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#57534E]">{item.sourceAttribution}</span>
                    <button
                      type="button"
                      onClick={() => onSelectDispatch(isOpen ? null : item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#114B2F] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>{isOpen ? 'Close Reader' : 'Read Full Dispatch'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {activeDispatch ? (
            <aside
              aria-label="Full Dispatch Reader"
              className="lg:col-span-7 border border-[#DCD6CA] bg-white p-8 lg:p-10 self-start sticky top-24 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#DCD6CA] pb-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-medium text-[#114B2F]">{activeDispatch.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{activeDispatch.date}</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-[#1A1917]">
                    {activeDispatch.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDispatch(null)}
                  aria-label="Close dispatch reader"
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#DCD6CA] text-[#57534E] hover:text-[#1A1917] shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-w-prose space-y-4 text-sm sm:text-base leading-relaxed text-[#1A1917]">
                {activeDispatch.body.map((paragraph, index) => (
                  <p key={paragraph} className={index === 0 ? 'editorial-dropcap' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <p className="border-t border-[#DCD6CA] pt-4 text-xs text-[#57534E]">
                Source Attribution: {activeDispatch.sourceAttribution}
              </p>
            </aside>
          ) : null}
        </div>

        {/* Gazette Table: Official Portals & Document Archive */}
        <section id="official-portals" className="scroll-mt-24 space-y-6 border-t border-[#DCD6CA] pt-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium tracking-widest uppercase text-[#57534E]">
              Publications & Federal Digital Gateways
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#1A1917]">
              Official Document & Portal Register
            </h2>
            <p className="text-sm leading-relaxed text-[#57534E]">
              Verified external government portals and audit transparency notes regarding downloadable PDFs hosted on nairobi.mfa.gov.et.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#DCD6CA] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#DCD6CA] bg-[#EFECE4] text-xs uppercase tracking-wider text-[#57534E]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Resource & Description</th>
                  <th className="px-5 py-3.5 font-semibold">Issuing Authority</th>
                  <th className="px-5 py-3.5 font-semibold">Classification</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6CA]">
                {OFFICIAL_RESOURCES.map((res) => (
                  <tr key={res.id} className="align-top hover:bg-[#F8F6F1]/70">
                    <td className="px-5 py-4 max-w-md space-y-1">
                      <p className="font-serif text-base font-semibold text-[#1A1917]">{res.title}</p>
                      <p className="text-xs leading-relaxed text-[#57534E]">{res.description}</p>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-[#1A1917] whitespace-nowrap">
                      {res.issuer}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#57534E] whitespace-nowrap">
                      <span className="block font-medium text-[#114B2F]">{res.format}</span>
                      <span className="block">{res.availabilityNote}</span>
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <a
                        href={res.url}
                        target={res.url.startsWith('mailto:') ? undefined : '_blank'}
                        rel={res.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#114B2F] underline-offset-4 hover:underline"
                      >
                        <span>{res.url.startsWith('mailto:') ? 'Email Chancery' : 'Open Portal'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
