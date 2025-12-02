import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Activity, Baby } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: '1',
    title: 'General Consultation',
    description: 'Comprehensive women’s health check-ups, diagnosis, and treatment plans tailored to your needs.',
    icon: Stethoscope,
  },
  {
    id: '2',
    title: 'Ultrasound Scanning (Sonar)',
    description: 'High-precision imaging for pregnancy monitoring, fetal health checks, and diagnostic purposes.',
    icon: Baby,
  },
  {
    id: '3',
    title: 'IUCD Insertion / Removal',
    description: 'Safe and professional family planning services including Copper T and Hormonal IUDs.',
    icon: Activity,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-stone-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">Our Medical Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Providing specialized care with state-of-the-art facilities and a patient-first approach.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-b-4 border-transparent hover:border-gold-400 group relative overflow-hidden"
            >
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-700 mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                  <service.icon size={32} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
                
                <a href="#appointment" className="inline-block mt-6 text-teal-600 font-semibold text-sm group-hover:text-gold-600 transition-colors">
                  Book Service &rarr;
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;