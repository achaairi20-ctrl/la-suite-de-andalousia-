import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { ChevronDown, Play, Calendar, MapPin } from 'lucide-react';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/hero-bg-new.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/70 via-[#0d0d0d]/50 to-[#0d0d0d]" />
      
      {/* Decorative patterns */}
      <div className="absolute inset-0 pattern-islamic opacity-30" />
      
      {/* Gold accent orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#2d5a4a]/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container-custom pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 mb-8 animate-fade-in">
            <MapPin className="h-4 w-4 text-[#d4af37]" />
            <span className="text-sm text-[#d4af37]">Bruxelles & Benelux</span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#f5f5dc] mb-2 animate-slide-up tracking-wider">
            {t('hero.title')}
          </h1>
          
          {/* Arabic Subtitle */}
          <p className="arabic-subtitle text-2xl md:text-3xl mb-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {t('hero.subtitleArabic')}
          </p>
          
          {/* Subtitle */}
          <p className="font-serif text-xl md:text-2xl text-gold-gradient mb-6 animate-slide-up" style={{ animationDelay: '0.15s' }}>
            {t('hero.subtitle')}
          </p>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-[#f5f5dc]/70 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {t('hero.description')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Button asChild size="lg" className="btn-primary min-w-[200px]">
              <a href="#contact">{t('hero.ctaContact')}</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="btn-outline min-w-[200px]">
              <a href="#services">{t('nav.services')}</a>
            </Button>
          </div>

          {/* Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <a
              href="#services"
              className="flex items-center gap-2 text-sm text-[#f5f5dc]/60 hover:text-[#d4af37] transition-colors"
            >
              <Calendar className="h-4 w-4" />
              <span>{t('hero.ctaWeddings')}</span>
            </a>
            <span className="hidden sm:inline text-[#d4af37]/30">|</span>
            <a
              href="#services"
              className="flex items-center gap-2 text-sm text-[#f5f5dc]/60 hover:text-[#d4af37] transition-colors"
            >
              <Play className="h-4 w-4" />
              <span>{t('hero.ctaPros')}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#services" className="text-[#d4af37]/60 hover:text-[#d4af37] transition-colors">
          <ChevronDown className="h-6 w-6" />
        </a>
      </div>
    </section>
  );
}
