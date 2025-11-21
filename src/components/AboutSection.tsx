import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TextReveal } from "@/components/animations/TextReveal";
import { TiltCard } from "@/components/animations/TiltCard";
import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";
import { CountUp, FloatingElements, HoverGlow } from "@/components/animations";
import { SectionHeading } from "@/components/ui";
import profileImage from "@/assets/profile.jpg";

/**
 * Stats counter animation hook
 * Animates a number from 0 to target value when in view
 */
const useCounterAnimation = (target: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, target, duration]);

  return { count, ref };
};

/**
 * Stat component with counter animation
 */
const StatCounter = ({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) => {
  const { count, ref } = useCounterAnimation(value);

  return (
    <div ref={ref} className="text-center" role="group" aria-label={`${value}${suffix} ${label}`}>
      <div className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-2" aria-hidden="true">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base text-foreground/60 font-body">{label}</div>
    </div>
  );
};

/**
 * Skill tag component with hover effects
 */
const SkillTag = ({ skill, delay }: { skill: string; delay: number }) => {
  return (
    <motion.div
      role="listitem"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.1, y: -2 }}
      className="px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 text-sm font-body text-foreground/80 hover:bg-foreground/10 hover:border-foreground/20 transition-colors cursor-default"
    >
      {skill}
    </motion.div>
  );
};

const AboutSection = () => {
  const skills = [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Machine Learning",
    "TensorFlow",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Git",
    "Tailwind CSS",
    "GSAP",
  ];

  return (
    <section id="about" tabIndex={-1} className="min-h-screen flex items-center py-16 md:py-24 px-4 focus:outline-none" aria-labelledby="about-heading">
      <div className="container mx-auto max-w-[1440px]">
        <ScrollFadeIn delay={0.1} className="mb-12 md:mb-16">
          <SectionHeading number="02" title="About" />
        </ScrollFadeIn>

        {/* Two-column layout: text + image */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 md:mb-24">
          {/* Text column with animated reveals */}
          <div className="space-y-6">
            <TextReveal
              splitType="words"
              effect="fade-in"
              stagger={0.02}
              duration={0.5}
              className="text-2xl md:text-3xl font-heading text-foreground leading-relaxed"
            >
              I'm a developer passionate about creating engaging digital experiences through code and design.
            </TextReveal>

            <ScrollFadeIn delay={0.3}>
              <div className="space-y-4 text-base md:text-lg text-foreground/80 font-body leading-relaxed">
                <p>
                  I'm Anand Singh, a B.Tech Computer Science student driven by curiosity and creation. 
                  My focus lies in building AI-powered platforms, efficient backend systems, and intuitive 
                  web experiences.
                </p>
                <p>
                  I believe in purposeful tech that simplifies complexity and empowers people. Whether it's 
                  developing machine learning models, architecting scalable backends, or crafting beautiful 
                  user interfaces, I approach every project with attention to detail and a commitment to quality.
                </p>
                <p>
                  Currently, I'm the founder of Everwo, a university social platform, and I'm constantly 
                  exploring new technologies in machine learning, data analytics, cybersecurity, and cloud computing.
                </p>
              </div>
            </ScrollFadeIn>
          </div>

          {/* Image column with tilt effect */}
          <ScrollFadeIn delay={0.4}>
            <TiltCard
              intensity={0.3}
              maxTilt={10}
              scale={1.05}
              className="relative aspect-square max-w-md mx-auto"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={profileImage}
                  alt="Anand Singh - Developer and AI Innovator"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>
            </TiltCard>
          </ScrollFadeIn>
        </div>

        {/* Stats counter section */}
        <ScrollFadeIn delay={0.2} className="mb-16 md:mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-4xl mx-auto">
            <StatCounter value={5} label="Years Experience" suffix="+" />
            <StatCounter value={50} label="Projects Completed" suffix="+" />
            <StatCounter value={100} label="GitHub Contributions" suffix="+" />
            <StatCounter value={10} label="Technologies" suffix="+" />
          </div>
        </ScrollFadeIn>

        {/* Animated skill tags */}
        <div className="max-w-4xl mx-auto">
          <ScrollFadeIn delay={0.2}>
            <h3 className="text-xl md:text-2xl font-heading text-foreground mb-8 text-center">
              Skills & Technologies
            </h3>
          </ScrollFadeIn>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4" role="list" aria-label="Technical skills">
            {skills.map((skill, index) => (
              <SkillTag key={skill} skill={skill} delay={index * 0.05} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
