import { useState } from "react";

import fiantsoProject from "../assets/fiantsoProject.png";
import fieldServiceProject from "../assets/fieldServiceProject.png";
import schoolProject from "../assets/schoolProject.png";
import portfolio from "../assets/portfolio.png";
import firewallProject from "../assets/firewallProject.png";
import github1 from "../assets/github1.png";

// Si tu as des captures dédiées pour ces projets,
// tu peux remplacer portfolio par leurs images respectives.
const projects = [
  // =========================
  // COMPLETED PROJECTS
  // =========================

  {
    title: "Portfolio Website",
    description:
      "Personal portfolio with animations, modern UI and responsive design.",
    image: portfolio,
    tech: ["React", "Tailwind", "Vite"],
    link: "#",
    status: "completed",
    modules: [
      "Responsive",
      "Animations",
      "Projects",
      "Contact",
    ],
  },

  {
    title: "Project Management App",
    description:
      "Web application for managing projects, tasks and teams.",
    image: fiantsoProject,
    tech: ["Vue", "Node.js", "Express", "MySQL"],
    link: "https://github.com/Ratokki/stageL3.git",
    status: "completed",
    modules: [
      "Projects",
      "Tasks",
      "Teams",
      "Dashboard",
    ],
  },

  {
    title: "Firewall Management App",
    description:
      "Intelligent programmable firewall management application.",
    image: firewallProject,
    tech: ["React", "Python", "FastAPI", "SQLite3"],
    link: "https://github.com/Ratokki/firewall-intelligent.git",
    status: "completed",
    modules: [
      "Firewall",
      "Rules",
      "Monitoring",
      "Security",
    ],
  },

  // =========================
  // IN PRODUCTION
  // =========================

  {
    title: "Field Service Management",
    description:
      "Enterprise platform for managing field operations, interventions, technicians, teams, equipment, planning and inventory.",
    image: fieldServiceProject,
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind",
    ],
    link: "#",
    status: "production",
    modules: [
      "Interventions",
      "Technicians",
      "Teams",
      "Planning",
      "Equipment",
      "Inventory",
      "Maps",
    ],
  },

  {
    title: "School Management Platform",
    description:
      "Complete school management solution for administrators, teachers, students and parents.",
    image: schoolProject,
    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "Tailwind",
    ],
    link: "#",
    status: "production",
    modules: [
      "Students",
      "Teachers",
      "Parents",
      "Classes",
      "Schedule",
      "Attendance",
      "Finance",
    ],
  },

  // =========================
  // PORTFOLIO
  // =========================

  
];

