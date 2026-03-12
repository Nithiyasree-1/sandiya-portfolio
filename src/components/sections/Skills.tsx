'use client';

import { motion } from 'framer-motion';
import { Layout, Server, Palette, Terminal } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    color: 'text-primary',
  },
  {
    title: 'Backend Development',
    icon: Server,
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'GraphQL'],
    color: 'text-accent',
  },
  {
    title: 'UI/UX Design',
    icon: Palette,
    skills: ['Figma', 'Adobe XD', 'Responsive Design', 'Prototyping'],
    color: 'text-pink-500',
  },
  {
    title: 'Tools & Technologies',
    icon: Terminal,
    skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Jira'],
    color: 'text-emerald-500',
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">My <span className="text-primary">Skills</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive list of the technologies and tools I specialize in to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl group hover:border-primary/50 transition-colors"
            >
              <div className={`p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 w-fit mb-6 ${category.color}`}>
                <category.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">{category.title}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition-colors">
                    <div className={`w-1.5 h-1.5 rounded-full ${category.color.replace('text', 'bg')}`} />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
