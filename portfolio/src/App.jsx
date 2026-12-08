import React from 'react';
import Navbar from './component/Navbar';
import Hero from '../Hero';
import Project from './Projects';
import Services from '../Services';
import Testimoon from '../Testimoon';
import AboutMe from '../AboutMe'
import ContactMe from '../ContactMe';
import Footer from '../Footer';

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Project />
      <Services />
      <Testimoon />
      <AboutMe />
      <ContactMe />
      <Footer />
    </div>
  );
}

export default App;
