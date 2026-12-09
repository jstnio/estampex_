import type { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home', 'topo');
          }}
          className="flex items-center gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span className="block h-11 w-[60px] overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/estampex_dc94bdff.png"
              alt="Estampex 70 Anos"
              className="h-11 w-auto max-w-none -ml-[13px]"
            />
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
              Estampex Indústria e Comércio
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Estamparia, Usinagem, Ferramentaria e Comércio Exterior — São Paulo, Brasil
            </span>
          </div>
        </a>
        <div className="flex flex-wrap items-center gap-gutter-lg font-label text-label-md text-light-on-surface-variant">
          <a
            href="mailto:estampex@estampex.com.br"
            className="hover:text-light-primary transition-colors"
          >
            estampex@estampex.com.br
          </a>
          <a
            href="/contato"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact', 'topo');
            }}
            className="hover:text-light-primary transition-colors"
          >
            Vendas • Engenharia • Comex
          </a>
        </div>
      </div>
    </footer>
  );
}
