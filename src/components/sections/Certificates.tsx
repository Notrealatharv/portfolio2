import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const awsBadges = [
  'b36b4fe9-e0f7-4356-9463-6b412c927001',
  'a7cbdd2e-46d6-42a9-abdc-0c0546d4302e',
  'b8cacc6a-8760-4c7e-916e-b2d31fce808d',
];

const googleBadges = [
  'e21b8fbb-3501-45a2-aeb0-4f932f304f36',
  '04e20374-7d8f-4d3d-9783-b9c14d858466',
  'ddf6df91-1501-45b8-851f-5744126448c0',
  'bcad5c8e-663c-4449-826a-6fefe3bbf628',
  'ea32bc93-5e62-4c26-8f38-725f0733ce29',
  'a47f6308-854c-43fe-bf38-f9aab4e42f64',
  '7d587010-716b-4202-b70b-e4fd0dea3317',
  '58c643fc-37f1-4ccb-84a7-b5481d0c95c1',
  '5ad4e4ad-5055-4a59-8587-c4782a0e8b45',
  '14ab4546-12f8-407f-989f-714e5ce95ea7',
  '2cf1d9c1-2104-4cc5-9029-694d464ad9e2',
  '2487ee7a-672b-44c9-968b-51d98f59e2bd',
  'f2c643f1-9dfc-422a-9621-f1425ed75333',
  'f4fbf5fd-bcb6-445b-b64a-44b6cefba9ce',
  'ff4434a6-4609-40bb-b6e0-0438c56a462f',
  'f3c2f6b3-35f4-430c-98ed-c91f2f653dc1',
  'd1ce7e84-adb5-4a7c-b13a-4e9b9348c297',
  '3a4708c7-de11-4c9c-b9cd-e7f90c8edbe2',
  'd82382f2-df20-4c80-9b29-929019da8aad',
];

const CredlyBadge = ({ badgeId }: { badgeId: string }) => (
  <div
    data-iframe-width="150"
    data-iframe-height="270"
    data-share-badge-id={badgeId}
    data-share-badge-host="https://www.credly.com"
  />
);

interface InfiniteCarouselProps {
  badges: string[];
  title: string;
  highlightText: string;
  direction?: 'left' | 'right';
}

const InfiniteCarousel = ({ badges, title, highlightText, direction = 'left' }: InfiniteCarouselProps) => {
  const animationDuration = Math.max(24, badges.length * 3); // seconds

  const Track = ({ className }: { className: string }) => (
    <div className={className}>
      {badges.map((badgeId) => (
        <div
          key={badgeId}
          className="glass rounded-xl p-4 hover:border-primary/30 hover:shadow-[0_0_40px_hsl(var(--primary)/0.3)] transition-all duration-300 flex-shrink-0"
        >
          <CredlyBadge badgeId={badgeId} />
        </div>
      ))}
    </div>
  );

  const isLeft = direction === 'left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="mb-16"
    >
      <motion.h3
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-xl md:text-2xl font-semibold text-foreground mb-8 flex items-center gap-3"
      >
        <span className="text-primary">{highlightText}</span> {title}
      </motion.h3>

      <div
        className="relative overflow-hidden group"
        style={{ ['--marquee-dur' as any]: `${animationDuration}s` }}
      >
        {/* Gradient overlays for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Fixed height so embedded badges are never vertically clipped */}
        <div className="relative h-[320px]">
          <Track
            className={`absolute left-0 top-0 flex gap-6 w-max group-hover:[animation-play-state:paused] ${
              isLeft
                ? 'animate-[marquee-left_var(--marquee-dur)_linear_infinite]'
                : 'animate-[marquee-right_var(--marquee-dur)_linear_infinite]'
            }`}
          />
          <Track
            className={`absolute left-0 top-0 flex gap-6 w-max group-hover:[animation-play-state:paused] ${
              isLeft
                ? 'animate-[marquee-left-2_var(--marquee-dur)_linear_infinite]'
                : 'animate-[marquee-right-2_var(--marquee-dur)_linear_infinite]'
            }`}
          />
        </div>
      </div>
    </motion.div>
  );
};

const Certificates = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const titleY = useTransform(scrollYProgress, [0, 0.3], [100, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const titleRotateX = useTransform(scrollYProgress, [0, 0.3], [30, 0]);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = '//cdn.credly.com/assets/utilities/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-[10vw] overflow-hidden">
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee-left-2 {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }
        @keyframes marquee-right-2 {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0); }
        }
      `}</style>
      
      <motion.h2
        style={{ 
          y: titleY, 
          opacity: titleOpacity,
          rotateX: titleRotateX,
          transformStyle: "preserve-3d"
        }}
        className="text-3xl md:text-4xl font-bold text-foreground mb-12"
      >
        Certificates & Badges
      </motion.h2>

      <InfiniteCarousel 
        badges={awsBadges} 
        title="Certifications" 
        highlightText="AWS"
        direction="left"
      />

      <InfiniteCarousel 
        badges={googleBadges} 
        title="Certifications" 
        highlightText="Google"
        direction="right"
      />
    </section>
  );
};

export default Certificates;
