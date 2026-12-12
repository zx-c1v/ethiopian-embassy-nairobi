import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  AUDIT_MAPPING,
  CONFLICTING_ITEMS,
  MISSING_OR_UNVERIFIED_ITEMS,
  OFFICIAL_RESOURCES,
} from '../data/embassyData';
import { PageRoute } from '../types/embassy';
import { summarizeAuditStatus } from '../utils/embassySearch';

interface AuditPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const AuditPage: React.FC<AuditPageProps> = ({ onNavigate }) => {
  const summary = summarizeAuditStatus(AUDIT_MAPPING);

  return (
    <div className="bg-[#F8F6F1]">
      <Breadcrumb currentLabel="Content Audit & Migration Map" onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16 space-y-14">
        <header className="space-y-6 border-b border-[#DCD6CA] pb-8">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-widest uppercase text-[#991B1B]">
              Portfolio Transparency & Verification Record
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
              Original Website Content Audit & Migration Map
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-[#57534E]">
              Complete accounting of content discovered from <span className="font-mono text-sm">nairobi.mfa.gov.et</span> and verified official sources, mapped into this redesign without fabricating fees, policies, or inaccessible circulars.
            </p>
          </div>

          {/* Clean Hairlined Summary Strip */}
          <div className="grid grid-cols-2 divide-y divide-[#DCD6CA] border border-[#DCD6CA] bg-white sm:grid-cols-5 sm:divide-y-0 sm:divide-x">
            <div className="p-4">
              <p className="text-xs text-[#57534E]">Total Sections</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1A1917]">
                {summary.total}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#57534E]">Migrated</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#114B2F]">
                {summary.migrated}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#57534E]">Linked Externally</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1A1917]">
                {summary.linkedExternally}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-[#57534E]">Flagged for Review</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#B5892E]">
                {summary.flaggedForReview}
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 p-4">
              <p className="text-xs text-[#57534E]">Live Page Blocked</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#991B1B]">
                {summary.unreachableLive}
              </p>
            </div>
          </div>
        </header>

        {/* 1. Content Mapping Table */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1A1917]">
            1. Original Content → New Location Mapping
          </h2>
          <div className="overflow-x-auto border border-[#DCD6CA] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#DCD6CA] bg-[#EFECE4] text-xs uppercase tracking-wider text-[#57534E]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Original Section</th>
                  <th className="px-4 py-3 font-semibold">New Page</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Preservation & Verification Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6CA]">
                {AUDIT_MAPPING.map((row) => (
                  <tr key={row.originalSection} className="align-top">
                    <td className="px-4 py-4">
                      <p className="font-medium text-[#1A1917]">{row.originalSection}</p>
                      <p className="mt-0.5 font-mono text-xs text-[#57534E]">
                        {row.originalUrlOrSource}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(row.newRoute)}
                        className="text-left font-medium text-[#114B2F] underline-offset-4 hover:underline"
                      >
                        {row.newSectionLabel}
                      </button>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-xs font-medium text-[#1A1917]">
                      {row.migrationStatus}
                    </td>
                    <td className="px-4 py-4 text-xs leading-relaxed text-[#57534E]">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. Official Portals & Document Links Table */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1A1917]">
            2. Documents & Official Portals Linked
          </h2>
          <div className="overflow-x-auto border border-[#DCD6CA] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#DCD6CA] bg-[#EFECE4] text-xs uppercase tracking-wider text-[#57534E]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Portal / Resource</th>
                  <th className="px-4 py-3 font-semibold">Classification</th>
                  <th className="px-4 py-3 font-semibold">Target URL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6CA]">
                {OFFICIAL_RESOURCES.map((res) => (
                  <tr key={res.id} className="align-top">
                    <td className="px-4 py-3.5 font-medium text-[#1A1917]">{res.title}</td>
                    <td className="px-4 py-3.5 text-xs text-[#114B2F] whitespace-nowrap">
                      {res.format}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs">
                      <a
                        href={res.url}
                        target={res.url.startsWith('mailto:') ? undefined : '_blank'}
                        rel={res.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#114B2F] underline-offset-4 hover:underline break-all"
                      >
                        <span>{res.url}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Missing Information */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1A1917]">
            3. Missing Information Requiring Direct Verification
          </h2>
          <div className="divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]">
            {MISSING_OR_UNVERIFIED_ITEMS.map((entry) => (
              <div key={entry.item} className="py-5 space-y-1.5">
                <h3 className="font-serif text-lg font-semibold text-[#1A1917]">{entry.item}</h3>
                <p className="text-xs leading-relaxed text-[#57534E]">
                  <span className="font-semibold text-[#1A1917]">Audit Finding:</span> {entry.reason}
                </p>
                <p className="text-xs leading-relaxed text-[#991B1B]">
                  <span className="font-semibold">Next Verification Step:</span> {entry.actionNeeded}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Conflicting Information */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1A1917]">
            4. Conflicting Records Flagged for Human Review
          </h2>
          <div className="divide-y divide-[#DCD6CA] border-t border-b border-[#DCD6CA]">
            {CONFLICTING_ITEMS.map((entry) => (
              <div key={entry.topic} className="py-5 space-y-1.5">
                <h3 className="font-serif text-lg font-semibold text-[#1A1917]">{entry.topic}</h3>
                <p className="text-xs leading-relaxed text-[#57534E]">
                  <span className="font-semibold text-[#1A1917]">Conflict Observed:</span> {entry.conflict}
                </p>
                <p className="text-xs leading-relaxed text-[#114B2F]">
                  <span className="font-semibold">Editorial Resolution:</span> {entry.resolution}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
