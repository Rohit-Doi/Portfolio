import { motion } from "motion/react";
import { myProjects } from "../constants";

const stats = [
  { value: "9.34", label: "B.Tech CGPA" },
  { value: String(myProjects.length), label: "Projects built" },
  { value: "4", label: "Hackathons" },
  { value: "1", label: "AI/ML internship" },
  { value: "5", label: "Certifications" },
];

const Stats = () => (
  <section aria-label="Highlights" className="relative z-10 c-space mt-12 md:mt-16">
    <motion.ul
      className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-midnight to-navy/80 p-4 shadow-xl sm:grid-cols-3 md:grid-cols-5 md:p-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {stats.map((s) => (
        <li key={s.label} className="text-center">
          <p className="bg-gradient-to-r from-lavender to-fuchsia bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
            {s.value}
          </p>
          <p className="mt-1 text-xs text-neutral-400 md:text-sm">{s.label}</p>
        </li>
      ))}
    </motion.ul>
  </section>
);

export default Stats;
