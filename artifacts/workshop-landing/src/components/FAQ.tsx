import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Is this beginner friendly?",
    answer:
      "Absolutely. This workshop is designed specifically for students who are just starting out. No prior experience is needed — we start from the basics and build up from there.",
  },
  {
    question: "Is coding experience required?",
    answer:
      "No coding experience is required. We focus on helping you understand how modern apps are built at a conceptual and practical level, so anyone can follow along.",
  },
  {
    question: "Is it free?",
    answer:
      "Yes, the workshop is completely free to attend. Just register your seat and show up live.",
  },
  {
    question: "Will there be live Q&A?",
    answer:
      "Yes! The last segment of the workshop (45–55 min) is dedicated to a live Q&A session where you can ask anything about careers, projects, internships, or app development.",
  },
  {
    question: "Will recording be available?",
    answer:
      "Registered attendees may receive access to the recording. Make sure you register to stay updated.",
  },
];

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="border border-slate-200 rounded-2xl bg-white overflow-hidden"
    >
      <button
        data-testid={`faq-toggle-${index}`}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="font-semibold text-slate-900 text-base md:text-lg">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-indigo-500 flex-shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 text-slate-600 leading-relaxed">{answer}</p>
      </motion.div>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section className="py-24 px-4 bg-slate-50/60">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-bold mb-4 border border-amber-100 uppercase tracking-widest">
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Questions, answered.
          </h2>
        </motion.div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <FAQItem key={i} index={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
