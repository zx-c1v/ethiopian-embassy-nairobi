import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { EditorialImage } from '../components/EditorialImage';
import { ECONOMY_SECTORS, EMBASSY_IMAGES } from '../data/embassyData';
import { PageRoute } from '../types/embassy';

interface EconomyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const EconomyPage: React.FC<EconomyPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F8F6F1]">
      <Breadcrumb currentLabel="Trade, Investment & Tourism" onNavigate={onNavigate} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16 space-y-16">
        {/* Top Asymmetric Split */}
        <header className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center border-b border-[#DCD6CA] pb-12">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-[#114B2F]">
              Economic Diplomacy & Regional Integration
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]">
              Trade, Investment & Tourism Cooperation
            </h1>
            <p className="text-base leading-relaxed text-[#57534E]">
              Working alongside commercial bodies including the Kenya National Chamber of Commerce and Industry (KNCCI), the Embassy advances bilateral trade, cross-border transport and energy links, AfCFTA border facilitation, and “Promote Ethiopia” tourism initiatives.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://www.investethiopia.gov.et/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#114B2F] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#0B3621] transition-colors"
              >
                <span>Ethiopian Investment Commission</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://visitethiopia.et/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#DCD6CA] bg-white px-5 py-2.5 text-xs font-medium text-[#1A1917] hover:border-[#114B2F] transition-colors"
              >
                <span>Visit Ethiopia Portal</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={EMBASSY_IMAGES.eastAfricaHighway}
              alt="Modern East African highland transport highway connecting trade corridors"
              caption="Fig. 5 — Regional transport corridor infrastructure linking Kenya and Ethiopia."
              aspectClass="aspect-[16/9]"
            />
          </div>
        </header>

        {/* Bottom 5/7 Broadsheet Split: Cultural Heritage + 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-6">
            <EditorialImage
              src={EMBASSY_IMAGES.lalibelaHeritage}
              alt="Monolithic rock-hewn volcanic stone courtyard in Lalibela, Ethiopia"
              caption="Fig. 6 — Rock-hewn heritage architecture of Lalibela, featured in regional tourism promotion."
              aspectClass="aspect-[4/3]"
            />
            <div className="border-t border-b border-[#DCD6CA] py-5 space-y-2">
              <h2 className="font-serif text-xl font-semibold text-[#1A1917]">
                Commercial & Chamber Desk
              </h2>
              <p className="text-xs leading-relaxed text-[#57534E]">
                Kenyan enterprises, institutional investors, and travel operators seeking bilateral B2B introductions may contact the Chancery in Nairobi.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#114B2F] hover:underline underline-offset-4"
              >
                <span>Contact Chancery</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
            {ECONOMY_SECTORS.map((sector) => (
              <article key={sector.title} className="border-t-2 border-[#1A1917] pt-5 space-y-2.5">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold leading-snug text-[#1A1917]">
                  {sector.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  {sector.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
