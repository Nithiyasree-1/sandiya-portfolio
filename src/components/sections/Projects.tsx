'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory management and secure payments.',
    tech: ['Next.js', 'PostgreSQL', 'Stripe', 'Tailwind'],
    github: '#',
    live: '#',
    image: '/project1.png',
  },
  {
    title: 'AI Image Generator',
    description: 'A web app that generates high-quality images from text descriptions using OpenAI API.',
    tech: ['React', 'Node.js', 'OpenAI', 'AWS'],
    github: '#',
    live: '#',
    image: '/project2.png',
  },
  {
    title: 'Portfolio Design System',
    description: 'A custom library of reusable UI components built for high-performance creative portfolios.',
    tech: ['TypeScript', 'Storybook', 'Framer Motion'],
    github: '#',
    live: '#',
    image: '/project3.png',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A small collection of projects I've built that demonstrate my technical skills and design sensibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-3xl overflow-hidden group border border-white/5"
            >
              <div className="aspect-video relative bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-end p-6">
                  <div className="flex gap-4">
                    <a href={project.github} className="p-3 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur text-white">
                      <Github size={20} />
                    </a>
                    <a href={project.live} className="p-3 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur text-white">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
