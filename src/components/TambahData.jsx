import axios from "axios";
import { useEffect, useState } from "react";

const TambahData = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleForm = () => setIsOpen(!isOpen);

  useEffect(() => {
    const AmbilApiRekap = async() => {
      try {
        const response = await axios.get('http://localhost:5000/rekap/data');
        console.log(response.data);
      } catch (error) {
        console.log('gagal mengambil data API:', error);
      }
    }
    AmbilApiRekap();
  }, [])


  return (
    <>
      <div className="p-4">
        <button
          onClick={toggleForm}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          Tambah Data
        </button>

        {isOpen && (
          <div className="mt-6 bg-white shadow-md rounded-xl p-6 w-full max-w-2xl mx-auto">
            <form className="grid grid-cols-2 gap-4">
              <div>
                <label className="block">Date</label>
                <input type="date" className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block">Product</label>
                <select className="w-full border rounded p-2">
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
                <input type="text" className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block">PIC</label>
                <input type="text" className="w-full border rounded p-2" />
              </div>

              <div>
                <label className="block">Phone Number</label>
                <input type="tel" className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block">Marketing</label>
                <input type="text" className="w-full border rounded p-2" />
              </div>

              <div>
                <label className="block">Buy Price</label>
                <input type="number" className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block">Price List</label>
                <input type="number" className="w-full border rounded p-2" />
              </div>

              <div>
                <label className="block">DP</label>
                <input type="number" className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block">Selling Price</label>
                <input type="number" className="w-full border rounded p-2" />
              </div>

              <div>
                <label className="block">Provit</label>
                <input type="number" className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block">Sisa Pembayaran</label>
                <input type="number" className="w-full border rounded p-2" />
              </div>

              <div>
                <label className="block">Virtual Office</label>
                <input type="text" className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block">Remaks</label>
                <textarea className="w-full border rounded p-2" />
              </div>

              <div className="col-span-2">
                <label className="block">Status Pembayaran</label>
                <select className="w-full border rounded p-2">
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
    </>
  );
};

export default TambahData;
