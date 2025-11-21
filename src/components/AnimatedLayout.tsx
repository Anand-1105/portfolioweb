import { useEffect, useRef, ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { throttle, FPSMonitor, prefersReducedMotion } from '@/lib/animation-performance';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

interface AnimatedLayoutProps {
  children: ReactNode;
}

const AnimatedLayout = ({ children }: AnimatedLayoutProps) => {
  const lenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);
  const fpsMonitorRef = useRef<FPSMonitor | null>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const reducedMotion = prefersReducedMotion();

    // If reduced motion is preferred, disable GSAP animations globally
    if (reducedMotion) {
      gsap.globalTimeline.timeScale(0);
      // Set all ScrollTriggers to not scrub
      ScrollTrigger.config({
        limitCallbacks: true,
      });
      console.log('[AnimatedLayout] Reduced motion enabled - animations disabled');
    }

    // Initialize FPS monitor for performance tracking
    const fpsMonitor = new FPSMonitor(
      50, // Threshold
      undefined, // onFPSUpdate
      (fps) => {
        console.warn(`[AnimatedLayout] Performance warning: FPS dropped to ${fps}`);
      }
    );
    fpsMonitor.start();
    fpsMonitorRef.current = fpsMonitor;

    // Initialize Lenis for smooth scrolling
    // Disable smooth scrolling if reduced motion is preferred
    const lenis = new Lenis({
      duration: reducedMotion ? 0 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: !reducedMotion,
      smoothTouch: false, // Disable on touch devices for better performance
    });

    lenisRef.current = lenis;

    // Throttled ScrollTrigger update for better performance
    const throttledScrollUpdate = throttle(() => {
      ScrollTrigger.update();
    }, 16); // ~60fps

    // Connect Lenis to GSAP ScrollTrigger with throttling
    lenis.on('scroll', throttledScrollUpdate);

    // Add Lenis to GSAP ticker for smooth integration
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Animation frame loop for Lenis
    function raf(time: number) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }

    rafRef.current = requestAnimationFrame(raf);

    // Throttled scroll progress tracking
    const updateScrollProgress = throttle(() => {
      const scrollProgress = lenis.progress || 0;
      document.documentElement.style.setProperty('--scroll-progress', scrollProgress.toString());
    }, 16);

    lenis.on('scroll', updateScrollProgress);

    // Cleanup on unmount
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      
      if (fpsMonitorRef.current) {
        fpsMonitorRef.current.stop();
      }
      
      lenis.destroy();
      
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
      
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return <>{children}</>;
};

export default AnimatedLayout;
