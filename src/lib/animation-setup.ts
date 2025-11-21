/**
 * Animation library setup and configuration
 * This file verifies all animation dependencies are properly installed
 */

// GSAP imports
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Lenis smooth scroll
import Lenis from 'lenis';

// Three.js and React Three Fiber
import * as THREE from 'three';

// Property-based testing
import * as fc from 'fast-check';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * Initialize smooth scrolling with Lenis
 */
export const initSmoothScroll = (): Lenis => {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  return lenis;
};

/**
 * Setup GSAP ScrollTrigger defaults
 */
export const setupScrollTrigger = (): void => {
  ScrollTrigger.defaults({
    toggleActions: 'play none none reverse',
    markers: false, // Set to true for debugging
  });
};

/**
 * Check if WebGL is supported
 */
export const isWebGLSupported = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
};

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = (): boolean => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Export libraries for use in components
export { gsap, ScrollTrigger, Lenis, THREE, fc };
