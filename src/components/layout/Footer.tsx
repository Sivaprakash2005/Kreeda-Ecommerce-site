import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Camera,
  MessageCircle,
  Users,
  PlayCircle,
} from 'lucide-react';
import Logo from './Logo';

const footerLinks = {
  shop: [
    { name: 'All Products', href: '/products' },
    { name: 'New Arrivals', href: '/products?filter=new' },
    { name: 'Best Sellers', href: '/products?filter=bestsellers' },
    { name: 'Deals & Offers', href: '/deals' },
    { name: 'Gift Cards', href: '/gift-cards' },
  ],
  categories: [
    { name: 'Footwear', href: '/categories/footwear' },
    { name: 'Cricket', href: '/categories/cricket' },
    { name: 'Football', href: '/categories/football' },
    { name: 'Fitness', href: '/categories/fitness' },
    { name: 'Apparel', href: '/categories/apparel' },
  ],
  support: [
    { name: 'Help Center', href: '/help' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact Us', href: '/chat' },
    { name: 'Shipping Info', href: '/help' },
    { name: 'Returns & Exchanges', href: '/help' },
  ],
  company: [
    { name: 'About KREEDA', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
    { name: 'Blog', href: '/blog' },
    { name: 'Affiliate Program', href: '/affiliate' },
  ],
};

const socialLinks = [
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: MessageCircle, href: '#', label: 'Twitter' },
  { icon: Users, href: '#', label: 'Facebook' },
  { icon: PlayCircle, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-card text-foreground transition-colors duration-500 border-t border-border/10">
      {/* Newsletter */}
      <div className="border-b border-border/10">
        <div className="container-kreeda py-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-md">
              <h3 className="text-2xl font-black tracking-tight">
                Stay in the <span className="text-gradient-gold">game.</span>
              </h3>
              <p className="text-kreeda-gray-500 dark:text-kreeda-gray-400 text-sm mt-1">
                Get exclusive deals, new arrivals & athlete stories.
              </p>
            </div>
            <div className="flex w-full min-w-0 gap-3 md:w-auto md:min-w-[28rem]">
              <input
                type="email"
                placeholder="Enter your email"
                suppressHydrationWarning
                className="flex-1 md:w-80 px-5 py-3 bg-background dark:bg-white/5 border border-border/50 dark:border-white/10 rounded-xl text-sm text-foreground dark:text-white placeholder:text-kreeda-gray-500 focus:outline-none focus:border-kreeda-gold/40 focus:ring-1 focus:ring-kreeda-gold/20 transition-all"
              />
              <button suppressHydrationWarning className="btn-primary whitespace-nowrap !px-6 !py-3 text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="container-kreeda py-16">
        <div className="grid grid-cols-2 gap-x-12 gap-y-12 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Logo />
            </Link>
            <p className="text-kreeda-gray-600 dark:text-kreeda-gray-400 text-sm leading-relaxed mb-4">
              India&apos;s premium destination for professional sports equipment and athletic wear.
            </p>
            <div className="space-y-2 text-sm text-kreeda-gray-600 dark:text-kreeda-gray-400">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-kreeda-gold" />
                Mumbai, Maharashtra, India
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-kreeda-gold" />
                +91 98765 43210
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-kreeda-gold" />
                hello@kreeda.in
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground/60 mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-kreeda-gray-600 dark:text-kreeda-gray-400 hover:text-kreeda-gold transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/10">
        <div className="container-kreeda py-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-xs text-kreeda-gray-500">
              © 2024 KREEDA. All rights reserved. Made with 🦁 in India.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 rounded-lg bg-background dark:bg-white/5 hover:bg-kreeda-gold hover:text-kreeda-black text-kreeda-gray-500 dark:text-kreeda-gray-400 border border-border/50 dark:border-transparent transition-all duration-200"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
            <div className="flex gap-4 text-xs text-kreeda-gray-500">
              <Link href="/privacy" className="hover:text-kreeda-gold transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-kreeda-gold transition-colors">Terms</Link>
              <Link href="/cookies" className="hover:text-kreeda-gold transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
