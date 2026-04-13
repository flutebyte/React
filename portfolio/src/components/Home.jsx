import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0a0a0a] text-white">

      {/* HERO SECTION */}
      <div className="relative min-h-[90vh] flex items-center px-10 overflow-hidden">

        {/* Glow background */}
        <div className="absolute top-20 left-20 w-[300px] h-[300px] bg-pink-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-3xl"></div>

        {/* Content */}
        <div className="max-w-2xl z-10">

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Hi, I'm{" "}
            <span className="text-pink-500">Lavanya Garg</span>
          </h1>

          <h2 className="text-xl md:text-2xl text-pink-500 mt-4 font-semibold">
            Software Developer | Building Systems That Scale
          </h2>

          <p className="text-gray-300 mt-6 leading-relaxed">
            I build applications that solve real-world problems, focusing on clean architecture,
            performance, and meaningful impact.
          </p>

          <p className="text-gray-400 mt-3">
            Currently exploring full-stack development while strengthening backend systems and problem-solving skills.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">

            {/* View Projects */}
            <button
              onClick={() => navigate("/projects")}
              className="bg-pink-600 hover:bg-pink-500 px-6 py-2 rounded-lg transition shadow-lg shadow-pink-600/30"
            >
              View Projects
            </button>

            {/* Contact Scroll */}
            <button
              onClick={() => {
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-pink-500 px-6 py-2 rounded-lg hover:bg-pink-500/20 transition"
            >
              Contact Me
            </button>

          </div>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div id="contact" className="px-10 py-20 max-w-3xl">

        <h2 className="text-3xl font-bold mb-6">
          Contact <span className="text-pink-500">Me</span>
        </h2>

        <p className="text-gray-400 mb-6">
          Open to collaborations, internships, or just a tech conversation.
        </p>

        <div className="space-y-4 text-gray-300">

          <p>
            Email:{" "}
            <span className="text-white">lavanyagarg500@gmail.com</span>
          </p>

          <p>
            GitHub:{" "}
            <a
              href="https://github.com/flutebyte"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:underline"
            >
              flutebyte ↗
            </a>
          </p>

          <p>
            LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/lavanya-garg-89ab842bb/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:underline"
            >
              Lavanya Garg ↗
            </a>
          </p>

        </div>
      </div>

    </div>
  );
};

export default Home;