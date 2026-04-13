import React from "react";

const About = () => {
  return (
    <div className="min-h-screen px-10 py-16 bg-[#0a0a0a]">

      {/* Heading */}
      <h1 className="text-4xl font-bold mb-10">
        About <span className="text-pink-500">Me</span>
      </h1>

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* 🔥 Identity line (THIS WAS MISSING) */}
          <div className="text-xl text-white font-medium">
            I build systems that <span className="text-pink-500">work</span>, not just run.
          </div>

          <p className="text-gray-300 leading-relaxed">
            I'm a <span className="text-pink-500">backend-focused developer</span> 
            who enjoys building scalable systems and solving real-world problems.
          </p>

          <p className="text-gray-400 leading-relaxed">
            I have hands-on experience working with{" "}
            <span className="text-white">Node.js</span> and{" "}
            <span className="text-white">Django</span>, building RESTful APIs 
            and database-driven applications.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Currently pursuing B.Tech with a GPA of{" "}
            <span className="text-pink-500 font-semibold">9.30</span>.
          </p>

          {/* 🔥 subtle divider */}
          <div className="h-[1px] w-20 bg-pink-500/40"></div>

          <p className="text-gray-400 leading-relaxed">
            I focus on writing clean, efficient code and continuously improving 
            through projects and real-world challenges.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative">

          {/* Glow background */}
          <div className="absolute -inset-1 bg-pink-500/10 blur-2xl rounded-2xl"></div>

          {/* Card */}
          <div className="relative bg-white/[0.04] p-6 rounded-2xl backdrop-blur-md">

            <h2 className="text-2xl text-pink-500 mb-6">Skills</h2>

            <div className="flex flex-wrap gap-3">

              {[
                "C", "C++", "Python", "JavaScript",
                "Node.js", "Express", "Django",
                "MySQL", "Git"
              ].map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-1.5 text-sm rounded-full 
                             bg-white/5 border border-white/10 
                             text-gray-300
                             hover:border-pink-500/50 hover:text-white
                             hover:scale-105 transition"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default About;