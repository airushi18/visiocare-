import { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: [
        'Shop No 11, Ground Floor',
        'Nancy Tower, Flower Valley Lane',
        'Opposite Kedari Petrol Pump',
        'Wanwadi, Pune - 411040',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 75883 31335', 'Available during clinic hours'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@visiocareoptometry.com', 'We respond within 24 hours'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      details: ['Monday - Sunday', '10:30 AM - 10:00 PM', 'Open 7 days a week'],
      color: 'from-orange-500 to-amber-500',
    },
  ];

  return (
    <div ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? We're here to help. Visit us or reach out through any of these channels
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className={`transform transition-all duration-1000 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="group h-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`grid lg:grid-cols-2 gap-8 transform transition-all duration-1000 delay-600 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 shadow-2xl text-white">
            <h3 className="text-2xl font-bold mb-6">Find Us on the Map</h3>
            <div className="aspect-video bg-white/10 rounded-2xl mb-6 overflow-hidden border border-white/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.4242!2d73.9142!3d18.4861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDI5JzEwLjAiTiA3M8KwNTQnNTEuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Visiocare Location"
              />
            </div>
            <button className="w-full px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2">
              <Navigation className="w-5 h-5" />
              <span>Get Directions</span>
            </button>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 border border-gray-100 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <a
                  href="tel:+917588331335"
                  className="flex items-center space-x-4 p-4 bg-white rounded-xl hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Call Now</div>
                    <div className="font-semibold text-gray-900">+91 75883 31335</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/917588331335"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 bg-white rounded-xl hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-600 to-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">WhatsApp</div>
                    <div className="font-semibold text-gray-900">Chat with us</div>
                  </div>
                </a>

                <a
                  href="mailto:info@visiocareoptometry.com"
                  className="flex items-center space-x-4 p-4 bg-white rounded-xl hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Email Us</div>
                    <div className="font-semibold text-gray-900">info@visiocareoptometry.com</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-6 text-white shadow-lg">
              <h4 className="font-bold mb-2">Walk-ins Welcome!</h4>
              <p className="text-blue-100 text-sm">
                No appointment? No problem! We accept walk-ins for quick services like frame adjustments and consultations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}