import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import axios from "axios";

function Service() {
  const [layanan, setLayanan] = useState([]);

  const GetApiLayanan = async () => {
    try {
      const response = await axios.get("http://localhost:3000/layanan");
      setLayanan(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Gagal mengambil API:", error);
      setLayanan([]);
    }
  };

  useEffect(() => {
    GetApiLayanan();
  }, []);

  return (
    <>
      <Header />
      <main className="p-6 flex-1 bg-gray-100 min-h-screen">
        <h2 className="text-3xl font-bold mb-10 text-center text-blue-600">
          Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {layanan.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">
              Tidak ada layanan tersedia.
            </div>
          ) : (
            layanan.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-lg p-6 text-center border hover:shadow-xl transition duration-300"
              >
                <div className="text-4xl mb-4 text-blue-500">💼</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {item.product || "-"}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {item.include || ""}
                </p>
                {/* Tampilkan list jika ada dan array */}
                {Array.isArray(item.list) && item.list.length > 0 && (
                  <ul className="text-left text-gray-700 text-sm mb-4 list-disc pl-5">
                    {item.list.map((fitur, idx) => (
                      <li key={idx}>{fitur}</li>
                    ))}
                  </ul>
                )}
                <div className="text-blue-600 font-bold mb-4">
                  💰 Rp. {item.harga || "-"}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </>
  );
}

export default Service;
