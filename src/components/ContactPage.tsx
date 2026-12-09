import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { CONTACT_DEPARTMENTS, IMAGES, type DeptId } from '../data/estampexData';
import { SmartImage } from './SmartImage';

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [activeDeptId, setActiveDeptId] = useState<DeptId>('comex');
  const activeIndex = CONTACT_DEPARTMENTS.findIndex((d) => d.id === activeDeptId);
  const activeDept = CONTACT_DEPARTMENTS[activeIndex] ?? CONTACT_DEPARTMENTS[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [companyPhone, setCompanyPhone] = useState('');
  const [subject, setSubject] = useState(CONTACT_DEPARTMENTS[0].subject);
  const [message, setMessage] = useState('');
  const [sendCopy, setSendCopy] = useState(false);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const selectDepartment = (deptId: DeptId) => {
    const dept = CONTACT_DEPARTMENTS.find((d) => d.id === deptId);
    if (!dept) return;
    setActiveDeptId(deptId);
    setSubject(dept.subject);
    setSubmittedCode(null);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = CONTACT_DEPARTMENTS[(index + 1) % CONTACT_DEPARTMENTS.length];
      selectDepartment(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev =
        CONTACT_DEPARTMENTS[
          (index - 1 + CONTACT_DEPARTMENTS.length) % CONTACT_DEPARTMENTS.length
        ];
      selectDepartment(prev.id);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: ContactFormErrors = {};
    if (!name.trim()) nextErrors.name = 'Informe seu nome completo.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Informe um e-mail válido.';
    }
    if (!subject.trim()) nextErrors.subject = 'Informe o assunto da solicitação.';
    if (!message.trim()) nextErrors.message = 'Descreva sua solicitação ou demanda.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const protocol = `EXP-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedCode(protocol);
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(`[${activeDept.tabLabel}] ${subject}`);
    const mailBody = encodeURIComponent(
      [
        `Protocolo: ${submittedCode ?? ''}`,
        `Área: ${activeDept.tabLabel}`,
        `Nome: ${name}`,
        `E-mail: ${email}`,
        companyPhone ? `Empresa / Telefone: ${companyPhone}` : '',
        '',
        message,
      ]
        .filter((line) => line !== undefined)
        .join('\n')
    );
    return `mailto:estampex@estampex.com.br?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <>
      {/* Editorial Contact Hero & Department Switcher */}
      <section className="max-w-7xl mx-auto px-page-margin pt-section pb-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md items-start">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                public
              </span>
              <span>COMÉRCIO EXTERIOR • ENGENHARIA • VENDAS</span>
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Fale direto com a nossa equipe.
            </h1>
          </div>

          <div className="lg:col-span-5">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Selecione a área desejada para direcionar sua solicitação técnica, cotação de lotes
              seriados ou consultoria em comércio exterior com RADAR próprio.
            </p>
          </div>
        </div>

        {/* Department Filter Tabs */}
        <div
          role="tablist"
          aria-label="Áreas de atendimento Estampex"
          className="flex flex-wrap items-center gap-gutter-sm mt-gutter-xl"
        >
          {CONTACT_DEPARTMENTS.map((dept, index) => {
            const isSelected = dept.id === activeDept.id;
            return (
              <button
                key={dept.id}
                type="button"
                role="tab"
                id={`dept-tab-${dept.id}`}
                aria-selected={isSelected}
                aria-controls="formulario"
                onClick={() => selectDepartment(dept.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-variant'
                }`}
              >
                <span>{dept.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Contact Split: Form (7 cols) + Headquarters & Dept Info (5 cols) */}
      <section id="formulario" className="max-w-7xl mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Left Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest rounded-xl p-gutter-lg md:p-gutter-xl border border-light-outline-variant flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-secondary uppercase">
                  {activeDept.kicker}
                </span>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  * Campos obrigatórios
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {activeDept.heading}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {activeDept.summary}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Nome *</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  {errors.name && (
                    <span className="font-body text-body-sm text-light-error">{errors.name}</span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">E-mail *</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nome@empresa.com.br"
                    className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  {errors.email && (
                    <span className="font-body text-body-sm text-light-error">{errors.email}</span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Empresa / Telefone
                  </span>
                  <input
                    type="text"
                    value={companyPhone}
                    onChange={(e) => setCompanyPhone(e.target.value)}
                    placeholder="Empresa e telefone para retorno"
                    className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Assunto *
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  {errors.subject && (
                    <span className="font-body text-body-sm text-light-error">
                      {errors.subject}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Mensagem *</span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Descreva sua demanda, especificação técnica, volume estimado ou operação de importação..."
                  className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
                {errors.message && (
                  <span className="font-body text-body-sm text-light-error">{errors.message}</span>
                )}
              </label>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
                <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sendCopy}
                    onChange={(e) => setSendCopy(e.target.checked)}
                    className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Enviar uma cópia para o meu e-mail
                  </span>
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                  <span>Enviar mensagem</span>
                </button>
              </div>

              {submittedCode && (
                <div
                  role="status"
                  className="p-gutter-md rounded-md bg-light-surface-variant text-light-on-surface font-body text-body-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-primary tabular-nums">
                      MENSAGEM REGISTRADA • {submittedCode}
                    </span>
                    <span>
                      Mensagem registrada para encaminhamento a {activeDept.tabLabel}. Nossa equipe
                      responderá em horário comercial pelo e-mail informado.
                    </span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline shrink-0"
                  >
                    <span>Abrir no e-mail</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Headquarters Info & Comex Highlight */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Address & Direct Channels Card */}
            <article className="flex flex-col gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-low text-light-on-surface">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-light-primary">
                  INFORMAÇÕES DA SEDE
                </span>
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  location_on
                </span>
              </header>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Cia. Metalúrgica Estampex
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Av. Cerejeiras, 171 — Vila Maria
                  <br />
                  São Paulo — SP • CEP 02124-000
                </p>
              </div>

              <div className="grid grid-cols-1 gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
                <div className="flex items-center gap-gutter-md">
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    call
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      TELEFONES
                    </span>
                    <div className="flex flex-wrap items-center gap-gutter-xs font-body text-body-md text-light-on-surface tabular-nums">
                      <a href="tel:+551129543433" className="hover:text-light-primary transition-colors">
                        (11) 2954-3433
                      </a>
                      <span aria-hidden="true">•</span>
                      <a href="tel:+551129541217" className="hover:text-light-primary transition-colors">
                        (11) 2954-1217
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-md">
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    mail
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      E-MAIL GERAL
                    </span>
                    <a
                      href="mailto:estampex@estampex.com.br"
                      className="font-body text-body-md text-light-primary hover:underline"
                    >
                      estampex@estampex.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-md">
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    schedule
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      HORÁRIO FABRIL
                    </span>
                    <span className="font-body text-body-md text-light-on-surface tabular-nums">
                      Segunda a Sexta, 07h10 às 17h30
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Comércio Exterior & Plant Visual Card */}
            <article className="flex-1 flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-primary text-light-on-primary">
              <div className="rounded-lg overflow-hidden">
                <SmartImage
                  src={IMAGES.modernIndustrialPlant}
                  alt="Planta industrial da Cia. Metalúrgica Estampex na Vila Maria em São Paulo"
                  className="w-full h-44 object-cover"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-primary-container">
                  HABILITAÇÃO RADAR PRÓPRIA
                </span>
                <h3 className="font-title text-title-lg text-light-on-primary">
                  Consultoria e Logística Internacional
                </h3>
                <p className="font-body text-body-sm text-light-on-primary-container text-pretty">
                  Identificamos fornecedores globais, conduzimos o desenvolvimento técnico e
                  realizamos todo o agenciamento de importação para sua operação.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
