import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Navigation, ExternalLink } from 'lucide-react';
import GeometricPattern from './GeometricPattern';

const Location: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-50/50 skew-x-12 translate-x-32 z-0 pointer-events-none"></div>
       <GeometricPattern className="text-teal-900 z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">Visit Our Clinic</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Conveniently located in the heart of Al-Salmiya. We look forward to welcoming you.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Details Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col h-full">
            
            {/* Address Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] border border-gray-100 flex items-start gap-4 relative overflow-hidden group flex-shrink-0"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-teal-50 rounded-bl-[80px] -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 text-teal-600 z-10">
                <MapPin size={24} />
              </div>
              <div className="z-10">
                <h3 className="font-bold text-gray-900 text-lg mb-1">Address</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">
                  9th Floor, Etihad Medical Center<br />
                  Salmiya Amman Street, Al-Salmiya, Kuwait
                </p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-teal-600 font-semibold text-sm hover:text-teal-800 transition-colors"
                >
                  Get Directions <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>

            {/* Contact Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] border border-gray-100 flex items-start gap-4 relative overflow-hidden group flex-shrink-0"
            >
               <div className="absolute top-0 right-0 w-20 h-20 bg-gold-50 rounded-bl-[80px] -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
              <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center flex-shrink-0 text-gold-600 z-10">
                <Phone size={24} />
              </div>
              <div className="z-10 w-full">
                <h3 className="font-bold text-gray-900 text-lg mb-3">Contact Details</h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                        <span className="text-sm text-gray-500">Clinic Reception</span>
                        <a href="tel:+96522245759" className="font-semibold text-gray-800 hover:text-teal-600 transition-colors">+965 22245759</a>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Mobile / WhatsApp</span>
                        <a href="tel:+96590056421" className="font-semibold text-gray-800 hover:text-teal-600 transition-colors">+965 90056421</a>
                    </div>
                </div>
              </div>
            </motion.div>

            {/* Hours Card */}
            <div className="bg-gradient-to-br from-teal-900 to-teal-800 p-8 rounded-2xl text-white shadow-xl relative overflow-hidden flex-grow flex flex-col justify-center">
               {/* Pattern overlay */}
               <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
               
               <div className="relative z-10">
                   <div className="flex items-center gap-3 mb-6">
                      <Clock className="text-gold-400" />
                      <h3 className="font-bold text-xl font-display">Working Hours</h3>
                   </div>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-sm border-b border-teal-700 pb-3">
                        <span className="text-teal-100">Mon - Thu</span>
                        <div className="text-right">
                            <span className="block font-semibold">9:00 AM – 1:00 PM</span>
                            <span className="block font-semibold">5:00 PM – 8:00 PM</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-sm border-b border-teal-700 pb-3">
                        <span className="text-teal-100">Sat - Sun</span>
                        <div className="text-right">
                            <span className="block font-semibold">9:00 AM – 1:00 PM</span>
                            <span className="block font-semibold">5:00 PM – 8:00 PM</span>
                        </div>
                      </div>
                       <div className="flex justify-between items-center text-sm pt-1">
                        <span className="text-red-300 font-medium">Friday</span>
                        <span className="bg-red-500/20 text-red-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Closed</span>
                      </div>
                   </div>
               </div>
            </div>

          </div>

          {/* Map Column (7 cols) */}
          <div className="lg:col-span-7 h-full min-h-[500px] lg:min-h-0 relative">
             <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="bg-white p-3 rounded-2xl shadow-2xl border border-gray-100 relative z-10 h-full flex flex-col"
                >
                    <div className="relative rounded-xl overflow-hidden flex-grow w-full h-full isolate group">
                        <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3477.534271810574!2d48.06834077617658!3d29.354562475278383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fcf9d3c5c5c5c5d%3A0x1234567890abcdef!2sEtihad%20Medical%20Center!5e0!3m2!1sen!2skw!4v1700000000000!5m2!1sen!2skw" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen={true} 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full h-full absolute inset-0 transition-all duration-700 filter sepia-[0.1] grayscale-[0.2] contrast-[1.1] opacity-90 group-hover:filter-none group-hover:opacity-100"
                        ></iframe>

                        {/* Interactive overlay that disappears on hover interaction, or acts as a click target */}
                        <div className="absolute bottom-6 left-6 right-6 pointer-events-none z-20">
                            <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 flex items-center justify-between transform translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">Etihad Medical Center</p>
                                    <p className="text-xs text-gray-500">9th Floor • Al-Salmiya</p>
                                </div>
                                <a 
                                    href="https://maps.google.com" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="bg-teal-600 text-white p-3 rounded-full shadow-lg hover:bg-teal-700 transition-colors pointer-events-auto"
                                >
                                    <Navigation size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
                
                {/* Decorative background element for the map */}
                <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold-300/30 rounded-3xl -z-10"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Location;