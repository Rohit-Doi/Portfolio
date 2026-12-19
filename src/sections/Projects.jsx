import { useCallback, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectDetails from "../components/ProjectDetails";
import { myProjects } from "../constants";

const FILTERS = ["All", "AI/ML", "Full-stack", "Hackathon"];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [openProject, setOpenProject] = useState(null);
  const closeProject = useCallback(() => setOpenProject(null), []);

  const visible = myProjects.filter((p) => filter === "All" || (p.categories || []).includes(filter));

  return (
    <section id="projects" className="relative c-space section-spacing">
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

      {visible.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={() => setOpenProject(project)} />
          ))}
        </div>
      )}

      {visible.length === 0 && <p className="mt-10 text-neutral-400">No projects in this category yet.</p>}

      {openProject && <ProjectDetails {...openProject} closeModal={closeProject} />}
    </section>
  );
};

export default Projects;
