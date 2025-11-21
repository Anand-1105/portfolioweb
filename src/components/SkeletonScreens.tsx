import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';

// Generic section skeleton
export const SectionSkeleton = () => (
  <div className="container mx-auto px-4 py-16">
    <Skeleton className="h-12 w-64 mb-8" />
    <div className="space-y-4">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-4/6" />
    </div>
  </div>
);

// Hero section skeleton
export const HeroSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="min-h-screen flex items-center justify-center container mx-auto px-4"
  >
    <div className="w-full max-w-4xl space-y-8">
      <Skeleton className="h-16 w-3/4 mx-auto" />
      <Skeleton className="h-8 w-1/2 mx-auto" />
      <div className="flex gap-4 justify-center">
        <Skeleton className="h-12 w-32" />
        <Skeleton className="h-12 w-32" />
      </div>
    </div>
  </motion.div>
);

// Projects grid skeleton
export const ProjectsGridSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="container mx-auto px-4 py-16"
  >
    <Skeleton className="h-12 w-64 mb-8" />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      ))}
    </div>
  </motion.div>
);

// Card skeleton
export const CardSkeleton = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="space-y-4 p-6 border rounded-lg"
  >
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <Skeleton className="h-4 w-4/6" />
  </motion.div>
);

// Timeline skeleton
export const TimelineSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="container mx-auto px-4 py-16"
  >
    <Skeleton className="h-12 w-64 mb-8" />
    <div className="space-y-8">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex gap-4">
          <div className="flex flex-col items-center">
            <Skeleton className="h-12 w-12 rounded-full" />
            {i < 3 && <Skeleton className="h-24 w-0.5 my-2" />}
          </div>
          <div className="flex-1 space-y-2">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

// Form skeleton
export const FormSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="container mx-auto px-4 py-16"
  >
    <Skeleton className="h-12 w-64 mb-8" />
    <div className="max-w-2xl space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-32 w-full" />
      </div>
      <Skeleton className="h-12 w-32" />
    </div>
  </motion.div>
);

// Skills grid skeleton
export const SkillsGridSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="container mx-auto px-4 py-16"
  >
    <Skeleton className="h-12 w-64 mb-8" />
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-4 w-3/4 mx-auto" />
        </div>
      ))}
    </div>
  </motion.div>
);

// Content transition wrapper
interface ContentTransitionProps {
  isLoading: boolean;
  skeleton: React.ReactNode;
  children: React.ReactNode;
}

export const ContentTransition = ({ isLoading, skeleton, children }: ContentTransitionProps) => (
  <motion.div
    initial={false}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  >
    {isLoading ? skeleton : children}
  </motion.div>
);
