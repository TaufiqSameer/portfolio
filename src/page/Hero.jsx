import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 md:px-16 overflow-hidden">
      {/* Main Container */}
      <div className="max-w-7xl w-full flex flex-col-reverse md:flex-row items-center justify-between gap-16">
        {/* LEFT SIDE */}
        <div className="flex-1 text-center md:text-left">
          {/* Small Intro */}
          <p className="text-cyan-400 text-lg mb-4 tracking-widest animate-pulse">
            {/* TODO: Add small intro text */}A guy who loves building things.
          </p>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {/* TODO: Add your name */}
              Mohammad Taufeeq Sameer
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-2xl md:text-3xl text-gray-300 font-semibold mb-6">
            {/* TODO: Add role */}
            Cybersecurity Enthusiast & Full Stack Developer(MERN) Rust Developer
            and Competitive programmer
          </h2>

          {/* Description */}
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-10">
            {/* TODO: Add description */}I build modern web applications,
            security-focused projects, and intelligent systems with clean UI and
            smooth user experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-5">
            {/* Primary Button */}
            <button className="px-8 py-3 rounded-2xl bg-cyan-500 text-black font-semibold transition duration-300 hover:bg-cyan-400 hover:scale-105 shadow-lg shadow-cyan-500/20">
              {/* TODO: Change button text */}
              View Projects
            </button>

            {/* Secondary Button */}
            <button className="px-8 py-3 rounded-2xl border border-cyan-400 text-cyan-400 font-semibold transition duration-300 hover:bg-cyan-400 hover:text-black hover:scale-105">
              {/* TODO: Change button text */}
              Contact Me
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 flex items-center justify-center relative">
          {/* Glow Effect */}
          <div className="absolute w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

          {/* Main Card */}
          <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px] rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg flex items-center justify-center shadow-2xl">
            {/* TODO: Replace with image / illustration / animation */}
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full"></div>

              {/* Image */}
              <img
                src="/sameer2.jpeg"
                alt="Image of Taufeeq Sameer"
                className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-3xl border border-cyan-400/20 shadow-2xl shadow-cyan-500/20 hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
