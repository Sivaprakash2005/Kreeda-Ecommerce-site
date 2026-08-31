'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import {
  Heart,
  ShoppingCart,
  Trash2,
  ArrowRight,
  Star,
  ChevronRight,
} from 'lucide-react';
import { selectWishlistItems, removeFromWishlist } from '@/lib/store/wishlistSlice';
import { addToCart } from '@/lib/store/cartSlice';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);

  return (
    <div className="min-h-screen bg-kreeda-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-kreeda-gray-100">
        <div className="container-kreeda py-8">
          <div className="flex items-center gap-2 text-xs text-kreeda-gray-400 mb-3">
            <Link href="/" className="hover:text-kreeda-gold transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-kreeda-black font-medium">Wishlist</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-kreeda-red/10 rounded-2xl flex items-center justify-center">
              <Heart size={22} className="text-kreeda-red" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-kreeda-black tracking-tight">My Wishlist</h1>
              <p className="text-sm text-kreeda-gray-400">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-kreeda py-8">
        {items.length === 0 ? (
          <ScrollReveal>
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-24 h-24 bg-kreeda-gray-100 rounded-3xl flex items-center justify-center mb-6">
                <Heart size={40} className="text-kreeda-gray-300" />
              </div>
              <h2 className="text-xl font-bold text-kreeda-gray-700 mb-2">Your wishlist is empty</h2>
              <p className="text-sm text-kreeda-gray-400 mb-6 max-w-sm">
                Save your favorite products here and come back to them anytime.
              </p>
              <Link href="/products" className="btn-primary text-sm flex items-center gap-2">
                Explore Products <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence>
              {items.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, height: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-kreeda border border-kreeda-gray-100 group"
                >
                  {/* Image */}
                  <Link href={`/products/${product.slug}`}>
                    <div className="relative aspect-square overflow-hidden bg-kreeda-gray-50">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {product.discount > 0 && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-kreeda-red text-white text-[10px] font-bold rounded-lg">
                          -{product.discount}%
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="p-4">
                    <p className="text-[10px] text-kreeda-gray-400 font-semibold uppercase tracking-wider">
                      {product.brand} · {product.category}
                    </p>
                    <Link href={`/products/${product.slug}`}>
                      <h3 className="text-sm font-bold text-kreeda-black mt-1 line-clamp-2 hover:text-kreeda-gold-dark transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-1.5 mt-2">
                      <Star size={12} className="text-kreeda-gold fill-kreeda-gold" />
                      <span className="text-xs font-bold text-kreeda-gray-700">{product.rating}</span>
                      <span className="text-[10px] text-kreeda-gray-400">({product.reviewCount.toLocaleString()})</span>
                    </div>

                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-lg font-black text-kreeda-black">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-kreeda-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-4">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => dispatch(addToCart({ product }))}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 gradient-gold text-kreeda-black text-xs font-bold rounded-xl hover:shadow-kreeda-gold transition-all"
                      >
                        <ShoppingCart size={14} /> Add to Cart
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={() => dispatch(removeFromWishlist(product.id))}
                        className="p-2.5 rounded-xl border border-kreeda-gray-200 text-kreeda-gray-400 hover:text-kreeda-red hover:border-kreeda-red transition-all"
                      >
                        <Trash2 size={14} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
