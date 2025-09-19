// Libary
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';


// Components
import Footer from './components/Footer';


// Pages
import Home from './pages/Home';
import TentangKami from './pages/TentangKami';
import Login1 from './pages/Login1';
import Dashboard from './pages/Dashboard';
import LupaSandi from './pages/LupaSandi';
import LayananDashboard from './pages/layananDashboard';
import RekapAdmin from "./pages/RekapAdmin";
import EditRekap from './pages/EditRekap';
import Service from './pages/Service';
import Invoice from './pages/Invoice';


function App() {

  useEffect(() => {
    const handleApi = async() => {
      try {
        const responseLayanan = await axios.get('http://localhost:3000/layanan');
        const responseRekap = await axios.get('http://localhost:3000/rekap');
        console.log(responseLayanan.data);
        console.log(responseRekap.data);
      } catch (error) {
        console.log(error);
      }
    }
    handleApi();
  }, [])

  return (
    <BrowserRouter>
      <div className="pt-16 min-h-screen flex flex-col justify-between"> {/* Adjust padding-top to avoid overlap with fixed header */}


        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/TentangKami" element={<TentangKami />} />
            <Route path="/Service" element={<Service />} />
            <Route path="/Login" element={<Login1 />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/LupaSandi" element={<LupaSandi />} />
            <Route path="/layanan/dashboard" element={<LayananDashboard />} />
            <Route path="/layanan/rekap" element={<RekapAdmin />} />
            <Route path="/rekap/edit/:id" element={<EditRekap />} />
            <Route path="/Invoice" element={<Invoice />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
