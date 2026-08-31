'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Truck,
  Shield,
  RotateCcw,
  Headphones,
  Star,
  ChevronRight,
  Zap,
  Trophy,
  Timer,
} from 'lucide-react';
import { products, featuredProducts, bestSellers, newArrivals } from '@/data/products';
import { categories } from '@/data/categories';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/animations/ScrollReveal';

// Countdown component for deals
function DealTimer() {
  return (
    <div className="flex items-center gap-3">
      {[
        { value: '02', label: 'HRS' },
        { value: '45', label: 'MIN' },
        { value: '18', label: 'SEC' },
      ].map((unit, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2 text-center min-w-[52px]">
            <span className="text-2xl font-black text-white block leading-none">
              {unit.value}
            </span>
            <span className="text-[9px] text-white/50 font-semibold tracking-widest">
              {unit.label}
            </span>
          </div>
          {i < 2 && <span className="text-white/30 text-xl font-bold">:</span>}
        </div>
      ))}
    </div>
  );
}

// Trust badges
const trustBadges = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹999' },
  { icon: Shield, title: 'Secure Payment', desc: '100% protected' },
  { icon: RotateCcw, title: 'Easy Returns', desc: '15-day returns' },
  { icon: Headphones, title: '24/7 Support', desc: 'Always here to help' },
];

