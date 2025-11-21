import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
  sectionName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Lightweight error boundary for individual sections
 * Shows a minimal error message without breaking the entire page
 */
class SectionErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log error in development
    if (import.meta.env.DEV) {
      console.error(
        `SectionErrorBoundary caught an error in ${this.props.sectionName || 'section'}:`,
        error
      );
      console.error('Error info:', errorInfo);
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="py-12 px-4">
          <div className="max-w-2xl mx-auto bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-yellow-900 dark:text-yellow-100 mb-1">
                  {this.props.sectionName
                    ? `Unable to load ${this.props.sectionName}`
                    : 'Section temporarily unavailable'}
                </h3>
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  This section encountered an error. Please try refreshing the page.
                </p>
                {import.meta.env.DEV && this.state.error && (
                  <p className="text-xs font-mono text-yellow-700 dark:text-yellow-300 mt-2">
                    {this.state.error.toString()}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default SectionErrorBoundary;
