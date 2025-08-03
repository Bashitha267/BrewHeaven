import React from 'react';
import { Heart, Coffee, Users, Award } from 'lucide-react';

const About = () => {
  const galleryImages = [
    'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/6347707/pexels-photo-6347707.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1833586/pexels-photo-1833586.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=800',
  ];

  return (
    <div className="py-16 bg-amber-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">About Brew Haven</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A story of passion, community, and the perfect cup of coffee
          </p>
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded in 2015, Brew Haven began as a dream to create more than just a coffee shop. 
                We envisioned a space where community meets quality, where every cup tells a story, 
                and where moments are savored as much as our carefully crafted beverages.
              </p>
              <p>
                Our founders, Sarah and Michael, traveled the world seeking the perfect coffee beans 
                and learning traditional brewing methods. They brought back not just exceptional coffee, 
                but a philosophy: that great coffee brings people together and creates lasting memories.
              </p>
              <p>
                Today, Brew Haven stands as a testament to that vision - a place where locals gather, 
                travelers find comfort, and everyone discovers their new favorite drink in an atmosphere 
                of warmth and welcome.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Coffee shop interior"
              className="rounded-2xl shadow-xl w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white rounded-xl p-8 shadow-lg">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality</h3>
              <p className="text-gray-600">
                We source only the finest beans and use artisanal brewing methods to ensure every cup is exceptional.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-8 shadow-lg">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-600">
                We believe in building connections and creating a space where everyone feels welcome and valued.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-8 shadow-lg">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Passion</h3>
              <p className="text-gray-600">
                Every drink we serve is crafted with love and attention to detail, from bean to cup.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-8 shadow-lg">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in everything we do, from our coffee to our customer service.
              </p>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer transform transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Meet Our Team</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-32 h-32 bg-amber-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="h-16 w-16 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sarah Martinez</h3>
              <p className="text-amber-600 font-medium mb-3">Co-Founder & Head Barista</p>
              <p className="text-gray-600">
                With over 10 years in the coffee industry, Sarah brings expertise in specialty coffee 
                and a passion for creating the perfect brew.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-amber-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Coffee className="h-16 w-16 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Michael Chen</h3>
              <p className="text-amber-600 font-medium mb-3">Co-Founder & Operations Manager</p>
              <p className="text-gray-600">
                Michael's background in hospitality and his love for community building make 
                Brew Haven the welcoming space it is today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;