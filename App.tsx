import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from './components/Header';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Process } from './components/sections/Process';
import { PressKit } from './components/sections/PressKit';
import { Stories } from './components/sections/Stories';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/Footer';
import './i18n/config';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Set initial direction based on language
    const currentLang = i18n.language;
    const langConfig = {
      fr: 'ltr',
      en: 'ltr',
      nl: 'ltr',
      ar: 'rtl',
    };
    document.documentElement.dir = langConfig[currentLang as keyof typeof langConfig] || 'ltr';
    document.documentElement.lang = currentLang;
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <PressKit />
        <Stories />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
