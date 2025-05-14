import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");

  const storedUsername = localStorage.getItem("username");
  const storedPassword = localStorage.getItem("password");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === storedUsername && password === storedPassword) {
      localStorage.setItem("isLoggedIn", "true");
      toast.success("Berhasil login");
      setTimeout(() => {
        window.location.href = "/Dashboard";
        window.location.replace('/Dashboard');
      }, 1000);
    } else {
      setError("Username atau password salah");
      toast.error("Username atau password salah");
    }
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error("Masukkan username dan password baru");
      return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    toast.success("Sandi berhasil direset");

    setMode("login");
    setUsername("");
    setPassword("");
    setError("");
  };

  return (
    <main className="min-h-screen bg-gray-300 flex items-center justify-center p-4">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1e3a8a",
            color: "#ffffff",
            fontSize: "14px",
            borderRadius: "8px",
            padding: "12px 16px",
          },
          success: {
            style: { background: "#16a34a" },
          },
          error: {
            style: { background: "#dc2626" },
          },
        }}
      />

      <div className="w-full max-w-sm bg-white rounded-xl shadow-md p-6 space-y-6">
        <h2 className="text-2xl font-bold text-center text-blue-900">
          {mode === "login" ? "Login" : "Reset Sandi"}
        </h2>

        <form onSubmit={mode === "login" ? handleSubmit : handleResetSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Sandi"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {mode === "login" ? (
            <>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
              >
                Login
              </button>
              <p
                className="text-sm text-blue-600 text-center cursor-pointer hover:underline"
                onClick={() => {
                  setMode("reset");
                  setError("");
                }}
              >
                Lupa Sandi?
              </p>
            </>
          ) : (
            <>
              <button
                type="submit"
                className="w-full bg-green-600 text-white font-semibold py-2 rounded-md hover:bg-green-700 transition"
              >
                Simpan Sandi Baru
              </button>
              <p
                className="text-sm text-blue-600 text-center cursor-pointer hover:underline"
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
              >
                Kembali ke Login
              </p>
            </>
          )}
        </form>

        {error && <div className="text-sm text-red-500 text-center">{error}</div>}

        {storedUsername && storedPassword && mode === "login" && (
          <div className="text-xs text-gray-500 text-center border-t pt-3">
            <p>Email tersimpan: <strong>{storedUsername}</strong></p>
            <p>Sandi tersimpan: <strong>{storedPassword}</strong></p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Login;
