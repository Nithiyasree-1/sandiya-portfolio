'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const timelineData = [
  {
    type: 'experience',
    title: 'Senior Frontend Developer',
    subtitle: 'Tech Innovators Inc.',
    date: '2023 - Present',
    description: 'Leading the development of a highly responsive dashboard using Next.js and Tailwind CSS, improving performance by 40%.',
    icon: Briefcase,
  },
  {
    type: 'education',
    title: 'Master of Computer Science',
    subtitle: 'Stanford University',
    date: '2021 - 2023',
    description: 'Specialized in Human-Computer Interaction and Advanced Algorithms. Graduated with Honors.',
    icon: GraduationCap,
  },
  {
    type: 'experience',
    title: 'Full Stack Developer Intern',
    subtitle: 'Creative Web Studio',
    date: '2020 - 2021',
    description: 'Developed and maintained various client websites using React and Node.js. Optimized database queries for faster load times.',
    icon: Briefcase,
  },
  {
    type: 'achievement',
    title: 'AWS Certified Solutions Architect',
    subtitle: 'Amazon Web Services',
    date: '2022',
    description: 'Validated expertise in designing distributed systems on AWS.',
    icon: Award,
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">My <span className="text-primary">Journey</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A timeline of my professional experience, education, and key achievements.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {timelineData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                  <div className={`p-8 rounded-3xl glass w-full hover:border-primary/50 transition-colors ${
                    idx % 2 === 0 ? 'md:text-right md:items-end' : ''
                  }`}>
                    <span className="text-primary font-bold text-sm mb-2 block">{item.date}</span>
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    <h4 className="text-muted-foreground font-medium mb-4">{item.subtitle}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Icon */}
                <div className="absolute left-0 md:left-1/2 w-12 h-12 rounded-full glass border-2 border-primary flex items-center justify-center -translate-x-1/2 bg-background z-10 hidden md:flex">
                  <item.icon size={20} className="text-primary" />
                </div>

                <div className="w-full md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
