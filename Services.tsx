import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Music2, Building2, Check } from 'lucide-react';

export function Services() {
  const { t } = useTranslation();

  const services = [
    {
      icon: Heart,
      title: t('services.weddings.title'),
      description: t('services.weddings.description'),
      features: t('services.weddings.features', { returnObjects: true }) as string[],
      image: '/images/service-wedding.jpg',
    },
    {
      icon: Music2,
      title: t('services.festivals.title'),
      description: t('services.festivals.description'),
      features: t('services.festivals.features', { returnObjects: true }) as string[],
      image: '/images/service-festival.jpg',
    },
    {
      icon: Building2,
      title: t('services.corporate.title'),
      description: t('services.corporate.description'),
      features: t('services.corporate.features', { returnObjects: true }) as string[],
      image: '/images/service-corporate.jpg',
    },
  ];

  return (
    <section id="services" className="section-padding pattern-islamic relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d] via-transparent to-[#0d0d0d]" />
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5dc] mb-4">
            {t('services.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-[#1a1a1a]/80 border-[#d4af37]/20 backdrop-blur-sm hover-lift group overflow-hidden"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <CardContent className="p-8 relative">
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#d4af37]/30 rounded-tr-lg" />
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-[#cd7f32]/20 flex items-center justify-center mb-6 group-hover:from-[#d4af37]/30 group-hover:to-[#cd7f32]/30 transition-colors border border-[#d4af37]/30">
                  <service.icon className="h-7 w-7 text-[#d4af37]" />
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl text-[#f5f5dc] mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#f5f5dc]/60 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0 border border-[#d4af37]/30">
                        <Check className="h-3 w-3 text-[#d4af37]" />
                      </div>
                      <span className="text-sm text-[#f5f5dc]/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
