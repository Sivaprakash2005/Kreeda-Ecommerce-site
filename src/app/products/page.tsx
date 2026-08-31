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
} from 'lucide-react';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/animations/ScrollReveal';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'bestselling', label: 'Best Selling' },
];

const priceRanges = [
  { label: 'Under ₹1,000', min: 0, max: 1000 },
  { label: '₹1,000 – ₹3,000', min: 1000, max: 3000 },
  { label: '₹3,000 – ₹5,000', min: 3000, max: 5000 },
  { label: '₹5,000 – ₹10,000', min: 5000, max: 10000 },
  { label: 'Above ₹10,000', min: 10000, max: Infinity },
];

const ratingFilters = [4, 3, 2, 1];

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Price filter
    if (selectedPriceRange !== null) {
      const range = priceRanges[selectedPriceRange];
      result = result.filter((p) => p.price >= range.min && p.price <= range.max);
    }

    // Rating filter
    if (selectedRating !== null) {
      result = result.filter((p) => p.rating >= selectedRating);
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
      case 'bestselling':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [searchQuery, sortBy, selectedCategories, selectedPriceRange, selectedRating]);

  const uniqueCategories = [...new Set(products.map((p) => p.category))];

  const activeFilterCount =
    selectedCategories.length +
    (selectedPriceRange !== null ? 1 : 0) +
    (selectedRating !== null ? 1 : 0);

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRange(null);
    setSelectedRating(null);
    setSearchQuery('');
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-card/50 border-b border-border/10">
        <div className="container-kreeda py-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-kreeda-gray-400 mb-2">
                  <Link href="/" className="hover:text-kreeda-gold transition-colors">Home</Link>
                  <span>/</span>
                  <span className="text-foreground font-medium">Products</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-foreground tracking-tight">
                  All Products
                </h1>
                <p className="text-sm text-kreeda-gray-400 mt-1">
                  {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="container-kreeda py-8">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-kreeda-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full min-w-0 rounded-xl border border-border bg-card py-2.5 pl-11 pr-4 text-sm text-foreground placeholder:text-kreeda-gray-400 transition-all focus:border-kreeda-gold/20 focus:outline-none focus:ring-2 focus:ring-kreeda-gold/30"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                showFilters || activeFilterCount > 0
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-card text-foreground/80 border-border hover:border-border/80'
              }`}
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 bg-kreeda-gold text-kreeda-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort */}
            <div className="relative">
              <button
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="flex items-center gap-2 px-4 py-2.5 bg-card rounded-xl text-sm font-semibold text-foreground/80 border border-border hover:border-border/80 transition-all"
              >
                <ArrowUpDown size={16} />
                <span className="hidden sm:inline">{sortOptions.find((s) => s.value === sortBy)?.label}</span>
                <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {showSortMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full mt-2 w-52 bg-card rounded-xl shadow-kreeda-hover border border-border z-30 overflow-hidden"
                  >
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => { setSortBy(opt.value); setShowSortMenu(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          sortBy === opt.value
                            ? 'bg-kreeda-gold/10 text-kreeda-gold-dark font-semibold'
                            : 'text-foreground/80 hover:bg-background'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* View Mode */}
            <div className="hidden sm:flex items-center bg-card rounded-xl border border-border overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 transition-all ${viewMode === 'grid' ? 'bg-foreground text-background' : 'text-kreeda-gray-400 hover:text-foreground'}`}
              >
                <Grid3X3 size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 transition-all ${viewMode === 'list' ? 'bg-foreground text-background' : 'text-kreeda-gray-400 hover:text-foreground'}`}
              >
                <LayoutList size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs text-kreeda-gray-400 font-medium">Active filters:</span>
            {selectedCategories.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center gap-1 px-3 py-1 bg-kreeda-gold/10 text-kreeda-gold-dark text-xs font-semibold rounded-lg"
              >
                {cat}
                <button onClick={() => toggleCategory(cat)}><X size={12} /></button>
              </span>
            ))}
            {selectedPriceRange !== null && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-kreeda-gold/10 text-kreeda-gold-dark text-xs font-semibold rounded-lg">
                {priceRanges[selectedPriceRange].label}
                <button onClick={() => setSelectedPriceRange(null)}><X size={12} /></button>
              </span>
            )}
            {selectedRating !== null && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-kreeda-gold/10 text-kreeda-gold-dark text-xs font-semibold rounded-lg">
                {selectedRating}★ & up
                <button onClick={() => setSelectedRating(null)}><X size={12} /></button>
              </span>
            )}
            <button onClick={clearFilters} className="text-xs text-kreeda-red font-semibold hover:text-kreeda-red-dark transition-colors">
              Clear all
            </button>
          </div>
        )}

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 260, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0 overflow-hidden hidden md:block"
              >
                <div className="w-[260px] space-y-6">
                  {/* Categories */}
                  <div className="bg-card rounded-2xl p-5 border border-border shadow-kreeda">
                    <h3 className="text-sm font-bold text-foreground mb-3">Categories</h3>
                    <div className="space-y-2">
                      {uniqueCategories.map((cat) => (
                        <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(cat)}
                            onChange={() => toggleCategory(cat)}
                            className="w-4 h-4 rounded border-kreeda-gray-300 text-kreeda-gold accent-amber-500 focus:ring-kreeda-gold/30"
                          />
                          <span className="text-sm text-kreeda-gray-600 group-hover:text-kreeda-black transition-colors">{cat}</span>
                          <span className="text-[10px] text-kreeda-gray-400 ml-auto">
                            ({products.filter((p) => p.category === cat).length})
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="bg-card rounded-2xl p-5 border border-border shadow-kreeda">
                    <h3 className="text-sm font-bold text-foreground mb-3">Price Range</h3>
                    <div className="space-y-2">
                      {priceRanges.map((range, i) => (
                        <label key={i} className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="radio"
                            name="price"
                            checked={selectedPriceRange === i}
                            onChange={() => setSelectedPriceRange(selectedPriceRange === i ? null : i)}
                            className="w-4 h-4 border-kreeda-gray-300 text-kreeda-gold accent-amber-500 focus:ring-kreeda-gold/30"
                          />
                          <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="bg-card rounded-2xl p-5 border border-border shadow-kreeda">
                    <h3 className="text-sm font-bold text-foreground mb-3">Rating</h3>
                    <div className="space-y-2">
                      {ratingFilters.map((rating) => (
                        <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="radio"
                            name="rating"
                            checked={selectedRating === rating}
                            onChange={() => setSelectedRating(selectedRating === rating ? null : rating)}
                            className="w-4 h-4 border-kreeda-gray-300 text-kreeda-gold accent-amber-500 focus:ring-kreeda-gold/30"
                          />
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, j) => (
                              <Star key={j} size={12} className={j < rating ? 'text-kreeda-gold fill-kreeda-gold' : 'text-kreeda-gray-200'} />
                            ))}
                            <span className="text-xs text-kreeda-gray-400 ml-1">& up</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-kreeda-gray-100 rounded-2xl flex items-center justify-center mb-4">
                  <Search size={32} className="text-kreeda-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-kreeda-gray-700 mb-1">No products found</h3>
                <p className="text-sm text-kreeda-gray-400 mb-4">Try adjusting your filters or search query</p>
                <button onClick={clearFilters} className="btn-primary text-sm">
                  Clear Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="product-grid">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product, i) => (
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
