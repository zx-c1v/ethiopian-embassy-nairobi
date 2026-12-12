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

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  mission: '/mission',
  consular: '/consular',
  economy: '/economy',
  dispatches: '/dispatches',
  contact: '/contact',
  audit: '/audit',
};

function parseRouteFromPath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/mission':
      return 'mission';
    case '/consular':
      return 'consular';
    case '/economy':
      return 'economy';
    case '/dispatches':
      return 'dispatches';
    case '/contact':
      return 'contact';
    case '/audit':
      return 'audit';
    default:
      return 'home';
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromPath(window.location.pathname) : 'home'
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedDispatchId, setSelectedDispatchId] = useState<string | null>(null);
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRouteFromPath(window.location.pathname));
      setPendingAnchor(window.location.hash ? window.location.hash.slice(1) : null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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
    const targetPath = ROUTE_PATHS[route] + (anchorId ? `#${anchorId}` : '');
    if (window.location.pathname + window.location.hash !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentRoute(route);
    setPendingAnchor(anchorId ?? null);
  };

  const handleSelectDispatch = (dispatchId: string) => {
    setSelectedDispatchId(dispatchId);
    handleNavigate('dispatches', dispatchId);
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
