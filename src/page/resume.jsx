import React from "react";

const Resume = () => {
  return (
    <section className="min-h-screen bg-black pt-24 px-6 md:px-10">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-8 text-center">

          <h1 className="text-4xl md:text-5xl font-bold text-white">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Resume
            </span>
          </h1>

        </div>

        {/* PDF Viewer */}
        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">

          <iframe
            src="/resume.pdf"
            title="Resume"
            className="w-full h-[85vh]"
          ></iframe>

        </div>

      </div>

    </section>
  );
};

export default Resume;