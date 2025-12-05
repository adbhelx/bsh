import React from 'react';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { companyInfo } from '../mock';

const HeroSection = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-b from-blue-50 to-white py-20 md:py-28 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center" dir="rtl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-900 px-4 py-2 rounded-full mb-6 animate-fade-in">
              <CheckCircle size={18} className="text-blue-700" />
              <span className="text-sm font-medium">الشريك الموثوق في اليمن</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="text-blue-900">{companyInfo.name}</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-700 mb-4 font-medium">
              {companyInfo.tagline}
            </p>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              {companyInfo.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                onClick={() => scrollToSection('services')}
                size="lg"
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                استكشف خدماتنا
                <ArrowLeft className="mr-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button
                onClick={() => scrollToSection('contact')}
                size="lg"
                variant="outline"
                className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-6 text-lg font-medium transition-all duration-300"
              >
                تواصل معنا
              </Button>
            </div>

            {/* Key Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { text: 'منتجات عالية الجودة', icon: '✓' },
                { text: 'أسعار تنافسية', icon: '✓' },
                { text: 'دعم فني متواصل', icon: '✓' },
                { text: 'توصيل لجميع المحافظات', icon: '✓' }
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center gap-2 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <span className="text-green-600 font-bold text-xl">{feature.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default HeroSection;