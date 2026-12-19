import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { assetUrl } from "../utils/assetUrl";
const NAV_ITEMS = [
  { href: "#home", label: "Home", ids: ["home"] },
  { href: "#about", label: "About", ids: ["about"] },
  { href: "#projects", label: "Projects", ids: ["projects"] },
  { href: "#work", label: "Education & Experience", ids: ["work"] },
  { href: "#skills", label: "Skills", ids: ["skills"] },
  { href: "#achievements", label: "Achievements", ids: ["achievements"] },
  { href: "#certifications", label: "Certifications", ids: ["certifications"] },
  { href: "#contact", label: "Contact", ids: ["contact"] },
];

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const update = () => {
      const probe = window.innerHeight * 0.35;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.ids[0]);
        if (el && el.getBoundingClientRect().top <= probe) current = item.ids[0];
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

function Navigation({ active, onNavigate }) {
  return (
    <ul className="nav-ul">
      {NAV_ITEMS.map((item) => (
        <li className="nav-li" key={item.href}>
          <a
            className={`nav-link ${active === item.ids[0] ? "!text-white font-semibold" : ""}`}
            href={item.href}
            aria-current={active === item.ids[0] ? "true" : undefined}
            onClick={onNavigate}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection();
  return (
    <div className="fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
          <a
            href="#home"
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
          >
            Rohit K
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
          >
            <img
              src={isOpen ? assetUrl("assets/close.svg") : assetUrl("assets/menu.svg")}
              className="w-6 h-6"
              alt="toggle"
            />
          </button>
          <nav className="hidden sm:flex">
            <Navigation active={active} />
          </nav>
        </div>
      </div>
      {isOpen && (
        <motion.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 1 }}
        >
          <nav className="pb-5">
            <Navigation active={active} onNavigate={() => setIsOpen(false)} />
          </nav>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;
