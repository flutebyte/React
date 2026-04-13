import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Project";

const App = () => {
  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] text-white">
      <BrowserRouter>
        
        {/* NAVBAR */}
        <nav className="w-full px-10 py-5 flex justify-between items-center bg-black/60 backdrop-blur-md border-b border-pink-500/10">

          <h2 className="text-pink-500 font-bold text-lg tracking-wide">
            Lavanya Garg
          </h2>

          <div className="flex gap-8 text-gray-300 font-medium">
            <Link to="/" className="hover:text-pink-500 transition">Home</Link>
            <Link to="/about" className="hover:text-pink-500 transition">About</Link>
            <Link to="/projects" className="hover:text-pink-500 transition">Projects</Link>
          </div>

        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
};

export default App;