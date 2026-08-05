function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/jhoiiomr/image/upload/v1785514785/hero.jpg_eey85b.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/50"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="max-w-5xl text-center text-white">

          <span className="inline-block bg-yellow-400 text-black px-5 py-2 rounded-full font-bold mb-6">
            ❤️ Welcome to Sonnet Orphanage
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Every Child Deserves
            <br />
            <span className="text-yellow-400">
              Love, Care & Hope
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-gray-200 leading-relaxed max-w-3xl mx-auto">
            We provide vulnerable children with a safe home, quality education,
            healthcare, nutritious meals, emotional support, and opportunities
            to build a brighter future.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

            <a
              href="#donate"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-4 rounded-xl shadow-xl transition duration-300"
            >
              ❤️ Donate Now
            </a>

            <a
              href="#volunteer"
              className="border-2 border-white hover:bg-white hover:text-blue-700 text-white font-bold px-8 py-4 rounded-xl transition duration-300"
            >
              🤝 Become a Volunteer
            </a>

          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-8 mt-20 text-center">

            <div>
              <h2 className="text-4xl font-bold text-yellow-400">
                100+
              </h2>
              <p className="mt-2 text-gray-200">
                Children Supported
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-yellow-400">
                50+
              </h2>
              <p className="mt-2 text-gray-200">
                Volunteers
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-yellow-400">
                10+
              </h2>
              <p className="mt-2 text-gray-200">
                Years of Service
              </p>
            </div>

          </div>

          {/* Scroll Indicator */}
          <div className="mt-16 animate-bounce text-4xl">
            ⬇️
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
