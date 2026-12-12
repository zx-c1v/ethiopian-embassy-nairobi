import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { EditorialImage } from '../components/EditorialImage';
import {
  BILATERAL_PILLARS,
  EMBASSY_IMAGES,
  EMBASSY_PROFILE,
  LEADERSHIP_RECORDS,
} from '../data/embassyData';
import { PageRoute } from '../types/embassy';

interface MissionPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const MissionPage: React.FC<MissionPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F8F6F1]">
      <Breadcrumb currentLabel="Mission, Leadership & Bilateral Relations" onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16 space-y-14">
        {/* Editorial Intro */}
        <header className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end border-b border-[#DCD6CA] pb-12">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
              About the Embassy & Permanent Mission
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
              Diplomatic Representation in Nairobi
            </h1>
            <p className="text-base leading-relaxed text-[#57534E]">
              The {EMBASSY_PROFILE.officialName} in Nairobi serves a dual diplomatic mandate: strengthening political, economic, security, and cultural relations with the Republic of Kenya, while acting as Ethiopia’s Permanent Mission to the United Nations Office at Nairobi (UNON), UNEP, and UN-Habitat.
            </p>
          </div>
          <div className="lg:col-span-6">
            <EditorialImage
              src={EMBASSY_IMAGES.simienHighlands}
              alt="Simien Mountains escarpment and green highlands of northern Ethiopia"
              caption="Fig. 4 — The Simien Mountains escarpment, northern Ethiopia."
              aspectClass="aspect-[16/9]"
            />
          </div>
        </header>

        {/* 70/30 Asymmetric Reading Canvas with Margin Verification Notes */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Main Column (70% / 8 cols): Bilateral Dossier */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-2 border-b border-[#DCD6CA] pb-5">
              <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
                Bilateral & Multilateral Dossier
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1A1917]">
                Strategic Pillars of Ethiopia–Kenya Cooperation
              </h2>
            </div>

            <div className="divide-y divide-[#DCD6CA] border-b border-[#DCD6CA]">
              {BILATERAL_PILLARS.map((pillar) => (
                <article id={pillar.id} key={pillar.id} className="scroll-mt-24 py-8 first:pt-0 space-y-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#B5892E]">
                      {pillar.index}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#1A1917]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="max-w-prose text-sm sm:text-base leading-relaxed text-[#57534E]">
                    {pillar.summary}
                  </p>
                  <ul className="max-w-prose space-y-2 pt-2 text-sm text-[#1A1917]">
                    {pillar.keyFacts.map((fact) => (
                      <li key={fact} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#114B2F]" aria-hidden="true" />
                        <span className="leading-relaxed">{fact}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Margin Sidebar (30% / 4 cols): Leadership & Directory Discrepancy Record */}
          <aside aria-label="Mission Leadership and Verification Notes" className="lg:col-span-4 space-y-8 lg:border-l lg:border-[#DCD6CA] lg:pl-8">
            <div className="space-y-4 border-b border-[#DCD6CA] pb-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#114B2F]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Verified Accreditation (2024–2026)</span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#57534E]">Head of Mission</p>
                <h2 className="mt-1 font-serif text-xl font-semibold text-[#1A1917]">
                  {LEADERSHIP_RECORDS.currentHeadOfMission.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  {LEADERSHIP_RECORDS.currentHeadOfMission.title}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-[#57534E]">
                {LEADERSHIP_RECORDS.currentHeadOfMission.verification}
              </p>

              <div className="border-t border-[#DCD6CA] pt-4">
                <p className="text-xs uppercase tracking-wider text-[#57534E]">Deputy Head of Mission</p>
                <p className="mt-1 font-serif text-base font-semibold text-[#1A1917]">
                  {LEADERSHIP_RECORDS.deputyHeadOfMission.name}
                </p>
                <p className="text-xs text-[#57534E]">
                  {LEADERSHIP_RECORDS.deputyHeadOfMission.title}
                </p>
              </div>
            </div>

            <div className="space-y-3 bg-[#EFECE4] border border-[#DCD6CA] p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#991B1B]">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Directory Records Requiring Review</span>
              </div>
              <p className="text-xs leading-relaxed text-[#1A1917]">
                Cached mirrors and older directories cite prior mission leadership. Preserved here for verification transparency:
              </p>
              <ul className="space-y-3 text-xs leading-relaxed text-[#57534E]">
                {LEADERSHIP_RECORDS.conflictingDirectoryEntries.map((entry) => (
                  <li key={entry.name} className="border-t border-[#DCD6CA] pt-2.5">
                    <span className="font-semibold text-[#1A1917] block">{entry.name}</span>
                    <span>{entry.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
