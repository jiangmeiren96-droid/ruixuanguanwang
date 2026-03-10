import React from 'react';

const portfolioItems = [
  { title: '东兴·碧落湖畔一期', img: 'https://raw.githubusercontent.com/jiangmeiren96-droid/ruixuandichan/c367623e26ff74e7f6369895194f4cd55794aa47/image01.jpg' },
  { title: '万尾金滩碧桂园二期', img: 'https://raw.githubusercontent.com/jiangmeiren96-droid/ruixuandichan/c367623e26ff74e7f6369895194f4cd55794aa47/image02.jpg' },
  { title: '幸福花园一期', img: 'https://raw.githubusercontent.com/jiangmeiren96-droid/ruixuandichan/c367623e26ff74e7f6369895194f4cd55794aa47/image03.jpg' },
  { title: '鑫巢龙湾二期', img: 'https://raw.githubusercontent.com/jiangmeiren96-droid/ruixuandichan/c367623e26ff74e7f6369895194f4cd55794aa47/image04.jpg' },
];

const Portfolio = () => (
  <section id="portfolio" className="py-24 px-10">
    <h2 className="text-4xl font-serif font-light tracking-tighter mb-16 text-center">精选案例</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {portfolioItems.map((item, i) => (
        <div key={i} className="group overflow-hidden">
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="mt-4">
            <h3 className="text-xl font-serif">{item.title}</h3>
            <p className="text-stone-500 text-sm uppercase tracking-widest mt-1">全屋定制</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Portfolio;
