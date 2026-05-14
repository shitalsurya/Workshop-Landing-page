import { motion } from "framer-motion";
import { GraduationCap, Sparkles, Laptop, Briefcase, SearchX } from "lucide-react";

export function WhoShouldAttend() {
  const audiences = [
    { title: "Engineering Students", icon: <GraduationCap className="w-8 h-8" /> },
    { title: "Freshers", icon: <Sparkles className="w-8 h-8" /> },
    { title: "CS / IT Students", icon: <Laptop className="w-8 h-8" /> },
    { title: "Internship Seekers", icon: <Briefcase className="w-8 h-8" /> },
    { title: "Students With No Projects", icon: <SearchX className="w-8 h-8" /> },
  ];

  return (
    <section className="py-24 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold mb-4 border border-emerald-100 uppercase tracking-widest">
            AUDIENCE
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Who should attend
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {audiences.map((audience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, borderColor: "#818cf8" }}
              className="w-[160px] h-[160px] md:w-[180px] md:h-[180px] p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center transition-colors"
            >
              <div className="text-indigo-500 mb-4">{audience.icon}</div>
              <h3 className="font-semibold text-slate-800 text-sm md:text-base leading-tight">
                {audience.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
