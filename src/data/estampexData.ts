export type StationId =
  | 'ferramentaria'
  | 'estamparia'
  | 'usinagem'
  | 'corte'
  | 'injecao'
  | 'montagem';

export interface ProcessStation {
  id: StationId;
  tabLabel: string;
  badge: string;
  metric: string;
  title: string;
  desc: string;
  equip: string;
  materials: string;
  img: string;
  alt: string;
  quoteProcessLabel: string;
}

export const IMAGES = {
  heroPrecisionParts: '/src/assets/images/hero_precision_parts_1796843534809.jpg',
  stampingToolingDie: '/src/assets/images/stamping_tooling_die_1796843533818.jpg',
  aluminumHeatsinks: '/src/assets/images/aluminum_heatsinks_1796843533613.jpg',
  cncMachinedTerminals: '/src/assets/images/cnc_machined_terminals_1796843533648.jpg',
  heritage1940sWorkshop: '/src/assets/images/heritage_1940s_workshop_1796846779717.jpg',
  modernIndustrialPlant: '/src/assets/images/modern_industrial_plant_1796846780284.jpg',
} as const;

export const PROCESS_STATIONS: ProcessStation[] = [
  {
    id: 'ferramentaria',
    tabLabel: 'Ferramentaria',
    badge: 'ESTAÇÃO 01 • ENGENHARIA',
    metric: '70 ANOS DE KNOW-HOW',
    title: 'Ferramentaria Própria',
    desc: 'Projetamos e construímos estampos progressivos e moldes de alta durabilidade há 70 anos, com equipamentos de última geração e ferramenteiros especializados.',
    equip: 'Eletroerosão, retíficas e centros CNC',
    materials: 'Aços ferramenta, metal duro e ligas',
    img: IMAGES.stampingToolingDie,
    alt: 'Estampo progressivo de aço usinado em CNC na ferramentaria Estampex',
    quoteProcessLabel: 'Ferramentaria & Desenvolvimento de Estampos',
  },
  {
    id: 'estamparia',
    tabLabel: 'Estamparia',
    badge: 'ESTAÇÃO 02 • CONFORMAÇÃO',
    metric: '1 A 160 TONELADAS',
    title: 'Estamparia de Precisão',
    desc: 'Parque fabril equipado com prensas excêntricas e hidráulicas de 1 a 160 toneladas, dobradeiras e alimentadores automáticos para grandes e médios lotes.',
    equip: 'Prensas 1–160 t, dobradeiras e CNC',
    materials: 'Latão, aço, cobre, alumínio, bronze e fibras',
    img: IMAGES.heroPrecisionParts,
    alt: 'Componentes estampados em latão, cobre e alumínio',
    quoteProcessLabel: 'Estamparia de Precisão (1 a 160 t)',
  },
  {
    id: 'usinagem',
    tabLabel: 'Usinagem CNC',
    badge: 'ESTAÇÃO 03 • REMOÇÃO DE CAVACO',
    metric: 'TOLERÂNCIA CENTESIMAL',
    title: 'Usinagem CNC & Tornos',
    desc: 'Produzimos peças seriadas em Centro de Usinagem, Tornos Automáticos e Revólver com repetibilidade rigorosa conforme desenho técnico do cliente.',
    equip: 'Centros de Usinagem e Tornos Automáticos',
    materials: 'Latão, bronze, cobre, nylon, alumínio e aços',
    img: IMAGES.cncMachinedTerminals,
    alt: 'Terminais elétricos e peças usinados em torno CNC',
    quoteProcessLabel: 'Usinagem CNC & Tornos Automáticos',
  },
  {
    id: 'corte',
    tabLabel: 'Corte de Perfil',
    badge: 'ESTAÇÃO 04 • PERFILADOS',
    metric: 'CONTROLE CLP',
    title: 'Corte Técnico de Perfil',
    desc: 'Realizamos cortes técnicos em perfilados de alumínio nos mais variados tipos e tamanhos em máquinas automáticas programadas em CLP, garantindo baixas tolerâncias.',
    equip: 'Serras automáticas programadas em CLP',
    materials: 'Perfis extrudados de alumínio e dissipadores',
    img: IMAGES.aluminumHeatsinks,
    alt: 'Perfis e dissipadores de alumínio cortados em máquina CLP',
    quoteProcessLabel: 'Corte Técnico de Perfil em Alumínio (CLP)',
  },
  {
    id: 'injecao',
    tabLabel: 'Injeção & Solda',
    badge: 'ESTAÇÃO 05 • POLÍMEROS & UNIÃO',
    metric: 'ABS • PA • SOLDAGEM',
    title: 'Injeção Plástica & Solda',
    desc: 'Injeção de peças plásticas técnicas integradas a processos de solda em alumínio executados por equipe altamente capacitada.',
    equip: 'Injetoras automáticas e células de solda TIG/MIG',
    materials: 'ABS, PSAI, Poliamida, PEBD e Alumínio',
    img: IMAGES.heroPrecisionParts,
    alt: 'Conjuntos técnicos com componentes metálicos e poliméricos',
    quoteProcessLabel: 'Injeção Plástica & Solda em Alumínio',
  },
  {
    id: 'montagem',
    tabLabel: 'Montagem & Comex',
    badge: 'ESTAÇÃO 06 • ENTREGA GLOBAL',
    metric: 'RADAR PRÓPRIO',
    title: 'Montagem & Comércio Exterior',
    desc: 'Linha de montagem com dispositivos automáticos para maior eficiência, somada à consultoria e logística internacional com habilitação RADAR.',
    equip: 'Dispositivos automáticos de montagem',
    materials: 'Conjuntos eletromecânicos e importação direta',
    img: IMAGES.cncMachinedTerminals,
    alt: 'Subconjuntos montados e prontos para expedição industrial',
    quoteProcessLabel: 'Montagem & Comércio Exterior (RADAR)',
  },
];

