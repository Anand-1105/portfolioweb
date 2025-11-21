import { Button } from "@/components/ui/button";
import { Mail, MapPin, Linkedin, Github, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui";
import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmissionStatus = 'idle' | 'loading' | 'success' | 'error';

const ContactSection = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  const validateField = (name: keyof FormData, value: string): string | undefined => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return undefined;
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address';
        return undefined;
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return undefined;
      default:
        return undefined;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const error = validateField(name as keyof FormData, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
    setFocusedField(null);
  };

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    Object.keys(formData).forEach(key => {
      const error = validateField(key as keyof FormData, formData[key as keyof FormData]);
      if (error) {
        newErrors[key as keyof FormErrors] = error;
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setSubmissionStatus('loading');
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate success
      setSubmissionStatus('success');
      setFeedbackMessage('Thank you! Your message has been sent successfully.');
      
      // Reset form after success
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setSubmissionStatus('idle');
        setFeedbackMessage('');
      }, 3000);
    } catch (error) {
      setSubmissionStatus('error');
      setFeedbackMessage('Oops! Something went wrong. Please try again.');
      
      setTimeout(() => {
        setSubmissionStatus('idle');
        setFeedbackMessage('');
      }, 3000);
    }
  };

  return (
    <section id="contact" tabIndex={-1} className="min-h-screen flex items-center py-20 px-6 focus:outline-none">
      <div className="container mx-auto">
        <ScrollFadeIn delay={0.1} className="text-center mb-16 space-y-6">
          <SectionHeading number="03" title="Contact" />
          <h2 className="text-display-hero font-display uppercase tracking-tight">
            Let's Work Together
          </h2>
          <p className="text-body-prose text-muted-foreground max-w-2xl mx-auto">
            Let's collaborate or discuss new ideas — I'm always open to opportunities that combine creativity and technology.
          </p>
        </ScrollFadeIn>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <ScrollFadeIn delay={0.2}>
            <div className="space-y-6">
              <div className="p-8 rounded-2xl space-y-6 border border-border bg-transparent">
                <h3 className="text-project-title font-heading text-foreground mb-6">Contact Information</h3>
                
                <div className="space-y-4">
                  <motion.a
                    href="mailto:anand01ts@gmail.com"
                    className="flex items-center gap-4 p-4 rounded-xl border border-border transition-all group hover:bg-foreground/10 hover:border-foreground overflow-hidden"
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className="p-3 rounded-lg border border-border transition-all bg-transparent group-hover:bg-foreground group-hover:text-background flex-shrink-0"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Mail className="w-5 h-5" />
                    </motion.div>
                    <div className="min-w-0 flex-1">
                      <p className="text-meta-label uppercase text-muted-foreground group-hover:text-foreground">Email</p>
                      <p className="text-foreground text-sm whitespace-nowrap overflow-hidden text-ellipsis">anand01ts@gmail.com</p>
                    </div>
                  </motion.a>

                  <motion.div 
                    className="flex items-center gap-4 p-4 glass rounded-xl"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="p-3 rounded-lg border border-border">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-meta-label uppercase text-muted-foreground">Location</p>
                      <p className="text-foreground">India</p>
                    </div>
                  </motion.div>
                </div>
              </div>

              <motion.div 
                className="p-8 rounded-2xl border border-border bg-transparent"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-project-title font-heading text-foreground mb-4">Social Links</h3>
                <div className="flex gap-4">
                  {[
                    { icon: Linkedin, href: "https://linkedin.com/in/anandsingh1105", label: "LinkedIn" },
                    { icon: Github, href: "https://github.com/", label: "GitHub" },
                    { icon: Mail, href: "mailto:anand01ts@gmail.com", label: "Email" }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="p-5 rounded-xl border border-border transition-all group hover:bg-foreground/10 hover:border-foreground flex items-center justify-center"
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <social.icon className="w-5 h-5 text-foreground transition-colors flex-shrink-0" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
          </ScrollFadeIn>

          <ScrollFadeIn delay={0.3}>
            <motion.div 
              className="p-8 rounded-2xl border border-border bg-transparent"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-project-title font-heading text-foreground mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <label htmlFor="name" className="block text-meta-label uppercase text-foreground/80 mb-2">
                    Name
                  </label>
                  <motion.input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('name')}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 bg-input border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                      errors.name 
                        ? 'border-red-500 focus:ring-red-500' 
                        : focusedField === 'name'
                        ? 'border-primary focus:ring-primary'
                        : 'border-border focus:ring-primary'
                    }`}
                    placeholder="Your name"
                    animate={{
                      scale: focusedField === 'name' ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <label htmlFor="email" className="block text-meta-label uppercase text-foreground/80 mb-2">
                    Email
                  </label>
                  <motion.input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 bg-input border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                      errors.email 
                        ? 'border-red-500 focus:ring-red-500' 
                        : focusedField === 'email'
                        ? 'border-primary focus:ring-primary'
                        : 'border-border focus:ring-primary'
                    }`}
                    placeholder="your@email.com"
                    animate={{
                      scale: focusedField === 'email' ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  <label htmlFor="message" className="block text-meta-label uppercase text-foreground/80 mb-2">
                    Message
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('message')}
                    onBlur={handleBlur}
                    rows={5}
                    className={`w-full px-4 py-3 bg-input border rounded-xl focus:outline-none focus:ring-2 transition-all resize-none ${
                      errors.message 
                        ? 'border-red-500 focus:ring-red-500' 
                        : focusedField === 'message'
                        ? 'border-primary focus:ring-primary'
                        : 'border-border focus:ring-primary'
                    }`}
                    placeholder="Your message..."
                    animate={{
                      scale: focusedField === 'message' ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <AnimatePresence>
                  {feedbackMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className={`p-4 rounded-xl flex items-center gap-3 ${
                        submissionStatus === 'success' 
                          ? 'bg-green-500/10 border border-green-500/20 text-green-500' 
                          : 'bg-red-500/10 border border-red-500/20 text-red-500'
                      }`}
                    >
                      {submissionStatus === 'success' ? (
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                      ) : (
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      )}
                      <p className="text-sm">{feedbackMessage}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  whileHover={{ scale: submissionStatus === 'loading' ? 1 : 1.02 }}
                  whileTap={{ scale: submissionStatus === 'loading' ? 1 : 0.98 }}
                >
                  <Button 
                    type="submit"
                    disabled={submissionStatus === 'loading'}
                    className="w-full bg-foreground text-background hover:bg-foreground/90 text-button-label font-heading uppercase disabled:opacity-50 disabled:cursor-not-allowed" 
                    size="lg"
                  >
                    {submissionStatus === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          </ScrollFadeIn>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
