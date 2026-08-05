function Impact() {
  const stats = [
    {
      number: "250+",
      title: "Children Supported",
      icon: "👧",
    },
    {
      number: "80+",
      title: "Dedicated Volunteers",
      icon: "🤝",
    },
    {
      number: "15+",
      title: "Years of Service",
      icon: "🏡",
    },
    {
      number: "1000+",
      title: "Meals Served Weekly",
      icon: "🍽️",
    },
  ];

  return (
    <section id="impact" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Our Impact
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          Every contribution from our donors, volunteers, and partners helps us
          provide a brighter future for vulnerable children.
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-14">

          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <div className="text-6xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-5xl font-bold text-blue-700">
                {item.number}
              </h3>

              <p className="mt-4 text-gray-600 text-lg font-semibold">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Impact;
