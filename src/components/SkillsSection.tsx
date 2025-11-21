import { Code, Palette, Brain, BarChart3, Wrench } from "lucide-react";
import { StaggeredGrid, StaggeredGridItem } from "@/components/animations/StaggeredGrid";
import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";
import { SkillBar } from "@/components/animations/SkillBar";
import { motion } from "framer-motion";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: <Code className="w-5 h-5" />,
    skills: [
      { name: "Python", level: 90 },
      { name: "C++", level: 85 },
      { name: "C", level: 80 },
      { name: "Java", level: 75 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    title: "Web",
    icon: <Palette className="w-5 h-5" />,
    skills: [
      { name: "React", level: 88 },
      { name: "PHP", level: 70 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 87 },
    ],
  },
  {
    title: "AI/ML",
    icon: <Brain className="w-5 h-5" />,
    skills: [
      { name: "TensorFlow", level: 82 },
      { name: "scikit-learn", level: 85 },
      { name: "NumPy", level: 88 },
      { name: "Pandas", level: 90 },
      { name: "OpenCV", level: 78 },
    ],
  },
  {
    title: "Data Visualization",
    icon: <BarChart3 className="w-5 h-5" />,
    skills: [
      { name: "Power BI", level: 85 },
      { name: "Excel", level: 90 },
      { name: "DAX", level: 80 },
    ],
  },
  {
    title: "Tools",
    icon: <Wrench className="w-5 h-5" />,
    skills: [
      { name: "Git", level: 88 },
      { name: "Docker", level: 75 },
      { name: "Supabase", level: 70 },
      { name: "Flask", level: 82 },
      { name: "VS Code", level: 95 },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="min-h-screen flex items-center py-20 px-6">
      <div className="container mx-auto">
        <ScrollFadeIn delay={0.1} className="text-center mb-16 space-y-4">
          <h2 className="text-section-heading font-display text-foreground uppercase">Skills</h2>
          <div className="w-24 h-px bg-border mx-auto" />
        </ScrollFadeIn>

        <StaggeredGrid staggerDelay={0.15} className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <StaggeredGridItem key={categoryIndex}>
              <motion.div
                className="p-8 rounded-2xl border border-border transition-all duration-200 group h-full bg-transparent"
                whileHover={{ scale: 1.01, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-8">
                  <motion.div 
                    className="p-3 rounded-xl text-foreground border border-border transition-all bg-transparent"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className="text-xl font-heading text-foreground">{category.title}</h3>
                </div>

                {/* Skill Bars with Stagger Animation */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skillIndex}
                      name={skill.name}
                      level={skill.level}
                      delay={categoryIndex * 0.15 + skillIndex * 0.08}
                    />
                  ))}
                </div>
              </motion.div>
            </StaggeredGridItem>
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
};

export default SkillsSection;
