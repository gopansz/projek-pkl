import React, { useState } from "react";
import { Navigate, NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Invoice() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const Navigate = useNavigate();
  const [invoiceData, setInvoiceData] = useState({
    number: "073/INV-SK/IV/2025",
    to: "PT INTERNATIONAL CAREER ZONE",
    date: "2025-04-30",
    items: [
      {
        description: "PELUASAN PENDIRIAN PT INTERNATIONAL CAREER ZONE",
        unitPrice: 5000000,
        amount: 2500000,
      },
      {
        description:
          "VIRTUAL OFFICE PT SAMAWA KONSULTAN\nRuko Virginia Arcade, Jl. Komp. BSD No.18 Blok A5, Lengkong Kec. Serpong, Kota Tangerang Selatan",
        unitPrice: 2000000,
        amount: 0,
      },
    ],
    paid: 4500000,
  });
  const handleChange = (field, value) => {
    setInvoiceData({ ...invoiceData, [field]: value });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...invoiceData.items];
    newItems[index][field] = value;
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const total = invoiceData.items.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );
  const remaining = total - Number(invoiceData.paid);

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
      Navigate("/Login");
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
          <h2 className="text-xl font-semibold text-gray-800">Invoice</h2>
        </header>

        <div className="max-w-4xl mx-auto bg-white p-6 border shadow-md space-y-6 text-sm">
          {/* Header Content */}
          {/* Header */}
          <div className="flex justify-between items-start border-b pb-4">
            {/* Logo + Nama Perusahaan */}
            <div className="flex items-start space-x-2">
              <img
                src="https://i.ibb.co/x3b6npP/logo-samawa.png" // Ganti dengan path/logo asli Anda
                alt="Logo"
                className="h-12 object-contain"
              />
              <div>
                <h1 className="text-lg font-bold text-blue-700">
                  SAMAWA KONSULTAN
                </h1>
                <p className="text-xs text-gray-700">MELAYANI DENGAN HATI</p>
              </div>
            </div>

            {/* Alamat Perusahaan */}
            <div className="text-xs text-right text-gray-600 leading-snug max-w-xs">
              <p>
                <b>PT. Samawa Konsultan</b>
              </p>
              <p>Jl. Sumberan CBD Blok A5 No. 18 BSD City,</p>
              <p>Ruko Virginia Arcade, Lengkong Gudang,</p>
              <p>Kec. Serpong, Kota Tangerang Selatan,</p>
              <p>Banten 15310</p>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="font-semibold">No. Invoice:</label>
              <input
                className="border px-2 py-1 w-2/3"
                value={invoiceData.number}
                onChange={(e) => handleChange("number", e.target.value)}
              />
            </div>
            <div className="flex justify-between">
              <label className="font-semibold">To:</label>
              <input
                className="border px-2 py-1 w-2/3"
                value={invoiceData.to}
                onChange={(e) => handleChange("to", e.target.value)}
              />
            </div>
            <div className="flex justify-between">
              <label className="font-semibold">Date:</label>
              <input
                type="date"
                className="border px-2 py-1 w-2/3"
                value={invoiceData.date}
                onChange={(e) => handleChange("date", e.target.value)}
              />
            </div>
          </div>

          {/* Table */}
          <table className="w-full text-sm border mt-4">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="border px-2 py-1">DESCRIPTION</th>
                <th className="border px-2 py-1">UNIT PRICE</th>
                <th className="border px-2 py-1">AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.map((item, index) => (
                <tr key={index}>
                  <td className="border px-2 py-1">
                    <textarea
                      className="w-full border p-1"
                      value={item.description}
                      onChange={(e) =>
                        handleItemChange(index, "description", e.target.value)
                      }
                    />
                  </td>
                  <td className="border px-2 py-1">
                    Rp{" "}
                    <input
                      type="number"
                      className="w-24 border p-1"
                      value={item.unitPrice}
                      onChange={(e) =>
                        handleItemChange(index, "unitPrice", e.target.value)
                      }
                    />
                  </td>
                  <td className="border px-2 py-1">
                    Rp{" "}
                    <input
                      type="number"
                      className="w-24 border p-1"
                      value={item.amount}
                      onChange={(e) =>
                        handleItemChange(index, "amount", e.target.value)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="text-right space-y-2">
            <div className="font-semibold">
              TOTAL: <span className="ml-2">Rp {total.toLocaleString()}</span>
            </div>
            <div className="font-semibold">
              DIBAYARKAN:{" "}
              <input
                type="number"
                className="border px-2 py-1 w-40 ml-2"
                value={invoiceData.paid}
                onChange={(e) => handleChange("paid", e.target.value)}
              />
            </div>
            <div className="font-bold text-red-600">
              SISA TAGIHAN: Rp {remaining.toLocaleString()}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t pt-4 text-sm">
            <p>NOTE:</p>
            <p>
              1. Payment please be transferred to: <b>BCA 7160225577</b> A/n{" "}
              <b>Syifa Khairunisa</b>
            </p>

            <div className="text-center mt-6">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Check_mark_icon.svg/512px-Check_mark_icon.svg.png"
                alt="Signature"
                className="h-16 mx-auto"
              />
              <p className="mt-2 font-bold">Syifa Khairunisa</p>
              <p className="text-xs">Chief Executive Officer</p>
            </div>

            <div className="text-center text-xs text-gray-500 mt-6">
              <p>
                PT. SAMAWA KONSULTAN INDONESIA <br />
                Contact: 0821 – 1403 – 4646 | Email: samawakonsultan@gmail.com |
                Website: Legalitiaid
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Invoice;
