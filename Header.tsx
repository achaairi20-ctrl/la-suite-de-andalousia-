import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export function Header() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t('nav.home'), href: '#home' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.presskit'), href: '#presskit' },
    { label: t('nav.faq'), href: '#faq' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#0d0d0d]/95 backdrop-blur-md shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-12 h-12 relative">
              <img 
                src="/logo.svg" 
                alt="Andalousía Melody" 
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-lg font-semibold text-[#d4af37] tracking-wide">
                ANDALOUSÍA
              </span>
              <span className="block text-xs text-[#cd7f32] -mt-1 tracking-wider">
                MELODY
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm text-[#f5f5dc]/80 hover:text-[#d4af37] transition-colors duration-300 rounded-md hover:bg-[#d4af37]/10"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            
            <Button
              asChild
              className="hidden md:inline-flex btn-primary"
            >
              <a href="#contact">{t('hero.ctaContact')}</a>
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-[#d4af37]">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#0d0d0d] border-[#d4af37]/20 w-72">
                <div className="flex flex-col gap-6 mt-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12">
                      <img src="/logo.svg" alt="Andalousía Melody" className="w-full h-full" />
                    </div>
                    <div>
                      <span className="font-serif text-lg font-semibold text-[#d4af37]">ANDALOUSÍA</span>
                      <span className="block text-xs text-[#cd7f32]">MELODY</span>
                    </div>
                  </div>
                  <nav className="flex flex-col gap-2">
                    {navItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="px-4 py-3 text-[#f5f5dc]/80 hover:text-[#d4af37] hover:bg-[#d4af37]/10 rounded-md transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                  <Button asChild className="btn-primary w-full mt-4">
                    <a href="#contact">{t('hero.ctaContact')}</a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
