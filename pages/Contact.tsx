import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
      return;
    }
    alert(`Thanks ${formData.name}, we received your message!`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl font-bold text-secondary mb-4">Get in Touch</h1>
          <p className="text-stone-600">We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="bg-stone-50 p-8 rounded-2xl shadow-sm border border-stone-100">
            <h2 className="font-serif text-2xl mb-8 text-secondary">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="text-primary w-6 h-6 mt-1 mr-4" />
                <div>
                  <h3 className="font-bold text-secondary">Address</h3>
                  <p className="text-stone-600">123 Culinary Avenue<br />Food District, FD 90210</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-primary w-6 h-6 mt-1 mr-4" />
                <div>
                  <h3 className="font-bold text-secondary">Phone</h3>
                  <p className="text-stone-600">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="text-primary w-6 h-6 mt-1 mr-4" />
                <div>
                  <h3 className="font-bold text-secondary">Email</h3>
                  <p className="text-stone-600">hello@saltnpepper.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  placeholder="Your message..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-secondary text-white font-bold py-3 px-8 rounded-lg hover:bg-stone-800 transition-colors w-full sm:w-auto"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;