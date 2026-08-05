import { useState } from "react";

function Volunteer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    skills: "",
    availability: "",
    reason: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitVolunteer = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/volunteers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("🎉 Volunteer application submitted successfully!");

        setFormData({
          name: "",
          email: "",
          phone: "",
          age: "",
          skills: "",
          availability: "",
          reason: "",
        });
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server Error");
    }
  };

  return (
    <section id="volunteer" className="py-20 bg-gray-100">
      <div className="max-w-5xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Become a Volunteer
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          Join our dedicated team of volunteers and help create a better future
          for children at Sonnet Orphanage.
        </p>

        <form
          onSubmit={submitVolunteer}
          className="bg-white mt-12 p-10 rounded-2xl shadow-xl"
        >

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block font-semibold mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Age
              </label>

              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter your age"
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Skills / Profession
              </label>

              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Teaching, Nursing, IT..."
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Availability
              </label>

              <select
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              >
                <option value="">Select availability</option>
                <option>Weekdays</option>
                <option>Weekends</option>
                <option>Full Time</option>
                <option>Part Time</option>
              </select>
            </div>

          </div>

          <div className="mt-6">

            <label className="block font-semibold mb-2">
              Why do you want to volunteer?
            </label>

            <textarea
              rows="6"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Tell us why you'd like to join Sonnet Orphanage..."
              required
              className="w-full border border-gray-300 rounded-lg p-3"
            />

          </div>

          <button
            type="submit"
            className="mt-8 bg-blue-700 hover:bg-blue-800 text-white px-10 py-3 rounded-lg font-semibold transition"
          >
            Submit Application
          </button>

        </form>

      </div>
    </section>
  );
}

export default Volunteer;
