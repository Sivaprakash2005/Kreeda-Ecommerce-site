'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  LayoutList,
  ChevronDown,
  X,
  Star,
  ArrowUpDown,
  Timer,
  Tag,
} from 'lucide-react';
import { products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/animations/ScrollReveal';

const sortOptions = [
  { value: 'discount', label: 'Highest Discount' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

const discountRanges = [
  { label: '10% – 20%', min: 10, max: 20 },
  { label: '20% – 30%', min: 20, max: 30 },
  { label: '30% – 40%', min: 30, max: 40 },
  { label: '40% +', min: 40, max: 100 },
];

export default function DealsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('discount');
  const [selectedDiscountRange, setSelectedDiscountRange] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);

  const dealProducts = useMemo(() => {
    // Only products with discounts
    let result = products.filter(p => p.discount && p.discount > 0);

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }

    // Discount filter
    if (selectedDiscountRange !== null) {
      const range = discountRanges[selectedDiscountRange];
      result = result.filter((p) => (p.discount || 0) >= range.min && (p.discount || 0) <= range.max);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    return result;
  }, [searchQuery, sortBy, selectedDiscountRange]);

  const clearFilters = () => {
    setSelectedDiscountRange(null);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-kreeda-gray-50">
      {/* Hero Banner */}
      <section className="relative py-16 overflow-hidden gradient-premium">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-kreeda-gold/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-kreeda-red/10 rounded-full blur-[80px]" />
        </div>
        
        <div className="container-kreeda relative z-10 text-center">
          <ScrollReveal direction="up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-kreeda-red/20 rounded-full mb-6">
              <Timer size={14} className="text-kreeda-red-light" />
              <span className="text-xs font-bold text-kreeda-red-light tracking-wider">
                FLASH SALE IS LIVE
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
              HOT <span className="text-gradient-fire">DEALS</span> FOR YOU
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Grab premium sports and gaming gear at unbeatable prices. Limited time offers up to 60% off!
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="container-kreeda py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs text-kreeda-gray-400">
            <Link href="/" className="hover:text-kreeda-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-kreeda-black font-medium">Deals</span>
          </div>
          <p className="text-sm font-semibold text-kreeda-gray-700">
            Showing {dealProducts.length} discounted products
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-kreeda-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search deals..."
              className="w-full min-w-0 rounded-xl border border-kreeda-gray-200 bg-white py-2.5 pl-11 pr-4 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-kreeda-gold/30"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                showFilters || selectedDiscountRange !== null
                  ? 'bg-kreeda-black text-white border-kreeda-black'
                  : 'bg-white text-kreeda-gray-700 border-kreeda-gray-200 hover:border-kreeda-gray-300'
              }`}
            >
              <SlidersHorizontal size={16} />
              Min Discount
            </button>

            <div className="relative">
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl text-sm font-semibold text-kreeda-gray-700 border border-kreeda-gray-200 hover:border-kreeda-gray-300 transition-all"
              >
                <ArrowUpDown size={16} />
                <span>{sortOptions.find((s) => s.value === sortBy)?.label}</span>
                <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {showSortMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-kreeda-hover border border-kreeda-gray-100 z-30 overflow-hidden"
                  >
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => { setSortBy(opt.value); setShowSortMenu(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          sortBy === opt.value
                            ? 'bg-kreeda-gold/10 text-kreeda-gold-dark font-semibold'
                            : 'text-kreeda-gray-700 hover:bg-kreeda-gray-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 240, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="flex-shrink-0 overflow-hidden hidden lg:block"
              >
                <div className="w-[240px] space-y-6">
                  <div className="bg-white rounded-2xl p-5 border border-kreeda-gray-100 shadow-kreeda">
                    <h3 className="text-sm font-bold text-kreeda-black mb-4 flex items-center gap-2">
                       <Tag size={16} className="text-kreeda-gold" />
                       Discount Amount
                    </h3>
                    <div className="space-y-3">
                      {discountRanges.map((range, i) => (
                        <label key={i} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="discount"
                            checked={selectedDiscountRange === i}
                            onChange={() => setSelectedDiscountRange(i)}
                            className="w-4 h-4 text-kreeda-gold accent-amber-500"
                          />
                          <span className="text-sm text-kreeda-gray-600 group-hover:text-kreeda-black transition-colors">
                            {range.label}
                          </span>
                        </label>
                      ))}
                      <button 
                        onClick={() => setSelectedDiscountRange(null)}
                        className="text-xs text-kreeda-red font-bold pt-2 hover:underline"
                      >
                        Clear Discount Filter
                      </button>
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Grid */}
          <div className="flex-1">
            {dealProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-kreeda-gray-200">
                <Tag size={48} className="text-kreeda-gray-200 mb-4" />
                <h3 className="text-xl font-bold text-kreeda-gray-700">No active deals found</h3>
                <p className="text-sm text-kreeda-gray-400 mt-1">Check back later for fresh offers!</p>
              </div>
            ) : (
              <div className="product-grid">
                {dealProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
