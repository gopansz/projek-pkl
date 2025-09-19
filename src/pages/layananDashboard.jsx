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
    list: [], // Tambahkan state untuk list layanan
  });
  const [updateLayananId, setUpdateLayananId] = useState(null);
  const [listInput, setListInput] = useState(""); // Untuk input list sementara
  const navigate = useNavigate();

  const fetchLayanan = async () => {
    try {
      const response = await axios.get("http://localhost:3000/layanan");
      setLayanan(response.data);
    } catch (error) {
      console.error("Gagal mengambil data API:", error);
    }
  };

  useEffect(() => {
    fetchLayanan();
  }, []);

  const handleAddList = () => {
    if (listInput.trim() !== "") {
      setNewLayanan({
        ...newLayanan,
        list: [...(newLayanan.list || []), listInput.trim()],
      });
      setListInput("");
    }
  };

  const handleRemoveList = (idx) => {
    setNewLayanan({
      ...newLayanan,
      list: newLayanan.list.filter((_, i) => i !== idx),
    });
  };

  const handleAddService = async () => {
    if (!newLayanan.product || !newLayanan.include) return;
    try {
      const layananToSend = {
        ...newLayanan,
        include:
          newLayanan.include +
          (newLayanan.list && newLayanan.list.length > 0
            ? "\n• " + newLayanan.list.join("\n• ")
            : ""),
      };
      const response = await axios.post(
        "http://localhost:3000/layanan",
        layananToSend
      );
      setLayanan([...layanan, response.data]);
      setNewLayanan({ product: "", harga: "", include: "", list: [] });
      setListInput("");
    } catch (error) {
      console.error("Gagal menambahkan layanan:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/layanan/${id}`);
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
      list: [],
    });
    setUpdateLayananId(layanan.id);
  };

  const handleUpdate = async () => {
    try {
      const layananToSend = {
        ...newLayanan,
        include:
          newLayanan.include +
          (newLayanan.list && newLayanan.list.length > 0
            ? "\n• " + newLayanan.list.join("\n• ")
            : ""),
      };
      await axios.patch(
        `http://localhost:3000/layanan/${updateLayananId}`,
        layananToSend
      );
      setLayanan(
        layanan.map((s) =>
          s.id === Number(updateLayananId) ? { ...s, ...layananToSend } : s
        )
      );
      setUpdateLayananId(null);
      setNewLayanan({ product: "", harga: "", include: "", list: [] });
      setListInput("");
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
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:inset-0 h-screen`} // Tambahkan ini
      >
        <div className="flex items-center justify-between p-4 bg-blue-800 text-white">
          <h1 className="text-lg font-bold">Admin Panel</h1>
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
              {/* Input List Layanan */}
              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-1">
                  List Fitur/Poin Layanan
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Tambah poin layanan"
                    className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={listInput}
                    onChange={(e) => setListInput(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={handleAddList}
                    className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition cursor-pointer"
                  >
                    Tambah
                  </button>
                </div>
                {/* Tampilkan list */}
                <ul className="list-disc pl-6">
                  {newLayanan.list &&
                    newLayanan.list.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between cursor-pointer "
                      >
                        <span>{item}</span>
                        <button
                          type="button"
                          className="ml-2 text-red-500 hover:text-red-700 cursor-pointer "
                          onClick={() => handleRemoveList(idx)}
                        >
                          Hapus
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <button
              onClick={updateLayananId ? handleUpdate : handleAddService}
              className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-xl transition cursor-pointer"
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
