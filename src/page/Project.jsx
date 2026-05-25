import React from "react";

const Projects = () => {
  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 md:px-10">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 tracking-[0.25em] uppercase mb-3 text-sm">
            My Work
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* PROJECT 1 */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg overflow-hidden transition duration-500 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="h-56 overflow-hidden">
              <img
                src="/realrobot.png"
                alt="Project 1"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">Service Robot</h2>

              <p className="text-gray-400 leading-relaxed mb-6">
                A smart service robot system designed to automate task delivery
                inside a college environment. The application allows users to
                assign delivery tasks, track robot orders, and monitor
                navigation in real time through an interactive map interface.
                Built using Flutter for cross-platform mobile development and
                Supabase for backend/database management, with deployment and
                hosting handled through Vercel. The project focuses on creating
                an efficient and user-friendly robotic assistance system for
                smart environments.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Flutter
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Supabase
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  PostgreSQL
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Google Maps API
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Railway Deployment
                </span>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://github.com/TaufiqSameer/service-bot-app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 transition duration-300 hover:bg-cyan-400 hover:text-black"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* PROJECT 2 */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg overflow-hidden transition duration-500 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="h-56 overflow-hidden">
              <img
                src="/dashboard.png"
                alt="Service robot"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">NetScope</h2>

              <p className="text-gray-400 leading-relaxed mb-6">
                Built a cybersecurity-focused packet analysis dashboard capable
                of capturing and monitoring real-time network traffic.
                Implemented live packet streaming, protocol analysis, bandwidth
                monitoring, and interactive traffic visualization using React,
                Node.js, Socket.IO, and Python Scapy.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Python Scripting
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Socket.IO
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Node.js
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  React.js
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Tailwind CSS
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  TypeScript
                </span>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://github.com/TaufiqSameer/packet_sniffer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 transition duration-300 hover:bg-cyan-400 hover:text-black"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* PROJECT 3 */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg overflow-hidden transition duration-500 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="h-56 overflow-hidden">
              <img
                src="/maps.png"
                alt="Packet Sniffer"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">
                Resource
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  IQ
                </span>
              </h2>

              <p className="text-gray-400 leading-relaxed mb-6">
                ResourceIQ is an AI-powered disaster resource allocation
                platform developed for a solution challenge. It analyzes crisis
                reports using Gemini AI, identifies high-risk zones, and
                recommends optimal volunteer/resource redistribution in real
                time through an interactive map dashboard powered by Google Maps
                APIs. Built with React, TypeScript, Firebase, and Vercel, the
                platform demonstrates how AI can support faster and smarter
                humanitarian response systems.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Vercel Serverless Functions
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  REST APIs
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Leaflet Maps
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Firebase Authentication
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Gemini API
                </span>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://github.com/TaufiqSameer/Solution_Challenge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 transition duration-300 hover:bg-cyan-400 hover:text-black"
                >
                  GitHub
                </a>

                <a
                  href="https://youtu.be/A4GwkvyElmg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-xl bg-cyan-500 text-black font-semibold transition duration-300 hover:bg-cyan-400"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* PROJECT 4 */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg overflow-hidden transition duration-500 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="h-56 overflow-hidden">
              <img
                src="/vpn.png"
                alt="VPN Analyzer"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">
                <span className="bg-gradient-to-r from-cyan-200 to-purple-500 bg-clip-text text-transparent">
                  VPN
                </span>
                -Based Network Traffic Analyzer
              </h2>

              <p className="text-gray-400 leading-relaxed mb-6">
                Developed a secure network traffic analysis system using a
                self-configured WireGuard VPN, Wireshark, and Python-based
                packet analysis. The project demonstrates the difference between
                encrypted and unencrypted communication by capturing and
                analyzing real-time network packets in controlled environments.
                Implemented automated packet inspection and logging using Scapy
                to extract useful metadata such as IP addresses, protocols, and
                request details.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  WireGuard
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Wireshark
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  TCP/IP Networking
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Python
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Kali Linux
                </span>
              </div>
            </div>
          </div>

          {/* PROJECT 5 */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg overflow-hidden transition duration-500 hover:border-cyan-400/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10">
            <div className="h-56 overflow-hidden">
              <img
                src="/rust.png"
                alt="Rust Project"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3">
                <span className="bg-gradient-to-r from-cyan-200 to-orange-500 bg-clip-text text-transparent">
                  RustSearch
                </span>{" "}
                CLI
              </h2>

              <p className="text-gray-400 leading-relaxed mb-6">
                Built a command-line text search utility in Rust inspired by the
                Unix grep tool. Implemented efficient file reading and pattern
                matching using iterators and string processing. Added
                configurable case-insensitive search functionality through
                environment variables. Applied Rust concepts such as ownership,
                borrowing, lifetimes, and error handling with Result. Designed
                the project to provide fast and reliable text searching through
                a clean CLI interface.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Rust
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Cargo
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  CLI Development
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  File I/O
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Environment Variables
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Pattern Matching
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Iterators
                </span>

                <span className="px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm">
                  Error Handling
                </span>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://github.com/TaufiqSameer/greping"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 transition duration-300 hover:bg-cyan-400 hover:text-black"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
