import { Link } from 'react-router-dom';
import { PRODUCTS } from '../config/products';
import ProductCard from '../components/ProductCard';
import { useUI } from '../context/UIContext';
import { Image as ImageIcon } from 'lucide-react';

/* ============ SECTION 1: HERO ============ */
function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[var(--bg)]">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 font-serif text-[var(--color-brown-dark)] leading-tight">
              THE PICKLE JADDI
            </h1>
            <p className="text-2xl md:text-3xl font-serif italic text-[var(--accent)] mb-6">
              Taste That Stays Forever
            </p>
            <p className="text-lg text-gray-700 font-sans leading-relaxed mb-8 max-w-xl">
              Authentic, homemade pickles crafted with generations-old Andhra recipes. Cold-pressed oils, zero preservatives, pure tradition in every jar. From our kitchen to your table with love.
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-8 mb-10">
              <div>
                <p className="text-2xl font-bold text-[var(--accent)] font-sans">100%</p>
                <p className="text-sm text-gray-600 font-sans font-medium">Homemade</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--accent)] font-sans">0</p>
                <p className="text-sm text-gray-600 font-sans font-medium">Preservatives</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--accent)] font-sans">50+</p>
                <p className="text-sm text-gray-600 font-sans font-medium">Recipes</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="px-8 py-4 font-sans font-semibold text-white rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1 text-center"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Explore Pickles
              </Link>
              <a
                href="#our-story"
                className="px-8 py-4 font-sans font-semibold rounded-full border-2 transition-all duration-300 hover:bg-white text-center"
                style={{ color: 'var(--accent)', borderColor: 'var(--accent)' }}
              >
                Learn Our Story
              </a>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="relative">
            <div className="aspect-[4/5] md:aspect-square bg-white rounded-3xl flex flex-col items-center justify-center border border-gray-100 relative z-10 shadow-sm overflow-hidden p-8">
              <img src="/images/logo.png" alt="The Pickle Jaadi" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
            </div>
            {/* Decorative blob */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[120%] h-[120%] bg-orange-100/60 rounded-full blur-3xl z-0" />
          </div>

        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 1: WHY CHOOSE ============ */
function FeaturesSection() {
  const features = [
    { icon: '🌾', title: 'Farm Fresh', desc: 'Sourced directly from local farmers, seasonal and fresh' },
    { icon: '🛢️', title: 'Cold-Pressed Oil', desc: 'Premium sesame & groundnut oils, never refined' },
    { icon: '👩‍🍳', title: 'Traditional Recipes', desc: 'Generations-old Andhra cooking techniques' },
    { icon: '✅', title: 'Quality Assured', desc: 'Handcrafted, tested, and sealed with care' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="page-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {features.map((feature, i) => (
             <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex gap-6 items-start"
            >
              <div className="text-4xl p-4 bg-[var(--bg)] rounded-xl flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 font-serif text-[var(--color-brown-dark)]">
                  {feature.title}
                </h3>
                <p className="text-gray-600 font-sans leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 2: OUR STORY ============ */
function StorySection() {
  return (
    <section id="our-story" className="py-24 overflow-hidden bg-[var(--bg)]">
      <div className="page-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-[var(--color-brown-dark)] mb-3">Our Story</h2>
          <p className="text-xl md:text-2xl font-serif italic text-[var(--accent)]">Made with love, served with pride</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="text-left order-2 lg:order-1">
            <h3 className="text-2xl md:text-3xl font-bold font-serif text-[var(--color-brown-dark)] mb-6 leading-tight">
              THE PICKLE JAADI — A Labor of Love
            </h3>
            <div className="space-y-5 font-sans text-gray-700 leading-relaxed text-base md:text-lg">
              <p>
                Born from a simple desire to share the authentic flavors of traditional Andhra cooking, THE PICKLE JAADI started as a small home venture. Adi Lakshmi Kandula, armed with her family's prized recipes and an unwavering commitment to quality, began making pickles the old-fashioned way — with patience, the finest ingredients, and a whole lot of love.
              </p>
              <p>
                What makes our pickles special? It's the little things. We source fresh, seasonal produce directly from local farmers. We use only cold-pressed oils — never refined. Our spice blends are ground fresh in small batches. And every jar is filled by hand and sealed with care.
              </p>
              <p>
                Today, thousands of families enjoy THE PICKLE JAADI's products across India. But our spirit remains the same — to deliver that genuine, home-cooked taste that makes every meal feel like a family gathering.
              </p>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="relative order-1 lg:order-2">
            <div className="aspect-[4/3] bg-white rounded-3xl flex flex-col items-center justify-center border border-gray-100 relative z-10 shadow-sm overflow-hidden p-8">
              <img src="/images/logo.png" alt="The Pickle Jaadi Kitchen" className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" />
            </div>
            {/* Decorative blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#F5A623]/20 rounded-full blur-3xl z-0" />
          </div>

        </div>
      </div>
    </section>
  );
}

/* ============ SECTION 2: PROMISE ============ */
function PromiseSection() {
  const promises = [
    { icon: '🏠', title: 'Home Kitchen', desc: 'Every batch made in our home kitchen with love and care, just like your grandmother would make.' },
    { icon: '🌿', title: 'No Preservatives', desc: 'Only natural ingredients. No artificial colors, flavors, or preservatives. Ever.' },
    { icon: '🛢️', title: 'Cold-Pressed Oil', desc: 'We use only the finest cold-pressed sesame and groundnut oils for authentic taste.' },
    { icon: '👨‍👩‍👧', title: 'Family Recipes', desc: 'Recipes passed down through generations, preserving the authentic Andhra taste.' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="page-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {promises.map((promise, i) => (
             <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="text-4xl p-5 bg-[var(--bg)] rounded-full mb-5 text-[var(--accent)] flex items-center justify-center">
                {promise.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 font-serif text-[var(--color-brown-dark)]">
                {promise.title}
              </h3>
              <p className="text-gray-600 font-sans leading-relaxed">
                {promise.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ BEST SELLERS ============ */
function BestSellers() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 3);

  return (
    <section className="py-20 bg-[var(--bg)]">
      <div className="page-container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest font-sans">
              ⭐ CUSTOMER FAVORITES
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-[var(--color-brown-dark)]">
            Best Sellers
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-sans">
            Handpicked favorites loved by thousands of families
          </p>
        </div>

        {/* Products Grid */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {bestSellers.map((product) => (
            <div key={product.id} className="w-full sm:w-[350px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/products?category=bestsellers"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-sans font-semibold border-2 text-[var(--accent)] hover:bg-white transition-all duration-300 hover:shadow-md"
            style={{ borderColor: 'var(--accent)' }}
          >
            View All Best Sellers →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============ TESTIMONIALS ============ */
function TestimonialsSection() {
  const testimonials = [
    { name: 'Priya Sharma', rating: 5, text: 'Best pickles I\'ve ever tasted! Authentic taste and quality is unmatched.', image: '👩‍🦰' },
    { name: 'Rajesh Kumar', rating: 5, text: 'My family loves these pickles. Zero compromises on quality. Worth every penny!', image: '👨' },
    { name: 'Deepa Reddy', rating: 5, text: 'Tastes exactly like my grandmother used to make. Authentic Andhra flavor!', image: '👩' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="page-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-[var(--color-brown-dark)]">
            Loved by Our Customers
          </h2>
          <div className="w-20 h-1 bg-[var(--accent)] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4 text-[var(--accent)] text-lg">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 italic leading-relaxed text-sm font-sans">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <span className="text-3xl">{testimonial.image}</span>
                <div>
                  <p className="font-semibold text-sm font-sans text-[var(--color-brown-dark)]">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-[var(--accent)] font-sans">
                    Verified Customer
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ NEW ARRIVALS ============ */
function NewArrivals() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 3);

  return (
    <section className="py-20 bg-[var(--bg)]">
      <div className="page-container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-bold text-[var(--accent)] uppercase tracking-widest font-sans">
              🆕 FRESH ADDITIONS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-[var(--color-brown-dark)]">
            New Arrivals
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-sans">
            Fresh from our kitchen, never made before!
          </p>
        </div>

        {/* Products Grid */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {newArrivals.map((product) => (
            <div key={product.id} className="w-full sm:w-[350px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/products?sort=newest"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-sans font-semibold border-2 text-[var(--accent)] hover:bg-white transition-all duration-300 hover:shadow-md"
            style={{ borderColor: 'var(--accent)' }}
          >
            Explore All New Arrivals →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============ CTA SECTION ============ */
function CallToActionSection() {
  const { openWhatsApp } = useUI();

  return (
    <section className="py-20 bg-white">
      <div className="page-container">
        <div
          className="rounded-3xl p-12 md:p-16 overflow-hidden relative"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16" />

          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight font-serif">
              Ready to Taste Authentic?
            </h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg font-sans">
              Join thousands of families enjoying THE PICKLE JAADI. Order now and experience generations of flavor in every jar.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="px-10 py-4 rounded-full font-bold font-sans text-lg bg-[var(--bg)] text-[var(--accent)] transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Shop Now 🛒
              </Link>
              <button
                onClick={openWhatsApp}
                className="px-10 py-4 rounded-full font-bold font-sans text-lg bg-white/10 backdrop-blur-sm text-white border-2 border-white transition-all duration-300 hover:bg-white/20"
              >
                Chat with Us 💬
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ HOME PAGE ============ */
export default function HomePage() {
  return (
    <>
      <title>THE PICKLE JAADI – Authentic Homemade Pickles | Taste That Stays</title>
      <HeroSection />
      <FeaturesSection />
      <StorySection />
      <PromiseSection />
      <BestSellers />
      <TestimonialsSection />
      <NewArrivals />
      <CallToActionSection />
    </>
  );
}