const filters = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "completed",
    label: "Completed",
  },
  {
    id: "production",
    label: "In Production",
  },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) => project.status === activeFilter
        );

  return (
    <section
      id="projects"
      className="
        relative
        w-full
        bg-black
        text-white
        py-20
        sm:py-24
        overflow-hidden
      "
    >
      {/* ========================= */}
      {/* BACKGROUND */}
      {/* ========================= */}

      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(
              circle at 20% 20%,
              rgba(59,130,246,0.12),
              transparent 40%
            ),
            radial-gradient(
              circle at 80% 60%,
              rgba(147,51,234,0.12),
              transparent 40%
            ),
            #000000
          `,
        }}
      />

      <div
        className="
          relative
          z-10
          w-full
          max-w-5xl
          mx-auto
          px-4
          sm:px-6
        "
      >
        {/* ========================= */}
        {/* TITLE */}
        {/* ========================= */}

        <h2
          className="
            text-3xl
            sm:text-4xl
            font-bold
            text-center
            mb-4
            sm:mb-6
          "
        >
          Projects
        </h2>

        <p
          className="
            text-center
            text-sm
            sm:text-base
            text-gray-400
            mb-8
            sm:mb-10
          "
        >
          Some projects I’ve worked on
        </p>

        {/* ========================= */}
        {/* FILTERS */}
        {/* ========================= */}

        <div
          className="
            flex
            justify-center
            mb-10
            sm:mb-12
            px-1
          "
        >
          <div
            className="
              w-full
              sm:w-auto
              inline-flex
              items-center
              justify-center
              gap-1
              sm:gap-2
              p-1.5
              sm:p-2
              rounded-2xl
              bg-white/[0.03]
              border
              border-white/10
              backdrop-blur-xl
              shadow-[0_8px_30px_rgba(0,0,0,0.35)]
            "
          >
            {filters.map((filter) => {
              const isActive =
                activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() =>
                    setActiveFilter(filter.id)
                  }
                  className={`
                    relative
                    flex
                    items-center
                    justify-center
                    gap-1.5
                    sm:gap-2
                    flex-1
                    sm:flex-none
                    whitespace-nowrap
                    px-3
                    sm:px-5
                    py-2.5
                    rounded-xl
                    text-xs
                    sm:text-sm
                    font-medium
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? `
                          bg-white/[0.08]
                          backdrop-blur-md
                          text-white
                          border border-white/20
                          shadow-[0_0_20px_rgba(255,255,255,0.06)]
                        `
                        : `
                          text-gray-400
                          border border-transparent
                          hover:text-white
                          hover:bg-white/[0.05]
                        `
                    }
                  `}
                >
                  {filter.label}

                  {filter.id === "production" && (
                    <span className="relative flex h-2 w-2 flex-shrink-0">
                      <span
                        className="
                          absolute
                          inline-flex
                          h-full
                          w-full
                          animate-ping
                          rounded-full
                          bg-green-400
                          opacity-75
                        "
                      />

                      <span
                        className="
                          relative
                          inline-flex
                          h-2
                          w-2
                          rounded-full
                          bg-green-500
                        "
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================= */}
        {/* PROJECT GRID */}
        {/* ========================= */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-6
            sm:gap-8
          "
        >
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="
                group
                bg-white/[0.04]
                backdrop-blur-xl
                rounded-2xl
                overflow-hidden
                border
                border-white/[0.08]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-2xl
              "
            >
              {/* ========================= */}
              {/* IMAGE */}
              {/* ========================= */}

              <figure
                className="
                  relative
                  w-full
                  h-44
                  sm:h-52
                  overflow-hidden
                "
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-full
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

                {/* Dark overlay */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/60
                    via-transparent
                    to-transparent
                  "
                />

                {/* ========================= */}
                {/* STATUS */}
                {/* ========================= */}

                <div
                  className="
                    absolute
                    top-3
                    right-3
                    sm:top-4
                    sm:right-4
                  "
                >
                  {project.status === "production" ? (
                    <span
                      className="
                        flex
                        items-center
                        gap-1.5
                        px-2.5
                        sm:px-3
                        py-1
                        sm:py-1.5
                        rounded-full
                        text-[10px]
                        sm:text-xs
                        font-medium
                        bg-black/60
                        backdrop-blur-md
                        border
                        border-green-500/30
                        text-green-400
                      "
                    >
                      <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                        <span
                          className="
                            absolute
                            inline-flex
                            h-full
                            w-full
                            animate-ping
                            rounded-full
                            bg-green-400
                            opacity-75
                          "
                        />

                        <span
                          className="
                            relative
                            inline-flex
                            h-1.5
                            w-1.5
                            sm:h-2
                            sm:w-2
                            rounded-full
                            bg-green-500
                          "
                        />
                      </span>

                      In Production
                    </span>
                  ) : (
                    <span
                      className="
                        flex
                        items-center
                        gap-1.5
                        px-2.5
                        sm:px-3
                        py-1
                        sm:py-1.5
                        rounded-full
                        text-[10px]
                        sm:text-xs
                        font-medium
                        bg-black/60
                        backdrop-blur-md
                        border
                        border-white/10
                        text-gray-300
                      "
                    >
                      <span className="text-green-400">
                        ✓
                      </span>

                      Completed
                    </span>
                  )}
                </div>
              </figure>

              {/* ========================= */}
              {/* CONTENT */}
              {/* ========================= */}

              <div className="p-5 sm:p-6">

                {/* Title */}
                <h3
                  className="
                    text-lg
                    sm:text-xl
                    font-semibold
                    mb-2
                  "
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p
                  className="
                    text-sm
                    sm:text-base
                    text-gray-400
                    leading-relaxed
                    mb-5
                  "
                >
                  {project.description}
                </p>

                {/* ========================= */}
                {/* MODULES */}
                {/* ========================= */}

                <div className="mb-5">
                  <p
                    className="
                      text-xs
                      uppercase
                      tracking-wider
                      text-gray-500
                      mb-2.5
                    "
                  >
                    Main features
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.modules.map(
                      (module, i) => (
                        <span
                          key={i}
                          className="
                            px-2.5
                            py-1
                            text-[11px]
                            sm:text-xs
                            rounded-lg
                            bg-white/[0.05]
                            border
                            border-white/[0.06]
                            text-gray-300
                            transition-colors
                            duration-200
                            hover:bg-white/[0.09]
                            hover:text-white
                          "
                        >
                          {module}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* ========================= */}
                {/* TECHNOLOGIES */}
                {/* ========================= */}

                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="
                        px-2.5
                        sm:px-3
                        py-1
                        text-[11px]
                        sm:text-sm
                        rounded-full
                        bg-white/[0.06]
                        text-gray-300
                        border
                        border-white/[0.06]
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* ========================= */}
                {/* LINK */}
                {/* ========================= */}

                {project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex
                      items-center
                      text-xs
                      sm:text-sm
                      font-medium
                      text-blue-400
                      hover:text-blue-300
                      transition-colors
                      duration-200
                    "
                  >
                    <img
                      src={github1}
                      alt="GitHub"
                      className="w-5 h-5 mr-2"
                    />

                    Source code

                    <span
                      className="
                        ml-1
                        transition-transform
                        duration-200
                        group-hover:translate-x-1
                      "
                    >
                      →
                    </span>
                  </a>
                )}

                {project.link === "#" && (
                  <span
                    className="
                      inline-flex
                      items-center
                      text-xs
                      sm:text-sm
                      font-medium
                      text-gray-500
                    "
                  >
                    Project in development
                    <span className="ml-2 text-green-400">
                      ●
                    </span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ========================= */}
        {/* EMPTY STATE */}
        {/* ========================= */}

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-sm sm:text-base">
              No projects found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;