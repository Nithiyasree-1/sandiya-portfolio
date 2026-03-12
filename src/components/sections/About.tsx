'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="py-24 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 relative"
          >
            <div className="aspect-square relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 z-10" />
              <Image
                src="/profile.png"
                alt="Sandiya"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent rounded-2xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-4xl font-bold mb-8">About <span className="text-primary">Me</span></h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Hello! I'm Sandiya, a passionate developer dedicated to creating intuitive and visually stunning digital solutions. With a background in both development and design, I bridge the gap between aesthetics and functionality.
              </p>
              <p>
                My journey in technology is driven by a relentless curiosity and a desire to solve complex problems through innovative code. I believe that every project is an opportunity to push the boundaries of what's possible on the web.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="glass p-4 rounded-xl">
                  <h3 className="font-bold text-primary mb-1 text-2xl">3+</h3>
                  <p className="text-sm">Years Experience</p>
                </div>
                <div className="glass p-4 rounded-xl">
                  <h3 className="font-bold text-accent mb-1 text-2xl">50+</h3>
                  <p className="text-sm">Projects Completed</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
