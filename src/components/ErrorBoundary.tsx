import {Component, type ErrorInfo, type ReactNode} from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error is intentionally caught to keep the UI recoverable without exposing internals.
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-6 py-12 text-center text-[#23155B] dark:text-white">
          <h1 className="font-display text-3xl font-bold tracking-tight">
            Something went wrong
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#3B2E70] dark:text-[#E8E2FA]">
            The page ran into an unexpected error. Reload to try again.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#FFB000] px-7 text-base font-bold text-[#23155B] transition-colors duration-150 hover:bg-[#FFC43D] focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#FFB000]"
          >
            Reload
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
