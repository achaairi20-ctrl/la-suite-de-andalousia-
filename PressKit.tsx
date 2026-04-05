import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Image, User, Map, Download, Lock } from 'lucide-react';

export function PressKit() {
  const { t } = useTranslation();

  const documents = [
    {
      icon: FileText,
      title: t('presskit.documents.rider'),
      description: 'Technical specifications',
    },
    {
      icon: Map,
      title: t('presskit.documents.stageplan'),
      description: 'Stage layout',
    },
    {
      icon: Image,
      title: t('presskit.documents.photos'),
      description: 'High resolution',
    },
    {
      icon: User,
      title: t('presskit.documents.bio'),
      description: 'Group biography',
    },
  ];

  return (
    <section id="presskit" className="section-padding pattern-islamic relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d] via-transparent to-[#0d0d0d]" />
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5dc] mb-6">
              {t('presskit.title')}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#d4af37] to-transparent rounded-full mb-6" />
            <p className="text-lg text-[#f5f5dc]/70 mb-8 leading-relaxed">
              {t('presskit.description')}
            </p>

            <div className="flex items-center gap-3 text-sm text-[#f5f5dc]/50 mb-8">
              <Lock className="h-4 w-4 text-[#d4af37]" />
              <span>{t('presskit.note')}</span>
            </div>

            <Button asChild size="lg" className="btn-primary">
              <a href="#contact">
                <Download className="h-4 w-4 mr-2" />
                {t('presskit.cta')}
              </a>
            </Button>
          </div>

          {/* Right side - Documents grid */}
          <div className="grid grid-cols-2 gap-4">
            {documents.map((doc, index) => (
              <Card
                key={index}
                className="bg-[#1a1a1a]/80 border-[#d4af37]/20 backdrop-blur-sm hover-lift group cursor-pointer relative overflow-hidden"
              >
                {/* Decorative corner */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#d4af37]/30" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#d4af37]/30" />
                
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-[#cd7f32]/20 flex items-center justify-center group-hover:from-[#d4af37]/30 group-hover:to-[#cd7f32]/30 transition-colors border border-[#d4af37]/30">
                    <doc.icon className="h-6 w-6 text-[#d4af37]" />
                  </div>
                  <h3 className="font-medium text-[#f5f5dc] mb-1">{doc.title}</h3>
                  <p className="text-xs text-[#f5f5dc]/50">{doc.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
