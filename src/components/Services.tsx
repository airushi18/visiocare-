import { useState, useEffect, useRef } from 'react';
import { Eye, Baby, Monitor, Contact, Glasses, Droplets, Zap, Activity } from 'lucide-react';

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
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

  const services = [
    {
      icon: Eye,
      title: 'Complete Eye Health Check-Up',
      category: 'examinations',
      duration: '30-45 min',
      description: 'Comprehensive examination including visual acuity, refraction, eye pressure measurement, and retinal examination',
      features: ['Visual Acuity Testing', 'Refraction Test', 'Glaucoma Screening', 'Retinal Examination'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Baby,
      title: 'Pediatric Eye Examination',
      category: 'examinations',
      duration: '30-40 min',
      description: 'Age-appropriate vision screening for children including lazy eye and school readiness assessment',
      features: ['Refractive Error Check', 'Lazy Eye Screening', 'Eye Alignment Test', 'School Vision Assessment'],
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Monitor,
      title: 'Digital Eye Strain Assessment',
      category: 'examinations',
      duration: '30 min',
      description: 'Computer Vision Syndrome evaluation with blue light exposure assessment and ergonomic advice',
      features: ['CVS Evaluation', 'Blue Light Assessment', 'Computer Glasses Rx', 'Workstation Setup Advice'],
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Contact,
      title: 'Contact Lens Fitting',
      category: 'contact-lenses',
      duration: '45-60 min',
      description: 'Complete fitting service with corneal measurement, trial lenses, and insertion training',
      features: ['Corneal Measurement', 'Trial Lenses', 'Insertion Training', 'Follow-up Appointments'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Zap,
      title: 'Specialty Contact Lens Fitting',
      category: 'contact-lenses',
      duration: '60-90 min',
      description: 'Advanced fitting for keratoconus, irregular corneas, and complex prescriptions',
      features: ['Corneal Topography', 'Custom Lens Design', 'Extended Trial Period', 'Specialized Care'],
      color: 'from-orange-500 to-amber-500',
    },
    {
      icon: Glasses,
      title: 'Eyeglasses Prescription',
      category: 'vision-correction',
      duration: '45-60 min',
      description: 'Complete refraction testing with frame consultation and lens recommendations',
      features: ['Frame Consultation', 'Lens Type Selection', 'Frame Fitting', 'Wide Range Options'],
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: Monitor,
      title: 'Computer Glasses',
      category: 'vision-correction',
      duration: '30-40 min',
      description: 'Specialized prescription for optimal screen viewing with blue light protection',
      features: ['Digital Strain Assessment', 'Blue Light Filtering', 'Anti-reflective Coating', 'Custom Distance Optimization'],
      color: 'from-blue-600 to-violet-600',
    },
    {
      icon: Droplets,
      title: 'Dry Eye Evaluation',
      category: 'specialized',
      duration: '30 min',
      description: 'Comprehensive dry eye assessment with treatment recommendations',
      features: ['Tear Film Assessment', 'Meibomian Gland Check', 'Ocular Surface Exam', 'Treatment Plan'],
      color: 'from-sky-500 to-blue-500',
    },
    {
      icon: Activity,
      title: 'Pre-LASIK Consultation',
      category: 'specialized',
      duration: '45-60 min',
      description: 'Complete evaluation to determine LASIK candidacy with detailed measurements',
      features: ['Corneal Thickness Test', 'Corneal Topography', 'Pupil Size Measurement', 'Stability Assessment'],
      color: 'from-red-500 to-pink-500',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'examinations', label: 'Eye Examinations' },
    { id: 'contact-lenses', label: 'Contact Lenses' },
    { id: 'vision-correction', label: 'Vision Correction' },
    { id: 'specialized', label: 'Specialized Care' },
  ];

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter(service => service.category === activeCategory);

  return (
    <div ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive Eye Care Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From routine exams to specialized treatments, we provide complete optometry services
          </p>
        </div>

        <div className={`flex flex-wrap justify-center gap-3 mb-12 transform transition-all duration-1000 delay-200 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`transform transition-all duration-1000 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <div className="group h-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded-full mb-3">
                    {service.duration}
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="mt-6 w-full px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                    Book This Service
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}