import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function LayananDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [layanan, setLayanan] = useState([]);
  const [newLayanan, setNewLayanan] = useState({
    product: "",
    harga: "",
    include: "",
  });
  const [updateLayananId, setUpdateLayananId] = useState(null);
  const navigate = useNavigate();

  const fetchLayanan = async () => {
    try {
      const response = await axios.get("http://localhost:3000/layanan/json");
      setLayanan(response.data);
    } catch (error) {
      console.error("Gagal mengambil data API:", error);
    }
  };

  useEffect(() => {
    fetchLayanan();
  }, []);

  const handleAddService = async () => {
    if (!newLayanan.product || !newLayanan.include) return;
    try {
      const response = await axios.post(
        "http://localhost:3000/layanan/json",
        newLayanan
      );
      setLayanan([...layanan, response.data]);
      setNewLayanan({ product: "", harga: "", include: "" });
    } catch (error) {
      console.error("Gagal menambahkan layanan:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/layanan/json/${id}`);
      setLayanan(layanan.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Gagal menghapus layanan:", error);
    }
  };

  const handleEdit = (layanan) => {
    setNewLayanan({
      product: layanan.product,
      harga: layanan.harga,
      include: layanan.include,
    });
    setUpdateLayananId(layanan.id);
  };

  const handleUpdate = async () => {
    try {
      const updated = { ...newLayanan };
      await axios.patch(
        `http://localhost:3000/layanan/json/${updateLayananId}`,
        updated
      );
      setLayanan(
        layanan.map((s) =>
          s.id === Number(updateLayananId) ? { ...s, ...updated } : s
        )
      );
      setUpdateLayananId(null);
      setNewLayanan({ product: "", harga: "", include: "" });
    } catch (error) {
      console.error("Gagal memperbarui layanan:", error);
    }
  };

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
      navigate("/Login");
    }
  };

  const navLinkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg font-medium transition-all ${
      isActive
        ? "bg-blue-700 text-white shadow"
        : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"
    }`;

  return (
    <div className="h-screen flex overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed md:relative z-30 w-64 bg-white shadow-xl transition-transform duration-300 ease-in-out transform 
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center justify-between p-4 bg-blue-700 text-white">
          <h1 className="text-lg font-bold">Admin Panel</h1>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
            ✕
          </button>
        </div>
        <nav className="px-4 py-6 space-y-3">
          <NavLink to="/dashboard" className={navLinkClass}>
            📊 Dashboard
          </NavLink>
          <NavLink to="/layanan/dashboard" className={navLinkClass}>
            🛠️ Layanan
          </NavLink>
          <NavLink
            to="/layanan/rekap"
            state={{ layanan }}
            className={navLinkClass}
          >
            📋 Rekap
          </NavLink>
        </nav>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
          <button
            className="md:hidden text-2xl"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>
          <h2 className="text-xl font-semibold text-gray-800">
            Manajemen Layanan
          </h2>
          <button
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            onClick={handleLogOut}
          >
            Logout
          </button>
        </header>

        {/* Main */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Form */}
          <section className="bg-white p-6 rounded-2xl shadow-md space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">
              📝 Tambah / Edit Layanan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Judul Layanan"
                className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={newLayanan.product}
                onChange={(e) =>
                  setNewLayanan({ ...newLayanan, product: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Rp."
                className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={newLayanan.harga}
                onChange={(e) =>
                  setNewLayanan({ ...newLayanan, harga: e.target.value })
                }
              />
              <textarea
                placeholder="Deskripsi Layanan"
                className="border border-gray-300 rounded-xl px-4 py-2 w-full md:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                value={newLayanan.include}
                onChange={(e) =>
                  setNewLayanan({ ...newLayanan, include: e.target.value })
                }
              />
            </div>
            <button
              onClick={updateLayananId ? handleUpdate : handleAddService}
              className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-xl transition"
            >
              {updateLayananId ? "Update Layanan" : "Tambah Layanan"}
            </button>
          </section>

          {/* List */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {layanan.map((item) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all"
              >
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-blue-700">
                      {item.product}
                    </h4>
                    <p className="text-gray-600">Rp.{item.harga}</p>
                    <p className="text-sm text-gray-500 mt-2 whitespace-pre-line">
                      {item.include}
                    </p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleEdit(item)}
                      className="px-4 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

export default LayananDashboard;
