import React from "react";

const projects = [
  {
    title: "DecodeIt",
    desc: "A full-stack, multi-language coding quiz game designed to test and improve programming skills across different languages.",
    tech: "JavaScript, CSS, HTML, Python",
    live: "https://decodeit.onrender.com",
    github: "https://github.com/flutebyte/DeCodeIt",
    featured: true,
  },
  {
    title: "KeepNotes",
    desc: "A web-based note-taking app with full CRUD functionality using Node.js, Express, and EJS.",
    tech: "Node.js, Express, EJS",
    live: "https://keepnotes-dqzz.onrender.com",
    github: "https://github.com/flutebyte/NodeJS/tree/master/KeepNotes",
  },
  {
    title: "Unikart",
    desc: "A campus platform where students can showcase and sell their skills and products using Django.",
    tech: "Django, HTML, CSS",
    github: "https://github.com/flutebyte/hackuna_matata",
  },
  {
    title: "Django Text Analyzer",
    desc: "A Django-based web app that processes text with features like removing punctuation, uppercase conversion, and character counting.",
    tech: "Django",
    github: "https://github.com/flutebyte/Text-analyser",
    note: "Built while learning Django",
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen px-10 py-16 bg-[#0a0a0a]">

      {/* Heading */}
      <h1 className="text-4xl font-bold mb-16">
        My <span className="text-pink-500">Projects</span>
      </h1>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-12">

        {projects.map((project, index) => (
          <div
            key={index}
            className={`relative group p-6 rounded-2xl transition duration-300 
            backdrop-blur-md
            ${project.featured
              ? "bg-gradient-to-br from-pink-500/10 to-transparent shadow-[0_0_60px_#ff005533]"
              : "bg-white/[0.02]"
            }
            hover:-translate-y-2 hover:shadow-[0_10px_40px_#ff005522]
            `}
          >

            {/* ✨ Top Glow Line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-pink-500 to-transparent opacity-0 group-hover:opacity-100 transition"></div>

            {/* Title */}
            <h2 className="text-xl font-semibold text-pink-500 mb-3 flex items-center gap-2">
              {project.title}

              {project.featured && (
                <span className="text-xs bg-pink-500/20 px-2 py-1 rounded">
                  Featured
                </span>
              )}
            </h2>

            {/* Description */}
            <p className="text-gray-300 leading-relaxed">
              {project.desc}
            </p>

            {/* Tech */}
            <p className="text-sm text-gray-500 mt-4">
              {project.tech}
            </p>

            {/* Note */}
            {project.note && (
              <p className="text-xs text-yellow-400 mt-2 italic">
                {project.note}
              </p>
            )}

            {/* Links */}
            <div className="flex gap-3 mt-6">

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-1.5 rounded-md bg-white/5 hover:bg-pink-500/20 transition"
                >
                  GitHub ↗
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-1.5 rounded-md bg-pink-600 hover:bg-pink-500 transition"
                >
                  Live ↗
                </a>
              )}

            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Projects;