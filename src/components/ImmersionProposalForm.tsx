import {ArrowUpRight} from 'lucide-react';
import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {
  IMMERSION_DEFAULT_DAYS,
  IMMERSION_DEFAULT_STUDENTS,
  IMMERSION_MAX_DAYS,
  IMMERSION_MAX_STUDENTS,
  IMMERSION_MIN_DAYS,
  IMMERSION_MIN_STUDENTS,
  buildImmersionProposalMessage,
  buildImmersionWhatsAppUrl,
} from '../data/immersionData';
import {
  loadStoredJson,
  removeStoredKey,
  saveStoredJson,
} from '../utils/storage';

const STORAGE_KEY = 'interactup:immersion-draft';

interface StoredImmersionDraft {
  universityName?: unknown;
  coordinatorName?: unknown;
  coordinatorEmail?: unknown;
  coordinatorPhone?: unknown;
  cohortSize?: unknown;
  days?: unknown;
  preferredMonth?: unknown;
}

function clampCohort(value: number): number {
  if (!Number.isFinite(value)) {
    return IMMERSION_DEFAULT_STUDENTS;
  }
  return Math.min(IMMERSION_MAX_STUDENTS, Math.max(IMMERSION_MIN_STUDENTS, value));
}

function clampDays(value: number): number {
  if (!Number.isFinite(value)) {
    return IMMERSION_DEFAULT_DAYS;
  }
  return Math.min(IMMERSION_MAX_DAYS, Math.max(IMMERSION_MIN_DAYS, value));
}

function readInitialDraft(fallbackCohort: number, fallbackDays: number) {
  const raw = loadStoredJson<StoredImmersionDraft>(STORAGE_KEY);
  return {
    universityName:
      raw && typeof raw.universityName === 'string' ? raw.universityName : '',
    coordinatorName:
      raw && typeof raw.coordinatorName === 'string' ? raw.coordinatorName : '',
    coordinatorEmail:
      raw && typeof raw.coordinatorEmail === 'string'
        ? raw.coordinatorEmail
        : '',
    coordinatorPhone:
      raw && typeof raw.coordinatorPhone === 'string'
        ? raw.coordinatorPhone
        : '',
    cohortSize:
      raw && typeof raw.cohortSize === 'number' && Number.isFinite(raw.cohortSize)
        ? clampCohort(raw.cohortSize)
        : clampCohort(fallbackCohort),
    days:
      raw && typeof raw.days === 'number' && Number.isFinite(raw.days)
        ? clampDays(raw.days)
        : clampDays(fallbackDays),
    preferredMonth:
      raw && typeof raw.preferredMonth === 'string' ? raw.preferredMonth : '',
  };
}

interface ImmersionProposalFormProps {
  /** Optional cohort size synced from the Budget Estimator on ImmersionPage. */
  syncedCohortSize?: number;
  /** Optional duration synced from the Budget Estimator on ImmersionPage. */
  syncedDays?: number;
  /** Optional callback for the "Back to Page" button after submitting. */
  onDone?: () => void;
  /** Optional label for the done button. */
  doneLabel?: string;
}

interface ImmersionErrors {
  universityName?: string;
  coordinatorName?: string;
  coordinatorEmail?: string;
  coordinatorPhone?: string;
  cohortSize?: string;
  days?: string;
}

