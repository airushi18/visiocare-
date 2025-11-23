import { useState, useEffect, useRef } from 'react';
import { Clock, MapPin, Award, Sparkles, Users, Shield, Zap } from 'lucide-react';

export default function Features() {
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

  const features = [
    {
      icon: Clock,
      title: 'Extended Hours',
      description: 'Open until 10 PM daily - perfect for working professionals',
      stat: '10:30 AM - 10:00 PM',
      color: 'from-blue-500 to-cyan-500',
      delay: 0,
    },
    {
      icon: MapPin,
      title: 'Prime Location',
      description: 'Easy access opposite Kedari Petrol Pump in Wanwadi',
      stat: 'Nancy Tower',
      color: 'from-green-500 to-emerald-500',
      delay: 100,
    },
    {
      icon: Award,
      title: 'High Patient Ratings',
      description: '4.8/5 stars with 72+ verified reviews',
      stat: '4.8/5 Rating',
      color: 'from-yellow-500 to-orange-500',
      delay: 200,
    },
    {
      icon: Sparkles,
      title: 'Modern Equipment',
      description: 'State-of-the-art diagnostic and testing equipment',
      stat: 'Latest Tech',
      color: 'from-purple-500 to-pink-500',
      delay: 300,
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Certified optometrists with extensive training',
      stat: 'Professional Care',
      color: 'from-red-500 to-pink-500',
      delay: 400,
    },
    {
      icon: Shield,
      title: 'Personalized Care',
      description: 'Detailed consultations, not rushed appointments',
      stat: 'Patient-First',
      color: 'from-indigo-500 to-blue-500',
      delay: 500,
    },
    {
      icon: Zap,
      title: 'Quick Service',
      description: 'Walk-in adjustments and repairs available',
      stat: 'Fast Turnaround',
      color: 'from-orange-500 to-red-500',
      delay: 600,
    },
  ];

  return (
    <div ref={sectionRef} className="py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-blue-600 text-sm font-medium">Why Choose Visiocare</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Makes Us Different
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the Visiocare difference with our unique combination of expertise, technology, and care
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {features.slice(0, 4).map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`transform transition-all duration-1000 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${200 + feature.delay}ms` }}
              >
                <div className="group h-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600 mb-2">{feature.stat}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.slice(4).map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`transform transition-all duration-1000 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${600 + feature.delay}ms` }}
              >
                <div className="group h-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600 mb-2">{feature.stat}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`mt-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 md:p-12 shadow-2xl transform transition-all duration-1000 delay-1000 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-white mb-2">72+</div>
              <div className="text-blue-100">Happy Patients</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-blue-100">Professional Care</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">7</div>
              <div className="text-blue-100">Days a Week</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}