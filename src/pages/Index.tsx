import { lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import SectionErrorBoundary from "@/components/SectionErrorBoundary";
import {
  HeroSkeleton,
  SectionSkeleton,
  ProjectsGridSkeleton,
  TimelineSkeleton,
  SkillsGridSkeleton,
  FormSkeleton,
} from "@/components/SkeletonScreens";

// Lazy load heavy components
const HeroSection = lazy(() => import("@/components/HeroSection"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const ExperienceSection = lazy(() => import("@/components/ExperienceSection"));
const ProjectsSection = lazy(() => import("@/components/ProjectsSection"));
const CaseStudiesSection = lazy(() => import("@/components/CaseStudiesSection"));
const SkillsSection = lazy(() => import("@/components/SkillsSection"));
const ContactSection = lazy(() => import("@/components/ContactSection"));
const LogoBand = lazy(() => import("@/components/LogoBand"));

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <SectionErrorBoundary sectionName="Hero Section">
          <Suspense fallback={<HeroSkeleton />}>
            <HeroSection />
          </Suspense>
        </SectionErrorBoundary>
        <SectionErrorBoundary sectionName="Tech Stack">
          <Suspense fallback={<SectionSkeleton />}>
            <LogoBand
              title="Tech Stack"
              logos={[
                "logos/python.svg",
                "logos/react.svg",
                "logos/tensorflow.svg",
                "logos/javascript.svg",
                "logos/postgresql.svg",
                "logos/docker.svg",
                "logos/git.svg",
                "logos/tailwind.svg",
                "logos/php.svg",
                "logos/powerbi.svg",
              ]}
            />
          </Suspense>
        </SectionErrorBoundary>
        <SectionErrorBoundary sectionName="About Section">
          <Suspense fallback={<SectionSkeleton />}>
            <AboutSection />
          </Suspense>
        </SectionErrorBoundary>
        <SectionErrorBoundary sectionName="Experience Section">
          <Suspense fallback={<TimelineSkeleton />}>
            <ExperienceSection />
          </Suspense>
        </SectionErrorBoundary>
        <SectionErrorBoundary sectionName="Projects Section">
          <Suspense fallback={<ProjectsGridSkeleton />}>
            <ProjectsSection />
          </Suspense>
        </SectionErrorBoundary>
        <SectionErrorBoundary sectionName="Case Studies Section">
          <Suspense fallback={<ProjectsGridSkeleton />}>
            <CaseStudiesSection />
          </Suspense>
        </SectionErrorBoundary>
        <SectionErrorBoundary sectionName="Skills Section">
          <Suspense fallback={<SkillsGridSkeleton />}>
            <SkillsSection />
          </Suspense>
        </SectionErrorBoundary>
        <SectionErrorBoundary sectionName="Contact Section">
          <Suspense fallback={<FormSkeleton />}>
            <ContactSection />
          </Suspense>
        </SectionErrorBoundary>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
