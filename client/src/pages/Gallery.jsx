import { useEffect, useState } from "react";

function Gallery() {
  const [images, setImages] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/gallery");
      const data = await res.json();

      if (data.success) {
        setImages(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addImage = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please choose an image.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("title", title);
      formData.append("category", category);
      formData.append("image", image);

      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/gallery", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      alert(data.message);

      if (data.success) {
        setTitle("");
        setCategory("");
        setImage(null);

        document.getElementById("imageInput").value = "";

        fetchImages();
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed.");
    }
  };

  const deleteImage = async (id) => {
    if (!window.confirm("Delete this image?")) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `https://sonnet-orphanage-1.onrender.com/api/gallery/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      alert(data.message);

      if (data.success) {
        fetchImages();
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed.");
    }
  };

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        Gallery Management
      </h1>

      <form
        onSubmit={addImage}
        className="bg-white p-6 rounded-xl shadow-lg mb-10"
      >

        <input
          type="text"
          placeholder="Image Title"
          className="w-full border p-3 rounded-lg mb-4"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          className="w-full border p-3 rounded-lg mb-4"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          id="imageInput"
          type="file"
          accept="image/*"
          className="w-full border p-3 rounded-lg mb-6"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />

        <button
          className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg"
        >
          Upload Image
        </button>

      </form>

      <div className="grid md:grid-cols-3 gap-6">

        {images.map((img) => (

          <div
            key={img._id}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >

            <img
              src={img.image}
              alt={img.title}
              className="h-56 w-full object-cover"
            />

            <div className="p-5">

              <h2 className="text-xl font-bold">
                {img.title}
              </h2>

              <p className="text-gray-500 mt-2">
                {img.category}
              </p>

              <button
                onClick={() => deleteImage(img._id)}
                className="mt-5 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Gallery;
