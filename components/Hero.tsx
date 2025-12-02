import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, MapPin, Star, ShieldCheck } from 'lucide-react';
import GeometricPattern from './GeometricPattern';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 md:pt-20 overflow-hidden bg-gradient-to-b from-stone-50 via-white to-teal-50/40">
      <GeometricPattern className="text-teal-900 opacity-[0.02]" />
      
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-100/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold-100/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 grid md:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Text Content - Spans 7 cols */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 text-center md:text-left md:pl-10 lg:pl-16"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gold-200 rounded-full mb-8 shadow-[0_2px_10px_rgba(234,179,8,0.1)] hover:shadow-[0_4px_15px_rgba(234,179,8,0.2)] transition-shadow cursor-default"
          >
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-sm">
              <Star size={10} className="text-white fill-white" />
            </div>
            <span className="text-xs font-bold text-gray-700 tracking-widest uppercase">Kuwait's Trusted Specialist</span>
          </motion.div>

          {/* Heading */}
          <h1 className="font-display text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-6 tracking-tight">
            Dr. Pratibha
            <span className="block text-3xl lg:text-4xl mt-2 text-teal-700 font-sans font-medium tracking-normal opacity-90">
              Expert Gynecologist
            </span>
          </h1>
          
          {/* Separator */}
          <div className="h-1.5 w-24 bg-gradient-to-r from-gold-400 to-transparent rounded-full mb-8 mx-auto md:mx-0 opacity-80"></div>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto md:mx-0 font-light leading-relaxed">
            Dedicated to <span className="text-teal-800 font-semibold">Women's Health & Infertility</span>. 
            Over 20 years of compassionate care, bringing hope and healing to families across India & Kuwait.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <motion.a 
              href="#appointment"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-teal-700 text-white rounded-xl shadow-lg shadow-teal-700/20 flex items-center justify-center gap-3 font-semibold text-lg hover:bg-teal-800 transition-colors group"
            >
              <Calendar className="w-5 h-5 group-hover:animate-pulse" />
              <span>Book Appointment</span>
            </motion.a>
            <motion.a 
              href="tel:+96522245759"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl shadow-sm hover:border-gold-400 hover:text-gold-600 flex items-center justify-center gap-3 font-semibold text-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>Call Clinic</span>
            </motion.a>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-gray-200/60 flex flex-wrap justify-center md:justify-start gap-x-12 gap-y-4">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                   <ShieldCheck size={20} />
                </div>
                <div className="text-left">
                   <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Experience</p>
                   <p className="font-display font-bold text-gray-900">20+ Years</p>
                </div>
             </div>
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                   <MapPin size={20} />
                </div>
                <div className="text-left">
                   <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Location</p>
                   <p className="font-display font-bold text-gray-900">Salmiya, Kuwait</p>
                </div>
             </div>
          </div>
        </motion.div>

        {/* Image / Visual - Spans 5 cols */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-5 relative"
        >
          <div className="relative w-full max-w-sm mx-auto">
            {/* Background Arch Border */}
            <div className="absolute inset-0 border-[3px] border-gold-400/30 rounded-t-[160px] rounded-b-[40px] translate-x-4 translate-y-4 z-0"></div>
            
            {/* Image Container */}
            <div className="relative bg-gradient-to-b from-gray-100 to-white rounded-t-[160px] rounded-b-[40px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-10 aspect-[3/4]">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80" 
                alt="Dr. Pratibha" 
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
              
              {/* Image Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 via-transparent to-transparent opacity-60"></div>

              {/* Floating Badge */}
               <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-white/40 max-w-[140px]"
              >
                <div className="text-3xl font-bold text-teal-700 font-display leading-none">13+</div>
                <div className="text-xs text-gray-600 font-medium mt-1">Years in Kuwait</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;