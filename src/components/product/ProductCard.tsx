'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Product } from '@/types';
import { addToCart } from '@/lib/store/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '@/lib/store/wishlistSlice';
import TiltCard from '@/components/animations/TiltCard';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const dispatch = useDispatch();
  const isWishlisted = useSelector(selectIsInWishlist(product.id));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ product }));
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  return (
    <TiltCard tiltAmount={6} scale={1.02}>
      <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          className="group bg-card rounded-2xl overflow-hidden shadow-kreeda hover:shadow-kreeda-hover transition-all duration-500 border border-border/50"
        >
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-background/50">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            <Link
              href={`/products/${product.slug}`}
              aria-label={`View ${product.name}`}
              className="absolute inset-0 z-0"
            />

            {/* Badges */}
            <div className="product-badges absolute left-3 top-3 z-10 flex flex-col gap-1.5">
              {product.discount > 0 && (
                <span className="product-badge px-2.5 py-1 bg-kreeda-red text-white text-[10px] font-bold rounded-lg shadow-sm">
                  -{product.discount}%
                </span>
              )}
              {product.isNew && (
                <span className="product-badge px-2.5 py-1 gradient-gold text-kreeda-black text-[10px] font-bold rounded-lg shadow-sm">
                  NEW
                </span>
              )}
              {product.isBestSeller && !product.isNew && (
                <span className="product-badge px-2.5 py-1 bg-kreeda-black text-white text-[10px] font-bold rounded-lg shadow-sm">
                  BESTSELLER
                </span>
              )}
            </div>

            {/* Quick Actions */}
            <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={handleToggleWishlist}
                suppressHydrationWarning
                className={`p-2.5 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-200 ${
                  isWishlisted
                    ? 'bg-kreeda-red text-white'
                    : 'bg-card/90 text-kreeda-gray-600 dark:text-kreeda-gray-400 hover:text-kreeda-red'
                }`}
              >
                <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.85 }}
                suppressHydrationWarning
                className="p-2.5 rounded-xl bg-card/90 shadow-lg backdrop-blur-sm text-kreeda-gray-600 dark:text-kreeda-gray-400 hover:text-kreeda-black dark:hover:text-white transition-all duration-200"
              >
                <Eye size={16} />
              </motion.button>
            </div>

            {/* Add to Cart Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                suppressHydrationWarning
                className="w-full flex items-center justify-center gap-2 py-2.5 gradient-gold text-kreeda-black text-sm font-bold rounded-xl shadow-lg hover:shadow-kreeda-gold transition-shadow"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </motion.button>
            </div>
          </div>

          {/* Info */}
          <Link href={`/products/${product.slug}`} className="block p-5">
            <p className="text-[11px] text-kreeda-gray-400 font-semibold uppercase tracking-widest mb-1.5">
              {product.brand} · {product.category}
            </p>
            <h3 className="text-[15px] font-bold text-foreground leading-tight line-clamp-2 group-hover:text-kreeda-gold-dark transition-colors duration-200">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex items-center gap-0.5">
                <Star size={12} className="text-kreeda-gold fill-kreeda-gold" />
                <span className="text-xs font-bold text-foreground/80">
                  {product.rating}
                </span>
              </div>
              <span className="text-[10px] text-kreeda-gray-400">
                ({product.reviewCount.toLocaleString()})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2 mt-2.5">
              <span className="text-lg font-black text-foreground">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-kreeda-gray-400 line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </Link>
        </motion.div>
    </TiltCard>
  );
}
