import { useState, useEffect } from "react";
import heroImage from "../assets/image.png";
import Typewriter from "typewriter-effect";

const Accueil = () => {

  const [isDark, setIsDark] = useState(true);

  // Charger le thème sauvegardé
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setIsDark(savedTheme === "dark");
  }, []);

  // Sauvegarder le thème
  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <section id="home" 
    className={`hero min-h-screen w-full relative transition-colors duration-700 ${
        isDark ? "bg-black text-white" : "bg-[#fefcff] text-gray-900"
      }`}
    >
      {/* Cosmic Nebula */}
      <div
        className="absolute inset-0 z-0 transition-all duration-700"
        style={{
          background: isDark
            ? `
              radial-gradient(ellipse 110% 70% at 25% 80%, rgba(147, 51, 234, 0.12), transparent 55%),
              radial-gradient(ellipse 130% 60% at 75% 15%, rgba(59, 130, 246, 0.10), transparent 65%),
              radial-gradient(ellipse 80% 90% at 20% 30%, rgba(236, 72, 153, 0.14), transparent 50%),
              radial-gradient(ellipse 100% 40% at 60% 70%, rgba(16, 185, 129, 0.08), transparent 45%),
              #000000
            `
            : `
              radial-gradient(circle at 30% 70%, rgba(173, 216, 230, 0.35), transparent 60%),
              radial-gradient(circle at 70% 30%, rgba(255, 182, 193, 0.4), transparent 60%),
              #fefcff
            `,
        }}
      />
      {/* Your Content/Components */}

      <div className="hero-overlay mb-8">

        <div className={`
  navbar
  fixed top-6 left-1/2 -translate-x-1/2
  z-50
  bg-black/30 backdrop-blur-3xl
  rounded-4xl
  max-w-4xl w-[95%]
  px-6
  shadow-md
  ${isDark ? "bg-black/30 text-white" : "bg-white/50 text-gray-900"}
`}>

          <div className="navbar-start">
            <div className="dropdown">
              <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
              >
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Portfolio</a></li>
              </ul>

            </div>

            <a className="btn btn-ghost text-xl">Portfolio.</a>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 gap-x-5">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Portfolio</a></li>
            </ul>
          </div>
          <div className="navbar-end">
            <a href="#contact" className="btn">Contact</a>
          </div>
        </div>
      </div>

      <div className="hero bg-base-200 min-h-screen mt-3 max-w-4xl mx-auto px-6">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10">

          {/* IMAGE + OVERLAY */}

          <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
            <div className="mb-4"></div>
            <div className="hero-image-wrapper">
              <img
                src={heroImage}
                alt="Hero"
                className="w-full h-auto rounded-xl object-cover hero-image1"
              />
              
              
            </div>

            <div className="mb-2"></div>
            {/* DIV AU-DESSUS DE L’IMAGE */}
            <div className="
      absolute bottom-4 left-1/2 -translate-x-1/2
      bg-black/10 backdrop-blur-md
      text-white text-md sm:text-md
      px-4 py-2
      rounded-lg
      w-[90%] sm:w-[80%]
      text-center
    ">
              <span className="text-rotate text-sm leading-[2]">
                <span className="justify-items-center text-gray-600">
                  <span>Available for projects 🚀</span>
                  <span>⌨️ Now 🎉!!!</span>
                  <span>Contact me😉</span>
                </span>
              </span>

            </div>
          </div>

          {/* TEXTE */}
          <div className="max-w-xl text-center lg:text-left">
            <div className="mb-8"></div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              I'm Toky Ralaiarivelo
            </h1>

            <h1 className="text-2xl sm:text-4xl font-bold gradient-stroke-text">
              <Typewriter
                options={{
                  strings: [
                    "Web Developer",
                    "Mobile Developer",
                    "Fullstack Developer",
                  ],
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 50,
                  delay: 100,
                }}
              />
            </h1>

            <p className="py-6 text-base sm:text-sm">
              I’m a student Web & Mobile Developer, passionate about creating modern
              applications and ready to gain real-world experience through
              professional projects.
            </p>

            <a
              href="/moncv.pdf"
              download
              className="btn btn-primary"
            >
              Download CV
            </a>

          </div>

        </div>

      </div>

    </section>



  );
};

export default Accueil;
