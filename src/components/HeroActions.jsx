import { assetUrl } from "../utils/assetUrl";

const HeroActions = () => (
  <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start c-space">
    <a
      href={assetUrl("assets/Resume.pdf")}
      download="Rohit_Kamatam_Resume.pdf"
      className="rounded-full bg-gradient-to-r from-royal to-fuchsia px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(92,51,204,0.45)] transition-transform hover:-translate-y-0.5"
    >
      Download Resume
    </a>
    <a
      href="#projects"
      className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10"
    >
      View Projects
    </a>
    <a
      href="#contact"
      className="px-2 py-3 text-sm font-semibold text-neutral-300 underline-offset-4 hover:text-white hover:underline"
    >
      Contact me
    </a>
  </div>
);

export default HeroActions;
