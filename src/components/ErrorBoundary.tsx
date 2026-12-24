import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'An unexpected rendering error occurred.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('DIGISYNQ ErrorBoundary caught error:', error, info.componentStack);
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: '' });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="my-16 max-w-xl mx-auto rounded-2xl border border-rose-500/30 bg-rose-500/[0.06] p-8 text-center space-y-4"
        >
          <AlertTriangle className="w-8 h-8 text-rose-400 mx-auto" />
          <h2 className="font-display text-xl font-semibold text-white">
            This view could not be displayed
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">{this.state.message}</p>
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-medium text-white cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reload View
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
