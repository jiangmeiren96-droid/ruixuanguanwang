import React from 'react';

const Services = () => (
  <section id="services" className="py-24 px-10 bg-stone-900 text-stone-100">
    <h2 className="text-4xl font-serif font-light tracking-tighter mb-16 text-center">我们的服务</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {[
        { title: '全屋定制', desc: '根据您的需求，量身打造每一个空间，让家更懂您。' },
        { title: '室内设计', desc: '专业设计师团队，为您提供从方案到落地的全流程设计。' },
        { title: '售后维修', desc: '装修入住后，为期一年免费上门维修，让您的入住没有后顾之忧。' },
      ].map((service, i) => (
        <div key={i} className="border border-stone-700 p-10">
          <h3 className="text-2xl font-serif mb-6">{service.title}</h3>
          <p className="text-stone-400 leading-relaxed">{service.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
