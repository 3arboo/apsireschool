import type { ReactNode } from 'react';
import { Component } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

/** App-level safety net so a rendering error never shows a blank screen. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Unhandled UI error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
          <h1 className="font-display text-2xl font-extrabold text-charcoal-900">Something went wrong</h1>
          <p className="max-w-md text-charcoal-500">
            An unexpected error occurred while displaying this page. Please reload to continue.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-xl bg-brand-700 px-6 py-3 font-bold text-white transition hover:bg-brand-600"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
