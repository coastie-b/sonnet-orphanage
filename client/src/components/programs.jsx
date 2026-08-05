function Programs() {
  const programs = [
    {
      icon: "📚",
      title: "Education",
      description:
        "We provide quality education, school supplies, and academic support to help every child reach their full potential.",
    },
    {
      icon: "🏥",
      title: "Healthcare",
      description:
        "Children receive regular medical checkups, nutritious meals, vaccinations, and healthcare support.",
    },
    {
      icon: "🏡",
      title: "Shelter",
      description:
        "We offer a safe, loving, and secure home where every child is protected, valued, and cared for.",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Our Programs
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          We focus on providing children with the essential support they need
          to grow, learn, and thrive in a safe environment.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {programs.map((program) => (
            <div
              key={program.title}
              className="bg-gray-100 rounded-2xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <div className="text-6xl">
                {program.icon}
              </div>

              <h3 className="text-2xl font-bold text-blue-700 mt-6">
                {program.title}
              </h3>

              <p className="text-gray-600 mt-4">
                {program.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Programs;
