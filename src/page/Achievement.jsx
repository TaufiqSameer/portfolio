import React from "react";

const Achievements = () => {
  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 md:px-10">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-[0.25em] uppercase mb-3 text-sm">
            Highlights
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            Achievements &{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Milestones
            </span>
          </h1>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            {/* TODO */}
            Some of the milestones and events where I had the opportunity to
            showcase my ideas, teamwork, and technical skills through
            innovation-focused competitions.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* CARD 1 */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg overflow-hidden transition duration-500 hover:border-yellow-400/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/10">
            {/* Certificate Image */}
            <a href="/codenyx.jpeg" target="_blank" rel="noopener noreferrer">
              {/* TODO: Add Certificate Image */}
              <div className="h-60 overflow-hidden">
                <img
                  src="/codenyx.jpeg"
                  alt="Hackathon Certificate"
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            </a>

            {/* Content */}
            <div className="p-6">
              {/* Title */}
              <h2 className="text-3xl font-bold mb-3">
                {/* TODO */}
                Hackathon Winner
              </h2>

              {/* Subtitle */}
              <p className="text-yellow-400 mb-5">
                {/* TODO */}
                Education Equity & Learning Support
              </p>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-6">
                {/* TODO */}
                Developed an AI-powered educational support platform for the
                Education Equity & Learning Support problem statement, focused
                on improving student learning experiences through smart academic
                assistance and accessibility features. The application included
                AI-assisted doubt support, attendance management, answer sheet
                scanning and evaluation, personalized subject guidance, and
                learning assistance to help students identify mistakes and
                improve performance.
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3 mb-8">
                {/* TODO */}
                <span className="px-4 py-1 rounded-full bg-yellow-500/10 border border-yellow-400/20 text-yellow-400 text-sm">
                  Gemini AI
                </span>

                <span className="px-4 py-1 rounded-full bg-yellow-500/10 border border-yellow-400/20 text-yellow-400 text-sm">
                  MongoDB
                </span>

                <span className="px-4 py-1 rounded-full bg-yellow-500/10 border border-yellow-400/20 text-yellow-400 text-sm">
                  Multer
                </span>
                <span className="px-4 py-1 rounded-full bg-yellow-500/10 border border-yellow-400/20 text-yellow-400 text-sm">
                  Firebase(Messaging)
                </span>
              </div>

              {/* Button */}
              <a
                href="https://learn-sync-lake.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2 rounded-xl border border-yellow-400 text-yellow-400 transition duration-300 hover:bg-yellow-400 hover:text-black"
              >
                Link
              </a>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg overflow-hidden transition duration-500 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10">
            {/* Certificate Image */}
            <a
              href="/lol.png"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* TODO: Add Certificate Image */}
              <div className="h-60 overflow-hidden">
                <img
                  src="/lol.png"
                  alt="Ideathon Certificate"
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            </a>

            {/* Content */}
            <div className="p-6">
              {/* Title */}
              <h2 className="text-3xl font-bold mb-3">
                {/* TODO */}
                Ideathon Finalist
              </h2>

              {/* Subtitle */}
              <p className="text-cyan-400 mb-5">
                {/* TODO */}
                Low Income Population Support System
              </p>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-6">
                {/* TODO */}
                Developed a platform focused on helping low-income populations
                discover relevant government welfare schemes through a
                simplified and user-friendly process. The platform asked users a
                few basic questions such as age, category, annual income, and
                state, then intelligently filtered and recommended suitable
                government schemes before redirecting users to the official
                resources for further access and application.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                {/* TODO */}
                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Filtering system
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Government Schemes
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  User-Centered Design
                </span>
              </div>

              {/* Button */}
              <a
                href="/lol.png"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 transition duration-300 hover:bg-cyan-400 hover:text-black"
              >
                View Certificate
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
