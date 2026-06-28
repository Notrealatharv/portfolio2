import { motion } from 'framer-motion';
import { Trophy, Award, Terminal, Users, HeartHandshake } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    category: "Hackathon Finalist",
    title: "GDG Dimension X National Level Hackathon",
    description: "Developed FraudGuard AI using AI, Machine Learning, Flutter, FastAPI, and Google Cloud to solve real-world financial transaction fraud.",
    tag: "National Finalist"
  },
  {
    icon: Award,
    category: "Academic Recognition",
    title: "First Year Capstone Project",
    description: "Secured 1st Rank for the Best Capstone Project during the first year of B.Tech.",
    tag: "1st Rank"
  },
  {
    icon: Terminal,
    category: "Competitive Programming",
    title: "LeetCode 100 Days of Code",
    description: "Active problem solver focusing on Data Structures & Algorithms, successfully completing the 100 Days of Code challenge.",
    tag: "100+ Days"
  }
];

const leadership = [
  {
    role: "Technical Lead",
    organization: "HackerRank Club",
    highlights: [
      "Led technical activities and competitive coding sessions.",
      "Assisted students with programming logic and problem-solving.",
      "Encouraged club participation in national/global challenges."
    ]
  },
  {
    role: "Technical Lead",
    organization: "Silicon Student Society",
    highlights: [
      "Coordinated technical events and workshops.",
      "Mentored peers during hands-on technical activities.",
      "Supported planning and smooth execution of campus events."
    ]
  }
];

const Achievements = () => {
  return (
    <section className="py-24 px-[10vw]">
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left column: Achievements */}
        <div className="lg:col-span-7">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3"
          >
            <Trophy className="text-primary w-8 h-8" /> Achievements & Honors
          </motion.h2>

          <div className="space-y-6">
            {achievements.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass rounded-xl p-5 md:p-6 hover:border-primary/30 transition-all duration-300 flex gap-4 items-start"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary border border-primary/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {item.category}
                      </span>
                      <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-muted-foreground whitespace-nowrap">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-foreground mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right column: Leadership & Volunteering */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3"
            >
              <Users className="text-accent w-8 h-8" /> Leadership & Memberships
            </motion.h2>

            <div className="space-y-6">
              {leadership.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass rounded-xl p-5 border-l-4 border-l-accent hover:border-r-accent/20 transition-all"
                >
                  <span className="text-xs font-semibold text-accent">{item.role}</span>
                  <h3 className="text-lg font-bold text-foreground">{item.organization}</h3>
                  <ul className="mt-2 space-y-1">
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="text-xs text-muted-foreground list-disc list-inside">
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <h4 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-primary" /> Additional Involvements
            </h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 text-xs rounded bg-white/5 border border-white/10 text-muted-foreground">National Service Scheme (NSS)</span>
              <span className="px-2.5 py-1 text-xs rounded bg-white/5 border border-white/10 text-muted-foreground">SPACE Club Member</span>
              <span className="px-2.5 py-1 text-xs rounded bg-white/5 border border-white/10 text-muted-foreground">Professional Communication Club</span>
              <span className="px-2.5 py-1 text-xs rounded bg-white/5 border border-white/10 text-primary">Volunteer – TechNoutsav National Event</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
