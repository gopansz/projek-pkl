import { useEffect, useState } from "react";
import Header from "./Header";
import axios from "axios";
import Swal from "sweetalert2";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tahun, setTahun] = useState(new Date().getFullYear());
  const [error, setError] = useState("");
  const [resetMode, setResetMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    window.history.pushState(null, null, window.location.pathname);
    const handlePushState = () => {
      window.history.pushState(null, null, window.location.pathname)
    };
    window.addEventListener('popstate', handlePushState);
    return() => window.removeEventListener('popstate', handlePushState);
  }, [])

  

  // Login handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get('http://localhost:3000/user', {
        params: { email, password },
      });
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setError("");
      Swal.fire({
        title: "HALO! Admin",
        text: "Selamat anda berhasil Login",
        icon: "success",
      }).then(() => {
        window.location.href = "/Dashboard";
      });
    } catch (error) {
      console.log(error)
      setError("Email atau password salah");
      Swal.fire({
        title: "Gagal masuk!",
        text: "Data yang anda input salah",
        icon: "error",
      });
    }
  };

  // Fungsi reset sandi berdasarkan email user
  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!email || !newPassword) {
      Swal.fire({
        title: 'Peringatan',
        text: 'Email dan password baru harus diisi!',
        icon: 'warning'
      });
      return;
    }

    try {
      // 1. Cari user berdasarkan email
      const res = await axios.get(`http://localhost:3000/user`, {
        params: { email }
      });

      // Jika backend mengembalikan array, cari user yang cocok
      const foundUser = Array.isArray(res.data)
        ? res.data.find(u => u.email === email)
        : res.data;

      if (!foundUser || !foundUser.id) {
        Swal.fire({
          title: 'Gagal reset sandi',
          text: 'User tidak ditemukan!',
          icon: 'error'
        });
        return;
      }

      // 2. PATCH: update password user berdasarkan id
      await axios.patch(`http://localhost:3000/user/${foundUser.id}`, {
        password: newPassword
      });

      setResetMode(false);
      setPassword("");
      setNewPassword("");
      Swal.fire({
        title: 'Berhasil',
        text: 'Password berhasil direset. Silakan login dengan password baru.',
        icon: 'success'
      });
    } catch (error) {
      Swal.fire({
        title: 'Gagal reset sandi',
        text: error?.response?.data?.msg || 'Terjadi kesalahan saat reset!',
        icon: 'error'
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const newYear = new Date().getFullYear();
      setTahun(newYear);
    }, 100 * 60 * 60);

    return () => clearInterval(interval);
  }, []);



  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-white to-indigo-200 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
            Admin Login
          </h2>
          {!resetMode ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-700">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="Enter your password"
                />
              </div>
              {error && (
                <div className="text-red-500 text-sm text-center">{error}</div>
              )}
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-xl hover:bg-indigo-700 transition cursor-pointer"
              >
                Login
              </button>
              <button
                type="button"
                className="w-full  text-indigo-700 font-semibold py-2 hover:text-blue-800 cursor-pointer"
                onClick={() => {
                  setResetMode(true);
                  setError("");
                }}
              >
                Reset Sandi
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-5">
              <div>
                <label className="block text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-700">Password Baru</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="Masukkan password baru"
                />
              </div>
              <button   
                type="submit"
                className="w-full bg-green-600 text-white font-semibold py-2 rounded-xl hover:bg-green-700 transition cursor-pointer"
              >
                Simpan Password Baru
              </button>
              <button
                type="button"
                className="w-full bg-gray-200 text-indigo-700 font-semibold py-2 rounded-xl hover:bg-gray-300 transition cursor-pointer"
                onClick={() => setResetMode(false)}
              >
                Kembali ke Login
              </button>
            </form>
          )}
          <p className="text-sm text-gray-500 text-center mt-4">
            &copy; {tahun} LegalKita.ID All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
};
export default Login;
