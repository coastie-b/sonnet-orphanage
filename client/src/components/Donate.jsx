function Donate() {
  const donationOptions = [
    {
      title: "One-Time Donation",
      amount: "Any Amount",
      description:
        "Your one-time donation helps provide food, clothing, education, and healthcare to children in need.",
    },
    {
      title: "Monthly Support",
      amount: "$25 / Month",
      description:
        "Become a monthly supporter and help us provide continuous care and opportunities for every child.",
    },
    {
      title: "Sponsor a Child",
      amount: "$50 / Month",
      description:
        "Sponsor a child and directly contribute to their education, meals, healthcare, and personal development.",
    },
  ];

  return (
    <section id="donate" className="py-20 bg-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center">
          Make a Difference Today ❤️
        </h2>

        <p className="text-center text-blue-100 mt-4 max-w-3xl mx-auto">
          Every donation helps us provide hope, education, healthcare,
          shelter, and a brighter future for vulnerable children.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          {donationOptions.map((item) => (
            <div
              key={item.title}
              className="bg-white text-gray-800 rounded-2xl p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <h3 className="text-2xl font-bold text-blue-700">
                {item.title}
              </h3>

              <p className="text-3xl font-bold text-yellow-500 mt-4">
                {item.amount}
              </p>

              <p className="mt-4 text-gray-600">
                {item.description}
              </p>

              <a
                href="#contact"
                className="block text-center mt-8 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition"
              >
                Donate Now
              </a>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Donate;
