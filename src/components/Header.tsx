import { useState } from 'react';

export type PageRoute = 'home' | 'history' | 'contact';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenQuote: () => void;
}

export function Header({ currentPage, onNavigate, onOpenQuote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const handleQuoteAction = () => {
    setMobileMenuOpen(false);
    if (currentPage === 'contact') {
      const formEl = document.getElementById('formulario');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onOpenQuote();
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home', 'topo');
          }}
          aria-label="Estampex — Voltar ao topo"
          className="inline-flex items-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm shrink-0"
        >
          <span className="block h-12 sm:h-[52px] w-[66px] sm:w-[72px] overflow-hidden">
            <img
              src="/assets/aistudio/estampex_dc94bdff.png"
              alt="Estampex 70 Anos"
              className="h-12 sm:h-[52px] w-auto max-w-none -ml-[14px] sm:-ml-[15px]"
            />
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="/#processo"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'processo');
            }}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            Processo produtivo
          </a>
          <a
            href="/#capacidades"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'capacidades');
            }}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            Peças &amp; Setores
          </a>
          <a
            href="/historia"
            aria-current={currentPage === 'history' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('history', 'topo');
            }}
            className={`font-body text-body-sm transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
              currentPage === 'history'
                ? 'text-light-primary underline underline-offset-8 decoration-2 font-medium'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Engenharia &amp; História
          </a>
          <a
            href="/contato"
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact', 'topo');
            }}
            className={`font-body text-body-sm transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
              currentPage === 'contact'
                ? 'text-light-primary underline underline-offset-8 decoration-2 font-medium'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            Contato
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={handleQuoteAction}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Solicitar orçamento</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-variant transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="md:hidden border-t border-light-outline-variant bg-light-surface px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          <a
            href="/#processo"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'processo');
            }}
            className="py-gutter-sm font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
          >
            Processo produtivo
          </a>
          <a
            href="/#capacidades"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'capacidades');
            }}
            className="py-gutter-sm font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors"
          >
            Peças &amp; Setores
          </a>
          <a
            href="/historia"
            aria-current={currentPage === 'history' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('history', 'topo');
            }}
            className={`py-gutter-sm font-body text-body-md transition-colors ${
              currentPage === 'history'
                ? 'text-light-primary font-semibold'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            Engenharia &amp; História
          </a>
          <a
            href="/contato"
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact', 'topo');
            }}
            className={`py-gutter-sm font-body text-body-md transition-colors ${
              currentPage === 'contact'
                ? 'text-light-primary font-semibold'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            Contato
          </a>
        </nav>
      )}
    </header>
  );
}
