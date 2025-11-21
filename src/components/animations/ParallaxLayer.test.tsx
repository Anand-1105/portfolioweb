import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { ParallaxLayer } from "./ParallaxLayer";

// Mock GSAP
vi.mock("gsap", () => ({
  gsap: {
    registerPlugin: vi.fn(),
    to: vi.fn(() => ({
      kill: vi.fn(),
    })),
  },
  ScrollTrigger: {
    getAll: vi.fn(() => []),
  },
}));

describe("ParallaxLayer", () => {
  beforeEach(() => {
    // Mock matchMedia for reduced motion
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
  });

  it("renders children correctly", () => {
    render(
      <ParallaxLayer>
        <div>Test Content</div>
      </ParallaxLayer>
    );

    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <ParallaxLayer className="custom-class">
        <div>Test Content</div>
      </ParallaxLayer>
    );

    const parallaxElement = container.firstChild as HTMLElement;
    expect(parallaxElement).toHaveClass("custom-class");
  });

  it("applies willChange transform for GPU acceleration", () => {
    const { container } = render(
      <ParallaxLayer>
        <div>Test Content</div>
      </ParallaxLayer>
    );

    const parallaxElement = container.firstChild as HTMLElement;
    expect(parallaxElement.style.willChange).toBe("transform");
  });

  it("respects reduced motion preference", () => {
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

    const { gsap } = require("gsap");
    const toSpy = vi.spyOn(gsap, "to");

    render(
      <ParallaxLayer>
        <div>Test Content</div>
      </ParallaxLayer>
    );

    // Should not call gsap.to when reduced motion is preferred
    expect(toSpy).not.toHaveBeenCalled();
  });
});
