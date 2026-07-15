import React, { useState } from 'react';
import { SKILL_TABS, SKILLS } from './src/data';
import SkillCarts from './src/component/SkillCarts';

import { ImHtmlFive } from 'react-icons/im';
import {
  FaJs, FaReact, FaNodeJs, FaGitAlt, FaServer,
  FaLightbulb, FaComments, FaPeopleArrows, FaUsers, FaPaintBrush, FaLayerGroup,
} from 'react-icons/fa';
import {
  SiTailwindcss, SiMongodb, SiMysql, SiPostgresql,
  SiVite, SiVercel, SiCloudinary, SiJsonwebtokens,
  SiPython, SiGooglecloud, SiFigma,
} from 'react-icons/si';
import { TbBrandReactNative, TbBrain } from 'react-icons/tb';
import { VscCode } from 'react-icons/vsc';

const getIconComponent = (iconName) => {
  switch (iconName) {
    // Frontend
    case 'html':            return <ImHtmlFive         className="w-6 h-6 text-orange-500" />;
    case 'javascript':      return <FaJs               className="w-6 h-6 text-yellow-400" />;
    case 'react':           return <FaReact            className="w-6 h-6 text-cyan-400" />;
    case 'tailwind':        return <SiTailwindcss      className="w-6 h-6 text-teal-400" />;
    case 'oauth':           return <SiGooglecloud      className="w-6 h-6 text-blue-500" />;
    case 'uiux':            return <FaLayerGroup       className="w-6 h-6 text-purple-500" />;
    // Backend
    case 'node':            return <FaNodeJs           className="w-6 h-6 text-green-600" />;
    case 'mongodb':         return <SiMongodb          className="w-6 h-6 text-green-500" />;
    case 'mysql':           return <SiMysql            className="w-6 h-6 text-blue-600" />;
    case 'postgres':        return <SiPostgresql       className="w-6 h-6 text-indigo-500" />;
    case 'jwt':             return <SiJsonwebtokens    className="w-6 h-6 text-pink-500" />;
    case 'cloudinary':      return <SiCloudinary       className="w-6 h-6 text-blue-400" />;
    // Mobile
    case 'reactnative':     return <TbBrandReactNative className="w-6 h-6 text-cyan-500" />;
    // AI
    case 'nlp':             return <TbBrain            className="w-6 h-6 text-pink-600" />;
    case 'python':          return <SiPython           className="w-6 h-6 text-blue-500" />;
    // Tools
    case 'git':             return <FaGitAlt           className="w-6 h-6 text-orange-600" />;
    case 'deploy':          return <SiVercel           className="w-6 h-6 text-gray-800" />;
    case 'vite':            return <SiVite             className="w-6 h-6 text-purple-500" />;
    case 'vscode':          return <VscCode            className="w-6 h-6 text-blue-500" />;
    case 'figma':           return <SiFigma            className="w-6 h-6 text-pink-500" />;
    // Soft Skills
    case 'problem-solving': return <FaLightbulb        className="w-6 h-6 text-yellow-500" />;
    case 'communication':   return <FaComments         className="w-6 h-6 text-blue-500" />;
    case 'collaboration':   return <FaPeopleArrows     className="w-6 h-6 text-green-500" />;
    case 'leadership':      return <FaUsers            className="w-6 h-6 text-purple-500" />;
    case 'creativity':      return <FaPaintBrush       className="w-6 h-6 text-pink-500" />;
    default:                return <FaServer           className="w-6 h-6 text-gray-400" />;
  }
};

const Testimoon = () => {
  const [activeTab, setActiveTab] = useState('backend');
  const filteredSkills = activeTab === 'all' ? SKILLS : SKILLS.filter(s => s.type === activeTab);

  return (
    <section id='skills' className='mt-20'>
      <div className='container mx-auto px-4 md:p-10'>
        <div className='w-full lg:w-[60vw] mx-auto'>
          <h4 className='section-title text-center'>Technical Proficiency</h4>
          <p className='text-sm text-center mt-4 leading-6'>
            Full-stack developer with hands-on expertise across frontend, backend, mobile, and AI —
            building scalable, real-world applications end to end.
          </p>
        </div>

        {/* Tabs */}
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

        {/* Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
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
};

export default Testimoon;
