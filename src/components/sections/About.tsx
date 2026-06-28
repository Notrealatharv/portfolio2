import { useRef } from 'react';
import { motion } from 'framer-motion';

const AnimatedShape = ({ delay, size, x, y }: { delay: number; size: number; x: string; y: string }) => (
  <motion.div
    className="absolute rounded-full border border-primary/30"
    style={{ width: size, height: size, left: x, top: y }}
    initial={{ scale: 0, opacity: 0 }}
    animate={{
      scale: [0, 1, 1.1, 1],
      opacity: [0, 0.6, 0.4, 0.6],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration: 8,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const PulsingRing = ({ delay, size }: { delay: number; size: number }) => (
  <motion.div
    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary/20"
    style={{ width: size, height: size }}
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{
      scale: [0.8, 1.2, 0.8],
      opacity: [0.1, 0.4, 0.1],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const FloatingDot = ({ delay, x, y }: { delay: number; x: string; y: string }) => (
  <motion.div
    className="absolute w-2 h-2 rounded-full bg-primary"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, y: 0 }}
    animate={{
      opacity: [0, 1, 1, 0],
      y: [-20, 0, -10, -30],
      x: [0, 10, -5, 0],
    }}
    transition={{
      duration: 6,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const interests = [
    "Artificial Intelligence", "Machine Learning", "Deep Learning", 
    "Generative AI", "Cloud Computing", "Software Development", 
    "Full Stack Development", "Mobile App Development", "Data Science"
  ];

  const strengths = [
    "Problem Solving", "Leadership", "Team Collaboration", 
    "Critical Thinking", "Communication", "Adaptability", 
    "Project Management", "Continuous Learning"
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-24 px-[10vw] relative min-h-[80vh] flex items-center overflow-hidden"
    >
      {/* Animated Geometric Pattern */}
      <div className="absolute right-[5vw] top-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[450px] md:h-[450px] pointer-events-none hidden lg:block opacity-70">
        {/* Central glowing orb */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/50"
          animate={{
            scale: [1, 1.2, 1],
            boxShadow: [
              "0 0 30px hsl(var(--primary) / 0.3)",
              "0 0 60px hsl(var(--primary) / 0.5)",
              "0 0 30px hsl(var(--primary) / 0.3)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Pulsing rings */}
        <PulsingRing delay={0} size={120} />
        <PulsingRing delay={0.5} size={180} />
        <PulsingRing delay={1} size={240} />
        <PulsingRing delay={1.5} size={300} />

        {/* Orbiting shapes */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary/60" />
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary/40" />
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px]"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary/50" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-primary/30" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary/40" />
        </motion.div>

        {/* Floating shapes */}
        <AnimatedShape delay={0} size={60} x="10%" y="20%" />
        <AnimatedShape delay={1} size={40} x="80%" y="30%" />
        <AnimatedShape delay={2} size={50} x="70%" y="70%" />
        <AnimatedShape delay={3} size={35} x="20%" y="75%" />

        {/* Floating dots */}
        <FloatingDot delay={0} x="30%" y="40%" />
        <FloatingDot delay={1.5} x="60%" y="50%" />
        <FloatingDot delay={3} x="45%" y="65%" />
        <FloatingDot delay={4.5} x="55%" y="35%" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl relative z-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          About Me
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
          A passionate Computer Science undergraduate with a strong interest in Artificial Intelligence, Machine Learning, Full-Stack Development, Cloud Computing, and Software Engineering. Experienced in developing AI-powered applications using modern technologies such as Flutter, FastAPI, Python, Docker, and Google Cloud. Recognized for innovation through national-level hackathons, academic achievements, and leadership roles in technical clubs. Actively engaged in competitive programming and continuously expanding expertise through industry-recognized Google Cloud and AWS certifications.
        </p>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Areas of Interest</h3>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-1 text-xs md:text-sm rounded-full glass border-primary/20 hover:border-primary/50 text-muted-foreground hover:text-foreground transition-all duration-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Key Strengths</h3>
            <div className="flex flex-wrap gap-2">
              {strengths.map((strength, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-1 text-xs md:text-sm rounded-full glass border-accent/20 hover:border-accent/50 text-muted-foreground hover:text-accent transition-all duration-300"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
