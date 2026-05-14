import { motion } from "framer-motion";
import { Clock, BookOpen, Code2, Users } from "lucide-react";

export function WorkshopTimeline() {
  const cards = [
    {
      time: "0–5 min",
      title: "Introduction + Industry Reality",
      subtitle: null,
      icon: <Users className="w-6 h-6 text-slate-400" />,
      highlight: false,
    },
    {
      time: "5–20 min",
      title: "Understanding the App Development World",
      subtitle: null,
      icon: <BookOpen className="w-6 h-6 text-slate-400" />,
      highlight: false,
    },
    {
      time: "20–45 min",
      title: "Live App Build Demo",
      subtitle: "Watch a real app built in front of you",
      icon: <Code2 className="w-6 h-6 text-white" />,
      highlight: true,
    },
    {
      time: "45–55 min",
      title: "Career Roadmap + Live Q&A",
      subtitle: null,
      icon: <Clock className="w-6 h-6 text-slate-400" />,
      highlight: false,
    },
  ];

  return (
    <section className="py-24 px-4 bg-slate-50/50 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold mb-4 border border-indigo-100 uppercase tracking-widest">
            WORKSHOP FLOW
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            What happens in the workshop
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl border flex flex-col relative overflow-hidden ${
                card.highlight
                  ? "bg-gradient-to-br from-indigo-600 to-purple-600 border-transparent shadow-xl text-white transform scale-105 z-10"
                  : "bg-white border-slate-200 shadow-sm text-slate-900"
              }`}
            >
              {card.highlight && (
                <div className="absolute top-0 right-0 bg-white/20 text-xs font-bold px-3 py-1 rounded-bl-lg backdrop-blur-sm">
                  CORE SESSION
                </div>
              )}
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                  card.highlight ? "bg-white/20" : "bg-slate-100"
                }`}
              >
                {card.icon}
              </div>
              <div
                className={`text-sm font-semibold mb-2 ${
                  card.highlight ? "text-indigo-100" : "text-indigo-600"
                }`}
              >
                {card.time}
              </div>
              <h3
                className={`text-lg font-bold ${
                  card.highlight ? "text-white" : "text-slate-900"
                }`}
              >
                {card.title}
              </h3>
              {card.subtitle && (
                <p
                  className={`mt-2 text-sm ${
                    card.highlight ? "text-indigo-100" : "text-slate-500"
                  }`}
                >
                  {card.subtitle}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
