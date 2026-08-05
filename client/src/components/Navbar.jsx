import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          🏡 Sonnet Orphanage
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 font-semibold items-center">

          <li>
            <a href="#home" className="hover:text-yellow-300">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-yellow-300">
              About
            </a>
          </li>

          <li>
            <a href="#programs" className="hover:text-yellow-300">
              Programs
            </a>
          </li>

          <li>
            <a href="#gallery" className="hover:text-yellow-300">
              Gallery
            </a>
          </li>

          <li>
            <a href="#volunteer" className="hover:text-yellow-300">
              Volunteer
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-yellow-300">
              Contact
            </a>
          </li>

          {/* Donate Button */}
          <li>
            <Link
              to="/donate"
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 px-5 py-2 rounded-lg font-bold transition"
            >
              ❤️ Donate
            </Link>
          </li>

        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
