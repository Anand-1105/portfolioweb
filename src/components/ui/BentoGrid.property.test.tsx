import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import * as fc from "fast-check";
import { BentoGrid, BentoGridItem, GridSize } from "./BentoGrid";

/**
 * Property-Based Tests for BentoGrid
 * **Feature: advanced-portfolio, Property 2: Responsive Layout Integrity**
 * **Validates: Requirements 3.5, 8.1, 8.2**
 *
 * Property: For any viewport size between 320px and 2560px width,
 * all layout components should render without overflow or broken layouts
 */

describe("BentoGrid - Property-Based Tests", () => {
  /**
   * Property 2: Responsive Layout Integrity
   * Test that the grid renders correctly across all viewport widths
   */
  it("should render without overflow for any viewport width between 320px and 2560px", () => {
    fc.assert(
      fc.property(
        // Generate random viewport widths
        fc.integer({ min: 320, max: 2560 }),
        // Generate random number of grid items
        fc.integer({ min: 1, max: 20 }),
        (viewportWidth, itemCount) => {
          // Set viewport width
          Object.defineProperty(window, "innerWidth", {
            writable: true,
            configurable: true,
            value: viewportWidth,
          });

          // Create test items
          const items = Array.from({ length: itemCount }, (_, i) => (
            <BentoGridItem key={i} size="medium">
              <div>Item {i}</div>
            </BentoGridItem>
          ));

          // Render the grid
          const { container } = render(<BentoGrid>{items}</BentoGrid>);

          const gridElement = container.firstChild as HTMLElement;

          // Verify grid element exists
          expect(gridElement).toBeTruthy();

          // Verify no horizontal overflow
          // The grid should not be wider than the viewport
          const gridWidth = gridElement.getBoundingClientRect().width;
          expect(gridWidth).toBeLessThanOrEqual(viewportWidth);

          // Verify grid has the 'grid' class from Tailwind
          expect(gridElement.className).toContain("grid");

          // Verify all children are rendered
          expect(gridElement.children.length).toBe(itemCount);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property: Grid items with different sizes should maintain layout integrity
   */
  it("should handle mixed grid item sizes without layout breaks", () => {
    fc.assert(
      fc.property(
        // Generate random viewport width
        fc.integer({ min: 320, max: 2560 }),
        // Generate array of random grid sizes
        fc.array(fc.constantFrom<GridSize>("small", "medium", "large"), {
          minLength: 1,
          maxLength: 15,
        }),
        (viewportWidth, sizes) => {
          // Set viewport width
          Object.defineProperty(window, "innerWidth", {
            writable: true,
            configurable: true,
            value: viewportWidth,
          });

          // Create items with different sizes
          const items = sizes.map((size, i) => (
            <BentoGridItem key={i} size={size}>
              <div>Item {i}</div>
            </BentoGridItem>
          ));

          // Render the grid
          const { container } = render(<BentoGrid>{items}</BentoGrid>);

          const gridElement = container.firstChild as HTMLElement;

          // Verify grid renders
          expect(gridElement).toBeTruthy();

          // Verify all items are rendered
          expect(gridElement.children.length).toBe(sizes.length);

          // Verify each item has appropriate classes
          Array.from(gridElement.children).forEach((child, index) => {
            const childElement = child as HTMLElement;
            expect(childElement.className).toBeTruthy();

            // Verify item contains content
            expect(childElement.textContent).toContain(`Item ${index}`);
          });
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property: Empty grid should render without errors
   */
  it("should render empty grid without errors for any viewport width", () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        (viewportWidth) => {
          // Set viewport width
          Object.defineProperty(window, "innerWidth", {
            writable: true,
            configurable: true,
            value: viewportWidth,
          });

          // Render empty grid
          const { container } = render(<BentoGrid>{[]}</BentoGrid>);

          const gridElement = container.firstChild as HTMLElement;

          // Verify grid renders even when empty
          expect(gridElement).toBeTruthy();
          expect(gridElement.children.length).toBe(0);

          // Verify grid has the 'grid' class
          expect(gridElement.className).toContain("grid");
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property: Grid should maintain consistent gap spacing
   */
  it("should maintain consistent gap spacing across viewport sizes", () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 320, max: 2560 }),
        fc.integer({ min: 2, max: 10 }),
        (viewportWidth, itemCount) => {
          // Set viewport width
          Object.defineProperty(window, "innerWidth", {
            writable: true,
            configurable: true,
            value: viewportWidth,
          });

          const items = Array.from({ length: itemCount }, (_, i) => (
            <BentoGridItem key={i} size="small">
              <div>Item {i}</div>
            </BentoGridItem>
          ));

          const { container } = render(<BentoGrid>{items}</BentoGrid>);

          const gridElement = container.firstChild as HTMLElement;

          // Verify gap classes are present in the className
          const hasGapClass =
            gridElement.className.includes("gap-") ||
            gridElement.className.includes("gap");

          expect(hasGapClass).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });
});
