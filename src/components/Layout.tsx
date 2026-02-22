import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, List, BarChart3, Info, Menu, X as XIcon, ArrowUp } from 'lucide-react';
import ChatAssistant from './ChatAssistant';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageToggle from './LanguageToggle';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navItems = [
    { path: '/', label: t('nav.home'), icon: <Home size={18} /> },
    { path: '/list', label: t('nav.library'), icon: <List size={18} /> },
    { path: '/overview', label: t('nav.overview'), icon: <BarChart3 size={18} /> },
  ];

  const showChat = location.pathname === '/list' || location.pathname.startsWith('/detail/');

  return (
    <div className="min-h-screen bg-arch-bg flex flex-col font-sans">
      {/* Navigation - Modern Glassmorphism */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'py-3 bg-white/80 backdrop-blur-xl shadow-premium border-b border-gray-100' 
          : 'py-6 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-arch-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-arch-primary/20 group-hover:rotate-12 transition-transform duration-500">
                <span className="font-black text-xl font-serif">S</span>
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-black tracking-tighter font-serif transition-colors ${isScrolled || location.pathname !== '/' ? 'text-gray-900' : 'text-white'}`}>
                  SinoArch <span className="text-arch-primary">Atlas</span>
                </span>
                <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-opacity ${isScrolled || location.pathname !== '/' ? 'text-gray-400' : 'text-white/60'}`}>
                  v1.3
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'bg-arch-primary text-white shadow-lg shadow-arch-primary/20'
                      : isScrolled || location.pathname !== '/'
                        ? 'text-gray-500 hover:text-arch-primary hover:bg-gray-50'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
              <div className={`w-px h-6 mx-2 ${isScrolled || location.pathname !== '/' ? 'bg-gray-200' : 'bg-white/20'}`} />
              <LanguageToggle 
                className={isScrolled || location.pathname !== '/' 
                  ? 'text-gray-500 hover:text-arch-primary hover:bg-gray-50' 
                  : 'text-white/80 hover:text-white hover:bg-white/10'
                } 
              />
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className={`md:hidden p-2 rounded-xl transition-colors ${isScrolled || location.pathname !== '/' ? 'text-gray-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <XIcon size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white animate-fade-in flex flex-col items-center justify-center p-8 space-y-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 text-2xl font-black font-serif ${
                location.pathname === item.path ? 'text-arch-primary' : 'text-gray-900'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
          <div className="pt-8 border-t border-gray-100 w-full flex justify-center">
             <LanguageToggle className="text-gray-900 hover:bg-gray-50 px-6 py-3" />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={`flex-grow w-full relative transition-all duration-500 ${location.pathname === '/' ? 'pt-8' : 'pt-32'}`}>
        {children}
      </main>

      {/* AI Chat Assistant */}
      {showChat && <ChatAssistant />}

      {/* Footer - Professional Minimalist */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-20 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-2 font-black text-gray-900 font-serif">
                <span>SinoArch</span>
                <span className="text-arch-primary">Atlas</span>
              </div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                {t('footer.copyright')}
              </p>
            </div>
            <div className="flex gap-8 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
              <span className="hover:text-arch-primary cursor-pointer transition-colors">{t('footer.privacy')}</span>
              <span className="hover:text-arch-primary cursor-pointer transition-colors">{t('footer.terms')}</span>
              <span className="hover:text-arch-primary cursor-pointer transition-colors">{t('footer.contact')}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{t('footer.system')}</span>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className={`fixed bottom-24 right-8 z-40 p-3 bg-white border border-gray-100 rounded-full shadow-premium text-gray-600 hover:text-arch-primary hover:scale-110 transition-all duration-300 ${
            showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
          }`}
          aria-label="Back to top"
        >
          <ArrowUp size={24} />
        </button>
      </footer>
    </div>
  );
};

export default Layout;
