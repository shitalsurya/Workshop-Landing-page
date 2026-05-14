import { motion } from "framer-motion";
import { AestheTechLogo } from "./AestheTechLogo";

const REGISTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdEzq_AcVMlEHh2OjnMIsNHSLNsJFy52AU7CfH1yNsLQx1RWQ/viewform?usp=sharing&ouid=111217648112192101164";
const WHATSAPP_URL = "https://chat.whatsapp.com/LOThEmmbfH49ZCVB2wEeAF";

export function Footer() {
  const links = [
    { label: "Workshop", href: REGISTER_URL },
    { label: "WhatsApp Community", href: WHATSAPP_URL },
    { label: "Contact", href: "#" },
  ];

  return (
    <footer className="border-t border-slate-100 bg-gradient-to-b from-white to-slate-50/80 py-12 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <AestheTechLogo size="md" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 text-sm max-w-sm"
        >
          Helping students build real-world tech skills through practical learning.
        </motion.p>

        <motion.nav
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-6"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-slate-500 hover:text-indigo-600 transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </motion.nav>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-xs text-slate-400"
        >
          © 2026 AestheTech Solutions. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
}
