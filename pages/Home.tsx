import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section 
        className="relative h-screen min-h-[600px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")' }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 tracking-tight animate-fade-in-up">
            Salt <span className="text-primary">n</span> Pepper
          </h1>
          <p className="font-sans text-xl md:text-2xl text-stone-200 mb-10 font-light tracking-wide uppercase">
            Classic Flavours — Modern Taste
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/menu" 
              className="bg-primary hover:bg-orange-700 text-white font-medium py-3 px-8 rounded-sm transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Explore Menu
            </Link>
            <Link 
              to="/reservation" 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-secondary text-white font-medium py-3 px-8 rounded-sm transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <Star className="w-8 h-8 text-primary mx-auto mb-6" />
          <h2 className="font-serif text-4xl text-secondary mb-6">Culinary Excellence</h2>
          <p className="text-stone-600 leading-relaxed text-lg max-w-2xl mx-auto">
            Experience a symphony of flavors crafted with passion. At Salt n Pepper, we source the finest local ingredients to create dishes that honor tradition while embracing modern culinary artistry.
          </p>
          <div className="mt-10">
            <Link to="/about" className="inline-flex items-center text-primary font-medium hover:text-orange-800 transition-colors">
              Our Story <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Dish Section */}
      <section className="py-20 px-4 bg-stone-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
             <img 
               src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
               alt="Featured Dish" 
               className="rounded-lg shadow-xl w-full h-[400px] object-cover"
             />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">Chef's Special</span>
            <h2 className="font-serif text-4xl text-secondary mt-2 mb-6">Pan-Seared Scallops</h2>
            <p className="text-stone-600 mb-6 text-lg">
              Fresh Atlantic scallops seared to perfection, served on a bed of cauliflower purée with crispy pancetta and a drizzle of truffle oil. A dish that defines our philosophy.
            </p>
            <Link to="/menu" className="text-secondary border-b-2 border-primary pb-1 hover:text-primary transition-colors">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;