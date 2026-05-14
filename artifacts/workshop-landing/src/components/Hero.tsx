import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { ArrowRight, Clock, Users, Lightbulb, MonitorPlay, Map, MessageSquare, Zap } from "lucide-react";
import { AestheTechLogo } from "./AestheTechLogo";

const REGISTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdEzq_AcVMlEHh2OjnMIsNHSLNsJFy52AU7CfH1yNsLQx1RWQ/viewform?usp=sharing&ouid=111217648112192101164";
const WHATSAPP_URL = "https://chat.whatsapp.com/LOThEmmbfH49ZCVB2wEeAF";

export function Hero() {
  const featurePills = [
    { text: "Understand how modern apps are built", icon: <Lightbulb className="w-4 h-4 text-indigo-500" /> },
    { text: "Watch a live app built in just 20 minutes", icon: <MonitorPlay className="w-4 h-4 text-purple-500" /> },
    { text: "Roadmap to projects, internships & tech careers", icon: <Map className="w-4 h-4 text-indigo-500" /> },
    { text: "Live Q&A with real industry guidance", icon: <MessageSquare className="w-4 h-4 text-purple-500" /> },
    { text: "No coding experience required", icon: <Zap className="w-4 h-4 text-indigo-500" /> },
  ];

  return (
    <section className="relative pt-28 pb-20 md:pt-40 md:pb-32 overflow-hidden flex flex-col items-center justify-center text-center px-4">
      {/* Background blurs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-200/50 rounded-full blur-3xl -z-10 mix-blend-multiply opacity-70 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-200/50 rounded-full blur-3xl -z-10 mix-blend-multiply opacity-70 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        {/* Brand logo + presenter line */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col items-center gap-2 mb-10"
        >
          <AestheTechLogo size="lg" />
          <span className="text-[11px] uppercase tracking-[0.22em] text-slate-400 font-semibold mt-1">
            AestheTech Solutions Presents
          </span>
        </motion.div>

        {/* Top badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 uppercase tracking-wide">
            FREE LIVE WORKSHOP
          </div>
          <div className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 uppercase tracking-wide">
            BEGINNER FRIENDLY
          </div>
          <div className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold border border-purple-200 uppercase tracking-wide flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            LIVE ONLINE
          </div>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
          Get Hired{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            Faster
          </span>
          <br />
          <span className="text-slate-400 font-light text-3xl md:text-4xl lg:text-5xl">— with Real Projects,</span>
          <br />
          Not Just{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
            Resumes
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
          Discover how modern apps are built, what skills actually matter in 2026, and how students can turn projects into internships and opportunities.
        </p>

        {/* Info pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <div className="flex items-center gap-2 text-sm text-slate-600 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
            Coming Soon
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm font-medium">
            <Clock className="w-4 h-4 text-indigo-500" />
            7:00 PM IST
          </div>
          <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-4 py-2 rounded-full border border-red-100 shadow-sm font-medium">
            <Users className="w-4 h-4 text-red-500" />
            Seats Filling Fast
          </div>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12 max-w-2xl">
          {featurePills.map((pill, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm text-slate-700 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm"
            >
              {pill.icon}
              {pill.text}
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button
              size="lg"
              data-testid="button-register-hero"
              className="w-full sm:w-auto text-lg h-14 px-8 rounded-full bg-indigo-600 hover:bg-indigo-700 hover:scale-[1.03] active:scale-100 shadow-[0_0_30px_-5px_rgba(79,70,229,0.5)] hover:shadow-[0_0_40px_-5px_rgba(79,70,229,0.7)] transition-all"
            >
              Register Free Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button
              size="lg"
              variant="outline"
              data-testid="button-whatsapp-hero"
              className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-2 hover:bg-slate-50 hover:scale-[1.03] active:scale-100 transition-all"
            >
              Join WhatsApp Group
            </Button>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
