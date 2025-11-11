import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { CollectionCard } from '@/components/CollectionCard';
import { FloatingCart } from '@/components/FloatingCart';
import { HowToGuide } from '@/components/HowToGuide';
import { BeforeAfter } from '@/components/BeforeAfter';
import { SafetyFAQ } from '@/components/SafetyFAQ';
import { EcommerceTemplate } from '@/templates/EcommerceTemplate';
import type { UseIndexLogicReturn } from '@/components/headless/HeadlessIndex';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

/**
 * EDITABLE UI - IndexUI
 * 
 * Clinical hair growth & scalp-care homepage
 */

interface IndexUIProps {
  logic: UseIndexLogicReturn;
}

export const IndexUI = ({ logic }: IndexUIProps) => {
  const {
    collections,
    loading,
    loadingCollections,
    selectedCollectionId,
    filteredProducts,
    handleViewCollectionProducts,
    handleShowAllProducts,
  } = logic;

  return (
    <EcommerceTemplate showCart={true}>
      {/* Hero Section - Clinical & Bold */}
      <section className="hero-clinical relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/src/assets/hero-hair.jpg" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center bg-primary/20 rounded-full px-4 py-2 mb-6">
              <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
              <span className="text-sm font-semibold text-primary">Clinically Proven Results</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              More density.<br />
              More confidence.
            </h1>
            
            <p className="text-xl text-white/80 mb-8 max-w-2xl">
              Medical-grade hair growth treatment designed by dermatologists. See visible results in 8-12 weeks with our scientifically-formulated system.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="btn-clinical text-lg px-8 py-6"
                onClick={() => {
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Start Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6"
                onClick={() => {
                  document.getElementById('how-to')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                How It Works
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-8 text-sm">
              <div>
                <div className="font-bold text-2xl text-primary">87%</div>
                <div className="text-white/70">Success Rate</div>
              </div>
              <div>
                <div className="font-bold text-2xl text-primary">50K+</div>
                <div className="text-white/70">Happy Customers</div>
              </div>
              <div>
                <div className="font-bold text-2xl text-primary">FDA</div>
                <div className="text-white/70">Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Kits Section */}
      <section id="products" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Choose Your Treatment Plan
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete kits with everything you need for hair density transformation
            </p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-muted rounded-lg h-96 animate-pulse"></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No products available.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* How To Guide */}
      <div id="how-to">
        <HowToGuide />
      </div>

      {/* Before/After Results */}
      <BeforeAfter />

      {/* Safety FAQ */}
      <SafetyFAQ />

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[hsl(217,33%,17%)] to-[hsl(217,33%,12%)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Hair?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Join thousands who have achieved thicker, healthier hair with our clinical treatment system
          </p>
          <Button 
            size="lg" 
            className="btn-clinical text-lg px-12 py-6"
            onClick={() => {
              document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Start Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="mt-6 text-sm text-white/60">
            Free shipping on all orders • 60-day money-back guarantee
          </p>
        </div>
      </section>

      <FloatingCart />
    </EcommerceTemplate>
  );
};