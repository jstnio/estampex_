interface ContactSectionProps {
  onOpenQuote: () => void;
  onOpenContact: () => void;
}

export function ContactSection({ onOpenQuote, onOpenContact }: ContactSectionProps) {
  return (
    <section id="contato" className="max-w-7xl mx-auto px-page-margin py-section">
      <div className="rounded-xl bg-light-surface-container-high p-gutter-xl md:p-section flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-secondary">
            ATENDIMENTO TÉCNICO &amp; COMERCIAL
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Pronto para especificar seu próximo lote com a nossa engenharia?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Envie seu desenho técnico ou amostra física para análise de viabilidade em estamparia,
            usinagem CNC, injeção ou corte de perfil.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <a
            href="/contato"
            onClick={(e) => {
              e.preventDefault();
              onOpenContact();
            }}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
          >
            <span>Canais &amp; Endereço</span>
          </a>

          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              mail
            </span>
            <span>Falar com a engenharia</span>
          </button>
        </div>
      </div>
    </section>
  );
}
