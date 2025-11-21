import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render } from "@testing-library/react";
import * as fc from "fast-check";
import { ParallaxLayer } from "./ParallaxLayer";
import { gsap } from "gsap";

/**
 * Property-Based Test for Parallax Synchronization
 * 
 * **Feature: advanced-portfolio, Property 6: Parallax Scroll Synchronization**
 * **Validates: Requirements 4.1, 4.4**
 * 
 * Property: For any parallax layer, the scroll position should correctly map 
 * to the layer's transform position without drift or desynchronization
 */

// Mock GSAP to capture animation configurations
let capturedAnimations: Array<{
  element: HTMLElement;
  config: any;
  scrollTriggerConfig: any;
}> = [];

vi.mock("gsap", () => {
  const mockScrollTrigger = {
    getAll: vi.fn(() => []),
  };

  const mockGsap = {
    registerPlugin: vi.fn(),
    to: vi.fn((element: HTMLElement, config: any) => {
      capturedAnimations.push({
        element,
        config,
        scrollTriggerConfig: config.scrollTrigger,
      });
      return {
        kill: vi.fn(),
      };
    }),
  };

  return {
    gsap: mockGsap,
    ScrollTrigger: mockScrollTrigger,
  };
});

describe("ParallaxLayer Property-Based Tests", () => {
  beforeEach(() => {
    capturedAnimations = [];

    // Mock matchMedia for no reduced motion
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
    capturedAnimations = [];
  });

  it("Property 6: Parallax scroll position correctly maps to transform position", () => {
    /**
     * This property verifies that for any valid speed value:
     * 1. The transform distance is correctly calculated from the speed
     * 2. The relationship is linear and predictable (distance = -100 * speed)
     * 3. No drift or desynchronization occurs in the calculation
     */
    fc.assert(
      fc.property(
        // Generate random speed values (typical range: -2 to 2)
        fc.double({ min: -2, max: 2, noNaN: true }),
        // Generate random direction
        fc.constantFrom("vertical", "horizontal"),
        (speed, direction) => {
          // Clear previous animations
          capturedAnimations = [];

          // Render ParallaxLayer with generated properties
          const { unmount } = render(
            <ParallaxLayer speed={speed} direction={direction}>
              <div>Test Content</div>
            </ParallaxLayer>
          );

          // Verify animation was created
          expect(capturedAnimations.length).toBe(1);

          const animation = capturedAnimations[0];
          const expectedDistance = -100 * speed;

          // Property 1: Transform distance is correctly calculated
          if (direction === "vertical") {
            expect(animation.config.y).toBe(expectedDistance);
            expect(animation.config.x).toBeUndefined();
          } else {
            expect(animation.config.x).toBe(expectedDistance);
            expect(animation.config.y).toBeUndefined();
          }

          // Property 2: ScrollTrigger is configured for synchronization
          expect(animation.scrollTriggerConfig).toBeDefined();
          expect(animation.scrollTriggerConfig.scrub).toBe(true); // Ensures smooth sync
          expect(animation.config.ease).toBe("none"); // Linear mapping

          // Property 3: Trigger points are consistent
          expect(animation.scrollTriggerConfig.start).toBe("top bottom");
          expect(animation.scrollTriggerConfig.end).toBe("bottom top");

          unmount();
        }
      ),
      { numRuns: 100 } // Run 100 iterations as specified in design doc
    );
  });

  it("Property 6: Multiple parallax layers maintain relative speed relationships", () => {
    /**
     * This property verifies that when multiple layers exist with different speeds,
     * their relative transform distances maintain the correct proportional relationship
     */
    fc.assert(
      fc.property(
        // Generate two different speed values
        fc.double({ min: -2, max: 2, noNaN: true }),
        fc.double({ min: -2, max: 2, noNaN: true }),
        fc.constantFrom("vertical", "horizontal"),
        (speed1, speed2, direction) => {
          capturedAnimations = [];

          // Render two ParallaxLayers with different speeds
          const { unmount: unmount1 } = render(
            <ParallaxLayer speed={speed1} direction={direction}>
              <div>Layer 1</div>
            </ParallaxLayer>
          );

          const { unmount: unmount2 } = render(
            <ParallaxLayer speed={speed2} direction={direction}>
              <div>Layer 2</div>
            </ParallaxLayer>
          );

          expect(capturedAnimations.length).toBe(2);

          const distance1 = -100 * speed1;
          const distance2 = -100 * speed2;

          const prop = direction === "vertical" ? "y" : "x";

          // Verify each layer has correct transform
          expect(capturedAnimations[0].config[prop]).toBe(distance1);
          expect(capturedAnimations[1].config[prop]).toBe(distance2);

          // Property: Relative speed relationship is maintained
          // If speed1 is twice speed2, distance1 should be twice distance2
          // Skip comparison for very small numbers to avoid floating point issues
          const epsilon = 1e-10;
          if (Math.abs(speed2) > epsilon && Math.abs(distance2) > epsilon) {
            const speedRatio = speed1 / speed2;
            const distanceRatio = distance1 / distance2;
            
            // The ratios should be equal (within floating point precision)
            expect(Math.abs(speedRatio - distanceRatio)).toBeLessThan(0.0001);
          }

          unmount1();
          unmount2();
        }
      ),
      { numRuns: 100 }
    );
  });

  it("Property 6: Parallax synchronization respects reduced motion preference", () => {
    /**
     * This property verifies that parallax is disabled when reduced motion is preferred,
     * ensuring no desynchronization issues for users with motion sensitivity
     */
    fc.assert(
      fc.property(
        fc.double({ min: -2, max: 2, noNaN: true }),
        fc.constantFrom("vertical", "horizontal"),
        (speed, direction) => {
          // Mock reduced motion preference
          Object.defineProperty(window, "matchMedia", {
            writable: true,
            value: vi.fn().mockImplementation((query) => ({
              matches: query === "(prefers-reduced-motion: reduce)",
              media: query,
              onchange: null,
              addListener: vi.fn(),
              removeListener: vi.fn(),
              addEventListener: vi.fn(),
              removeEventListener: vi.fn(),
              dispatchEvent: vi.fn(),
            })),
          });

          capturedAnimations = [];

          const { unmount } = render(
            <ParallaxLayer speed={speed} direction={direction}>
              <div>Test Content</div>
            </ParallaxLayer>
          );

          // Property: No animation should be created when reduced motion is preferred
          expect(capturedAnimations.length).toBe(0);

          unmount();
        }
      ),
      { numRuns: 100 }
    );
  });

  it("Property 6: Zero speed results in no parallax movement", () => {
    /**
     * Edge case: When speed is 0, there should be no parallax effect
     */
    capturedAnimations = [];

    const { unmount } = render(
      <ParallaxLayer speed={0} direction="vertical">
        <div>Static Content</div>
      </ParallaxLayer>
    );

    expect(capturedAnimations.length).toBe(1);
    
    // With speed 0, distance should be 0 (no movement)
    // Use closeTo to handle -0 vs +0
    expect(Math.abs(capturedAnimations[0].config.y)).toBe(0);

    unmount();
  });
});