const BASIC_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ImmersionProposalForm({
  syncedCohortSize,
  syncedDays,
  onDone,
  doneLabel = 'Back to Page',
}: ImmersionProposalFormProps) {
  const initial = useMemo(
    () =>
      readInitialDraft(
        syncedCohortSize ?? IMMERSION_DEFAULT_STUDENTS,
        syncedDays ?? IMMERSION_DEFAULT_DAYS,
      ),
    // Initialize once from localStorage or provided estimator defaults.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [universityName, setUniversityName] = useState(initial.universityName);
  const [coordinatorName, setCoordinatorName] = useState(
    initial.coordinatorName,
  );
  const [coordinatorEmail, setCoordinatorEmail] = useState(
    initial.coordinatorEmail,
  );
  const [coordinatorPhone, setCoordinatorPhone] = useState(
    initial.coordinatorPhone,
  );
  const [cohortSize, setCohortSize] = useState<number>(
    syncedCohortSize !== undefined ? clampCohort(syncedCohortSize) : initial.cohortSize,
  );
  const [days, setDays] = useState<number>(
    syncedDays !== undefined ? clampDays(syncedDays) : initial.days,
  );
  const [preferredMonth, setPreferredMonth] = useState(initial.preferredMonth);
  const [errors, setErrors] = useState<ImmersionErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<
    string | null
  >(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (syncedCohortSize !== undefined) {
      setCohortSize(clampCohort(syncedCohortSize));
      setErrors((prev) => ({...prev, cohortSize: undefined}));
    }
  }, [syncedCohortSize]);

  useEffect(() => {
    if (syncedDays !== undefined) {
      setDays(clampDays(syncedDays));
      setErrors((prev) => ({...prev, days: undefined}));
    }
  }, [syncedDays]);

  useEffect(() => {
    const hasData =
      universityName.length > 0 ||
      coordinatorName.length > 0 ||
      coordinatorEmail.length > 0 ||
      coordinatorPhone.length > 0 ||
      preferredMonth.length > 0 ||
      cohortSize !== IMMERSION_DEFAULT_STUDENTS ||
      days !== IMMERSION_DEFAULT_DAYS;

    if (hasData) {
      saveStoredJson(STORAGE_KEY, {
        universityName,
        coordinatorName,
        coordinatorEmail,
        coordinatorPhone,
        cohortSize,
        days,
        preferredMonth,
      });
    } else {
      removeStoredKey(STORAGE_KEY);
    }
  }, [
    universityName,
    coordinatorName,
    coordinatorEmail,
    coordinatorPhone,
    cohortSize,
    days,
    preferredMonth,
  ]);

  const validate = (): boolean => {
    const nextErrors: ImmersionErrors = {};
    if (!universityName.trim()) {
      nextErrors.universityName = 'Please enter your university or college name.';
    }
    if (!coordinatorName.trim()) {
      nextErrors.coordinatorName = 'Please enter a faculty or coordinator name.';
    }
    const trimmedEmail = coordinatorEmail.trim();
    if (!trimmedEmail || !BASIC_EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.coordinatorEmail = 'Please enter a valid email address.';
    }
    const phoneDigits = coordinatorPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.coordinatorPhone =
        'Please enter a phone or WhatsApp number with at least 7 digits.';
    }
    if (
      !Number.isFinite(cohortSize) ||
      cohortSize < IMMERSION_MIN_STUDENTS ||
      cohortSize > IMMERSION_MAX_STUDENTS
    ) {
      nextErrors.cohortSize = `Cohort size must be between ${IMMERSION_MIN_STUDENTS} and ${IMMERSION_MAX_STUDENTS} students.`;
    }
    if (
      syncedDays === undefined &&
      (!Number.isFinite(days) || days < IMMERSION_MIN_DAYS || days > IMMERSION_MAX_DAYS)
    ) {
      nextErrors.days = `Duration must be between ${IMMERSION_MIN_DAYS} and ${IMMERSION_MAX_DAYS} days.`;
    }

    setErrors(nextErrors);
    const firstFieldId = nextErrors.universityName
      ? 'univ-name'
      : nextErrors.coordinatorName
        ? 'coord-name'
        : nextErrors.coordinatorEmail
          ? 'coord-email'
          : nextErrors.coordinatorPhone
            ? 'coord-phone'
            : nextErrors.cohortSize
              ? 'modal-cohort'
              : nextErrors.days
                ? 'modal-days'
                : null;
    if (firstFieldId) {
      document.getElementById(firstFieldId)?.focus();
    }
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }
    if (!validate()) {
      return;
    }
    setIsSubmitting(true);
    const input = {
      universityName: universityName.trim(),
      coordinatorName: coordinatorName.trim(),
      email: coordinatorEmail.trim(),
      phone: coordinatorPhone.trim(),
      cohortSize: Math.round(cohortSize),
      days: syncedDays !== undefined ? clampDays(syncedDays) : Math.round(days),
      preferredMonth: preferredMonth.trim(),
    };
    setSubmittedSummary(buildImmersionProposalMessage(input));
    setSubmittedWhatsAppUrl(buildImmersionWhatsAppUrl(input));
    setIsSubmitting(false);
  };

  if (submittedWhatsAppUrl && submittedSummary) {
    return (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
          Your proposal inquiry is ready. Click below to open WhatsApp with
          these details pre-filled:
        </p>
        <pre className="whitespace-pre-wrap break-words rounded-xl border border-[#23155B]/15 bg-[#F7F5FC] p-4 font-sans text-sm leading-relaxed text-[#23155B] dark:border-white/15 dark:bg-[#140B38] dark:text-[#E8E2FA]">
          {submittedSummary}
        </pre>
        <div className="flex flex-wrap gap-3">
          <a
            href={submittedWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#FFB000] px-6 text-sm font-bold text-[#23155B] hover:bg-[#FFC43D]"
          >
            <span>Open WhatsApp Now</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedWhatsAppUrl(null);
              setSubmittedSummary(null);
            }}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 px-5 text-sm font-bold text-[#23155B] hover:border-[#FFB000] dark:border-white/25 dark:text-white"
          >
            Edit Details
          </button>
          {onDone && (
            <button
              type="button"
              onClick={onDone}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#23155B]/25 px-5 text-sm font-bold text-[#23155B] hover:border-[#FFB000] dark:border-white/25 dark:text-white"
            >
              {doneLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-4 text-left">
      <p className="text-sm leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
        Share your cohort details to receive a customized itinerary and
        institutional quote. Your draft stays saved in this browser.
      </p>

      <div>
        <label htmlFor="univ-name" className="block text-sm font-bold">
          University / College Name
        </label>
        <input
          id="univ-name"
          type="text"
          autoComplete="organization"
          required
          maxLength={120}
          value={universityName}
          onChange={(event) => {
            setUniversityName(event.target.value);
            if (errors.universityName && event.target.value.trim()) {
              setErrors((prev) => ({...prev, universityName: undefined}));
            }
          }}
          aria-invalid={Boolean(errors.universityName)}
          aria-describedby={errors.universityName ? 'univ-name-error' : undefined}
          placeholder="e.g. School of Management / Engineering"
          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] focus:border-[#FFB000] focus:outline-none sm:text-sm dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
        />
        {errors.universityName && (
          <p
            id="univ-name-error"
            role="alert"
            className="mt-1.5 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
          >
            {errors.universityName}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="coord-name" className="block text-sm font-bold">
            Faculty / Coordinator
          </label>
          <input
            id="coord-name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={coordinatorName}
            onChange={(event) => {
              setCoordinatorName(event.target.value);
              if (errors.coordinatorName && event.target.value.trim()) {
                setErrors((prev) => ({...prev, coordinatorName: undefined}));
              }
            }}
            aria-invalid={Boolean(errors.coordinatorName)}
            aria-describedby={
              errors.coordinatorName ? 'coord-name-error' : undefined
            }
            placeholder="Your name"
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] focus:border-[#FFB000] focus:outline-none sm:text-sm dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
          />
          {errors.coordinatorName && (
            <p
              id="coord-name-error"
              role="alert"
              className="mt-1.5 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
            >
              {errors.coordinatorName}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="coord-email" className="block text-sm font-bold">
            Official Email
          </label>
          <input
            id="coord-email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
            value={coordinatorEmail}
            onChange={(event) => {
              setCoordinatorEmail(event.target.value);
              if (
                errors.coordinatorEmail &&
                BASIC_EMAIL_PATTERN.test(event.target.value.trim())
              ) {
                setErrors((prev) => ({...prev, coordinatorEmail: undefined}));
              }
            }}
            aria-invalid={Boolean(errors.coordinatorEmail)}
            aria-describedby={
              errors.coordinatorEmail ? 'coord-email-error' : undefined
            }
            placeholder="faculty@university.edu"
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] focus:border-[#FFB000] focus:outline-none sm:text-sm dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
          />
          {errors.coordinatorEmail && (
            <p
              id="coord-email-error"
              role="alert"
              className="mt-1.5 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
            >
              {errors.coordinatorEmail}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="coord-phone" className="block text-sm font-bold">
          Phone / WhatsApp Number
        </label>
        <input
          id="coord-phone"
          type="tel"
          autoComplete="tel"
          required
          maxLength={25}
          value={coordinatorPhone}
          onChange={(event) => {
            setCoordinatorPhone(event.target.value);
            if (
              errors.coordinatorPhone &&
              event.target.value.replace(/\D/g, '').length >= 7
            ) {
              setErrors((prev) => ({...prev, coordinatorPhone: undefined}));
            }
          }}
          aria-invalid={Boolean(errors.coordinatorPhone)}
          aria-describedby={
            errors.coordinatorPhone ? 'coord-phone-error' : undefined
          }
          placeholder="+91 98XXXXXXXX"
          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] focus:border-[#FFB000] focus:outline-none sm:text-sm dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
        />
        {errors.coordinatorPhone && (
          <p
            id="coord-phone-error"
            role="alert"
            className="mt-1.5 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
          >
            {errors.coordinatorPhone}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="modal-cohort" className="block text-sm font-bold">
            Cohort Size
          </label>
          <input
            id="modal-cohort"
            type="number"
            min={IMMERSION_MIN_STUDENTS}
            max={IMMERSION_MAX_STUDENTS}
            value={cohortSize}
            onChange={(event) => {
              const next = Number(event.target.value);
              setCohortSize(next);
              if (
                errors.cohortSize &&
                Number.isFinite(next) &&
                next >= IMMERSION_MIN_STUDENTS &&
                next <= IMMERSION_MAX_STUDENTS
              ) {
                setErrors((prev) => ({...prev, cohortSize: undefined}));
              }
            }}
            aria-invalid={Boolean(errors.cohortSize)}
            aria-describedby={
              errors.cohortSize ? 'modal-cohort-error' : 'modal-cohort-hint'
            }
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] focus:border-[#FFB000] focus:outline-none sm:text-sm dark:border-white/20 dark:bg-[#140B38] dark:text-white"
          />
          <p
            id="modal-cohort-hint"
            className="mt-1 text-xs text-[#4B3D80] dark:text-[#D8D1F2]"
          >
            {IMMERSION_MIN_STUDENTS}–{IMMERSION_MAX_STUDENTS} students. Final
            cohort size to be confirmed by InteractUp.
          </p>
          {errors.cohortSize && (
            <p
              id="modal-cohort-error"
              role="alert"
              className="mt-1 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
            >
              {errors.cohortSize}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="modal-month" className="block text-sm font-bold">
            Preferred Month
          </label>
          <input
            id="modal-month"
            type="text"
            maxLength={60}
            value={preferredMonth}
            onChange={(event) => setPreferredMonth(event.target.value)}
            placeholder="e.g. November / January"
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] placeholder:text-[#6B5D9E] focus:border-[#FFB000] focus:outline-none sm:text-sm dark:border-white/20 dark:bg-[#140B38] dark:text-white dark:placeholder:text-[#A99ED4]"
          />
        </div>
      </div>

      {syncedDays === undefined && (
        <div>
          <label htmlFor="modal-days" className="block text-sm font-bold">
            Duration (Days)
          </label>
          <input
            id="modal-days"
            type="number"
            min={IMMERSION_MIN_DAYS}
            max={IMMERSION_MAX_DAYS}
            value={days}
            onChange={(event) => {
              const next = Number(event.target.value);
              setDays(next);
              if (
                errors.days &&
                Number.isFinite(next) &&
                next >= IMMERSION_MIN_DAYS &&
                next <= IMMERSION_MAX_DAYS
              ) {
                setErrors((prev) => ({...prev, days: undefined}));
              }
            }}
            aria-invalid={Boolean(errors.days)}
            aria-describedby={errors.days ? 'modal-days-error' : undefined}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#23155B]/20 bg-[#F7F5FC] px-4 text-base text-[#23155B] focus:border-[#FFB000] focus:outline-none sm:text-sm dark:border-white/20 dark:bg-[#140B38] dark:text-white"
          />
          {errors.days && (
            <p
              id="modal-days-error"
              role="alert"
              className="mt-1.5 text-sm font-bold text-[#7D5600] dark:text-[#FFB000]"
            >
              {errors.days}
            </p>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-6 text-[15px] font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] disabled:cursor-wait disabled:opacity-70"
      >
        Continue to WhatsApp
      </button>
    </form>
  );
}
