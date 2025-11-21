import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { prefersReducedMotion } from "@/lib/animation-performance";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Calculate scroll progress
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      setScrollProgress(scrolled);

      const sections = ["home", "about", "portfolio", "case-studies", "skills", "contact"];
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for sticky header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      // Focus the section for keyboard users
      element.focus();
      
      // Close mobile menu after navigation
      setIsMobileMenuOpen(false);
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent, sectionId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      scrollToSection(sectionId);
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "portfolio", label: "Portfolio" },
    { id: "case-studies", label: "Case Studies" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      <nav
        className={`sticky top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border transition-all duration-300 ${
          isScrolled ? 'shadow-md' : ''
        }`}
      >
        {/* Scroll progress indicator */}
        <div 
          className="absolute bottom-0 left-0 h-0.5 bg-foreground transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Name on the left with appropriate typography */}
            <motion.div 
              className="text-foreground text-project-title font-heading tracking-tight font-satoshi"
              initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.5 }}
            >
              Anand Singh
            </motion.div>

            {/* Navigation links on the right - hidden on mobile, visible on tablet+ */}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, item.id)}
                  className={`px-3 py-2 text-meta-label font-meta transition-colors border-b-2 ${
                    activeSection === item.id
                      ? "border-foreground text-foreground font-heading"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.3, delay: index * 0.1 }}
                  whileHover={reducedMotion ? {} : { scale: 1.05 }}
                  whileTap={reducedMotion ? {} : { scale: 0.95 }}
                  aria-label={`Navigate to ${item.label} section`}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            {/* Contact button and mobile menu toggle */}
            <div className="flex items-center gap-3">
              <motion.a
                href="mailto:anand01ts@gmail.com"
                className="hidden sm:block px-3 py-2 text-meta-label font-meta border border-border rounded-md hover:bg-foreground hover:text-background transition-colors"
                initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={reducedMotion ? { duration: 0 } : { duration: 0.5 }}
                whileHover={reducedMotion ? {} : { scale: 1.05 }}
                whileTap={reducedMotion ? {} : { scale: 0.95 }}
              >
                Contact
              </motion.a>

              {/* Mobile menu toggle */}
              <button
                className="md:hidden p-2 text-foreground hover:bg-muted rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu content */}
            <motion.div
              id="mobile-menu"
              role="navigation"
              aria-label="Mobile navigation"
              className="absolute top-[73px] right-0 w-full max-w-sm bg-background border-l border-b border-border shadow-lg"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="flex flex-col p-6 space-y-4">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, item.id)}
                    className={`text-left px-4 py-3 text-lg font-meta transition-colors rounded-md ${
                      activeSection === item.id
                        ? "bg-muted text-foreground font-heading"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                    initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={reducedMotion ? { duration: 0 } : { duration: 0.3, delay: index * 0.05 }}
                    whileTap={reducedMotion ? {} : { scale: 0.95 }}
                    aria-label={`Navigate to ${item.label} section`}
                    aria-current={activeSection === item.id ? 'page' : undefined}
                  >
                    {item.label}
                  </motion.button>
                ))}
                
                <motion.a
                  href="mailto:anand01ts@gmail.com"
                  className="px-4 py-3 text-lg font-meta text-center border border-border rounded-md hover:bg-foreground hover:text-background transition-colors"
                  initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.3, delay: navItems.length * 0.05 }}
                  whileTap={reducedMotion ? {} : { scale: 0.95 }}
                >
                  Contact
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
