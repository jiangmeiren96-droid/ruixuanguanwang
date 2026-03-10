import React from 'react';

const Hero = () => (
  <section className="relative h-screen flex flex-col justify-center items-center text-center px-4">
    <img
      src="https://raw.githubusercontent.com/jiangmeiren96-droid/ruixuandichan/149f45094697094a9f0b52bd54fbe49207e1f05e/image00.jpg"
      alt="Dongxing Interior"
      className="absolute inset-0 w-full h-full object-cover"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-black/30"></div>
    <div className="relative z-10 text-white">
      <h1 className="text-7xl md:text-9xl font-serif font-light tracking-tighter mb-6">
        悠闲旅居<br />定制生活
      </h1>
      <p className="text-xl md:text-2xl font-light tracking-widest uppercase">
        瑞轩装饰 · 东兴全屋定制
      </p>
    </div>
  </section>
);

export default Hero;
