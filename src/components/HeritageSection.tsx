interface HeritageSectionProps {
  onOpenHistory: () => void;
}

export function HeritageSection({ onOpenHistory }: HeritageSectionProps) {
  return (
    <section id="historia" className="bg-light-primary text-light-on-primary py-section">
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md items-start">
          <span className="font-label text-label-md text-light-on-primary-container">
            70 ANOS DE HISTÓRIA INDUSTRIAL
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
            Dos primeiros rádios e televisores à engenharia global.
          </h2>
          <p className="font-body text-body-lg text-light-on-primary-container text-pretty max-w-prose">
            Mantemos nossa raiz na precisão eletrônica enquanto ampliamos a capacidade para o
            setor automotivo, iluminação e importação direta com habilitação RADAR própria.
          </p>
          <a
            href="/historia"
            onClick={(e) => {
              e.preventDefault();
              onOpenHistory();
            }}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary mt-gutter-xs"
          >
            <span>Conhecer história completa</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-gutter-md">
          <div className="p-gutter-lg rounded-xl bg-light-primary-container flex flex-col gap-gutter-xs">
            <span className="font-display text-display-md text-light-on-primary tabular-nums">
              70
            </span>
            <span className="font-body text-body-sm text-light-on-primary-container">
              Anos projetando estampos e moldes
            </span>
          </div>
          <div className="p-gutter-lg rounded-xl bg-light-primary-container flex flex-col gap-gutter-xs">
            <span className="font-display text-display-md text-light-on-primary tabular-nums">
              160t
            </span>
            <span className="font-body text-body-sm text-light-on-primary-container">
              Capacidade máxima em prensas
            </span>
          </div>
          <div className="p-gutter-lg rounded-xl bg-light-primary-container flex flex-col gap-gutter-xs col-span-2">
            <span className="font-title text-title-lg text-light-on-primary">
              Comércio Exterior &amp; Logística RADAR
            </span>
            <span className="font-body text-body-sm text-light-on-primary-container">
              Consultoria, desenvolvimento internacional de peças e agenciamento completo.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
