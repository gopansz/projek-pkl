import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function EditRekap() {
  const navigate = useNavigate();
  const { state } = useLocation();
  // Pastikan field sama dengan API dan form utama
  const [formData, setFormData] = useState({
    id: "",
    tanggal: "",
    nama_perusahaan: "",
    produk: "",
    nomor_telefon: "",
    nama_direktur: "",
    pic: "",
    marketing: "",
    harga_beli: "",
    harga_jual: "",
    list_harga: "",
    dp: "",
    sisa_pembayaran: "",
    profit: "",
    virtual_office: "",
    harga: "",
    remarks: "",
    status_pembayaran: " ",
  });

  // Isi form dengan data yang akan diedit saat komponen mount
  useEffect(() => {
    if (state?.data) {
      setFormData({
        id: state.data.id || "",
        tanggal: state.data.tanggal || "",
        nama_perusahaan: state.data.nama_perusahaan || "",
        produk: state.data.produk || "",
        nomor_telefon: state.data.nomor_telefon || "",
        nama_direktur: state.data.nama_direktur || "",
        pic: state.data.pic || "",
        marketing: state.data.marketing || "",
        harga_beli: state.data.harga_beli || "",
        harga_jual: state.data.harga_jual || "",
        list_harga: state.data.list_harga || "",
        dp: state.data.dp || "",
        sisa_pembayaran: state.data.sisa_pembayaran || "",
        virtual_office: state.data.virtual_office || "",
        harga: state.data.harga || "",
        remarks: state.data.remarks || "",
        status_pembayaran: state.data.status_pembayaran || "",
      });
    }
  }, [state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Pastikan field number dikirim sebagai number
      const payload = {
        ...formData,
        harga_beli: parseInt(formData.harga_beli) || 0,
        list_harga: parseInt(formData.list_harga) || 0,
        dp: parseInt(formData.dp) || 0,
        harga_jual: parseInt(formData.harga_jual) || 0,
        sisa_pembayaran: parseInt(formData.sisa_pembayaran) || 0,
        harga: parseInt(formData.harga) || 0,
      };
      await axios.patch(`http://localhost:3000/rekap/${formData.id}`, payload);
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
          <label className="block">Tanggal</label>
          <input
            type="date"
            name="tanggal"
            className="w-full border rounded p-2"
            value={formData.tanggal}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Produk</label>
          <select
            name="produk"
            className="w-full border rounded p-2"
            value={formData.produk}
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
          <label className="block">Nama Perusahaan</label>
          <input
            type="text"
            name="nama_perusahaan"
            className="w-full border rounded p-2"
            value={formData.nama_perusahaan}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">PIC</label>
          <input
            type="text"
            name="pic"
            className="w-full border rounded p-2"
            value={formData.pic}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">No HP</label>
          <input
            type="tel"
            name="phone_number"
            className="w-full border rounded p-2"
            value={formData.nomor_telefon}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Marketing</label>
          <input
            type="text"
            name="marketing"
            className="w-full border rounded p-2"
            value={formData.marketing}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Harga Beli</label>
          <input
            type="number"
            name="buy_price"
            className="w-full border rounded p-2"
            value={formData.harga_beli}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">List harga</label>
          <input
            type="number"
            name="price_list"
            className="w-full border rounded p-2"
            value={formData.list_harga}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">DP</label>
          <input
            type="number"
            name="dp"
            className="w-full border rounded p-2"
            value={formData.dp}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Harga Penjualan</label>
          <input
            type="number"
            name="selling_price"
            className="w-full border rounded p-2"
            value={formData.harga_jual}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Profit</label>
          <input
            type="number"
            name="profit"
            className="w-full border rounded p-2"
            value={
              formData.harga_jual && formData.harga_beli
                ? Math.abs(
                    Number(formData.harga_jual) - Number(formData.harga_beli)
                  )
                : ""
            }
            readOnly
            tabIndex={-1} // Supaya tidak bisa difokuskan dan tidak terkirim ke API
            style={{ backgroundColor: "#f3f4f6" }} // abu-abu agar jelas readonly
          />
        </div>
        <div>
          <label className="block">Sisa Pembayaran</label>
          <input
            type="number"
            name="sisa_pembayaran"
            className="w-full border rounded p-2"
            value={formData.sisa_pembayaran}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Virtual office</label>
          <input
            type="text"
            name="virtual_office"
            className="w-full border rounded p-2"
            value={formData.virtual_office}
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
            value={formData.harga}
            onChange={handleChange}
            placeholder="Masukkan Harga (Rp.)"
          />
        </div>
        <div>
          <label className="block">Remarks</label>
          <input
            type="text"
            name="remarks"
            className="w-full border rounded p-2"
            value={formData.remarks}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block">Nama Direktur</label>
          <input
            type="text"
            name="nama_direktur"
            className="w-full border rounded p-2"
            value={formData.nama_direktur}
            onChange={handleChange}
          />
        </div>
        <div>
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