// Stats
const stats = [
  { value: '50K+', label: 'Happy Athletes' },
  { value: '500+', label: 'Products' },
  { value: '4.8★', label: 'Avg Rating' },
  { value: '99%', label: 'On-time Delivery' },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="home-page overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section ref={heroRef} className="relative min-h-[92vh] gradient-hero overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-kreeda-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-kreeda-red/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-kreeda-gold/3 rounded-full blur-[100px]" />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="container-kreeda relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-[92vh] py-20 gap-12"
        >
          {/* Left Content */}
          <div className="flex-1 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-kreeda-gold tracking-wider mb-6">
                <Zap size={14} className="text-kreeda-gold" />
                NEW SEASON COLLECTION 2024
              </span>

              <h1 className="text-6xl md:text-7xl lg:text-[7rem] font-black text-white leading-[0.85] tracking-tighter">
                UNLEASH
                <br />
                <span className="text-gradient-gold">YOUR</span>
                <br />
                GAME<span className="text-kreeda-red">.</span>
              </h1>

              <p className="text-base md:text-lg text-white/50 mt-6 max-w-lg leading-relaxed tracking-wide">
                Premium sports equipment designed for champions. Elevate your
                performance with gear engineered for{' '}
                <span className="text-kreeda-gold font-bold">
                  victory
                </span>
                .
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-2 px-8 py-4 gradient-gold text-kreeda-black font-bold rounded-2xl text-sm hover:shadow-kreeda-gold transition-all duration-300 hover:translate-y-[-2px]"
                >
                  Shop Collection
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl text-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  Explore Categories
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-10 border-t border-white/10">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                  >
                    <p className="text-3xl font-black text-white">{stat.value}</p>
                    <p className="text-xs text-white/40 font-medium mt-1">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Hero Product Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex-1 relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-[480px] h-[480px]">
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-full border border-kreeda-gold/10 animate-pulse-glow" />
              <div className="absolute inset-4 rounded-full border border-kreeda-gold/5" />
              
              {/* Center product image */}
              <div className="absolute inset-12 rounded-full overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
                  alt="Premium Running Shoes"
                  fill
                  className="object-cover scale-125"
                  priority
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 right-8 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10"
              >
                <div className="flex items-center gap-2">
                  <Trophy size={16} className="text-kreeda-gold" />
                  <span className="text-xs font-bold text-white">#1 Best Seller</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-12 left-0 px-4 py-2.5 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10"
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} className="text-kreeda-gold fill-kreeda-gold" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-white">4.8 (2.4K reviews)</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-28 right-0 px-4 py-2 gradient-gold rounded-2xl shadow-kreeda-gold"
              >
                <span className="text-sm font-black text-kreeda-black">₹12,999</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        >
          <span className="text-[10px] text-white/30 font-medium tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-1 bg-kreeda-gold rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* ===== TRUST BADGES ===== */}
      <section className="py-6 border-b border-border/10 bg-background">
        <div className="container-kreeda">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border/10">
            {trustBadges.map((badge, i) => (
              <ScrollReveal key={i} delay={i * 0.1} direction="up">
                <div className="flex items-center gap-5 justify-center py-4 px-2">
                  <div className="w-12 h-12 rounded-xl bg-card flex items-center justify-center flex-shrink-0">
                    <badge.icon size={22} className="text-kreeda-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{badge.title}</p>
                    <p className="text-xs text-kreeda-gray-400">{badge.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="py-20 bg-background">
        <div className="container-kreeda">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10 relative z-10">
              <div className="relative">
                <span className="text-xs font-bold text-kreeda-gold tracking-widest uppercase">
                  Browse
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-foreground mt-3 tracking-tighter">
                  Shop by Category
                </h2>
              </div>
              <Link
                href="/categories"
                className="hidden sm:flex items-center gap-1 text-sm font-semibold text-kreeda-gray-500 hover:text-kreeda-gold transition-colors"
              >
                View All <ChevronRight size={16} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {categories.slice(0, 12).map((cat, i) => (
              <ScrollReveal key={cat.id} delay={i * 0.05} direction="up">
                <Link
                  href={`/categories/${cat.slug}`}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-card shadow-kreeda hover:shadow-kreeda-hover transition-all duration-500"
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-sm font-bold text-white">{cat.name}</h3>
                    <p className="text-[10px] text-white/60 font-medium">
                      {cat.productCount} Products
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="py-20 bg-card/30">
        <div className="container-kreeda">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold text-kreeda-gold tracking-widest uppercase">
                  Curated for you
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-foreground mt-3 tracking-tighter">
                  Featured Products
                </h2>
              </div>
              <Link
                href="/products"
                className="hidden sm:flex items-center gap-1 text-sm font-semibold text-kreeda-gray-500 hover:text-kreeda-gold transition-colors"
              >
                View All <ChevronRight size={16} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="product-grid">
            {featuredProducts.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== MEGA DEAL BANNER ===== */}
      <section className="home-section py-20">
        <div className="container-kreeda">
          <ScrollReveal direction="up">
            <div className="relative rounded-3xl overflow-hidden gradient-premium p-10 md:p-16">
              {/* Glow effects */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-kreeda-gold/10 rounded-full blur-[100px]" />
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-kreeda-red/10 rounded-full blur-[80px]" />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-kreeda-red/20 rounded-full mb-4">
                    <Timer size={14} className="text-kreeda-red-light" />
                    <span className="text-xs font-bold text-kreeda-red-light tracking-wider">
                      LIMITED TIME OFFER
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                    Mega Flash
                    <br />
                    <span className="text-gradient-fire">Sale is Live!</span>
                  </h2>
                  <p className="text-white/50 mt-4 max-w-md">
                    Up to 60% off on premium sports gear. Don&apos;t miss out on these incredible deals.
                  </p>
                  <div className="mt-6">
                    <DealTimer />
                  </div>
                  <Link
                    href="/deals"
                    className="inline-flex items-center gap-2 mt-8 px-8 py-4 gradient-gold text-kreeda-black font-bold rounded-2xl text-sm hover:shadow-kreeda-gold transition-all duration-300 hover:translate-y-[-2px]"
                  >
                    Shop Deals Now <ArrowRight size={18} />
                  </Link>
                </div>
                <div className="relative aspect-square w-full max-w-xs shrink-0 md:max-w-sm">
                  <div className="absolute inset-0 rounded-full bg-kreeda-gold/5 animate-pulse-glow" />
                  <Image
                    src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80"
                    alt="Flash Sale"
                    fill
                    className="object-cover rounded-3xl"
                  />
                  <div className="absolute right-2 top-2 max-w-[calc(100%-1rem)] rounded-2xl bg-kreeda-red px-3 py-2 shadow-kreeda-red">
                    <span className="block truncate text-sm font-black text-white">60% OFF</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== BEST SELLERS ===== */}
      <section className="py-20 bg-background">
        <div className="container-kreeda">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold text-kreeda-red tracking-widest uppercase">
                  Most Popular
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-foreground mt-3 tracking-tighter">
                  Best Sellers
                </h2>
              </div>
              <Link
                href="/products?sort=bestselling"
                className="hidden sm:flex items-center gap-1 text-sm font-semibold text-kreeda-gray-500 hover:text-kreeda-gold transition-colors"
              >
                View All <ChevronRight size={16} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="product-grid">
            {bestSellers.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEW ARRIVALS ===== */}
      <section className="py-20 bg-card/30">
        <div className="container-kreeda">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold text-kreeda-gold tracking-widest uppercase">
                  Just Dropped
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-foreground mt-2 tracking-tight">
                  New Arrivals
                </h2>
              </div>
              <Link
                href="/products?sort=newest"
                className="hidden sm:flex items-center gap-1 text-sm font-semibold text-kreeda-gray-500 hover:text-kreeda-gold transition-colors"
              >
                View All <ChevronRight size={16} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="product-grid">
            {newArrivals.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== BRAND STORY ===== */}
      <section className="py-24 bg-background">
        <div className="container-kreeda">
          <ScrollReveal direction="up">
            <div className="relative rounded-3xl overflow-hidden gradient-hero p-12 md:p-20 text-center">
              <div className="absolute inset-0">
                <div className="absolute top-10 left-10 w-64 h-64 bg-kreeda-gold/5 rounded-full blur-[80px]" />
                <div className="absolute bottom-10 right-10 w-48 h-48 bg-kreeda-red/5 rounded-full blur-[60px]" />
              </div>
              <div className="relative z-10 max-w-3xl mx-auto">
                <div className="w-20 h-20 gradient-gold rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-kreeda-gold">
                  <span className="text-kreeda-black font-black text-3xl">K</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                  Born to Compete.
                  <br />
                  <span className="text-gradient-gold">Built to Win.</span>
                </h2>
                <p className="text-white/50 mt-6 text-lg leading-relaxed max-w-2xl mx-auto">
                  KREEDA isn&apos;t just a brand — it&apos;s a movement. We craft premium sports
                  equipment that empowers athletes at every level to push beyond limits and
                  unleash their true potential.
                </p>
                <div className="flex flex-wrap justify-center gap-4 mt-10">
                  <Link
                    href="/about"
                    className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl text-sm hover:bg-white/10 transition-all"
                  >
                    Our Story
                  </Link>
                  <Link
                    href="/products"
                    className="px-8 py-4 gradient-gold text-kreeda-black font-bold rounded-2xl text-sm hover:shadow-kreeda-gold transition-all"
                  >
                    Start Shopping
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-card/30">
        <div className="container-kreeda">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-xs font-bold text-kreeda-gold tracking-widest uppercase">
                Loved by Athletes
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-foreground mt-3 tracking-tighter">
                What Champions Say
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Arjun Kapoor',
                role: 'Professional Cricket Player',
                text: 'The Titan Pro bat transformed my game. The sweet spot is massive and the willow quality is outstanding. KREEDA delivers world-class equipment.',
                rating: 5,
              },
              {
                name: 'Priya Sharma',
                role: 'Marathon Runner',
                text: 'Phantom Elite shoes are the best running shoes I\'ve ever worn. The carbon plate gives incredible energy return. I set my PB wearing these!',
                rating: 5,
              },
              {
                name: 'Rahul Menon',
                role: 'Fitness Enthusiast',
                text: 'From gym gloves to smartwatches, KREEDA has everything. Premium quality, fast delivery, and their customer service is top-notch.',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <ScrollReveal key={i} delay={i * 0.1} direction="up">
                <div className="bg-card rounded-2xl p-8 shadow-kreeda border border-border/50 h-full">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star key={j} size={16} className="text-kreeda-gold fill-kreeda-gold" />
                    ))}
                  </div>
                  <p className="text-sm text-foreground/70 leading-relaxed mb-6">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-dark flex items-center justify-center">
                      <span className="text-kreeda-gold font-bold text-sm">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-kreeda-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 bg-background">
        <div className="container-kreeda">
          <ScrollReveal direction="up">
            <div className="gradient-gold rounded-3xl p-12 md:p-16 text-center">
              <h2 className="text-4xl md:text-7xl font-black text-foreground tracking-tighter leading-none px-4">
                Ready to Unleash
                <br />
                Your Game?
              </h2>
              <p className="text-foreground/60 mt-4 max-w-lg mx-auto">
                Join 50,000+ athletes who trust KREEDA for their sports gear.
                Sign up today and get 15% off your first order.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <Link
                  href="/signup"
                  className="px-8 py-4 bg-kreeda-black text-white font-bold rounded-2xl text-sm hover:bg-kreeda-gray-800 transition-all hover:translate-y-[-2px] hover:shadow-xl"
                >
                  Create Account — Get 15% Off
                </Link>
                <Link
                  href="/products"
                  className="px-8 py-4 bg-white/50 text-kreeda-black font-bold rounded-2xl text-sm hover:bg-white transition-all"
                >
                  Browse Products
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
