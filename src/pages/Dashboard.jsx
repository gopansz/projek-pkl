import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const [layanan, setLayanan] = useState([]); // Tambahkan state untuk filteredRekap

  useEffect(() => {
    const GetApiDashboard = async () => {
      try {
        const response = await axios.get("http://localhost:3000/layanan");
        setLayanan(response.data);
      } catch (error) {
        console.error("Gagal mengambil API:", error);
      }
    };
    GetApiDashboard();
  }, []);

  useEffect(() => {
    window.history.pushState(null, null, window.location.pathname);
    const HandlePopState = () => {
      window.history.pushState(null, null, window.location.pathname);
    };
    window.addEventListener("popstate", HandlePopState);
    return () => window.removeEventListener("popstate", HandlePopState);
  }, []);

  const handleLogOut = async () => {
    const result = await Swal.fire({
      title: "Konfirmasi Logout",
      text: "Apakah kamu ingin logout dari dashboard?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya",
      cancelButtonText: "Tidak",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      localStorage.removeItem("isloggedIn");
      navigate("/Login", { replace: true });
    }
  };

  const navLinkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg font-medium transition ${
      isActive
        ? "bg-blue-900 text-white shadow"
        : "text-gray-700 hover:bg-blue-100 hover:text-blue-800"
    }`;

  return (
    <div className="flex h-screen bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:inset-0 h-screen`} // Tambahkan ini
      >
        <div className="flex items-center justify-between p-4 bg-blue-800 text-white">
          <h1 className="text-lg font-bold">Welcome Admin</h1>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
            ✕
          </button>
        </div>

        <nav className="flex flex-col flex-1 px-4 py-6 justify-between">
          <div className="space-y-3">
            <NavLink to="/dashboard" className={navLinkClass}>
              📊 Dashboard
            </NavLink>
            <NavLink to="/layanan/dashboard" className={navLinkClass}>
              🛠️ Layanan
            </NavLink>
            <NavLink to="/layanan/rekap" className={navLinkClass}>
              📋 Rekap
            </NavLink>
            <NavLink to="/invoice" className={navLinkClass}>
              🧾 Invoice
            </NavLink>
          </div>

          <div className="pt-4">
            <button
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition w-full"
              onClick={handleLogOut}
            >
              Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white shadow">
          <button
            className="md:hidden text-2xl"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>
          <h2 className="text-xl font-semibold">Dashboard</h2>
        </header>

        {/* Content */}
        <main className="p-6 flex-1 bg-gray-50 overflow-auto">
          <h2 className="text-2xl font-bold mb-4">📋 Rekap Layanan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {layanan.map((item) => (
              <div
                key={item.id}
                className="flex flex-col bg-white rounded-xl shadow hover:shadow-md transition p-6"
              >
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-xl">
                    💼
                  </div>
                  <h4 className="ml-4 text-lg font-semibold">{item.product}</h4>
                </div>
                <p className="text-gray-700 text-md">{item.harga}</p>
                <p className="text-sm text-gray-500 mt-1">{item.include}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
