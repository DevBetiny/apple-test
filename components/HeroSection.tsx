import React from 'react';
import { ChevronDownIcon } from './Icons';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative w-full h-full snap-start overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://picsum.photos/seed/redapple/1920/1080" 
          alt="Fresh Red Apple" 
          className="w-full h-full object-cover opacity-80 scale-105 animate-pulse-slow" 
          style={{ animationDuration: '10s' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center text-center px-4">
        <span className="text-apple-red font-bold tracking-[0.5em] text-sm md:text-base uppercase mb-4 animate-fade-in-up">
          Nature's Perfect Snack
        </span>
        <h1 className="text-6xl md:text-9xl font-black text-white mb-6 drop-shadow-2xl animate-fade-in-up delay-100">
          사 과
        </h1>
        <p className="text-gray-200 text-lg md:text-2xl max-w-2xl font-light leading-relaxed animate-fade-in-up delay-200">
          달콤하고 아삭한 자연의 선물.<br/>
          매일 아침, 건강을 깨우는 붉은 에너지.
        </p>

        <button 
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="mt-12 px-8 py-3 border border-white/30 rounded-full text-white hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm animate-fade-in-up delay-300"
        >
          더 알아보기
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <ChevronDownIcon className="w-8 h-8" />
      </div>
    </section>
  );
};

export default HeroSection;