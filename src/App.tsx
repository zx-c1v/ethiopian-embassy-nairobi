import { useEffect, useState } from 'react';
import { SearchModal } from './components/SearchModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AuditPage } from './pages/AuditPage';
import { ConsularPage } from './pages/ConsularPage';
import { ContactPage } from './pages/ContactPage';
import { DispatchesPage } from './pages/DispatchesPage';
import { EconomyPage } from './pages/EconomyPage';
import { HomePage } from './pages/HomePage';
import { MissionPage } from './pages/MissionPage';
import { PageRoute } from './types/embassy';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'Embassy of Ethiopia in Nairobi — Concept Redesign',
  mission: 'Mission, Leadership & Bilateral Relations — Embassy of Ethiopia in Nairobi',
  consular: 'Consular, Visa & Passport Services — Embassy of Ethiopia in Nairobi',
  economy: 'Trade, Investment & Tourism — Embassy of Ethiopia in Nairobi',
  dispatches: 'Dispatches & Official Portals — Embassy of Ethiopia in Nairobi',
  contact: 'Chancery Contact & Office Hours — Embassy of Ethiopia in Nairobi',
  audit: 'Content Audit & Migration Map — Embassy of Ethiopia in Nairobi',
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedDispatchId, setSelectedDispatchId] = useState<string | null>(null);
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    if (pendingAnchor) {
      const timer = setTimeout(() => {
        const el = document.getElementById(pendingAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        setPendingAnchor(null);
      }, 60);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentRoute, pendingAnchor]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const handleNavigate = (route: PageRoute, anchorId?: string) => {
    setCurrentRoute(route);
    setPendingAnchor(anchorId ?? null);
  };

  const handleSelectDispatch = (dispatchId: string) => {
    setSelectedDispatchId(dispatchId);
    setCurrentRoute('dispatches');
    setPendingAnchor(dispatchId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#1A1917]">
      <SiteHeader
        currentRoute={currentRoute}
        onNavigate={(route) => handleNavigate(route)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {currentRoute === 'home' ? (
          <HomePage
            onNavigate={handleNavigate}
            onSelectDispatch={handleSelectDispatch}
          />
        ) : null}
        {currentRoute === 'mission' ? <MissionPage onNavigate={handleNavigate} /> : null}
        {currentRoute === 'consular' ? <ConsularPage onNavigate={handleNavigate} /> : null}
        {currentRoute === 'economy' ? <EconomyPage onNavigate={handleNavigate} /> : null}
        {currentRoute === 'dispatches' ? (
          <DispatchesPage
            onNavigate={handleNavigate}
            selectedDispatchId={selectedDispatchId}
            onSelectDispatch={setSelectedDispatchId}
          />
        ) : null}
        {currentRoute === 'contact' ? <ContactPage onNavigate={handleNavigate} /> : null}
        {currentRoute === 'audit' ? <AuditPage onNavigate={handleNavigate} /> : null}
      </main>

      <SiteFooter onNavigate={(route) => handleNavigate(route)} />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={(route, anchorId) => {
          if (route === 'dispatches' && anchorId && anchorId !== 'official-portals') {
            setSelectedDispatchId(anchorId);
          }
          handleNavigate(route, anchorId);
        }}
      />
    </div>
  );
}
