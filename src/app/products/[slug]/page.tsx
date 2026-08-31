'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import {
  Heart,
  ShoppingCart,
  Star,
  Truck,
  Shield,
  RotateCcw,
  ChevronRight,
  Minus,
  Plus,
  Share2,
  Check,
  Package,
} from 'lucide-react';
import { products, getProductBySlug } from '@/data/products';
import { addToCart } from '@/lib/store/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '@/lib/store/wishlistSlice';
import ProductCard from '@/components/product/ProductCard';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const product = getProductBySlug(resolvedParams.slug);
  const dispatch = useDispatch();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'features' | 'reviews'>('description');
  const [addedToCart, setAddedToCart] = useState(false);

  const isWishlisted = useSelector(selectIsInWishlist(product?.id || ''));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-kreeda-gray-50">
        <div className="text-center">
          <div className="w-20 h-20 bg-kreeda-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Package size={32} className="text-kreeda-gray-300" />
          </div>
          <h2 className="text-xl font-bold text-kreeda-gray-700 mb-2">Product Not Found</h2>
          <p className="text-sm text-kreeda-gray-400 mb-4">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/products" className="btn-primary text-sm inline-flex items-center gap-2">
            Browse Products <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Mock reviews
  const reviews = [
    { name: 'Vikram S.', rating: 5, date: '2 weeks ago', text: 'Absolutely incredible quality! The build is premium and it performs exactly as described. Highly recommend.' },
    { name: 'Ananya R.', rating: 4, date: '1 month ago', text: 'Great product, fast delivery. Only minor issue is the sizing runs slightly large. Otherwise perfect!' },
    { name: 'Rajesh K.', rating: 5, date: '1 month ago', text: 'KREEDA never disappoints. This is my third purchase and the quality is consistently outstanding.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-kreeda-gray-50 border-b border-kreeda-gray-100">
        <div className="container-kreeda py-3">
          <div className="flex items-center gap-2 text-xs text-kreeda-gray-400">
            <Link href="/" className="hover:text-kreeda-gold transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/products" className="hover:text-kreeda-gold transition-colors">Products</Link>
            <ChevronRight size={12} />
            <Link href={`/products?category=${product.category}`} className="hover:text-kreeda-gold transition-colors">{product.category}</Link>
            <ChevronRight size={12} />
            <span className="text-kreeda-black font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="container-kreeda py-10">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <ScrollReveal direction="left">
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-kreeda-gray-50 border border-kreeda-gray-100">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={product.images[selectedImage]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.discount > 0 && (
                    <span className="px-3 py-1.5 bg-kreeda-red text-white text-xs font-bold rounded-lg shadow-sm">
                      -{product.discount}% OFF
                    </span>
                  )}
                  {product.isNew && (
                    <span className="px-3 py-1.5 gradient-gold text-kreeda-black text-xs font-bold rounded-lg shadow-sm">
                      NEW
                    </span>
                  )}
                </div>

                {/* Share */}
                <button className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg text-kreeda-gray-600 hover:text-kreeda-black transition-colors">
                  <Share2 size={18} />
                </button>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === i ? 'border-kreeda-gold shadow-kreeda-gold' : 'border-kreeda-gray-100 hover:border-kreeda-gray-300'
                      }`}
                    >
                      <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Product Info */}
          <ScrollReveal direction="right">
            <div>
              <p className="text-xs text-kreeda-gray-400 font-semibold uppercase tracking-widest mb-2">
                {product.brand} · {product.category}
              </p>
              <h1 className="text-3xl md:text-4xl font-black text-kreeda-black tracking-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'text-kreeda-gold fill-kreeda-gold' : 'text-kreeda-gray-200'}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-kreeda-gray-700">{product.rating}</span>
                <span className="text-sm text-kreeda-gray-400">
                  ({product.reviewCount.toLocaleString()} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mt-6">
                <span className="text-4xl font-black text-kreeda-black">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-kreeda-gray-400 line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                    <span className="px-2 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-lg">
                      Save ₹{(product.originalPrice - product.price).toLocaleString()}
                    </span>
                  </>
                )}
              </div>

              <p className="text-xs text-kreeda-gray-400 mt-1">Inclusive of all taxes</p>

              {/* Short Description */}
              <p className="text-sm text-kreeda-gray-600 mt-6 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Stock */}
              <div className="flex items-center gap-2 mt-4">
                <span className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-orange-400' : 'bg-kreeda-red'}`} />
                <span className="text-xs font-semibold text-kreeda-gray-600">
                  {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock'}
                </span>
              </div>

              {/* Quantity */}
              <div className="mt-8">
                <p className="text-sm font-semibold text-kreeda-gray-700 mb-3">Quantity</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-kreeda-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-kreeda-gray-50 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-12 text-center font-bold text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="p-3 hover:bg-kreeda-gray-50 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-8">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 flex items-center justify-center gap-2 py-4 gradient-gold text-kreeda-black font-bold rounded-xl text-sm hover:shadow-kreeda-gold transition-all disabled:opacity-50"
                >
                  {addedToCart ? (
                    <>
                      <Check size={18} /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={18} /> Add to Cart
                    </>
                  )}
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => dispatch(toggleWishlist(product))}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isWishlisted
                      ? 'bg-kreeda-red/10 border-kreeda-red text-kreeda-red'
                      : 'border-kreeda-gray-200 text-kreeda-gray-400 hover:border-kreeda-red hover:text-kreeda-red'
                  }`}
                >
                  <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                </motion.button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-kreeda-gray-100">
                {[
                  { icon: Truck, text: 'Free Shipping', sub: 'Over ₹999' },
                  { icon: Shield, text: 'Genuine Product', sub: '100% authentic' },
                  { icon: RotateCcw, text: 'Easy Returns', sub: '15-day policy' },
                ].map((badge, i) => (
                  <div key={i} className="text-center">
                    <badge.icon size={20} className="text-kreeda-gold mx-auto mb-1" />
                    <p className="text-xs font-bold text-kreeda-gray-800">{badge.text}</p>
                    <p className="text-[10px] text-kreeda-gray-400">{badge.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-t border-kreeda-gray-100">
        <div className="container-kreeda py-10">
          <div className="flex border-b border-kreeda-gray-100 mb-8">
            {(['description', 'features', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-semibold capitalize transition-all border-b-2 ${
                  activeTab === tab
                    ? 'border-kreeda-gold text-kreeda-black'
                    : 'border-transparent text-kreeda-gray-400 hover:text-kreeda-gray-600'
                }`}
              >
                {tab}
                {tab === 'reviews' && ` (${product.reviewCount.toLocaleString()})`}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'description' && (
                <div className="max-w-3xl">
                  <p className="text-sm text-kreeda-gray-600 leading-relaxed">{product.description}</p>
                  <div className="mt-6 grid sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-kreeda-gray-50 rounded-xl">
                      <p className="text-xs text-kreeda-gray-400 font-semibold uppercase mb-1">Category</p>
                      <p className="text-sm font-semibold text-kreeda-black">{product.category} / {product.subcategory}</p>
                    </div>
                    <div className="p-4 bg-kreeda-gray-50 rounded-xl">
                      <p className="text-xs text-kreeda-gray-400 font-semibold uppercase mb-1">Brand</p>
                      <p className="text-sm font-semibold text-kreeda-black">{product.brand}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div className="max-w-2xl">
                  <ul className="space-y-3">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-kreeda-gold/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check size={14} className="text-kreeda-gold" />
                        </div>
                        <span className="text-sm text-kreeda-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="max-w-3xl">
                  {/* Rating Summary */}
                  <div className="flex items-center gap-6 p-6 bg-kreeda-gray-50 rounded-2xl mb-8">
                    <div className="text-center">
                      <p className="text-5xl font-black text-kreeda-black">{product.rating}</p>
                      <div className="flex items-center gap-0.5 mt-1 justify-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'text-kreeda-gold fill-kreeda-gold' : 'text-kreeda-gray-200'} />
                        ))}
                      </div>
                      <p className="text-xs text-kreeda-gray-400 mt-1">{product.reviewCount.toLocaleString()} reviews</p>
                    </div>
                    <div className="flex-1 space-y-1">
                      {[5, 4, 3, 2, 1].map((star) => {
                        const percent = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 5 : star === 2 ? 2 : 1;
                        return (
                          <div key={star} className="flex items-center gap-2">
                            <span className="text-xs text-kreeda-gray-400 w-3">{star}</span>
                            <Star size={10} className="text-kreeda-gold fill-kreeda-gold" />
                            <div className="flex-1 h-2 bg-kreeda-gray-200 rounded-full overflow-hidden">
                              <div className="h-full bg-kreeda-gold rounded-full" style={{ width: `${percent}%` }} />
                            </div>
                            <span className="text-xs text-kreeda-gray-400 w-8">{percent}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Reviews */}
                  <div className="space-y-6">
                    {reviews.map((review, i) => (
                      <div key={i} className="pb-6 border-b border-kreeda-gray-100 last:border-0">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-9 h-9 rounded-full gradient-dark flex items-center justify-center">
                            <span className="text-kreeda-gold font-bold text-xs">{review.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-kreeda-black">{review.name}</p>
                            <p className="text-[10px] text-kreeda-gray-400">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex gap-0.5 mb-2">
                          {Array.from({ length: review.rating }).map((_, j) => (
                            <Star key={j} size={12} className="text-kreeda-gold fill-kreeda-gold" />
                          ))}
                        </div>
                        <p className="text-sm text-kreeda-gray-600 leading-relaxed">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-kreeda-gray-50 py-16 border-t border-kreeda-gray-100">
          <div className="container-kreeda">
            <ScrollReveal>
              <h2 className="text-2xl font-black text-kreeda-black tracking-tight mb-8">
                You Might Also Like
              </h2>
            </ScrollReveal>
            <div className="product-grid">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
