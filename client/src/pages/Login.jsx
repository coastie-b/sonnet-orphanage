import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    console.log("Username:", username);
    console.log("Password:", password);

    try {
      const res = await fetch("https://sonnet-orphanage-1.onrender.com/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
        }),
      });

      const data = await res.json();

      console.log("Server Response:", data);

      if (data.success) {
        localStorage.setItem("token", data.token);

        alert("Login Successful!");

        navigate("/admin");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Server Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">
      <form
        onSubmit={login}
        className="bg-white shadow-xl rounded-xl p-10 w-96"
      >
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">
          Admin Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="border w-full p-3 rounded mb-4"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border w-full p-3 rounded mb-6"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-blue-700 text-white w-full p-3 rounded hover:bg-blue-800"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
