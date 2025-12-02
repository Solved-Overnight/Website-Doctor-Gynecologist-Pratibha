
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle, Sparkles, User, ShieldCheck } from 'lucide-react';
import { FAQItem } from '../types';

// Sample data
const faqData: FAQItem[] = [
  { id: '1', question: 'Do you offer 3D/4D Ultrasound?', status: 'pending', asker: 'Mary' },
  { id: '2', question: 'What are the consultation hours on Saturday?', status: 'answered', answer: 'We are open on Saturdays from 9:00 AM – 1:00 PM and 5:00 PM – 8:00 PM. We recommend booking in advance.', asker: 'Zainab' },
  { id: '3', question: 'Is IUCD insertion painful?', status: 'pending', asker: 'Jisha' },
  { id: '4', question: 'Do you treat PCOS related infertility?', status: 'answered', answer: 'Yes, Dr. Pratibha specializes in hormonal imbalances and comprehensive infertility treatments, including personalized PCOS management plans.', asker: 'Fatima' },
  { id: '5', question: 'Are walk-ins accepted or appointment only?', status: 'answered', answer: 'While we try to accommodate urgent cases, we highly recommend booking an appointment to minimize waiting times and ensure quality care.', asker: 'Lakshmi' },
  { id: '6', question: 'What languages does the doctor speak?', status: 'answered', answer: 'Dr. Pratibha is multilingual and fluent in English, Arabic, Hindi, Malayalam, Tamil, Kannada, and Telugu.', asker: 'Sarah' },
  { id: '7', question: 'Is parking available at Etihad Medical Center?', status: 'pending', asker: 'Nora' },
  { id: '8', question: 'Do you accept insurance?', status: 'pending', asker: 'Anjali' },
];

const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-stone-50 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      {/* Ambient Gradient Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-100/30 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-100/30 rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-gold-200 rounded-full shadow-sm mb-6"
          >
            <Sparkles size={14} className="text-gold-500" />
            <span className="text-xs font-bold text-gray-600 tracking-widest uppercase">Patient Support</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
            Common Questions
          </h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto font-light">
            Everything you need to know about our clinic, procedures, and patient care policies.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {faqData.map((item, index) => {
            const isOpen = openId === item.id;
            const isAnswered = item.status === 'answered';

            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05 }}
                className={`group rounded-2xl transition-all duration-300 border h-fit ${
                  isOpen 
                    ? 'bg-white border-teal-200 shadow-[0_8px_30px_rgb(0,0,0,0.06)]' 
                    : 'bg-white border-white/50 hover:border-teal-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_20px_rgb(0,0,0,0.04)]'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full flex items-stretch text-left outline-none relative overflow-hidden rounded-2xl"
                >
                  {/* Sidebar Number */}
                  <div className={`w-14 md:w-16 flex-shrink-0 flex items-center justify-center border-r transition-colors duration-300 ${
                     isOpen ? 'bg-teal-50 border-teal-100 text-teal-600' : 'bg-gray-50/50 border-gray-100 text-gray-400 group-hover:text-teal-400'
                  }`}>
                    <span className="font-display text-xl font-bold">
                       {index < 9 ? `0${index + 1}` : index + 1}
                    </span>
                  </div>

                  {/* Main Content Area */}
                  <div className="flex-1 p-4 md:p-5 flex items-center justify-between gap-4">
                     <div className="flex-1">
                        <h3 className={`font-display text-lg font-medium transition-colors duration-300 pr-2 ${
                           isOpen ? 'text-teal-900' : 'text-gray-800'
                        }`}>
                           {item.question}
                        </h3>
                        
                        {/* Status Badge (Visible when closed) */}
                        {!isOpen && (
                           <div className="mt-2 flex items-center gap-2">
                              {item.status === 'pending' && (
                                 <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 text-[10px] font-bold uppercase tracking-wider border border-amber-100">
                                    Pending Response
                                 </span>
                              )}
                              <span className="text-xs text-gray-400 flex items-center gap-1">
                                 <User size={10} /> {item.asker}
                              </span>
                           </div>
                        )}
                     </div>

                     {/* Toggle Icon */}
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                        isOpen 
                        ? 'bg-teal-600 text-white rotate-180' 
                        : 'bg-gray-100 text-gray-400 group-hover:bg-teal-50 group-hover:text-teal-600'
                     }`}>
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                     </div>
                  </div>
                </button>
                
                {/* Answer Section */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="flex">
                         {/* Empty sidebar spacer */}
                         <div className="w-14 md:w-16 flex-shrink-0 border-r border-transparent"></div>
                         
                         <div className="flex-1 px-4 md:px-5 pb-6 pt-0">
                            {isAnswered ? (
                               <div className="relative">
                                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                                     {item.answer}
                                  </p>
                                  
                                  {/* Doctor Verification Badge */}
                                  <div className="mt-4 flex items-center gap-2 pt-3 border-t border-gray-100">
                                     <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-700">
                                        <ShieldCheck size={12} />
                                     </div>
                                     <div>
                                        <p className="text-[10px] font-bold text-gray-900 uppercase tracking-wide">Verified Answer</p>
                                        <p className="text-[10px] text-gray-500">Dr. Pratibha Medical Team</p>
                                     </div>
                                  </div>
                               </div>
                            ) : (
                               <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 flex items-start gap-3">
                                  <div className="mt-0.5 w-2 h-2 rounded-full bg-amber-400 animate-pulse"></div>
                                  <div>
                                     <p className="text-sm font-semibold text-amber-800">Response in progress</p>
                                     <p className="text-xs text-amber-700 mt-1">
                                        This question was recently asked by {item.asker}. Our team is writing a response.
                                     </p>
                                  </div>
                               </div>
                            )}
                         </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Link */}
        <div className="text-center mt-12">
            <a 
               href="https://wa.me/96590056421" 
               className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-teal-50 text-teal-700 font-semibold rounded-full border border-teal-100 shadow-sm hover:shadow transition-all group"
            >
                <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
                <span>Ask a Question on WhatsApp</span>
            </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
