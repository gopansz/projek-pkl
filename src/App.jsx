// Libary
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';


// Components
import Footer from './components/Footer';


// Pages
import Home from './pages/Home';
import TentangKami from './pages/TentangKami';
import Layanan from './pages/Layanan';
import Login1 from './pages/Login1';
import Dashboard from './pages/Dashboard';
import LupaSandi from './pages/LupaSandi';
import LayananDashboard from './pages/layananDashboard';
import RekapAdmin from "./pages/RekapAdmin";
import EditRekap from './pages/EditRekap';


function App() {

  // API Rekap
  useEffect(() => {
    const GetLayananRekap = async() => {
      try{
        const responseRekap = await axios.get('http://localhost:5000/rekap/data');
        console.log(responseRekap.data);
      } catch (error) {
        console.log('gagal mengambil data API:', error)
      }

    }
    GetLayananRekap();
  }, []);

  // API Layanan
  useEffect(() => {
    const GetAPILayanan = async() => {
      try {
        const response = await axios.get('http://localhost:3000/layanan/json');
        console.log(response.data);
      } catch (error) {
        console.log('gagal mengambil API:', error);
      }
    }
    GetAPILayanan();
  }, []);

  return (
    <BrowserRouter>
      <div className="pt-16 min-h-screen flex flex-col justify-between"> {/* Adjust padding-top to avoid overlap with fixed header */}


        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/TentangKami" element={<TentangKami />} />
            <Route path="/Layanan" element={<Layanan />} />
            <Route path="/Login" element={<Login1 />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/LupaSandi" element={<LupaSandi />} />
            <Route path="/layanan/dashboard" element={<LayananDashboard />} />
            <Route path="/layanan/rekap" element={<RekapAdmin />} />
            <Route path="/rekap/edit/:id" element={<EditRekap />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
