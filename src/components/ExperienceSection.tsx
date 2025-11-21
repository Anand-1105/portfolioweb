import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";
import { Timeline } from "@/components/animations/Timeline";
import { ExperienceCard } from "@/components/animations/ExperienceCard";

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  accomplishments: string[];
}

const experiences: Experience[] = [
  {
    role: "Co-Founder & Developer",
    company: "Everwo",
    period: "2025 - Present",
    description: "Co-founded and developed a campus-wide social platform connecting 470+ users across 60+ universities.",
    accomplishments: [
      "Built full-stack architecture using React, TypeScript & Supabase.",
      "Optimized performance to 97/100 PageSpeed Insights.",
      "Led product design, scaling, and deployment.",
    ],
  },
  {
    role: "Data Analytics Intern",
    company: "Sure ProED (Sure Trust)",
    period: "2025",
    description: "Worked on analytics and visualization systems for data-driven decision making.",
    accomplishments: [
      "Reduced SQL query time by 25%.",
      "Created Power BI dashboards for live KPIs.",
      "Automated data pipelines for reporting.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "Edunet Foundation",
    period: "2025",
    description: "Developed ML models and automated pipelines to enhance student performance prediction.",
    accomplishments: [
      "Boosted prediction accuracy by 15%.",
      "Streamlined experimentation by 30%.",
      "Applied TensorFlow and scikit-learn.",
    ],
  },
  {
    role: "Cybersecurity Analyst (Virtual Internship)",
    company: "TCS Forage",
    period: "2024",
    description: "Completed simulation focusing on IAM and cloud security integration.",
    accomplishments: [
      "Developed custom IAM strategies.",
      "Integrated cross-platform security frameworks.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="min-h-screen flex items-center py-20 px-6">
      <div className="container mx-auto">
        <ScrollFadeIn delay={0.1} className="text-center mb-16 space-y-4">
          <h2 className="text-section-heading font-display text-foreground uppercase">Experience</h2>
          <div className="w-24 h-px bg-border mx-auto" />
        </ScrollFadeIn>

        <Timeline className="max-w-5xl mx-auto space-y-12 py-8">
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={index}
              role={exp.role}
              company={exp.company}
              period={exp.period}
              description={exp.description}
              accomplishments={exp.accomplishments}
              position={index % 2 === 0 ? "left" : "right"}
            />
          ))}
        </Timeline>
      </div>
    </section>
  );
};

export default ExperienceSection;
