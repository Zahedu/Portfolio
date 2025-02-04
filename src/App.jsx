import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Home, About, Projects, Contact } from "./pages";

const App = () => {
  return (
    <main className="bg-slate-300/20 h-full">
      <Router>
        {/* Navbar with fixed positioning */}
        <Navbar className="fixed top-0 left-0 w-full z-10" />
        
        {/* Content with margin-top to avoid Navbar overlap */}
        <div className="pt-[60px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route path="contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>
    </main>
  );
};

export default App;
