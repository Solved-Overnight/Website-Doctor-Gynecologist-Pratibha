import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, Loader2 } from 'lucide-react';

const AppointmentForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="appointment" className="py-24 bg-teal-900 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-teal-800 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-600 rounded-full blur-3xl opacity-20 translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Info Side */}
          <div className="md:w-2/5 bg-gradient-to-br from-teal-700 to-teal-900 p-10 text-white flex flex-col justify-between relative overflow-hidden">
             <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
             <div>
                <h3 className="text-2xl font-display font-bold mb-4">Book Your Visit</h3>
                <p className="text-teal-100 mb-8">Schedule your consultation with Dr. Pratibha easily. Our team will confirm your slot shortly.</p>
             </div>
             
             <div className="space-y-4 text-sm text-teal-100">
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-gold-400 rounded-full"></div>
                   <span>Instant Confirmation</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-gold-400 rounded-full"></div>
                   <span>No Pre-payment Required</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-gold-400 rounded-full"></div>
                   <span>Private & Confidential</span>
                </div>
             </div>
          </div>

          {/* Form Side */}
          <div className="md:w-3/5 p-10 bg-white">
            {isSuccess ? (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-10"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                  <Check size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Sent!</h3>
                <p className="text-gray-600">We have received your appointment details. Our reception will contact you shortly to confirm.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-teal-600 font-semibold hover:underline"
                >
                  Book another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" placeholder="Jane Doe" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" placeholder="+965" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                    <input type="date" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all">
                    <option>General Consultation</option>
                    <option>Ultrasound / Sonar</option>
                    <option>Pregnancy Follow-up</option>
                    <option>Infertility Consultation</option>
                    <option>IUCD Insertion/Removal</option>
                    <option>Other</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-teal-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-teal-700 focus:ring-4 focus:ring-teal-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" /> Processing...
                    </>
                  ) : (
                    'Confirm Request'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;