'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  Settings,
  LogOut,
  Edit3,
  ChevronRight,
  Shield,
  Award,
  Calendar,
  Camera,
} from 'lucide-react';
import { selectUser, selectIsAuthenticated, logout } from '@/lib/store/authSlice';
import { useRouter } from 'next/navigation';
import ScrollReveal from '@/components/animations/ScrollReveal';

const menuItems = [
  { icon: Package, label: 'My Orders', href: '/orders', desc: 'Track, return, or buy again', count: 3 },
  { icon: Heart, label: 'Wishlist', href: '/wishlist', desc: 'Your saved items', count: 0 },
  { icon: MapPin, label: 'Addresses', href: '#', desc: 'Manage delivery addresses' },
  { icon: Shield, label: 'Privacy & Security', href: '/settings', desc: 'Password, 2FA, data' },
  { icon: Settings, label: 'Settings', href: '/settings', desc: 'Notifications, theme' },
];

// Mock order data
const recentOrders = [
  { id: 'ORD-2024-001', date: 'Mar 15, 2024', total: 12999, status: 'Delivered', items: 2 },
  { id: 'ORD-2024-002', date: 'Mar 22, 2024', total: 4998, status: 'Shipped', items: 1 },
  { id: 'ORD-2024-003', date: 'Mar 28, 2024', total: 8499, status: 'Processing', items: 3 },
];

