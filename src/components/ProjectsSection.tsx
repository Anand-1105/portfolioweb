import { useState } from "react";
import { Code2, ExternalLink, Github, ArrowUpRight, Sparkles } from "lucide-react";
import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SpotlightCard, GlitchText, FloatingElements, HoverGlow, WaveText } from "@/components/animations";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui";
import { projects as importedProjects, getAllCategories } from "@/data/projects";

// Stock images for projects (using Unsplash)
const projectImages: Record<string, string> = {
  'career-counseling': 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
  'expense-tracker': 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
  'deepfake-detection': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
  'saiba-voice-assistant': 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&q=80',
  'aideon': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
  'drunk-driver-detection': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
};

// Extract unique categories from imported projects
const categories = ["All", ...getAllCategories()];

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter projects based on active category
  const filteredProjects =
    activeCategory === "All"
      ? importedProjects
      : importedProjects.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="min-h-screen flex items-center py-20 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background pointer-events-none" />
      
      <div className="container mx-auto max-w-[1400px] relative z-10">
        {/* Header with animations */}
        <ScrollFadeIn delay={0.1} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full border border-primary/20 bg-primary/5">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Featured Work</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4">
              <GlitchText glitchOnHover>
                My Projects
              </GlitchText>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Innovative solutions powered by AI, ML, and cutting-edge technology
            </p>
          </motion.div>
        </ScrollFadeIn>

        {/* Filter buttons with enhanced styling */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full border-2 font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/50"
                  : "bg-background/50 backdrop-blur-sm text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid with stunning animations */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={project.gridSize === 'large' ? 'md:col-span-2' : ''}
              >
                <FloatingElements duration={3 + index} yOffset={10}>
                  <HoverGlow glowColor="rgba(139, 92, 246, 0.3)" glowSize={250}>
                    <motion.div
                      className="group relative h-full rounded-2xl overflow-hidden border border-border bg-card cursor-pointer"
                      whileHover={{ y: -8, scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Image with overlay */}
                      <div className="relative h-64 overflow-hidden">
                        <motion.img
                          src={projectImages[project.id] || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80'}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                        
                        {/* Floating badge */}
                        <motion.div
                          className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-medium"
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          {project.category.toUpperCase()}
                        </motion.div>

                        {/* Hover overlay */}
                        <motion.div
                          className="absolute inset-0 bg-primary/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          initial={{ opacity: 0 }}
                        >
                          <motion.div
                            whileHover={{ scale: 1.2, rotate: 45 }}
                            className="w-16 h-16 rounded-full bg-primary flex items-center justify-center"
                          >
                            <ArrowUpRight className="w-8 h-8 text-primary-foreground" />
                          </motion.div>
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-4">
                        <h3 className="text-2xl font-heading font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {project.title}
                        </h3>

                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {project.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {project.tags.slice(0, 4).map((tag, tagIndex) => (
                            <motion.span
                              key={tagIndex}
                              className="text-xs px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-foreground/80"
                              initial={{ opacity: 0, scale: 0 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.4 + tagIndex * 0.05 }}
                              whileHover={{ scale: 1.1, y: -2, backgroundColor: "rgba(139, 92, 246, 0.2)" }}
                            >
                              {tag}
                            </motion.span>
                          ))}
                          {project.tags.length > 4 && (
                            <span className="text-xs px-3 py-1 rounded-full border border-border bg-background/50 text-muted-foreground">
                              +{project.tags.length - 4}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Bottom gradient accent */}
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-pink-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                  </HoverGlow>
                </FloatingElements>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectsSection;
