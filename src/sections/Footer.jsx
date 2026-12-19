import { mySocials } from "../constants";
const Footer = () => {
  return (
    <section className="flex flex-wrap items-center justify-between gap-5 pb-3 text-sm text-neutral-400 c-space">
      <div className="mb-4 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      <a href="#home" className="hover:text-white transition-colors">Back to top ↑</a>
      <div className="flex gap-3">
        {mySocials.map((social, index) => (
          <a href={social.href} key={index} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
            <img src={social.icon} className={`w-5 h-5 ${social.name === "GitHub" ? "bg-white rounded-full p-1" : ""}`} alt={social.name} />
          </a>
        ))}
      </div>
      <p>© 2026 Rohit K. All rights reserved.</p>
    </section>
  );
};

export default Footer;
