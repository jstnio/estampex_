import { useEffect, useState } from 'react';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { ContactPage } from './components/ContactPage';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header, type PageRoute } from './components/Header';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { HistoryPage } from './components/HistoryPage';
import { ProcessTimeline } from './components/ProcessTimeline';
import { QuoteModal } from './components/QuoteModal';
import { MATERIALS_OPTIONS, PROCESS_STATIONS, type ProcessStation } from './data/estampexData';

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === '/historia' || hash === '#/historia') {
    return 'history';
  }
  if (path === '/contato' || hash === '#/contato') {
    return 'contact';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProcess, setSelectedProcess] = useState<string>(
    PROCESS_STATIONS[1].quoteProcessLabel
  );
  const [selectedMaterial, setSelectedMaterial] = useState<string>(MATERIALS_OPTIONS[0]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentPage === 'history') {
      document.title = 'Estampex — História e Trajetória Industrial';
    } else if (currentPage === 'contact') {
      document.title = 'Estampex — Contato e Comércio Exterior';
    } else {
      document.title = 'Estampex — Engenharia, Estamparia e Usinagem de Precisão';
    }
  }, [currentPage]);

  const navigateTo = (page: PageRoute, sectionId?: string) => {
    const targetUrl =
      page === 'history' ? '/historia' : page === 'contact' ? '/contato' : '/';
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({ page }, '', targetUrl);
    }
    setCurrentPage(page);

    requestAnimationFrame(() => {
      if (sectionId && sectionId !== 'topo') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const openGeneralQuote = () => {
    setSelectedProcess(PROCESS_STATIONS[1].quoteProcessLabel);
    setSelectedMaterial(MATERIALS_OPTIONS[0]);
    setQuoteModalOpen(true);
  };

  const openQuoteForStation = (station: ProcessStation) => {
    setSelectedProcess(station.quoteProcessLabel);
    setSelectedMaterial(MATERIALS_OPTIONS[0]);
    setQuoteModalOpen(true);
  };

  const openQuoteForCapability = (processLabel: string, defaultMaterial?: string) => {
    setSelectedProcess(processLabel);
    if (defaultMaterial) {
      setSelectedMaterial(defaultMaterial);
    }
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenQuote={openGeneralQuote}
      />

      <main id="topo" className="flex-1">
        {currentPage === 'history' ? (
          <HistoryPage
            onNavigateToCapabilities={() => navigateTo('home', 'capacidades')}
            onOpenQuote={openGeneralQuote}
          />
        ) : currentPage === 'contact' ? (
          <ContactPage />
        ) : (
          <>
            <HeroSection />
            <ProcessTimeline onRequestQuoteForStation={openQuoteForStation} />
            <CapabilitiesBento onSelectCapability={openQuoteForCapability} />
            <HeritageSection onOpenHistory={() => navigateTo('history', 'topo')} />
            <ContactSection
              onOpenQuote={openGeneralQuote}
              onOpenContact={() => navigateTo('contact', 'topo')}
            />
          </>
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialProcess={selectedProcess}
        initialMaterial={selectedMaterial}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
