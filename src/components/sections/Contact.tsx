'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3"
          >
            <h2 className="text-4xl font-bold mb-8">Get In <span className="text-primary">Touch</span></h2>
            <p className="text-muted-foreground mb-12 text-lg">
              Have a project in mind? Let's talk about how we can work together to build something amazing.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Email</h4>
                  <p className="text-lg">hello@sandiya.dev</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-2xl bg-accent/10 text-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Location</h4>
                  <p className="text-lg">San Francisco, CA</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-2xl bg-emerald-100 dark:bg-emerald-900/20 text-emerald-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Phone</h4>
                  <p className="text-lg">+1 (555) 000-0000</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3"
          >
            <form className="glass p-10 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-semibold px-2">Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary outline-none transition-shadow"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold px-2">Your Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary outline-none transition-shadow"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold px-2">Message</label>
                <textarea
                  rows={5}
                  placeholder="How can I help you?"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary outline-none transition-shadow resize-none"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full md:w-fit px-12 py-5 rounded-2xl bg-primary text-white font-bold flex items-center justify-center gap-3 hover:scale-105 transition-transform shadow-lg shadow-primary/25"
                >
                  Send Message <Send size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
