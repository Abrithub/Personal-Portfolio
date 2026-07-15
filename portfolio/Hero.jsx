import React from 'react';
import { FaReact, FaNodeJs, FaGitAlt, FaBrain } from "react-icons/fa";
import { SiMongodb, SiTailwindcss } from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { AiOutlineRobot } from "react-icons/ai";
import { STATS } from './src/data';

/* ── Floating tech badge ── */
const Badge = ({ icon, label, bg, textColor, borderColor, className }) => (
  <div
    className={`absolute flex items-center gap-2 px-3 py-2 rounded-2xl shadow-lg border backdrop-blur-sm ${bg} ${borderColor} ${className}`}
    style={{ minWidth: 'max-content' }}
  >
    <span className={`text-lg ${textColor}`}>{icon}</span>
    <span className={`text-[11px] font-semibold ${textColor}`}>{label}</span>
  </div>
);

const Hero = () => {

  return (
    <section id='home' className='container mx-auto px-8'>
      <style>{`
        @keyframes floatY  { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-8px)} }
        @keyframes floatY2 { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-5px)} }
        @keyframes spinSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pulseBrain { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }
        .bf1 { animation: floatY  3.0s ease-in-out infinite 0.0s; }
        .bf2 { animation: floatY2 3.6s ease-in-out infinite 0.3s; }
        .bf3 { animation: floatY  4.0s ease-in-out infinite 0.7s; }
        .bf4 { animation: floatY2 3.3s ease-in-out infinite 0.1s; }
        .bf5 { animation: floatY  3.7s ease-in-out infinite 0.5s; }
        .bf6 { animation: floatY2 4.2s ease-in-out infinite 0.9s; }
        .bf7 { animation: floatY  3.4s ease-in-out infinite 0.4s; }
        .bf8 { animation: floatY2 3.9s ease-in-out infinite 0.2s; }
        .spin-slow  { animation: spinSlow   8s linear       infinite; }
        .pulse-brain{ animation: pulseBrain 2s ease-in-out  infinite; }
      `}</style>

      <div className='flex flex-col lg:flex-row gap-14 items-center justify-between mt-[80px]'>

        {/* ── Left: Text ── */}
        <div className='order-2 lg:order-1 text-center lg:text-left mt-8 lg:mt-0'>
          <h3 className='text-lg lg:text-2xl font-medium text-black'>👋 Hello, I'm Abraham Berhanu</h3>
          <h1 className='w-full lg:w-[480px] text-3xl lg:text-5xl text-green-900 font-bold mt-3 mb-3'>
            Full-Stack & AI-Integrated Developer
          </h1>
          <p className='w-full lg:w-[500px] text-sm lg:text-base mt-4 text-gray-600'>
            Building scalable web apps, mobile experiences, and AI-powered platforms
            with React, Node.js, MongoDB, and LLM integrations.
          </p>
          <div className='flex justify-center lg:justify-start gap-3 md:gap-8 mt-6'>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className='flex-1 md:flex-none action-btn btn-scale-outine'
            >
              Let's Talk
            </button>
            <a
              href="/ABRAHAM-BERHANU-CV.pdf"
              download="Abraham_Berhanu_CV.pdf"
              className='flex-1 md:flex-none inline-flex items-center justify-center action-btn-outline btn-scale-outine'
            >
              Download Resume
            </a>
          </div>
          {/* Stats */}
          <div className='flex justify-center lg:justify-start gap-6 md:gap-16 mt-8'>
            {STATS.map((stat) => (
              <div key={stat.id} className='text-center'>
                <p className='text-2xl md:text-3xl font-bold text-green-900'>{stat.count}</p>
                <p className='text-gray-600 text-xs md:text-sm'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Photo + floating badges ── */}
        {/* On mobile: hide floating badges, just show photo cleanly */}
        <div className='w-[240px] md:w-[370px] h-[320px] md:h-[420px] relative order-1 lg:order-2' style={{ overflow: 'visible' }}>

          {/* Gradient border photo */}
          <div className='w-full h-full rounded-2xl p-[3px] bg-gradient-to-br from-green-400 via-teal-300 to-blue-400 shadow-2xl'>
            <img
              className='w-full h-full object-cover rounded-2xl'
              src='src/images/photo_2025-06-22_23-58-53.jpg'
              alt='Abraham Berhanu'
              style={{ objectPosition: 'center 30%' }}
            />
          </div>

          {/* Badges — hidden on mobile, visible from lg up */}
          {/* TOP LEFT — React */}
          <Badge
            icon={<FaReact className="spin-slow" />}
            label="React"
            bg="bg-cyan-50"
            textColor="text-cyan-500"
            borderColor="border-cyan-200"
            className="bf1 -top-5 -left-14 hidden lg:flex"
          />

          {/* TOP RIGHT — Node.js */}
          <Badge
            icon={<FaNodeJs />}
            label="Node.js"
            bg="bg-green-50"
            textColor="text-green-700"
            borderColor="border-green-200"
            className="bf2 -top-5 -right-14 hidden lg:flex"
          />

          {/* LEFT MID — Tailwind */}
          <Badge
            icon={<SiTailwindcss />}
            label="Tailwind"
            bg="bg-teal-50"
            textColor="text-teal-600"
            borderColor="border-teal-200"
            className="bf3 -left-16 top-[22%] hidden lg:flex"
          />

          {/* RIGHT MID — MongoDB */}
          <Badge
            icon={<SiMongodb />}
            label="MongoDB"
            bg="bg-emerald-50"
            textColor="text-emerald-600"
            borderColor="border-emerald-200"
            className="bf4 -right-20 top-[22%] hidden lg:flex"
          />

          {/* LEFT LOWER — React Native */}
          <Badge
            icon={<TbBrandReactNative />}
            label="React Native"
            bg="bg-sky-50"
            textColor="text-sky-500"
            borderColor="border-sky-200"
            className="bf5 -left-20 top-[52%] hidden lg:flex"
          />

          {/* RIGHT LOWER — AI */}
          <Badge
            icon={<AiOutlineRobot className="pulse-brain" />}
            label="AI / LLM"
            bg="bg-purple-50"
            textColor="text-purple-600"
            borderColor="border-purple-200"
            className="bf6 -right-16 top-[52%] hidden lg:flex"
          />

          {/* BOTTOM LEFT — Git */}
          <Badge
            icon={<FaGitAlt />}
            label="Git"
            bg="bg-orange-50"
            textColor="text-orange-600"
            borderColor="border-orange-200"
            className="bf7 -bottom-5 left-[5%] hidden lg:flex"
          />

          {/* BOTTOM RIGHT — Full Stack */}
          <div className="bf8 absolute -bottom-5 right-[5%] hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-2xl shadow-lg border border-green-200 bg-green-50" style={{ minWidth: 'max-content' }}>
            <span className="text-[10px] font-bold text-green-700 uppercase tracking-wide">Full Stack</span>
          </div>

          {/* Mobile-only: simple tech pills below photo */}
          <div className="lg:hidden flex flex-wrap justify-center gap-2 mt-4 absolute -bottom-14 left-1/2 -translate-x-1/2 w-[280px]">
            {['React','Node.js','MongoDB','AI/LLM'].map(t => (
              <span key={t} className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white border border-gray-200 shadow-sm text-gray-700">{t}</span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
