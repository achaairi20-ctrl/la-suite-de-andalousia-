import { useTranslation } from 'react-i18next';
import { Phone, Mail } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#0d0d0d] relative footer-arabesque">
      <div className="container-custom py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14">
              <img src="/logo.svg" alt="Andalousía Melody" className="w-full h-full" />
            </div>
            <div>
              <span className="font-serif text-xl font-semibold text-[#d4af37] tracking-wide">ANDALOUSÍA</span>
              <span className="block text-sm text-[#cd7f32] tracking-wider">MELODY</span>
              <p className="text-xs text-[#f5f5dc]/50 mt-1">{t('footer.tagline')}</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm">
            <a 
              href="tel:+32465164427" 
              className="flex items-center gap-2 text-[#f5f5dc]/70 hover:text-[#d4af37] transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>+32 465 16 44 27</span>
            </a>
            <a 
              href="mailto:ALI@BENELUXMUSICALHERITAGE.ORG" 
              className="flex items-center gap-2 text-[#d4af37] hover:text-[#e4bf47] transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>ALI@BENELUXMUSICALHERITAGE.ORG</span>
            </a>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-6 text-sm text-[#f5f5dc]/50">
            <a href="#" className="hover:text-[#d4af37] transition-colors">
              {t('footer.legal')}
            </a>
            <a href="#" className="hover:text-[#d4af37] transition-colors">
              {t('footer.privacy')}
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-[#d4af37]/10 text-center">
          <p className="text-sm text-[#f5f5dc]/40">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
