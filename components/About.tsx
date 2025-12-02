import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Globe, GraduationCap, Award } from 'lucide-react';
import { Language } from '../types';

const About: React.FC = () => {
  const languages = Object.values(Language);
  
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Stats Grid */}
          <div className="lg:w-1/3 grid grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-teal-50 p-6 rounded-2xl border border-teal-100 flex flex-col items-center justify-center text-center"
            >
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-3 text-teal-600">
                <Globe size={24} />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 font-display">13+</h3>
              <p className="text-sm text-gray-600">Years in Kuwait</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-gold-50 p-6 rounded-2xl border border-gold-100 flex flex-col items-center justify-center text-center"
            >
              <div className="w-12 h-12 bg-gold-100 rounded-full flex items-center justify-center mb-3 text-gold-600">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 font-display">7+</h3>
              <p className="text-sm text-gray-600">Years in India</p>
            </motion.div>

             <div className="col-span-2 bg-gradient-to-r from-teal-600 to-teal-800 p-8 rounded-2xl text-white shadow-xl flex flex-col justify-center items-center text-center relative overflow-hidden">
                <Award className="w-16 h-16 text-teal-400 mb-4 opacity-50 absolute -right-4 -top-4 rotate-12" />
                <h3 className="text-2xl font-bold font-display mb-2">Verified Listing</h3>
                <p className="text-teal-100 text-sm">Recognized as one of the most popular Indian Gynecologists in the region.</p>
             </div>
          </div>

          {/* Text Content */}
          <div className="lg:w-2/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-teal-600 font-semibold tracking-wider uppercase mb-2">About The Doctor</h4>
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">Expert Care for Every Stage of Womanhood</h2>
              
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Dr. Pratibha is a highly respected specialist in Gynecology, Obstetrics, and Infertility treatment. 
                With a deep understanding of women's health issues and over two decades of combined international experience, 
                she provides compassionate, evidence-based care to patients from diverse cultural backgrounds.
              </p>

              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Globe size={20} className="text-gold-500" />
                  Languages Spoken
                </h3>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang, index) => (
                    <motion.span 
                      key={lang}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-transparent hover:border-teal-300 hover:bg-teal-50 transition-colors cursor-default"
                    >
                      {lang}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {["Specialized Infertility Treatments", "High-Risk Pregnancy Care", "Adolescent Gynecology"].map((item) => (
                   <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="text-teal-500 w-5 h-5 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{item}</span>
                   </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;