import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  BATCH_VOLUME_OPTIONS,
  MATERIALS_OPTIONS,
  PROCESS_STATIONS,
} from '../data/estampexData';

interface QuoteModalProps {
  isOpen: boolean;
  initialProcess: string;
  initialMaterial: string;
  onClose: () => void;
}

interface QuoteFormState {
  company: string;
  contactName: string;
  email: string;
  phone: string;
  process: string;
  material: string;
  batchVolume: string;
  drawingFileName: string;
  notes: string;
}

interface FormErrors {
  company?: string;
  contactName?: string;
  email?: string;
  phone?: string;
}

const PROCESS_OPTIONS = PROCESS_STATIONS.map((s) => s.quoteProcessLabel);

export function QuoteModal({
  isOpen,
  initialProcess,
  initialMaterial,
  onClose,
}: QuoteModalProps) {
  const [form, setForm] = useState<QuoteFormState>({
    company: '',
    contactName: '',
    email: '',
    phone: '',
    process: initialProcess || PROCESS_OPTIONS[1],
    material: initialMaterial || MATERIALS_OPTIONS[0],
    batchVolume: BATCH_VOLUME_OPTIONS[1],
    drawingFileName: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        process: initialProcess || prev.process || PROCESS_OPTIONS[1],
        material: initialMaterial || prev.material || MATERIALS_OPTIONS[0],
      }));
      setErrors({});
      setSubmittedProtocol(null);
    }
  }, [isOpen, initialProcess, initialMaterial]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.company.trim()) {
      nextErrors.company = 'Informe a razão social ou nome da empresa.';
    }
    if (!form.contactName.trim()) {
      nextErrors.contactName = 'Informe o nome do responsável técnico ou comprador.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Informe um e-mail corporativo válido.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp com DDD (mínimo 10 dígitos).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const code = `EXP-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedProtocol(code);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setForm((prev) => ({
      ...prev,
      drawingFileName: file ? file.name : '',
    }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Orçamento ${submittedProtocol ?? 'Técnico'}] ${form.company} — ${form.process}`
    );
    const body = encodeURIComponent(
      [
        `Protocolo: ${submittedProtocol ?? 'Solicitação Direta'}`,
        `Empresa: ${form.company}`,
        `Responsável: ${form.contactName}`,
        `E-mail: ${form.email}`,
        `Telefone: ${form.phone}`,
        `Processo: ${form.process}`,
        `Material: ${form.material}`,
        `Volume estimado: ${form.batchVolume}`,
        form.drawingFileName ? `Desenho anexo: ${form.drawingFileName}` : '',
        form.notes ? `Observações técnicas:\n${form.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:estampex@estampex.com.br?subject=${subject}&body=${body}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/50 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl text-light-on-surface">
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-secondary">
              ENGENHARIA &amp; ORÇAMENTOS
            </span>
            <h2 id="quote-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Solicitar cotação técnica
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de orçamento"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-variant transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {submittedProtocol ? (
          <div className="py-gutter-xl flex flex-col gap-gutter-lg">
            <div className="p-gutter-lg rounded-lg bg-light-surface-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-light-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-label text-label-lg tabular-nums">
                  SOLICITAÇÃO REGISTRADA • {submittedProtocol}
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Especificação técnica pronta para análise da engenharia.
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Nossa equipe avalia viabilidade de ferramental, tolerâncias e lote para{' '}
                <strong className="text-light-on-surface">{form.company}</strong>. Caso deseje
                anexar arquivos CAD ou desenhos em PDF diretamente ao seu e-mail corporativo, utilize
                o botão abaixo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md p-gutter-md rounded-lg bg-light-surface-container-low font-body text-body-sm">
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  PROCESSO SELECIONADO
                </span>
                <span className="text-light-on-surface font-medium">{form.process}</span>
              </div>
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  MATERIAL &amp; LOTE
                </span>
                <span className="text-light-on-surface font-medium">
                  {form.material} · {form.batchVolume}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={onClose}
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-variant transition-colors cursor-pointer"
              >
                Voltar ao site
              </button>
              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
                <span>Enviar desenho por e-mail</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-gutter-lg flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="quote-company" className="font-label text-label-md text-light-on-surface">
                  Empresa *
                </label>
                <input
                  id="quote-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Ex.: Indústria Metalúrgica Paulista"
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                {errors.company && (
                  <span className="font-body text-body-sm text-light-error">{errors.company}</span>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="quote-contact" className="font-label text-label-md text-light-on-surface">
                  Responsável técnico / Comprador *
                </label>
                <input
                  id="quote-contact"
                  type="text"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  placeholder="Nome completo"
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                {errors.contactName && (
                  <span className="font-body text-body-sm text-light-error">
                    {errors.contactName}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="quote-email" className="font-label text-label-md text-light-on-surface">
                  E-mail corporativo *
                </label>
                <input
                  id="quote-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="engenharia@empresa.com.br"
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                />
                {errors.email && (
                  <span className="font-body text-body-sm text-light-error">{errors.email}</span>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="quote-phone" className="font-label text-label-md text-light-on-surface">
                  Telefone / WhatsApp *
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(11) 99999-9999"
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                />
                {errors.phone && (
                  <span className="font-body text-body-sm text-light-error">{errors.phone}</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="quote-process" className="font-label text-label-md text-light-on-surface">
                  Processo principal
                </label>
                <select
                  id="quote-process"
                  value={form.process}
                  onChange={(e) => setForm({ ...form, process: e.target.value })}
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {PROCESS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="quote-material" className="font-label text-label-md text-light-on-surface">
                  Material especificado
                </label>
                <select
                  id="quote-material"
                  value={form.material}
                  onChange={(e) => setForm({ ...form, material: e.target.value })}
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {MATERIALS_OPTIONS.map((mat) => (
                    <option key={mat} value={mat}>
                      {mat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="quote-batch" className="font-label text-label-md text-light-on-surface">
                  Demanda estimada
                </label>
                <select
                  id="quote-batch"
                  value={form.batchVolume}
                  onChange={(e) => setForm({ ...form, batchVolume: e.target.value })}
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {BATCH_VOLUME_OPTIONS.map((vol) => (
                    <option key={vol} value={vol}>
                      {vol}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="quote-drawing" className="font-label text-label-md text-light-on-surface">
                  Desenho técnico (PDF, DWG, STEP)
                </label>
                <label
                  htmlFor="quote-drawing"
                  className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-dashed border-light-outline text-body-sm text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
                >
                  <span className="truncate">
                    {form.drawingFileName || 'Selecionar arquivo de referência'}
                  </span>
                  <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">
                    attach_file
                  </span>
                </label>
                <input
                  id="quote-drawing"
                  type="file"
                  accept=".pdf,.dwg,.dxf,.step,.stp,.igs,.iges,.jpg,.png"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="quote-notes" className="font-label text-label-md text-light-on-surface">
                Tolerâncias, tratamento superficial ou observações
              </label>
              <textarea
                id="quote-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Ex.: Espessura da chapa, tolerância dimensional, banho de estanho/zinco ou anodização."
                className="w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <a
                href="mailto:estampex@estampex.com.br"
                className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors"
              >
                estampex@estampex.com.br
              </a>

              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-variant transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <span>Registrar solicitação</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
