import { useEffect, useState } from "react";

const Footer = () => {
  const [tahun, setTahun] = useState(new Date().getFullYear());

  useEffect(() => {
    const interval = setInterval(() => {
      const currentTahun = new Date().getFullYear();
      setTahun(currentTahun);
    }, 1000 * 60 * 60); // update setiap 1 jam

    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-blue-950 text-white py-4">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-sm md:text-base">
          &copy; {tahun} <span className="font-semibold">LegalKita ID</span>. Semua hak dilindungi undang-undang.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
