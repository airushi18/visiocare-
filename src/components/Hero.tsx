import { useState, useEffect } from 'react';
import { Eye, Clock, MapPin, Phone, Calendar } from 'lucide-react';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div
            className={`transform transition-all duration-1000 ${
              mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="inline-block animate-fadeInUp">Your Vision,</span>
              <br />
              <span className="inline-block animate-fadeInUp delay-200 bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent">
                Our Mission
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto animate-fadeInUp delay-300">
              Comprehensive eye care services with cutting-edge technology and personalized attention
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fadeInUp delay-500">
              <button
                onClick={() => scrollToSection('booking')}
                className="group px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 hover:scale-105"
              >
                Explore Services
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto animate-fadeInUp delay-700">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <Clock className="w-8 h-8 text-blue-200 mb-3 mx-auto" />
                <h3 className="text-white font-semibold mb-1">Extended Hours</h3>
                <p className="text-blue-100 text-sm">Open 10:30 AM - 10:00 PM</p>
                <p className="text-blue-200 text-xs mt-1">7 Days a Week</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <MapPin className="w-8 h-8 text-blue-200 mb-3 mx-auto" />
                <h3 className="text-white font-semibold mb-1">Prime Location</h3>
                <p className="text-blue-100 text-sm">Nancy Tower, Wanwadi</p>
                <p className="text-blue-200 text-xs mt-1">Opposite Kedari Petrol Pump</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <Phone className="w-8 h-8 text-blue-200 mb-3 mx-auto" />
                <h3 className="text-white font-semibold mb-1">Contact Us</h3>
                <p className="text-blue-100 text-sm">+91 75883 31335</p>
                <p className="text-blue-200 text-xs mt-1">Call or WhatsApp</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Eye className="w-8 h-8 text-white/60" />
        </div>
      </div>
    </div>
  );
}