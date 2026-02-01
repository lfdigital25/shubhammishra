import React from 'react';
import { DataProvider } from './context/DataContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Publications from './components/Publications';
import Blog from './components/Blog';
import Footer from './components/Footer';
import FloatingSpeedDial from './components/FloatingSpeedDial';

function App() {
  return (
    <DataProvider>
      <div className="min-h-screen bg-offwhite dark:bg-slate-900 flex flex-col font-sans transition-colors duration-300">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Services />
          <Experience />
          <Publications />
          <Testimonials />
          <Blog />
        </main>
        <Footer />
        <FloatingSpeedDial />
      </div>
    </DataProvider>
  );
}

export default App;