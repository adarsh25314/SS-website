import React from 'react';
import { Mountain, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-trek-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Mountain className="h-8 w-8 text-trek-green" />
              <span className="text-2xl font-bold tracking-tight">India Trekkers</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your trusted partner for unforgettable trekking adventures in the Western Ghats. Discover the unseen beauty of nature with us.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-trek-gold">Quick Links</h3>
            <ul className="space-y-3 text-gray-300">
              <li><a href="/treks" className="hover:text-trek-gold transition-colors">Treks</a></li>
              <li><a href="/blogs" className="hover:text-trek-gold transition-colors">Blogs</a></li>
              <li><a href="/feedback" className="hover:text-trek-gold transition-colors">Feedback</a></li>
              <li><a href="/about" className="hover:text-trek-gold transition-colors">About Us</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-trek-gold">Contact Info</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-trek-green" />
                <span>info@indiatrekkers.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-trek-green" />
                <span>+91-7709478380</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-trek-green" />
                <span>Mumbai, Maharashtra</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-trek-gold">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-trek-green transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/sahyadrisanjivani/?hl=en" className="bg-gray-800 p-2 rounded-full hover:bg-trek-green transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-trek-green transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} India Trekkers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;