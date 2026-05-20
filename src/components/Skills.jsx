import react from "../assets/react.svg";
import nodejs from "../assets/nodejs.png";
import vuejs from "../assets/vuejs.png";
import tailwind from "../assets/tailwind.png";
import expressjs from "../assets/expressjs.png";
import postgresql from "../assets/postgresql.png";
import python from "../assets/python.png";
import git from "../assets/git.png";
import github1 from "../assets/github1.png";
import figma from "../assets/figma.png";
import vscode from "../assets/vscode.png";
import adobe from "../assets/adobe.png";
import canva from "../assets/canva.png";
import postman from "../assets/postman.png";
import mysql from "../assets/mysql.png";
import sqlite from "../assets/sqlite.png";
import css from "../assets/css.png";
import html from "../assets/html.png";
import materialui from "../assets/materialui.png";
import api from "../assets/api.png";
import js from "../assets/js.png";



const Skills = () => {
    return (
        <section
            id="skills"
            className="relative w-full bg-black text-white py-24"
        >
            {/* Background */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: `
            radial-gradient(circle at 70% 30%, rgba(16,185,129,0.12), transparent 40%),
            radial-gradient(circle at 30% 70%, rgba(59,130,246,0.12), transparent 40%),
            #000000
          `,
                }}
            />

            <div className="relative z-10 max-w-4xl mx-auto px-6">
                {/* Title */}
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">
                    Skills
                </h2>

                <p className="text-center text-gray-400 mb-12">
                    Technologies and tools I use in my projects
                </p>

                {/* Skills grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {/* Frontend */}
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                        <h3 className="text-xl font-semibold mb-4 text-center">Frontend</h3>
                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd flex items-center gap-2">
                                <img src={react} alt="React" className="w-4 h-4" />
                                React js
                            </kbd>

                            <kbd className="kbd flex items-center gap-2">
                                <img src={vuejs} alt="Vue" className="w-4 h-4" />
                                Vue js
                            </kbd>

                        </div>
                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd">
                                <img src={tailwind} alt="Tailwind" className="w-4 h-4 mr-1" />
                                TailWind
                            </kbd>
                            <kbd className="kbd">
                                <img src={css} alt="CSS" className="w-4 h-4 mr-1" />
                                css
                            </kbd>
                            <kbd className="kbd">
                                <img src={materialui} alt="Material UI" className="w-4 h-4 mr-2 mb-1" />
                                MaterialUI
                            </kbd>

                        </div>
                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd">
                                <img src={html} alt="HTML" className="w-4 h-4 mr-1" />
                                HTML
                            </kbd>
                            <kbd className="kbd">
                                <img src={js} alt="JavaScript" className="w-4 h-4 mr-1" />
                                JavaScript
                            </kbd>

                        </div>
                    </div>

                    {/* Backend */}
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                        <h3 className="text-xl font-semibold mb-4 text-center">Backend</h3>
                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd">
                                <img src={nodejs} alt="Node.js" className="w-4 h-4 mr-2" />
                                Node js
                            </kbd>
                            <kbd className="kbd">
                                <img src={expressjs} alt="Express.js" className="w-4 h-4 mr-2" />
                                Express js
                            </kbd>

                        </div>
                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd">
                                <img src={postgresql} alt="PostgreSQL" className="w-4 h-4 mr-1" />
                                Postgresql
                            </kbd>
                            <kbd className="kbd">
                                <img src={mysql} alt="MySQL" className="w-4 h-4 mr-1" />
                                Mysql
                            </kbd>
                            <kbd className="kbd">
                                <img src={sqlite} alt="Sqlite" className="w-4 h-4 mr-1" />
                                Sqlite</kbd>

                        </div>
                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd">
                                <img src={python} alt="Python" className="w-4 h-4 mr-1" />
                                Python</kbd>
                            <kbd className="kbd">
                                <img src={api} alt="API" className="w-4 h-4 mr-1" />
                                Rest API
                            </kbd>

                        </div>
                    </div>



                    {/* Tools */}
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 sm:col-span-2 sm:justify-self-center transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                        <h3 className="text-xl font-semibold mb-4 text-center">Tools</h3>

                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd">
                                <img src={git} alt="Git" className="w-4 h-4 mr-1" />
                                Git</kbd>
                            <kbd className="kbd">
                                <img src={github1} alt="GitHub" className="w-4 h-4 mr-1" />
                                GitHub</kbd>

                        </div>
                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd">
                                <img src={figma} alt="figma" className="w-4 h-4 mr-1" />
                                Figma</kbd>
                            <kbd className="kbd">
                                <img src={canva} alt="canva" className="w-4 h-4 mr-1" />
                                Canva</kbd>
                            <kbd className="kbd">
                                <img src={postman} alt="postman" className="w-4 h-4 mr-1" />
                                Postman</kbd>

                        </div>
                        <div className="my-1 flex w-full justify-center gap-1">
                            <kbd className="kbd">
                                <img src={adobe} alt="Adobe XD" className="w-4 h-4 mr-1" />
                                Adobe XD</kbd>
                            <kbd className="kbd">
                                <img src={vscode} alt="VSCode" className="w-4 h-4 mr-1" />
                                VSCode</kbd>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
