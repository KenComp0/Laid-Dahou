import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "fr";

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Translation data
const translations = {
  en: {
    // Navbar
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.work": "Work",
    "nav.contact": "Contact",
    
    // Hero
    "hero.title1": "INDUSTRIAL",
    "hero.title2": "MAINTENANCE",
    "hero.title3": "ENGINEER",
    "hero.scroll": "Scroll",
    
    // About
    "about.title": "About Me",
    "about.description": "I am a State Engineering graduate in Industrial Maintenance and Instrumentation, specialized in",
    "about.description2": "maintenance and safety",
    "about.description3": "With extensive experience in industrial maintenance, electromechanical systems, and production line installation since 2014.",
    
    // Experience
    "experience.title": "Experience",
    "experience.food.description": "Maintenance and operation of industrial equipment. Installation of new production lines and factory startup. Organized, planned and supervised maintenance work. Developed preventive and corrective maintenance schedules for various equipment, materials and machines. Boumerdès, Algeria.",
    "experience.food.role": "Electromechanical Technician",
    "experience.university.description": "Teaching industrial maintenance and related technical subjects at the university level. Chlef, Algeria.",
    "experience.university.role": "Temporary University Professor",
    "experience.plastafric.description": "Industrial maintenance operations and equipment troubleshooting. Blida, Algeria.",
    "experience.plastafric.role": "Maintenance Technician",
    "experience.teloise.description": "Industrial electrical maintenance and troubleshooting. Chlef, Algeria.",
    "experience.teloise.role": "Industrial Electrician",
    "experience.fab.description": "Electrical maintenance and installation work. Chlef, Algeria.",
    "experience.fab.role": "Electrical Technician",
    
    // Education
    "education.title": "Education",
    
    // Contact
    "contact.title": "Let's Connect",
    
    // Footer
    "footer.copyright": "Industrial Maintenance Portfolio",
    
    // Skills (from config - will be handled separately)
    "skills.maintenance": "Industrial Maintenance",
    "skills.electricity": "Industrial Electricity",
    "skills.instrumentation": "Instrumentation",
    "skills.electromechanical": "Electromechanical Systems",
    "skills.office": "Microsoft Office",
    "skills.customer": "Customer Service",
    "skills.excel": "Microsoft Excel",
    "skills.installation": "Production Line Installation",
    "skills.planning": "Maintenance Planning",
    
    // Projects
    "projects.maintenance.title": "Industrial Maintenance",
    "projects.maintenance.description": "Preventive and corrective maintenance planning for industrial equipment and machinery.",
    "projects.instrumentation.title": "Instrumentation",
    "projects.instrumentation.description": "Installation and maintenance of industrial instrumentation systems.",
    "projects.production.title": "Production Lines",
    "projects.production.description": "Installation of new production lines and factory startup operations.",
    
    // Editorial
    "editorial.maintenance.title": "Industrial Maintenance",
    "editorial.maintenance.description": "Expertise in preventive and corrective maintenance of industrial equipment and machinery.",
    "editorial.instrumentation.title": "Instrumentation Systems",
    "editorial.instrumentation.description": "Specialized knowledge in installation and maintenance of industrial instrumentation.",
    "editorial.production.title": "Production Optimization",
    "editorial.production.description": "Experience in production line installation and factory startup operations.",
    
    // Projects
    "projects.title": "Key Focus Areas",
    
    // Methodology
    "methodology.title": "Methodology",
  },
  fr: {
    // Navbar
    "nav.about": "À propos",
    "nav.experience": "Expérience",
    "nav.education": "Formation",
    "nav.work": "Travail",
    "nav.contact": "Contact",
    
    // Hero
    "hero.title1": "MAINTENANCE",
    "hero.title2": "INDUSTRIELLE",
    "hero.title3": "INGÉNIEUR",
    "hero.scroll": "Défiler",
    
    // About
    "about.title": "À propos de moi",
    "about.description": "Je suis diplômé ingénieur d'État en Maintenance et Sécurité Industrielle, spécialisé en",
    "about.description2": "maintenance et instrumentation",
    "about.description3": "Avec une vaste expérience en maintenance industrielle, systèmes électromécaniques et installation de lignes de production depuis 2014.",
    
    // Experience
    "experience.title": "Expérience",
    "experience.food.description": "Maintenance et exploitation d'équipements industriels. Installation de nouvelles lignes de production et démarrage d'usines. Organisation, planification et suivi des travaux de maintenance. Élaboration de planning de maintenance préventive et corrective pour différents équipements, matériels et machines. Boumerdès, Algérie.",
    "experience.food.role": "Technicien Électromécanique",
    "experience.university.description": "Enseignement de la maintenance industrielle et matières techniques connexes au niveau universitaire. Chlef, Algérie.",
    "experience.university.role": "Professeur Universitaire Temporaire",
    "experience.plastafric.description": "Opérations de maintenance industrielle et dépannage d'équipements. Blida, Algérie.",
    "experience.plastafric.role": "Technicien de Maintenance",
    "experience.teloise.description": "Maintenance électrique industrielle et dépannage. Chlef, Algérie.",
    "experience.teloise.role": "Électricien Industriel",
    "experience.fab.description": "Maintenance électrique et travaux d'installation. Chlef, Algérie.",
    "experience.fab.role": "Technicien Électrique",
    
    // Education
    "education.title": "Formation",
    
    // Contact
    "contact.title": "Restons en contact",
    
    // Footer
    "footer.copyright": "Portfolio Maintenance Industrielle",
    
    // Skills
    "skills.maintenance": "Maintenance Industrielle",
    "skills.electricity": "Électricité Industrielle",
    "skills.instrumentation": "Instrumentation",
    "skills.electromechanical": "Systèmes Électromécaniques",
    "skills.office": "Microsoft Office",
    "skills.customer": "Service Client",
    "skills.excel": "Microsoft Excel",
    "skills.installation": "Installation de Lignes de Production",
    "skills.planning": "Planification de Maintenance",
    
    // Projects
    "projects.maintenance.title": "Maintenance Industrielle",
    "projects.maintenance.description": "Planification de maintenance préventive et corrective pour équipements et machines industriels.",
    "projects.instrumentation.title": "Instrumentation",
    "projects.instrumentation.description": "Installation et maintenance de systèmes d'instrumentation industrielle.",
    "projects.production.title": "Lignes de Production",
    "projects.production.description": "Installation de nouvelles lignes de production et démarrage d'usines.",
    
    // Editorial
    "editorial.maintenance.title": "Maintenance Industrielle",
    "editorial.maintenance.description": "Expertise en maintenance préventive et corrective d'équipements et machines industriels.",
    "editorial.instrumentation.title": "Systèmes d'Instrumentation",
    "editorial.instrumentation.description": "Connaissances spécialisées en installation et maintenance d'instrumentation industrielle.",
    "editorial.production.title": "Optimisation de Production",
    "editorial.production.description": "Expérience en installation de lignes de production et démarrage d'usines.",
    
    // Projects
    "projects.title": "Domaines Clés",
    
    // Methodology
    "methodology.title": "Méthodologie",
  }
};

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    // Get language from localStorage or default to English
    const saved = localStorage.getItem("language") as Language;
    return saved === "fr" ? "fr" : "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
}

