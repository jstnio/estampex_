import { IMAGES } from '../data/estampexData';
import { SmartImage } from './SmartImage';

interface CapabilitiesBentoProps {
  onSelectCapability: (processLabel: string, defaultMaterial?: string) => void;
}

export function CapabilitiesBento({ onSelectCapability }: CapabilitiesBentoProps) {
  return (
    <section
      id="capacidades"
      className="max-w-7xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
        <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-primary">
            CAPACIDADES &amp; PORTFÓLIO TÉCNICO
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Componentes desenhados para alto desempenho industrial.
          </h2>
        </div>
        <div className="lg:col-span-5 flex lg:justify-end">
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Do áudio automotivo à eletrônica de potência, cada família de peças é fabricada sob
            desenho ou desenvolvida junto à sua engenharia.
          </p>
        </div>
      </div>

      {/* Staggered Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Large Feature Card (7 cols) */}
        <article className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-xl bg-light-surface-container-low text-light-on-surface">
          <header className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-md text-light-primary">
                PERFIS EXTRUDADOS &amp; USINAGEM
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ALUMÍNIO 6063 / 6061
              </span>
            </div>
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Dissipadores de Calor &amp; Perfis
            </h3>
          </header>

          <div className="rounded-lg overflow-hidden">
            <SmartImage
              src={IMAGES.aluminumHeatsinks}
              alt="Perfis e dissipadores de calor em alumínio cortados com precisão"
              className="w-full h-72 object-cover"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              Cortes técnicos programados em CLP, furação seriada e acabamento para fontes,
              amplificadores e sistemas LED.
            </p>
            <button
              type="button"
              onClick={() =>
                onSelectCapability(
                  'Corte Técnico de Perfil em Alumínio (CLP)',
                  'Alumínio 6063 / 6061'
                )
              }
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
            >
              <span>Cotar perfil</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </article>

        {/* Right Stacked Column (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          {/* Top Right Card */}
          <article className="flex-1 flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container text-light-on-surface">
            <header className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-secondary">
                  CONECTIVIDADE &amp; ENERGIA
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectCapability('Usinagem CNC & Tornos Automáticos', 'Latão')
                  }
                  className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                >
                  Cotar lote
                </button>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Terminais &amp; Chaves H-H
              </h3>
            </header>
            <div className="rounded-lg overflow-hidden">
              <SmartImage
                src={IMAGES.cncMachinedTerminals}
                alt="Terminais elétricos usinados em latão e conectores de cobre"
                className="w-full h-44 object-cover"
              />
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Terminais estampados e torneados em latão e cobre estanhado para aplicações
              elétricas, automotivas e linha branca.
            </p>
          </article>

          {/* Bottom Right Accent Card */}
          <article className="flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-variant text-light-on-surface">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-title text-title-lg text-light-on-surface">
                Som Automotivo &amp; Eletroeletrônicos
              </h3>
              <button
                type="button"
                onClick={() =>
                  onSelectCapability('Estamparia de Precisão (1 a 160 t)', 'Aço Carbono / Inox')
                }
                aria-label="Solicitar cotação para Som Automotivo e Eletroeletrônicos"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container transition-colors cursor-pointer text-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  settings_input_component
                </span>
              </button>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Acessórios, suportes, blindagens e conjuntos montados com dispositivos automáticos
              para máxima repetibilidade.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
