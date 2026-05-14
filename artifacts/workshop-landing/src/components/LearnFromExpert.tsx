import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function LearnFromExpert() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[3/4] max-w-md mx-auto shadow-2xl bg-indigo-50 border border-indigo-100">
              <img 
                src="/mentor.png" 
                alt="Mentor" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-2xl font-bold">Alex Rivera</h3>
                  <p className="text-indigo-200">Senior App Developer</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold mb-6">
              Meet Your Instructor
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Learn from a Real Industry Expert
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Stop learning from outdated courses. Learn the exact modern stack and workflows used at top product startups. Alex has built apps used by millions and knows exactly what hiring managers are looking for.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                5+ Years Experience
              </div>
              <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                50+ Real Projects
              </div>
              <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                Worked at Product Startups
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
               <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100">
                  <div className="text-2xl font-bold text-indigo-700 mb-1">10k+</div>
                  <div className="text-sm text-slate-600 font-medium">Students Mentored</div>
               </div>
               <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100">
                  <div className="text-2xl font-bold text-indigo-700 mb-1">100%</div>
                  <div className="text-sm text-slate-600 font-medium">Practical Focus</div>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200">
                Register Free Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-xl border-2 hover:bg-slate-50">
                Join WhatsApp Group
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
