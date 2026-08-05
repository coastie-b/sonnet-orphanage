function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <img
            src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=700"
            alt="About Sonnet Orphanage"
            className="rounded-3xl shadow-xl"
          />
        </div>

        <div>

          <h2 className="text-4xl font-bold text-blue-700">
            About Sonnet Orphanage
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            Sonnet Orphanage is dedicated to providing a safe, loving,
            and nurturing environment for vulnerable children.
            We believe every child deserves access to quality education,
            healthcare, nutritious meals, and opportunities to build
            a brighter future.
          </p>

          <p className="mt-6 text-gray-600 leading-8">
            Through the support of generous donors, volunteers,
            and community partners, we continue to transform lives
            by offering hope, care, and opportunities that empower
            children to reach their full potential.
          </p>

          <div className="mt-8">
            <a
              href="#donate"
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Support Our Mission
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutSection;
