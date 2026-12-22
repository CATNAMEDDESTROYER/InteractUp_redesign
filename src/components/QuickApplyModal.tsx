import {X} from 'lucide-react';
import {useEffect, useRef, type ReactNode} from 'react';
import {createPortal} from 'react-dom';

interface QuickApplyModalProps {
  open: boolean;
  titleId: string;
  title: string;
  /** Changes when switching views inside an already-open modal to keep focus inside without losing returnFocusRef. */
  viewKey?: string;
  /** Allow print CSS to isolate #campus-proposal-print without clipping. */
  printable?: boolean;
  onClose: () => void;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((el) => {
    if (el.getAttribute('aria-hidden') === 'true') {
      return false;
    }
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

export function QuickApplyModal({
  open,
  titleId,
  title,
  viewKey,
  printable = false,
  onClose,
  children,
}: QuickApplyModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) {
      return;
    }

    returnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    // Focus the dialog container so mouse/tap users do not get a yellow ring on the close button.
    panelRef.current?.focus({preventScroll: true});

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) {
        return;
      }

      const focusables = getFocusableElements(panelRef.current);
      if (focusables.length === 0) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !panelRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panelRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      const target = returnFocusRef.current;
      returnFocusRef.current = null;
      if (target && target.isConnected) {
        target.focus({preventScroll: true});
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open || !viewKey) {
      return;
    }
    if (!panelRef.current?.contains(document.activeElement)) {
      panelRef.current?.focus({preventScroll: true});
    }
  }, [open, viewKey]);

  if (!open || typeof document === 'undefined') {
    return null;
  }

  const printOverlayClass = printable
    ? 'print:static print:inset-auto print:block print:bg-white print:p-0'
    : 'print:hidden';

  const printPanelClass = printable
    ? 'print:block print:h-auto print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none'
    : '';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className={`fixed inset-0 z-[100] flex items-stretch justify-center bg-black/70 p-0 sm:items-center sm:p-6 ${printOverlayClass}`}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className={`flex h-dvh w-full flex-col overflow-hidden bg-white text-left text-[#23155B] shadow-2xl focus:outline-none sm:h-auto sm:max-h-[min(88dvh,760px)] sm:max-w-[560px] sm:rounded-2xl sm:border sm:border-[#23155B]/15 dark:bg-[#1A1044] dark:text-white dark:sm:border-white/15 ${printPanelClass}`}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#23155B]/12 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-4 sm:py-3 dark:border-white/15 print:hidden">
          <h2
            id={titleId}
            className="font-display min-w-0 break-words text-lg font-bold leading-tight text-[#23155B] sm:text-xl dark:text-white"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#23155B]/20 text-[#23155B] transition-colors duration-150 hover:border-[#FFB000] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000] dark:border-white/25 dark:text-white dark:hover:border-[#FFB000]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="modal-scroll-area min-h-0 flex-1 overflow-y-auto overscroll-contain pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:p-5 print:overflow-visible print:p-0">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
