import { Mail, Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { 
      icon: Linkedin, 
      href: "https://linkedin.com/in/anandsingh1105",
      label: "LinkedIn"
    },
    { 
      icon: Github, 
      href: "https://github.com/",
      label: "GitHub"
    },
    { 
      icon: Mail, 
      href: "mailto:anand01ts@gmail.com",
      label: "Email"
    }
  ];

  return (
    <ScrollFadeIn delay={0.1}>
      <footer className="glass py-12 mt-20 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Left: Name and tagline */}
            <div className="text-center md:text-left">
              <h3 className="text-project-title font-heading mb-2">Anand Singh</h3>
              <p className="text-meta-label uppercase text-muted-foreground">
                AI Innovator • Developer
              </p>
            </div>

            {/* Center: Social links */}
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-3 rounded-xl border border-border transition-all group hover:bg-foreground hover:text-background"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <social.icon className="w-5 h-5 transition-colors" />
                </motion.a>
              ))}
            </div>

            {/* Right: Contact info */}
            <div className="text-center md:text-right space-y-2">
              <a 
                href="mailto:anand01ts@gmail.com"
                className="block text-body-prose hover:text-foreground transition-colors"
              >
                anand01ts@gmail.com
              </a>
              <p className="text-meta-label uppercase text-muted-foreground">
                India
              </p>
            </div>
          </div>

          {/* Bottom: Copyright */}
          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-body-prose text-muted-foreground">
              © {currentYear} Anand Singh — Built with purpose, minimalism, and code.
            </p>
          </div>
        </div>
      </footer>
    </ScrollFadeIn>
  );
};

export default Footer;
