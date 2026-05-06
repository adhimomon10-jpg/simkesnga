/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageSquare, Phone, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Fitur', path: '/features' },
    { name: 'Harga', path: '/pricing' },
    { name: 'Tentang Kami', path: '/about' },
    { name: 'Kontak', path: '/contact' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          isScrolled ? 'glass py-3 shadow-soft' : 'bg-transparent py-5'
        )}
        id="navbar"
      >
        <div className="container mx-auto px-4 md:px-6">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white transition-transform group-hover:scale-110">
                <span className="text-xl font-bold">S</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900 md:text-2xl">
                SIMKES<span className="text-primary-600">Puskesmas</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-medium transition-colors hover:text-primary-600',
                      isActive ? 'text-primary-600' : 'text-gray-600'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <Link
                to="/demo"
                className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary-700 hover:shadow-primary-200"
                id="cta-navbar"
              >
                Coba Demo Gratis
              </Link>
            </div>

            {/* Mobile Nav Toggle */}
            <button
              className="flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden glass border-t border-gray-100 overflow-hidden"
            >
              <div className="container mx-auto flex flex-col gap-4 px-4 py-8">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        'text-lg font-medium py-2',
                        isActive ? 'text-primary-600' : 'text-gray-900'
                      )
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                <Link
                  to="/demo"
                  className="mt-4 flex w-full items-center justify-center rounded-xl bg-primary-600 py-4 text-lg font-bold text-white"
                >
                  Coba Demo Gratis
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 pt-20 pb-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-4">
            <div className="col-span-1 lg:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
                  <span className="text-lg font-bold">S</span>
                </div>
                <span className="text-xl font-bold tracking-tight">SIMKES<span className="text-primary-600">Puskesmas</span></span>
              </Link>
              <p className="text-gray-500 leading-relaxed max-w-xs">
                Digitalisasi layanan kesehatan Puskesmas dengan sistem yang terintegrasi, aman, dan mudah digunakan.
              </p>
              <div className="mt-8 flex gap-4">
                <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-400 hover:text-primary-600 hover:border-primary-600 transition-all">
                  <Phone size={18} />
                </a>
                <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-400 hover:text-primary-600 hover:border-primary-600 transition-all">
                  <MessageSquare size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6">Fitur Utama</h4>
              <ul className="space-y-4">
                {['Pendaftaran Online', 'Rekam Medis Elektronik', 'Farmasi & Inventori', 'Integrasi BPJS PCare', 'Laboratorium'].map((item) => (
                  <li key={item}><Link to="/features" className="text-gray-500 hover:text-primary-600">{item}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Navigasi</h4>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}><Link to={link.path} className="text-gray-500 hover:text-primary-600">{link.name}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Hubungi Kami</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 text-gray-500 italic">
                  <span className="not-italic">Alamat:</span> Jakarta, Indonesia
                </li>
                <li>
                  <a href="mailto:info@simkespuskesmas.com" className="text-gray-500 hover:text-primary-600">Email: info@simkespuskesmas.com</a>
                </li>
                <li>
                  <a href="https://wa.me/620000000000" className="text-gray-500 hover:text-primary-600">WhatsApp: +62 8XX XXXX XXXX</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} SIMKES Puskesmas. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-primary-600">Privacy Policy</a>
              <a href="#" className="hover:text-primary-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
        <motion.a
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          href="https://wa.me/620000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl hover:bg-green-600 transition-all hover:scale-110"
          id="whatsapp-button"
        >
          <MessageSquare size={28} />
        </motion.a>
      </div>
    </div>
  );
}
