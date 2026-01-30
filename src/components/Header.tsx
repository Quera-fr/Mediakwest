import { Menu, Search, Facebook, Linkedin, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import { MobileMenu } from './MobileMenu';
import logo from 'figma:asset/ec28e2c34ec370d41d5470a29770d9a97cfc83d7.png';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`sticky top-0 z-50 bg-black border-b border-gray-800 transition-all duration-300 ${
        isScrolled ? 'h-20' : 'h-48'
      }`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className={`flex items-center h-full transition-all duration-300 ${
            isScrolled ? 'justify-between' : 'justify-between'
          }`}>
            {/* Menu burger and Logo - side by side when scrolled */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setMenuOpen(true)}
                className="p-2 hover:bg-gray-900 rounded-lg transition-colors"
                aria-label="Ouvrir le menu"
              >
                <Menu className="w-6 h-6 text-white" />
              </button>

              {isScrolled && (
                <img 
                  src={logo} 
                  alt="Mediakwest" 
                  className="h-10 transition-all duration-300"
                />
              )}
            </div>

            {/* Logo centered when not scrolled */}
            {!isScrolled && (
              <div className="absolute left-1/2 transform -translate-x-1/2">
                <img 
                  src={logo} 
                  alt="Mediakwest" 
                  className="h-24 transition-all duration-300"
                />
              </div>
            )}

            {/* Right side links */}
            <div className="flex items-center gap-6">
              {/* Social links - hidden on mobile */}
              <div className="hidden md:flex items-center gap-3">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>

              {/* Newsletter & Subscribe - hidden on small screens */}
              <div className="hidden lg:flex items-center gap-4">
                <a href="#" className="text-white text-sm hover:text-red-600 transition-colors whitespace-nowrap">
                  S'inscrire à la newsletter
                </a>
                <a href="#" className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition-colors text-sm whitespace-nowrap">
                  S'abonner à Mediakwest
                </a>
              </div>

              {/* Search */}
              <button className="p-2 hover:bg-gray-900 rounded-lg transition-colors">
                <Search className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}