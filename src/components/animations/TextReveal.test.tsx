import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { TextReveal } from "./TextReveal";

// Mock GSAP and ScrollTrigger
vi.mock("gsap", () => ({
  gsap: {
    registerPlugin: vi.fn(),
    timeline: vi.fn(() => ({
      to: vi.fn(),
      kill: vi.fn(),
    })),
    to: vi.fn(),
  },
  ScrollTrigger: vi.fn(),
}));

describe("TextReveal", () => {
  beforeEach(() => {
    // Mock matchMedia for reduced motion detection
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

  it("renders text content", () => {
    const { container } = render(<TextReveal>Hello World</TextReveal>);
    expect(container.textContent).toContain("Hello World");
  });

  it("applies custom className", () => {
    const { container } = render(
      <TextReveal className="custom-class">Test Text</TextReveal>
    );
    const element = container.querySelector(".custom-class");
    expect(element).toBeInTheDocument();
  });

  it("respects reduced motion preferences", () => {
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

    render(<TextReveal>Reduced Motion Text</TextReveal>);
    expect(screen.getByText(/Reduced Motion Text/i)).toBeInTheDocument();
  });

  it("handles different split types", () => {
    let result = render(
      <TextReveal splitType="characters">ABC</TextReveal>
    );
    expect(result.container.textContent).toContain("ABC");
    result.unmount();

    result = render(<TextReveal splitType="words">Hello World</TextReveal>);
    expect(result.container.textContent).toContain("Hello World");
    result.unmount();

    result = render(<TextReveal splitType="lines">Line 1\nLine 2</TextReveal>);
    expect(result.container.textContent).toContain("Line 1");
  });

  it("handles different animation effects", () => {
    let result = render(
      <TextReveal effect="typewriter">Typewriter</TextReveal>
    );
    expect(result.container.textContent).toContain("Typewriter");
    result.unmount();

    result = render(<TextReveal effect="fade-in">Fade In</TextReveal>);
    expect(result.container.textContent).toContain("Fade In");
    result.unmount();

    result = render(<TextReveal effect="slide-up">Slide Up</TextReveal>);
    expect(result.container.textContent).toContain("Slide Up");
  });

  it("ensures final readable state", () => {
    const { container } = render(<TextReveal>Final State</TextReveal>);
    const element = container.firstChild as HTMLElement;
    expect(element).toBeInTheDocument();
    expect(element.textContent).toContain("Final State");
  });
});