const statusColors: Record<string, string> = {
  Delivered: 'bg-green-50 text-green-600 border-green-100',
  Shipped: 'bg-blue-50 text-blue-600 border-blue-100',
  Processing: 'bg-amber-50 text-amber-600 border-amber-100',
  Cancelled: 'bg-red-50 text-red-600 border-red-100',
};

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-kreeda-gray-50 flex items-center justify-center p-6">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 bg-kreeda-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <User size={32} className="text-kreeda-gray-300" />
          </div>
          <h2 className="text-2xl font-black text-kreeda-black tracking-tight">Sign In to View Profile</h2>
          <p className="text-sm text-kreeda-gray-400 mt-2 mb-6">
            Access your orders, wishlist, and manage your account.
          </p>
          <div className="flex flex-col gap-3">
            <Link href="/login" className="btn-primary text-sm flex items-center justify-center gap-2">
              Sign In <ChevronRight size={16} />
            </Link>
            <Link href="/signup" className="btn-outline text-sm flex items-center justify-center gap-2">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    dispatch(logout());
    router.push('/');
  };

  const handleSaveProfile = () => {
    // In a real app, dispatch update action
    setIsEditing(false);
  };

  const memberSince = new Date(user.createdAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
  });

  return (
    <div className="min-h-screen bg-kreeda-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-kreeda-gray-100">
        <div className="container-kreeda py-8">
          <div className="flex items-center gap-2 text-xs text-kreeda-gray-400 mb-4">
            <Link href="/" className="hover:text-kreeda-gold transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-kreeda-black font-medium">Profile</span>
          </div>
        </div>
      </section>

      <div className="container-kreeda py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <ScrollReveal direction="left">
            <div className="bg-white rounded-2xl shadow-kreeda border border-kreeda-gray-100 overflow-hidden">
              {/* Banner */}
              <div className="h-28 gradient-premium relative">
                <div className="absolute inset-0">
                  <div className="absolute top-4 right-4 w-24 h-24 bg-kreeda-gold/10 rounded-full blur-xl" />
                </div>
              </div>

              {/* Avatar */}
              <div className="px-6 -mt-12 relative z-10">
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl gradient-gold flex items-center justify-center shadow-kreeda-gold border-4 border-white">
                    <span className="text-kreeda-black font-black text-3xl">{user.name.charAt(0)}</span>
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-kreeda-black text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-kreeda-gray-800 transition-colors">
                    <Camera size={14} />
                  </button>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 pt-4">
                <h2 className="text-xl font-black text-kreeda-black">{user.name}</h2>
                <div className="space-y-2 mt-3">
                  <div className="flex items-center gap-2 text-sm text-kreeda-gray-500">
                    <Mail size={14} className="text-kreeda-gray-400" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-kreeda-gray-500">
                    <Phone size={14} className="text-kreeda-gray-400" />
                    {user.phone || 'Not provided'}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-kreeda-gray-500">
                    <Calendar size={14} className="text-kreeda-gray-400" />
                    Member since {memberSince}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-kreeda-gray-100">
                  {[
                    { value: '12', label: 'Orders' },
                    { value: '₹45K', label: 'Spent' },
                    { value: '850', label: 'Points' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-lg font-black text-kreeda-black">{stat.value}</p>
                      <p className="text-[10px] text-kreeda-gray-400 font-medium">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Membership Badge */}
                <div className="mt-6 p-3 bg-kreeda-gold/5 border border-kreeda-gold/20 rounded-xl flex items-center gap-3">
                  <Award size={20} className="text-kreeda-gold" />
                  <div>
                    <p className="text-xs font-bold text-kreeda-gold-dark">Gold Member</p>
                    <p className="text-[10px] text-kreeda-gray-400">Free shipping on all orders</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 space-y-2">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-kreeda-gray-50 text-kreeda-gray-700 font-semibold text-sm rounded-xl hover:bg-kreeda-gray-100 transition-colors"
                  >
                    <Edit3 size={14} /> Edit Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-2.5 text-kreeda-red font-semibold text-sm rounded-xl hover:bg-kreeda-red/5 transition-colors"
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Edit Profile */}
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-2xl shadow-kreeda border border-kreeda-gray-100 p-6"
              >
                <h3 className="text-lg font-bold text-kreeda-black mb-4">Edit Profile</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Full Name</label>
                    <div className="input-group-flipkart">
                      <div className="icon-box">
                        <User size={16} />
                      </div>
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="input-flipkart"
                        suppressHydrationWarning={true}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Phone</label>
                    <div className="input-group-flipkart">
                      <div className="icon-box">
                        <Phone size={16} />
                      </div>
                      <input
                        type="tel"
                        value={editData.phone}
                        onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                        className="input-flipkart"
                        suppressHydrationWarning={true}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-4">
                  <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-sm font-semibold text-kreeda-gray-500 hover:text-kreeda-black transition-colors">
                    Cancel
                  </button>
                  <button onClick={handleSaveProfile} className="px-6 py-2 gradient-gold text-kreeda-black text-sm font-bold rounded-xl hover:shadow-kreeda-gold transition-all">
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}

            {/* Quick Links */}
            <ScrollReveal direction="right">
              <div className="bg-white rounded-2xl shadow-kreeda border border-kreeda-gray-100 overflow-hidden">
                <div className="p-5 border-b border-kreeda-gray-100">
                  <h3 className="text-lg font-bold text-kreeda-black">Quick Links</h3>
                </div>
                <div className="divide-y divide-kreeda-gray-100">
                  {menuItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-4 p-4 hover:bg-kreeda-gray-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-kreeda-gray-50 rounded-xl flex items-center justify-center group-hover:bg-kreeda-gold/10 transition-colors">
                        <item.icon size={18} className="text-kreeda-gray-500 group-hover:text-kreeda-gold transition-colors" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-kreeda-black">{item.label}</p>
                        <p className="text-xs text-kreeda-gray-400">{item.desc}</p>
                      </div>
                      {item.count !== undefined && item.count > 0 && (
                        <span className="px-2 py-0.5 bg-kreeda-gold/10 text-kreeda-gold-dark text-xs font-bold rounded-md">
                          {item.count}
                        </span>
                      )}
                      <ChevronRight size={16} className="text-kreeda-gray-300 group-hover:text-kreeda-gold group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Recent Orders */}
            <ScrollReveal direction="up">
              <div className="bg-white rounded-2xl shadow-kreeda border border-kreeda-gray-100 overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-kreeda-gray-100">
                  <h3 className="text-lg font-bold text-kreeda-black">Recent Orders</h3>
                  <Link href="/orders" className="text-xs font-semibold text-kreeda-gold hover:text-kreeda-gold-dark transition-colors">
                    View All
                  </Link>
                </div>
                <div className="divide-y divide-kreeda-gray-100">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center gap-4 p-4 hover:bg-kreeda-gray-50 transition-colors">
                      <div className="w-10 h-10 bg-kreeda-gray-50 rounded-xl flex items-center justify-center">
                        <Package size={18} className="text-kreeda-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-kreeda-black">{order.id}</p>
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md border ${statusColors[order.status]}`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-xs text-kreeda-gray-400 mt-0.5">
                          {order.date} · {order.items} item{order.items > 1 ? 's' : ''}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-kreeda-black">₹{order.total.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
