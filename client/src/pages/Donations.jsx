import { useEffect, useMemo, useState } from "react";

function Donations() {
  const [donations, setDonations] = useState([]);
  const [search, setSearch] = useState("");

  const fetchDonations = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/donations", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setDonations(data.data);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load donations.");
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const filteredDonations = useMemo(() => {
    return donations.filter((donation) =>
      (
        donation.name +
        " " +
        donation.email +
        " " +
        donation.phone +
        " " +
        (donation.message || "")
      )
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [donations, search]);

  const deleteDonation = async (id) => {
    if (!window.confirm("Delete this donation?")) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `https://sonnet-orphanage-1.onrender.com/api/donations/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      alert(data.message);

      fetchDonations();
    } catch (err) {
      console.error(err);
      alert("Delete failed.");
    }
  };

  const totalAmount = donations.reduce(
    (sum, donation) => sum + Number(donation.amount || 0),
    0
  );

  const todayDonations = donations.filter(
    (donation) =>
      new Date(donation.createdAt).toDateString() ===
      new Date().toDateString()
  ).length;

  return (
    <div>

      {/* Header */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-yellow-600">
          💰 Donations
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all donations received from the website.
        </p>

      </div>

      {/* Dashboard Cards */}

      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="bg-yellow-500 text-white rounded-xl p-6 shadow-lg">

          <p>Total Donations</p>

          <h2 className="text-5xl font-bold mt-4">
            {donations.length}
          </h2>

        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow-lg">

          <p>Total Amount</p>

          <h2 className="text-4xl font-bold mt-4">
            KES {totalAmount.toLocaleString()}
          </h2>

        </div>

        <div className="bg-blue-700 text-white rounded-xl p-6 shadow-lg">

          <p>Today's Donations</p>

          <h2 className="text-5xl font-bold mt-4">
            {todayDonations}
          </h2>

        </div>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="Search donor..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-4 mb-8"
      />

      {/* Donation List */}

      {filteredDonations.length === 0 ? (

        <p className="text-gray-600">
          No donations found.
        </p>

      ) : (

        filteredDonations.map((donation) => (

          <div
            key={donation._id}
            className="bg-white rounded-xl shadow-lg p-6 mb-6"
          >

            <h2 className="text-2xl font-bold">
              👤 {donation.name}
            </h2>

            <p className="mt-2">
              📧 {donation.email}
            </p>

            <p>
              📱 {donation.phone}
            </p>

            <p className="mt-3 text-green-700 text-2xl font-bold">
              💰 KES {Number(donation.amount).toLocaleString()}
            </p>

            {donation.message && (
              <p className="mt-4">
                💬 {donation.message}
              </p>
            )}

            <p className="text-gray-400 mt-4">
              🕒 {new Date(donation.createdAt).toLocaleString()}
            </p>

            <button
              onClick={() => deleteDonation(donation._id)}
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

export default Donations;
