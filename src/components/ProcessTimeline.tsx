import { useState, type KeyboardEvent } from 'react';
import { PROCESS_STATIONS, type ProcessStation, type StationId } from '../data/estampexData';
import { SmartImage } from './SmartImage';

interface ProcessTimelineProps {
  onRequestQuoteForStation: (station: ProcessStation) => void;
}

export function ProcessTimeline({ onRequestQuoteForStation }: ProcessTimelineProps) {
  const [activeId, setActiveId] = useState<StationId>('ferramentaria');

  const activeIndex = PROCESS_STATIONS.findIndex((s) => s.id === activeId);
  const activeStation = PROCESS_STATIONS[activeIndex] ?? PROCESS_STATIONS[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = PROCESS_STATIONS[(index + 1) % PROCESS_STATIONS.length];
      setActiveId(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = PROCESS_STATIONS[(index - 1 + PROCESS_STATIONS.length) % PROCESS_STATIONS.length];
      setActiveId(prev.id);
    }
  };

  return (
    <section id="processo" className="bg-light-surface-container-low py-section">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-secondary">
              LINHA DE MANUFATURA INTEGRADA
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Seis estações do projeto à entrega seriada.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Selecione uma estação abaixo para inspecionar equipamentos, capacidade produtiva e
              materiais homologados em nossa planta.
            </p>
          </div>
        </div>

        {/* Station Selector Pills */}
        <div
          role="tablist"
          aria-label="Estações do processo produtivo"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          {PROCESS_STATIONS.map((station, index) => {
            const isSelected = station.id === activeStation.id;
            return (
              <button
                key={station.id}
                type="button"
                role="tab"
                id={`tab-${station.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${station.id}`}
                onClick={() => setActiveId(station.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-variant'
                }`}
              >
                <span>{station.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Station Detail Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeStation.id}`}
          aria-labelledby={`tab-${activeStation.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch bg-light-surface-container-lowest rounded-xl p-gutter-lg md:p-gutter-xl"
        >
          <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-secondary uppercase">
                  {activeStation.badge}
                </span>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-md tabular-nums">
                  {activeStation.metric}
                </span>
              </div>

              <h3 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                {activeStation.title}
              </h3>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {activeStation.desc}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                <div className="flex flex-col gap-gutter-xs p-gutter-md rounded-md bg-light-surface-container-low">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    EQUIPAMENTOS
                  </span>
                  <span className="font-title text-title-md text-light-on-surface text-balance">
                    {activeStation.equip}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs p-gutter-md rounded-md bg-light-surface-container-low">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    MATERIAIS
                  </span>
                  <span className="font-title text-title-md text-light-on-surface text-balance">
                    {activeStation.materials}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  Estação 0{activeIndex + 1} de 0{PROCESS_STATIONS.length}
                </span>
                <button
                  type="button"
                  onClick={() => onRequestQuoteForStation(activeStation)}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                >
                  <span>Cotar esta etapa</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full rounded-lg overflow-hidden bg-light-surface-container">
              <SmartImage
                src={activeStation.img}
                alt={activeStation.alt}
                className="w-full h-full min-h-72 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
