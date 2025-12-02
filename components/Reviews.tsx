import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquarePlus, Quote, CheckCircle2, ThumbsUp } from 'lucide-react';
import { ReviewItem } from '../types';

// Extended mock data with treatment tags
const reviews = [
  {
    id: '1',
    author: 'Mariam Al-Sabah',
    rating: 5,
    text: "Dr. Pratibha is incredibly patient and understanding. She guided us through our high-risk pregnancy with such care. The clinic at Etihad Medical Center is beautiful and very comfortable.",
    date: '2 weeks ago',
    treatment: 'High-Risk Pregnancy'
  },
  {
    id: '2',
    author: 'Priya Kapoor',
    rating: 5,
    text: "After visiting multiple doctors for infertility issues, we finally found hope with Dr. Pratibha. Her diagnosis was accurate and the treatment was effective. We are now blessed with a baby boy!",
    date: '1 month ago',
    treatment: 'Infertility Treatment'
  },
  {
    id: '3',
    author: 'Sarah Johnson',
    rating: 4,
    text: "Very professional and kind. She takes the time to listen and explains everything clearly. Highly recommended for anyone looking for a gynecologist in Salmiya.",
    date: '2 months ago',
    treatment: 'General Consultation'
  },
  {
    id: '4',
    author: 'Fatima Al-Ali',
    rating: 5,
    text: "The best gynecologist in Kuwait. Very clean clinic and the staff is amazing. Dr. Pratibha made me feel so at ease during the delivery.",
    date: '3 months ago',
    treatment: 'Delivery'
  }
];

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-teal-900 relative overflow-hidden text-white">
      {/* Background Decor - Premium Dark Mode Feel for contrast against previous white sections */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-600/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-600/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col xl:flex-row gap-16 items-start">

          {/* Left Column: Sticky Summary */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="xl:w-1/3 xl:sticky xl:top-32"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-800/50 border border-teal-700 rounded-full mb-6 backdrop-blur-md">
              <Star size={14} className="text-gold-400 fill-gold-400" />
              <span className="text-xs font-semibold text-teal-100 tracking-wider uppercase">Trusted by 500+ Patients</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Stories of <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-500">Hope & Healing</span>
            </h2>

            <p className="text-teal-100 text-lg mb-8 leading-relaxed font-light opacity-90">
              We take immense pride in being a part of your journey. Read genuine experiences from women who trusted us with their health.
            </p>

            {/* Premium Rating Card */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-6 rounded-2xl mb-8 flex items-center justify-between group hover:bg-white/15 transition-colors">
               <div>
                  <div className="flex items-end gap-2 mb-1">
                     <span className="text-5xl font-bold text-white font-display">4.9</span>
                     <span className="text-teal-200 mb-2 font-medium">/ 5.0</span>
                  </div>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={18} className="text-gold-400 fill-gold-400" />)}
                  </div>
               </div>
               <div className="text-right">
                  <div className="text-sm text-teal-100 mb-1">Based on Google Reviews</div>
                  <div className="text-xs text-teal-300/60 uppercase tracking-widest font-bold">Excellent</div>
               </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-gold-400 to-gold-500 text-teal-950 rounded-xl font-bold shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transition-all flex items-center justify-center gap-3"
            >
              <MessageSquarePlus size={20} />
              Write a Review
            </motion.button>
          </motion.div>

          {/* Right Column: Reviews List */}
          <div className="xl:w-2/3 w-full">
            <div className="grid md:grid-cols-2 gap-6">
                {reviews.map((review, index) => (
                    <motion.div
                        key={review.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className={`bg-white text-gray-900 p-8 rounded-3xl relative group hover:-translate-y-2 transition-transform duration-300 ${index % 2 === 1 ? 'md:translate-y-12' : ''}`}
                    >
                         {/* Large Quote Mark */}
                        <Quote className="absolute top-8 right-8 text-teal-50 w-20 h-20 fill-teal-50 rotate-180 -z-0 transition-transform group-hover:scale-110 duration-500" />

                        <div className="relative z-10">
                            {/* Stars & Tag */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        className={`${i < review.rating ? 'text-gold-500 fill-gold-500' : 'text-gray-200'}`}
                                    />
                                    ))}
                                </div>
                                <span className="px-3 py-1 bg-teal-50 text-teal-700 text-[10px] font-bold uppercase tracking-wider rounded-full border border-teal-100">
                                    {review.treatment}
                                </span>
                            </div>

                            <p className="text-gray-600 text-lg leading-relaxed mb-6 italic font-medium">
                                "{review.text}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-700 rounded-full flex items-center justify-center text-white font-bold font-display text-lg shadow-md">
                                    {review.author.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{review.author}</h4>
                                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                                        <span>{review.date}</span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1 text-teal-600 font-medium">
                                            <CheckCircle2 size={12} /> Verified
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {/* 'Load More' / CTA Card in Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className={`bg-teal-800/50 backdrop-blur border border-teal-700 p-8 rounded-3xl flex flex-col items-center justify-center text-center group hover:bg-teal-800/70 transition-colors cursor-pointer ${reviews.length % 2 === 1 ? 'md:translate-y-12' : ''}`}
                >
                    <div className="w-16 h-16 bg-teal-700/50 rounded-full flex items-center justify-center text-teal-300 mb-4 group-hover:scale-110 transition-transform">
                        <ThumbsUp size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Read More Reviews</h3>
                    <p className="text-teal-200 text-sm mb-6">See what 100+ other patients have to say on Google Maps.</p>
                    <span className="text-gold-400 font-bold text-sm underline underline-offset-4 group-hover:text-gold-300">View on Google</span>
                </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Reviews;