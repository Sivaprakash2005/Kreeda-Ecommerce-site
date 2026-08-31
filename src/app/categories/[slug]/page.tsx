'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Filter, SlidersHorizontal, Check, Search, Tag } from 'lucide-react';
import { products } from '@/data/products';
import { categories, getCategoryBySlug } from '@/data/categories';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug as string);

  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [sortBy, setSortBy] = useState('newest');

  // Filtered products logic
  const filteredProducts = useMemo(() => {
    if (!category) return [];

    let result = products.filter(
      (p) => p.category.toLowerCase() === category.name.toLowerCase()
    );

    // Subcategory filter
    if (selectedSubcategories.length > 0) {
      result = result.filter((p) => selectedSubcategories.includes(p.subcategory));
    }

    // Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // Sort
    switch (sortBy) {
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
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [category, selectedSubcategories, maxPrice, sortBy]);

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center container-kreeda">
        <h1 className="text-4xl font-black text-kreeda-black mb-4">Category Not Found</h1>
        <p className="text-kreeda-gray-500 mb-8">The category you are looking for does not exist.</p>
        <Link 
          href="/categories" 
          className="px-8 py-4 gradient-gold text-kreeda-black font-bold rounded-2xl shadow-kreeda-gold"
        >
          Back to Categories
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white pb-32">
      {/* Category Header */}
      <div className="bg-kreeda-gray-50 pt-20 pb-28 border-b border-kreeda-gray-100">
        <div className="container-kreeda">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-semibold text-kreeda-gray-400 mb-8 overflow-x-auto whitespace-nowrap hide-scrollbar">
            <Link href="/" className="hover:text-kreeda-gold transition-colors">HOME</Link>
            <ChevronRight size={12} />
            <Link href="/categories" className="hover:text-kreeda-gold transition-colors uppercase">CATEGORIES</Link>
            <ChevronRight size={12} />
            <span className="text-kreeda-black uppercase">{category.name}</span>
          </div>

          <ScrollReveal direction="left">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="text-2xl mb-2 block">{category.icon}</span>
                <h1 className="text-4xl md:text-5xl font-black text-kreeda-black tracking-tighter mb-4">
                  {category.name}
                </h1>
                <p className="text-kreeda-gray-500 text-[19px] leading-relaxed max-w-xl">
                  {category.description || `Explore our premium collection of ${category.name.toLowerCase()} gear.`}
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white border border-kreeda-gray-200 rounded-xl flex items-center gap-2 text-sm font-bold text-kreeda-black shadow-sm">
                  <span className="text-kreeda-gold">{filteredProducts.length}</span> Products
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="container-kreeda mt-20">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Filters Sidebar — Desktop */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-12">
              <div>
                <h3 className="text-sm font-black text-kreeda-black uppercase tracking-widest mb-6">
                  Subcategories
                </h3>
                <div className="space-y-4">
                  {category.subcategories?.map((sub) => {
                    const isSelected = selectedSubcategories.includes(sub);
                    return (
                      <label 
                        key={sub} 
                        className="flex items-center gap-3 group cursor-pointer"
                        onClick={() => {
                          setSelectedSubcategories(prev => 
                            prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
                          );
                        }}
                      >
                        <div className={`w-6 h-6 border-2 rounded-md flex items-center justify-center transition-all ${
                          isSelected ? 'bg-kreeda-gold border-kreeda-gold' : 'border-kreeda-gray-200 group-hover:border-kreeda-gold'
                        }`}>
                          {isSelected && <Check size={14} className="text-kreeda-black" />}
                        </div>
                        <span className={`text-base font-semibold transition-colors ${
                          isSelected ? 'text-kreeda-black' : 'text-kreeda-gray-600 group-hover:text-kreeda-black'
                        }`}>
                          {sub}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-black text-kreeda-black uppercase tracking-widest mb-6">
                  Max Price: <span className="text-kreeda-gold">₹{maxPrice.toLocaleString()}</span>
                </h3>
                <div className="space-y-4">
                   <div className="relative pt-2">
                      <input 
                        type="range" 
                        min="0" 
                        max="25000" 
                        step="500"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                        className="w-full h-2 bg-kreeda-gray-100 rounded-full appearance-none cursor-pointer accent-kreeda-gold"
                      />
                   </div>
                   <div className="flex items-center justify-between">
                     <span className="text-xs font-bold text-kreeda-gray-400 uppercase">Min: ₹0</span>
                     <span className="text-xs font-bold text-kreeda-gray-400 uppercase">Max: ₹25k+</span>
                   </div>
                </div>
              </div>

              <div className="p-8 bg-kreeda-gray-900 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-kreeda-gold/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-kreeda-gold/20 transition-colors" />
                <h4 className="text-white font-bold text-lg mb-3 relative z-10">Need Help?</h4>
                <p className="text-white/60 text-sm mb-6 relative z-10 leading-relaxed">
                  Our experts can help you find the right {category.name.toLowerCase()} gear.
                </p>
                <button className="text-sm font-bold text-kreeda-gold hover:text-white transition-colors flex items-center gap-2 relative z-10">
                  Chat with Expert <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-12 pb-6 border-b border-kreeda-gray-100">
              <button className="lg:hidden flex items-center gap-3 px-6 py-3 bg-kreeda-gray-50 rounded-xl text-base font-bold text-kreeda-black">
                <Filter size={20} /> Filters
              </button>
              
              <div className="hidden lg:flex items-center gap-8">
                 <span className="text-sm font-bold text-kreeda-gray-400 uppercase tracking-wider">Sort by:</span>
                 <select 
                   value={sortBy}
                   onChange={(e) => setSortBy(e.target.value)}
                   className="bg-transparent text-base font-bold text-kreeda-black focus:outline-none cursor-pointer"
                 >
                   <option value="newest">Newest Arrivals</option>
                   <option value="price-low">Price: Low to High</option>
                   <option value="price-high">Price: High to Low</option>
                   <option value="rating">Best Rating</option>
                 </select>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 bg-kreeda-black text-white rounded-lg"><SlidersHorizontal size={18} /></button>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center bg-kreeda-gray-50 rounded-3xl">
                <p className="text-kreeda-gray-400 font-medium">No products found in this category yet.</p>
                <Link href="/products" className="text-kreeda-gold font-bold mt-4 inline-block hover:underline">
                  Browse All Products
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
