import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const About = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    if (openSection === section) {
      setOpenSection(null);
    } else {
      setOpenSection(section);
    }
  };

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 md:px-10 overflow-hidden">
      {/* Main Container */}
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="text-cyan-400 tracking-[0.25em] uppercase mb-3 text-sm">
            Get To Know Me
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h1>
        </div>

        <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 shadow-xl hover:border-cyan-400/20 transition duration-300">
          <h2 className="text-2xl font-bold mb-3">
            Hi, This is Taufeeq Sameer
          </h2>

          <p className="text-gray-400 text-base leading-relaxed">
            A undergraduate student studying at CVR College of Engineering inthe
            field of CSE ({" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}
              Cybersecurity{" "}
            </span>
            ). Passionate about building responsive and modern web applications
            with strong SEO practices. Currently learning about{" "}
            <span className="bg-gradient-to-r from-red-300 to-orange-500 bg-clip-text text-transparent">
              Rust
            </span>{" "}
            development, operating systems, and high-performance web API
            services.
          </p>
        </div>

        <div className="space-y-4">
          <div
            className={`rounded-2xl border bg-white/5 backdrop-blur-lg overflow-hidden transition duration-300
            ${
              openSection === "journey"
                ? "border-cyan-400/40"
                : "border-white/10 hover:border-cyan-400/30"
            }`}
          >
            <button
              onClick={() => toggleSection("journey")}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <h2 className="text-xl font-semibold">My Journey</h2>

              <ChevronDown
                className={`transition-all duration-500 ${
                  openSection === "journey" ? "rotate-180 text-cyan-400" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-500 ease-in-out ${
                openSection === "journey"
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-gray-400 leading-relaxed text-base">
                  <p>
                    While i was in my high School years, I was curious how these
                    websites, apps of desktops and mobile work. I knew it was
                    not just some magical thing as my brother is a software
                    engineer. He said there is a lot of depth in this things.
                    <br />
                    <br />
                    When i entered college, I learnt about essentials of the
                    computer. Like the internal organisation, what is the
                    motherboard, CMOS, CPU. And i knew it was just a tip of
                    iceberg.
                    <br />
                    <br />
                    Now forth forward, here i'm building projects and winning
                    ideathons and hackathons
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`rounded-2xl border bg-white/5 backdrop-blur-lg overflow-hidden transition duration-300
            ${
              openSection === "learning"
                ? "border-cyan-400/40"
                : "border-white/10 hover:border-cyan-400/30"
            }`}
          >
            <button
              onClick={() => toggleSection("learning")}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <h2 className="text-xl font-semibold">What I'm Learning</h2>

              <ChevronDown
                className={`transition-all duration-500 ${
                  openSection === "learning" ? "rotate-180 text-cyan-400" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-500 ease-in-out ${
                openSection === "learning"
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-gray-400 leading-relaxed text-base">
                  Currently exploring modern frontend development using React,
                  while also learning backend technologies and scalable web
                  architectures. Deeply interested in cybersecurity concepts
                  such as web application security, Linux environments,
                  networking, and ethical hacking fundamentals through practical
                  learning platforms and hands-on experimentation. Alongside web
                  development, currently learning{" "}
                  <span className="bg-gradient-to-r from-red-300 to-orange-500 bg-clip-text text-transparent">
                    Rust
                  </span>{" "}
                  programming with a focus on operating systems,
                  performance-oriented applications, memory safety, and backend
                  API services.
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3 */}
          <div
            className={`rounded-2xl border bg-white/5 backdrop-blur-lg overflow-hidden transition duration-300
            ${
              openSection === "goals"
                ? "border-cyan-400/40"
                : "border-white/10 hover:border-cyan-400/30"
            }`}
          >
            <button
              onClick={() => toggleSection("goals")}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <h2 className="text-xl font-semibold">Future Goals</h2>

              <ChevronDown
                className={`transition-all duration-500 ${
                  openSection === "goals" ? "rotate-180 text-cyan-400" : ""
                }`}
              />
            </button>

            {/* Animated Content */}
            <div
              className={`grid transition-all duration-500 ease-in-out ${
                openSection === "goals"
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-gray-400 leading-relaxed text-base">
                  {/* TODO */}
                  My goal is to build impactful and meaningful projects in the
                  fields of cybersecurity, robotics, and full stack development
                  while continuously improving my problem-solving and software
                  engineering skills. I aim to work on technologies that solve
                  real-world problems, explore low-level systems and security
                  concepts, and contribute to projects that combine innovation,
                  performance, and user experience. In the long run, I want to
                  become a skilled developer capable of building scalable
                  applications, intelligent systems, and security-focused
                  solutions while constantly learning and adapting to new
                  technologies.
                  <br /> 
                  <br /> 
                   <span className="bg-gradient-to-r from-red-300 to-purple-100 bg-clip-text text-transparent">PS :</span>Lastly I want be a developer who controls a whole product managing everything like managing the database,
                  the cybersecurity technicalities, memory management with my small team (delusional thoughts xD)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
