import { motion } from 'framer-motion';

const projectsData = [
  {
    title: 'FraudGuard AI',
    subtitle: 'AI-Powered Fraud Detection System',
    description: 'An intelligent fraud detection platform designed to identify fraudulent digital payment transactions using Machine Learning while generating human-readable explanations through Generative AI.',
    isFeatured: true,
    tags: ['Flutter', 'FastAPI', 'Python', 'Random Forest', 'Scikit-learn', 'Hugging Face', 'Docker', 'Firebase', 'Google Cloud'],
    features: [
      'AI-powered fraud detection & Real-time risk scoring',
      'Explainable AI-generated transaction explanations',
      'Dockerized microservices architecture',
      'Flutter frontend & FastAPI backend services',
      'Google Cloud integration with modular scaling'
    ],
    responsibilities: [
      'Designed and developed the Flutter frontend.',
      'Built REST APIs using FastAPI backend services.',
      'Trained, deployed Random Forest ML models, and integrated Explainable AI.',
      'Managed Docker containers and service orchestration.'
    ]
  },
  {
    title: 'Smart Water Level System',
    description: 'IoT-based system with app-controlled motor automation',
    tags: ['IoT', 'Embedded C', 'Mobile App', 'Automation']
  },
  {
    title: 'Markdown Note App',
    description: 'Collaborative, version-controlled notes using Firebase',
    tags: ['React', 'Firebase', 'Markdown', 'Realtime Sync']
  },
];

const Projects = () => {
  return (
    <section className="py-24 px-[10vw]">
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-foreground mb-12"
      >
        Projects
      </motion.h2>

      <div className="grid gap-8">
        {projectsData.map((project, index) => {
          if (project.isFeatured) {
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-6 md:p-10 border-primary/30 hover:shadow-[0_0_40px_hsl(var(--primary)/0.1)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-primary/20 text-primary text-xs font-semibold rounded-bl-xl border-l border-b border-primary/30">
                  Featured Major Project
                </div>
                
                <h3 className="text-2xl md:text-3xl font-extrabold text-foreground hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-primary font-medium text-sm md:text-base mt-1">{project.subtitle}</p>
                <p className="text-muted-foreground mt-4 text-sm md:text-base leading-relaxed max-w-3xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags?.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2.5 py-0.5 text-xs rounded-md bg-white/5 border border-white/10 text-muted-foreground hover:border-primary/45 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-8 pt-6 border-t border-white/10">
                  <div>
                    <h4 className="text-sm font-bold tracking-wider text-foreground/80 uppercase mb-3">Key Features</h4>
                    <ul className="space-y-2">
                      {project.features?.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold tracking-wider text-foreground/80 uppercase mb-3">My Responsibilities</h4>
                    <ul className="space-y-2">
                      {project.responsibilities?.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className="glass rounded-2xl p-6 md:p-8 cursor-pointer transition-all duration-300 hover:border-primary/20 hover:shadow-[0_0_30px_hsl(var(--primary)/0.05)] group"
            >
              <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm md:text-base leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags?.map((tag, tIdx) => (
                  <span key={tIdx} className="px-2 py-0.5 text-xs rounded bg-white/5 border border-white/10 text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
