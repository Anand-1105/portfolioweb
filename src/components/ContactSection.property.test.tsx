import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import * as fc from 'fast-check';
import ContactSection from './ContactSection';

/**
 * Feature: advanced-portfolio, Property 8: Loading State Visibility
 * Validates: Requirements 10.2, 10.4
 * 
 * Property: For any asynchronous operation taking longer than 200ms, 
 * a loading indicator should be displayed
 */

describe('ContactSection - Property-Based Tests', () => {
  describe('Property 8: Loading State Visibility', () => {
    it('should display loading indicator for any async operation exceeding 200ms', async () => {
      await fc.assert(
        fc.asyncProperty(
          // Generate random delays greater than 200ms (up to 3000ms)
          fc.integer({ min: 201, max: 3000 }),
          async (delayMs) => {
            vi.useFakeTimers();
            
            const { unmount, container } = render(<ContactSection />);

            // Find the form element first, then query within it
            const form = container.querySelector('form');
            if (!form) {
              vi.useRealTimers();
              unmount();
              return false;
            }

            const nameInput = within(form).getByPlaceholderText(/your name/i);
            const emailInput = within(form).getByPlaceholderText(/your@email/i);
            const messageInput = within(form).getByPlaceholderText(/your message/i);
            const submitButton = within(form).getByRole('button', { name: /send message/i });

            // Fill in valid form data
            fireEvent.change(nameInput, { target: { value: 'Test User' } });
            fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
            fireEvent.change(messageInput, { target: { value: 'This is a test message that is long enough' } });

            // Submit the form
            fireEvent.click(submitButton);

            // Advance time by 200ms
            await vi.advanceTimersByTimeAsync(200);

            // After 200ms, loading indicator should be visible
            const loadingText = within(form).queryByText(/sending/i);
            const loadingSpinner = form.querySelector('.animate-spin');
            const isDisabled = submitButton.hasAttribute('disabled');
              
            // At least one loading indicator should be present
            const hasLoadingIndicator = !!(loadingText || loadingSpinner || isDisabled);

            // Cleanup
            vi.useRealTimers();
            unmount();
            
            return hasLoadingIndicator;
          }
        ),
        { numRuns: 50, timeout: 10000 }
      );
    }, 15000);

    it('should show loading state immediately when form is submitted with valid data', async () => {
      await fc.assert(
        fc.asyncProperty(
          // Generate various valid form data
          fc.record({
            name: fc.string({ minLength: 2, maxLength: 50 }).filter(s => s.trim().length >= 2),
            email: fc.emailAddress(),
            message: fc.string({ minLength: 10, maxLength: 500 }).filter(s => s.trim().length >= 10)
          }),
          async (formData) => {
            vi.useFakeTimers();
            
            const { unmount, container } = render(<ContactSection />);

            // Find the form element first, then query within it
            const form = container.querySelector('form');
            if (!form) {
              vi.useRealTimers();
              unmount();
              return false;
            }

            const nameInput = within(form).getByPlaceholderText(/your name/i);
            const emailInput = within(form).getByPlaceholderText(/your@email/i);
            const messageInput = within(form).getByPlaceholderText(/your message/i);
            const submitButton = within(form).getByRole('button', { name: /send message/i });

            // Fill form with generated data
            fireEvent.change(nameInput, { target: { value: formData.name } });
            fireEvent.change(emailInput, { target: { value: formData.email } });
            fireEvent.change(messageInput, { target: { value: formData.message } });

            // Submit form
            fireEvent.click(submitButton);

            // Check that loading state appears quickly (within one frame - 16ms)
            await vi.advanceTimersByTimeAsync(16);

            const isLoading = 
              within(form).queryByText(/sending/i) !== null ||
              form.querySelector('.animate-spin') !== null ||
              submitButton.hasAttribute('disabled');

            // Cleanup
            vi.useRealTimers();
            unmount();
            
            return isLoading;
          }
        ),
        { numRuns: 50, timeout: 10000 }
      );
    }, 15000);
  });
});
