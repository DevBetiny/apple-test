import React from 'react';
import { LeafIcon, HeartIcon, AppleIcon } from './Icons';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: "신선함 (Fresh)",
    description: "산지에서 직접 수확하여 여러분의 식탁까지 가장 신선한 상태로 전달됩니다.",
    icon: <LeafIcon className="w-6 h-6" />
  },
  {
    title: "건강 (Health)",
    description: "비타민 C와 식이섬유가 풍부하여 하루의 활력을 채워줍니다.",
    icon: <HeartIcon className="w-6 h-6" />
  },
  {
    title: "맛 (Taste)",
    description: "풍부한 과즙과 완벽한 당도의 조화, 한 입 베어 물면 멈출 수 없습니다.",
    icon: <AppleIcon className="w-6 h-6" />
  }
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative w-full h-full snap-start flex items-center bg-apple-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full h-full flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 py-20">
        
        {/* Left Side: Visual */}
        <div className="w-full md:w-1/2 h-[40vh] md:h-[60vh] relative group">
          <div className="absolute inset-0 bg-apple-red rounded-[2rem] rotate-3 opacity-20 transition-transform group-hover:rotate-6 duration-500"></div>
          <div className="absolute inset-0 bg-apple-leaf rounded-[2rem] -rotate-3 opacity-20 transition-transform group-hover:-rotate-6 duration-500"></div>
          <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/greenapple/800/1000" 
              alt="Sliced Apples" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
            />
          </div>
        </div>

        {/* Right Side: Text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <span className="text-apple-leaf font-bold tracking-widest uppercase text-sm mb-2">
            About The Apple
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
            완벽한 <span className="text-apple-red">사과</span>에<br />
            대한 이야기
          </h2>
          
          <div className="space-y-8">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-apple-red group-hover:bg-apple-red group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;