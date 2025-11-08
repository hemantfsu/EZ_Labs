import React, { useState } from 'react';

const Services = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const services = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: 'Web Development',
      description: 'Building responsive, fast, and scalable web applications using modern frameworks like React, Next.js, and more.',
      gradient: 'from-blue-500 to-cyan-500',
      hoverColor: 'group-hover:text-blue-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Mobile Apps',
      description: 'Creating beautiful native and cross-platform mobile applications that users love to engage with.',
      gradient: 'from-purple-500 to-pink-500',
      hoverColor: 'group-hover:text-purple-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      title: 'UI/UX Design',
      description: 'Crafting intuitive and visually stunning interfaces that provide exceptional user experiences.',
      gradient: 'from-orange-500 to-red-500',
      hoverColor: 'group-hover:text-orange-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      title: 'Cloud Solutions',
      description: 'Deploying and managing scalable cloud infrastructure for reliable and secure applications.',
      gradient: 'from-teal-500 to-green-500',
      hoverColor: 'group-hover:text-teal-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Data Analytics',
      description: 'Transforming raw data into actionable insights to drive better business decisions.',
      gradient: 'from-indigo-500 to-purple-500',
      hoverColor: 'group-hover:text-indigo-500'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Performance Optimization',
      description: 'Optimizing applications for speed, efficiency, and better user engagement.',
      gradient: 'from-yellow-500 to-orange-500',
      hoverColor: 'group-hover:text-yellow-600'
    }
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            What We Do Best
          </h2>
          <p className="text-gray-600 text-lg">
            We offer a comprehensive range of services to help you achieve your digital goals.
            From concept to deployment, we've got you covered.
          </p>
        </div>

        {/* Services Grid with Advanced Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative bg-white p-8 rounded-2xl border-2 border-gray-100 
                         transition-all duration-500 cursor-pointer overflow-hidden
                         hover:shadow-2xl hover:-translate-y-3 hover:border-transparent"
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Animated border gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`}></div>

              {/* Icon with rotation effect */}
              <div className={`relative w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center 
                            text-white mb-6 transform group-hover:scale-110 group-hover:rotate-6
                            transition-all duration-500 shadow-lg group-hover:shadow-2xl`}>
                <div className="transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                {/* Pulse effect */}
                {hoveredCard === index && (
                  <div className="absolute inset-0 rounded-xl bg-white animate-ping opacity-25"></div>
                )}
              </div>

              {/* Title with gradient on hover */}
              <h3 className={`text-xl font-bold text-gray-900 mb-3 transition-all duration-300 ${service.hoverColor}`}>
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-4 group-hover:text-gray-700 transition-colors">
                {service.description}
              </p>

              {/* Animated "Learn More" Link */}
              <div className={`flex items-center font-medium transition-all duration-300
                             ${hoveredCard === index ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}
                             bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                <span>Learn more</span>
                <svg 
                  className={`w-4 h-4 ml-2 transition-transform duration-300 ${hoveredCard === index ? 'translate-x-2' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  style={{ stroke: 'url(#gradient)' }}
                >
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>

              {/* Decorative corner element */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 
                             rounded-bl-full transition-all duration-500 transform translate-x-10 -translate-y-10 
                             group-hover:translate-x-0 group-hover:translate-y-0`}>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
