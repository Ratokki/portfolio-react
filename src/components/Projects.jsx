import fiantsoProject from "../assets/fiantsoProject.png";
import portfolio from "../assets/portfolio.png";
import firewallProject from "../assets/firewallProject.png";
import github1 from "../assets/github1.png";

const projects = [
  {
    title: "Project Management App",
    description: "Web app for managing projects, tasks and teams.",
    image: fiantsoProject,
    tech: ["Vue", "Node.js", "Express", "Mysql"],
    link: "https://github.com/Ratokki/stageL3.git",
  },
  {
    title: "Firewall Management App",
    description: "Firewall intelligent programmable",
    image: firewallProject,
    tech: ["React", "Python", "FastAPI", "SQLite3"],
    link: "https://github.com/Ratokki/firewall-intelligent.git",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio with animations and modern UI.",
    image: portfolio,
    tech: ["React", "Tailwind", "Vite"],
    link: "#",
  },
];



const Projects = () => {
  return (
    <section
      id="projects"
      className="relative w-full bg-black text-white py-24"
    >
      {/* Background soft glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, rgba(59,130,246,0.12), transparent 40%),
            radial-gradient(circle at 80% 60%, rgba(147,51,234,0.12), transparent 40%),
            #000000
          `,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6">
          Projects
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Some projects I’ve worked on
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden
                 transform transition-all duration-300
                 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <figure className="w-full h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </figure>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm rounded-full bg-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.link}
                  className="text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  <img src={github1} alt="GitHub" className="w-5 h-5 inline mb-1 mr-2" />
                  Source code →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
