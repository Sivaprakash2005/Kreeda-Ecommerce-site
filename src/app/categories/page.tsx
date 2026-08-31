'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Search, ArrowRight } from 'lucide-react';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = searchQuery
    ? categories.filter(
        (cat) =>
          cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cat.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : categories;

  return (
    <div className="min-h-screen bg-kreeda-gray-50">
      {/* Hero */}
      <section className="relative bg-white border-b border-kreeda-gray-100 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
        <div className="container-kreeda relative z-10 py-12">
          <ScrollReveal>
            <div className="flex items-center gap-2 text-xs text-kreeda-gray-400 mb-3">
              <Link href="/" className="hover:text-kreeda-gold transition-colors">Home</Link>
              <ChevronRight size={12} />
              <span className="text-kreeda-black font-medium">Categories</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-kreeda-black tracking-tighter leading-none mb-4">
              Shop by <span className="text-gradient-gold">Category</span>
            </h1>
            <p className="text-kreeda-gray-500 mt-4 max-w-xl text-[17px] leading-relaxed">
              Explore our wide range of premium sports equipment and gear organized by sport and activity.
            </p>

            {/* Search */}
            <div className="input-group-flipkart max-w-lg mx-auto">
              <div className="icon-box">
                <Search size={20} className="text-kreeda-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for categories..."
                className="input-flipkart"
                suppressHydrationWarning={true}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container-kreeda py-12">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-kreeda-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-kreeda-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-kreeda-gray-700 mb-1">No categories found</h3>
            <p className="text-sm text-kreeda-gray-400">Try a different search term</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((cat, i) => {
              const catProducts = products.filter((p) => p.category === cat.name);
              return (
                <ScrollReveal key={cat.id} delay={i * 0.05} direction="up">
                  <Link href={`/categories/${cat.slug}`}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="group bg-white rounded-2xl overflow-hidden shadow-kreeda hover:shadow-kreeda-hover border border-kreeda-gray-100 transition-all duration-500"
                    >
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <span className="text-3xl">{cat.icon}</span>
                        </div>
                        <div className="absolute top-4 right-4 px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-xs font-bold rounded-lg border border-white/20">
                          {cat.productCount} Products
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-kreeda-black group-hover:text-kreeda-gold-dark transition-colors">
                          {cat.name}
                        </h3>
                        <p className="text-xs text-kreeda-gray-400 mt-1 line-clamp-2">{cat.description}</p>

                        {/* Subcategories */}
                        {cat.subcategories.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {cat.subcategories.slice(0, 3).map((sub) => (
                              <span key={sub} className="px-2 py-0.5 bg-kreeda-gray-50 text-kreeda-gray-500 text-[10px] font-medium rounded-md">
                                {sub}
                              </span>
                            ))}
                            {cat.subcategories.length > 3 && (
                              <span className="px-2 py-0.5 bg-kreeda-gold/10 text-kreeda-gold-dark text-[10px] font-medium rounded-md">
                                +{cat.subcategories.length - 3} more
                              </span>
                            )}
                          </div>
                        )}

                        {/* Preview Products */}
                        {catProducts.length > 0 && (
                          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-kreeda-gray-100">
                            <div className="flex -space-x-2">
                              {catProducts.slice(0, 3).map((p) => (
                                <div key={p.id} className="w-8 h-8 rounded-lg overflow-hidden border-2 border-white relative">
                                  <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
                                </div>
                              ))}
                            </div>
                            <span className="text-xs text-kreeda-gray-400">
                              Starting from ₹{Math.min(...catProducts.map((p) => p.price)).toLocaleString()}
                            </span>
                            <ArrowRight size={14} className="ml-auto text-kreeda-gray-300 group-hover:text-kreeda-gold group-hover:translate-x-1 transition-all" />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="container-kreeda pb-16">
        <ScrollReveal direction="up">
          <div className="gradient-gold rounded-3xl p-10 md:p-14 text-center">
            <h2 className="text-2xl md:text-3xl font-black text-kreeda-black tracking-tight">
              Can&apos;t Find What You&apos;re Looking For?
            </h2>
            <p className="text-kreeda-black/60 mt-3 max-w-md mx-auto text-sm">
              Browse our entire collection or use search to find exactly what you need.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <Link href="/products" className="px-6 py-3 bg-kreeda-black text-white font-bold rounded-xl text-sm hover:bg-kreeda-gray-800 transition-all">
                Browse All Products
              </Link>
              <Link href="/help" className="px-6 py-3 bg-white/50 text-kreeda-black font-bold rounded-xl text-sm hover:bg-white transition-all">
                Need Help?
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
