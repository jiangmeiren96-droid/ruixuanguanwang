import React from 'react';

const Navbar = () => (
  <nav className="flex justify-between items-center py-6 px-10 bg-white/90 backdrop-blur-sm sticky top-0 z-50">
    <div className="text-2xl font-serif font-bold tracking-tighter">瑞轩装饰</div>
    <div className="flex space-x-8 text-sm uppercase tracking-widest">
      <a href="#about" className="hover:text-stone-500">关于</a>
      <a href="#portfolio" className="hover:text-stone-500">作品</a>
      <a href="#services" className="hover:text-stone-500">服务</a>
      <a href="#contact" className="hover:text-stone-500">联系</a>
    </div>
  </nav>
);

export default Navbar;
