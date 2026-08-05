import { useEffect, useMemo, useState } from "react";

function Admin() {
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/contact", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setMessages(data.data);
      } else {
        if (
          data.message === "Not authorized" ||
          data.message === "Invalid token"
        ) {
          localStorage.removeItem("token");
          window.location.href = "/login";
          return;
        }

        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    return messages.filter((msg) =>
      (
        msg.name +
        " " +
        msg.email +
        " " +
        msg.subject +
        " " +
        msg.message
      )
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [messages, search]);

  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `https://sonnet-orphanage-1.onrender.com/api/contact/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (data.success) {
        setMessages((prev) =>
          prev.filter((msg) => msg._id !== id)
        );
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed.");
    }
  };

  const todayMessages = messages.filter(
    (msg) =>
      new Date(msg.createdAt).toDateString() ===
      new Date().toDateString()
  ).length;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold text-blue-700">
          Loading Messages...
        </h1>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold text-blue-700">
          📩 Contact Messages
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all contact messages received from the website.
        </p>
      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-blue-700 text-white rounded-xl p-6 shadow-lg">
          <p>Total Messages</p>

          <h2 className="text-5xl font-bold mt-4">
            {messages.length}
          </h2>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow-lg">
          <p>Today's Messages</p>

          <h2 className="text-5xl font-bold mt-4">
            {todayMessages}
          </h2>
        </div>

        <div className="bg-purple-700 text-white rounded-xl p-6 shadow-lg">
          <p>Database</p>

          <h2 className="text-2xl font-bold mt-4">
            MongoDB Atlas
          </h2>
        </div>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="Search by name, email, subject..."
        className="w-full p-4 border rounded-xl"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Empty State */}

      {filteredMessages.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-500">
            📭 No Messages Found
          </h2>

          <p className="text-gray-400 mt-3">
            Contact messages will appear here.
          </p>
        </div>
      ) : (
        filteredMessages.map((msg) => (
          <div
            key={msg._id}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex justify-between items-start">

              <div>
                <h2 className="text-2xl font-bold">
                  👤 {msg.name}
                </h2>

                <p className="text-gray-600 mt-2">
                  📧 {msg.email}
                </p>

                <p className="font-semibold mt-4">
                  📌 {msg.subject}
                </p>

                <p className="mt-4 leading-7">
                  💬 {msg.message}
                </p>

                <p className="text-gray-400 mt-5">
                  🕒 {new Date(msg.createdAt).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => deleteMessage(msg._id)}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
              >
                🗑 Delete
              </button>

            </div>
          </div>
        ))
      )}

    </div>
  );
}

export default Admin;
