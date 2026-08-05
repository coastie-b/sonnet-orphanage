import { useEffect, useState } from "react";

function Gallery() {
  const defaultGallery = [
    {
      id: "default-1",
      image:
        "https://res.cloudinary.com/jhoiiomr/image/upload/v1785510896/education.jpg_ll2mrz.jpg",
      title: "Education",
      description:
        "Children learning in a safe and supportive classroom environment.",
    },
    {
      id: "default-2",
      image:
        "https://res.cloudinary.com/jhoiiomr/image/upload/v1785510927/meals.jpg_friry6.jpg",
      title: "Healthy Meals",
      description:
        "Nutritious meals served daily to help children grow healthy.",
    },
    {
      id: "default-3",
      image:
        "https://res.cloudinary.com/jhoiiomr/image/upload/v1785510939/playground.jpg_mlooqn.jpg",
      title: "Play & Recreation",
      description:
        "Play encourages confidence, creativity, and friendships.",
    },
    {
      id: "default-4",
      image:
        "https://res.cloudinary.com/jhoiiomr/image/upload/v1785510957/volunteers.jpg_a499qz.jpg",
      title: "Our Volunteers",
      description:
        "Dedicated volunteers bring hope, care, and encouragement.",
    },
    {
      id: "default-5",
      image:
        "https://res.cloudinary.com/jhoiiomr/image/upload/v1785511222/healthcare.jpg_zlivbq.jpg",
      title: "Healthcare",
      description:
        "Regular medical checkups keep every child healthy and safe.",
    },
    {
      id: "default-6",
      image:
        "https://res.cloudinary.com/jhoiiomr/image/upload/v1785510910/home.jpg_t5cwog.jpg",
      title: "A Safe Home",
      description:
        "A secure, loving home where every child feels valued and protected.",
    },
  ];

  const [gallery, setGallery] = useState(defaultGallery);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/gallery");
      const data = await res.json();

      if (data.success && data.data.length > 0) {
        const uploadedImages = data.data.map((item) => ({
          id: item._id,
          image: item.image,
          title: item.title,
          description: item.category || "Gallery Image",
        }));

        setGallery([...defaultGallery, ...uploadedImages]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Our Gallery
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          Explore moments of learning, care, joy, and hope shared every day at
          Sonnet Orphanage.
        </p>

        {loading ? (
          <div className="text-center mt-10 text-xl text-gray-500">
            Loading Gallery...
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {gallery.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover hover:scale-105 transition duration-500"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-blue-700">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Gallery;
