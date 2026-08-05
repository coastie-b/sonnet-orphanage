import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchDashboard() {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setDashboard(data);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold text-blue-700">
          Loading Dashboard...
        </h1>
      </div>
    );
  }

  return (
    <div className="space-y-10">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-blue-700">
          📊 Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back,
          <span className="font-semibold"> sonnet_</span> 👋
        </p>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-blue-600 text-white rounded-xl p-6 shadow-lg">
          <p>Total Messages</p>
          <h2 className="text-5xl font-bold mt-4">
            {dashboard?.totalMessages ?? 0}
          </h2>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow-lg">
          <p>Total Volunteers</p>
          <h2 className="text-5xl font-bold mt-4">
            {dashboard?.totalVolunteers ?? 0}
          </h2>
        </div>

        <div className="bg-yellow-500 text-white rounded-xl p-6 shadow-lg">
          <p>Total Donations</p>
          <h2 className="text-5xl font-bold mt-4">
            {dashboard?.totalDonations ?? 0}
          </h2>
        </div>

        <div className="bg-purple-700 text-white rounded-xl p-6 shadow-lg">
          <p>Total Amount Raised</p>
          <h2 className="text-3xl font-bold mt-4">
            KES {(dashboard?.totalAmount ?? 0).toLocaleString()}
          </h2>
        </div>

      </div>

      {/* Today's Activity */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-bold text-blue-700">
            Today's Messages
          </h3>

          <p className="text-5xl font-bold mt-4">
            {dashboard?.todayMessages ?? 0}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-bold text-green-700">
            Today's Volunteers
          </h3>

          <p className="text-5xl font-bold mt-4">
            {dashboard?.todayVolunteers ?? 0}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-bold text-yellow-600">
            Today's Donations
          </h3>

          <p className="text-5xl font-bold mt-4">
            {dashboard?.todayDonations ?? 0}
          </p>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-6 text-blue-700">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-4 gap-4">

          <Link
            to="/admin/messages"
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-center"
          >
            📩 Messages
          </Link>

          <Link
            to="/admin/volunteers"
            className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-lg text-center"
          >
            👥 Volunteers
          </Link>

          <Link
            to="/admin/donations"
            className="bg-yellow-500 hover:bg-yellow-600 text-white p-4 rounded-lg text-center"
          >
            💰 Donations
          </Link>

          <Link
            to="/admin/gallery"
            className="bg-purple-700 hover:bg-purple-800 text-white p-4 rounded-lg text-center"
          >
            🖼 Gallery
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
