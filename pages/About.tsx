import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-secondary py-24 px-4 text-center">
        <h1 className="font-serif text-5xl text-white font-bold mb-4">Our Story</h1>
        <p className="text-stone-400 max-w-2xl mx-auto">Where tradition meets innovation on a plate.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-20">
        {/* History Section */}
        <div className="flex flex-col md:flex-row gap-16 items-center mb-24">
           <div className="w-full md:w-1/2">
             <div className="grid grid-cols-2 gap-4">
               <img src="https://picsum.photos/400/500" alt="Restaurant interior" className="rounded-lg w-full h-full object-cover translate-y-8" />
               <img src="https://picsum.photos/400/501" alt="Chef cooking" className="rounded-lg w-full h-full object-cover" />
             </div>
           </div>
           <div className="w-full md:w-1/2">
             <h2 className="font-serif text-3xl text-secondary mb-6 font-bold">A Decade of Passion</h2>
             <p className="text-stone-600 mb-4 leading-relaxed">
               Founded in 2014, Salt n Pepper began as a small bistro in the heart of the city. Our founder, Chef Gustav, wanted to create a space where the simplicity of classic ingredients could shine through modern techniques.
             </p>
             <p className="text-stone-600 leading-relaxed">
               Over the years, we have grown into a beloved culinary destination. Despite our evolution, our core philosophy remains unchanged: food should be an experience, a memory, and a joy.
             </p>
           </div>
        </div>

        {/* Mission Section */}
        <div className="bg-stone-50 rounded-2xl p-10 md:p-16 text-center shadow-inner">
          <h2 className="font-serif text-3xl text-secondary mb-8 font-bold">Our Mission</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-4">
              <div className="text-primary text-4xl mb-4 font-serif">01</div>
              <h3 className="font-bold text-lg mb-2">Quality First</h3>
              <p className="text-stone-500 text-sm">We never compromise on ingredients. If it's not fresh, it's not on the plate.</p>
            </div>
            <div className="p-4">
               <div className="text-primary text-4xl mb-4 font-serif">02</div>
              <h3 className="font-bold text-lg mb-2">Sustainable Sourcing</h3>
              <p className="text-stone-500 text-sm">We work closely with local farmers to reduce our carbon footprint.</p>
            </div>
            <div className="p-4">
               <div className="text-primary text-4xl mb-4 font-serif">03</div>
              <h3 className="font-bold text-lg mb-2">Exceptional Service</h3>
              <p className="text-stone-500 text-sm">Every guest is family. We strive to make your visit unforgettable.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;