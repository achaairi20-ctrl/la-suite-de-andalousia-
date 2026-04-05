import { useTranslation } from 'react-i18next';
import { MessageSquare, FileText, Sparkles } from 'lucide-react';

export function Process() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: MessageSquare,
      title: t('process.step1.title'),
      description: t('process.step1.description'),
    },
    {
      icon: FileText,
      title: t('process.step2.title'),
      description: t('process.step2.description'),
    },
    {
      icon: Sparkles,
      title: t('process.step3.title'),
      description: t('process.step3.description'),
    },
  ];

  return (
    <section className="section-padding bg-[#0d0d0d] relative">
      {/* Decorative border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
      
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5dc] mb-4">
            {t('process.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto rounded-full" />
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection line (desktop only) */}
          <div className="hidden md:block absolute top-1/4 left-[16%] right-[16%] h-px bg-gradient-to-r from-[#d4af37]/20 via-[#d4af37]/50 to-[#d4af37]/20" />

          {steps.map((step, index) => (
            <div
              key={index}
              className="relative text-center group"
            >
              {/* Step number */}
              <div className="relative z-10 w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] border-2 border-[#d4af37]/40 flex items-center justify-center group-hover:border-[#d4af37] transition-colors shadow-lg shadow-[#d4af37]/10">
                <step.icon className="h-8 w-8 text-[#d4af37]" />
              </div>

              {/* Step number indicator */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#d4af37] text-[#0d0d0d] flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl text-[#f5f5dc] mb-3">
                {step.title}
              </h3>
              <p className="text-[#f5f5dc]/60 max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Decorative border bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
    </section>
  );
}
