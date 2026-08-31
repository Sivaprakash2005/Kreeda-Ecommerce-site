'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import {
  selectCartItems,
  selectCartTotal,
  selectCartOriginalTotal,
  selectIsCartOpen,
  closeCart,
  removeFromCart,
  updateQuantity,
} from '@/lib/store/cartSlice';

export default function CartDrawer() {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsCartOpen);
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const originalTotal = useSelector(selectCartOriginalTotal);
  const savings = originalTotal - total;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(closeCart())}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-card shadow-2xl z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-border/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gradient-gold rounded-xl flex items-center justify-center">
                  <ShoppingBag size={20} className="text-black" />
                </div>
                <div>
                  <h2 className="font-bold text-foreground">Your Cart</h2>
                  <p className="text-xs text-kreeda-gray-400">
                    {items.length} item{items.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <button
                onClick={() => dispatch(closeCart())}
                className="p-2 rounded-xl hover:bg-background text-kreeda-gray-400 hover:text-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 bg-background rounded-2xl flex items-center justify-center mb-4">
                    <ShoppingBag size={32} className="text-kreeda-gray-300" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">Your cart is empty</h3>
                  <p className="text-sm text-kreeda-gray-400 mb-6">
                    Discover premium sports gear and add them to your cart
                  </p>
                  <Link
                    href="/products"
                    onClick={() => dispatch(closeCart())}
                    className="btn-primary text-sm flex items-center gap-2"
                  >
                    Start Shopping <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      className="flex gap-4 p-3 rounded-2xl bg-background border border-border/50"
                    >
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-foreground truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-kreeda-gray-400 mt-0.5">
                          {item.product.brand} · {item.product.category}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-bold text-foreground">
                            ₹{(item.product.price * item.quantity).toLocaleString()}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                dispatch(
                                  updateQuantity({
                                    productId: item.product.id,
                                    quantity: item.quantity - 1,
                                    size: item.size,
                                    color: item.color,
                                  })
                                )
                              }
                              className="p-1 rounded-lg bg-card border border-border/50 hover:border-border transition-colors"
                            >
                              {item.quantity === 1 ? (
                                <Trash2 size={12} className="text-kreeda-red" />
                              ) : (
                                <Minus size={12} />
                              )}
                            </button>
                            <span className="text-sm font-bold w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                dispatch(
                                  updateQuantity({
                                    productId: item.product.id,
                                    quantity: item.quantity + 1,
                                    size: item.size,
                                    color: item.color,
                                  })
                                )
                              }
                              className="p-1 rounded-lg bg-white border border-kreeda-gray-200 hover:border-kreeda-gray-300 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-border/10 space-y-3 bg-card">
                {savings > 0 && (
                  <div className="flex items-center justify-between text-sm px-4 py-2.5 bg-green-50 border border-green-100 rounded-xl">
                    <span className="text-green-700 font-medium">You&apos;re saving</span>
                    <span className="text-green-700 font-bold">₹{savings.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-kreeda-gray-500">Subtotal</span>
                  <span className="text-xl font-black text-foreground">
                    ₹{total.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-kreeda-gray-400">
                  Shipping & taxes calculated at checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={() => dispatch(closeCart())}
                  className="btn-primary w-full flex items-center justify-center gap-2 text-sm !py-3.5"
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
                <button
                  onClick={() => dispatch(closeCart())}
                  className="w-full text-center text-sm text-kreeda-gray-500 hover:text-foreground font-medium transition-colors py-1"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
