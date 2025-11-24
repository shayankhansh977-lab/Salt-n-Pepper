import React, { useState } from 'react';
import { ReservationFormData } from '../types';
import { Calendar, Clock, User, Users } from 'lucide-react';

const Reservation: React.FC = () => {
  const [formData, setFormData] = useState<ReservationFormData>({
    fullName: '',
    guests: 2,
    date: '',
    time: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic Validation
    if (!formData.fullName || !formData.date || !formData.time) {
      alert("Please fill in all fields");
      return;
    }

    // Simulate API call
    setStatus('success');
    setTimeout(() => {
      setFormData({ fullName: '', guests: 2, date: '', time: '' });
      setStatus('idle');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-stone-100 py-20 px-4 flex items-center justify-center">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Decorative Side (Hidden on Mobile) */}
        <div className="hidden md:block w-1/3 bg-secondary relative">
           <img 
             src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
             alt="Restaurant Table" 
             className="absolute inset-0 w-full h-full object-cover opacity-60"
           />
           <div className="absolute inset-0 flex items-center justify-center p-8">
             <div className="text-white text-center">
               <h3 className="font-serif text-3xl mb-4">Book a Table</h3>
               <p className="font-light text-sm text-stone-300">We look forward to hosting you.</p>
             </div>
           </div>
        </div>

        {/* Form Side */}
        <div className="w-full md:w-2/3 p-10">
          <h2 className="font-serif text-3xl text-secondary mb-8 text-center md:text-left">Reservation</h2>
          
          {status === 'success' ? (
            <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center animate-fade-in">
              <h3 className="font-bold text-xl mb-2">Confirmed!</h3>
              <p>Thank you, {formData.fullName}. Your table is reserved.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="relative">
                <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-stone-400 w-5 h-5" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-stone-700 mb-1">Number of People</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 text-stone-400 w-5 h-5" />
                  <input
                    type="number"
                    name="guests"
                    min="1"
                    max="20"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-sm font-medium text-stone-700 mb-1">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 text-stone-400 w-5 h-5" />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-stone-700 mb-1">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 text-stone-400 w-5 h-5" />
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-3 rounded-lg shadow-md hover:bg-orange-700 transform hover:-translate-y-1 transition-all duration-200"
              >
                Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reservation;