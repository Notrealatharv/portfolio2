import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["C", "C++", "Java", "Python", "R Programming", "HTML", "CSS", "JavaScript", "SQL"]
  },
  {
    title: "Frameworks & Libraries",
    skills: ["Flutter", "FastAPI", "Scikit-learn", "Pandas", "NumPy", "Streamlit", "Hugging Face Transformers"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["Google Cloud Platform (GCP)", "Amazon Web Services (AWS)", "Docker", "Docker Compose", "Firebase"]
  },
  {
    title: "Developer Tools",
    skills: ["Git", "GitHub", "Visual Studio Code", "Android Studio"]
  },
  {
    title: "Core Computer Science Concepts",
    skills: [
      "Data Structures & Algorithms", 
      "Object-Oriented Programming", 
      "Machine Learning", 
      "Generative AI", 
      "Explainable AI", 
      "REST APIs", 
      "Operating Systems", 
      "Computer Networks", 
      "Software Development Life Cycle"
    ]
  }
];

const Skills = () => {
  return (
    <section className="py-24 px-[10vw]">
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-foreground mb-12"
      >
        Technical Skills
      </motion.h2>

      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            className={`glass rounded-2xl p-6 md:p-8 hover:border-primary/30 hover:shadow-[0_0_30px_hsl(var(--primary)/0.05)] transition-all duration-300 ${
              category.title.includes("Core Computer Science") ? "md:col-span-2" : ""
            }`}
          >
            <h3 className="text-xl font-semibold text-foreground mb-4 border-b border-white/10 pb-2">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill, skillIndex) => (
                <span 
                  key={skillIndex}
                  className="px-3.5 py-1.5 text-sm rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
