import {ArrowUpRight, Check, Printer, RotateCcw} from 'lucide-react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {
  CAMPUS_FOCUS_AREAS,
  buildCampusProposalMessage,
  buildWhatsAppEnquiryUrl,
} from '../data/interactUpData';
import {
  loadStoredJson,
  removeStoredKey,
  saveStoredJson,
} from '../utils/storage';

const STORAGE_KEY = 'interactup:colleges-draft';

interface StoredCollegesDraft {
  collegeName?: unknown;
  city?: unknown;
  contactName?: unknown;
  selectedAreas?: unknown;
}

interface FormErrors {
  collegeName?: string;
  city?: string;
  contactName?: string;
  focusAreas?: string;
}

function readInitialDraft() {
  const raw = loadStoredJson<StoredCollegesDraft>(STORAGE_KEY);
  const collegeName =
    raw && typeof raw.collegeName === 'string' ? raw.collegeName : '';
  const city = raw && typeof raw.city === 'string' ? raw.city : '';
  const contactName =
    raw && typeof raw.contactName === 'string' ? raw.contactName : '';
  const selectedAreas =
    raw && Array.isArray(raw.selectedAreas)
      ? raw.selectedAreas.filter(
          (item): item is string =>
            typeof item === 'string' &&
            (CAMPUS_FOCUS_AREAS as readonly string[]).includes(item),
        )
      : [];

  return {collegeName, city, contactName, selectedAreas};
}

interface CollegesSectionProps {
  embedded?: boolean;
}

