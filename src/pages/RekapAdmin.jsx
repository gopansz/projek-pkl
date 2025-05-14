import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function RekapAdmin() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const [rekap, setRekap] = useState([]);
  const [filteredRekap, setFilteredRekap] = useState([]); // State untuk data yang difilter
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const toggleForm = () => setIsOpen(!isOpen);

  const [formData, setFormData] = useState({
    id: null,
    date: "",
    product: "",
    company_name: "",
    pic: "",
    phone_number: "",
    marketing: "",
    buy_price: "",
    price_list: "",
    dp: "",
    selling_price: "",
    provit: "",
    sisa_pembayaran: "",
    virtual_office: "",
    remarks: "",
    nama_direktur: "",
    status_pembayaran: "",
  });

  const HandleEdit = (item) => {
    navigate(`/rekap/edit/${item.id}`, { state: { data: item } });
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Hapus Data?",
      text: "Data akan dihapus secara permanen!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:5000/rekap/data/${id}`);
        setRekap(rekap.filter((item) => item.id !== id));
        Swal.fire("Berhasil!", "Data berhasil dihapus.", "success");
      } catch (error) {
        Swal.fire("Gagal!", "Terjadi kesalahan saat menghapus.", error);
      }
    }
  };

  const handleDownloadAndPrintPdf = () => {
    if (!filteredRekap || filteredRekap.length === 0) {
      Swal.fire("Error", "Tidak ada data untuk diunduh!", "error");
      return;
    }

    const doc = new jsPDF("landscape"); // Orientasi landscape untuk tabel yang lebih lebar
    const pageWidth = doc.internal.pageSize.getWidth(); // Lebar halaman
    const title = "Data Rekap";

    // Tambahkan judul di tengah halaman
    doc.setFontSize(16);
    const titleWidth = doc.getTextWidth(title);
    doc.text(title, (pageWidth - titleWidth) / 2, 15);

    // Tambahkan tabel menggunakan autoTable
    autoTable(doc, {
      startY: 20, // Posisi awal tabel
      head: [
        [
          "No",
          "Date",
          "Produk",
          "Company Name",
          "PIC",
          "Telefon",
          "Marketing",
          "Harga beli",
          "List harga",
          "DP",
          "Harga jual",
          "Profit", // Tambahkan kolom Profit
          "Status Pembayaran",
          "VO",
          "Harga",
          "Remarks",
          "Nama Direktur",
          "Status Pembayaran",
        ],
      ],
      body: filteredRekap.map((item, index) => {
        const profit =
          (parseInt(item.selling_price) || 0) - (parseInt(item.buy_price) || 0); // Hitung profit
        return [
          index + 1,
          item.date || "-",
          item.product || "-",
          item.company_name || "-",
          item.pic || "-",
          item.phone_number || "-",
          item.marketing || "-",
          formatCurrency(item.buy_price) || "-",
          formatCurrency(item.price_list) || "-",
          formatCurrency(item.dp) || "-",
          formatCurrency(item.selling_price) || "-",
          formatCurrency(profit) || "-", // Tambahkan profit ke tabel
          item.status_pembayaran || "-",
          item.virtual_office || "-",
          formatCurrency(item.harga) || "-",
          item.remarks || "-",
          item.nama_direktur || "-",
          item.status_pembayaran || "-",
        ];
      }),
      styles: {
        fontSize: 7, // Ukuran font lebih kecil untuk memastikan data muat
        cellPadding: 0.5, // Padding dalam sel
        halign: "left", // Rata kiri untuk semua teks
        valign: "middle", // Teks rata tengah secara vertikal
      },
      headStyles: {
        fillColor: [41, 128, 185], // Warna biru untuk header
        textColor: [255, 255, 255], // Warna teks putih
        fontSize: 9, // Ukuran font header
        fontStyle: "bold", // Teks tebal untuk header
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240], // Warna abu-abu muda untuk baris alternatif
      },
      columnStyles: {
        0: { cellWidth: 6, halign: "center" }, // Kolom "No" lebih kecil dan rata tengah
        1: { cellWidth: 20 }, // Kolom "Date"
        2: { cellWidth: 15 }, // Kolom "Product"
        3: { cellWidth: 15 }, // Kolom "Company Name"
        4: { cellWidth: 15 }, // Kolom "PIC"
        5: { cellWidth: 15 }, // Kolom "Phone Number"
        6: { cellWidth: 15 }, // Kolom "Marketing"
        7: { cellWidth: 20 }, // Kolom "Buy Price"
        8: { cellWidth: 20 }, // Kolom "Price List"
        9: { cellWidth: 20 }, // Kolom "DP"
        10: { cellWidth: 20 }, // Kolom "Selling Price"
        11: { cellWidth: 20 }, // Kolom "Profit"
        12: { cellWidth: 15 }, // Kolom "Remaining Payment"
        13: { cellWidth: 15 }, // Kolom "Virtual Office"
        14: { cellWidth: 20 }, // Kolom "Price"
        15: { cellWidth: 15 }, // Kolom "Remarks"
        16: { cellWidth: 16 }, // Kolom "Director Name"
        17: { cellWidth: 15 }, // Kolom "Payment Status"
      },
      margin: { top: 10, left: 0, right: 0 }, // Margin lebih kecil untuk memaksimalkan ruang
      didDrawCell: (data) => {
        const { cell } = data; // Hanya gunakan 'cell' karena 'column' dan 'row' tidak diperlukan

        if (
          cell &&
          cell.text &&
          Array.isArray(cell.text) &&
          cell.text.length > 0
        ) {
          const text = cell.text[0];
          if (text.length > 50) {
            cell.text[0] = `${text.substring(0, 47)}...`;
          }
        }
      },
    });

    // Simpan file PDF
    doc.save("rekap-data.pdf");

    // Cetak file PDF
    doc.autoPrint();
    window.open(doc.output("bloburl"), "_blank");
  };

  // Fungsi untuk memformat angka menjadi mata uang
  const formatCurrency = (value) => {
    if (!value) return "-";
    return `Rp. ${parseInt(value).toLocaleString("id-ID")}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Hitung profit berdasarkan buy_price dan selling_price
      const profit =
        (parseInt(formData.selling_price) || 0) -
        (parseInt(formData.buy_price) || 0);

      // Pastikan data harga dikonversi menjadi integer sebelum dikirim
      const parsedFormData = {
        ...formData,
        buy_price: parseInt(formData.buy_price) || 0,
        price_list: parseInt(formData.price_list) || 0,
        dp: parseInt(formData.dp) || 0,
        selling_price: parseInt(formData.selling_price) || 0,
        provit: profit, // Masukkan hasil perhitungan profit
        sisa_pembayaran: parseInt(formData.sisa_pembayaran) || 0,
        harga: parseInt(formData.harga) || 0,
      };

      if (formData.id) {
        // UPDATE
        await axios.put(
          `http://localhost:5000/rekap/data/${formData.id}`,
          parsedFormData
        );
        setRekap((prev) =>
          prev.map((item) => (item.id === formData.id ? parsedFormData : item))
        );
        Swal.fire("Sukses", "Data berhasil diupdate.", "success");
      } else {
        // TAMBAH
        const response = await axios.post(
          "http://localhost:5000/rekap/data",
          parsedFormData
        );
        setRekap([...rekap, response.data]);
        Swal.fire("Sukses", "Data berhasil ditambahkan.", "success");
      }

      // Reset form dan tutup modal
      setIsOpen(false);
      setFormData({
        id: null,
        date: "",
        product: "",
        company_name: "",
        pic: "",
        phone_number: "",
        marketing: "",
        buy_price: "",
        price_list: "",
        dp: "",
        selling_price: "",
        provit: "",
        sisa_pembayaran: "",
        virtual_office: "",
        remarks: "",
        nama_direktur: "",
        status_pembayaran: "",
      });
    } catch (error) {
      Swal.fire("Gagal", "Terjadi kesalahan saat menyimpan.", error);
    }
  };

  useEffect(() => {
    const DataApiRekap = async () => {
      try {
        const responseDataRekap = await axios.get(
          "http://localhost:5000/rekap/data"
        );
        setRekap(responseDataRekap.data);
        setFilteredRekap(responseDataRekap.data); // Set data awal ke filteredRekap
      } catch (error) {
        console.log("gagal mengambil data API:", error);
      }
    };
    DataApiRekap();
  }, []);

  // Filter data berdasarkan searchTerm
  useEffect(() => {
    const filtered = rekap.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    setFilteredRekap(filtered);
  }, [searchTerm, rekap]);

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
    `block px-4 py-2 rounded-md transition ${
      isActive
        ? "bg-blue-700 text-white font-semibold"
        : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"
    }`;

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "block" : "hidden"
        } fixed inset-0 z-40 bg-black bg-opacity-40 md:hidden`}
        onClick={() => setSidebarOpen(false)}
      ></div>

      <aside
        className={`bg-white w-64 shadow-lg h-full md:block ${
          sidebarOpen ? "block" : "hidden"
        } fixed md:relative z-50`}
      >
        <div className="flex items-center justify-between px-4 py-4 bg-blue-800 text-white">
          <h1 className="text-lg font-bold">Welcome, Admin</h1>
          <button
            className="md:hidden text-xl"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav className="p-4 space-y-2">
          <NavLink to="/dashboard" className={navLinkClass}>
            📊 Dashboard
          </NavLink>
          <NavLink to="/layanan/dashboard" className={navLinkClass}>
            🛠️ Layanan
          </NavLink>
          <NavLink to="/layanan/rekap" className={navLinkClass}>
            📋 Rekap
          </NavLink>
        </nav>
      </aside>

      {/* Content */}
      <div className="flex flex-col flex-1 min-h-screen overflow-auto">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
          <button
            className="md:hidden text-xl"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>
          <h2 className="text-xl font-semibold text-gray-800">📋 Rekap</h2>
          <button
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 text-white"
            onClick={handleLogOut}
          >
            Logout
          </button>
        </header>

        {/* Form  & Search */}

        <div className="tambah_data px-3">
          <div className="p-4">
            <div className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex gap-2 items-center w-full md:w-auto">
                <input
                  type="text"
                  placeholder="🔍 Cari Data..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-300 rounded-xl px-4 py-2 w-full md:w-64"
                />
              </div>
              <button
                onClick={toggleForm}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
              >
                Tambah Data
              </button>
              <button
                onClick={handleDownloadAndPrintPdf}
                className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700"
              >
                Download Rekap
              </button>
            </div>

            {isOpen && (
              <div className="mt-6 bg-white shadow-md rounded-xl p-6 w-full max-w-2xl mx-auto">
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-2 gap-4"
                >
                  <div>
                    <label className="block">Date</label>
                    <input
                      type="date"
                      name="date"
                      className="w-full border rounded p-2"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block">Product</label>
                    <select
                      name="product"
                      className="w-full border rounded p-2"
                      value={formData.product}
                      onChange={handleChange}
                    >
                      <option value="">Pilih Produk</option>
                      <option>Pendirian PMDN</option>
                      <option>Pendirian PMA</option>
                      <option>Pendirian CV</option>
                      <option>Pendirian PT Perorangan</option>
                      <option>Pendirian Yayasan</option>
                      <option>Pendirian Koperasi</option>
                      <option>Perubahan PMDN</option>
                      <option>Perubahan PMA</option>
                    </select>
                  </div>

                  <div>
                    <label className="block">Company Name</label>
                    <input
                      name="company_name"
                      type="text"
                      className="w-full border rounded p-2"
                      value={formData.company_name}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block">PIC</label>
                    <input
                      name="pic"
                      type="text"
                      className="w-full border rounded p-2"
                      value={formData.pic}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className="block">Phone Number</label>
                    <input
                      name="phone_number"
                      type="tel"
                      className="w-full border rounded p-2"
                      value={formData.phone_number}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block">Marketing</label>
                    <input
                      name="marketing"
                      type="text"
                      className="w-full border rounded p-2"
                      value={formData.marketing}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className="block">Buy Price</label>
                    <input
                      name="buy_price"
                      type="number"
                      className="w-full border rounded p-2"
                      value={formData.buy_price}
                      onChange={handleChange}
                      placeholder="Rp."
                    />
                  </div>
                  <div>
                    <label className="block">Price List</label>
                    <input
                      name="price_list"
                      type="number"
                      className="w-full border rounded p-2"
                      value={formData.price_list}
                      onChange={handleChange}
                      placeholder="Rp."
                    />
                  </div>

                  <div>
                    <label className="block">DP</label>
                    <input
                      name="dp"
                      type="number"
                      className="w-full border rounded p-2"
                      value={formData.dp}
                      onChange={handleChange}
                      placeholder="Rp."
                    />
                  </div>
                  <div>
                    <label className="block">Selling Price</label>
                    <input
                      name="selling_price"
                      type="number"
                      className="w-full border rounded p-2"
                      value={formData.selling_price}
                      onChange={handleChange}
                      placeholder="Rp."
                    />
                  </div>

                  {/* Virtual Office */}
                  <div className="col-span-2">
                    <label className="block">Virtual Office</label>
                    <input
                      name="virtual_office"
                      type="text"
                      className="w-full border rounded p-2"
                      value={formData.virtual_office}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFormData((prev) => ({
                          ...prev,
                          virtual_office: value,
                        }));
                      }}
                      placeholder="Masukkan Virtual Office"
                    />
                  </div>

                  {/* Harga */}
                  <div className="col-span-2">
                    <label className="block">Harga</label>
                    <input
                      name="harga"
                      type="number"
                      className="w-full border rounded p-2"
                      value={formData.harga}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFormData((prev) => ({
                          ...prev,
                          harga: value,
                        }));
                      }}
                      placeholder="Masukkan Harga (Rp.)"
                    />
                  </div>

                  <div>
                    <label className="block">Remarks</label>
                    <textarea
                      name="remarks"
                      className="w-full border rounded p-2"
                      value={formData.remarks}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block">Nama Direktur</label>
                    <input
                      name="nama_direktur"
                      type="text"
                      className="w-full border rounded p-2"
                      value={formData.nama_direktur}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block">Status Pembayaran</label>
                    <select
                      name="status_pembayaran"
                      className="w-full border rounded p-2"
                      value={formData.status_pembayaran}
                      onChange={handleChange}
                    >
                      <option value="">Pilih Status</option>
                      <option value="lunas">Lunas</option>
                      <option value="belum">Belum Lunas</option>
                    </select>
                  </div>

                  <div className="col-span-2 flex justify-end space-x-4">
                    <button
                      type="button"
                      onClick={toggleForm}
                      className="bg-gray-400 text-white px-4 py-2 rounded-xl hover:bg-gray-500"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700"
                    >
                      Simpan
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <main className="flex-1 overflow-auto p-4 bg-gray-50">
          <div className="bg-white rounded-lg shadow-md overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="py-2 px-3 border-b">No</th>
                  <th className="py-2 px-3 border-b">Date</th>
                  <th className="py-2 px-3 border-b">Product</th>
                  <th className="py-2 px-3 border-b">Company Name</th>
                  <th className="py-2 px-3 border-b">PIC</th>
                  <th className="py-2 px-3 border-b">Director</th>
                  <th className="py-2 px-3 border-b">Phone</th>
                  <th className="py-2 px-3 border-b">Marketing</th>
                  <th className="py-2 px-3 border-b">Buy Price</th>
                  <th className="py-2 px-3 border-b">Price List</th>
                  <th className="py-2 px-3 border-b">DP</th>
                  <th className="py-2 px-3 border-b">Selling Price</th>
                  <th className="py-2 px-3 border-b">Profit</th>
                  <th className="py-2 px-3 border-b">Remaining</th>
                  <th className="py-2 px-3 border-b">Visual Office</th>
                  <th className="py-2 px-3 border-b">Harga</th>
                  <th className="py-2 px-3 border-b">Remarks</th>
                  <th className="py-2 px-3 border-b">Status</th>
                  <th className="py-2 px-3 border-b">Edit/Hapus</th>
                </tr>
              </thead>
              <tbody>
                {filteredRekap.length > 0 ? (
                  filteredRekap.map((item, index) => {
                    const profit = Math.abs(
                      (parseInt(item.selling_price) || 0) -
                        (parseInt(item.buy_price) || 0)
                    ); // Hitung profit dengan nilai absolut
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-gray-100 transition duration-200"
                      >
                        <td className="py-1 px-3 border-b">{index + 1}</td>
                        <td className="py-1 px-3 border-b">{item.date}</td>
                        <td className="py-1 px-3 border-b">{item.product}</td>
                        <td className="py-1 px-3 border-b">
                          {item.company_name}
                        </td>
                        <td className="py-1 px-3 border-b">{item.pic}</td>
                        <td className="py-1 px-3 border-b">
                          {item.nama_direktur}
                        </td>
                        <td className="py-1 px-3 border-b">
                          {item.phone_number}
                        </td>
                        <td className="py-1 px-3 border-b">{item.marketing}</td>
                        <td className="py-1 px-3 border-b">
                          Rp.{item.buy_price}
                        </td>
                        <td className="py-1 px-3 border-b">
                          Rp.{item.price_list}
                        </td>
                        <td className="py-1 px-3 border-b">Rp.{item.dp}</td>
                        <td className="py-1 px-3 border-b">
                          Rp.{item.selling_price}
                        </td>
                        <td className="py-1 px-3 border-b">Rp.{profit}</td>{" "}
                        {/* Tampilkan profit */}
                        <td className="py-1 px-3 border-b">
                          Rp.{item.sisa_pembayaran}
                        </td>
                        <td className="py-1 px-3 border-b">
                          {item.virtual_office}
                        </td>
                        <td className="py-1 px-3 border-b">Rp.{item.harga}</td>
                        <td className="py-1 px-3 border-b">{item.remarks}</td>
                        <td className="py-1 px-3 border-b">
                          {item.status_pembayaran}
                        </td>
                        <td className="py-1 px-3 border-b whitespace-nowrap">
                          <div className="flex flex-wrap gap-2 justify-start">
                            <button
                              onClick={() => HandleEdit(item)}
                              className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500 text-xs"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 text-xs"
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="19" className="text-center py-4">
                      Tidak ada data.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
