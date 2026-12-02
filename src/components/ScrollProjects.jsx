import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { projects } from '../data/mockData';
import { ProjectActions } from './ProjectActions';

const layoutConfig = [
  { left: '10%', top: '16%', rotate: -5, appear: 0.05, disappear: 0.55 },
  { left: '52%', top: '24%', rotate: 4, appear: 0.35, disappear: 0.92 },
  { left: '14%', top: '42%', rotate: -3, appear: 0.5, disappear: 0.98 },
];

function ScrollProjectCard({ project, config, scrollYProgress }) {
  const [isHovered, setIsHovered] = React.useState(false);

  const opacity = useTransform(
    scrollYProgress,
    [
      Math.max(0, config.appear - 0.05),
      config.appear + 0.05,
      config.disappear - 0.05,
      Math.min(1, config.disappear + 0.05),
    ],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [
      Math.max(0, config.appear - 0.05),
      config.appear + 0.05,
      config.disappear - 0.05,
      Math.min(1, config.disappear + 0.05),
    ],
    [90, 0, 0, -90]
  );

  const scale = useTransform(
    scrollYProgress,
    [
      Math.max(0, config.appear - 0.05),
      config.appear + 0.05,
      config.disappear - 0.05,
      Math.min(1, config.disappear + 0.05),
    ],
    [0.92, 1, 1, 0.92]
  );

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: config.left,
        top: config.top,
        opacity,
        y,
        scale,
        rotate: config.rotate,
        zIndex: Math.floor(config.appear * 100) + 10,
      }}
      className="w-[82vw] max-w-[290px] md:max-w-[400px] lg:max-w-[440px] aspect-[4/5] rounded-2xl shadow-2xl overflow-hidden cursor-crosshair will-change-[transform,opacity]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative w-full h-full group"
      >
        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/45 transition-colors duration-500 z-10" />

        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />

        <ProjectActions project={project} isHovered={isHovered} />

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-10 flex flex-col pointer-events-none">
          {project.period && (
            <span className="text-[10px] uppercase tracking-widest text-white/70 mb-1">
              {project.period}
            </span>
          )}
          <h3 className="font-serif text-lg md:text-2xl lg:text-3xl text-white drop-shadow-md leading-tight mb-2 line-clamp-2">
            {project.title.split(' \u2013 ')[0]}
          </h3>
          <div className="flex flex-wrap gap-2 text-[10px] md:text-xs uppercase tracking-widest text-white/80 font-medium">
            {project.techStack.slice(0, 3).join(' \u2022 ')}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ScrollProjects() {
  const containerRef = useRef(null);
  const featuredProjects = projects.slice(0, 3);
  const scrollHeight = featuredProjects.length <= 2 ? '220vh' : '300vh';

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="projects-scroll"
      ref={containerRef}
      className="relative w-full bg-[#f4f4f4] text-black"
      style={{ height: scrollHeight }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0 px-4">
          <h2 className="font-serif text-6xl md:text-8xl lg:text-[10rem] opacity-5 tracking-tighter text-center leading-none">
            Featured Projects
          </h2>
        </div>

        {featuredProjects.map((project, index) => {
          const config = layoutConfig[index % layoutConfig.length];
          return (
            <ScrollProjectCard
              key={project.id}
              project={project}
              config={config}
              scrollYProgress={smoothProgress}
            />
          );
        })}
      </div>
    </section>
  );
}
