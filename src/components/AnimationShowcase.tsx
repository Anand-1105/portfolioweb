import { 
  FloatingElements, 
  GlitchText, 
  MorphingShape, 
  ParticleField,
  HoverGlow,
  CountUp,
  WaveText,
  SpotlightCard
} from '@/components/animations';
import { motion } from 'framer-motion';

/**
 * AnimationShowcase - Demonstrates all the cool animations
 * This component can be used to preview animations or as inspiration
 */
export const AnimationShowcase = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto space-y-32">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <WaveText className="text-display-hero font-display text-foreground">
            Animation Showcase
          </WaveText>
          <p className="text-body-prose text-muted-foreground max-w-2xl mx-auto">
            Explore the collection of stunning animations that bring your portfolio to life
          </p>
        </motion.div>

        {/* Floating Elements */}
        <section className="space-y-8">
          <h2 className="text-section-heading font-heading text-foreground">Floating Elements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FloatingElements duration={3} yOffset={20}>
              <div className="p-8 bg-card border border-border rounded-lg text-center">
                <div className="text-4xl mb-4">🚀</div>
                <p className="text-foreground">Smooth Float</p>
              </div>
            </FloatingElements>
            <FloatingElements duration={4} yOffset={30} xOffset={10}>
              <div className="p-8 bg-card border border-border rounded-lg text-center">
                <div className="text-4xl mb-4">⭐</div>
                <p className="text-foreground">Diagonal Float</p>
              </div>
            </FloatingElements>
            <FloatingElements duration={2.5} yOffset={15}>
              <div className="p-8 bg-card border border-border rounded-lg text-center">
                <div className="text-4xl mb-4">💎</div>
                <p className="text-foreground">Quick Float</p>
              </div>
            </FloatingElements>
          </div>
        </section>

        {/* Glitch Text */}
        <section className="space-y-8">
          <h2 className="text-section-heading font-heading text-foreground">Glitch Text</h2>
          <div className="space-y-6">
            <div className="p-8 bg-card border border-border rounded-lg">
              <GlitchText 
                className="text-project-title font-heading text-foreground"
                glitchOnHover
              >
                Hover Me for Glitch Effect
              </GlitchText>
            </div>
            <div className="p-8 bg-card border border-border rounded-lg">
              <GlitchText 
                className="text-project-title font-heading text-foreground"
                autoGlitch
                glitchInterval={2000}
              >
                Auto-Glitching Text
              </GlitchText>
            </div>
          </div>
        </section>

        {/* Morphing Shape */}
        <section className="space-y-8">
          <h2 className="text-section-heading font-heading text-foreground">Morphing Shapes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative h-64 bg-card border border-border rounded-lg overflow-hidden">
              <MorphingShape 
                className="absolute inset-0"
                colors={['#8B5CF6', '#EC4899', '#3B82F6']}
                duration={8}
              />
            </div>
            <div className="relative h-64 bg-card border border-border rounded-lg overflow-hidden">
              <MorphingShape 
                className="absolute inset-0"
                colors={['#10B981', '#F59E0B', '#EF4444']}
                duration={6}
              />
            </div>
          </div>
        </section>

        {/* Particle Field */}
        <section className="space-y-8">
          <h2 className="text-section-heading font-heading text-foreground">Particle Field</h2>
          <div className="relative h-96 bg-card border border-border rounded-lg overflow-hidden">
            <ParticleField 
              particleCount={100}
              color="rgba(139, 92, 246, 0.4)"
            />
            <div className="relative z-10 flex items-center justify-center h-full">
              <p className="text-project-title font-heading text-foreground">
                Floating Particles Background
              </p>
            </div>
          </div>
        </section>

        {/* Hover Glow */}
        <section className="space-y-8">
          <h2 className="text-section-heading font-heading text-foreground">Hover Glow</h2>
          <HoverGlow 
            glowColor="rgba(139, 92, 246, 0.6)"
            glowSize={300}
            className="p-12 bg-card border border-border rounded-lg"
          >
            <div className="text-center space-y-4">
              <h3 className="text-project-title font-heading text-foreground">
                Move Your Mouse Here
              </h3>
              <p className="text-body-prose text-muted-foreground">
                Watch the glow follow your cursor
              </p>
            </div>
          </HoverGlow>
        </section>

        {/* Count Up */}
        <section className="space-y-8">
          <h2 className="text-section-heading font-heading text-foreground">Count Up Animation</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-card border border-border rounded-lg text-center">
              <CountUp 
                to={100}
                suffix="+"
                className="text-display-hero font-display text-foreground block mb-2"
              />
              <p className="text-body-prose text-muted-foreground">Projects</p>
            </div>
            <div className="p-8 bg-card border border-border rounded-lg text-center">
              <CountUp 
                to={5}
                suffix=" Years"
                className="text-display-hero font-display text-foreground block mb-2"
                duration={3}
              />
              <p className="text-body-prose text-muted-foreground">Experience</p>
            </div>
            <div className="p-8 bg-card border border-border rounded-lg text-center">
              <CountUp 
                to={98.5}
                suffix="%"
                decimals={1}
                className="text-display-hero font-display text-foreground block mb-2"
              />
              <p className="text-body-prose text-muted-foreground">Satisfaction</p>
            </div>
          </div>
        </section>

        {/* Wave Text */}
        <section className="space-y-8">
          <h2 className="text-section-heading font-heading text-foreground">Wave Text</h2>
          <div className="p-12 bg-card border border-border rounded-lg text-center">
            <WaveText 
              className="text-display-hero font-display text-foreground"
              duration={0.08}
            >
              Animated Wave Effect
            </WaveText>
          </div>
        </section>

        {/* Spotlight Card */}
        <section className="space-y-8">
          <h2 className="text-section-heading font-heading text-foreground">Spotlight Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SpotlightCard className="p-8 bg-card border border-border">
              <h3 className="text-project-title font-heading text-foreground mb-4">
                Premium Card
              </h3>
              <p className="text-body-prose text-muted-foreground">
                Hover to see the spotlight effect follow your cursor
              </p>
            </SpotlightCard>
            <SpotlightCard 
              className="p-8 bg-card border border-border"
              spotlightColor="rgba(236, 72, 153, 0.15)"
            >
              <h3 className="text-project-title font-heading text-foreground mb-4">
                Custom Color
              </h3>
              <p className="text-body-prose text-muted-foreground">
                Different spotlight color for variety
              </p>
            </SpotlightCard>
          </div>
        </section>

      </div>
    </div>
  );
};
