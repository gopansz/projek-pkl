import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function EditRekap() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [formData, setFormData] = useState(state?.data || {});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(
        `http://localhost:5000/rekap/data/${formData.id}`,
        formData
      );
      Swal.fire("Sukses", "Data berhasil diupdate.", "success");
      navigate("/layanan/rekap");
    } catch (error) {
      Swal.fire("Gagal", "Terjadi kesalahan saat menyimpan.", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Edit Data Rekap</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <div>
          <label className="block">Date</label>
          <input
            type="date"
            name="date"
            className="w-full border rounded p-2"
            value={formData.date || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Product</label>
          <select
            name="product"
            className="w-full border rounded p-2"
            value={formData.product || ""}
            onChange={handleChange}
          >
            <option value="">Pilih Produk</option>
            <option value="Pendirian PMDN">Pendirian PMDN</option>
            <option value="Pendirian PMA">Pendirian PMA</option>
            <option value="Pendirian CV">Pendirian CV</option>
            <option value="Pendirian PT Perorangan">
              Pendirian PT Perorangan
            </option>
            <option value="Pendirian Yayasan">Pendirian Yayasan</option>
            <option value="Pendirian Koperasi">Pendirian Koperasi</option>
            <option value="Perubahan PMDN">Perubahan PMDN</option>
            <option value="Perubahan PMA">Perubahan PMA</option>
          </select>
        </div>
        <div>
          <label className="block">Company Name</label>
          <input
            type="text"
            name="company_name"
            className="w-full border rounded p-2"
            value={formData.company_name || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">PIC</label>
          <input
            type="text"
            name="pic"
            className="w-full border rounded p-2"
            value={formData.pic || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Phone Number</label>
          <input
            type="tel"
            name="phone_number"
            className="w-full border rounded p-2"
            value={formData.phone_number || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Marketing</label>
          <input
            type="text"
            name="marketing"
            className="w-full border rounded p-2"
            value={formData.marketing || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Buy Price</label>
          <input
            type="number"
            name="buy_price"
            className="w-full border rounded p-2"
            value={formData.buy_price || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Price List</label>
          <input
            type="number"
            name="price_list"
            className="w-full border rounded p-2"
            value={formData.price_list || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">DP</label>
          <input
            type="number"
            name="dp"
            className="w-full border rounded p-2"
            value={formData.dp || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Selling Price</label>
          <input
            type="number"
            name="selling_price"
            className="w-full border rounded p-2"
            value={formData.selling_price || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Provit</label>
          <input
            type="number"
            name="provit"
            className="w-full border rounded p-2"
            value={
              formData.selling_price && formData.buy_price
                ? Math.abs(formData.selling_price - formData.buy_price)
                : formData.provit || ""
            }
            readOnly
          />
        </div>
        <div>
          <label className="block">Sisa Pembayaran</label>
          <input
            type="number"
            name="sisa_pembayaran"
            className="w-full border rounded p-2"
            value={formData.sisa_pembayaran || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Virtual Office</label>
          <input
            type="text"
            name="virtual_office"
            className="w-full border rounded p-2"
            value={formData.virtual_office || ""}
            onChange={handleChange}
            placeholder="Masukkan Virtual Office"
          />
        </div>
        <div>
          <label className="block">Harga</label>
          <input
            type="number"
            name="harga"
            className="w-full border rounded p-2"
            value={formData.harga || ""}
            onChange={handleChange}
            placeholder="Masukkan Harga (Rp.)"
          />
        </div>
        <div>
          <label className="block">Nama Direktur</label>
          <input
            type="text"
            name="nama_direktur"
            className="w-full border rounded p-2"
            value={formData.nama_direktur || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Status Pembayaran</label>
          <select
            name="status_pembayaran"
            className="w-full border rounded p-2"
            value={formData.status_pembayaran || ""}
            onChange={handleChange}
          >
            <option value="">Pilih Status</option>
            <option value="Lunas">Lunas</option>
            <option value="Belum Lunas">Belum Lunas</option>
          </select>
        </div>
        <div className="col-span-2 flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate("/layanan/rekap")}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Batal
          </button>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditRekap;
