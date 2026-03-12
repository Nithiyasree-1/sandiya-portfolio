'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "Sandiya's ability to translate complex requirements into elegant, high-performance code is truly impressive. A pleasure to work with.",
    author: "Elena Rossi",
    role: "Product Manager at TechFlow",
  },
  {
    quote: "Exceptional design sense combined with deep technical knowledge. The portfolio she built for our team exceeded all expectations.",
    author: "Marcus Chen",
    role: "Lead Engineer at StudioX",
  },
  {
    quote: "A dedicated problem solver who isn't afraid to dive deep into new technologies to find the best solutions for her clients.",
    author: "Sarah Jenkins",
    role: "Founder of InnovateInc",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Others <span className="text-primary">Say</span></h2>
        </div>

        <div className="max-w-4xl mx-auto relative px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass p-12 rounded-3xl text-center"
            >
              <Quote size={48} className="text-primary/20 absolute top-8 left-8" />
              <p className="text-2xl italic mb-8 leading-relaxed">
                "{testimonials[current].quote}"
              </p>
              <h4 className="text-xl font-bold">{testimonials[current].author}</h4>
              <p className="text-muted-foreground">{testimonials[current].role}</p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-full glass hover:bg-primary/20 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-full glass hover:bg-primary/20 transition-colors"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  current === i ? 'bg-primary w-8' : 'bg-primary/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
