import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, Github, Linkedin, Phone, Code, Award } from 'lucide-react';

const contactDetails = [
  {
    icon: Mail,
    label: "Professional Email",
    value: "atharvkate@gmail.com",
    href: "mailto:atharvkate@gmail.com"
  },
  {
    icon: Github,
    label: "GitHub Profile",
    value: "github.com/Notrealatharv",
    href: "https://github.com/Notrealatharv"
  },
  {
    icon: Code,
    label: "LeetCode Profile",
    value: "leetcode.com/Notrealatharv",
    href: "https://leetcode.com/Notrealatharv"
  },
  {
    icon: Linkedin,
    label: "LinkedIn Profile",
    value: "Available upon request",
    href: null
  },
  {
    icon: Phone,
    label: "Phone Number",
    value: "Available upon request",
    href: null
  },
  {
    icon: Award,
    label: "Current CGPA",
    value: "Available upon request",
    href: null
  }
];

const Contact = () => {
  return (
    <section className="py-24 px-[10vw] text-center relative overflow-hidden">
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-5xl font-bold text-foreground"
      >
        Let's Build Something Exceptional
      </motion.h2>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm md:text-base"
      >
        Feel free to reach out for collaborations, project inquiries, or to request a full resume.
      </motion.p>

      {/* Primary Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8"
      >
        <Button 
          asChild
          variant="hero"
          size="lg"
          className="group"
        >
          <a href="mailto:atharvkate@gmail.com">
            <Mail className="mr-2 h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
            Send Email
          </a>
        </Button>
      </motion.div>

      {/* Grid of contact details / profiles */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-16 text-left">
        {contactDetails.map((contact, idx) => {
          const Icon = contact.icon;
          const CardContent = (
            <div className="glass rounded-xl p-4 md:p-5 hover:border-primary/20 hover:shadow-[0_0_20px_hsl(var(--primary)/0.05)] transition-all duration-300 h-full flex flex-col justify-between">
              <div>
                <Icon className="w-5 h-5 text-primary mb-3" />
                <span className="text-xs text-muted-foreground block font-medium">{contact.label}</span>
              </div>
              <span className={`text-sm font-semibold mt-1 break-all ${contact.href ? 'text-foreground hover:text-primary transition-colors' : 'text-muted-foreground/60'}`}>
                {contact.value}
              </span>
            </div>
          );

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              {contact.href ? (
                <a href={contact.href} target="_blank" rel="noopener noreferrer">
                  {CardContent}
                </a>
              ) : (
                CardContent
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Footer */}
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-24 text-sm text-muted-foreground"
      >
        © 2026 Atharv Kate. All rights reserved.
      </motion.p>
    </section>
  );
};

export default Contact;
