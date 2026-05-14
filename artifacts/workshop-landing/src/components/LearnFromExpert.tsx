import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, Award } from "lucide-react";

const REGISTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdEzq_AcVMlEHh2OjnMIsNHSLNsJFy52AU7CfH1yNsLQx1RWQ/viewform?usp=sharing&ouid=111217648112192101164";

export function LearnFromExpert() {
  const stats = [
    { value: "11+ Years", label: "of IT Industry Experience" },
    { value: "40+", label: "MNC Interviews Conducted" },
    { value: "2 Apps", label: "Published on Play Store" },
    { value: "MindMap", label: "Career Compass Platform Built & Launched" },
  ];

  const tags = ["MNC Industry Guidance", "Hands-on Learning", "Internship Prep"];

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold mb-4 border border-indigo-100 uppercase tracking-widest">
            MEET YOUR MENTOR
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Learn from a real industry expert
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/5 flex-shrink-0"
          >
            <div className="relative rounded-3xl overflow-hidden max-w-sm mx-auto shadow-2xl border border-indigo-100">
              <img
                src="/mentor-shital.jpg"
                alt="Shital Suryavanshi — Founder of AestheTech Solutions"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-2xl font-bold">Shital Suryavanshi</h3>
                  <p className="text-indigo-200 text-sm mt-1">
                    Founder @ AestheTech Solutions
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-3/5"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-1">
              Shital Suryavanshi
            </h3>
            <p className="text-indigo-600 font-medium mb-6">
              Founder @ AestheTech Solutions · Software Developer & Mentor
            </p>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              11+ years of real MNC-level IT industry experience across web apps, mobile apps, UI/UX, and product development — helping students build projects that actually get them hired.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-full text-sm font-medium flex items-center gap-1.5"
                >
                  <Award className="w-3.5 h-3.5" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100"
                >
                  <div className="text-xl font-bold text-indigo-700 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600 font-medium leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                data-testid="button-register-mentor"
                className="h-14 px-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 hover:scale-[1.03] active:scale-100 transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300"
              >
                Register Free Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
