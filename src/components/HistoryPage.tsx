import { useState, type KeyboardEvent } from 'react';
import { HISTORY_ERAS, IMAGES, type EraId } from '../data/estampexData';
import { SmartImage } from './SmartImage';

interface HistoryPageProps {
  onNavigateToCapabilities: () => void;
  onOpenQuote: () => void;
}

export function HistoryPage({ onNavigateToCapabilities, onOpenQuote }: HistoryPageProps) {
  const [activeEraId, setActiveEraId] = useState<EraId>('1940');

  const activeIndex = HISTORY_ERAS.findIndex((era) => era.id === activeEraId);
  const activeEra = HISTORY_ERAS[activeIndex] ?? HISTORY_ERAS[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = HISTORY_ERAS[(index + 1) % HISTORY_ERAS.length];
      setActiveEraId(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = HISTORY_ERAS[(index - 1 + HISTORY_ERAS.length) % HISTORY_ERAS.length];
      setActiveEraId(prev.id);
    }
  };

  return (
    <>
      {/* Editorial History Hero */}
      <section className="max-w-7xl mx-auto px-page-margin pt-section pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end mb-gutter-xl">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md items-start">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                history_edu
              </span>
              <span>HISTÓRICO • DESDE A DÉCADA DE 1940</span>
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              O Brasil evoluiu, e a Estampex cresceu junto.
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              No início da década de quarenta, dois jovens empreendedores iniciaram uma oficina
              dedicada à precisão mecânica. Há 70 anos no mercado, seguimos fabricando componentes
              essenciais para a indústria nacional e global.
            </p>
          </div>
        </div>

        {/* Wide Archival Showcase */}
        <div className="rounded-xl overflow-hidden bg-light-surface-container-low p-gutter-md">
          <SmartImage
            src={IMAGES.heritage1940sWorkshop}
            alt="Oficina histórica dos anos 1940 com prensa mecânica e componentes de latão para rádio"
            className="w-full h-96 object-cover rounded-lg"
          />
          <div className="mt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md px-gutter-sm pb-gutter-xs">
            <span className="font-label text-label-md text-light-primary">
              RAÍZES NA ELETRÔNICA • RÁDIOS E TELEVISORES
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Da bancada de ferramentaria ao parque fabril automatizado
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Decade Timeline */}
      <section className="bg-light-surface-container-low py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-secondary">
                LINHA DO TEMPO INDUSTRIAL
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Quatro marcos da nossa evolução produtiva.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Explore cada fase que transformou a Estampex em referência em estamparia, usinagem
                CNC, ferramentaria e comércio exterior.
              </p>
            </div>
          </div>

          {/* Era Tabs */}
          <div
            role="tablist"
            aria-label="Marcos históricos da Estampex"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {HISTORY_ERAS.map((era, index) => {
              const isSelected = era.id === activeEra.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  id={`era-tab-${era.id}`}
                  aria-selected={isSelected}
                  aria-controls={`era-panel-${era.id}`}
                  onClick={() => setActiveEraId(era.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change font-label text-label-md tabular-nums whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-variant'
                  }`}
                >
                  <span>{era.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Era Panel */}
          <div
            role="tabpanel"
            id={`era-panel-${activeEra.id}`}
            aria-labelledby={`era-tab-${activeEra.id}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch bg-light-surface-container-lowest rounded-xl p-gutter-lg md:p-gutter-xl"
          >
            <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <span className="font-label text-label-md text-light-secondary uppercase">
                    {activeEra.kicker}
                  </span>
                  <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-md">
                    {activeEra.tag}
                  </span>
                </div>

                <h3 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  {activeEra.title}
                </h3>

                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {activeEra.desc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                <div className="flex flex-col gap-gutter-xs p-gutter-md rounded-md bg-light-surface-container-low">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    FOCO PRODUTIVO
                  </span>
                  <span className="font-title text-title-md text-light-on-surface text-balance">
                    {activeEra.focus}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs p-gutter-md rounded-md bg-light-surface-container-low">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    MARCO TÉCNICO
                  </span>
                  <span className="font-title text-title-md text-light-on-surface text-balance">
                    {activeEra.milestone}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex items-stretch">
              <div className="w-full rounded-lg overflow-hidden bg-light-surface-container">
                <SmartImage
                  src={activeEra.img}
                  alt={activeEra.alt}
                  className="w-full h-full min-h-72 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Pillars: Missão, Qualidade & Planta Atual */}
      <section className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-primary">
              CULTURA &amp; COMPROMISSO
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Missão industrial e política de qualidade contínua.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Modern Plant Visual Card (6 cols) */}
          <article className="lg:col-span-6 flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-low text-light-on-surface">
            <div className="rounded-lg overflow-hidden">
              <SmartImage
                src={IMAGES.modernIndustrialPlant}
                alt="Planta industrial moderna da Estampex com prensas e centros de usinagem"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary">
                PARQUE FABRIL ATUAL
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Engenharia verticalizada em São Paulo
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Da ferramentaria ao corte de perfil em CLP, integramos todas as etapas sob o mesmo
                teto para reduzir prazos e assegurar rastreabilidade de lote.
              </p>
            </div>
          </article>

          {/* Right Column: Missão & Qualidade (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <article className="flex-1 flex flex-col justify-between gap-gutter-sm p-gutter-lg rounded-xl bg-light-surface-container text-light-on-surface">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-light-secondary">
                  NOSSA MISSÃO
                </span>
                <span className="material-symbols-outlined text-light-secondary" aria-hidden="true">
                  architecture
                </span>
              </header>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Soluções sob medida com rigor técnico
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Desenvolver, estampar, usinar e montar componentes metálicos e plásticos que
                superem as especificações de projeto, atuando como braço de engenharia para nossos
                clientes.
              </p>
            </article>

            <article className="flex-1 flex flex-col justify-between gap-gutter-sm p-gutter-lg rounded-xl bg-light-surface-variant text-light-on-surface">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-light-primary">
                  POLÍTICA DA QUALIDADE
                </span>
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  verified_user
                </span>
              </header>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Melhoria contínua e baixa tolerância
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Investimento constante em máquinas CNC, capacitação de equipe e controle
                dimensional para garantir repetibilidade em cada peça entregue.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Engineering CTA Band */}
      <section id="contato" className="max-w-7xl mx-auto px-page-margin pb-section">
        <div className="rounded-xl bg-light-primary text-light-on-primary p-gutter-xl md:p-section flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-light-on-primary-container">
              PRÓXIMO PASSO
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
              Conheça nossas capacidades fabris em detalhe.
            </h2>
            <p className="font-body text-body-md text-light-on-primary-container text-pretty">
              Retorne à vitrine técnica para explorar prensas, ligas homologadas e famílias de
              produtos ou fale diretamente com nossa engenharia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={onNavigateToCapabilities}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explorar capacidades</span>
            </button>
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-secondary text-light-on-secondary font-body text-label-lg hover:bg-light-tertiary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span>Falar com a engenharia</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
