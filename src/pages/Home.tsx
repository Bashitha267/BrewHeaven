import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Clock, MapPin } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop)',
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Welcome to
            <span className="block text-amber-400">Brew Haven</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Where every cup tells a story and every moment is crafted with passion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              View Menu <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/reserve"
              className="border-2 border-white text-white hover:bg-white hover:text-amber-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Reserve Table
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Brew Haven?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of quality, comfort, and community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <Coffee className="h-10 w-10 text-amber-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Premium Coffee</h3>
              <p className="text-gray-600 leading-relaxed">
                Sourced from the finest coffee beans around the world, roasted to perfection daily
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <Clock className="h-10 w-10 text-amber-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Fresh Daily</h3>
              <p className="text-gray-600 leading-relaxed">
                Everything made fresh daily, from our pastries to our signature blends
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-200 transition-colors">
                <MapPin className="h-10 w-10 text-amber-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Cozy Atmosphere</h3>
              <p className="text-gray-600 leading-relaxed">
                A warm, welcoming space perfect for work, study, or catching up with friends
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-amber-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience Brew Haven?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join us for an unforgettable coffee experience that will awaken your senses
          </p>
          <Link
            to="/reserve"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
          >
            Reserve Your Table <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;