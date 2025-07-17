import React from 'react';
import Navbar from './component/Navbar';
import Hero from '../Hero';
import Testimoon from '../Testimoon';
import AboutMe from '../AboutMe'
import Project from '../Project';
import ContactMe from '../ContactMe';
import Footer from '../Footer';
import { PROJECTS } from './data';

const App = () => {
  return (
    <div className="pt-[80px]">

      <Navbar />
      <Hero />
      <Testimoon />
      <AboutMe />
      <Project />
      <ContactMe />
      <Footer />
    </div>
  );
}

export default App;
