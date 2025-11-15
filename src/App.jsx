import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import Gallery from "./pages/Gallery.jsx"
import CategoryPage from "./pages/CategoryPage.jsx"
import Contact from "./pages/Contact.jsx"

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0b0b0b] text-white font-sans">
        {/* 🖤 Sticky Navbar */}
        <Navbar />

        {/* 🪶 Page Routing Section */}
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:type" element={<CategoryPage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* 🌸 Elegant Footer */}
        <footer className="text-center py-10 text-sm border-t border-white/10 bg-[#000000]/70 backdrop-blur-sm">
          <p className="text-gold font-serif tracking-wide text-lg">
            © {new Date().getFullYear()} Savi’s Boutique
          </p>
          <p className="text-cream/60 text-xs mt-1">
            Designed with elegance by <span className="text-gold">Janhavi Diyewar</span>
          </p>
          <p className="text-[11px] text-cream/50 mt-2">
            Luxury • Couture • Bespoke
          </p>
        </footer>
      </div>
    </Router>
  )
}
