import { useState } from "react";
import Project from "../components/Project";
import FeaturedProject from "../components/FeaturedProject";
import ProjectDetails from "../components/ProjectDetails";
import { myProjects } from "../constants";
import { motion, useMotionValue, useSpring } from "motion/react";

const FILTERS = ["All", "AI/ML", "Full-stack", "Hackathon"];

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });
  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };
  const [preview, setPreview] = useState(null);
  const [filter, setFilter] = useState("All");
  const [openProject, setOpenProject] = useState(null);

  const visible = myProjects.filter((p) => filter === "All" || (p.categories || []).includes(filter));
  const featured = visible.filter((p) => p.featured);
  const others = visible.filter((p) => !p.featured);

  return (
    <section id="projects" onMouseMove={handleMouseMove} className="relative c-space section-spacing">
      <h2 className="text-heading">Projects</h2>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors ${
              filter === f
                ? "border-royal bg-royal/30 text-white"
                : "border-white/15 text-neutral-400 hover:border-white/30 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {featured.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <FeaturedProject key={project.id} project={project} onOpen={() => setOpenProject(project)} />
          ))}
        </div>
      )}

      {others.length > 0 && (
        <>
          <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full" />
          <div className="mx-auto max-w-3xl">
            {others.map((project) => (
              <Project key={project.id} {...project} setPreview={setPreview} />
            ))}
          </div>
        </>
      )}

      {visible.length === 0 && <p className="mt-10 text-neutral-400">No projects in this category yet.</p>}

      {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
          src={preview}
          style={{ x: springX, y: springY }}
        />
      )}
      {openProject && <ProjectDetails {...openProject} closeModal={() => setOpenProject(null)} />}
    </section>
  );
};

export default Projects;
