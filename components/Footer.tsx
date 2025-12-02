import React from 'react';
import { Facebook, Instagram, Twitter, PhoneCall } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-display font-bold text-white mb-2">Dr. Pratibha</h3>
            <p className="text-sm text-gray-400 mb-4 max-w-sm">Specialized Gynecology, Obstetrics & Infertility care in Al-Salmiya, Kuwait. Dedicated to providing compassionate and expert healthcare for women.</p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-teal-600 hover:text-white transition-all"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-teal-600 hover:text-white transition-all"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-teal-600 hover:text-white transition-all"><Twitter size={18} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Our Services</a></li>
              <li><a href="#appointment" className="hover:text-gold-400 transition-colors">Book Appointment</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Location Map</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-4">Emergency</h4>
             <p className="text-xs text-gray-500 mb-2">For medical emergencies, please visit the nearest hospital emergency room.</p>
             <a href="tel:+96522245759" className="flex items-center gap-2 text-teal-400 font-bold hover:text-teal-300">
               <PhoneCall size={16} /> +965 22245759
             </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Dr. Pratibha Clinic. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <button className="hover:text-white">English</button>
            <span className="text-gray-700">|</span>
            <button className="hover:text-white font-arabic">العربية</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;