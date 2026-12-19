import { useEffect } from "react";
import { motion } from "motion/react";
import { assetUrl } from "../utils/assetUrl";

const ProjectDetails = ({
  title,
  description,
  subDescription = [],
  image,
  tags,
  href,
  liveHref,
  closeModal,
}) => {
  const hasLinks = Boolean(href) || Boolean(liveHref);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [closeModal]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={closeModal}
    >
      <motion.div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-l from-midnight to-navy shadow-2xl"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeModal}
          className="absolute top-5 right-5 z-10 rounded-sm bg-midnight p-2 hover:bg-gray-500"
        >
          <img src={assetUrl("assets/close.svg")} className="h-6 w-6" alt="Close" />
        </button>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {image ? <img src={image} alt={title} className="max-h-[45vh] w-full rounded-t-2xl object-cover object-top" /> : null}
        <motion.div className="p-5">
          <h5 className="mb-2 text-2xl font-bold text-white">{title}</h5>
          <p className="mb-3 font-normal text-neutral-400">{description}</p>
          {(subDescription || []).map((subDesc, index) => (
            <p className="mb-3 font-normal text-neutral-400" key={index}>
              {subDesc}
            </p>
          ))}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-3">
              {tags.map((tag) => (
                <span key={tag.id} title={tag.name} className="flex size-10 items-center justify-center rounded-lg bg-white/90 p-1.5 hover-animation">
                  <img src={tag.path} alt={tag.name} className="max-h-full max-w-full object-contain" />
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3">
              {liveHref ? (
                <a
                  href={liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-royal hover-animation"
                >
                  Live site
                  <img src={assetUrl("assets/arrow-up.svg")} className="size-4" alt="" />
                </a>
              ) : null}
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium hover-animation"
                >
                  GitHub
                  <img src={assetUrl("assets/arrow-up.svg")} className="size-4" alt="" />
                </a>
              ) : null}
              {!hasLinks ? (
                <span className="text-sm font-medium text-neutral-500">In progress</span>
              ) : null}
            </div>
          </div>
        </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectDetails;
