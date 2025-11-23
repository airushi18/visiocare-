import { useState, useEffect, useRef } from 'react';
import { BookOpen, ArrowRight, Calendar, User } from 'lucide-react';

export default function Blog() {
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

  const blogPosts = [
    {
      title: 'Digital Eye Strain: The IT Professional\'s Guide',
      excerpt: 'Learn how to protect your eyes from prolonged screen time with practical tips and solutions.',
      category: 'Eye Health',
      author: 'Dr. Visiocare Team',
      date: '2024-11-15',
      image: 'https://images.pexels.com/photos/6224/hands-people-woman-working.jpg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Contact Lenses 101: Everything First-Time Wearers Need',
      excerpt: 'Complete guide for first-time contact lens wearers including care, insertion, and safety tips.',
      category: 'Contact Lenses',
      author: 'Dr. Visiocare Team',
      date: '2024-11-12',
      image: 'https://images.pexels.com/photos/5752282/pexels-photo-5752282.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Children\'s Eye Health: When to Schedule First Exam',
      excerpt: 'Understanding the importance of early eye examinations for children and what to expect.',
      category: 'Pediatric Care',
      author: 'Dr. Visiocare Team',
      date: '2024-11-10',
      image: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-pink-500 to-rose-500',
    },
    {
      title: 'Blue Light Glasses: Do They Really Work?',
      excerpt: 'Separating fact from fiction about blue light glasses and their benefits for eye health.',
      category: 'Technology',
      author: 'Dr. Visiocare Team',
      date: '2024-11-08',
      image: 'https://images.pexels.com/photos/4226256/pexels-photo-4226256.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      title: '5 Foods That Boost Eye Health Naturally',
      excerpt: 'Discover nutrient-rich foods that can help maintain and improve your vision naturally.',
      category: 'Nutrition',
      author: 'Dr. Visiocare Team',
      date: '2024-11-05',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-orange-500 to-amber-500',
    },
    {
      title: 'Understanding Your Eyeglass Prescription',
      excerpt: 'Decode the numbers and abbreviations on your eyeglass prescription with our expert guide.',
      category: 'Vision Care',
      author: 'Dr. Visiocare Team',
      date: '2024-11-03',
      image: 'https://images.pexels.com/photos/947885/pexels-photo-947885.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-teal-500 to-cyan-500',
    },
  ];

  return (
    <div ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span className="text-blue-600 text-sm font-medium">Eye Care Blog</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Latest Eye Care Tips & Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert advice on eye health, vision care, and the latest optometry trends
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className={`transform transition-all duration-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="group h-full bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-blue-200 will-change-transform">
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className={`absolute top-4 left-4 px-3 py-1 bg-gradient-to-r ${post.color} text-white text-sm font-medium rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {post.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col h-full">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3 group-hover:text-blue-500 transition-colors">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span>{post.author}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 group-hover:translate-x-1 transition-transform duration-300">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3 flex-grow group-hover:text-gray-700 transition-colors">
                    {post.excerpt}
                  </p>

                  <button className="inline-flex items-center space-x-2 text-blue-600 font-medium hover:text-blue-700 transition-all duration-300 group/btn">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 transform transition-all duration-1000 delay-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-xl">
            View All Articles
          </button>
        </div>
      </div>
    </div>
  );
}