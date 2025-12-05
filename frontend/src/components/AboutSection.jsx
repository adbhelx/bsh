import React from 'react';
import { Award, Users, TrendingUp, Shield } from 'lucide-react';
import { stats, features } from '../mock';
import { Card, CardContent } from './ui/card';

const iconMap = {
  Award: Award,
  DollarSign: TrendingUp,
  Wrench: Shield,
  Truck: Users
};

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <div className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6" dir="rtl">
            {stats.map((stat) => (
              <Card key={stat.id} className="text-center bg-white hover:shadow-lg transition-shadow">
                <CardContent className="py-8">
                  <div className="text-4xl md:text-5xl font-bold text-blue-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div dir="rtl">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              من نحن؟
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              مجموعة صالح الرياشي للتجارة والاستثمار هي شركة رائدة في اليمن، متخصصة في توفير حلول متكاملة في مجالات الطاقة المتجددة والمعدات الصناعية والزراعية.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              نفخر بخبرتنا الممتدة لأكثر من 15 عاماً في خدمة السوق اليمني، حيث نلتزم بتقديم أفضل المنتجات والخدمات لعملائنا، مع التركيز على الجودة العالية والأسعار التنافسية.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              رؤيتنا هي أن نكون الخيار الأول للشركات والأفراد الباحثين عن حلول مبتكرة وموثوقة في مجالات الطاقة والمعدات، مع المساهمة في التنمية المستدامة في اليمن.
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/IMG-20251205-WA0006.jpg"
                alt="عن الشركة"
                className="rounded-2xl shadow-lg h-64 w-full object-cover"
              />
              <img
                src="/images/IMG-20251205-WA0002.jpg"
                alt="منتجاتنا"
                className="rounded-2xl shadow-lg h-64 w-full object-cover mt-8"
              />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div dir="rtl">
          <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            لماذا تختارنا؟
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const IconComponent = iconMap[feature.icon] || Award;
              return (
                <Card
                  key={feature.id}
                  className="text-center hover:shadow-lg transition-all duration-300 border-2 hover:border-blue-200"
                >
                  <CardContent className="py-8">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="text-blue-900" size={32} />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;