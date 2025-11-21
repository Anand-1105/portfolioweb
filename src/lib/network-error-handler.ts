/**
 * Network error handling utilities
 * Requirements: 6.4
 */

export interface RetryConfig {
  maxRetries: number;
  baseDelay: number;
  maxDelay: number;
  exponentialBackoff: boolean;
}

const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxRetries: 3,
  baseDelay: 1000,
  maxDelay: 10000,
  exponentialBackoff: true,
};

/**
 * Retry a function with exponential backoff
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  config: Partial<RetryConfig> = {}
): Promise<T> {
  const { maxRetries, baseDelay, maxDelay, exponentialBackoff } = {
    ...DEFAULT_RETRY_CONFIG,
    ...config,
  };

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;

      // Don't retry on last attempt
      if (attempt === maxRetries) {
        break;
      }

      // Calculate delay
      let delay = exponentialBackoff
        ? Math.min(baseDelay * Math.pow(2, attempt), maxDelay)
        : baseDelay;

      // Add jitter to prevent thundering herd
      delay = delay * (0.5 + Math.random() * 0.5);

      // Log retry attempt in development
      if (import.meta.env.DEV) {
        console.log(
          `Retry attempt ${attempt + 1}/${maxRetries} after ${Math.round(delay)}ms`,
          error
        );
      }

      // Wait before retrying
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError || new Error('Retry failed');
}

/**
 * Fetch with retry logic
 */
export async function fetchWithRetry(
  url: string,
  options?: RequestInit,
  retryConfig?: Partial<RetryConfig>
): Promise<Response> {
  return retryWithBackoff(async () => {
    const response = await fetch(url, options);

    // Retry on 5xx errors and network errors
    if (response.status >= 500) {
      throw new Error(`Server error: ${response.status}`);
    }

    // Don't retry on 4xx errors (client errors)
    if (!response.ok && response.status < 500) {
      throw new Error(`Client error: ${response.status}`);
    }

    return response;
  }, retryConfig);
}

/**
 * Load image with retry logic
 */
export function loadImageWithRetry(
  src: string,
  retryConfig?: Partial<RetryConfig>
): Promise<HTMLImageElement> {
  return retryWithBackoff(async () => {
    return new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();

      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${src}`));

      // Add cache-busting parameter for retries
      img.src = src;
    });
  }, retryConfig);
}

/**
 * Check if error is a network error
 */
export function isNetworkError(error: unknown): boolean {
  if (error instanceof TypeError) {
    // Network errors are typically TypeErrors
    return (
      error.message.includes('fetch') ||
      error.message.includes('network') ||
      error.message.includes('Failed to fetch')
    );
  }
  return false;
}

/**
 * Get user-friendly error message
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    if (isNetworkError(error)) {
      return 'Network connection issue. Please check your internet connection and try again.';
    }

    if (error.message.includes('timeout')) {
      return 'Request timed out. Please try again.';
    }

    if (error.message.includes('404')) {
      return 'Resource not found.';
    }

    if (error.message.includes('500') || error.message.includes('Server error')) {
      return 'Server error. Please try again later.';
    }

    return error.message;
  }

  return 'An unexpected error occurred. Please try again.';
}

/**
 * Create an abort controller with timeout
 */
export function createTimeoutController(timeoutMs: number): AbortController {
  const controller = new AbortController();

  setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  return controller;
}

/**
 * Fetch with timeout
 */
export async function fetchWithTimeout(
  url: string,
  timeoutMs: number = 10000,
  options?: RequestInit
): Promise<Response> {
  const controller = createTimeoutController(timeoutMs);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout');
    }
    throw error;
  }
}
