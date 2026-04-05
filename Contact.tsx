import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar, Mail, Phone, MapPin, CheckCircle2, User } from 'lucide-react';

export function Contact() {
  const { t } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    location: '',
    budget: '',
    musicians: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="section-padding bg-[#0d0d0d] relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
        <div className="container-custom">
          <Card className="max-w-2xl mx-auto bg-[#1a1a1a]/80 border-[#d4af37]/20 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#cd7f32]/20 flex items-center justify-center border border-[#d4af37]/30">
                <CheckCircle2 className="h-8 w-8 text-[#d4af37]" />
              </div>
              <h3 className="font-serif text-2xl text-[#f5f5dc] mb-4">
                {t('contact.form.success')}
              </h3>
              <Button
                variant="outline"
                onClick={() => setIsSubmitted(false)}
                className="btn-outline mt-4"
              >
                Nouvelle demande
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section-padding bg-[#0d0d0d] relative">
      {/* Decorative border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
      
      <div className="container-custom">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left side - Info */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-4xl md:text-5xl text-[#f5f5dc] mb-6">
              {t('contact.title')}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#d4af37] to-transparent rounded-full mb-6" />
            <p className="text-lg text-[#f5f5dc]/70 mb-8">
              {t('contact.subtitle')}
            </p>

            <div className="space-y-6">
              {/* Name */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-[#cd7f32]/20 flex items-center justify-center border border-[#d4af37]/30">
                  <User className="h-5 w-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-sm text-[#f5f5dc]/50">{t('contactInfo.name')}</p>
                  <p className="text-[#f5f5dc] font-medium">ALI CHAABIRI EL MAHJOUR</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-[#cd7f32]/20 flex items-center justify-center border border-[#d4af37]/30">
                  <MapPin className="h-5 w-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-sm text-[#f5f5dc]/50">Base</p>
                  <p className="text-[#f5f5dc]">Bruxelles, Belgique</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-[#cd7f32]/20 flex items-center justify-center border border-[#d4af37]/30">
                  <Mail className="h-5 w-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-sm text-[#f5f5dc]/50">Email</p>
                  <p className="text-[#d4af37]">ALI@BENELUXMUSICALHERITAGE.ORG</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-[#cd7f32]/20 flex items-center justify-center border border-[#d4af37]/30">
                  <Phone className="h-5 w-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-sm text-[#f5f5dc]/50">Téléphone</p>
                  <p className="text-[#f5f5dc]">+32 465 16 44 27</p>
                </div>
              </div>

              {/* Response time */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4af37]/20 to-[#cd7f32]/20 flex items-center justify-center border border-[#d4af37]/30">
                  <Calendar className="h-5 w-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-sm text-[#f5f5dc]/50">Délai de réponse</p>
                  <p className="text-[#f5f5dc]">48h ouvrées</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <Card className="lg:col-span-3 bg-[#1a1a1a]/80 border-[#d4af37]/20 backdrop-blur-sm relative overflow-hidden">
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#d4af37]/30 rounded-tl-lg" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#d4af37]/30 rounded-br-lg" />
            
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-[#f5f5dc]/80">{t('contact.form.name')} *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc] focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#f5f5dc]/80">{t('contact.form.email')} *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc] focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#f5f5dc]/80">{t('contact.form.phone')}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc] focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                  />
                </div>

                {/* Event Type & Date */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[#f5f5dc]/80">{t('contact.form.eventType')} *</Label>
                    <Select
                      value={formData.eventType}
                      onValueChange={(value) => handleInputChange('eventType', value)}
                    >
                      <SelectTrigger className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#d4af37]/30">
                        <SelectItem value="wedding">{t('contact.form.options.wedding')}</SelectItem>
                        <SelectItem value="festival">{t('contact.form.options.festival')}</SelectItem>
                        <SelectItem value="corporate">{t('contact.form.options.corporate')}</SelectItem>
                        <SelectItem value="private">{t('contact.form.options.private')}</SelectItem>
                        <SelectItem value="other">{t('contact.form.options.other')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventDate" className="text-[#f5f5dc]/80">{t('contact.form.eventDate')} *</Label>
                    <Input
                      id="eventDate"
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => handleInputChange('eventDate', e.target.value)}
                      className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc] focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-[#f5f5dc]/80">{t('contact.form.location')} *</Label>
                  <Input
                    id="location"
                    required
                    placeholder="Ville / Salle"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc] focus:border-[#d4af37] focus:ring-[#d4af37]/20"
                  />
                </div>

                {/* Budget & Musicians */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[#f5f5dc]/80">{t('contact.form.budget')}</Label>
                    <Select
                      value={formData.budget}
                      onValueChange={(value) => handleInputChange('budget', value)}
                    >
                      <SelectTrigger className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#d4af37]/30">
                        <SelectItem value="budget1">{t('contact.form.options.budget1')}</SelectItem>
                        <SelectItem value="budget2">{t('contact.form.options.budget2')}</SelectItem>
                        <SelectItem value="budget3">{t('contact.form.options.budget3')}</SelectItem>
                        <SelectItem value="budget4">{t('contact.form.options.budget4')}</SelectItem>
                        <SelectItem value="budget5">{t('contact.form.options.budget5')}</SelectItem>
                        <SelectItem value="unknown">{t('contact.form.options.budgetUnknown')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#f5f5dc]/80">{t('contact.form.musicians')}</Label>
                    <Select
                      value={formData.musicians}
                      onValueChange={(value) => handleInputChange('musicians', value)}
                    >
                      <SelectTrigger className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a1a] border-[#d4af37]/30">
                        <SelectItem value="4">{t('contact.form.options.4musicians')}</SelectItem>
                        <SelectItem value="5">{t('contact.form.options.5musicians')}</SelectItem>
                        <SelectItem value="6">{t('contact.form.options.6musicians')}</SelectItem>
                        <SelectItem value="unknown">{t('contact.form.options.unknown')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[#f5f5dc]/80">{t('contact.form.message')}</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="bg-[#0d0d0d]/50 border-[#d4af37]/30 text-[#f5f5dc] focus:border-[#d4af37] focus:ring-[#d4af37]/20 resize-none"
                  />
                </div>

                {/* Submit */}
                <Button type="submit" className="btn-primary w-full">
                  {t('contact.form.submit')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