export const MATERIALS_OPTIONS = [
  'Latão',
  'Cobre / Cobre Estanhado',
  'Bronze',
  'Alumínio 6063 / 6061',
  'Aço Carbono / Inox',
  'ABS / Poliamida / Nylon / PEBD',
  'Fibras Técnicas / Outro',
] as const;

export const BATCH_VOLUME_OPTIONS = [
  'Lote piloto / protótipo (< 1.000 pçs)',
  '1.000 – 10.000 pçs / mês',
  '10.000 – 50.000 pçs / mês',
  '+50.000 pçs / fornecimento seriado',
] as const;

export type EraId = '1940' | '1960' | '1990' | 'hoje';

export interface HistoryEra {
  id: EraId;
  tabLabel: string;
  kicker: string;
  tag: string;
  title: string;
  desc: string;
  focus: string;
  milestone: string;
  img: string;
  alt: string;
}

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: '1940',
    tabLabel: 'Década de 1940',
    kicker: 'FUNDAÇÃO • INÍCIO DOS ANOS 1940',
    tag: 'ORIGEM MECÂNICA',
    title: 'Dois jovens de espírito empreendedor e o início na eletroeletrônica.',
    desc: 'Com foco em precisão artesanal e domínio do metal, a Estampex nasceu acompanhando os primeiros passos da indústria eletroeletrônica no Brasil, fornecendo ferramental e peças estampadas para rádios.',
    focus: 'Componentes para rádios e televisores',
    milestone: 'Construção dos primeiros estampos próprios',
    img: IMAGES.heritage1940sWorkshop,
    alt: 'Oficina histórica de estamparia e peças em latão',
  },
  {
    id: '1960',
    tabLabel: 'Anos 1960–1970',
    kicker: 'CONSOLIDAÇÃO • ANOS 1960–1970',
    tag: 'FERRAMENTARIA PRÓPRIA',
    title: 'Expansão do parque de prensas e domínio de estampos progressivos.',
    desc: 'Com o crescimento da indústria nacional, ampliamos a capacidade de estamparia pesada e estruturamos nossa ferramentaria interna para projetar moldes de alta vida útil.',
    focus: 'Estamparia seriada e chaves H-H',
    milestone: 'Prensas de até 160 toneladas e moldes próprios',
    img: IMAGES.stampingToolingDie,
    alt: 'Estampo progressivo de aço usinado em CNC',
  },
  {
    id: '1990',
    tabLabel: 'Anos 1990–2000',
    kicker: 'DIVERSIFICAÇÃO • ANOS 1990–2000',
    tag: 'MULTI-SETORES',
    title: 'Entrada no som automotivo, usinagem CNC e injeção plástica.',
    desc: 'Além dos tradicionais componentes de rádio e TV, a Estampex ampliou seu mercado para som automotivo, terminais elétricos, dissipadores de alumínio e peças plásticas injetadas.',
    focus: 'Som automotivo, terminais e dissipadores',
    milestone: 'Centros de usinagem CNC e corte em CLP',
    img: IMAGES.aluminumHeatsinks,
    alt: 'Dissipadores de calor e perfis de alumínio usinados',
  },
  {
    id: 'hoje',
    tabLabel: 'Nos dias de hoje',
    kicker: 'ATUALIDADE • ENGENHARIA INTEGRADA',
    tag: 'RADAR & INDÚSTRIA 4.0',
    title: 'Manufatura completa do projeto ao comércio exterior.',
    desc: 'Nos dias de hoje, continuamos fabricando componentes eletrônicos enquanto atendemos múltiplos segmentos industriais com montagem automatizada, solda em alumínio e logística internacional com RADAR próprio.',
    focus: 'Peças seriadas, montagem e Comércio Exterior',
    milestone: 'Planta integrada com habilitação RADAR',
    img: IMAGES.modernIndustrialPlant,
    alt: 'Planta industrial moderna da Estampex',
  },
];

