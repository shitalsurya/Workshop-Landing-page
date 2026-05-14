import { motion } from "framer-motion";
import { FileText, FileBadge, Linkedin, Navigation } from "lucide-react";

export function FreeResources() {
  const resources = [
    { title: "Project Ideas PDF", icon: <FileText className="w-6 h-6" /> },
    { title: "Resume Tips", icon: <FileBadge className="w-6 h-6" /> },
    { title: "LinkedIn Strategy", icon: <Linkedin className="w-6 h-6" /> },
    { title: "Internship Roadmap", icon: <Navigation className="w-6 h-6" /> },
  ];

  return (
    <section className="py-24 px-4 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm font-semibold mb-4 border border-green-100">
            Exclusive Bonuses
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Free Resources Included</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Attend the full workshop to unlock these premium guides.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-indigo-500 mb-4 shadow-sm border border-slate-100">
                {resource.icon}
              </div>
              <h3 className="font-semibold text-slate-800 text-sm md:text-base">
                {resource.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
