import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

export const languages = {
  fr: { nativeName: 'Français' },
  ar: { nativeName: 'العربية' },
  en: { nativeName: 'English' },
  nl: { nativeName: 'Nederlands' }
};

export type LanguageCode = keyof typeof languages;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      fr: {
        translation: {
          nav: {
            home: 'Accueil',
            services: 'Prestations',
            about: 'Héritage',
            contact: 'Contact',
            pro: 'Espace Pro'
          },
          hero: {
            title: "L'Excellence Musicale au Service de votre Héritage",
            subtitleArabic: "الأصالة والتميز في الموسيقى الأندلسية",
            subtitle: "Un orchestre de prestige dédié à la noblesse du répertoire andalou",
            description: "Nous concilions exigence artistique et cohérence culturelle pour sublimer vos célébrations les plus précieuses, dans le respect de vos traditions.",
            ctaContact: "Réserver l'Orchestre",
            ctaWeddings: "Mariages Traditionnels",
            ctaPros: "Festivals & Scènes"
          },
          services: {
            title: "Nos Prestations",
            subtitle: "Une offre centrée sur l'excellence musicale et le respect du cadre",
            wedding: {
              title: "Mariages Traditionnels & Cérémonies",
              description: "Un accompagnement sur-mesure pour vos moments clés. De l'accueil solennel à la célébration, nous adaptons notre répertoire à votre sensibilité."
            },
            cultural: {
              title: "Célébrations Culturelles & Réceptions",
              description: "Pour vos moments de partage, nous apportons une touche de noblesse andalouse, créant une atmosphère digne et raffinée."
            },
            stage: {
              title: "Prestations Scéniques & Festivals",
              description: "Une immersion profonde dans l'héritage arabo-andalou pour vos événements culturels et institutionnels."
            }
          },
          contact: {
            title: "Contactez-nous",
            subtitle: "Discutons de votre projet et de la sensibilité de votre événement",
            name: "Nom complet",
            email: "Adresse e-mail",
            phone: "Téléphone",
            date: "Date de l'événement",
            ambiance: "Cadre souhaité (Traditionnel, Solennel, Culturel...)",
            message: "Votre message",
            send: "Envoyer la demande"
          }
        }
      },
      ar: {
        translation: {
          nav: {
            home: 'الرئيسية',
            services: 'خدماتنا',
            about: 'تراثنا',
            contact: 'اتصل بنا',
            pro: 'فضاء المحترفين'
          },
          hero: {
            title: "التميز الموسيقي في خدمة تراثكم",
            subtitleArabic: "الأصالة والتميز في الموسيقى الأندلسية",
            subtitle: "جوق مرموق مخصص لنبل الريبرتوار الأندلسي",
            description: "نجمع بين المتطلبات الفنية والانسجام الثقافي لإضفاء الرقي على احتفالاتكم الأكثر قيمة، مع احترام تقاليدكم.",
            ctaContact: "حجز الجوق",
            ctaWeddings: "أعراس تقليدية",
            ctaPros: "مهرجانات وعروض"
          }
        }
      }
    }
  });

export default i18n;
