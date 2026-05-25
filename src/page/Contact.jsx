import React, { useState } from "react";

import { FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { MdEmail } from "react-icons/md";
import { IoSend } from "react-icons/io5";

const Contact = () => {
  /* Form State */
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  /* Status Message */

  /* Handle Input Change */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* Handle Form Submit */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("https://formspree.io/f/xredbgey", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      toast.success("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } else {
      toast.error("Something went wrong!");
    }
  };

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6 md:px-10">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 tracking-[0.25em] uppercase mb-3 text-sm">
            Get In Touch
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            Contact{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h1>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* LEFT SIDE */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-8 shadow-xl hover:border-cyan-400/20 transition duration-300">
            <h2 className="text-2xl font-bold mb-5">Let's Connect</h2>

            <p className="text-gray-400 leading-relaxed mb-8">
              Feel free to reach out for collaborations, projects, internships,
              or just a tech discussion. I'm always open to learning and
              building interesting things.
            </p>

            {/* Contact Items */}
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/20">
                  <MdEmail className="text-cyan-400 text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold">Email</h3>

                  <a
                    href="mailto:sameertaufiq63@gmail.com"
                    className="text-gray-400 text-sm hover:text-cyan-400 transition duration-300"
                  >
                    sameertaufiq63@gmail.com
                  </a>
                </div>
              </div>

              {/* Github */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/20">
                  <FaGithub className="text-cyan-400 text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold">GitHub</h3>

                  <a
                    href="https://github.com/TaufiqSameer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 text-sm hover:text-cyan-400 transition duration-300"
                  >
                    github.com/TaufiqSameer
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/20">
                  <FaLinkedin className="text-cyan-400 text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold">LinkedIn</h3>

                  <a
                    href="https://linkedin.com/in/taufeeqsameer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 text-sm hover:text-cyan-400 transition duration-300"
                  >
                    linkedin.com/in/taufeeqsameer
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/20">
                  <FaMapMarkerAlt className="text-cyan-400 text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold">Location</h3>

                  <p className="text-gray-400 text-sm">Hyderabad, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-8 shadow-xl hover:border-cyan-400/20 transition duration-300">
            <h2 className="text-2xl font-bold mb-6">Send Message</h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 transition duration-300"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 transition duration-300"
                />
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Your Message"
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 transition duration-300 resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-cyan-500 text-black font-semibold transition duration-300 hover:bg-cyan-400 hover:scale-[1.02] shadow-lg shadow-cyan-500/20"
              >
                <IoSend size={18} />
                Send Message
              </button>

              {/* Status Message */}
            </form>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </section>
  );
};

export default Contact;
