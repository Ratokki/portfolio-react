import { useEffect, useState } from "react";
const About = () => {

  const [isDark, setIsDark] = useState(true);

  // Lire le thème depuis localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    setIsDark(savedTheme !== "light");
  }, []);

  return (
    <section
      id="about"
      className={`relative w-full bg-black text-white py-24
      ${
        isDark ? "bg-black text-white" : "bg-[#fefcff] text-gray-900"
      }
      `}
    >
      {/* Background soft glow */}
      <div
        className="absolute inset-0 z-0 transition-all duration-700"
        style={{
          background: isDark
            ? `
              radial-gradient(circle at 20% 20%, rgba(59,130,246,0.12), transparent 40%),
              radial-gradient(circle at 80% 60%, rgba(147,51,234,0.12), transparent 40%),
              #000000
            `
            : `
              radial-gradient(circle at 25% 30%, rgba(173,216,230,0.35), transparent 55%),
              radial-gradient(circle at 75% 70%, rgba(255,182,193,0.35), transparent 55%),
              #fefcff
            `,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">
          About Me
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Get to know me better
        </p>

        {/* Content Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="">

            <p className="text-base sm:text-sm leading-relaxed">
              I’m a Web & Mobile Developer student passionate about creating modern and intuitive applications.
            </p>

            <p className="text-base sm:text-sm leading-relaxed">
              I enjoy working on full-stack projects, from designing clean
              interfaces to building reliable backend systems. I focus on
              performance, maintainable code, and great user experience.
            </p>

            <p className="text-base sm:text-sm leading-relaxed">
              Currently seeking opportunities to gain real-world experience, I’m
              motivated, curious, and always ready to learn new technologies and
              improve my skills.
            </p>

          </div>
          <div className="hover-3d">
            <ul className="timeline timeline-vertical">
              <li className="mb-8">
                <div className="timeline-start timeline-box bg-white/8 backdrop-blur-xl p-4 rounded-lg">
                  <p className="text-gray-400">Role</p>
                  <p className="font-medium">Web & Mobile Developer</p>
                </div>
                <hr className="border-gray-600 my-2" />
              </li>
              <li className="mb-8">
                <hr className="border-gray-600 my-2" />
                <div className="timeline-end timeline-box bg-white/8 backdrop-blur-xl p-4 rounded-lg">
                  <p className="text-gray-400">Status</p>
                  <p className="font-medium">Student / Junior</p>
                </div>
                <hr className="border-gray-600 my-2" />
              </li>
              <li className="mb-8">
                <hr className="border-gray-600 my-2" />
                <div className="timeline-start timeline-box bg-white/8 backdrop-blur-xl p-4 rounded-lg">
                  <p className="text-gray-400">Focus</p>
                  <p className="font-medium">Fullstack Development</p>
                </div>
                <hr className="border-gray-600 my-2" />
              </li>
              <li className="mb-8">
                <hr className="border-gray-600 my-2" />
                <div className="timeline-end timeline-box bg-white/8 backdrop-blur-xl p-4 rounded-lg">
                  <p className="text-gray-400">Availability</p>
                  <p className="font-medium">Open for projects 🚀</p>
                </div>
                <hr className="border-gray-600 my-2" />
              </li>
            </ul>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
