import { IMAGES } from '../data/estampexData';
import { SmartImage } from './SmartImage';

export function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-page-margin pt-section pb-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg items-start">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              verified
            </span>
            <span>70 ANOS DE INDÚSTRIA BRASILEIRA</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Da chapa bruta à peça exata.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            Estamparia em prensas de até 160 toneladas, usinagem CNC, ferramentaria própria e corte
            técnico de perfis em alumínio para linhas industriais exigentes.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#capacidades"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-secondary text-light-on-secondary font-body text-label-lg hover:bg-light-tertiary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                precision_manufacturing
              </span>
              <span>Explorar capacidades</span>
            </a>

            <a
              href="#processo"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
            >
              <span>Ver processo produtivo</span>
            </a>
          </div>

          {/* Inline Precision Specs Strip */}
          <div className="grid grid-cols-3 gap-gutter-lg w-full pt-gutter-lg border-t border-light-outline-variant">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                1–160 t
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">
                Prensas de estamparia
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                8 ligas
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">
                Metais e polímeros
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                CLP
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">
                Corte de baixa tolerância
              </span>
            </div>
          </div>
        </div>

        {/* Right Visual Showcase */}
        <div className="lg:col-span-6">
          <div className="relative rounded-xl overflow-hidden bg-light-surface-container-low p-gutter-md">
            <SmartImage
              src={IMAGES.heroPrecisionParts}
              alt="Componentes industriais estampados e usinados em latão, cobre e alumínio escovado"
              className="w-full aspect-[4/3] object-cover rounded-lg"
            />
            <div className="mt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md px-gutter-sm pb-gutter-xs">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary">
                  PORTFÓLIO DE PRODUÇÃO SERIADA
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Latão, cobre, bronze, alumínio, aço e fibras técnicas
                </span>
              </div>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-md tabular-nums">
                ISO • RADAR
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
