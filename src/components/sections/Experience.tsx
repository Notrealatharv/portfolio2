import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Android Developer Virtual Internship",
    company: "AICTE | EduSkills | Google for Developers",
    period: "Virtual Internship",
    highlights: [
      "Successfully completed a virtual internship focused on Android application development.",
      "Learned Android development concepts, architecture, and application lifecycle.",
      "Worked with Google development tools, emulator environments, and mobile technologies.",
      "Strengthened understanding of modern mobile application development practices."
    ]
  }
];

const Experience = () => {
  return (
    <section className="py-24 px-[10vw]">
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-foreground mb-12"
      >
        Internship & Experience
      </motion.h2>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass rounded-2xl p-6 md:p-8 hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.05)] transition-all duration-300 relative overflow-hidden"
          >
            {/* Ambient background decoration */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground hover:text-primary transition-colors">
                  {exp.role}
                </h3>
                <p className="text-md text-primary font-medium mt-1">
                  {exp.company}
                </p>
              </div>
              <span className="px-3.5 py-1 text-sm rounded-full glass border-primary/20 text-primary w-fit">
                {exp.period}
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {exp.highlights.map((highlight, hIdx) => (
                <li key={hIdx} className="flex items-start gap-3 text-muted-foreground text-sm md:text-base leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
