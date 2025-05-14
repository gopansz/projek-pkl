import Header from "../components/Header";
import { Link } from "react-router-dom";
import Gedung from "../img/legalkita_id-removebg-preview (1).png";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

function Home() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-100 via-gray-200 to-blue-100 py-12">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-4 md:px-10 gap-10">
          {/* Left: Text */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-blue-900 font-serif drop-shadow-sm">
              LEGALKITA ID
            </h1>
            <h2 className="text-xl md:text-2xl py-4 text-blue-700 font-semibold">
              Melayani Dengan Hati
            </h2>
            <h3 className="text-base md:text-lg text-gray-700 mb-6">
              Wujudkan bisnis impian anda dengan LegalKita.Id
            </h3>
            <Link to="/layanan">
              <button className="bg-blue-900 text-white hover:bg-blue-800 px-8 py-3 rounded-lg font-semibold shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300">
                Tentang Layanan Kami
              </button>
            </Link>
          </div>
          {/* Right: Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src={Gedung}
              alt="Gedung LegalKita"
              className="w-full h-auto max-w-xs md:max-w-md rounded-2xl shadow-xl border-4 border-white"
            />
          </div>
        </div>
      </section>

      {/* Contact & Maps Section */}
      <section>
        <div className="bg-gray-100 w-full flex flex-col items-center pt-12 pb-8 px-4 md:px-0">
          {/* Contact Card Section */}
          <div
            className="w-full max-w-5xl mb-14"
            data-aos="fade-down"
          >
            <div className="bg-cover bg-center rounded-xl overflow-hidden relative min-h-[200px] md:min-h-[250px] flex items-center justify-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1521791136064-7986c2920216?fit=crop&w=1350&q=80')`,
              }}
            >
              <div className="absolute inset-0 bg-blue-900 bg-opacity-60"></div>
              <div className="relative z-10 text-center py-10 px-4 sm:px-6 md:px-10">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-white mb-4 drop-shadow-lg">
                  Hubungi Kami
                </h2>
                <p className="text-white text-base sm:text-lg max-w-2xl mx-auto">
                  Jangan ragu untuk menghubungi kami jika Anda membutuhkan bantuan seputar Legalitas Usaha. Tim kami siap memberikan solusi terbaik untuk bisnis Anda.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Cards */}
          <div
            className="flex flex-col md:flex-row justify-center gap-8 w-full max-w-4xl mb-14"
            data-aos="fade-up"
          >
            {/* WhatsApp Card */}
            <a
              href="https://wa.me/6282114034646"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-white shadow-lg p-8 rounded-2xl border-t-4 border-blue-500 flex flex-col items-center transition-all hover:scale-105 hover:shadow-2xl duration-300"
            >
              <FaWhatsapp className="text-green-500 text-5xl mb-4" />
              <h3 className="font-semibold text-xl text-blue-700 mb-2">
                WhatsApp
              </h3>
              <p className="text-gray-600 text-center text-base">
                (+62) 821 - 1403 - 4646
              </p>
            </a>

            {/* Email Card */}
            <a
              href="mailto:samawakonsultanindonesia@gmail.com"
              className="flex-1 bg-white shadow-lg p-8 rounded-2xl border-t-4 border-yellow-400 flex flex-col items-center transition-all hover:scale-105 hover:shadow-2xl duration-300"
            >
              <FaEnvelope className="text-yellow-400 text-5xl mb-4" />
              <h3 className="font-semibold text-xl text-blue-700 mb-2">
                Alamat E-Mail
              </h3>
              <p className="text-gray-600 text-center text-base">
                samawakonsultanindonesia@gmail.com
              </p>
            </a>
          </div>

          {/* Maps Section */}
          <div className="w-full px-0 sm:px-6 lg:px-10 pt-4 pb-10 bg-gray-200 rounded-xl shadow-xl max-w-5xl">
            <h3
              className="text-center text-3xl font-bold font-serif text-blue-700 mb-6"
              data-aos="fade-up"
            >
              Lokasi Kami
            </h3>
            <div
              className="w-full h-[300px] sm:h-[400px] rounded-xl overflow-hidden shadow-xl"
              data-aos="fade-up"
            >
              <iframe
                title="Lokasi Kami"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7931.4956456734335!2d106.66188867300619!3d-6.296833157048042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fb9198e19b17%3A0xd76b8117a75193b0!2sVirginia%20Arcade%20%40BSD%20City!5e0!3m2!1sid!2sid!4v1745810387037!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
