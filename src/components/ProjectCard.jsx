import { assetUrl } from "../utils/assetUrl";

const ProjectCard = ({ project, onOpen }) => {
  const { title, description, image, tags, href, liveHref, metric, metricLabel, categories = [] } = project;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-midnight to-navy/80 shadow-xl transition-transform duration-300 hover:-translate-y-1 hover:border-royal/50">
      <button type="button" onClick={onOpen} className="relative block aspect-[16/9] w-full overflow-hidden bg-storm text-left cursor-pointer">
        {image ? (
          <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
        ) : null}
        {metric ? (
          <div className="absolute bottom-3 left-3 rounded-xl bg-black/70 px-3 py-2 backdrop-blur-md">
            <p className="text-xl font-bold leading-none text-lavender">{metric}</p>
            <p className="mt-1 text-[11px] leading-tight text-neutral-300">{metricLabel}</p>
          </div>
        ) : null}
      </button>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span key={c} className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-neutral-300">{c}</span>
          ))}
        </div>
        <h3 className="text-lg font-bold leading-snug text-white">{title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-neutral-400">{description}</p>
        <div className="mt-4 flex items-center gap-2">
          {tags.map((tag) => (
            <span key={tag.id} title={tag.name} className="flex size-8 items-center justify-center rounded-md bg-white/90 p-1">
              <img src={tag.path} alt={tag.name} className="max-h-full max-w-full object-contain" />
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-4 pt-5 text-sm font-medium">
          <button type="button" onClick={onOpen} className="cursor-pointer text-royal hover-animation">Details</button>
          {liveHref ? (
            <a href={liveHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover-animation">
              Live <img src={assetUrl("assets/arrow-up.svg")} className="size-3.5" alt="" />
            </a>
          ) : null}
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover-animation">
              GitHub <img src={assetUrl("assets/arrow-up.svg")} className="size-3.5" alt="" />
            </a>
          ) : null}
          {!href && !liveHref ? <span className="text-neutral-500">In progress</span> : null}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
