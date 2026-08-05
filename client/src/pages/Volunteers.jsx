import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function Volunteers() {
  const navigate = useNavigate();

  const [volunteers, setVolunteers] = useState([]);
  const [search, setSearch] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const fetchVolunteers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/volunteers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setVolunteers(data.data);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const filteredVolunteers = useMemo(() => {
    return volunteers.filter((volunteer) =>
      (
        volunteer.name +
        " " +
        volunteer.email +
        " " +
        volunteer.skills
      )
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [volunteers, search]);

  const deleteVolunteer = async (id) => {
    if (!window.confirm("Delete this volunteer?")) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `https://sonnet-orphanage-1.onrender.com/api/volunteers/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      alert(data.message);

      fetchVolunteers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="flex justify-between items-center mb-10">

        <div>
          <h1 className="text-4xl font-bold text-green-700">
            Volunteer Applications
          </h1>

          <p className="text-gray-500 mt-2">
            Total Volunteers: {volunteers.length}
          </p>
        </div>

        <div className="space-x-3">

          <button
            onClick={() => navigate("/admin")}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            Contact Messages
          </button>

          <button
            onClick={logout}
            className="bg-red-600 text-white px-5 py-3 rounded-lg"
          >
            Logout
          </button>

        </div>

      </div>

      <input
        type="text"
        placeholder="Search volunteers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-3 mb-8"
      />

      {filteredVolunteers.length === 0 ? (

        <p>No volunteer applications found.</p>

      ) : (

        filteredVolunteers.map((volunteer) => (

          <div
            key={volunteer._id}
            className="bg-white shadow-lg rounded-xl p-6 mb-6"
          >

            <h2 className="text-2xl font-bold">
              👤 {volunteer.name}
            </h2>

            <p className="mt-2">
              📧 {volunteer.email}
            </p>

            <p>
              📱 {volunteer.phone}
            </p>

            <p>
              🎂 Age: {volunteer.age}
            </p>

            <p>
              💼 Skills: {volunteer.skills}
            </p>

            <p>
              📅 Availability: {volunteer.availability}
            </p>

            <p className="mt-4">
              💬 {volunteer.reason}
            </p>

            <p className="mt-4 text-blue-700 font-semibold">
              Status: {volunteer.status}
            </p>

            <p className="text-gray-400 mt-2">
              {new Date(volunteer.createdAt).toLocaleString()}
            </p>

            <button
              onClick={() => deleteVolunteer(volunteer._id)}
              className="mt-5 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
            >
              🗑 Delete
            </button>

          </div>

        ))

      )}

    </div>
  );
}

export default Volunteers;
