import { Component } from 'react';
import { RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
          <div className="max-w-md rounded-2xl border border-line bg-surface p-6 text-center shadow-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-500">
              Unexpected Error
            </p>
            <h1 className="mt-2 font-heading text-2xl font-bold text-ink">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-muted">
              A rendering error occurred. Reload the page to restore the portfolio.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-400"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
