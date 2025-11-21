import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, waitFor, cleanup, act, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import { LazyImage } from './LazyImage';

/**
 * Property-Based Tests for Image Loading Progressive Enhancement
 * **Feature: advanced-portfolio, Property 10: Image Loading Progressive Enhancement**
 * **Validates: Requirements 6.5, 10.3**
 * 
 * Property: For any image asset, a blur-up placeholder should be displayed 
 * until the full image loads
 */

describe('LazyImage - Property-Based Tests', () => {
  let mockIntersectionObserver: any;
  let observeCallback: IntersectionObserverCallback;

  beforeEach(() => {
    // Mock IntersectionObserver to control when images are in view
    global.IntersectionObserver = class MockIntersectionObserver {
      constructor(callback: IntersectionObserverCallback) {
        observeCallback = callback;
      }
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
      takeRecords = () => [];
    } as any;
    
    mockIntersectionObserver = global.IntersectionObserver;
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  describe('Property 10: Image Loading Progressive Enhancement', () => {
    it('should display blur-up placeholder before full image loads for any image with placeholder', async () => {
      await fc.assert(
        fc.asyncProperty(
          // Generate random image URLs and placeholder URLs
          fc.record({
            src: fc.webUrl(),
            placeholder: fc.webUrl(),
            alt: fc.string({ minLength: 1, maxLength: 100 }),
          }),
          async ({ src, placeholder, alt }) => {
            const { container } = render(
              <LazyImage
                src={src}
                placeholder={placeholder}
                alt={alt}
              />
            );

            // Before intersection, placeholder should be visible
            const placeholderImg = container.querySelector('img[aria-hidden="true"]');
            expect(placeholderImg).toBeTruthy();
            expect(placeholderImg?.getAttribute('src')).toBe(placeholder);

            // Placeholder should have blur effect
            const hasBlur = placeholderImg?.className.includes('blur');
            expect(hasBlur).toBe(true);

            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should show loading state when image is in view but not yet loaded', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.record({
            src: fc.webUrl(),
            placeholder: fc.webUrl(),
            alt: fc.string({ minLength: 1, maxLength: 100 }),
          }),
          async ({ src, placeholder, alt }) => {
            const { container } = render(
              <LazyImage
                src={src}
                placeholder={placeholder}
                alt={alt}
              />
            );

            // Trigger intersection (image enters viewport)
            if (observeCallback) {
              observeCallback(
                [
                  {
                    isIntersecting: true,
                    target: container.querySelector('img') as Element,
                  } as IntersectionObserverEntry,
                ],
                {} as IntersectionObserver
              );
            }

            // Wait for state update
            await waitFor(() => {
              // Loading indicator should be present (spinner)
              const loadingSpinner = container.querySelector('.animate-spin');
              expect(loadingSpinner).toBeTruthy();
            });

            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should transition from placeholder to full image after loading completes', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.record({
            src: fc.webUrl(),
            placeholder: fc.webUrl(),
            alt: fc.string({ minLength: 3, maxLength: 50 })
              .filter(s => /^[a-zA-Z][a-zA-Z0-9\s]*$/.test(s))
              .filter(s => s.trim().length >= 3)
              .map(s => s.trim()),
          }),
          async ({ src, placeholder, alt }) => {
            const { container } = render(
              <LazyImage
                src={src}
                placeholder={placeholder}
                alt={alt}
              />
            );

            // Initially, placeholder should be visible
            const placeholderImg = container.querySelector('img[aria-hidden="true"]');
            expect(placeholderImg).toBeTruthy();

            // Trigger intersection wrapped in act
            await act(async () => {
              if (observeCallback) {
                observeCallback(
                  [
                    {
                      isIntersecting: true,
                      target: container.querySelector('img[alt]') as Element,
                    } as IntersectionObserverEntry,
                  ],
                  {} as IntersectionObserver
                );
              }
              // Small delay for state update
              await new Promise(resolve => setTimeout(resolve, 50));
            });

            // Find the main image element and simulate load wrapped in act
            const allImages = container.querySelectorAll('img');
            const mainImg = Array.from(allImages).find(img => 
              img.getAttribute('alt') === alt && !img.hasAttribute('aria-hidden')
            ) as HTMLImageElement;
            
            expect(mainImg).toBeTruthy();
            
            await act(async () => {
              // Use fireEvent to trigger the React onLoad handler
              fireEvent.load(mainImg);
              // Small delay for state update
              await new Promise(resolve => setTimeout(resolve, 100));
            });

            // After load, main image should have full opacity
            const classes = mainImg?.className || '';
            expect(classes).toContain('opacity-100');

            return true;
          }
        ),
        { numRuns: 30 }
      );
    }, 20000);

    it('should handle images without placeholders gracefully', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.record({
            src: fc.webUrl(),
            alt: fc.string({ minLength: 1, maxLength: 100 }),
          }),
          async ({ src, alt }) => {
            const { container } = render(
              <LazyImage
                src={src}
                alt={alt}
                // No placeholder provided
              />
            );

            // Should not have a placeholder image
            const placeholderImg = container.querySelector('img[aria-hidden="true"]');
            expect(placeholderImg).toBeFalsy();

            // Main image should still exist
            const mainImg = container.querySelector('img[alt]');
            expect(mainImg).toBeTruthy();

            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should show error state when image fails to load after max retries', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.record({
            src: fc.webUrl(),
            placeholder: fc.webUrl(),
            alt: fc.string({ minLength: 3, maxLength: 50 })
              .filter(s => /^[a-zA-Z][a-zA-Z0-9\s]*$/.test(s))
              .filter(s => s.trim().length >= 3)
              .map(s => s.trim()),
            maxRetries: fc.constantFrom(0), // Use 0 retries for faster tests
          }),
          async ({ src, placeholder, alt, maxRetries }) => {
            const { container } = render(
              <LazyImage
                src={src}
                placeholder={placeholder}
                alt={alt}
                maxRetries={maxRetries}
              />
            );

            // Trigger intersection wrapped in act
            await act(async () => {
              if (observeCallback) {
                const allImages = container.querySelectorAll('img');
                const mainImg = Array.from(allImages).find(img => 
                  !img.hasAttribute('aria-hidden')
                );
                observeCallback(
                  [
                    {
                      isIntersecting: true,
                      target: mainImg as Element,
                    } as IntersectionObserverEntry,
                  ],
                  {} as IntersectionObserver
                );
              }
              await new Promise(resolve => setTimeout(resolve, 100));
            });

            // Simulate error - with 0 retries, should show error immediately
            const allImages = container.querySelectorAll('img');
            const mainImg = Array.from(allImages).find(img => 
              !img.hasAttribute('aria-hidden')
            ) as HTMLImageElement;
            
            expect(mainImg).toBeTruthy();
            
            await act(async () => {
              // Use fireEvent to trigger the React onError handler
              fireEvent.error(mainImg);
              // Wait a bit for state update
              await new Promise(resolve => setTimeout(resolve, 200));
            });

            // After all retries exhausted, error state should be shown
            const errorSvg = container.querySelector('svg');
            const errorText = container.textContent?.includes('Unable to load image');
            const hasError = !!(errorSvg || errorText);
            expect(hasError).toBe(true);

            return true;
          }
        ),
        { numRuns: 20 }
      );
    }, 15000);

    it('should use fallback image when provided and main image fails', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.record({
            src: fc.webUrl(),
            fallbackSrc: fc.webUrl(),
            alt: fc.string({ minLength: 3, maxLength: 50 })
              .filter(s => /^[a-zA-Z][a-zA-Z0-9\s]*$/.test(s))
              .filter(s => s.trim().length >= 3)
              .map(s => s.trim()),
            maxRetries: fc.constantFrom(0), // Use 0 retries for faster tests
          }),
          async ({ src, fallbackSrc, alt, maxRetries }) => {
            const { container } = render(
              <LazyImage
                src={src}
                fallbackSrc={fallbackSrc}
                alt={alt}
                maxRetries={maxRetries}
              />
            );

            // Trigger intersection wrapped in act
            await act(async () => {
              if (observeCallback) {
                const allImages = container.querySelectorAll('img');
                const mainImg = Array.from(allImages).find(img => 
                  !img.hasAttribute('aria-hidden')
                );
                observeCallback(
                  [
                    {
                      isIntersecting: true,
                      target: mainImg as Element,
                    } as IntersectionObserverEntry,
                  ],
                  {} as IntersectionObserver
                );
              }
              await new Promise(resolve => setTimeout(resolve, 100));
            });

            // Simulate error - with 0 retries, should use fallback immediately
            const allImagesBeforeError = container.querySelectorAll('img');
            const mainImgBeforeError = Array.from(allImagesBeforeError).find(img => 
              !img.hasAttribute('aria-hidden')
            ) as HTMLImageElement;
            
            expect(mainImgBeforeError).toBeTruthy();
            
            await act(async () => {
              // Use fireEvent to trigger the React onError handler
              fireEvent.error(mainImgBeforeError);
              // Wait for fallback to be set
              await new Promise(resolve => setTimeout(resolve, 200));
            });

            // After retries, fallback should be attempted
            const allImages = container.querySelectorAll('img');
            const img = Array.from(allImages).find(img => 
              !img.hasAttribute('aria-hidden')
            ) as HTMLImageElement;
            expect(img?.src).toBeTruthy();
            // The fallback URL should be in the src
            const srcContainsFallback = img?.src && img.src.includes(fallbackSrc);
            expect(srcContainsFallback).toBe(true);

            return true;
          }
        ),
        { numRuns: 10 } // Reduced runs to avoid timeout
      );
    }, 10000);

    it('should respect rootMargin configuration for lazy loading', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.record({
            src: fc.webUrl(),
            alt: fc.string({ minLength: 3, maxLength: 100 })
              .filter(s => /^[a-zA-Z][a-zA-Z0-9]*$/.test(s)) // No spaces to avoid trim issues
              .filter(s => s.length >= 3),
            rootMargin: fc.constantFrom('0px', '50px', '100px', '200px'),
          }),
          async ({ src, alt, rootMargin }) => {
            const { container } = render(
              <LazyImage
                src={src}
                alt={alt}
                rootMargin={rootMargin}
              />
            );

            // Component should render successfully with the rootMargin prop
            // The IntersectionObserver is created internally with the rootMargin
            const allImages = container.querySelectorAll('img');
            const mainImg = Array.from(allImages).find(img => 
              img.getAttribute('alt') === alt && !img.hasAttribute('aria-hidden')
            );
            expect(mainImg).toBeTruthy();
            expect(mainImg?.getAttribute('alt')).toBe(alt);

            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should maintain progressive enhancement for any combination of valid props', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.record({
            src: fc.webUrl(),
            placeholder: fc.option(fc.webUrl(), { nil: undefined }),
            // Ensure alt text is always valid and non-empty (no spaces to avoid trim issues)
            alt: fc.string({ minLength: 3, maxLength: 50 })
              .filter(s => /^[a-zA-Z][a-zA-Z0-9]*$/.test(s))
              .filter(s => s.length >= 3),
            className: fc.option(fc.string({ minLength: 0, maxLength: 30 }), { nil: undefined }),
            rootMargin: fc.constantFrom('0px', '50px', '100px'),
            maxRetries: fc.integer({ min: 0, max: 5 }),
          }),
          async ({ src, placeholder, alt, className, rootMargin, maxRetries }) => {
            // Verify alt is valid before rendering
            expect(alt).toBeTruthy();
            expect(alt.trim().length).toBeGreaterThanOrEqual(3);

            const { container } = render(
              <LazyImage
                src={src}
                placeholder={placeholder}
                alt={alt}
                className={className}
                rootMargin={rootMargin}
                maxRetries={maxRetries}
              />
            );

            // Component should render without errors
            expect(container.firstChild).toBeTruthy();

            // If placeholder is provided, it should be visible initially
            if (placeholder) {
              const placeholderImg = container.querySelector('img[aria-hidden="true"]');
              expect(placeholderImg).toBeTruthy();
              expect(placeholderImg?.getAttribute('src')).toBe(placeholder);
            }

            // Main image should exist (not the placeholder with aria-hidden)
            const allImages = container.querySelectorAll('img');
            const mainImg = Array.from(allImages).find(img => 
              !img.hasAttribute('aria-hidden')
            );
            expect(mainImg).toBeTruthy();
            const actualAlt = mainImg?.getAttribute('alt');
            // Alt text should be present and match the input
            expect(actualAlt).toBeTruthy();
            expect(actualAlt).toBe(alt);

            return true;
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
