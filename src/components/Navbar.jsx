import { NavLink } from "react-router-dom"

const linkBase = "px-4 py-2 text-sm tracking-wide uppercase"
const active = "text-gold"
const idle = "text-cream/80 hover:text-gold transition"

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-bg/70 border-b border-white/10">
      <div className="container-narrow flex items-center justify-between h-16">
        <div className="font-serif text-2xl tracking-wide">Savi’s Boutique</div>
        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={({isActive}) => `${linkBase} ${isActive ? active : idle}`}>Home</NavLink>
          <NavLink to="/about" className={({isActive}) => `${linkBase} ${isActive ? active : idle}`}>About Us</NavLink>
          <NavLink to="/gallery" className={({isActive}) => `${linkBase} ${isActive ? active : idle}`}>Gallery</NavLink>
          <NavLink to="/contact" className={({isActive}) => `${linkBase} ${isActive ? active : idle}`}>Contact Us</NavLink>
        </nav>
      </div>
    </header>
  )
}
