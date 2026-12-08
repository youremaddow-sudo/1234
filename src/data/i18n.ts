import type { LanguageCode } from './portfolio';

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; native: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', label: 'English', native: 'EN', dir: 'ltr' },
  { code: 'so', label: 'Somali', native: 'SO', dir: 'ltr' },
  { code: 'am', label: 'Amharic', native: 'AM', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', native: 'AR', dir: 'rtl' },
];

export interface TranslationDictionary {
  nav: {
    home: string;
    work: string;
    experience: string;
    services: string;
    about: string;
    request: string;
  };
  theme: {
    dark: string;
    light: string;
    toggleLabel: string;
  };
  home: {
    kicker: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    interactiveHint: string;
    stats: {
      built: string;
      running: string;
      users: string;
      cities: string;
    };
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllWork: string;
    ctaBandTitle: string;
    ctaBandBody: string;
    ctaBandButton: string;
  };
  work: {
    title: string;
    subtitle: string;
    categories: {
      all: string;
      student: string;
      gym: string;
      attendance: string;
      hospitality: string;
      more: string;
    };
    statusLive: string;
    statusDev: string;
    usersLabel: string;
    viewDetails: string;
    emptyState: string;
  };
  details: {
    backToWork: string;
    problemTitle: string;
    solutionTitle: string;
    featuresTitle: string;
    screensTitle: string;
    techStack: string;
    platforms: string;
    cityLabel: string;
    yearLabel: string;
    statusLabel: string;
    requestSimilar: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  experience: {
    title: string;
    subtitle: string;
    mapTitle: string;
    mapInstruction: string;
    projectsUnit: string;
    usersUnit: string;
    sincePrefix: string;
    highlightsTitle: string;
    timelineTitle: string;
  };
  services: {
    title: string;
    subtitle: string;
    deliverablesLabel: string;
    pricingTitle: string;
    pricingSubtitle: string;
    pricingStartingFrom: string;
    pricingRecommended: string;
    pricingCta: string;
    processTitle: string;
    processSteps: { step: string; title: string; detail: string }[];
    ctaTitle: string;
    ctaButton: string;
  };
  about: {
    title: string;
    subtitle: string;
    storyTitle: string;
    storyParagraph1: string;
    storyParagraph2: string;
    teamTitle: string;
    teamSubtitle: string;
    skillsTitle: string;
    skillsSubtitle: string;
  };
  request: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    appTypeLabel: string;
    appTypes: string[];
    cityLabel: string;
    cities: string[];
    budgetLabel: string;
    budgetOptions: string[];
    descriptionLabel: string;
    descriptionPlaceholder: string;
    submitButton: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    validationError: string;
  };
  footer: {
    tagline: string;
    pagesTitle: string;
    citiesTitle: string;
    contactTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    nav: {
      home: 'Home',
      work: 'Our Work',
      experience: 'Experience',
      services: 'Services',
      about: 'About Us',
      request: 'Request App',
    },
    theme: {
      dark: 'Dark mode',
      light: 'Light mode',
      toggleLabel: 'Toggle theme',
    },
    home: {
      kicker: 'Hargeisa · Mogadishu · Jigjiga',
      headline: 'Engineering luxury digital products that run in the real world.',
      subheadline:
        'Vxcoders designs and builds fast, offline-resilient mobile apps and web platforms for universities, gyms, institutions, and hospitality brands.',
      ctaPrimary: 'Request Your App',
      ctaSecondary: 'Explore Our Work',
      interactiveHint: 'Move pointer or drag to tilt the 3D showcase',
      stats: {
        built: 'Apps Built',
        running: 'Still Running',
        users: 'Active Users',
        cities: 'Cities Served',
      },
      featuredTitle: 'Featured Applications',
      featuredSubtitle:
        'Production mobile and web software serving students, athletes, institutes, and hospitality teams every day.',
      viewAllWork: 'Browse All Projects',
      ctaBandTitle: 'Have an app idea ready for launch?',
      ctaBandBody:
        'Share your requirements with our engineering team and receive a tailored architecture and timeline proposal.',
      ctaBandButton: 'Start Your Project',
    },
    work: {
      title: 'Our Work',
      subtitle:
        'Explore mobile and web applications engineered across education, fitness, institutional attendance, hospitality, and local commerce.',
      categories: {
        all: 'All Apps',
        student: 'University Student Helper',
        gym: 'Gym Assistant',
        attendance: 'Attendance Tracker',
        hospitality: 'Cafe & Hotel Menu',
        more: 'More',
      },
      statusLive: 'Live',
      statusDev: 'In development',
      usersLabel: 'users',
      viewDetails: 'View Case Study',
      emptyState: 'No projects found in this category yet.',
    },
    details: {
      backToWork: 'Back to Our Work',
      problemTitle: 'The Problem',
      solutionTitle: 'Our Solution',
      featuresTitle: 'Key Capabilities',
      screensTitle: 'Interface Previews',
      techStack: 'Technology Stack',
      platforms: 'Platforms',
      cityLabel: 'Deployed City',
      yearLabel: 'Year',
      statusLabel: 'Status',
      requestSimilar: 'Build Something Similar',
      notFoundTitle: 'Application Not Found',
      notFoundBody: 'The requested project could not be located in our portfolio.',
    },
    experience: {
      title: 'Regional Experience',
      subtitle:
        'Three interconnected engineering corridors across the Horn of Africa—building software shaped by real local workflows.',
      mapTitle: 'Interactive Presence Map',
      mapInstruction: 'Select any city pin to inspect projects, users, and milestone timeline.',
      projectsUnit: 'Projects',
      usersUnit: 'Active Users',
      sincePrefix: 'Active since',
      highlightsTitle: 'Regional Impact',
      timelineTitle: 'Deployment Timeline',
    },
    services: {
      title: 'Our Services',
      subtitle:
        'End-to-end product architecture—from tactile UI/UX systems to production mobile apps, web dashboards, and long-term maintenance.',
      deliverablesLabel: 'Included Deliverables',
      pricingTitle: 'Transparent Pricing',
      pricingSubtitle:
        'Clear project packages tailored to your scope, with milestone-based payments and zero hidden fees.',
      pricingStartingFrom: 'Starting from',
      pricingRecommended: 'Most Popular',
      pricingCta: 'Choose Package',
      processTitle: 'How We Ship',
      processSteps: [
        {
          step: '01',
          title: 'Discovery & Architecture',
          detail: 'We map real user workflows, bandwidth constraints, and data models before writing a single line of code.',
        },
        {
          step: '02',
          title: 'Interactive Prototyping',
          detail: 'High-contrast light and dark UI designs tested early with real users across target languages.',
        },
        {
          step: '03',
          title: 'Engineering & QA',
          detail: 'Type-safe mobile and web implementation with offline caching, strict security, and performance budgets.',
        },
        {
          step: '04',
          title: 'Launch & Support',
          detail: 'Store publishing, team training, uptime monitoring, and continuous feature evolution.',
        },
      ],
      ctaTitle: 'Need a dedicated engineering team?',
      ctaButton: 'Request Your App',
    },
    about: {
      title: 'About Vxcoders',
      subtitle:
        'A focused studio of designers and engineers turning everyday regional challenges into refined, dependable software.',
      storyTitle: 'Our Story',
      storyParagraph1:
        'Founded in 2022, Vxcoders began with a clear conviction: communities across Hargeisa, Mogadishu, and Jigjiga deserve software built with the same engineering rigor, speed, and visual polish as the world’s top product studios.',
      storyParagraph2:
        'From university timetables that work without steady Wi-Fi to instant QR menus and attendance engines, we have built 15 applications—10 of which remain actively running in production for over 5,600 daily users.',
      teamTitle: 'Core Team',
      teamSubtitle: 'Product builders collaborating across three cities.',
      skillsTitle: 'Skills & Tooling',
      skillsSubtitle: 'Modern, battle-tested technologies we deploy in production.',
    },
    request: {
      title: 'Request Your App',
      subtitle:
        'Tell us what you want to build. Our team responds within 24 hours with scope clarity and next steps.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Yasmin Omar',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g. +252 63 400 0000',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@organization.com',
      appTypeLabel: 'App Category',
      appTypes: [
        'University Student Helper',
        'Gym Assistant',
        'Attendance Tracker',
        'Cafe & Hotel Menu',
        'Mobile App (Custom)',
        'Web Platform / Dashboard',
      ],
      cityLabel: 'Primary City',
      cities: ['Hargeisa', 'Mogadishu', 'Jigjiga (Somali Region, Ethiopia)', 'Other / Remote'],
      budgetLabel: 'Package / Estimated Budget',
      budgetOptions: [
        'Starter MVP (from $950)',
        'Growth Suite (from $2,400)',
        'Enterprise & Custom ($4,800+)',
        'Not sure yet — Advise me',
      ],
      descriptionLabel: 'Project Description',
      descriptionPlaceholder:
        'Describe the problem you want to solve, key user roles, and any target timeline...',
      submitButton: 'Submit App Request',
      successTitle: 'Request Received',
      successBody:
        'Thank you. Your project brief has been logged for our engineering leads, and we will reach out shortly via email or phone.',
      sendAnother: 'Submit Another Request',
      validationError: 'Please fill in your name, phone number, email, and project description.',
    },
    footer: {
      tagline: 'Designing and engineering futuristic mobile and web applications.',
      pagesTitle: 'Navigation',
      citiesTitle: 'Cities',
      contactTitle: 'Start a Build',
      copyright: '© 2026 Vxcoders Studio. All rights reserved.',
    },
  },
  so: {
    nav: {
      home: 'Bogga Hore',
      work: 'Shaqooyinkeena',
      experience: 'Khibradda',
      services: 'Adeegyada',
      about: 'Nagu Saabsan',
      request: 'Dalbo App',
    },
    theme: {
      dark: 'Hab Madow',
      light: 'Hab Iftiin',
      toggleLabel: 'Beddel muuqaalka',
    },
    home: {
      kicker: 'Hargeysa · Muqdisho · Jigjiga',
      headline: 'Waxaan dhisnaa abab casri ah oo ka shaqeeya nolosha dhabta ah.',
      subheadline:
        'Vxcoders waxay naqshadaysaa oo ay dhisaysaa abka moobilka iyo web-ka oo degdeg ah, loogu talagalay jaamacadaha, xarumaha jimicsiga, hay’adaha, iyo hoteellada.',
      ctaPrimary: 'Dalbo App-kaaga',
      ctaSecondary: 'Eeg Shaqooyinkeena',
      interactiveHint: 'Dhaqaaji jiirka ama taabo si aad u rogto muuqaalka 3D',
      stats: {
        built: 'App la Dhisay',
        running: 'Weli Shaqeeya',
        users: 'Isticmaalayaal',
        cities: 'Magaalooyin',
      },
      featuredTitle: 'Mashruucyada Muuqda',
      featuredSubtitle:
        'Abab moobil iyo web ah oo maalin walba u adeega ardayda, ciyaartoyda, machadyada, iyo maqaaxiyaha.',
      viewAllWork: 'Eeg Dhammaan Mashruucyada',
      ctaBandTitle: 'Ma haysaa fikrad App oo diyaar u ah hirgelin?',
      ctaBandBody:
        'La wadaag kooxdeena faahfaahinta mashruucaaga si aad u hesho qorshe farsamo iyo jadwal cad.',
      ctaBandButton: 'Bilow Mashruucaaga',
    },
    work: {
      title: 'Shaqooyinkeena',
      subtitle:
        'Sahami ababka moobilka iyo web-ka ee aan u dhisnay waxbarashada, jimicsiga, xaadirinta, hoteellada, iyo ganacsiga.',
      categories: {
        all: 'Dhammaan',
        student: 'Caawiyaha Ardayga',
        gym: 'Caawiyaha Jimicsiga',
        attendance: 'Dabagalka Imaanshaha',
        hospitality: 'Liiska Maqaaxida & Hoteelka',
        more: 'Kuwo Kale',
      },
      statusLive: 'Wuu Shaqeeyaa',
      statusDev: 'Dhisme ayuu ku jiraa',
      usersLabel: 'isticmaale',
      viewDetails: 'Eeg Faahfaahinta',
      emptyState: 'Weli mashruuc laguma darin qaybtan.',
    },
    details: {
      backToWork: 'Ku noqo Shaqooyinkeena',
      problemTitle: 'Dhibaatada Jirta',
      solutionTitle: 'Xalka Vxcoders',
      featuresTitle: 'Astaamaha Muhiimka ah',
      screensTitle: 'Muuqaallada Abka',
      techStack: 'Tiknoolajiyada La Adeegsaday',
      platforms: 'Aaladaha',
      cityLabel: 'Magaalada',
      yearLabel: 'Sannadka',
      statusLabel: 'Xaaladda',
      requestSimilar: 'Dalbo Mid la Mid ah',
      notFoundTitle: 'Mashruuca Lama Helin',
      notFoundBody: 'Mashruucan lagama helin kaydkeena.',
    },
    experience: {
      title: 'Khibradda Gobolka',
      subtitle:
        'Saddex magaalo oo aan ka hirgelinnay nidaamyo tiknoolajiyo oo ku salaysan baahida dhabta ah.',
      mapTitle: 'Khariidadda Joogitaanka',
      mapInstruction: 'Dooro magaalo si aad u aragto mashaariicda, isticmaalayaasha, iyo taariikhda.',
      projectsUnit: 'Mashaariic',
      usersUnit: 'Isticmaalayaal',
      sincePrefix: 'Laga soo bilaabo',
      highlightsTitle: 'Saamaynta Gobolka',
      timelineTitle: 'Taariikhda Hirgelinta',
    },
    services: {
      title: 'Adeegyadeena',
      subtitle:
        'Laga bilaabo naqshadaynta UI/UX ilaa dhismaha abka moobilka, web-ka, iyo taageerada joogtada ah.',
      deliverablesLabel: 'Waxyaabaha Ku Jira',
      pricingTitle: 'Qiimaha & Xirmooyinka',
      pricingSubtitle:
        'Qiime cad oo ku salaysan baahida mashruucaaga, lehna lacag-bixin marxaladeysan oo aan qarsoodi lahayn.',
      pricingStartingFrom: 'Ka bilaabata',
      pricingRecommended: 'Ugu Caansan',
      pricingCta: 'Dooro Xirmadan',
      processTitle: 'Sida Aan u Shaqayno',
      processSteps: [
        {
          step: '01',
          title: 'Daraasad & Qorshayn',
          detail: 'Waxaan barannaa baahida isticmaalaha iyo xawaaraha internetka ka hor intaan koodhka bilaabin.',
        },
        {
          step: '02',
          title: 'Naqshad & Tijaabo',
          detail: 'Naqshado cad oo leh hab madow iyo iftiin, laguna tijaabiyay luuqadaha maxalliga ah.',
        },
        {
          step: '03',
          title: 'Dhismo & Tayayn',
          detail: 'Koodh ammaan ah oo degdeg u shaqeeya, kaydinayana xogta xitaa internet la’aan.',
        },
        {
          step: '04',
          title: 'Furitaan & Taageero',
          detail: 'Gelinta dukaamada abka, tababarka shaqaalaha, iyo ilaalinta joogtada ah.',
        },
      ],
      ctaTitle: 'Ma u baahan tahay koox injineerro ah?',
      ctaButton: 'Dalbo App-kaaga',
    },
    about: {
      title: 'Ku Saabsan Vxcoders',
      subtitle:
        'Koox naqshadeeyeyaal iyo injineerro ah oo u beddela caqabadaha maalinlaha ah abab casri ah.',
      storyTitle: 'Sheekadeena',
      storyParagraph1:
        'Vxcoders waxaa la aasaasay 2022 iyadoo leh himilo cad: bulshooyinka Hargeysa, Muqdisho, iyo Jigjiga waxay u qalmaan abab tayo sare leh, degdeg ah, oo muuqaal qurux badan leh.',
      storyParagraph2:
        'Waxaan dhisnay 15 mashruuc oo ay ka mid yihiin qalabka ardayda, nidaamyada jimicsiga, xaadirinta QR, iyo liisaska hoteellada—10 ka mid ahina si joogto ah ayay u shaqeeyaan.',
      teamTitle: 'Kooxda Hogaamisa',
      teamSubtitle: 'Xirfadlayaal ka wada shaqeeya saddex magaalo.',
      skillsTitle: 'Xirfadaha & Qalabka',
      skillsSubtitle: 'Tiknoolajiyada casriga ah ee aan ku dhisno mashaariicdeena.',
    },
    request: {
      title: 'Dalbo App-kaaga',
      subtitle:
        'Noo sheeg waxa aad rabto inaad dhisto. Kooxdeenu waxay kugu soo jawaabaysaa 24 saac gudahood.',
      nameLabel: 'Magacaaga oo Buuxa',
      namePlaceholder: 'tusaale: Yasmin Cumar',
      phoneLabel: 'Lambarka Taleefanka / WhatsApp',
      phonePlaceholder: 'tusaale: +252 63 400 0000',
      emailLabel: 'Cinwaanka Email-ka',
      emailPlaceholder: 'magacaaga@shirkadda.com',
      appTypeLabel: 'Nooca App-ka',
      appTypes: [
        'Caawiyaha Ardayga Jaamacadda',
        'Caawiyaha Jimicsiga',
        'Dabagalka Imaanshaha',
        'Liiska Maqaaxida & Hoteelka',
        'App Moobil oo Gaar ah',
        'Web / Dashboard Maamul',
      ],
      cityLabel: 'Magaalada',
      cities: ['Hargeysa', 'Muqdisho', 'Jigjiga (Deegaanka Soomaalida, Itoobiya)', 'Magaalo Kale'],
      budgetLabel: 'Xirmada / Miisaaniyadda',
      budgetOptions: [
        'Bilowga MVP (laga bilaabo $950)',
        'Xirmada Kobaca (laga bilaabo $2,400)',
        'Hay’adaha & Gaarka ($4,800+)',
        'Weli ma hubo — Ila taliya',
      ],
      descriptionLabel: 'Faahfaahinta Mashruuca',
      descriptionPlaceholder:
        'Sharax dhibaatada aad xallinayso, dadka isticmaalaya, iyo waqtiga aad rabto...',
      submitButton: 'Dir Codsiga App-ka',
      successTitle: 'Codsigaaga Waa la Helay',
      successBody:
        'Mahadsanid. Faahfaahinta mashruucaaga waxaa loo gudbiyay kooxda injineerrada, waxaanan kula soo xiriiri doonaa dhawaan.',
      sendAnother: 'Dir Codsi Kale',
      validationError: 'Fadlan buuxi magaca, taleefanka, email-ka, iyo faahfaahinta mashruuca.',
    },
    footer: {
      tagline: 'Naqshadaynta iyo dhismaha ababka moobilka iyo web-ka ee mustaqbalka.',
      pagesTitle: 'Bogagga',
      citiesTitle: 'Magaalooyinka',
      contactTitle: 'Bilow Mashruuc',
      copyright: '© 2026 Vxcoders Studio. Xuquuqda oo dhan way dhowran tahay.',
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      work: 'ስራዎቻችን',
      experience: 'ልምዳችን',
      services: 'አገልግሎቶች',
      about: 'ስለ እኛ',
      request: 'መተግበሪያ ይዘዙ',
    },
    theme: {
      dark: 'ጨለማ ገጽታ',
      light: 'ብርሃን ገጽታ',
      toggleLabel: 'ገጽታ ቀይር',
    },
    home: {
      kicker: 'ሃርጌሳ · ሞቃዲሾ · ጅግጅጋ',
      headline: 'በተጨባጭ ዓለም የሚሰሩ ዘመናዊ ዲጂታል መተግበሪያዎችን እንገነባለን።',
      subheadline:
        'Vxcoders ለዩኒቨርሲቲዎች፣ ለጂሞች፣ ለተቋማት እና ለሆቴሎች ፈጣን እና ያለ ኢንተርኔትም የሚሰሩ የሞባይል እና የድር መተግበሪያዎችን ይነድፋል ይገነባል።',
      ctaPrimary: 'መተግበሪያዎን ይዘዙ',
      ctaSecondary: 'ስራዎቻችንን ይመልከቱ',
      interactiveHint: 'የ3D ምስሉን ለማንቀሳቀስ መዳፊቱን ያንቀሳቅሱ ወይም ይንኩ',
      stats: {
        built: 'የተገነቡ መተግበሪያዎች',
        running: 'አሁንም የሚሰሩ',
        users: 'ንቁ ተጠቃሚዎች',
        cities: 'ከተሞች',
      },
      featuredTitle: 'ተለይተው የቀረቡ መተግበሪያዎች',
      featuredSubtitle:
        'ተማሪዎችን፣ ስፖርተኞችን፣ ተቋማትን እና ሆቴሎችን በየቀኑ የሚያገለግሉ የሞባይል እና የድር ስርዓቶች።',
      viewAllWork: 'ሁሉንም ስራዎች ይመልከቱ',
      ctaBandTitle: 'ለመገንባት የፈለጉት የመተግበሪያ ሀሳብ አለዎት?',
      ctaBandBody:
        'ፍላጎትዎን ለመሐንዲሶቻችን ያጋሩ እና ግልጽ የሆነ የቴክኖሎጂ እና የጊዜ ሰሌዳ እቅድ ያግኙ።',
      ctaBandButton: 'ፕሮጀክትዎን ይጀምሩ',
    },
    work: {
      title: 'ስራዎቻችን',
      subtitle:
        'በትምህርት፣ በአካል ብቃት፣ በመገኘት መከታተያ፣ በሆቴሎች እና በንግድ ዘርፍ የገነባናቸውን መተግበሪያዎች ይመልከቱ።',
      categories: {
        all: 'ሁሉም',
        student: 'የዩኒቨርሲቲ ተማሪ ረዳት',
        gym: 'የጂም ረዳት',
        attendance: 'የመገኘት መከታተያ',
        hospitality: 'የካፌ እና ሆቴል ሜኑ',
        more: 'ሌሎች',
      },
      statusLive: 'በስራ ላይ',
      statusDev: 'በግንባታ ላይ',
      usersLabel: 'ተጠቃሚዎች',
      viewDetails: 'ዝርዝር ይመልከቱ',
      emptyState: 'በዚህ ምድብ ውስጥ ምንም ፕሮጀክት አልተገኘም።',
    },
    details: {
      backToWork: 'ወደ ስራዎቻችን ተመለስ',
      problemTitle: 'ችግሩ',
      solutionTitle: 'የእኛ መፍትሄ',
      featuresTitle: 'ዋና ባህሪያት',
      screensTitle: 'የገጽታ ቅድመ-እይታ',
      techStack: 'ጥቅም ላይ የዋሉ ቴክኖሎጂዎች',
      platforms: 'መድረኮች',
      cityLabel: 'ከተማ',
      yearLabel: 'ዓመት',
      statusLabel: 'ሁኔታ',
      requestSimilar: 'ተመሳሳይ መተግበሪያ ይዘዙ',
      notFoundTitle: 'መተግበሪያው አልተገኘም',
      notFoundBody: 'የተጠየቀው ፕሮጀክት በዝርዝራችን ውስጥ አልተገኘም።',
    },
    experience: {
      title: 'የክልል ልምዳችን',
      subtitle:
        'በምስራቅ አፍሪካ በሶስት ከተሞች በተግባር የተፈተኑ የሶፍትዌር መፍትሄዎች።',
      mapTitle: 'በይነተገናኝ የከተሞች ካርታ',
      mapInstruction: 'ፕሮጀክቶችን እና ተጠቃሚዎችን ለማየት ከተማ ይምረጡ።',
      projectsUnit: 'ፕሮጀክቶች',
      usersUnit: 'ንቁ ተጠቃሚዎች',
      sincePrefix: 'ጀምሮ',
      highlightsTitle: 'ዋና ውጤቶች',
      timelineTitle: 'የጊዜ ሰሌዳ',
    },
    services: {
      title: 'አገልግሎቶቻችን',
      subtitle:
        'ከUI/UX ዲዛይን ጀምሮ እስከ ሞባይል መተግበሪያዎች፣ የድር ስርዓቶች እና ቀጣይነት ያለው የቴክኒክ ድጋፍ።',
      deliverablesLabel: 'የሚካተቱ አገልግሎቶች',
      pricingTitle: 'ግልጽ ዋጋ እና ጥቅሎች',
      pricingSubtitle:
        'በፕሮጀክትዎ ስፋት ላይ የተመሰረተ ግልጽ ዋጋ፣ ያለ ምንም ድብቅ ክፍያ።',
      pricingStartingFrom: 'የሚጀምረው ከ',
      pricingRecommended: 'ተመራጭ',
      pricingCta: 'ይህን ጥቅል ይምረጡ',
      processTitle: 'የስራ ሂደታችን',
      processSteps: [
        {
          step: '01',
          title: 'ጥናት እና እቅድ',
          detail: 'ኮድ ከመጻፋችን በፊት የተጠቃሚውን ፍላጎት እና የኔትወርክ ሁኔታ በጥልቀት እንመረምራለን።',
        },
        {
          step: '02',
          title: 'ዲዛይን እና ፕሮቶታይፕ',
          detail: 'በጨለማ እና ብርሃን ገጽታ የተሰሩ ዘመናዊ ዲዛይኖችን ከተጠቃሚዎች ጋር እንፈትሻለን።',
        },
        {
          step: '03',
          title: 'ግንባታ እና ጥራት',
          detail: 'ያለ ኢንተርኔትም በአስተማማኝ ሁኔታ የሚሰሩ ፈጣን የሞባይል እና የድር መተግበሪያዎችን እንገነባለን።',
        },
        {
          step: '04',
          title: 'ማስጀመር እና ድጋፍ',
          detail: 'በመተግበሪያ መደብሮች ማተም፣ የቡድን ስልጠና እና የማያቋርጥ ክትትል።',
        },
      ],
      ctaTitle: 'የባለሙያዎች ቡድን ይፈልጋሉ?',
      ctaButton: 'መተግበሪያዎን ይዘዙ',
    },
    about: {
      title: 'ስለ Vxcoders',
      subtitle:
        'የዕለት ተዕለት የክልል ችግሮችን ወደ ዘመናዊ እና አስተማማኝ ሶፍትዌር የሚቀይር የዲዛይነሮች እና መሐንዲሶች ቡድን።',
      storyTitle: 'ታሪካችን',
      storyParagraph1:
        'እ.ኤ.አ. በ2022 የተመሰረተው Vxcoders በሃርጌሳ፣ ሞቃዲሾ እና ጅግጅጋ የሚገኙ ማህበረሰቦች በዓለም አቀፍ ደረጃ የላቀ ጥራት እና ፍጥነት ያለው ሶፍትዌር ይገባቸዋል በሚል እምነት ተጀመረ።',
      storyParagraph2:
        'እስካሁን 15 መተግበሪያዎችን ገንብተናል፤ ከነዚህም 10 የሚሆኑት ከ5,600 በላይ ለሆኑ ዕለታዊ ተጠቃሚዎች በቀጥታ አገልግሎት እየሰጡ ይገኛሉ።',
      teamTitle: 'ዋና ቡድናችን',
      teamSubtitle: 'በሶስት ከተሞች በጋራ የሚሰሩ የቴክኖሎጂ ባለሙያዎች።',
      skillsTitle: 'ክህሎቶች እና መሳሪያዎች',
      skillsSubtitle: 'በስራ ላይ የምናውላቸው ዘመናዊ ቴክኖሎጂዎች።',
    },
    request: {
      title: 'መተግበሪያዎን ይዘዙ',
      subtitle:
        'መገንባት የሚፈልጉትን ሀሳብ ያካፍሉን። ቡድናችን በ24 ሰዓታት ውስጥ ምላሽ ይሰጣል።',
      nameLabel: 'ሙሉ ስም',
      namePlaceholder: 'ለምሳሌ፡ ያስሚን ዑመር',
      phoneLabel: 'ስልክ / WhatsApp ቁጥር',
      phonePlaceholder: 'ለምሳሌ፡ +251 91 000 0000',
      emailLabel: 'ኢሜይል አድራሻ',
      emailPlaceholder: 'you@organization.com',
      appTypeLabel: 'የመተግበሪያ አይነት',
      appTypes: [
        'የዩኒቨርሲቲ ተማሪ ረዳት',
        'የጂም ረዳት',
        'የመገኘት መከታተያ',
        'የካፌ እና ሆቴል ሜኑ',
        'ብጁ የሞባይል መተግበሪያ',
        'የድር መድረክ / ዳሽቦርድ',
      ],
      cityLabel: 'ከተማ',
      cities: ['ሃርጌሳ', 'ሞቃዲሾ', 'ጅግጅጋ (ሶማሌ ክልል፣ ኢትዮጵያ)', 'ሌላ ከተማ'],
      budgetLabel: 'ጥቅል / ግምታዊ በጀት',
      budgetOptions: [
        'መነሻ MVP (ከ $950 ጀምሮ)',
        'የእድገት ጥቅል (ከ $2,400 ጀምሮ)',
        'የተቋማት እና ብጁ ($4,800+)',
        'ገና አልወሰንኩም — ምከሩኝ',
      ],
      descriptionLabel: 'የፕሮጀክት መግለጫ',
      descriptionPlaceholder:
        'ሊፈቱት የሚፈልጉትን ችግር፣ ዋና ተጠቃሚዎችን እና የሚፈልጉትን ጊዜ ይግለጹ...',
      submitButton: 'ጥያቄውን ይላኩ',
      successTitle: 'ጥያቄዎ ደርሶናል',
      successBody:
        'እናመሰግናለን። የፕሮጀክት መግለጫዎ ለቡድናችን ደርሷል፤ በቅርቡ በኢሜይል ወይም በስልክ እናገኝዎታለን።',
      sendAnother: 'ሌላ ጥያቄ ይላኩ',
      validationError: 'እባክዎ ስም፣ ስልክ ቁጥር፣ ኢሜይል እና የፕሮጀክት መግለጫ ያስገቡ።',
    },
    footer: {
      tagline: 'ዘመናዊ የሞባይል እና የድር መተግበሪያዎችን መንደፍ እና መገንባት።',
      pagesTitle: 'ገጾች',
      citiesTitle: 'ከተሞች',
      contactTitle: 'ፕሮጀክት ይጀምሩ',
      copyright: '© 2026 Vxcoders Studio. መብቱ በህግ የተጠበቀ ነው።',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      work: 'أعمالنا',
      experience: 'خبراتنا',
      services: 'الخدمات',
      about: 'من نحن',
      request: 'اطلب تطبيقك',
    },
    theme: {
      dark: 'الوضع الداكن',
      light: 'الوضع الفاتح',
      toggleLabel: 'تبديل المظهر',
    },
    home: {
      kicker: 'هرغيسا · مقديشو · جيجيغا',
      headline: 'نصمم ونبني تطبيقات فاخرة تعمل بكفاءة في الواقع.',
      subheadline:
        'فريق Vxcoders يبتكر تطبيقات جوال ومنصات ويب سريعة وموثوقة للجامعات، الأندية الرياضية، المؤسسات، والمطاعم والفنادق.',
      ctaPrimary: 'اطلب تطبيقك الآن',
      ctaSecondary: 'استعرض أعمالنا',
      interactiveHint: 'حرّك المؤشر أو اسحب للتفاعل مع المشهد ثلاثي الأبعاد',
      stats: {
        built: 'تطبيقاً منجزاً',
        running: 'تطبيقاً قيد التشغيل',
        users: 'مستخدم نشط',
        cities: 'مدن مخدومة',
      },
      featuredTitle: 'تطبيقات مختارة',
      featuredSubtitle:
        'برمجيات إنتاجية تخدم الطلاب والرياضيين والمعاهد وقطاع الضيافة يومياً.',
      viewAllWork: 'تصفح جميع المشاريع',
      ctaBandTitle: 'هل لديك فكرة تطبيق جاهزة للتنفيذ؟',
      ctaBandBody:
        'شارك تفاصيل مشروعك مع فريقنا الهندسي للحصول على خطة تقنية وجدول زمني مخصص.',
      ctaBandButton: 'ابدأ مشروعك',
    },
    work: {
      title: 'أعمالنا',
      subtitle:
        'استكشف تطبيقات الجوال والويب التي صممناها للتعليم الجامعي، الأندية الرياضية، تتبع الحضور، القوائم الرقمية، والخدمات اللوجستية.',
      categories: {
        all: 'الكل',
        student: 'مساعد الطالب الجامعي',
        gym: 'مساعد النادي الرياضي',
        attendance: 'متتبع الحضور',
        hospitality: 'قائمة الكافيه والفندق',
        more: 'المزيد',
      },
      statusLive: 'مباشر ويعمل',
      statusDev: 'قيد التطوير',
      usersLabel: 'مستخدم',
      viewDetails: 'عرض التفاصيل',
      emptyState: 'لا توجد مشاريع في هذا التصنيف حالياً.',
    },
    details: {
      backToWork: 'العودة إلى الأعمال',
      problemTitle: 'التحدي والمشكلة',
      solutionTitle: 'الحل الهندسي',
      featuresTitle: 'المزايا الرئيسية',
      screensTitle: 'معاينة الواجهات',
      techStack: 'التقنيات المستخدمة',
      platforms: 'المنصات',
      cityLabel: 'المدينة',
      yearLabel: 'السنة',
      statusLabel: 'الحالة',
      requestSimilar: 'اطلب تطبيقاً مشابهاً',
      notFoundTitle: 'التطبيق غير موجود',
      notFoundBody: 'تعذر العثور على المشروع المطلوب في سجل أعمالنا.',
    },
    experience: {
      title: 'خبراتنا الإقليمية',
      subtitle:
        'ثلاث مدن مترابطة نبني فيها برمجيات مصممة خصيصاً لاحتياجات الواقع المحلي.',
      mapTitle: 'خريطة الانتشار التفاعلية',
      mapInstruction: 'اختر أي مدينة لاستعراض المشاريع والمستخدمين والجدول الزمني.',
      projectsUnit: 'مشاريع',
      usersUnit: 'مستخدم نشط',
      sincePrefix: 'منذ عام',
      highlightsTitle: 'الأثر الإقليمي',
      timelineTitle: 'الجدول الزمني للإنجازات',
    },
    services: {
      title: 'خدماتنا',
      subtitle:
        'حلول رقمية متكاملة تبدأ بتصميم تجربة المستخدم وتصل إلى تطبيقات الجوال والويب والدعم الفني المستمر.',
      deliverablesLabel: 'المخرجات المشمولة',
      pricingTitle: 'الأسعار والباقات',
      pricingSubtitle:
        'باقات واضحة ومرنة تناسب حجم مشروعك، مع دفعات مجدولة على مراحل دون أي رسوم خفية.',
      pricingStartingFrom: 'تبدأ من',
      pricingRecommended: 'الأكثر طلباً',
      pricingCta: 'اختر الباقة',
      processTitle: 'منهجية العمل',
      processSteps: [
        {
          step: '01',
          title: 'التحليل والهيكلة',
          detail: 'ندرس سير العمل الفعلي وظروف الاتصال قبل كتابة أي سطر برمجي.',
        },
        {
          step: '02',
          title: 'النماذج والتصميم',
          detail: 'واجهات عصرية بوضع داكن وفاتح تُختبر مبكراً باللغات المستهدفة.',
        },
        {
          step: '03',
          title: 'البرمجة والجودة',
          detail: 'تطوير آمن وسريع يدعم العمل دون إنترنت مع أعلى معايير الأداء.',
        },
        {
          step: '04',
          title: 'الإطلاق والدعم',
          detail: 'نشر على المتاجر، تدريب الفريق، ومراقبة مستمرة للاستقرار.',
        },
      ],
      ctaTitle: 'هل تبحث عن فريق هندسي موثوق؟',
      ctaButton: 'اطلب تطبيقك الآن',
    },
    about: {
      title: 'عن Vxcoders',
      subtitle:
        'فريق متخصص من المصممين والمهندسين يحوّل التحديات اليومية إلى برمجيات عصرية يعتمد عليها.',
      storyTitle: 'قصتنا',
      storyParagraph1:
        'تأسس فريق Vxcoders عام ٢٠٢٢ برؤية واضحة: تستحق المؤسسات والمجتمعات في هرغيسا ومقديشو وجيجيغا برمجيات تضاهي أرقى الاستوديوهات العالمية من حيث السرعة والأناقة والاعتمادية.',
      storyParagraph2:
        'نجحنا في بناء ١٥ تطبيقاً، لا يزال ١٠ منها يعمل بفعالية في الواقع لخدمة أكثر من ٥٬٦٠٠ مستخدم يومياً في قطاعات التعليم والرياضة والضيافة.',
      teamTitle: 'الفريق الأساسي',
      teamSubtitle: 'مهندسون ومصممون يعملون بتكامل عبر ثلاث مدن.',
      skillsTitle: 'المهارات والأدوات',
      skillsSubtitle: 'أحدث التقنيات التي نعتمدها في بناء مشاريعنا.',
    },
    request: {
      title: 'اطلب تطبيقك',
      subtitle:
        'شاركنا فكرة مشروعك، وسيقوم فريقنا بالرد عليك خلال ٢٤ ساعة بخطة واضحة والخطوات التالية.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: ياسمين عمر',
      phoneLabel: 'رقم الهاتف / واتساب',
      phonePlaceholder: 'مثال: +252 63 400 0000',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@organization.com',
      appTypeLabel: 'نوع التطبيق',
      appTypes: [
        'مساعد الطالب الجامعي',
        'مساعد النادي الرياضي',
        'متتبع الحضور والانصراف',
        'قائمة الكافيه والفندق',
        'تطبيق جوال مخصص',
        'منصة ويب / لوحة تحكم',
      ],
      cityLabel: 'المدينة الرئيسية',
      cities: ['هرغيسا', 'مقديشو', 'جيجيغا (الإقليم الصومالي، إثيوبيا)', 'مدينة أخرى'],
      budgetLabel: 'الباقة / الميزانية التقديرية',
      budgetOptions: [
        'الباقة الأساسية (تبدأ من 950$)',
        'باقة النمو المتكاملة (تبدأ من 2,400$)',
        'باقة المؤسسات والأنظمة الخاصة ($4,800+)',
        'غير متأكد بعد — أحتاج استشارة',
      ],
      descriptionLabel: 'وصف المشروع',
      descriptionPlaceholder:
        'اشرح المشكلة التي ترغب في حلها، الفئة المستهدفة، والمزايا الأساسية المطلوبة...',
      submitButton: 'إرسال طلب التطبيق',
      successTitle: 'تم استلام طلبك بنجاح',
      successBody:
        'شكراً لتواصلك مع Vxcoders. تم تسجيل تفاصيل مشروعك وسيتواصل معك فريقنا الهندسي قريباً عبر البريد أو الهاتف.',
      sendAnother: 'إرسال طلب آخر',
      validationError: 'يرجى تعبئة الاسم ورقم الهاتف والبريد الإلكتروني ووصف المشروع.',
    },
    footer: {
      tagline: 'تصميم وهندسة تطبيقات الجوال والويب المستقبلية.',
      pagesTitle: 'التنقل',
      citiesTitle: 'المدن',
      contactTitle: 'ابدأ مشروعك',
      copyright: '© 2026 استوديو Vxcoders. جميع الحقوق محفوظة.',
    },
  },
};
