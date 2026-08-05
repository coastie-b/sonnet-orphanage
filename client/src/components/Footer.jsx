function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-4 gap-10">

        {/* Logo & About */}
        <div>
          <h2 className="text-3xl font-bold text-yellow-400">
            🏡 Sonnet Orphanage
          </h2>

          <p className="mt-4 text-gray-300 leading-7">
            We are committed to providing vulnerable children with
            love, education, healthcare, shelter, and hope for a
            brighter future.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li>
              <a href="#home" className="hover:text-yellow-400">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-yellow-400">
                About
              </a>
            </li>

            <li>
              <a href="#programs" className="hover:text-yellow-400">
                Programs
              </a>
            </li>

            <li>
              <a href="#donate" className="hover:text-yellow-400">
                Donate
              </a>
            </li>

            <li>
              <a href="#volunteer" className="hover:text-yellow-400">
                Volunteer
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-yellow-400">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold mb-5">
            Contact
          </h3>

          <div className="space-y-3 text-gray-300">
            <p>📍 Nairobi, Kenya</p>
            <p>📞 +254 712 345 678</p>
            <p>📧 info@sonnetorphanage.org</p>

            <a
              href="https://wa.me/254712345678"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold mt-3"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-bold mb-5">
            Follow Us
          </h3>

          <div className="space-y-3">

            <a
              href="#"
              className="block hover:text-yellow-400"
            >
              📘 Facebook
            </a>

            <a
              href="#"
              className="block hover:text-yellow-400"
            >
              📸 Instagram
            </a>

            <a
              href="#"
              className="block hover:text-yellow-400"
            >
              🐦 X (Twitter)
            </a>

            <a
              href="#"
              className="block hover:text-yellow-400"
            >
              ▶ YouTube
            </a>

          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400">
        © {new Date().getFullYear()} Sonnet Orphanage. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
