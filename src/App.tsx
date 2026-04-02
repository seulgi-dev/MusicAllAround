import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook, Twitter, ChevronRight } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Logo } from './components/Logo';
import { FloatingActions } from './components/FloatingActions';
import { Home } from './pages/Home';
import { Greeting } from './pages/Greeting';
import { Program } from './pages/Program';
import { RcmCertification } from './pages/RcmCertification';
import { Services } from './pages/Services';
import { CampApplication } from './pages/CampApplication';
import { CampIntroduction } from './pages/CampIntroduction';
import { Faq } from './pages/Faq';

const Navigation = ({ isScrolled, mobileMenuOpen, setMobileMenuOpen }: { isScrolled: boolean, mobileMenuOpen: boolean, setMobileMenuOpen: (open: boolean) => void }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navItems = [
    { name: '캠프소개', path: '/introduction' },
    { name: '프로그램', path: '/program' },
    { name: 'RCM 자격증', path: '/rcm' },
    { name: 'FAQ', path: '/faq' }
  ];

  const isDarkHeader = isScrolled || !isHome;

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isDarkHeader ? 'bg-white/80 backdrop-blur-xl shadow-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link to="/">
            <Logo className={isDarkHeader ? 'text-stone-900' : 'text-white'} />
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`text-[15px] font-semibold transition-colors relative group ${isDarkHeader ? 'text-stone-600 hover:text-brand' : 'text-white/90 hover:text-white'}`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full ${isDarkHeader ? 'bg-brand' : 'bg-brand'}`}></span>
              </Link>
            ))}
            <Link to="/apply" className="bg-brand hover:bg-brand-dark text-white px-7 py-3 rounded-2xl font-bold text-sm transition-all hover:shadow-lg hover:shadow-brand/20 active:scale-95">
              캠프 신청하기
            </Link>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 rounded-xl bg-white/10 backdrop-blur-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="text-stone-900" /> : <Menu className={isDarkHeader ? 'text-stone-900' : 'text-white'} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-white pt-24 px-8 lg:hidden"
          >
            <div className="flex flex-col gap-8 text-xl">
              {navItems.map((item) => (
                <Link key={item.name} to={item.path} onClick={() => setMobileMenuOpen(false)} className="font-bold text-stone-800 border-b border-stone-100 pb-4 flex justify-between items-center">
                  {item.name} <ChevronRight size={20} className="text-stone-300" />
                </Link>
              ))}
              <Link to="/apply" onClick={() => setMobileMenuOpen(false)} className="bg-brand text-white py-5 rounded-2xl font-bold mt-4 shadow-xl shadow-brand/20 text-center">
                캠프 신청하기
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => (
  <footer className="bg-white text-stone-500 py-12 md:py-16 border-t border-stone-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 md:gap-20 mb-8 md:mb-12">
        <div className="md:col-span-2 space-y-8">
          <Logo className="text-stone-900" />
          <p className="max-w-sm text-lg leading-relaxed font-medium">
            음악으로 세계를 열고, 영어로 세상을 경험하는 글로벌 프리미엄 캠프입니다.
          </p>
          {/* TODO: 추후 모든 채널 완료 시 오픈
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center hover:bg-brand hover:text-white transition-all hover:-translate-y-1 shadow-sm">
                <Icon size={20} />
              </a>
            ))}
          </div> */}
        </div>
        
        <div>
          <h4 className="text-stone-900 font-bold text-lg mb-8 tracking-wide uppercase text-[13px]">바로가기</h4>
          <ul className="space-y-4 font-medium">
            <li><Link to="/greeting" className="hover:text-brand transition-colors">CEO Message</Link></li>
            <li><Link to="/program" className="hover:text-brand transition-colors">프로그램 안내</Link></li>
            <li><Link to="/rcm" className="hover:text-brand transition-colors">RCM 자격증</Link></li>
            <li><Link to="/faq" className="hover:text-brand transition-colors">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-stone-900 font-bold text-lg mb-8 tracking-wide uppercase text-[13px]">고객센터</h4>
          <ul className="space-y-4 font-medium">
            <li className="text-stone-900 font-bold text-xl">010-6664-7332</li>
            <li>musicallaroundeducation@gmail.com</li>
            <li>평일 10:00 - 18:00 (KST)</li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-stone-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[13px] font-bold opacity-40 uppercase tracking-widest">
        <p>© 2026 Music All Around. All rights reserved.</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-brand transition-colors">Terms</a>
          <a href="#" className="hover:text-brand transition-colors">Privacy</a>
        </div>
      </div>
    </div>
  </footer>
);

const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.replace('#', ''));
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-brand-light selection:text-brand-dark">
        <Navigation 
          isScrolled={isScrolled} 
          mobileMenuOpen={mobileMenuOpen} 
          setMobileMenuOpen={setMobileMenuOpen} 
        />

        <FloatingActions />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/introduction" element={<CampIntroduction />} />
          <Route path="/program" element={<Program />} />
          <Route path="/rcm" element={<RcmCertification />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/greeting" element={<Greeting />} />
          <Route path="/services" element={<Services />} />
          <Route path="/apply" element={<CampApplication />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
