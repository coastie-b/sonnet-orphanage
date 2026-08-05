import { useState } from "react";

function Settings() {
  const [username] = useState("sonnet_"); // Read only

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Password updated successfully!");

        setCurrentPassword("");
        setNewPassword("");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server Error");
    }

    setLoading(false);
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        ⚙ Settings
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl">
        <form onSubmit={handleSave} className="space-y-6">

          <div>
            <label className="block font-semibold mb-2">
              Username
            </label>

            <input
              type="text"
              value={username}
              readOnly
              className="w-full border rounded-lg p-3 bg-gray-100 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Current Password
            </label>

            <input
              type="password"
              className="w-full border rounded-lg p-3"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              New Password
            </label>

            <input
              type="password"
              className="w-full border rounded-lg p-3"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg disabled:bg-gray-400"
          >
            {loading ? "Saving..." : "Change Password"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Settings;
