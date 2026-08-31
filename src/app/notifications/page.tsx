'use client';

import { motion } from 'framer-motion';
import { 
  Bell, 
  Package, 
  Tag, 
  Zap, 
  CheckCircle2, 
  Clock, 
  ChevronRight,
  Trash2,
  Filter
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const mockNotifications = [
  {
    id: '1',
    type: 'order',
    title: 'Order Delivered!',
    message: 'Your order #KR-8829 for Nike Air Zoom Shoes has been delivered successfully.',
    time: '2 hours ago',
    unread: true,
    icon: <Package className="text-emerald-500" />,
    link: '/orders/KR-8829'
  },
  {
    id: '2',
    type: 'promo',
    title: 'Flash Sale Live!',
    message: 'Get 40% OFF on all Cricket Bats for the next 4 hours. Don\'t miss out!',
    time: '5 hours ago',
    unread: true,
    icon: <Zap className="text-kreeda-gold" />,
    link: '/categories/cricket'
  },
  {
    id: '3',
    type: 'system',
    title: 'Price Drop Alert',
    message: 'An item in your wishlist: "Yonex Astrox 88D" has dropped in price by ₹500.',
    time: '1 day ago',
    unread: false,
    icon: <Tag className="text-kreeda-red" />,
    link: '/wishlist'
  },
  {
    id: '4',
    type: 'order',
    title: 'Order Confirmed',
    message: 'Your order #KR-8840 has been confirmed and is being processed.',
    time: '2 days ago',
    unread: false,
    icon: <CheckCircle2 className="text-blue-500" />,
    link: '/orders/KR-8840'
  }
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState('all');

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter);

  return (
    <div className="min-h-screen bg-background pt-12 pb-24">
      <div className="container-kreeda max-w-4xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl font-black text-foreground"
            >
              NOTIFICATIONS
            </motion.h1>
            <p className="text-kreeda-gray-500 dark:text-kreeda-gray-400 mt-1 font-medium">
              Stay updated with your orders and latest offers
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-card border border-border/50 rounded-xl text-sm font-bold text-foreground/80 hover:border-kreeda-gold transition-colors shadow-sm">
              <Trash2 size={16} />
              Clear All
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 hide-scrollbar">
          {['all', 'order', 'promo', 'system'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-bold capitalize transition-all duration-300 ${
                  filter === f
                  ? 'bg-foreground text-background dark:bg-kreeda-gold dark:text-kreeda-black shadow-lg' 
                  : 'bg-card text-kreeda-gray-500 dark:text-kreeda-gray-400 hover:bg-card/80'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                key={notification.id}
                className={`group relative p-5 rounded-2xl border transition-all duration-300 hover:shadow-kreeda-hover ${
                  notification.unread 
                    ? 'bg-card border-kreeda-gold/30' 
                    : 'bg-card/40 border-border/50'
                }`}
              >
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    notification.unread ? 'bg-kreeda-gold/10' : 'bg-kreeda-gray-100 dark:bg-kreeda-gray-800'
                  }`}>
                    {notification.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`text-base font-bold truncate ${
                        notification.unread ? 'text-foreground' : 'text-foreground/70'
                      }`}>
                        {notification.title}
                      </h3>
                      <span className="text-xs text-kreeda-gray-400 font-medium whitespace-nowrap ml-2 flex items-center gap-1">
                        <Clock size={12} />
                        {notification.time}
                      </span>
                    </div>
                    <p className="text-sm text-kreeda-gray-500 dark:text-kreeda-gray-400 line-clamp-2 leading-relaxed">
                      {notification.message}
                    </p>
                    
                    <div className="mt-3 flex items-center gap-4">
                      <Link 
                        href={notification.link}
                        className="text-xs font-bold text-kreeda-gold hover:text-black dark:hover:text-white transition-colors flex items-center gap-1 group/link"
                      >
                        View Details
                        <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                  
                  {notification.unread && (
                    <div className="absolute top-5 right-5 w-2.5 h-2.5 bg-kreeda-red rounded-full shadow-[0_0_10px_rgba(255,60,60,0.5)]" />
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-card/40 border border-border/50 rounded-3xl">
              <div className="w-20 h-20 bg-kreeda-gray-100 dark:bg-kreeda-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell size={32} className="text-kreeda-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-kreeda-black dark:text-white">All caught up!</h3>
              <p className="text-kreeda-gray-400 mt-2">No notifications found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
