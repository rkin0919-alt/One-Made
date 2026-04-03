/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Bestsellers } from './components/Bestsellers';
import { ValueProposition } from './components/ValueProposition';
import { BrandStory } from './components/BrandStory';
import { VisualBreak } from './components/VisualBreak';
import { FitGuide } from './components/FitGuide';
import { Testimonials } from './components/Testimonials';
import { OfferSection } from './components/OfferSection';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CRONotesPanel } from './components/CRONotesPanel';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-zinc-900 selection:text-white">
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      
      <main>
        <Hero />
        <SocialProof />
        <Bestsellers onSelectProduct={setSelectedProduct} />
        <ValueProposition />
        <BrandStory />
        <VisualBreak />
        <FitGuide />
        <Testimonials />
        <OfferSection />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onAddToCart={() => {
              setSelectedProduct(null);
              setIsCartOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <CRONotesPanel />
    </div>
  );
}
