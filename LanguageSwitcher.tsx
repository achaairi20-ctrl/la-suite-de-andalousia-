import { useTranslation } from 'react-i18next';
import { languages, type LanguageCode } from '@/i18n/config';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language as LanguageCode;
  
  const handleLanguageChange = (langCode: LanguageCode) => {
    i18n.changeLanguage(langCode);
    document.documentElement.dir = languages.find(l => l.code === langCode)?.dir || 'ltr';
    document.documentElement.lang = langCode;
  };

  const currentLanguage = languages.find(l => l.code === currentLang);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-2 text-[#f5f5dc]/70 hover:text-[#d4af37] hover:bg-[#d4af37]/10"
        >
          <Globe className="h-4 w-4" />
          <span className="hidden sm:inline">{currentLanguage?.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-[#1a1a1a] border-[#d4af37]/30">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={`cursor-pointer text-[#f5f5dc] hover:text-[#d4af37] hover:bg-[#d4af37]/10 ${
              currentLang === lang.code ? 'bg-[#d4af37]/20 text-[#d4af37]' : ''
            }`}
          >
            <span className="mr-2">{lang.code.toUpperCase()}</span>
            <span>{t(`language.${lang.code}`)}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
