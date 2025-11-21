import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { TextReveal } from "@/components/animations/TextReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { GlitchText, ParticleField, FloatingElements } from "@/components/animations";
// Direct imports for immediate loading (no lazy loading issues)
import { Scene3D } from "@/components/Scene3D";
import { InteractiveModel } from "@/components/InteractiveModel";

// Alternative: Use lazy loading for better initial load performance
// import { Hero3DSceneLazy } from "@/components/Lazy3D";

const HeroSection = () => {
  const socialLinks = [
    { icon: Linkedin, href: "https://linkedin.com/in/anandsingh1105", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/", label: "GitHub" },
    { icon: Mail, href: "mailto:anand01ts@gmail.com", label: "Email" },
  ];

  return (
    <section id="home" tabIndex={-1} className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 py-28 focus:outline-none">
      {/* Particle Field Background */}
      <ParticleField 
        particleCount={80}
        color="rgba(139, 92, 246, 0.3)"
      />
      
      {/* Parallax Background Layers */}
      <ParallaxLayer speed={0.2} className="absolute inset-0 pointer-events-none">
        <FloatingElements duration={8} yOffset={30}>
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full blur-3xl" />
        </FloatingElements>
      </ParallaxLayer>
      
      <ParallaxLayer speed={0.4} className="absolute inset-0 pointer-events-none">
        <FloatingElements duration={10} yOffset={40} xOffset={20}>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-500/10 to-orange-500/10 rounded-full blur-3xl" />
        </FloatingElements>
      </ParallaxLayer>
      
      <ParallaxLayer speed={0.6} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 rounded-full blur-3xl" />
      </ParallaxLayer>
      
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          className="space-y-8"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="space-y-4">
            <motion.div 
              className="inline-block px-4 py-2 rounded-full text-meta-label font-meta uppercase text-muted-foreground border border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Welcome to my portfolio
            </motion.div>
            
            <TextReveal
              splitType="words"
              effect="slide-up"
              stagger={0.05}
              duration={0.8}
              delay={0.3}
              triggerOnScroll={false}
              className="text-display-hero font-display text-foreground"
            >
              <GlitchText autoGlitch glitchInterval={5000}>
                Anand Singh
              </GlitchText>
            </TextReveal>
            
            <TextReveal
              splitType="characters"
              effect="fade-in"
              stagger={0.02}
              duration={0.5}
              delay={0.8}
              triggerOnScroll={false}
              className="text-project-title text-muted-foreground font-heading"
            >
              AI Innovator • Developer • Visionary
            </TextReveal>
          </div>

          <motion.p 
            className="text-body-prose text-foreground/80 font-body max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            Computer Science student passionate about designing intelligent, scalable, and impactful solutions through AI, Web Development, and Data Analytics.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            <MagneticButton strength={0.2}>
              <Button variant="default" size="lg" asChild className="bg-foreground text-background hover:bg-foreground/80 hover:text-background text-button-label font-heading uppercase">
                <a href="/assets/Anand_Singh_Resume.pdf" target="_blank" className="text-background">
                  View Resume
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.2}>
              <Button variant="outline" size="lg" className="border-border text-foreground hover:bg-foreground/10 text-button-label font-heading uppercase" onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                Contact Me
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.div 
            className="flex gap-4 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.6 }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${social.label} profile`}
                className="p-3 rounded-full border border-border hover:bg-foreground/10 hover:border-foreground transition-all flex items-center justify-center"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.8 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon className="w-5 h-5 text-foreground" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="relative flex items-center justify-center h-[400px] md:h-[500px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Scene3D 
            className="w-full h-full"
            cameraPosition={[0, 0, 5]}
            enablePerformanceMonitoring={false}
          >
            <InteractiveModel
              autoRotate={true}
              rotationSpeed={0.003}
              scale={2}
              position={[0, 0, 0]}
              enableMouseInteraction={true}
              enableTouchInteraction={true}
            />
          </Scene3D>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
