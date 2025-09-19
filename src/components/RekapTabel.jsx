import React, { useEffect, useState } from "react";
import axios from "axios";

export default function RekapTabel() {
  const [rekap, setRekap] = useState([]);

  useEffect(() => {
    const fetchRekap = async () => {
      try {
        const response = await axios.get("http://localhost:5000/rekap/data");
        setRekap(response.data);
      } catch (error) {
        console.error("Gagal ambil data:", error);
      }
    };
    fetchRekap();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-x-auto mt-6">
      {/* Wrapper untuk memastikan tabel dapat di-scroll secara horizontal */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left border-collapse">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-2 px-3 border-b">No</th>
              <th className="py-2 px-3 border-b">Tanggal</th>
              <th className="py-2 px-3 border-b">Produk</th>
              <th className="py-2 px-3 border-b">Nama Perusahaan</th>
              <th className="py-2 px-3 border-b">PIC</th>
              <th className="py-2 px-3 border-b">Nama Direktur</th>
              <th className="py-2 px-3 border-b">No HP</th>
              <th className="py-2 px-3 border-b">Marketing</th>
              <th className="py-2 px-3 border-b">Harga Beli</th>
              <th className="py-2 px-3 border-b">Daftar Harga</th>
              <th className="py-2 px-3 border-b">DP</th>
              <th className="py-2 px-3 border-b">Harga Penjualan</th>
              <th className="py-2 px-3 border-b">Profit</th>
              <th className="py-2 px-3 border-b">Remaining</th>
              <th className="py-2 px-3 border-b">Kantor Virtual</th>
              <th className="py-2 px-3 border-b">Harga</th>
              <th className="py-2 px-3 border-b">Remarks</th>
              <th className="py-2 px-3 border-b">Status</th>
            </tr>
          </thead>
          <tbody>
            {rekap.length > 0 ? (
              rekap.map((item, index) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-100 transition duration-200"
                >
                  <td className="py-1 px-3 border-b">{index + 1}</td>
                  <td className="py-1 px-3 border-b">{item.date}</td>
                  <td className="py-1 px-3 border-b">{item.product}</td>
                  <td className="py-1 px-3 border-b">{item.company_name}</td>
                  <td className="py-1 px-3 border-b">{item.pic}</td>
                  <td className="py-1 px-3 border-b">{item.nama_direktur}</td>
                  <td className="py-1 px-3 border-b">{item.phone_number}</td>
                  <td className="py-1 px-3 border-b">{item.marketing}</td>
                  <td className="py-1 px-3 border-b">Rp.{item.buy_price}</td>
                  <td className="py-1 px-3 border-b">Rp.{item.price_list}</td>
                  <td className="py-1 px-3 border-b">Rp.{item.dp}</td>
                  <td className="py-1 px-3 border-b">Rp.{item.selling_price}</td>
                  <td className="py-1 px-3 border-b">Rp.{item.provit}</td>
                  <td className="py-1 px-3 border-b">
                    Rp.{item.sisa_pembayaran}
                  </td>
                  <td className="py-1 px-3 border-b">{item.virtual_office}</td>
                  <td className="py-1 px-3 border-b">Rp.{item.harga}</td>
                  <td className="py-1 px-3 border-b">{item.remarks}</td>
                  <td className="py-1 px-3 border-b">
                    {item.status_pembayaran}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="18" className="text-center py-4">
                  Tidak ada data.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