export function CollegesSection({embedded = false}: CollegesSectionProps) {
  const initialDraft = useMemo(readInitialDraft, []);

  const [collegeName, setCollegeName] = useState(initialDraft.collegeName);
  const [city, setCity] = useState(initialDraft.city);
  const [contactName, setContactName] = useState(initialDraft.contactName);
  const [selectedAreas, setSelectedAreas] = useState<string[]>(
    initialDraft.selectedAreas,
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState('');

  const collegeInputRef = useRef<HTMLInputElement | null>(null);
  const cityInputRef = useRef<HTMLInputElement | null>(null);
  const contactInputRef = useRef<HTMLInputElement | null>(null);
  const firstCheckboxRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const hasAnyData =
      collegeName.length > 0 ||
      city.length > 0 ||
      contactName.length > 0 ||
      selectedAreas.length > 0;

    if (hasAnyData) {
      saveStoredJson(STORAGE_KEY, {
        collegeName,
        city,
        contactName,
        selectedAreas,
      });
    } else {
      removeStoredKey(STORAGE_KEY);
    }
  }, [collegeName, city, contactName, selectedAreas]);

  const toggleArea = (area: string) => {
    setStatusMessage('');
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area],
    );
    setErrors((prev) =>
      prev.focusAreas ? {...prev, focusAreas: undefined} : prev,
    );
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!collegeName.trim()) {
      nextErrors.collegeName = 'Please enter your college name.';
    }
    if (!city.trim()) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!contactName.trim()) {
      nextErrors.contactName = 'Please enter a contact name.';
    }
    if (selectedAreas.length === 0) {
      nextErrors.focusAreas = 'Please choose at least one area of interest.';
    }

    setErrors(nextErrors);

    if (nextErrors.collegeName) {
      collegeInputRef.current?.focus();
    } else if (nextErrors.city) {
      cityInputRef.current?.focus();
    } else if (nextErrors.contactName) {
      contactInputRef.current?.focus();
    } else if (nextErrors.focusAreas) {
      firstCheckboxRef.current?.focus();
    }

    return Object.keys(nextErrors).length === 0;
  };

  const isComplete =
    collegeName.trim().length > 0 &&
    city.trim().length > 0 &&
    contactName.trim().length > 0 &&
    selectedAreas.length > 0;

  const hasAnyValue =
    collegeName.length > 0 ||
    city.length > 0 ||
    contactName.length > 0 ||
    selectedAreas.length > 0;

  const whatsappUrl = useMemo(() => {
    if (!isComplete) {
      return '';
    }
    return buildWhatsAppEnquiryUrl(
      buildCampusProposalMessage({
        collegeName,
        city,
        contactName,
        focusAreas: selectedAreas,
      }),
    );
  }, [collegeName, city, contactName, selectedAreas, isComplete]);

  const handleSavePdf = () => {
    if (!validate()) {
      return;
    }
    window.print();
  };

  const handleInvalidEnquiry = () => {
    validate();
  };

  const handleReset = () => {
    setCollegeName('');
    setCity('');
    setContactName('');
    setSelectedAreas([]);
    setErrors({});
    removeStoredKey(STORAGE_KEY);
    setStatusMessage('Campus chapter form cleared.');
    collegeInputRef.current?.focus();
  };

  const content = (
    <div
      className={
        embedded
          ? 'flex flex-col gap-5 print:mt-0 print:block'
          : 'mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12 print:mt-0 print:block'
      }
    >
          {/* Left: Form */}
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              handleSavePdf();
            }}
            className={
              embedded
                ? 'min-w-0 space-y-4 print:hidden'
                : 'min-w-0 space-y-6 lg:col-span-6 print:hidden'
            }
          >
            <div>
              <label
                htmlFor="college-name"
                className="block text-[15px] font-bold text-[#23155B] dark:text-white"
              >
                College name
              </label>
              <input
                ref={collegeInputRef}
                id="college-name"
                name="collegeName"
                type="text"
                autoComplete="organization"
                required
                maxLength={120}
                value={collegeName}
                onChange={(event) => {
                  setStatusMessage('');
                  setCollegeName(event.target.value);
                  if (errors.collegeName && event.target.value.trim()) {
                    setErrors((prev) => ({...prev, collegeName: undefined}));
                  }
                }}
                aria-invalid={Boolean(errors.collegeName)}
                aria-describedby={
                  errors.collegeName ? 'college-name-error' : undefined
                }
                placeholder="e.g. St. Xavier's College"
                className="mt-2 min-h-[48px] w-full rounded-xl border border-[#23155B]/20 bg-white px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] transition-colors duration-150 focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
              />
              {errors.collegeName && (
                <p
                  id="college-name-error"
                  role="alert"
                  className="mt-2 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                >
                  {errors.collegeName}
                </p>
              )}
            </div>

            <div className={embedded ? 'grid grid-cols-1 gap-4 sm:grid-cols-2' : 'grid grid-cols-1 gap-6 sm:grid-cols-2'}>
              <div>
                <label
                  htmlFor="college-city"
                  className="block text-[15px] font-bold text-[#23155B] dark:text-white"
                >
                  City
                </label>
                <input
                  ref={cityInputRef}
                  id="college-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  maxLength={80}
                  value={city}
                  onChange={(event) => {
                    setStatusMessage('');
                    setCity(event.target.value);
                    if (errors.city && event.target.value.trim()) {
                      setErrors((prev) => ({...prev, city: undefined}));
                    }
                  }}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'college-city-error' : undefined}
                  placeholder="e.g. Pune"
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-[#23155B]/20 bg-white px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] transition-colors duration-150 focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
                />
                {errors.city && (
                  <p
                    id="college-city-error"
                    role="alert"
                    className="mt-2 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                  >
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="college-contact"
                  className="block text-[15px] font-bold text-[#23155B] dark:text-white"
                >
                  Contact name
                </label>
                <input
                  ref={contactInputRef}
                  id="college-contact"
                  name="contactName"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  value={contactName}
                  onChange={(event) => {
                    setStatusMessage('');
                    setContactName(event.target.value);
                    if (errors.contactName && event.target.value.trim()) {
                      setErrors((prev) => ({...prev, contactName: undefined}));
                    }
                  }}
                  aria-invalid={Boolean(errors.contactName)}
                  aria-describedby={
                    errors.contactName ? 'college-contact-error' : undefined
                  }
                  placeholder="Your name"
                  className="mt-2 min-h-[48px] w-full rounded-xl border border-[#23155B]/20 bg-white px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] transition-colors duration-150 focus:border-[#FFB000] focus:outline-none dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
                />
                {errors.contactName && (
                  <p
                    id="college-contact-error"
                    role="alert"
                    className="mt-2 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                  >
                    {errors.contactName}
                  </p>
                )}
              </div>
            </div>

            <fieldset
              aria-describedby={
                errors.focusAreas ? 'college-areas-error' : undefined
              }
            >
              <legend className="text-[15px] font-bold text-[#23155B] dark:text-white">
                Areas you want to include
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CAMPUS_FOCUS_AREAS.map((area, index) => {
                  const checked = selectedAreas.includes(area);
                  const inputId = `focus-area-${index}`;
                  return (
                    <label
                      key={area}
                      htmlFor={inputId}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[15px] transition-colors duration-150 ${
                        checked
                          ? 'border-[#FFB000] bg-[#FFB000]/18 text-[#23155B] dark:bg-[#2B1A6E] dark:text-white'
                          : 'border-[#23155B]/15 bg-white text-[#23155B] hover:border-[#23155B]/40 dark:border-white/15 dark:bg-[#140B38]/80 dark:text-[#E8E2FA] dark:hover:border-white/35'
                      }`}
                    >
                      <input
                        ref={index === 0 ? firstCheckboxRef : undefined}
                        id={inputId}
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArea(area)}
                        className="peer sr-only"
                      />
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors duration-150 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#FFB000] ${
                          checked
                            ? 'border-[#FFB000] bg-[#FFB000] text-[#23155B]'
                            : 'border-[#23155B]/40 bg-transparent dark:border-white/40'
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                      <span className="min-w-0 break-words leading-snug">
                        {area}
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.focusAreas && (
                <p
                  id="college-areas-error"
                  role="alert"
                  className="mt-2 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
                >
                  {errors.focusAreas}
                </p>
              )}
            </fieldset>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="submit"
                className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFB000] px-7 text-base font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D]"
              >
                <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Save as PDF</span>
              </button>

              {isComplete ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#23155B]/30 bg-transparent px-7 text-base font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/30 dark:text-white dark:hover:border-[#FFB000] dark:hover:text-[#FFB000]"
                >
                  <span>Send enquiry</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleInvalidEnquiry}
                  className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#23155B]/30 bg-transparent px-7 text-base font-bold text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] dark:border-white/30 dark:text-white dark:hover:border-[#FFB000] dark:hover:text-[#FFB000]"
                >
                  <span>Send enquiry</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="border-t border-[#23155B]/15 pt-4 dark:border-white/15">
              <button
                type="button"
                onClick={handleReset}
                disabled={!hasAnyValue && Object.keys(errors).length === 0}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 px-2 text-[15px] text-[#3B2E70] underline decoration-[#23155B]/30 underline-offset-4 transition-colors duration-150 hover:text-[#23155B] hover:decoration-[#FFB000] disabled:cursor-not-allowed disabled:opacity-50 dark:text-[#E8E2FA] dark:decoration-white/35 dark:hover:text-white"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Clear form</span>
              </button>
              <span className="sr-only" aria-live="polite">
                {statusMessage}
              </span>
            </div>
          </form>

          {/* Right: Live one-page proposal preview (isolated for print) */}
          <div className={embedded ? 'min-w-0 print:w-full' : 'min-w-0 lg:col-span-6 print:w-full'}>
            <p className="mb-3 text-sm text-[#4B3D80] dark:text-[#D8D1F2] print:hidden">
              Live one-page proposal preview
            </p>
            <article
              id="campus-proposal-print"
              aria-label="Campus chapter proposal preview"
              className="w-full rounded-2xl bg-white p-6 text-[#23155B] shadow-2xl shadow-[#0C0624]/50 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#FFB000] pb-4">
                <span className="font-display text-xl font-bold tracking-tight text-[#23155B]">
                  InteractUp
                </span>
                <span className="text-sm text-[#4B3D80]">
                  Campus chapter proposal
                </span>
              </div>

              <div className="mt-6">
                <p className="text-sm text-[#4B3D80]">Prepared for</p>
                <h3 className="font-display mt-1 break-words text-2xl font-bold leading-tight text-[#23155B] sm:text-[1.75rem]">
                  {collegeName.trim() || 'Your college name'}
                </h3>
                <p className="mt-1.5 break-words text-base text-[#3A2B70]">
                  {city.trim() || 'City'}
                </p>
              </div>

              <div className="mt-6 border-t border-[#23155B]/15 pt-5">
                <p className="text-sm text-[#4B3D80]">Contact person</p>
                <p className="mt-1 break-words text-base font-bold text-[#23155B]">
                  {contactName.trim() || 'Add contact name'}
                </p>
              </div>

              <div className="mt-6 border-t border-[#23155B]/15 pt-5">
                <p className="text-sm text-[#4B3D80]">Selected focus areas</p>
                {selectedAreas.length > 0 ? (
                  <ul className="mt-3 space-y-2.5 text-base text-[#23155B]">
                    {selectedAreas.map((area, index) => (
                      <li
                        key={area}
                        className="flex items-baseline gap-3 border-b border-[#23155B]/10 pb-2 last:border-b-0 last:pb-0"
                      >
                        <span className="font-display shrink-0 text-sm font-bold text-[#7D5600] tabular-nums">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <span className="min-w-0 break-words">{area}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[15px] text-[#4B3D80]">
                    Select one or more areas to include them in this proposal.
                  </p>
                )}
              </div>

              <div className="mt-8 border-t border-[#23155B]/15 pt-5 text-sm leading-relaxed text-[#4B3D80]">
                <p>
                  This draft captures the areas requested above to start a
                  conversation about setting up an InteractUp campus chapter.
                </p>
                <p className="mt-2 text-[#23155B]">
                  WhatsApp enquiry: +91 83838 48516
                </p>
              </div>
            </article>
          </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="text-[#23155B] dark:text-white print:bg-white print:p-0">
        <p className="mb-4 text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA] print:hidden">
          Add your details and pick the areas you want to explore. A one-page
          proposal updates live alongside it, and your draft stays saved in this
          browser.
        </p>
        {content}
      </div>
    );
  }

  return (
    <section
      id="colleges"
      aria-labelledby="colleges-heading"
      className="relative z-10 w-full scroll-mt-14 border-t border-[#23155B]/12 bg-[#EFEBF9] px-5 py-16 text-[#23155B] sm:px-8 sm:py-24 dark:border-white/10 dark:bg-[#1B1049] dark:text-white print:border-0 print:bg-white print:p-0"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl print:hidden">
          <p className="text-sm font-bold text-[#7D5600] sm:text-base dark:text-[#FFB000]">
            Colleges
          </p>
          <h2
            id="colleges-heading"
            className="font-display mt-2 text-[clamp(1.85rem,4.5vw,2.9rem)] font-bold leading-[1.1] tracking-tight text-[#23155B] [text-wrap:balance] dark:text-white"
          >
            Build your campus chapter
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3B2E70] sm:text-lg dark:text-[#E8E2FA]">
            Add your details and pick the areas you want to explore. A one-page
            proposal updates live alongside it, and your draft stays saved in
            this browser.
          </p>
        </div>

        {content}
      </div>
    </section>
  );
}
