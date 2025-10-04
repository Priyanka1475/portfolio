import RevealOnScroll from "../RevealOnScroll";

const About = () => {
    const frontendSkills = ["HTML", "CSS", "JavaScript", "React"];
    const backendSkills = ["MongoDB", "Node.js", "Express.js", "AWS"];

    return (
        <section id="about" className="min-h-screen flex flex-col items-center justify-center py-20 text-center">
            <RevealOnScroll>
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                    About Me
                </h2>
                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="text-gray-300 mb-6">
                        Hey there! I'm Priyanka Kelkar, a Full Stack Developer & Data Analyst who enjoys building dynamic web applications and uncovering insights from data. 
                        Whether it's crafting seamless user experiences with the MERN stack or diving into SQL and Python to analyze complex datasets, I love solving real-world problems through technology.
                        I thrive on challenges, whether it's debugging tricky code, optimizing databases, or exploring new tech trends. When I'm not coding, you'll probably find me brainstorming innovative ideas, learning something new, or enjoying a good problem-solving session.
                        Let’s connect and create something awesome together!
                    </p>

                    {/* Frontend Skills */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Frontend</h3>
                            <div className="flex flex-wrap justify-center gap-2">
                                {frontendSkills.map((tech) => (
                                    <span 
                                        key={tech} 
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                 

                   
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Backend</h3>
                            <div className="flex flex-wrap justify-center gap-2">
                                {backendSkills.map((tech) => (
                                    <span 
                                        key={tech} 
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Education Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl text-blue-500 font-bold mb-4"> 🎓 Education</h3>  
                        <ul className="list-disc list-inside text-gray-300 space-Y-Z ">
                        <li>
                            <strong>B.Tech Computer Science - Medi-Caps University (2021-25)</strong>
                        </li>
                        <li>
                            <strong>12th(C.B.S.E) - St. Raphael's H.S School(2020-21)</strong>
                        </li>
                      </ul> 
                    </div>
                <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl text-blue-500 font-bold mb-4">👩‍💻 Work Experience</h3>  
                   <div className="space-y-4 text-gray-300 ">
                    <div>
                    <ul className="list-disc list-inside text-gray-300 space-Y-Z ">
                        <li>
                     <strong>MERN Stack Developer intern</strong>
                        <h4>Inwizio Technologies</h4>
                        <h5>Jan 2025 - May 2025</h5>
                        </li>
                        <li>
                     <strong>Artificial Intelligence intern</strong>
                        <h4>Infosys Springboard</h4>
                        <h5>Oct 2024 - Dec 2024</h5>
                        </li>
                        </ul>
                    </div>
                   </div>
                    </div>
                </div>
            </div>
            </RevealOnScroll>
        </section>
    );
};

export default About;
