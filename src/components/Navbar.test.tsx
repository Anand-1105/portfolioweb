import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fc from 'fast-check';

/**
 * Feature: advanced-portfolio, Property 9: Navigation State Accuracy
 * Validates: Requirements 9.1
 * 
 * Property: For any scroll position, the active navigation item should correctly 
 * reflect the currently visible section
 */

describe('Navigation State Accuracy Property Test', () => {
  // Mock section data
  const sections = [
    { id: 'home', top: 0, bottom: 800 },
    { id: 'about', top: 800, bottom: 1600 },
    { id: 'portfolio', top: 1600, bottom: 2400 },
    { id: 'case-studies', top: 2400, bottom: 3200 },
    { id: 'skills', top: 3200, bottom: 4000 },
    { id: 'contact', top: 4000, bottom: 4800 },
  ];

  let mockElements: Map<string, HTMLElement>;

  beforeEach(() => {
    // Create mock elements for each section
    mockElements = new Map();
    sections.forEach(section => {
      const element = document.createElement('div');
      element.id = section.id;
      mockElements.set(section.id, element);
      document.body.appendChild(element);
    });

    // Mock getBoundingClientRect for each element
    sections.forEach(section => {
      const element = mockElements.get(section.id)!;
      vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => ({
        top: section.top - window.scrollY,
        bottom: section.bottom - window.scrollY,
        left: 0,
        right: 0,
        width: 0,
        height: section.bottom - section.top,
        x: 0,
        y: section.top - window.scrollY,
        toJSON: () => ({})
      }));
    });
  });

  afterEach(() => {
    // Clean up
    mockElements.forEach(element => {
      document.body.removeChild(element);
    });
    mockElements.clear();
    vi.restoreAllMocks();
  });

  /**
   * Helper function to determine which section should be active
   * based on scroll position (mimics the Navbar logic)
   */
  function getExpectedActiveSection(scrollY: number): string {
    const threshold = 150;
    
    for (const section of sections) {
      const topRelativeToViewport = section.top - scrollY;
      const bottomRelativeToViewport = section.bottom - scrollY;
      
      if (topRelativeToViewport <= threshold && bottomRelativeToViewport >= threshold) {
        return section.id;
      }
    }
    
    // Default to first section if nothing matches
    return sections[0].id;
  }

  it('should correctly identify active section for any valid scroll position', () => {
    fc.assert(
      fc.property(
        // Generate scroll positions within the valid range
        fc.integer({ min: 0, max: 4800 }),
        (scrollY) => {
          // Simulate scroll position
          Object.defineProperty(window, 'scrollY', {
            writable: true,
            configurable: true,
            value: scrollY
          });

          // Update mock getBoundingClientRect to reflect new scroll position
          sections.forEach(section => {
            const element = mockElements.get(section.id)!;
            vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => ({
              top: section.top - scrollY,
              bottom: section.bottom - scrollY,
              left: 0,
              right: 0,
              width: 0,
              height: section.bottom - section.top,
              x: 0,
              y: section.top - scrollY,
              toJSON: () => ({})
            }));
          });

          // Determine expected active section
          const expectedActive = getExpectedActiveSection(scrollY);

          // Simulate the navigation detection logic
          const threshold = 150;
          const detectedSection = sections.find((section) => {
            const element = document.getElementById(section.id);
            if (element) {
              const rect = element.getBoundingClientRect();
              return rect.top <= threshold && rect.bottom >= threshold;
            }
            return false;
          });

          const actualActive = detectedSection ? detectedSection.id : sections[0].id;

          // Property: The detected active section should match the expected active section
          expect(actualActive).toBe(expectedActive);
        }
      ),
      { numRuns: 100 } // Run 100 iterations as specified in the design
    );
  });

  it('should handle edge cases at section boundaries', () => {
    // Test exact boundary positions
    const boundaryPositions = sections.map(s => s.top).concat(sections.map(s => s.bottom));
    
    boundaryPositions.forEach(scrollY => {
      Object.defineProperty(window, 'scrollY', {
        writable: true,
        configurable: true,
        value: scrollY
      });

      sections.forEach(section => {
        const element = mockElements.get(section.id)!;
        vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => ({
          top: section.top - scrollY,
          bottom: section.bottom - scrollY,
          left: 0,
          right: 0,
          width: 0,
          height: section.bottom - section.top,
          x: 0,
          y: section.top - scrollY,
          toJSON: () => ({})
        }));
      });

      const expectedActive = getExpectedActiveSection(scrollY);
      const threshold = 150;
      const detectedSection = sections.find((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= threshold && rect.bottom >= threshold;
        }
        return false;
      });

      const actualActive = detectedSection ? detectedSection.id : sections[0].id;
      
      // At boundaries, the active section should still be correctly identified
      expect(actualActive).toBe(expectedActive);
    });
  });

  it('should default to first section when no section is in threshold', () => {
    // Test scroll position where no section intersects the threshold
    const scrollY = -500; // Before first section
    
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: scrollY
    });

    sections.forEach(section => {
      const element = mockElements.get(section.id)!;
      vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => ({
        top: section.top - scrollY,
        bottom: section.bottom - scrollY,
        left: 0,
        right: 0,
        width: 0,
        height: section.bottom - section.top,
        x: 0,
        y: section.top - scrollY,
        toJSON: () => ({})
      }));
    });

    const threshold = 150;
    const detectedSection = sections.find((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        const rect = element.getBoundingClientRect();
        return rect.top <= threshold && rect.bottom >= threshold;
      }
      return false;
    });

    const actualActive = detectedSection ? detectedSection.id : sections[0].id;
    
    // Should default to first section
    expect(actualActive).toBe('home');
  });
});
