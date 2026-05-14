import { motion } from "framer-motion";
import { Lightbulb, MonitorPlay, Map, MessageSquare, Zap } from "lucide-react";

export function WhatYouLearn() {
  const items = [
    { title: "Understand how modern apps are built", icon: <Lightbulb className="w-5 h-5" /> },
    { title: "Watch a live app built in just 20 minutes", icon: <MonitorPlay className="w-5 h-5" /> },
    { title: "Roadmap to projects, internships & tech careers", icon: <Map className="w-5 h-5" /> },
    { title: "Live Q&A with real industry guidance", icon: <MessageSquare className="w-5 h-5" /> },
    { title: "No coding experience required", icon: <Zap className="w-5 h-5" /> },
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What You'll Learn</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-4 ${
                index === 4 ? 'lg:col-span-2 lg:mx-auto lg:w-1/2' : ''
              } ${
                index === 3 && items.length === 5 ? 'lg:col-start-2 lg:col-span-2 lg:mx-auto lg:w-1/2 lg:transform lg:-translate-x-[55%]' : '' // layout adjustment for odd items
              }`}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                {item.icon}
              </div>
              <p className="font-medium text-slate-800 leading-snug pt-1">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
