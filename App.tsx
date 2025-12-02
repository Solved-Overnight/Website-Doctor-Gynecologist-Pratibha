import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Location from './components/Location';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import AppointmentForm from './components/AppointmentForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-gray-900 selection:bg-teal-200 selection:text-teal-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Location />
        <Reviews />
        <FAQ />
        <AppointmentForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;