import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContentStore } from '../store/contentStore';

export function Layout({ children, showAdmin = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-chemical-dark to-chemical-blue text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-chemical-accent text-white rounded-lg p-2 font-bold">
                WC
              </div>
              <span className="text-xl font-bold hidden md:inline">Wellpit Chemicals</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="hover:text-chemical-accent transition">Home</Link>
              <Link to="/about" className="hover:text-chemical-accent transition">About Us</Link>
              <Link to="/gallery" className="hover:text-chemical-accent transition">Gallery</Link>
              <Link to="/contact" className="hover:text-chemical-accent transition">Contact</Link>
              {showAdmin && (
                <Link
                  to="/admin"
                  className="bg-chemical-accent hover:bg-orange-600 px-4 py-2 rounded transition"
                >
                  Admin
                </Link>
              )}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden flex flex-col gap-1.5"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="w-6 h-0.5 bg-white block"></span>
              <span className="w-6 h-0.5 bg-white block"></span>
              <span className="w-6 h-0.5 bg-white block"></span>
            </button>
          </div>

          {/* Mobile Navigation */}
          {menuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4 border-t border-chemical-accent pt-4">
              <Link
                to="/"
                className="hover:text-chemical-accent transition"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="hover:text-chemical-accent transition"
                onClick={() => setMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                to="/gallery"
                className="hover:text-chemical-accent transition"
                onClick={() => setMenuOpen(false)}
              >
                Gallery
              </Link>
              <Link
                to="/contact"
                className="hover:text-chemical-accent transition"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
              {showAdmin && (
                <Link
                  to="/admin"
                  className="bg-chemical-accent hover:bg-orange-600 px-4 py-2 rounded transition inline-block text-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Admin
                </Link>
              )}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-chemical-dark text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-chemical-accent">Wellpit Chemicals</h3>
              <p className="text-gray-400 text-sm">Leading provider of premium chemical manufacturing and trading solutions.</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/" className="hover:text-chemical-accent transition">Home</Link></li>
                <li><Link to="/about" className="hover:text-chemical-accent transition">About Us</Link></li>
                <li><Link to="/gallery" className="hover:text-chemical-accent transition">Gallery</Link></li>
                <li><Link to="/contact" className="hover:text-chemical-accent transition">Contact</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>📧 contact@wellpit-chemicals.com</li>
                <li>📞 +1 (555) 123-4567</li>
                <li>📍 123 Industrial Avenue</li>
                <li>Chemical City, CC 12345</li>
              </ul>
            </div>

            {/* Business Hours */}
            <div>
              <h4 className="font-bold mb-4">Hours</h4>
              <p className="text-gray-400 text-sm">
                Monday - Friday<br />
                9:00 AM - 6:00 PM EST<br /><br />
                Saturday - Sunday<br />
                Closed
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">© 2024 Wellpit Chemicals. All rights reserved.</p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-chemical-accent transition">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-chemical-accent transition">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-chemical-accent transition">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
