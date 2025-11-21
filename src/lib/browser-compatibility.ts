/**
 * Browser compatibility checks and feature detection
 * Requirements: 8.1
 */

export interface BrowserFeatures {
  webgl: boolean;
  intersectionObserver: boolean;
  resizeObserver: boolean;
  webp: boolean;
  cssGrid: boolean;
  cssTransforms: boolean;
  requestAnimationFrame: boolean;
  localStorage: boolean;
  serviceWorker: boolean;
  webWorker: boolean;
}

/**
 * Check if WebGL is supported
 */
export function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!gl;
  } catch (e) {
    return false;
  }
}

/**
 * Check if Intersection Observer is supported
 */
export function checkIntersectionObserver(): boolean {
  return (
    'IntersectionObserver' in window &&
    'IntersectionObserverEntry' in window &&
    'intersectionRatio' in window.IntersectionObserverEntry.prototype
  );
}

/**
 * Check if Resize Observer is supported
 */
export function checkResizeObserver(): boolean {
  return 'ResizeObserver' in window;
}

/**
 * Check if WebP is supported
 */
export async function checkWebPSupport(): Promise<boolean> {
  return new Promise((resolve) => {
    const webP = new Image();
    webP.onload = webP.onerror = () => {
      resolve(webP.height === 2);
    };
    webP.src =
      'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
  });
}

/**
 * Check if CSS Grid is supported
 */
export function checkCSSGrid(): boolean {
  return CSS.supports('display', 'grid');
}

/**
 * Check if CSS Transforms are supported
 */
export function checkCSSTransforms(): boolean {
  return (
    CSS.supports('transform', 'translateZ(0)') ||
    CSS.supports('-webkit-transform', 'translateZ(0)')
  );
}

/**
 * Check if requestAnimationFrame is supported
 */
export function checkRequestAnimationFrame(): boolean {
  return 'requestAnimationFrame' in window;
}

/**
 * Check if localStorage is supported and accessible
 */
export function checkLocalStorage(): boolean {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Check if Service Worker is supported
 */
export function checkServiceWorker(): boolean {
  return 'serviceWorker' in navigator;
}

/**
 * Check if Web Worker is supported
 */
export function checkWebWorker(): boolean {
  return 'Worker' in window;
}

/**
 * Get all browser features
 */
export async function getBrowserFeatures(): Promise<BrowserFeatures> {
  const webpSupport = await checkWebPSupport();

  return {
    webgl: checkWebGLSupport(),
    intersectionObserver: checkIntersectionObserver(),
    resizeObserver: checkResizeObserver(),
    webp: webpSupport,
    cssGrid: checkCSSGrid(),
    cssTransforms: checkCSSTransforms(),
    requestAnimationFrame: checkRequestAnimationFrame(),
    localStorage: checkLocalStorage(),
    serviceWorker: checkServiceWorker(),
    webWorker: checkWebWorker(),
  };
}

/**
 * Check if browser is modern enough for the app
 */
export async function isModernBrowser(): Promise<boolean> {
  const features = await getBrowserFeatures();

  // Minimum required features
  const requiredFeatures: (keyof BrowserFeatures)[] = [
    'intersectionObserver',
    'cssGrid',
    'cssTransforms',
    'requestAnimationFrame',
  ];

  return requiredFeatures.every((feature) => features[feature]);
}

/**
 * Get browser info
 */
export function getBrowserInfo(): {
  name: string;
  version: string;
  os: string;
} {
  const ua = navigator.userAgent;
  let name = 'Unknown';
  let version = 'Unknown';
  let os = 'Unknown';

  // Detect browser
  if (ua.includes('Firefox/')) {
    name = 'Firefox';
    version = ua.match(/Firefox\/(\d+\.\d+)/)?.[1] || 'Unknown';
  } else if (ua.includes('Edg/')) {
    name = 'Edge';
    version = ua.match(/Edg\/(\d+\.\d+)/)?.[1] || 'Unknown';
  } else if (ua.includes('Chrome/')) {
    name = 'Chrome';
    version = ua.match(/Chrome\/(\d+\.\d+)/)?.[1] || 'Unknown';
  } else if (ua.includes('Safari/') && !ua.includes('Chrome')) {
    name = 'Safari';
    version = ua.match(/Version\/(\d+\.\d+)/)?.[1] || 'Unknown';
  }

  // Detect OS
  if (ua.includes('Windows')) {
    os = 'Windows';
  } else if (ua.includes('Mac')) {
    os = 'macOS';
  } else if (ua.includes('Linux')) {
    os = 'Linux';
  } else if (ua.includes('Android')) {
    os = 'Android';
  } else if (ua.includes('iOS') || ua.includes('iPhone') || ua.includes('iPad')) {
    os = 'iOS';
  }

  return { name, version, os };
}

/**
 * Log browser compatibility info (development only)
 */
export async function logBrowserCompatibility(): Promise<void> {
  if (!import.meta.env.DEV) return;

  const features = await getBrowserFeatures();
  const browserInfo = getBrowserInfo();
  const isModern = await isModernBrowser();

  console.group('Browser Compatibility');
  console.log('Browser:', browserInfo.name, browserInfo.version);
  console.log('OS:', browserInfo.os);
  console.log('Modern Browser:', isModern);
  console.table(features);
  console.groupEnd();
}

/**
 * Add polyfills for missing features
 */
export function addPolyfills(): void {
  // Polyfill for requestAnimationFrame
  if (!checkRequestAnimationFrame()) {
    let lastTime = 0;
    window.requestAnimationFrame = function (callback: FrameRequestCallback) {
      const currTime = new Date().getTime();
      const timeToCall = Math.max(0, 16 - (currTime - lastTime));
      const id = window.setTimeout(() => {
        callback(currTime + timeToCall);
      }, timeToCall);
      lastTime = currTime + timeToCall;
      return id;
    };
  }

  // Note: For production, consider using polyfill.io or core-js for comprehensive polyfills
}

/**
 * Show browser compatibility warning
 */
export function showCompatibilityWarning(missingFeatures: string[]): void {
  const warning = document.createElement('div');
  warning.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: #f59e0b;
    color: white;
    padding: 1rem;
    text-align: center;
    z-index: 9999;
    font-family: system-ui, -apple-system, sans-serif;
  `;
  warning.innerHTML = `
    <strong>Browser Compatibility Notice:</strong>
    Your browser may not support all features of this website.
    ${missingFeatures.length > 0 ? `Missing: ${missingFeatures.join(', ')}` : ''}
    Please consider updating to a modern browser for the best experience.
  `;
  document.body.prepend(warning);
}
