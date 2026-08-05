import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const activeClass =
    "block p-3 rounded-lg bg-blue-700 font-semibold";

  const normalClass =
    "block p-3 rounded-lg hover:bg-blue-700 transition";

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-72 bg-blue-900 text-white p-6 shadow-xl">

        <h1 className="text-3xl font-bold mb-10">
          SONNET ADMIN
        </h1>

        <nav className="space-y-3">

          {/* Dashboard */}
          <Link
            to="/admin"
            className={
              location.pathname === "/admin"
                ? activeClass
                : normalClass
            }
          >
            📊 Dashboard
          </Link>

          {/* Contact Messages */}
          <Link
            to="/admin/messages"
            className={
              location.pathname === "/admin/messages"
                ? activeClass
                : normalClass
            }
          >
            📩 Contact Messages
          </Link>

          {/* Volunteers */}
          <Link
            to="/admin/volunteers"
            className={
              location.pathname === "/admin/volunteers"
                ? activeClass
                : normalClass
            }
          >
            👥 Volunteers
          </Link>

          {/* Donations */}
          <Link
            to="/admin/donations"
            className={
              location.pathname === "/admin/donations"
                ? activeClass
                : normalClass
            }
          >
            💰 Donations
          </Link>

          {/* Gallery */}
          <Link
            to="/admin/gallery"
            className={
              location.pathname === "/admin/gallery"
                ? activeClass
                : normalClass
            }
          >
            🖼 Gallery
          </Link>

          {/* Settings */}
          <Link
            to="/admin/settings"
            className={
              location.pathname === "/admin/settings"
                ? activeClass
                : normalClass
            }
          >
            ⚙ Settings
          </Link>

        </nav>

        {/* Logout */}
        <button
          onClick={logout}
          className="mt-10 w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg transition"
        >
          🚪 Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
