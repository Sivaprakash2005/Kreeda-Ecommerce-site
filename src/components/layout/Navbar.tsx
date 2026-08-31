'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  Package,
  LogIn,
  Bell,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react';
import { selectCartCount, toggleCart } from '@/lib/store/cartSlice';
import { selectWishlistCount } from '@/lib/store/wishlistSlice';
import { selectIsAuthenticated } from '@/lib/store/authSlice';
import { selectThemeMode, setTheme, type ThemeMode } from '@/lib/store/themeSlice';
import { categories } from '@/data/categories';
import Logo from './Logo';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Categories', href: '/categories', hasDropdown: true },
  { name: 'Deals', href: '/deals' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const dispatch = useDispatch();

  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistCount);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const themeMode = useSelector(selectThemeMode);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-kreeda-black text-white text-xs py-2 text-center tracking-wide">
        <span className="text-kreeda-gold font-semibold uppercase tracking-widest">🔥 MEGA SALE</span> — Up to 60% off on premium sports gear!
        <Link href="/deals" className="ml-2 underline hover:text-kreeda-gold transition-colors font-bold">
          Shop Now →
        </Link>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass shadow-kreeda-hover py-1'
            : 'bg-background/95 backdrop-blur-sm py-2 border-b border-border/10'
        }`}
      >
        <nav className="container-kreeda">
          <div className="flex items-center gap-4 h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Logo />
            </Link>

            {/* Search Bar — Desktop */}
            <div className="hidden md:flex min-w-0 flex-1 items-center">
              <div className="input-group-flipkart">
                <div className="icon-box">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Search for Products, Brands and More"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-flipkart"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Nav Links — Desktop */}
            <div className="hidden lg:flex shrink-0 items-center gap-2">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.hasDropdown && setCategoryDropdownOpen(true)}
                  onMouseLeave={() => link.hasDropdown && setCategoryDropdownOpen(false)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 px-3 py-2.5 text-[15px] font-bold tracking-wide text-foreground hover:text-kreeda-gold dark:hover:text-kreeda-gold rounded-xl hover:bg-card transition-all duration-300"
                  >
                    {link.name}
                    {link.hasDropdown && (
                      <ChevronDown size={15} className={`transition-transform duration-300 ${categoryDropdownOpen ? 'rotate-180' : ''}`} />
                    )}
                  </Link>

                  {/* Category Dropdown */}
                  {link.hasDropdown && (
                    <AnimatePresence>
                      {categoryDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[520px] p-5 bg-card rounded-2xl shadow-kreeda-hover border border-border/50 z-50"
                        >
                          <div className="grid grid-cols-3 gap-2">
                            {categories.slice(0, 9).map((cat) => (
                              <Link
                                key={cat.id}
                                href={`/categories/${cat.slug}`}
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-background transition-colors group"
                              >
                                <span className="text-2xl">{cat.icon}</span>
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-foreground group-hover:text-kreeda-gold truncate">
                                    {cat.name}
                                  </p>
                                  <p className="text-[10px] text-foreground/50">
                                    {cat.productCount} items
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-3 pt-3 border-t border-border/50 text-center">
                            <Link
                              href="/categories"
                              className="text-sm font-semibold text-kreeda-gold hover:text-kreeda-gold-dark transition-colors"
                            >
                              View All Categories →
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Right Actions */}
            <div className="ml-auto flex shrink-0 items-center gap-2">
              {/* Theme Switcher Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setThemeDropdownOpen(true)}
                onMouseLeave={() => setThemeDropdownOpen(false)}
              >
                <button
                  suppressHydrationWarning
                  className="flex items-center gap-2 rounded-xl border border-border/10 p-2.5 text-foreground transition-all duration-300 hover:bg-card"
                  aria-label="Toggle Theme"
                >
                  {themeMode === 'light' ? <Sun size={20} /> : themeMode === 'dark' ? <Moon size={20} /> : <Sparkles size={20} className="text-kreeda-gold" />}
                  <ChevronDown size={14} className={`transition-transform duration-300 ${themeDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {themeDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      className="absolute right-0 top-full mt-2 w-40 p-2 bg-card rounded-2xl shadow-kreeda-hover border border-border/50 z-50 overflow-hidden"
                    >
                      {[
                        { id: 'light', label: 'Light', icon: Sun },
                        { id: 'dark', label: 'Dark', icon: Moon },
                        { id: 'space', label: 'Space', icon: Sparkles },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            dispatch(setTheme(t.id as ThemeMode));
                            setThemeDropdownOpen(false);
                          }}
                          suppressHydrationWarning
                          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                            themeMode === t.id 
                              ? 'bg-kreeda-gold/10 text-kreeda-gold' 
                              : 'text-foreground/70 hover:bg-background hover:text-foreground'
                          }`}
                        >
                          <t.icon size={16} className={t.id === 'space' ? 'text-kreeda-gold' : ''} />
                          {t.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                suppressHydrationWarning
                className="md:hidden rounded-xl p-2.5 text-kreeda-gray-600 transition-colors hover:bg-kreeda-gray-100 dark:text-kreeda-gray-400 dark:hover:bg-kreeda-gray-800"
              >
                <Search size={22} />
              </button>

              {/* Notifications */}
              <Link
                href="/notifications"
                className="relative hidden rounded-xl p-2.5 text-foreground transition-all duration-300 hover:bg-card sm:flex"
              >
                <Bell size={22} />
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-kreeda-red rounded-full border-2 border-white dark:border-kreeda-black" />
              </Link>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="relative p-2.5 rounded-xl hover:bg-card text-foreground transition-colors"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-kreeda-red text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => dispatch(toggleCart())}
                suppressHydrationWarning
                className="relative p-2.5 rounded-xl hover:bg-card text-foreground transition-colors"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 gradient-gold text-kreeda-black text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* Profile / Login */}
              {isAuthenticated ? (
                <Link
                  href="/profile"
                  className="p-2.5 rounded-xl hover:bg-card text-foreground transition-colors hidden sm:flex"
                >
                  <User size={20} />
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="hidden items-center gap-2 rounded-xl bg-kreeda-black px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-kreeda-gray-800 sm:flex"
                >
                  <LogIn size={16} />
                  Login
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                suppressHydrationWarning
                className="ml-1 rounded-xl p-2.5 text-kreeda-gray-600 transition-colors hover:bg-kreeda-gray-100 dark:text-kreeda-gray-400 dark:hover:bg-kreeda-gray-800 lg:hidden"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile Search Expanded */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden overflow-hidden pb-3"
              >
                <div className="input-group-flipkart">
                  <div className="icon-box">
                    <Search size={18} />
                  </div>
                  <input
                    ref={searchRef}
                    type="text"
                    placeholder="Search for products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-flipkart"
                    suppressHydrationWarning={true}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:hidden overflow-hidden border-t border-border bg-background"
            >
              <div className="container-kreeda py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-foreground/80 hover:text-foreground hover:bg-card rounded-xl transition-all"
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="my-2 border-border" />
                <Link
                  href="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-foreground/80 hover:text-foreground hover:bg-card rounded-xl transition-all"
                >
                  <Package size={18} />
                  My Orders
                </Link>
                {!isAuthenticated && (
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-kreeda-gold"
                  >
                    <LogIn size={18} />
                    Login / Sign Up
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
