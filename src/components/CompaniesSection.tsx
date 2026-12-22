import {ArrowLeft, ArrowUpRight, Check, RotateCcw} from 'lucide-react';
import {useEffect, useMemo, useRef, useState, type KeyboardEvent} from 'react';
import {
  COMPANY_PROJECT_TYPES,
  buildCompanyEnquiryMessage,
  buildWhatsAppEnquiryUrl,
} from '../data/interactUpData';
import {
  loadStoredJson,
  removeStoredKey,
  saveStoredJson,
} from '../utils/storage';

type CompanyStep = 'type' | 'details' | 'review';

const STORAGE_KEY = 'interactup:companies-draft';

interface StoredCompaniesDraft {
  step?: unknown;
  projectType?: unknown;
  companyName?: unknown;
  cities?: unknown;
  description?: unknown;
}

interface DetailsErrors {
  companyName?: string;
  cities?: string;
  description?: string;
}

function readInitialDraft(): {
  step: CompanyStep;
  projectType: string;
  companyName: string;
  cities: string;
  description: string;
} {
  const raw = loadStoredJson<StoredCompaniesDraft>(STORAGE_KEY);
  const projectType =
    raw &&
    typeof raw.projectType === 'string' &&
    (COMPANY_PROJECT_TYPES as readonly string[]).includes(raw.projectType)
      ? raw.projectType
      : '';
  const companyName =
    raw && typeof raw.companyName === 'string' ? raw.companyName : '';
  const cities = raw && typeof raw.cities === 'string' ? raw.cities : '';
  const description =
    raw && typeof raw.description === 'string' ? raw.description : '';

  let step: CompanyStep = 'type';
  if (raw?.step === 'review' && projectType && companyName.trim() && cities.trim() && description.trim()) {
    step = 'review';
  } else if ((raw?.step === 'details' || raw?.step === 'review') && projectType) {
    step = 'details';
  }

  return {step, projectType, companyName, cities, description};
}

interface CompaniesSectionProps {
  embedded?: boolean;
  presetProjectType?: string;
}

