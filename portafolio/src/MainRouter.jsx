import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import AboutMe from "./Components/AboutMe";
import ProjectsSection from "./Components/ProjectsSection";
import ContactSection from "./Components/ContactSection";
import NotFound from "./Components/NotFound";

const MainRouter = () => {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/projects" element={<ProjectsSection />} />
          <Route path="/projects/list" element={<ProjectsSection />} />
          <Route path="/skills" element={<Navigate to="/#skills" replace />} />
          <Route
            path="/experience"
            element={<Navigate to="/#experience" replace />}
          />
          <Route
            path="/services/list"
            element={<Navigate to="/#skills" replace />}
          />
          <Route path="/contact" element={<ContactSection />} />
          <Route path="/contact/list" element={<ContactSection />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default MainRouter;
