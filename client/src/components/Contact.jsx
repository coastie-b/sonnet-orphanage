import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Sending...");

    try {
      const response = await fetch("https://sonnet-orphanage-1.onrender.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("✅ Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("❌ Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      setStatus("❌ Server error.");
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Contact Us
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          We'd love to hear from you. Reach out to us with any questions,
          donations, volunteer inquiries, or partnership opportunities.
        </p>

        <div className="grid md:grid-cols-2 gap-12 mt-14">

          {/* Contact Info */}
          <div className="bg-gray-100 p-8 rounded-2xl shadow-lg">

            <h3 className="text-2xl font-bold text-blue-700 mb-6">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div>
                <h4 className="font-bold text-lg">📍 Address</h4>
                <p className="text-gray-600">
                  Sonnet Orphanage <br />
                  Nairobi, Kenya
                </p>
              </div>

              <div>
                <h4 className="font-bold text-lg">📞 Phone</h4>
                <p className="text-gray-600">
                  +254 712 345 678
                </p>
              </div>

              <div>
                <h4 className="font-bold text-lg">📧 Email</h4>
                <p className="text-gray-600">
                  info@sonnetorphanage.org
                </p>
              </div>

              <div>
                <h4 className="font-bold text-lg">💬 WhatsApp</h4>

                <a
                  href="https://wa.me/254712345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Chat on WhatsApp
                </a>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-gray-100 p-8 rounded-2xl shadow-lg"
          >

            <div className="mb-5">
              <label className="block font-semibold mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div className="mb-5">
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
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div className="mb-5">
              <label className="block font-semibold mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div className="mb-5">
              <label className="block font-semibold mb-2">
                Message
              </label>

              <textarea
                rows="6"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Send Message
            </button>

            {status && (
              <p className="mt-4 font-semibold">
                {status}
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
