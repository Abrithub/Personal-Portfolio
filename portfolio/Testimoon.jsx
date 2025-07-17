import React, { useState } from 'react';
import { SKILL_TABS, SKILLS } from './src/data'
import SkillCarts from './src/component/SkillCarts';
import { ImHtmlFive } from "react-icons/im";
import { IoLogoCss3 } from "react-icons/io5";
import { FaJs, FaReact, FaAndroid } from "react-icons/fa";

import { FaLightbulb, FaComments, FaPeopleArrows } from "react-icons/fa";

// Inside your component...
const getIconComponent = (iconName) => {
  switch(iconName) {
    case 'html': return <ImHtmlFive className="w-6 h-6 text-amber-600" />;
    case 'css': return <IoLogoCss3 className="w-6 h-6 text-blue-600" />;
    case 'javascript': return <FaJs className="w-6 h-6 text-amber-300" />;
    case 'react': return <FaReact className="w-6 h-6 text-blue-600" />;
    case 'android': return <FaAndroid className="w-6 h-6 text-blue-600" />;
    case 'problem-solving': return <FaLightbulb className="w-6 h-6 text-yellow-500" />;
    case 'communication': return <FaComments className="w-6 h-6 text-blue-500" />;
    case 'collaboration': return <FaPeopleArrows className="w-6 h-6 text-green-500" />;
    default: return null;
  }
};
const Testimoon = () => {
  const [activeTab, setActiveTab] = useState('all');
  
  const getIconComponent = (iconName) => {
    switch(iconName) {
      case 'html': return <ImHtmlFive className="w-6 h-6 text-amber-600" />;
      case 'css': return <IoLogoCss3 className="w-6 h-6 text-blue-600" />;
      case 'javascript': return <FaJs className="w-6 h-6 text-amber-300" />;
      case 'react': return <FaReact className="w-6 h-6 text-blue-600" />;
      case 'android': return <FaAndroid className="w-6 h-6 text-blue-600" />;
      case 'problem-solving': return <FaLightbulb className="w-6 h-6 text-yellow-500" />;
    case 'communication': return <FaComments className="w-6 h-6 text-blue-500" />;
    case 'collaboration': return <FaPeopleArrows className="w-6 h-6 text-green-500" />;
      default: return null;
    }
  };

  const filteredSkills = activeTab === 'all' 
    ? SKILLS 
    : SKILLS.filter(skill => skill.type === activeTab);

  return (
    <section id='skills' className='mt-20'>
      <div className='container mx-auto p-10'>
        <div className='w-full lg:w-[60vw] mx-auto'>
          <h4 className='section-title text-center'>
            Technical proficiency
          </h4>
          <p className='text-sm text-center mt-4 leading-6'>
            A versatile developer with a hands-on expertise in modern technologies, tools and frameworks, dedicated to building efficient, scalable, and user-centric solutions.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {SKILL_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === tab.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-blue-100 hover:text-blue-600 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10'>
          {filteredSkills.map((skill) => (
            <SkillCarts 
              key={skill.id}
              icon={getIconComponent(skill.icon)}
              skillName={skill.skill}
              description={skill.description}
              progress={skill.progress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimoon;