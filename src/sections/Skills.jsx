import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/Section';
import { skills } from '../data/mockData';
import { Brain, Users, Sparkles, Database, BarChart3, Code2 } from 'lucide-react';

const techIcons = {
  'C++': 'https://cdn.simpleicons.org/cplusplus',
  'C': 'https://cdn.simpleicons.org/c',
  'JavaScript': 'https://cdn.simpleicons.org/javascript',
  'Node.js': 'https://cdn.simpleicons.org/nodedotjs',
  'React.js': 'https://cdn.simpleicons.org/react',
  'Express.js': 'https://cdn.simpleicons.org/express',
  'MongoDB': 'https://cdn.simpleicons.org/mongodb',
  'Jupyter Notebook': 'https://cdn.simpleicons.org/jupyter',
  'Git/GitHub': 'https://cdn.simpleicons.org/github',
  'Postman': 'https://cdn.simpleicons.org/postman',
};

const lucideSkillIcons = {
  'SQL': <Database size={14} strokeWidth={1.5} />,
  'Power BI': <BarChart3 size={14} strokeWidth={1.5} />,
  'VS Code': <Code2 size={14} strokeWidth={1.5} />,
  'Problem-Solving': <Brain size={14} strokeWidth={1.5} />,
  'Team Collaboration': <Users size={14} strokeWidth={1.5} />,
  'Adaptability': <Sparkles size={14} strokeWidth={1.5} />,
};

function SkillIcon({ name }) {
  if (lucideSkillIcons[name]) {
    return (
      <span className="opacity-65 flex items-center">
        {lucideSkillIcons[name]}
      </span>
    );
  }
  if (techIcons[name]) {
    return (
      <img
        src={techIcons[name]}
        alt={name}
        width={14}
        height={14}
        className="opacity-70 object-contain flex-shrink-0"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }
  return null;
}

export function Skills() {
  return (
    <Section id="skills" className="border-t border-text/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <h2 className="font-serif text-4xl md:text-5xl">Capabilities.</h2>
          <p className="mt-6 text-text/60 font-light leading-relaxed">
            Core languages, MERN stack frameworks, databases, and analytics tools for building full-stack and data-driven products.
          </p>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-12 md:pl-12">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col gap-6"
            >
              <h3 className="uppercase tracking-widest text-xs font-semibold text-text/50">
                {category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 border border-text/20 px-4 py-2 rounded-full text-sm hover:border-text hover:bg-text hover:text-background transition-all duration-300 font-light cursor-default"
                  >
                    <span className="flex items-center flex-shrink-0">
                      <SkillIcon name={item} />
                    </span>
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
