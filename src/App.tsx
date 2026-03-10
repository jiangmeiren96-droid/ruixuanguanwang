/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-stone-900">
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <Contact />
      <footer className="py-10 text-center text-stone-500 text-sm">
        &copy; {new Date().getFullYear()} 瑞轩装饰地产有限公司. All rights reserved.
      </footer>
    </div>
  );
}
