import React, { useState } from 'react';
import { PhoneIcon, MailIcon, MapPinIcon } from './Icons';

const ContactSection: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`감사합니다! ${email} 주소로 소식을 보내드리겠습니다.`);
    setEmail('');
  };

  return (
    <section id="contact" className="relative w-full h-full snap-start bg-zinc-900 text-white flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-apple-red/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-apple-leaf/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 w-full text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          함께 시작해볼까요?
        </h2>
        <p className="text-gray-400 mb-12 text-lg">
          가장 맛있는 사과를 경험하고 싶다면 언제든 연락주세요.<br />
          우리는 언제나 열려있습니다.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="p-8 rounded-2xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 hover:border-apple-red transition-colors duration-300 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-apple-red mb-4">
              <PhoneIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2">전화 문의</h3>
            <p className="text-gray-400">010-1234-5678</p>
          </div>
          
          <div className="p-8 rounded-2xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 hover:border-apple-red transition-colors duration-300 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-apple-red mb-4">
              <MailIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2">이메일</h3>
            <p className="text-gray-400">hello@applefarm.kr</p>
          </div>
          
          <div className="p-8 rounded-2xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 hover:border-apple-red transition-colors duration-300 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-apple-red mb-4">
              <MapPinIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-2">농장 위치</h3>
            <p className="text-gray-400">경상북도 청송군</p>
          </div>
        </div>

        {/* Newsletter Form */}
        <div className="max-w-md mx-auto">
          <h4 className="text-sm uppercase tracking-widest text-gray-500 mb-4">뉴스레터 구독</h4>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="이메일 주소를 입력하세요" 
              className="flex-1 px-6 py-3 rounded-full bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-apple-red focus:ring-1 focus:ring-apple-red transition-all"
            />
            <button 
              type="submit"
              className="px-8 py-3 rounded-full bg-apple-red text-white font-bold hover:bg-red-600 transition-colors"
            >
              구독
            </button>
          </form>
        </div>

        {/* Footer Copyright */}
        <div className="mt-20 pt-8 border-t border-zinc-800 text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Apple Farm. All rights reserved.
        </div>
      </div>
    </section>
  );
};

export default ContactSection;