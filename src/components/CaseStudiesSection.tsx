import { StaggeredGrid, StaggeredGridItem } from "@/components/animations/StaggeredGrid";
import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";
import { motion } from "framer-motion";

const CaseStudiesSection = () => {
  const cases = [
    {
      title: "Coming Soon",
      summary: "Deep dives into selected projects: context, process, outcomes.",
    },
  ];

  return (
    <section id="case-studies" className="min-h-screen flex items-center py-20 px-6">
      <div className="container mx-auto">
        <ScrollFadeIn delay={0.1} className="text-center mb-16 space-y-4">
          <h2 className="text-section-heading font-display text-foreground uppercase">Case Studies</h2>
          <div className="w-24 h-px bg-border mx-auto" />
        </ScrollFadeIn>

        <StaggeredGrid staggerDelay={0.1} className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <StaggeredGridItem key={i}>
              <motion.div className="p-8 rounded-2xl border border-border bg-transparent h-full">
                <h3 className="text-project-title font-heading text-foreground mb-2">{c.title}</h3>
                <p className="text-body-prose font-body text-foreground/80">{c.summary}</p>
              </motion.div>
            </StaggeredGridItem>
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
};

export default CaseStudiesSection;


