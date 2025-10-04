import RevealOnScroll from "../RevealOnScroll";


const Projects = () => {
    return (
      <section id="project" className="min-h-screen flex items-center justify-center py-8">
        <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
            
          <h2 className="text-3xl text-center font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
  
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-semibold mb-2 text-center">BloggerSpot 📝</h3>
              <p className="text-gray-300">
                BloggerSpot is a dynamic and user-friendly blogging platform built using the MERN stack, 
                designed for seamless content creation and management. It allows users to effortlessly 
                create, edit, and publish blogs with a responsive and interactive interface.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                                {["MongoDB", "Node.js", "Express.js", "React.js", "Tailwind CSS"].map((tech) => (
                                    <span 
                                        key={tech} 
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <div className="flex justify-center space-x-4 my-4">
                                <a href="https://github.com/Priyanka1475/BloggerSpot" className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]">View Project</a>
                            </div>
            </div>
            
  
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-semibold mb-2 text-center">Healthify 🏥</h3>
              <p className="text-gray-300">
                Healthify is a web application that connects patients with local doctors, simplifying 
                appointment booking and communication. Built using the MERN stack, Tailwind CSS, and 
                Ant Design (antd), it provides a seamless experience for both patients and healthcare 
                professionals.
              </p>
              <div className="flex flex-wrap justify-center gap-2 ">
                                {["MongoDB", "Node.js", "Express.js", "React.js", "Tailwind CSS", "AntD"].map((tech) => (
                                    <span 
                                        key={tech} 
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            <div className="flex justify-center space-x-4 my-4">
                                <a href="https://github.com/Priyanka1475/Healthify" className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]">View Project</a>
                            </div>
            </div>
          </div>
        </div>
        </RevealOnScroll>
      </section>
    );
  };
  
  export default Projects;
  