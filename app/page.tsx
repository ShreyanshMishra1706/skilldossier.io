import React from 'react';
import Navbar from '../components/navbar';
import Hero from '../components/hero';
import Story from '../components/story';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Story />
      <Footer/>


    </div>
  );
}