export function CompaniesSection({
  embedded = false,
  presetProjectType,
}: CompaniesSectionProps) {
  const initialDraft = useMemo(readInitialDraft, []);

  const [step, setStep] = useState<CompanyStep>(() =>
    presetProjectType ? 'type' : initialDraft.step,
  );
  const [projectType, setProjectType] = useState<string>(() =>
    presetProjectType &&
    (COMPANY_PROJECT_TYPES as readonly string[]).includes(presetProjectType)
      ? presetProjectType
      : initialDraft.projectType,
  );
  const [companyName, setCompanyName] = useState<string>(
    initialDraft.companyName,
  );
  const [cities, setCities] = useState<string>(initialDraft.cities);
  const [description, setDescription] = useState<string>(
    initialDraft.description,
  );
  const [typeError, setTypeError] = useState<string>('');
  const [detailsErrors, setDetailsErrors] = useState<DetailsErrors>({});
  const [statusMessage, setStatusMessage] = useState<string>('');

  const companyInputRef = useRef<HTMLInputElement | null>(null);
  const citiesInputRef = useRef<HTMLInputElement | null>(null);
  const descriptionInputRef = useRef<HTMLTextAreaElement | null>(null);
  const radioRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reviewHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (
      presetProjectType &&
      (COMPANY_PROJECT_TYPES as readonly string[]).includes(presetProjectType)
    ) {
      setProjectType(presetProjectType);
      setStep('type');
      setTypeError('');
    }
  }, [presetProjectType]);

  useEffect(() => {
    const hasAnyData =
      projectType.length > 0 ||
      companyName.length > 0 ||
      cities.length > 0 ||
      description.length > 0 ||
      step !== 'type';

    if (hasAnyData) {
      saveStoredJson(STORAGE_KEY, {
        step,
        projectType,
        companyName,
        cities,
        description,
      });
    } else {
      removeStoredKey(STORAGE_KEY);
    }
  }, [step, projectType, companyName, cities, description]);

  const handleRadioKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const total = COMPANY_PROJECT_TYPES.length;
    let nextIndex = -1;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + total) % total;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      const nextType = COMPANY_PROJECT_TYPES[nextIndex];
      setProjectType(nextType);
      setTypeError('');
      radioRefs.current[nextIndex]?.focus();
    }
  };

  const handleContinueFromType = () => {
    if (!projectType) {
      setTypeError('Please choose a project type to continue.');
      radioRefs.current[0]?.focus();
      return;
    }
    setTypeError('');
    setStatusMessage('');
    setStep('details');
    requestAnimationFrame(() => {
      companyInputRef.current?.focus();
    });
  };

  const handleReview = () => {
    const nextErrors: DetailsErrors = {};

    if (!companyName.trim()) {
      nextErrors.companyName = 'Please enter your company name.';
    }
    if (!cities.trim()) {
      nextErrors.cities = 'Please enter one or more cities.';
    }
    if (!description.trim()) {
      nextErrors.description = 'Please add a short description of your project.';
    }

    setDetailsErrors(nextErrors);

    if (nextErrors.companyName) {
      companyInputRef.current?.focus();
      return;
    }
    if (nextErrors.cities) {
      citiesInputRef.current?.focus();
      return;
    }
    if (nextErrors.description) {
      descriptionInputRef.current?.focus();
      return;
    }

    setStatusMessage('');
    setStep('review');
    requestAnimationFrame(() => {
      reviewHeadingRef.current?.focus();
    });
  };

  const handleReset = () => {
    setStep('type');
    setProjectType('');
    setCompanyName('');
    setCities('');
    setDescription('');
    setTypeError('');
    setDetailsErrors({});
    removeStoredKey(STORAGE_KEY);
    setStatusMessage('Company project form reset.');
    requestAnimationFrame(() => {
      radioRefs.current[0]?.focus();
    });
  };

  const hasAnyValue =
    step !== 'type' ||
    projectType.length > 0 ||
    companyName.length > 0 ||
    cities.length > 0 ||
    description.length > 0;

  const enquiryMessage = useMemo(
    () =>
      buildCompanyEnquiryMessage({
        projectType,
        companyName,
        cities,
        description,
      }),
    [projectType, companyName, cities, description],
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppEnquiryUrl(enquiryMessage),
    [enquiryMessage],
  );

  const stepLabel =
    step === 'type'
      ? 'Step 1 of 2 · Choose a project type'
      : step === 'details'
        ? 'Step 2 of 2 · Share project details'
        : 'Review your message';

  const card = (
    <div
      className={
        embedded
          ? 'text-[#23155B] dark:text-white'
          : 'hover-box mt-10 rounded-2xl border border-[#23155B]/15 bg-white p-5 sm:mt-12 sm:p-8 dark:border-white/15 dark:bg-[#201354]'
      }
    >
      {embedded && (
        <p className="mb-4 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
          Pick a project format, add a short brief, and review the message
          before opening WhatsApp. Your draft stays saved in this browser.
        </p>
      )}
      <p className="text-sm text-[#4B3D80] dark:text-[#D8D1F2]">{stepLabel}</p>

          {step === 'type' && (
            <div className={embedded ? 'mt-4' : 'mt-5'}>
              <div
                role="radiogroup"
                aria-label="Project type"
                aria-describedby={typeError ? 'company-type-error' : undefined}
                className={
                  embedded
                    ? 'grid grid-cols-1 gap-4 sm:grid-cols-2'
                    : 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3'
                }
              >
                {COMPANY_PROJECT_TYPES.map((type, index) => {
                  const isSelected = projectType === type;
                  return (
                    <button
                      key={type}
                      ref={(el) => {
                        radioRefs.current[index] = el;
                      }}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onKeyDown={(event) => handleRadioKeyDown(event, index)}
                      onClick={() => {
                        setStatusMessage('');
                        setProjectType(type);
                        if (typeError) {
                          setTypeError('');
                        }
                      }}
                      className={`flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-base font-bold transition-colors duration-150 focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] ${
                        isSelected
                          ? 'border-[#FFB000] bg-[#FFB000]/18 text-[#23155B] dark:bg-[#2E1D74] dark:text-white'
                          : 'border-[#23155B]/15 bg-[#F7F5FC] text-[#23155B] hover:border-[#23155B]/40 dark:border-white/15 dark:bg-[#160C3D] dark:text-[#E8E2FA] dark:hover:border-white/40 dark:hover:text-white'
                      }`}
                    >
                      <span className="min-w-0 break-words leading-snug">
                        {type}
                      </span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? 'border-[#FFB000] bg-[#FFB000] text-[#23155B]'
                            : 'border-[#23155B]/35 dark:border-white/35'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {typeError && (
                <p
                  id="company-type-error"
                  role="alert"
                  className="mt-4 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                >
                  {typeError}
                </p>
              )}

              <div className={embedded ? 'mt-5 flex items-center justify-start' : 'mt-7 flex items-center justify-start'}>
                <button
                  type="button"
                  onClick={handleContinueFromType}
                  className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-8 text-base font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] sm:w-auto"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 'details' && (
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                handleReview();
              }}
              className={embedded ? 'mt-4 space-y-4' : 'mt-5 space-y-6'}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#23155B]/15 pb-4 dark:border-white/15">
                <div className="min-w-0">
                  <p className="text-xs text-[#4B3D80] dark:text-[#D8D1F2]">
                    Selected project type
                  </p>
                  <p className="mt-0.5 break-words text-base font-bold text-[#23155B] dark:text-white">
                    {projectType}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('type')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 transition-colors duration-150 hover:text-[#23155B] hover:decoration-[#FFB000] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Change</span>
                </button>
              </div>

              <div className={embedded ? 'grid grid-cols-1 gap-4 sm:grid-cols-2' : 'grid grid-cols-1 gap-6 sm:grid-cols-2'}>
                <div>
                  <label
                    htmlFor="company-name"
                    className="block text-[15px] font-bold text-[#23155B] dark:text-white"
                  >
                    Company name
                  </label>
                  <input
                    ref={companyInputRef}
                    id="company-name"
                    name="companyName"
                    type="text"
                    autoComplete="organization"
                    required
                    maxLength={120}
                    value={companyName}
                    onChange={(event) => {
                      setStatusMessage('');
                      setCompanyName(event.target.value);
                      if (
                        detailsErrors.companyName &&
                        event.target.value.trim()
                      ) {
                        setDetailsErrors((prev) => ({
                          ...prev,
                          companyName: undefined,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(detailsErrors.companyName)}
                    aria-describedby={
                      detailsErrors.companyName
                        ? 'company-name-error'
                        : undefined
                    }
                    placeholder="Your company"
                    className="mt-2 min-h-[48px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] transition-colors duration-150 focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
                  />
                  {detailsErrors.companyName && (
                    <p
                      id="company-name-error"
                      role="alert"
                      className="mt-2 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                    >
                      {detailsErrors.companyName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="company-cities"
                    className="block text-[15px] font-bold text-[#23155B] dark:text-white"
                  >
                    Cities
                  </label>
                  <input
                    ref={citiesInputRef}
                    id="company-cities"
                    name="cities"
                    type="text"
                    required
                    maxLength={160}
                    value={cities}
                    onChange={(event) => {
                      setStatusMessage('');
                      setCities(event.target.value);
                      if (detailsErrors.cities && event.target.value.trim()) {
                        setDetailsErrors((prev) => ({
                          ...prev,
                          cities: undefined,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(detailsErrors.cities)}
                    aria-describedby={
                      detailsErrors.cities ? 'company-cities-error' : undefined
                    }
                    placeholder="e.g. Mumbai, Bengaluru"
                    className="mt-2 min-h-[48px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] transition-colors duration-150 focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
                  />
                  {detailsErrors.cities && (
                    <p
                      id="company-cities-error"
                      role="alert"
                      className="mt-2 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                    >
                      {detailsErrors.cities}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="company-description"
                  className="block text-[15px] font-bold text-[#23155B] dark:text-white"
                >
                  Short description
                </label>
                <textarea
                  ref={descriptionInputRef}
                  id="company-description"
                  name="description"
                  rows={4}
                  required
                  maxLength={600}
                  value={description}
                  onChange={(event) => {
                    setStatusMessage('');
                    setDescription(event.target.value);
                    if (
                      detailsErrors.description &&
                      event.target.value.trim()
                    ) {
                      setDetailsErrors((prev) => ({
                        ...prev,
                        description: undefined,
                      }));
                    }
                  }}
                  aria-invalid={Boolean(detailsErrors.description)}
                  aria-describedby={
                    detailsErrors.description
                      ? 'company-description-error'
                      : undefined
                  }
                  placeholder="Share what you would like to explore with us"
                  className="mt-2 w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 py-3 text-base leading-relaxed text-[#23155B] placeholder:text-[#6B5D9E] transition-colors duration-150 focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
                />
                {detailsErrors.description && (
                  <p
                    id="company-description-error"
                    role="alert"
                    className="mt-2 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                  >
                    {detailsErrors.description}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-8 text-base font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
                >
                  Review message
                </button>

                <button
                  type="button"
                  onClick={() => setStep('type')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center px-4 text-[15px] text-[#3B2E70] transition-colors duration-150 hover:text-[#23155B] hover:underline underline-offset-4 dark:text-[#E8E2FA] dark:hover:text-white"
                >
                  Back
                </button>
              </div>
            </form>
          )}

          {step === 'review' && (
            <div className={embedded ? 'mt-4 space-y-4' : 'mt-5 space-y-6'}>
              <div>
                <h3
                  ref={reviewHeadingRef}
                  tabIndex={-1}
                  className="font-display text-2xl font-bold tracking-tight text-[#23155B] focus:outline-none dark:text-white"
                >
                  Ready to send on WhatsApp
                </h3>
                <p className="mt-2 text-[15px] text-[#3B2E70] dark:text-[#E8E2FA]">
                  Check your message below. It will open in WhatsApp to
                  +91 83838 48516.
                </p>
              </div>

              <pre className="whitespace-pre-wrap break-words rounded-xl border border-[#23155B]/15 bg-[#F7F5FC] p-4 font-sans text-[15px] leading-relaxed text-[#23155B] sm:p-5 dark:border-white/15 dark:bg-[#140B38] dark:text-white">
                {enquiryMessage}
              </pre>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#FFB000] px-8 text-base font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
                >
                  <span>Send on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center px-4 text-[15px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 transition-colors duration-150 hover:text-[#23155B] hover:decoration-[#FFB000] dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
                >
                  Edit details
                </button>
              </div>
            </div>
          )}

          <div className={embedded ? 'mt-5 border-t border-[#23155B]/15 pt-4 dark:border-white/15' : 'mt-8 border-t border-[#23155B]/15 pt-4 dark:border-white/15'}>
            <button
              type="button"
              onClick={handleReset}
              disabled={!hasAnyValue && !typeError && Object.keys(detailsErrors).length === 0}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 px-2 text-[15px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 transition-colors duration-150 hover:text-[#23155B] hover:decoration-[#FFB000] disabled:cursor-not-allowed disabled:opacity-50 dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Reset form</span>
            </button>
            <span className="sr-only" aria-live="polite">
              {statusMessage}
            </span>
          </div>
    </div>
  );

  if (embedded) {
    return card;
  }

  return (
    <section
      id="companies"
      aria-labelledby="companies-heading"
      className="relative z-10 w-full scroll-mt-14 border-t border-[#23155B]/12 bg-[#F7F5FC] px-5 py-16 text-[#23155B] sm:px-8 sm:py-24 dark:border-white/10 dark:bg-[#140B38] dark:text-white print:hidden"
    >
      <div className="mx-auto max-w-4xl">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#7D5600] sm:text-base dark:text-[#FFB000]">
            Companies &amp; Live Projects
          </p>
          <h2
            id="companies-heading"
            className="font-display mt-2 text-[clamp(1.85rem,4.5vw,2.9rem)] font-bold leading-[1.1] tracking-tight text-[#23155B] [text-wrap:balance] dark:text-white"
          >
            Plan a project with us
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
            Pick a project format, add a short brief, and review the message
            before opening WhatsApp. Your draft stays saved in this browser.
          </p>
        </div>

        {card}
      </div>
    </section>
  );
}
