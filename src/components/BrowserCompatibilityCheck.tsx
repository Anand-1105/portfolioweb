import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  getBrowserFeatures,
  getBrowserInfo,
  isModernBrowser,
  addPolyfills,
  type BrowserFeatures,
} from '@/lib/browser-compatibility';

/**
 * Component that checks browser compatibility and shows warnings
 * Requirements: 8.1
 */
export const BrowserCompatibilityCheck = () => {
  const [showWarning, setShowWarning] = useState(false);
  const [missingFeatures, setMissingFeatures] = useState<string[]>([]);
  const [browserInfo, setBrowserInfo] = useState<{
    name: string;
    version: string;
    os: string;
  } | null>(null);

  useEffect(() => {
    const checkCompatibility = async () => {
      // Add polyfills for missing features
      addPolyfills();

      // Check if browser is modern
      const modern = await isModernBrowser();
      const features = await getBrowserFeatures();
      const info = getBrowserInfo();

      setBrowserInfo(info);

      if (!modern) {
        // Identify missing critical features
        const missing: string[] = [];
        const criticalFeatures: (keyof BrowserFeatures)[] = [
          'intersectionObserver',
          'cssGrid',
          'cssTransforms',
          'requestAnimationFrame',
        ];

        criticalFeatures.forEach((feature) => {
          if (!features[feature]) {
            missing.push(
              feature
                .replace(/([A-Z])/g, ' $1')
                .replace(/^./, (str) => str.toUpperCase())
            );
          }
        });

        setMissingFeatures(missing);
        setShowWarning(true);
      }

      // Log compatibility info in development
      if (import.meta.env.DEV) {
        console.group('Browser Compatibility Check');
        console.log('Browser:', info.name, info.version);
        console.log('OS:', info.os);
        console.log('Modern Browser:', modern);
        console.table(features);
        console.groupEnd();
      }
    };

    checkCompatibility();
  }, []);

  if (!showWarning) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] bg-yellow-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1">
              Browser Compatibility Notice
            </h3>
            <p className="text-sm opacity-90">
              Your browser ({browserInfo?.name} {browserInfo?.version}) may not
              support all features of this website.
              {missingFeatures.length > 0 && (
                <span className="block mt-1">
                  Missing features: {missingFeatures.join(', ')}
                </span>
              )}
            </p>
            <p className="text-sm mt-2">
              For the best experience, please update to the latest version of
              Chrome, Firefox, Safari, or Edge.
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 text-white hover:bg-yellow-600"
            onClick={() => setShowWarning(false)}
            aria-label="Dismiss warning"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BrowserCompatibilityCheck;
