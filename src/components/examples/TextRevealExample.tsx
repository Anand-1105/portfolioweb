import { TextReveal } from "../animations/TextReveal";

/**
 * Example component demonstrating TextReveal usage
 */
export const TextRevealExample = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-8 space-y-32">
      <section className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-2xl font-bold mb-8">Text Reveal Examples</h2>

        {/* Typewriter Effect - Characters */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-400">
            Typewriter Effect (Characters)
          </h3>
          <TextReveal
            splitType="characters"
            effect="typewriter"
            stagger={0.05}
            className="text-4xl font-bold"
          >
            Hello, World!
          </TextReveal>
        </div>

        {/* Fade In Effect - Words */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-400">
            Fade In Effect (Words)
          </h3>
          <TextReveal
            splitType="words"
            effect="fade-in"
            stagger={0.08}
            className="text-3xl"
          >
            This text fades in word by word with a smooth animation
          </TextReveal>
        </div>

        {/* Slide Up Effect - Words */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-400">
            Slide Up Effect (Words)
          </h3>
          <TextReveal
            splitType="words"
            effect="slide-up"
            stagger={0.06}
            duration={0.8}
            className="text-3xl"
          >
            Each word slides up gracefully into view
          </TextReveal>
        </div>

        {/* Fast Character Animation */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-400">
            Fast Character Animation
          </h3>
          <TextReveal
            splitType="characters"
            effect="fade-in"
            stagger={0.02}
            duration={0.3}
            className="text-2xl"
          >
            Quick and snappy character reveal
          </TextReveal>
        </div>

        {/* Line-based Animation */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-400">
            Line-based Animation
          </h3>
          <TextReveal
            splitType="lines"
            effect="slide-up"
            stagger={0.2}
            className="text-xl leading-relaxed"
          >
            First line appears
            Second line follows
            Third line completes the sequence
          </TextReveal>
        </div>

        {/* Immediate Animation (No Scroll Trigger) */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-400">
            Immediate Animation (No Scroll Trigger)
          </h3>
          <TextReveal
            splitType="words"
            effect="fade-in"
            stagger={0.05}
            triggerOnScroll={false}
            className="text-2xl"
          >
            This animates immediately on mount
          </TextReveal>
        </div>
      </section>
    </div>
  );
};
