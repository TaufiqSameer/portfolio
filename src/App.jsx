import Navbar from "./components/Navbar";
import Hero from "./page/Hero";
import About from "./page/About";
import Contact from "./page/Contact";
import Achievement from "./page/Achievement"
import Resume from "./page/resume";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Projects from "./page/Project";

function App() {
  return (
    <BrowserRouter>

      <div className="bg-black min-h-screen text-white">

        <Navbar />

        <Routes>

          {/* Home */}
          <Route path="/" element={<Hero />} />

          {/* About */}
          <Route path="/about" element={<About />} />

          <Route path="/achievement" element={<Achievement />} />
          <Route path="/project" element={<Projects />} />
          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
          

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;