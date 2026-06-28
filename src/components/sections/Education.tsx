import { motion } from 'framer-motion';

const educationData = [
  {
    period: '2024 – 2028 (Expected)',
    title: 'B.Tech — Computer Science & Engineering (Second Year)',
    institution: 'Dr. D. Y. Patil College of Engineering & Technology, Kolhapur',
  },
  {
    period: '2022 – 2024',
    title: 'HSC',
    institution: 'Maharashtra State Board',
  },
];

const Education = () => {
  return (
    <section className="py-24 px-[10vw]">
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-foreground mb-8"
      >
        Education
      </motion.h2>

      <div className="space-y-6">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass rounded-2xl p-6 md:p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.1)]"
          >
            <span className="text-sm text-muted-foreground">{edu.period}</span>
            <h3 className="text-xl md:text-2xl font-semibold text-foreground mt-2">{edu.title}</h3>
            <p className="text-muted-foreground mt-1">{edu.institution}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