export type DeptId = 'comex' | 'engenharia' | 'vendas' | 'rh';

export interface ContactDepartment {
  id: DeptId;
  tabLabel: string;
  kicker: string;
  heading: string;
  summary: string;
  subject: string;
}

export const CONTACT_DEPARTMENTS: ContactDepartment[] = [
  {
    id: 'comex',
    tabLabel: 'Comércio Exterior',
    kicker: 'CANAL • COMÉRCIO EXTERIOR',
    heading: 'Enviar mensagem para Comércio Exterior',
    summary:
      'Consultoria e desenvolvimento de produtos internacionais, agenciamento, acompanhamento e logística com habilitação RADAR própria.',
    subject: 'Comércio Exterior — Desenvolvimento / Logística RADAR',
  },
  {
    id: 'engenharia',
    tabLabel: 'Engenharia',
    kicker: 'CANAL • ENGENHARIA E FERRAMENTARIA',
    heading: 'Enviar mensagem para Engenharia',
    summary:
      'Análise de desenhos técnicos, definição de ligas, tolerâncias de usinagem CNC e projeto de estampos progressivos.',
    subject: 'Engenharia — Análise de Desenho / Ferramental',
  },
  {
    id: 'vendas',
    tabLabel: 'Vendas',
    kicker: 'CANAL • VENDAS INDUSTRIAIS',
    heading: 'Enviar mensagem para Vendas',
    summary:
      'Solicitação de orçamentos para peças seriadas, lotes de estamparia, corte de perfil em alumínio e prazos de entrega.',
    subject: 'Vendas — Cotação de Lote Seriado',
  },
  {
    id: 'rh',
    tabLabel: 'Trabalhe Conosco',
    kicker: 'CANAL • RECURSOS HUMANOS',
    heading: 'Trabalhe Conosco — Recursos Humanos',
    summary:
      'Faça parte da nossa equipe técnica em São Paulo. Envie sua área de atuação e experiência em metalurgia, CNC ou qualidade.',
    subject: 'Trabalhe Conosco — Candidatura',
  },
];


