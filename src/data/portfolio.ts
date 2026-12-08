import universityHelperImg from '../assets/images/app_university_helper_1796719139194.jpg';
import gymAssistantImg from '../assets/images/app_gym_assistant_1796719140321.jpg';
import attendanceTrackerImg from '../assets/images/app_attendance_tracker_1796719139564.jpg';
import cafeHotelMenuImg from '../assets/images/app_cafe_hotel_menu_1796719141377.jpg';
import campusCommerceImg from '../assets/images/app_campus_commerce_1796719142723.jpg';

export type LanguageCode = 'en' | 'so' | 'am' | 'ar';

export interface LocalizedText {
  en: string;
  so: string;
  am: string;
  ar: string;
}

export interface LocalizedList {
  en: string[];
  so: string[];
  am: string[];
  ar: string[];
}

export type AppCategoryId =
  | 'student'
  | 'gym'
  | 'attendance'
  | 'hospitality'
  | 'more';

export type AppStatus = 'live' | 'in_development';

export interface AppProject {
  slug: string;
  category: AppCategoryId;
  status: AppStatus;
  featured: boolean;
  year: string;
  city: string;
  usersCount: number;
  platforms: string[];
  stack: string[];
  image?: string;
  accentGradient: string;
  title: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  features: LocalizedList;
  metrics: { label: LocalizedText; value: string }[];
  screens: {
    title: LocalizedText;
    caption: LocalizedText;
    previewType: 'dashboard' | 'mobile' | 'analytics';
  }[];
}

export interface CityExperience {
  id: 'hargeisa' | 'mogadishu' | 'jigjiga';
  name: LocalizedText;
  region: LocalizedText;
  coordinates: { lat: number; lng: number; mapX: number; mapY: number };
  sinceYear: string;
  projectsCount: number;
  usersCount: number;
  summary: LocalizedText;
  highlights: LocalizedList;
  timeline: {
    year: string;
    title: LocalizedText;
    description: LocalizedText;
  }[];
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  city: string;
  role: LocalizedText;
  bio: LocalizedText;
  specialty: string;
}

/**
 * Easy-to-update studio headline metrics.
 * Update these four numbers to refresh counters across the site.
 */
export const STUDIO_STATS = {
  appsBuilt: 15,
  stillRunning: 10,
  activeUsers: 5600,
  citiesServed: 3,
} as const;

export const APPS_DATA: AppProject[] = [
  {
    slug: 'unimate-horn',
    category: 'student',
    status: 'live',
    featured: true,
    year: '2025',
    city: 'Hargeisa & Jigjiga',
    usersCount: 1850,
    platforms: ['iOS', 'Android', 'Web'],
    stack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
    image: universityHelperImg,
    accentGradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    title: {
      en: 'UniMate Student Helper',
      so: 'UniMate Caawiyaha Ardayga',
      am: 'UniMate የዩኒቨርሲቲ ተማሪ ረዳት',
      ar: 'يوني ميت مساعد الطالب الجامعي',
    },
    summary: {
      en: 'Academic timetable, GPA planner, assignment tracker, and offline-ready lecture vault built for university students.',
      so: 'Jadwalka waxbarashada, xisaabiyaha GPA, dabagalka shaqooyinka, iyo kaydka casharrada oo u shaqeeya khadka la’aantiis.',
      am: 'የትምህርት ሰዓት ሰሌዳ፣ የGPA ማስያ፣ የቤት ስራ መከታተያ እና ያለ ኢንተርኔት የሚሰራ የትምህርት ማስታወሻ መተግበሪያ።',
      ar: 'جدول المحاضرات، حاسبة المعدل التراكمي، متابعة الواجبات، وأرشيف المحاضرات يعمل دون اتصال بالإنترنت.',
    },
    problem: {
      en: 'University students across Hargeisa and Jigjiga relied on scattered WhatsApp forwards and paper notebooks to track shifting lecture rooms, assignment deadlines, and semester GPA targets.',
      so: 'Ardayda jaamacadaha Hargeysa iyo Jigjiga waxay ku tiirsanaayeen farriimo WhatsApp oo kala firirsan iyo buugaag si ay ula socdaan jadwalka fasallada iyo waqtiga imtixaannada.',
      am: 'በሃርጌሳ እና ጅግጅጋ የሚገኙ የዩኒቨርሲቲ ተማሪዎች የክፍል ሰዓታትን እና የፈተና ቀናትን ለመከታተል በተበታተኑ መልዕክቶች እና ወረቀቶች ላይ ይመረኮዙ ነበር።',
      ar: 'كان طلاب الجامعات في هرغيسا وجيجيغا يعتمدون على رسائل متفرقة ودفاتر ورقية لمتابعة مواعيد القاعات والاختبارات والمعدل.',
    },
    solution: {
      en: 'We built an offline-first mobile companion that syncs department timetables automatically, predicts semester GPA outcomes, and sends quiet deadline reminders even on low-bandwidth connections.',
      so: 'Waxaan dhisnay abka moobilka oo xogta kaydiya xitaa marka internetku go’an yahay, si toos ah u habeeya jadwalka kulliyadda, kuna xasuusiya waqtiyada shaqooyinka.',
      am: 'ዝቅተኛ ኢንተርኔት ላይም በአስተማማኝ ሁኔታ የሚሰራ፣ የክፍል ሰሌዳን በራስ-ሰር የሚያስተካክል እና የGPA ውጤትን የሚገምት የሞባይል መተግበሪያ ገንብተናል።',
      ar: 'صممنا تطبيقاً يعمل بسلاسة حتى مع ضعف الاتصال، يزامن جداول الأقسام تلقائياً ويحسب المعدل الفصلي ويرسل تنبيهات المواعيد.',
    },
    features: {
      en: [
        'Offline-cached weekly timetable & room change alerts',
        'Interactive GPA & credit-hour simulator',
        'Shared course PDF library with instant search',
        'Exam countdown & smart study sprint timers',
      ],
      so: [
        'Jadwal toddobaadle ah oo shaqeeya internet la’aan',
        'Xisaabiye GPA iyo saacadaha koorsada oo toos ah',
        'Maktabad PDF ah oo casharrada si degdeg ah looga raadiyo',
        'Xasuusiyaha imtixaannada iyo waqtiga waxbarashada',
      ],
      am: [
        'ያለ ኢንተርኔት የሚሰራ ሳምንታዊ የትምህርት ሰሌዳ',
        'የGPA እና የክሬዲት ሰዓት ማስያ',
        'የኮርስ ሰነዶች ፈጣን መፈለጊያ ቤተ-መጽሐፍት',
        'የፈተና ቀን ቆጣሪ እና የጥናት ሰዓት መከታተያ',
      ],
      ar: [
        'جدول أسبوعي محفوظ محلياً مع تنبيهات تغيير القاعات',
        'محاكي تفاعلي للمعدل التراكمي والساعات المعتمدة',
        'مكتبة ملفات دراسية مشتركة ببحث فوري',
        'عد تنازلي للاختبارات ومؤقتات مذاكرة ذكية',
      ],
    },
    metrics: [
      { label: { en: 'Active Students', so: 'Ardayda Firfircoon', am: 'ንቁ ተማሪዎች', ar: 'الطلاب النشطون' }, value: '1,850+' },
      { label: { en: 'Offline Reliability', so: 'Shaqaynta Offline', am: 'ያለ ኢንተርኔት አስተማማኝነት', ar: 'الاعتمادية دون اتصال' }, value: '99.4%' },
      { label: { en: 'Departments', so: 'Kulliyadaha', am: 'ዲፓርትመንቶች', ar: 'الأقسام الأكاديمية' }, value: '14' },
    ],
    screens: [
      {
        title: { en: 'Weekly Timetable', so: 'Jadwalka Toddobaadka', am: 'ሳምንታዊ ሰሌዳ', ar: 'الجدول الأسبوعي' },
        caption: { en: 'Color-coded lecture blocks with room and instructor metadata.', so: 'Jadwalka casharrada oo midabbo leh iyo faahfaahinta macallinka.', am: 'የትምህርት ክፍሎችን እና መምህራንን በግልጽ የሚያሳይ ሰሌዳ።', ar: 'توزيع المحاضرات بألوان واضحة مع تفاصيل القاعة والمحاضر.' },
        previewType: 'mobile',
      },
      {
        title: { en: 'GPA Simulator', so: 'Xisaabiyaha GPA', am: 'የGPA ማስያ', ar: 'محاكي المعدل' },
        caption: { en: 'Real-time grade impact modeling before finals week.', so: 'Qiimeynta saamaynta darajooyinka ka hor imtixaanka.', am: 'ከፈተና በፊት ውጤትን በቅጽበት መገመቻ።', ar: 'حساب تأثير الدرجات المتوقع قبل أسبوع الاختبارات.' },
        previewType: 'analytics',
      },
    ],
  },
  {
    slug: 'fitpulse-gym-assistant',
    category: 'gym',
    status: 'live',
    featured: true,
    year: '2025',
    city: 'Hargeisa',
    usersCount: 1150,
    platforms: ['iOS', 'Android'],
    stack: ['Flutter', 'TypeScript', 'Firebase', 'REST API'],
    image: gymAssistantImg,
    accentGradient: 'from-violet-600 via-purple-600 to-cyan-500',
    title: {
      en: 'FitPulse Gym Assistant',
      so: 'FitPulse Caawiyaha Jimicsiga',
      am: 'FitPulse የጂም ረዳት',
      ar: 'فيت بالس مساعد النادي الرياضي',
    },
    summary: {
      en: 'Structured workout programming, progressive overload logs, rest timers, and trainer membership check-ins.',
      so: 'Barnaamijka jimicsiga, diiwaanka culeyska, saacadaha nasashada, iyo la socodka xubinnimada.',
      am: 'የስፖርት ልምምድ መርሃ-ግብር፣ የክብደት መጨመር መዝገብ፣ የእረፍት ሰዓት ቆጣሪ እና የአባልነት መከታተያ።',
      ar: 'برامج تمارين منظمة، سجل الأوزان والتكرارات، مؤقتات الراحة، وإدارة اشتراكات المتدربين.',
    },
    problem: {
      en: 'Local fitness centers and athletes had no unified system to record strength progression, schedule coaching sessions, or alert members before monthly passes expired.',
      so: 'Xarumaha jimicsiga iyo ciyaartoydu ma lahayn nidaam mideysan oo ay ku diiwaangeliyaan horumarka tababarka ama ku xasuusiyaan waqtiga xubinnimada.',
      am: 'የአካባቢ የአካል ብቃት ማዕከላት የልምምድ እድገትን ለመመዝገብ እና የአባልነት ጊዜ ሲያልቅ ለማሳወቅ የተቀናጀ ስርዓት አልነበራቸውም።',
      ar: 'لم يكن لدى الأندية الرياضية نظام موحد لتسجيل تطور الأوزان أو جدولة حصص التدريب وتنبيه الأعضاء عند قرب انتهاء الاشتراك.',
    },
    solution: {
      en: 'We designed a high-contrast dark gym companion with one-tap set logging, automated rest timers, personal record alerts, and a lightweight trainer console.',
      so: 'Waxaan naqshadeynay ab leh muuqaal madow oo cad, si sahlan loogu diiwaangeliyo tababarka, lehna ogeysiisyada rikoorka cusub.',
      am: 'በቀላሉ የልምምድ ዙሮችን ለመመዝገብ የሚያስችል፣ ራስ-ሰር የእረፍት ቆጣሪ እና የአሰልጣኝ መቆጣጠሪያ ያለው መተግበሪያ ገንብተናል።',
      ar: 'طورنا تطبيقاً داكناً عالي التباين لتسجيل الجولات بلمسة واحدة مع مؤقت راحة تلقائي وتنبيهات الأرقام القياسية.',
    },
    features: {
      en: [
        'One-tap set, rep, and weight progression tracking',
        'Visual muscle-group recovery & weekly volume balance',
        'Automated rest timer with haptic & audio cues',
        'Gym membership pass & renewal alerts',
      ],
      so: [
        'Diiwaangelinta culeyska iyo tirada jimicsiga hal taabasho',
        'Muuqaal muujinaya soo kabashada murqaha',
        'Saacad nasasho oo toos u shaqeysa',
        'Ogeysiinta cusboonaysiinta xubinnimada jimicsiga',
      ],
      am: [
        'በአንድ ንኪኪ የክብደት እና የድግግሞሽ መዝገብ',
        'የጡንቻ እረፍት እና ሳምንታዊ መጠን መከታተያ',
        'ራስ-ሰር የእረፍት ሰዓት ቆጣሪ',
        'የጂም አባልነት ካርድ እና የእድሳት ማሳወቂያ',
      ],
      ar: [
        'تسجيل الأوزان والتكرارات بضغطة واحدة',
        'متابعة تعافي العضلات وحجم التدريب الأسبوعي',
        'مؤقت راحة تلقائي مع تنبيهات اهتزازية',
        'بطاقة عضوية رقمية وتنبيهات التجديد',
      ],
    },
    metrics: [
      { label: { en: 'Active Athletes', so: 'Ciyaartoyda Firfircoon', am: 'ንቁ አባላት', ar: 'المتدربون النشطون' }, value: '1,150+' },
      { label: { en: 'Workouts Logged', so: 'Jimicsiga La Diiwaangeliyay', am: 'የተመዘገቡ ልምምዶች', ar: 'تمارين مسجلة' }, value: '42,000+' },
      { label: { en: 'Partner Gyms', so: 'Xarumaha La Shaqeeya', am: 'አጋር ጂሞች', ar: 'أندية شريكة' }, value: '3' },
    ],
    screens: [
      {
        title: { en: 'Live Workout Session', so: 'Tababarka Tooska ah', am: 'የቀጥታ ልምምድ', ar: 'جلسة التمرين المباشرة' },
        caption: { en: 'Clear set checklist with instant previous-best comparison.', so: 'Liiska jimicsiga oo barbar-dhigaya rikoorkii hore.', am: 'ካለፈው ውጤት ጋር የሚያነጻጽር የልምምድ ዝርዝር።', ar: 'قائمة تمارين واضحة تقارن أداءك الحالي بأفضل رقم سابق.' },
        previewType: 'mobile',
      },
      {
        title: { en: 'Strength Progress', so: 'Horumarka Awoodda', am: 'የጥንካሬ እድገት', ar: 'تطور القوة البدنية' },
        caption: { en: 'Weekly volume trends and strength PR milestones.', so: 'Isbeddelka tababarka toddobaadlaha iyo guulaha.', am: 'ሳምንታዊ የጥንካሬ እድገት እና አዲስ ሪከርዶች።', ar: 'تحليل حجم التدريب الأسبوعي وإنجازات القوة.' },
        previewType: 'analytics',
      },
    ],
  },
  {
    slug: 'attendqr-pro',
    category: 'attendance',
    status: 'live',
    featured: true,
    year: '2024',
    city: 'Mogadishu & Hargeisa',
    usersCount: 1400,
    platforms: ['Web', 'Android', 'iOS'],
    stack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    image: attendanceTrackerImg,
    accentGradient: 'from-cyan-500 via-blue-600 to-indigo-600',
    title: {
      en: 'AttendQR Attendance Tracker',
      so: 'AttendQR Dabagalka Imaanshaha',
      am: 'AttendQR የመገኘት መከታተያ',
      ar: 'أتيند كيو آر نظام الحضور والانصراف',
    },
    summary: {
      en: 'Dynamic rotating QR & campus-verified attendance engine with real-time department analytics and instant CSV exports.',
      so: 'Nidaamka xaadirinta QR oo isbeddela iyo warbixinnada waqtiga-dhabta ah oo loo dhoofin karo CSV.',
      am: 'በተለዋዋጭ QR ኮድ የሚሰራ የተማሪዎችና የሰራተኞች መገኘት መከታተያ እና ፈጣን ሪፖርት ማውጫ።',
      ar: 'نظام حضور ذكي برموز استجابة سريعة متجددة مع تحليلات فورية للأقسام وتصدير التقارير.',
    },
    problem: {
      en: 'Institutes and training academies spent up to 15 minutes per lecture calling manual roll sheets, creating attendance disputes and delayed monthly administrative reporting.',
      so: 'Machadyada iyo dugsiyadu waxay lumin jireen 15 daqiiqo cashar kasta iyagoo magacyo yeerinaya, taas oo keeni jirtay dib u dhac warbixineed.',
      am: 'ተቋማት በየክፍሉ ስም በመጥራት እስከ 15 ደቂቃ ያጠፉ የነበረ ሲሆን ወርሃዊ ሪፖርቶችን ማዘጋጀትም አድካሚ ነበር።',
      ar: 'كانت المعاهد تهدر وقتاً طويلاً في التحضير الورقي اليدوي مما يسبب أخطاء وتأخيراً في التقارير الإدارية الشهرية.',
    },
    solution: {
      en: 'We engineered a dynamic 15-second rotating QR check-in flow paired with an administrative dashboard that calculates attendance rates and flags chronic absences immediately.',
      so: 'Waxaan dhisnay QR isbeddela 15-kii ilbiriqsiba mar iyo dashboard maamul oo si degdeg ah u xisaabiya heerka xaadirinta.',
      am: 'በየ15 ሰከንዱ የሚቀየር QR ኮድ እና የመገኘት መጠንን በቅጽበት የሚያሰላ የአስተዳደር ዳሽቦርድ ገንብተናል።',
      ar: 'طورنا نظام تحقق برمز متجدد كل ١٥ ثانية ولوحة تحكم تحسب نسب الحضور وتصدر التقارير الفورية.',
    },
    features: {
      en: [
        'Rotating anti-proxy QR codes with location bounds',
        'Sub-second batch check-in for 100+ person halls',
        'Department-wide attendance rate & lateness heatmaps',
        'One-click PDF & CSV payroll or academic reports',
      ],
      so: [
        'QR isbeddela oo ka hortaga is-daba-marinta',
        'Xaadirin degdeg ah oo hoolal waaweyn loogu talagalay',
        'Falanqaynta heerka imaanshaha iyo daahitaanka',
        'Soo saarista warbixinnada PDF iyo CSV hal gujin',
      ],
      am: [
        'ማጭበርበርን የሚከላከል ተለዋዋጭ QR ኮድ',
        'ከ100 በላይ ሰዎችን በሰከንዶች ውስጥ መመዝገብ',
        'የክፍል እና የሰራተኛ መገኘት ትንተና',
        'በአንድ ጠቅታ PDF እና CSV ሪፖርት ማውጣት',
      ],
      ar: [
        'رموز QR متجددة لمنع التحضير بالنيابة',
        'تسجيل مئات الحاضرين خلال ثوانٍ معدودة',
        'تحليلات دقيقة لنسب الحضور والتأخير',
        'تصدير تقارير PDF وCSV بضغطة زر',
      ],
    },
    metrics: [
      { label: { en: 'Daily Check-ins', so: 'Xaadirinta Maalinlaha', am: 'ዕለታዊ ምዝገባዎች', ar: 'تسجيل يومي' }, value: '1,400+' },
      { label: { en: 'Check-in Speed', so: 'Xawaaraha Xaadirinta', am: 'የምዝገባ ፍጥነት', ar: 'سرعة التسجيل' }, value: '< 1.2s' },
      { label: { en: 'Attendance Accuracy', so: 'Saxnaanta Xogta', am: 'ትክክለኛነት', ar: 'دقة البيانات' }, value: '99.8%' },
    ],
    screens: [
      {
        title: { en: 'Admin Analytics Console', so: 'Dashboard-ka Maamulka', am: 'የአስተዳደር ዳሽቦርድ', ar: 'لوحة تحكم الإدارة' },
        caption: { en: 'Live cohort attendance breakdown and exportable logs.', so: 'Faahfaahinta imaanshaha kooxaha iyo warbixinnada.', am: 'የየቀኑን የመገኘት መጠን እና ዝርዝር የሚያሳይ።', ar: 'إحصائيات الحضور اليومية وسجلات قابلة للتصدير.' },
        previewType: 'dashboard',
      },
      {
        title: { en: 'Mobile QR Pass', so: 'Kaarka QR ee Moobilka', am: 'የሞባይል QR ማለፊያ', ar: 'بطاقة المسح السريع' },
        caption: { en: 'Instant camera scan with verification receipt.', so: 'Iskaanka kamaradda iyo xaqiijin degdeg ah.', am: 'በካሜራ በፍጥነት የሚነበብ እና ማረጋገጫ የሚሰጥ።', ar: 'مسح فوري بالكاميرا مع إشعار تأكيد مباشر.' },
        previewType: 'mobile',
      },
    ],
  },
  {
    slug: 'qahwa-table-suite',
    category: 'hospitality',
    status: 'live',
    featured: true,
    year: '2025',
    city: 'Mogadishu',
    usersCount: 450,
    platforms: ['Web', 'iOS', 'Android'],
    stack: ['React', 'TypeScript', 'Express', 'WebSockets'],
    image: cafeHotelMenuImg,
    accentGradient: 'from-blue-500 via-purple-500 to-cyan-400',
    title: {
      en: 'Qahwa Cafe & Hotel Menu',
      so: 'Qahwa Liiska Maqaaxida & Hoteelka',
      am: 'Qahwa የካፌ እና ሆቴል ሜኑ',
      ar: 'قهوة قائمة الكافيه والفندق الرقمية',
    },
    summary: {
      en: 'Bilingual QR table & room-service menu platform with instant kitchen routing, allergen notes, and price updates.',
      so: 'Liiska QR ee miisaska iyo qolalka hoteelka oo laba-luuqadle ah, dalabkana toos ugu dira jikada.',
      am: 'ለካፌ ጠረጴዛዎች እና ለሆቴል ክፍሎች የተዘጋጀ፣ ትዕዛዞችን በቀጥታ ወደ ኩሽና የሚልክ ዲጂታል ሜኑ።',
      ar: 'قائمة طعام رقمية متعددة اللغات للطاولات والغرف الفندقية مع توجيه فوري للطلبات إلى المطبخ.',
    },
    problem: {
      en: 'Boutique cafes and hotels had to reprint paper menus whenever seasonal items or prices changed, while international guests struggled to browse dishes in their preferred language.',
      so: 'Maqaaxiyaha iyo hoteelladu waxay ku qasbanaayeen inay dib u daabacaan liiska warqadda mar kasta oo qiimuhu isbeddelo.',
      am: 'ካፌዎች እና ሆቴሎች ዋጋ ወይም ምግብ ሲቀየር የወረቀት ሜኑዎችን ደጋግመው ማተም ነበረባቸው።',
      ar: 'كانت المقاهي والفنادق تضطر لإعادة طباعة القوائم الورقية عند كل تحديث للأسعار، مع صعوبة تصفح النزلاء بلغاتهم.',
    },
    solution: {
      en: 'We launched a zero-install web & mobile QR menu supporting English, Somali, and Arabic with instant availability toggles and direct table/room order tickets.',
      so: 'Waxaan hirgelinnay liis QR ah oo ku shaqeeya afafka Ingiriisi, Soomaali, iyo Carabi oo si toos ah dalabka ugu dira jikada.',
      am: 'በእንግሊዝኛ፣ ሶማሊኛ እና አረብኛ የሚሰራ፣ ያለ ምንም መተግበሪያ መጫን በQR የሚከፈት ዲጂታል ሜኑ ሰራን።',
      ar: 'أطلقنا قائمة رقمية تعمل مباشرة عبر مسح الرمز بثلاث لغات مع تحديث لحظي للأصناف المتوفرة وإرسال الطلبات مباشرة.',
    },
    features: {
      en: [
        'Instant multilingual switching (EN / SO / AR / AM)',
        'Table & hotel suite number auto-tagging on orders',
        'Live out-of-stock toggle from manager tablet',
        'Curated specialty coffee & signature dish photography',
      ],
      so: [
        'U beddelashada luuqadaha si degdeg ah',
        'Aqoonsiga lambarka miiska ama qolka hoteelka',
        'Maamulidda alaabta dhammaatay waqtiga-dhabta ah',
        'Muuqaal nadiif ah oo soo jiidasho leh',
      ],
      am: [
        'ፈጣን የቋንቋ መቀየሪያ (EN / SO / AR / AM)',
        'የጠረጴዛ ወይም የክፍል ቁጥርን በራስ-ሰር መለየት',
        'ያለቁ ምግቦችን ወዲያውኑ መደበቅ',
        'ውብ የምግብ እና የቡና አቀራረብ',
      ],
      ar: [
        'تبديل فوري بين العربية والإنجليزية والصومالية والأمهرية',
        'تحديد رقم الطاولة أو الغرفة تلقائياً مع الطلب',
        'إخفاء الأصناف غير المتوفرة لحظياً من لوحة المدير',
        'عرض أنيق للقهوة المختصة والأطباق الرئيسية',
      ],
    },
    metrics: [
      { label: { en: 'Tables & Suites', so: 'Miisaska & Qolalka', am: 'ጠረጴዛዎች እና ክፍሎች', ar: 'الطاولات والغرف' }, value: '75+' },
      { label: { en: 'Order Turnaround', so: 'Xawaaraha Dalabka', am: 'የትዕዛዝ ፍጥነት', ar: 'سرعة الطلب' }, value: '-35%' },
      { label: { en: 'Languages', so: 'Luuqadaha', am: 'ቋንቋዎች', ar: 'اللغات المدعومة' }, value: '4' },
    ],
    screens: [
      {
        title: { en: 'Guest QR Menu', so: 'Liiska Martida', am: 'የእንግዳ ሜኑ', ar: 'قائمة النزلاء' },
        caption: { en: 'Editorial menu cards with instant dietary and size selection.', so: 'Kaararka cuntada oo si fudud looga dooran karo cabbirka.', am: 'ምግቦችን በቀላሉ ለመምረጥ የሚያስችል ገጽ።', ar: 'بطاقات أنيقة لاختيار الإضافات والأحجام بسهولة.' },
        previewType: 'mobile',
      },
      {
        title: { en: 'Kitchen Dispatch Board', so: 'Shaashadda Jikada', am: 'የኩሽና ትዕዛዝ ሰሌዳ', ar: 'شاشة استقبال الطلبات' },
        caption: { en: 'Real-time order queue grouped by room or table.', so: 'Dalabaadka oo u habaysan miisaska iyo qolalka.', am: 'በክፍል እና በጠረጴዛ የተደራጁ የቀጥታ ትዕዛዞች።', ar: 'ترتيب الطلبات المباشرة حسب رقم الغرفة أو الطاولة.' },
        previewType: 'dashboard',
      },
    ],
  },
  {
    slug: 'hubship-logistics',
    category: 'more',
    status: 'live',
    featured: false,
    year: '2024',
    city: 'Hargeisa & Mogadishu',
    usersCount: 420,
    platforms: ['Android', 'iOS', 'Web'],
    stack: ['React Native', 'TypeScript', 'Node.js', 'Maps API'],
    image: campusCommerceImg,
    accentGradient: 'from-indigo-600 via-blue-600 to-cyan-500',
    title: {
      en: 'HubShip Local Dispatch',
      so: 'HubShip Adeegga Gaarsiinta',
      am: 'HubShip የከተማ ትራንስፖርት እና መላኪያ',
      ar: 'هاب شيب لإدارة التوصيل المحلي',
    },
    summary: {
      en: 'Vendor-to-customer dispatch platform with courier route sequencing, digital receipts, and live delivery status.',
      so: 'Nidaamka dirista alaabta ee ganacsiyada iyo macaamiisha, lehna la socodka wadada iyo rasiidka dijitaalka ah.',
      am: 'ለነጋዴዎች እና ለአሽከርካሪዎች የተሰራ የመላኪያ መስመር እና ዲጂታል ደረሰኝ መቆጣጠሪያ።',
      ar: 'منصة توصيل تربط المتاجر بالمناديب مع تتبع المسارات وإيصالات رقمية فورية للعملاء.',
    },
    problem: {
      en: 'Growing retail shops coordinated deliveries via phone calls without proof of handoff or predictable courier arrival windows.',
      so: 'Dukaamada soo koraya waxay alaabta ku diri jireen wicitaan taleefan iyagoon haysan caddeyn gaarsiin.',
      am: 'በማደግ ላይ ያሉ ሱቆች መላኪያዎችን በስልክ ብቻ ያስተባብሩ ስለነበር የመድረሻ ሰዓትን መገመት አስቸጋሪ ነበር።',
      ar: 'كانت المتاجر تنسق التوصيل عبر المكالمات دون إثبات تسليم رقمي أو معرفة دقيقة لوقت وصول المندوب.',
    },
    solution: {
      en: 'We created a streamlined courier mobile app and vendor dispatch portal with landmark-aware drop notes and instant delivery confirmations.',
      so: 'Waxaan abuurnay ab u gaar ah gaarsiiyeyaasha iyo dukaamada oo leh tilmaamo goobeed iyo xaqiijin degdeg ah.',
      am: 'ለመላኪያ አሽከርካሪዎች እና ለሱቅ ባለቤቶች የአካባቢ ምልክቶችን የሚያካትት ፈጣን መተግበሪያ ሰራን።',
      ar: 'طورنا تطبيق مناديب وبوابة متاجر تدعم تحديد المعالم المحلية وتوثيق التسليم لحظياً.',
    },
    features: {
      en: [
        'Landmark-friendly delivery pins & courier notes',
        'Itemized digital order summary & COD reconciliation',
        'Live status updates for vendor & customer',
        'Daily rider settlement dashboard',
      ],
      so: [
        'Tilmaamaha goobaha caanka ah ee xaafadaha',
        'Rasiid dijitaal ah iyo xisaab-xirka lacagta',
        'La socodka xaaladda dalabka tooska ah',
        'Xisaabinta dakhliga maalinlaha ah ee darawalka',
      ],
      am: [
        'የአካባቢ መለያ ምልክቶችን የያዘ አድራሻ',
        'ዝርዝር ዲጂታል ደረሰኝ እና ክፍያ መከታተያ',
        'የቀጥታ የመላኪያ ሁኔታ ማሳወቂያ',
        'የአሽከርካሪዎች ዕለታዊ ሂሳብ ማጠቃለያ',
      ],
      ar: [
        'تحديد المواقع بالمعالم القريبة لسهولة الوصول',
        'ملخص طلب رقمي ومطابقة التحصيل النقدي',
        'تحديثات مباشرة لحالة الطلب للبائع والعميل',
        'لوحة تسوية مالية يومية للمناديب',
      ],
    },
    metrics: [
      { label: { en: 'Active Users & Couriers', so: 'Isticmaalayaasha', am: 'ተጠቃሚዎች እና አሽከርካሪዎች', ar: 'المستخدمون والمناديب' }, value: '420+' },
      { label: { en: 'On-Time Rate', so: 'Waqtiga Saxda ah', am: 'በሰዓቱ መድረስ', ar: 'الالتزام بالوقت' }, value: '96%' },
      { label: { en: 'Merchant Stores', so: 'Dukaamada', am: 'አጋር ሱቆች', ar: 'المتاجر الشريكة' }, value: '24' },
    ],
    screens: [
      {
        title: { en: 'Courier Route Queue', so: 'Saf-ka Darawalka', am: 'የአሽከርካሪ መስመር', ar: 'مسار المندوب' },
        caption: { en: 'Sequenced pickups and drop-offs with quick-call actions.', so: 'Qorshaha qaadista iyo gaarsiinta oo habaysan.', am: 'በቅደም ተከተል የተደራጁ መላኪያዎች።', ar: 'ترتيب نقاط الاستلام والتسليم مع اختصارات الاتصال.' },
        previewType: 'mobile',
      },
      {
        title: { en: 'Vendor Settlement', so: 'Xisaab-xirka Dukaanka', am: 'የሱቅ ሂሳብ', ar: 'تسوية المتاجر' },
        caption: { en: 'Automated daily COD totals and order history.', so: 'Wadarta lacagta maalinlaha iyo taariikhda dalabaadka.', am: 'የዕለት ሽያጭ እና የትዕዛዝ ታሪክ።', ar: 'إجمالي المبيعات اليومية وسجل الطلبات المكتملة.' },
        previewType: 'dashboard',
      },
    ],
  },
  {
    slug: 'campusconnect-notes',
    category: 'student',
    status: 'in_development',
    featured: false,
    year: '2026',
    city: 'Jigjiga',
    usersCount: 180,
    platforms: ['Web', 'Android'],
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    accentGradient: 'from-purple-600 via-blue-600 to-cyan-400',
    title: {
      en: 'CampusConnect Glossary & Notes',
      so: 'CampusConnect Eray-bixinta & Qoraallada',
      am: 'CampusConnect የጥናት ማስታወሻ እና መዝገበ-ቃላት',
      ar: 'كامبس كونكت للملخصات والمصطلحات',
    },
    summary: {
      en: 'Collaborative multilingual study hub translating complex engineering and medical terms across English, Somali, and Amharic.',
      so: 'Madal waxbarasho oo wadaag ah oo u turjunta ereyada cilmiga Ingiriisi, Soomaali, iyo Amxaari.',
      am: 'የምህንድስና እና የህክምና ቃላትን በእንግሊዝኛ፣ ሶማሊኛ እና አማርኛ የሚያብራራ የጋራ የጥናት መድረክ።',
      ar: 'منصة دراسية تعاونية تشرح المصطلحات العلمية والهندسية بالإنجليزية والصومالية والأمهرية.',
    },
    problem: {
      en: 'First-year students transitioning into technical degrees struggled with dense English textbooks without clear local-language conceptual references.',
      so: 'Ardayda sannadka koowaad waxay ku adkaatay fahamka ereyada farsamada ee buugaagta Ingiriisiga ah.',
      am: 'የመጀመሪያ ዓመት ተማሪዎች ውስብስብ የእንግሊዝኛ ቴክኒካዊ ቃላትን በአፍ መፍቻ ቋንቋቸው ለመረዳት ይቸገሩ ነበር።',
      ar: 'يواجه طلاب السنة الأولى صعوبة في استيعاب المصطلحات الأكاديمية دون شروحات واضحة بلغتهم الأم.',
    },
    solution: {
      en: 'In active beta with Jigjiga university cohorts: peer-reviewed flashcard decks, bilingual glossaries, and lightweight offline study bundles.',
      so: 'Hadda tijaabo ayuu ku jiraa jaamacadda Jigjiga: kaararka xusuusta iyo eray-bixin laba-luuqadle ah.',
      am: 'በጅግጅጋ ዩኒቨርሲቲ ተማሪዎች በሙከራ ላይ ያለ፣ በተማሪዎች የተገመገሙ የጥናት ካርዶች እና መዝገበ-ቃላት።',
      ar: 'في المرحلة التجريبية مع طلاب جامعة جيجيغا: بطاقات مراجعة محكمة ومسرد مصطلحات ثلاثي اللغات.',
    },
    features: {
      en: [
        'Trilingual technical term glossary (EN / SO / AM)',
        'Spaced-repetition flashcard review mode',
        'Faculty-verified summary uploads',
        'Low-data dark reader mode',
      ],
      so: [
        'Eray-bixin farsamo oo saddex luuqadood ah',
        'Kaararka xasuusta ee ku celcelinta',
        'Qoraallo ay xaqiijiyeen macallimiintu',
        'Qaab akhris oo xog yar cuna',
      ],
      am: [
        'የሶስት ቋንቋዎች ቴክኒካዊ መዝገበ-ቃላት',
        'የማስታወሻ ፍላሽ ካርድ ልምምድ',
        'በመምህራን የተረጋገጡ ማጠቃለያዎች',
        'አነስተኛ ዳታ የሚጠቀም የንባብ ገጽ',
      ],
      ar: [
        'مسرد مصطلحات علمي بثلاث لغات',
        'بطاقات مراجعة بالتكرار المتباعد',
        'ملخصات معتمدة من أعضاء هيئة التدريس',
        'وضع قراءة داكن موفر للبيانات',
      ],
    },
    metrics: [
      { label: { en: 'Beta Testers', so: 'Tijaabiyeyaasha', am: 'የሙከራ ተማሪዎች', ar: 'طلاب النسخة التجريبية' }, value: '180' },
      { label: { en: 'Terms Indexed', so: 'Erayada Kaydsan', am: 'የተመዘገቡ ቃላት', ar: 'مصطلحات مفهرسة' }, value: '1,200+' },
      { label: { en: 'Launch Target', so: 'Waqtiga Furitaanka', am: 'የሚለቀቅበት ጊዜ', ar: 'موعد الإطلاق' }, value: 'Q2 2026' },
    ],
    screens: [
      {
        title: { en: 'Trilingual Glossary', so: 'Eray-bixinta', am: 'መዝገበ-ቃላት', ar: 'مسرد المصطلحات' },
        caption: { en: 'Side-by-side definitions with pronunciation notes.', so: 'Qeexitaanno is barbar yaalla oo leh tilmaamo.', am: 'ጎን ለጎን የተቀመጡ የቋንቋ ትርጉሞች።', ar: 'تعريفات متقابلة مع أمثلة تطبيقية.' },
        previewType: 'mobile',
      },
      {
        title: { en: 'Flashcard Analytics', so: 'Falanqaynta Waxbarashada', am: 'የጥናት መከታተያ', ar: 'تحليل المراجعة' },
        caption: { en: 'Mastery retention curve across subjects.', so: 'Heerka fahamka maaddooyinka kala duwan.', am: 'በየትምህርቱ የተገኘ የዕውቀት እድገት።', ar: 'منحنى إتقان المواد الدراسية.' },
        previewType: 'analytics',
      },
    ],
  },
  {
    slug: 'medshift-roster',
    category: 'attendance',
    status: 'in_development',
    featured: false,
    year: '2026',
    city: 'Jigjiga',
    usersCount: 110,
    platforms: ['Web', 'iOS', 'Android'],
    stack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    accentGradient: 'from-cyan-500 via-teal-500 to-blue-600',
    title: {
      en: 'MedShift Clinic Roster',
      so: 'MedShift Jadwalka Rugta Caafimaadka',
      am: 'MedShift የክሊኒክ የፈረቃ መቆጣጠሪያ',
      ar: 'ميد شيفت لإدارة مناوبات العيادات',
    },
    summary: {
      en: 'Medical staff shift handover, on-call attendance verification, and ward coverage alerts for regional clinics.',
      so: 'Wareejinta shaqada shaqaalaha caafimaadka, xaqiijinta joogitaanka, iyo digniinaha heeganka.',
      am: 'የህክምና ባለሙያዎች የፈረቃ ርክክብ፣ የመገኘት ማረጋገጫ እና የክፍል ሽፋን ማሳወቂያ።',
      ar: 'إدارة تسليم المناوبات الطبية، التحقق من حضور الطواقم، وتنبيهات تغطية الأقسام في العيادات.',
    },
    problem: {
      en: 'Regional clinics struggled with last-minute shift swaps tracked on noticeboards, leading to uncovered night rotations.',
      so: 'Xarumaha caafimaadku waxay ku dhibtoodeen isbeddelka jadwalka habeenkii oo lagu qori jiray loox.',
      am: 'ክሊኒኮች የሌሊት ፈረቃ ለውጦችን በወረቀት ሰሌዳ ላይ ብቻ ስለሚያደርጉ ክፍተቶች ይፈጠሩ ነበር።',
      ar: 'عانت العيادات من تتبع تبديل المناوبات على لوحات ورقية مما سبب فجوات في تغطية المناوبات الليلية.',
    },
    solution: {
      en: 'Currently in pilot deployment: mobile shift-swap approvals, geo-fenced clock-in, and structured digital patient-handover notes.',
      so: 'Hadda tijaabo ah: oggolaanshaha beddelka shaqada ee moobilka iyo qoraallada wareejinta bukaanka.',
      am: 'በሙከራ ላይ ያለ፡ የሞባይል ፈረቃ መለዋወጫ እና የታካሚ ሁኔታ መረካከቢያ ማስታወሻ።',
      ar: 'قيد التجربة الميدانية: موافقات تبديل المناوبات عبر الجوال وتوثيق رقمي منظم لتسليم الحالات.',
    },
    features: {
      en: [
        'One-tap shift swap requests with supervisor approval',
        'Structured SBAR handover checklist',
        'Verified on-site clock-in & overtime calculation',
        'Emergency on-call escalation directory',
      ],
      so: [
        'Codsiga beddelka shaqada oo hal taabasho ah',
        'Liiska wareejinta xaaladda bukaanka',
        'Xisaabinta saacadaha dheeraadka ah',
        'Liiska xiriirka degdegga ah',
      ],
      am: [
        'በአንድ ንኪኪ የፈረቃ መለዋወጫ ጥያቄ',
        'የተደራጀ የታካሚ ርክክብ ዝርዝር',
        'የስራ ሰዓት እና የትርፍ ሰዓት ማስያ',
        'የአስቸኳይ ጊዜ ጥሪ ዝርዝር',
      ],
      ar: [
        'طلبات تبديل المناوبات بموافقة المشرف الفورية',
        'قائمة تحقق منظمة لتسليم الحالات المرضية',
        'تسجيل حضور موثق بالموقع وحساب الساعات الإضافية',
        'دليل استدعاء سريع لحالات الطوارئ',
      ],
    },
    metrics: [
      { label: { en: 'Pilot Staff', so: 'Shaqaalaha Tijaabada', am: 'የሙከራ ሰራተኞች', ar: 'طاقم التجربة' }, value: '110' },
      { label: { en: 'Handover Clarity', so: 'Caddaynta Wareejinta', am: 'የርክክብ ጥራት', ar: 'وضوح التسليم' }, value: '100%' },
      { label: { en: 'Status', so: 'Xaaladda', am: 'ሁኔታ', ar: 'الحالة' }, value: 'Pilot' },
    ],
    screens: [
      {
        title: { en: 'Shift Coverage Matrix', so: 'Jadwalka Shaqaalaha', am: 'የፈረቃ ሰንጠረዥ', ar: 'جدول تغطية المناوبات' },
        caption: { en: 'Visualizes ward staffing gaps 72 hours ahead.', so: 'Muujiya baahida shaqaalaha 72 saac ka hor.', am: 'ከ72 ሰዓታት በፊት የክፍል ሽፋን ክፍተትን ያሳያል።', ar: 'كشف فجوات التغطية قبل ٧٢ ساعة.' },
        previewType: 'dashboard',
      },
      {
        title: { en: 'Mobile Handover', so: 'Wareejinta Moobilka', am: 'የሞባይል ርክክብ', ar: 'التسليم عبر الجوال' },
        caption: { en: 'Fast checklist for incoming clinical teams.', so: 'Liis degdeg ah oo loogu talagalay kooxda soo galaysa.', am: 'ለሚቀጥለው ቡድን ፈጣን የርክክብ ማስታወሻ።', ar: 'قائمة سريعة وموثقة للطاقم المستلم.' },
        previewType: 'mobile',
      },
    ],
  },
  {
    slug: 'safa-lounge-pos',
    category: 'hospitality',
    status: 'live',
    featured: false,
    year: '2024',
    city: 'Hargeisa',
    usersCount: 140,
    platforms: ['Web', 'Tablet'],
    stack: ['React', 'TypeScript', 'Node.js', 'SQLite'],
    accentGradient: 'from-violet-600 via-indigo-600 to-blue-500',
    title: {
      en: 'Safa Lounge Table & POS',
      so: 'Safa Maamulka Miisaska & Iibka',
      am: 'Safa የላውንጅ ጠረጴዛ እና ሽያጭ መቆጣጠሪያ',
      ar: 'صفا لإدارة الصالات ونقاط البيع',
    },
    summary: {
      en: 'Lightweight tablet POS, table reservation timeline, and barista queue display built for modern cafes.',
      so: 'Nidaam iib oo fudud, qabsashada miisaska, iyo shaashadda diyaarinta cabbitaannada.',
      am: 'ለዘመናዊ ካፌዎች የተሰራ የታብሌት ሽያጭ፣ የጠረጴዛ ቦታ ማስያዣ እና የባሪስታ ትዕዛዝ ሰሌዳ።',
      ar: 'نظام نقاط بيع لوحي خفيف مع جدولة حجز الطاولات وشاشة متابعة تحضير المشروبات.',
    },
    problem: {
      en: 'Busy evening lounges lost track of split table bills and reservation arrivals during peak weekend hours.',
      so: 'Maqaaxiyaha mashquulka ah waxay ku jahwareeri jireen kala saarista biilasha miisaska xilliyada habeenkii.',
      am: 'በተጨናነቁ የምሽት ሰዓታት የጠረጴዛ ሂሳቦችን እና ቦታ ማስያዣዎችን መከታተል አስቸጋሪ ነበር።',
      ar: 'كانت المقاهي المزدحمة تواجه صعوبة في تقسيم فواتير الطاولات ومتابعة الحجوزات في أوقات الذروة.',
    },
    solution: {
      en: 'We delivered an ultra-fast tablet POS with split-check support, offline resilience, and end-of-night cash drawer summaries.',
      so: 'Waxaan dhisnay nidaam degdeg ah oo kala qaybiya biilasha, shaqeeyana internet la’aan.',
      am: 'ሂሳብን በቀላሉ የሚከፋፍል እና ያለ ኢንተርኔትም የሚሰራ ፈጣን የታብሌት መተግበሪያ ሰራን።',
      ar: 'وفرنا نظام نقاط بيع سريع يدعم تقسيم الفواتير والعمل دون انقطاع مع إغلاق يومي دقيق.',
    },
    features: {
      en: [
        'One-tap split bills by guest or item',
        'Live barista & kitchen preparation timer',
        'Visual floor map for table status',
        'Daily shift cash & mobile-money summary',
      ],
      so: [
        'Kala qaybinta biilka hal taabasho',
        'Waqtiga diyaarinta dalabka jikada',
        'Khariidadda miisaska banaan iyo kuwa buuxa',
        'Warbixinta lacagta caddaanka iyo moobilka',
      ],
      am: [
        'በአንድ ንኪኪ ሂሳብ መከፋፈል',
        'የባሪስታ እና የኩሽና ዝግጅት ቆጣሪ',
        'የጠረጴዛዎች ሁኔታ ካርታ',
        'የዕለት ጥሬ ገንዘብ እና ሞባይል ክፍያ ማጠቃለያ',
      ],
      ar: [
        'تقسيم الفاتورة حسب الصنف أو الضيف بضغطة واحدة',
        'مؤقت تحضير مباشر للباريستا والمطبخ',
        'خريطة بصرية لحالة الطاولات المتاحة والمحجوزة',
        'ملخص يومي للمدفوعات النقدية والإلكترونية',
      ],
    },
    metrics: [
      { label: { en: 'Active Staff & Guests', so: 'Shaqaalaha & Martida', am: 'ንቁ ተጠቃሚዎች', ar: 'المستخدمون النشطون' }, value: '140+' },
      { label: { en: 'Peak Throughput', so: 'Dalabaadka Saacaddii', am: 'በሰዓት ትዕዛዝ', ar: 'الطلبات في الساعة' }, value: '120+' },
      { label: { en: 'Uptime', so: 'Shaqaynta', am: 'አስተማማኝነት', ar: 'وقت التشغيل' }, value: '99.9%' },
    ],
    screens: [
      {
        title: { en: 'Floor Map & POS', so: 'Khariidadda Miisaska', am: 'የጠረጴዛ ካርታ', ar: 'خريطة الصالة' },
        caption: { en: 'Live table occupancy and active check totals.', so: 'Xaaladda miisaska iyo wadarta biilasha.', am: 'የጠረጴዛዎችን ሁኔታ እና ሂሳብ በቀጥታ ያሳያል።', ar: 'متابعة إشغال الطاولات وإجمالي الفواتير لحظياً.' },
        previewType: 'dashboard',
      },
      {
        title: { en: 'Barista Queue', so: 'Saf-ka Diyaarinta', am: 'የትዕዛዝ ወረፋ', ar: 'قائمة التحضير' },
        caption: { en: 'Color-coded ticket age keeps service snappy.', so: 'Tilmaamaha waqtiga dalabka si adeeggu u degdego.', am: 'ፈጣን አገልግሎት ለመስጠት የትዕዛዝ ቆጣሪ።', ar: 'تنبيهات زمنية للحفاظ على سرعة الخدمة.' },
        previewType: 'analytics',
      },
    ],
  },
];

export const CITIES_EXPERIENCE: CityExperience[] = [
  {
    id: 'hargeisa',
    name: { en: 'Hargeisa', so: 'Hargeysa', am: 'ሃርጌሳ', ar: 'هرغيسا' },
    region: {
      en: 'Somaliland Hub',
      so: 'Xarunta Somaliland',
      am: 'ሶማሊላንድ ማዕከል',
      ar: 'مركز هرغيسا',
    },
    coordinates: { lat: 9.5624, lng: 44.077, mapX: 43, mapY: 31 },
    sinceYear: '2022',
    projectsCount: 7,
    usersCount: 2550,
    summary: {
      en: 'Our founding engineering hub where we launched our earliest campus tools, gym assistants, and hospitality POS platforms.',
      so: 'Xarunta aan ka bilownay naqshadaynta iyo dhismaha abka jaamacadaha, jimicsiga, iyo maqaaxiyaha.',
      am: 'የመጀመሪያዎቹን የዩኒቨርሲቲ፣ የጂም እና የካፌ መተግበሪያዎች የገነባንበት መስራች ማዕከላችን።',
      ar: 'مركزنا التأسيسي حيث أطلقنا أولى تطبيقات الجامعات والأندية الرياضية وأنظمة الضيافة.',
    },
    highlights: {
      en: [
        '7 delivered mobile & web systems across education, fitness, and cafes',
        '2,550+ daily active students, gym members, and hospitality staff',
        'Offline-resilient architecture tailored for local mobile networks',
      ],
      so: [
        '7 nidaam oo moobil iyo web ah oo laga hirgeliyay waxbarashada iyo ganacsiga',
        '2,550+ isticmaalayaal maalinle ah oo arday iyo shaqaale ah',
        'Nidaam adkaysi u leh internetka gaaban',
      ],
      am: [
        'በትምህርት፣ በስፖርት እና በንግድ 7 የተጠናቀቁ መተግበሪያዎች',
        'ከ2,550 በላይ ዕለታዊ ንቁ ተጠቃሚዎች',
        'ለአካባቢው ኔትወርክ የተመቻቸ ያለ ኢንተርኔት የሚሰራ ቴክኖሎጂ',
      ],
      ar: [
        '٧ أنظمة وتطبيقات منجزة في التعليم واللياقة والضيافة',
        'أكثر من ٢٬٥٥٠ مستخدماً نشطاً يومياً',
        'بنية تقنية مرنة تعمل بسلاسة مع الشبكات المحلية',
      ],
    },
    timeline: [
      {
        year: '2022',
        title: { en: 'Studio Founded', so: 'Aasaaska Vxcoders', am: 'ስቱዲዮው ተመሰረተ', ar: 'تأسيس الفريق' },
        description: {
          en: 'Three engineers and designers teamed up to solve everyday campus and small-business friction.',
          so: 'Saddex injineer iyo naqshadeeye ayaa midoobay si ay u xalliyaan baahiyaha farsamo ee maxalliga ah.',
          am: 'ሶስት መሐንዲሶች እና ዲዛይነሮች የአካባቢውን የቴክኖሎጂ ክፍተቶች ለመሙላት ተሰባሰቡ።',
          ar: 'اجتمع ثلاثة مهندسين ومصممين لحل التحديات اليومية في الجامعات والأعمال المحلية.',
        },
      },
      {
        year: '2024',
        title: { en: 'Hospitality & Fitness Expansion', so: 'Ballaarinta Jimicsiga & Maqaaxiyaha', am: 'የጂም እና ካፌ መተግበሪያዎች', ar: 'التوسع في الضيافة واللياقة' },
        description: {
          en: 'Rolled out FitPulse Gym Assistant and Safa Lounge POS across flagship venues.',
          so: 'Waxaan hirgelinnay FitPulse iyo nidaamka Safa Lounge.',
          am: 'የFitPulse ጂም ረዳት እና የSafa POS ስርዓቶችን በስራ ላይ አዋልን።',
          ar: 'إطلاق تطبيق فيت بالس الرياضي ونظام صفا لنقاط البيع.',
        },
      },
    ],
  },
  {
    id: 'mogadishu',
    name: { en: 'Mogadishu', so: 'Muqdisho', am: 'ሞቃዲሾ', ar: 'مقديشو' },
    region: {
      en: 'Benadir Tech Corridor',
      so: 'Marinka Tiknoolajiyada Banaadir',
      am: 'ቤናዲር የቴክኖሎጂ ቀጠና',
      ar: 'محور بنادر التقني',
    },
    coordinates: { lat: 2.0469, lng: 45.3182, mapX: 67, mapY: 79 },
    sinceYear: '2023',
    projectsCount: 5,
    usersCount: 2150,
    summary: {
      en: 'Fast-paced commercial deployments powering QR hotel dining, institute attendance tracking, and last-mile courier dispatch.',
      so: 'Xarun ganacsi oo degdeg u kobcaysa oo aan ka hirgelinnay liiska hoteellada, xaadirinta QR, iyo gaarsiinta.',
      am: 'የሆቴል ዲጂታል ሜኑዎችን፣ የQR መገኘት መከታተያዎችን እና የመላኪያ ስርዓቶችን ያስፋፋንበት ከተማ።',
      ar: 'مشاريع تجارية متسارعة تشمل قوائم الفنادق الرقمية وأنظمة الحضور وخدمات التوصيل.',
    },
    highlights: {
      en: [
        '5 production apps built for hospitality, education, and local logistics',
        '2,150+ active daily users across coastal cafes, institutes, and fleets',
        'Arabic, Somali, and English multi-script interfaces',
      ],
      so: [
        '5 ab oo shaqeeya oo loogu talagalay hoteellada, machadyada, iyo gaarsiinta',
        '2,150+ isticmaalayaal maalinle ah',
        'Muuqaallo ku shaqeeya Carabi, Soomaali, iyo Ingiriisi',
      ],
      am: [
        'ለሆቴሎች፣ ተቋማት እና ትራንስፖርት የተገነቡ 5 ስርዓቶች',
        'ከ2,150 በላይ ዕለታዊ ተጠቃሚዎች',
        'በአረብኛ፣ ሶማሊኛ እና እንግሊዝኛ የሚሰሩ ገጾች',
      ],
      ar: [
        '٥ تطبيقات إنتاجية في الضيافة والتعليم واللوجستيات',
        'أكثر من ٢٬١٥٠ مستخدماً نشطاً يومياً',
        'واجهات متعددة اللغات تدعم العربية والصومالية والإنجليزية',
      ],
    },
    timeline: [
      {
        year: '2023',
        title: { en: 'Institutional Attendance Launch', so: 'Hirgelinta Nidaamka Xaadirinta', am: 'የመገኘት ስርዓት መጀመር', ar: 'إطلاق نظام الحضور المؤسسي' },
        description: {
          en: 'Deployed AttendQR for multi-shift training academies and coastal offices.',
          so: 'Waxaan machadyada u hirgelinnay nidaamka xaadirinta degdegga ah ee AttendQR.',
          am: 'ለስልጠና ተቋማት የAttendQR መገኘት መቆጣጠሪያን አስጀመርን።',
          ar: 'تشغيل نظام أتيند كيو آر للمعاهد التدريبية والمؤسسات.',
        },
      },
      {
        year: '2025',
        title: { en: 'Qahwa Boutique Hospitality', so: 'Adeegga Hoteellada Qahwa', am: 'የQahwa ሆቴል ሜኑ', ar: 'منصة قهوة للضيافة' },
        description: {
          en: 'Digitized room-service and cafe ordering across 75+ tables and suites.',
          so: 'Waxaan dijitaal ka dhignay dalabka 75+ miisas iyo qolol hoteel.',
          am: 'ከ75 በላይ ጠረጴዛዎች እና የሆቴል ክፍሎችን ወደ ዲጂታል ሜኑ አሸጋገርን።',
          ar: 'رقمنة طلبات الغرف والطاولات لأكثر من ٧٥ طاولة وجناحاً فندقياً.',
        },
      },
    ],
  },
  {
    id: 'jigjiga',
    name: { en: 'Jigjiga', so: 'Jigjiga', am: 'ጅግጅጋ', ar: 'جيجيغا' },
    region: {
      en: 'Somali Region, Ethiopia',
      so: 'Deegaanka Soomaalida, Itoobiya',
      am: 'ሶማሌ ክልል፣ ኢትዮጵያ',
      ar: 'الإقليم الصومالي، إثيوبيا',
    },
    coordinates: { lat: 9.35, lng: 42.8, mapX: 25, mapY: 35 },
    sinceYear: '2024',
    projectsCount: 3,
    usersCount: 900,
    summary: {
      en: 'Growing university and healthcare ecosystem in Somali Region, Ethiopia, focusing on trilingual student tools and clinic shift rosters.',
      so: 'Xarun waxbarasho iyo caafimaad oo ku taal Deegaanka Soomaalida Itoobiya, diiraddana saarta qalabka ardayda iyo rugaha caafimaadka.',
      am: 'በኢትዮጵያ ሶማሌ ክልል በዩኒቨርሲቲ ተማሪዎች እና በክሊኒክ የፈረቃ ስርዓቶች ላይ ያተኮረ እያደገ ያለ ስነ-ምህዳር።',
      ar: 'بيئة جامعية وصحية متنامية في الإقليم الصومالي بإثيوبيا تركز على أدوات الطلاب وإدارة مناوبات العيادات.',
    },
    highlights: {
      en: [
        '3 active & pilot deployments in Somali Region, Ethiopia',
        '900+ university students and medical staff onboarded',
        'Full Ethiopic (Amharic), Somali, and English language support',
      ],
      so: [
        '3 mashruuc oo ka socda Deegaanka Soomaalida, Itoobiya',
        '900+ arday jaamacadeed iyo shaqaale caafimaad',
        'Taageero buuxda oo Amxaari, Soomaali, iyo Ingiriisi ah',
      ],
      am: [
        'በኢትዮጵያ ሶማሌ ክልል 3 ንቁ እና የሙከራ ፕሮጀክቶች',
        'ከ900 በላይ የዩኒቨርሲቲ ተማሪዎች እና የህክምና ባለሙያዎች',
        'ሙሉ የአማርኛ፣ ሶማሊኛ እና እንግሊዝኛ ድጋፍ',
      ],
      ar: [
        '٣ مشاريع نشطة وتجريبية في الإقليم الصومالي بإثيوبيا',
        'أكثر من ٩٠٠ طالب جامعي وكادر طبي',
        'دعم كامل للغات الأمهرية والصومالية والإنجليزية',
      ],
    },
    timeline: [
      {
        year: '2024',
        title: { en: 'University Cohort Rollout', so: 'Bilaabidda Qalabka Ardayda', am: 'የዩኒቨርሲቲ ተማሪዎች ፕሮጀክት', ar: 'إطلاق أدوات طلاب الجامعة' },
        description: {
          en: 'Introduced UniMate Student Helper for timetable and GPA tracking.',
          so: 'Waxaan ardayda u furnay UniMate si ay ula socdaan jadwalka iyo GPA.',
          am: 'የትምህርት ሰዓት እና የGPA መከታተያ UniMateን ለተማሪዎች አቀረብን።',
          ar: 'توفير تطبيق يوني ميت لجدولة المحاضرات وحساب المعدل.',
        },
      },
      {
        year: '2026',
        title: { en: 'MedShift & CampusConnect Pilots', so: 'Tijaabada MedShift & CampusConnect', am: 'የMedShift እና CampusConnect ሙከራ', ar: 'تجارب ميد شيفت وكامبس كونكت' },
        description: {
          en: 'Co-designing trilingual academic glossaries and clinic shift rosters with local partners.',
          so: 'Waxaan la shaqaynaynaa xarumaha maxalliga ah si aan u dhisno eray-bixinta iyo jadwalka rugaha caafimaadka.',
          am: 'ከአካባቢው አጋሮች ጋር የሶስት ቋንቋ መዝገበ-ቃላት እና የክሊኒክ ፈረቃ ስርዓት በመገንባት ላይ።',
          ar: 'تطوير مسارد دراسية ثلاثية اللغات وأنظمة مناوبات للعيادات المحلية.',
        },
      },
    ],
  },
];

export const SERVICES_LIST = [
  {
    id: 'mobile',
    number: '01',
    title: {
      en: 'Mobile App Engineering',
      so: 'Dhismaha Abka Moobilka',
      am: 'የሞባይል መተግበሪያ ግንባታ',
      ar: 'تطوير تطبيقات الجوال',
    },
    description: {
      en: 'Native-feeling iOS and Android applications engineered for speed, offline resilience, and smooth 60fps gestures.',
      so: 'Abka iOS iyo Android oo degdeg u shaqeeya, internet la’aantiisna xogta kaydiya.',
      am: 'ለፍጥነት፣ ያለ ኢንተርኔት ለመስራት እና ለስላሳ እንቅስቃሴ የተገነቡ የiOS እና Android መተግበሪያዎች።',
      ar: 'تطبيقات iOS وأندرويد فائقة السرعة مصممة للعمل بسلاسة حتى في ظروف الاتصال الضعيف.',
    },
    deliverables: {
      en: ['Cross-platform iOS & Android builds', 'Offline-first local caching', 'Push notifications & QR/biometric flows', 'App Store & Play Store deployment'],
      so: ['Dhismaha iOS & Android hal mar', 'Kaydinta xogta internet la’aan', 'Ogeysiisyada iyo iskaanka QR', 'Gelinta App Store & Play Store'],
      am: ['የiOS እና Android ግንባታ', 'ያለ ኢንተርኔት የሚሰራ የውሂብ ማከማቻ', 'ማሳወቂያዎች እና QR ስርዓቶች', 'በApp Store እና Play Store ማተም'],
      ar: ['تطبيقات متكاملة لأنظمة iOS وأندرويد', 'تخزين محلي للعمل دون إنترنت', 'إشعارات فورية ومسح QR', 'نشر كامل على المتاجر الرسمية'],
    },
  },
  {
    id: 'web',
    number: '02',
    title: {
      en: 'Web Applications & Portals',
      so: 'Nidaamyada Web-ka & Maamulka',
      am: 'የድር መተግበሪያዎች እና ፖርታሎች',
      ar: 'تطبيقات الويب واللوحات الإدارية',
    },
    description: {
      en: 'Responsive dashboards, SaaS consoles, QR menus, and business portals built with modern TypeScript architectures.',
      so: 'Dashboard-yada maamulka, bogagga ganacsiga, iyo nidaamyada web-ka ee casriga ah.',
      am: 'በዘመናዊ TypeScript የተገነቡ የአስተዳደር ዳሽቦርዶች፣ የንግድ ፖርታሎች እና ዲጂታል ሜኑዎች።',
      ar: 'لوحات تحكم سريعة، بوابات أعمال، وقوائم تفاعلية مبنية بأحدث تقنيات الويب الحديثة.',
    },
    deliverables: {
      en: ['Admin & analytics dashboards', 'Multilingual & RTL web apps', 'Secure REST/WebSocket backends', 'SEO & high-speed edge hosting'],
      so: ['Dashboard-yada xogta iyo falanqaynta', 'Web-ka luuqadaha badan iyo RTL', 'Adeegyada xogta ee ammaan ah', 'Martigelin degdeg ah iyo SEO'],
      am: ['የትንተና እና የአስተዳደር ዳሽቦርዶች', 'ባለብዙ ቋንቋ እና RTL ድጋፍ', 'ደህንነቱ የተጠበቀ የጀርባ ስርዓት', 'ፈጣን ሆስቲንግ እና SEO'],
      ar: ['لوحات تحكم وتقارير تحليلية', 'دعم كامل للغات المتعددة واتجاه RTL', 'خوادم آمنة وواجهات برمجية سريعة', 'تحسين محركات البحث واستضافة فائقة السرعة'],
    },
  },
  {
    id: 'design',
    number: '03',
    title: {
      en: 'UI/UX Product Design',
      so: 'Naqshadaynta UI/UX',
      am: 'የUI/UX ዲዛይን',
      ar: 'تصميم واجهات وتجربة المستخدم',
    },
    description: {
      en: 'Futuristic, human-centered interfaces with clear typographic hierarchy, interactive prototypes, and dark/light design systems.',
      so: 'Naqshado casri ah oo fudud in la isticmaalo, lehna hab-qoraal cad iyo tijaabooyin.',
      am: 'ግልጽ የጽሑፍ አደረጃጀት፣ ተግባራዊ ፕሮቶታይፖች እና የጨለማ/ብርሃን ገጽታ ያላቸው ዘመናዊ ዲዛይኖች።',
      ar: 'واجهات عصرية متمركزة حول المستخدم مع أنظمة ألوان داكنة وفاتحة ونماذج أولية تفاعلية.',
    },
    deliverables: {
      en: ['User flows & wireframing', 'Interactive Figma prototypes', 'Custom component design systems', 'Multilingual typography pairing'],
      so: ['Qorshaha isticmaalaha', 'Tijaabada naqshadda Figma', 'Nidaamka naqshadda ee gaarka ah', 'Habaynta farta luuqadaha badan'],
      am: ['የተጠቃሚ ጉዞ ንድፍ', 'በይነተገናኝ Figma ፕሮቶታይፖች', 'ብጁ የዲዛይን ስርዓቶች', 'ባለብዙ ቋንቋ የጽሑፍ አቀማመጥ'],
      ar: ['تخطيط رحلة المستخدم والهيكلية', 'نماذج أولية تفاعلية قابلة للاختبار', 'مكتبة مكونات تصميم متكاملة', 'تنسيق الخطوط العربية واللاتينية والإثيوبية'],
    },
  },
  {
    id: 'support',
    number: '04',
    title: {
      en: 'Ongoing Support & Scaling',
      so: 'Taageero Joogto ah & Kordhin',
      am: 'ቀጣይነት ያለው ድጋፍ እና ማሻሻያ',
      ar: 'الدعم الفني والتطوير المستمر',
    },
    description: {
      en: 'Dedicated post-launch monitoring, feature iterations, database backups, and direct engineering support for running apps.',
      so: 'La socodka joogtada ah, cusboonaysiinta abka, kaydinta xogta, iyo taageerada farsamo.',
      am: 'ከተለቀቀ በኋላ ክትትል፣ አዳዲስ ባህሪያትን መጨመር፣ የውሂብ መጠባበቂያ እና ቀጥተኛ የቴክኒክ ድጋፍ።',
      ar: 'مراقبة مستمرة بعد الإطلاق، إضافة ميزات جديدة، نسخ احتياطي آمن، ودعم هندسي مباشر.',
    },
    deliverables: {
      en: ['99.9% uptime monitoring', 'Monthly OS & security updates', 'Feature roadmap iterations', 'Team onboarding & training'],
      so: ['La socodka shaqaynta abka', 'Cusboonaysiinta amniga bishiiba', 'Kordhinta adeegyada cusub', 'Tababarka kooxdaada'],
      am: ['የስርዓት ጤና ክትትል', 'ወርሃዊ የደህንነት ማሻሻያዎች', 'ቀጣይ የባህሪ እድገት', 'የቡድን ስልጠና'],
      ar: ['مراقبة استقرار الخوادم على مدار الساعة', 'تحديثات شهرية للأمان والأنظمة', 'تطوير مستمر للميزات الجديدة', 'تدريب الفرق على إدارة النظام'],
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'abdirahman',
    name: 'Abdirahman Warsame',
    initials: 'AW',
    city: 'Hargeisa',
    specialty: 'Mobile & Systems Architecture',
    role: {
      en: 'Lead Mobile & Backend Architect',
      so: 'Madaxa Dhismaha Moobilka & Server-ka',
      am: 'ዋና የሞባይል እና ባክኤንድ መሐንዲስ',
      ar: 'كبير مهندسي الجوال والأنظمة الخلفية',
    },
    bio: {
      en: 'Specializes in offline-first mobile engines, high-concurrency APIs, and reliable deployment pipelines across East Africa.',
      so: 'Khabiir ku ah abka moobilka ee shaqeeya internet la’aan iyo nidaamyada xogta ee degdegga ah.',
      am: 'ያለ ኢንተርኔት በሚሰሩ የሞባይል መተግበሪያዎች እና አስተማማኝ የሰርቨር ስርዓቶች ላይ ያተኮረ።',
      ar: 'متخصص في تطبيقات الجوال العاملة دون اتصال وبناء الواجهات البرمجية عالية الاعتمادية.',
    },
  },
  {
    id: 'hodan',
    name: 'Hodan Hassan',
    initials: 'HH',
    city: 'Mogadishu',
    specialty: 'Product Design & Motion',
    role: {
      en: 'Principal UI/UX & Interaction Designer',
      so: 'Naqshadeeyaha Sare ee UI/UX',
      am: 'ዋና የUI/UX እና መስተጋብር ዲዛይነር',
      ar: 'مصممة واجهات وتجربة المستخدم الرئيسية',
    },
    bio: {
      en: 'Crafts intuitive multilingual interfaces, design systems, and tactile 3D/motion experiences for web and mobile products.',
      so: 'Waxay naqshadaysaa muuqaallo casri ah oo ku hadla luuqado badan, fududna in la adeegsado.',
      am: 'ባለብዙ ቋንቋ ተስማሚ ገጾችን፣ የዲዛይን ስርዓቶችን እና ዘመናዊ እንቅስቃሴዎችን ትፈጥራለች።',
      ar: 'تصمم واجهات متعددة اللغات وأنظمة تصميم تفاعلية تجمع بين البساطة والفخامة.',
    },
  },
  {
    id: 'mahamed',
    name: 'Mahamed Farah',
    initials: 'MF',
    city: 'Jigjiga',
    specialty: 'Full-Stack Web & Cloud',
    role: {
      en: 'Full-Stack Web & QA Lead',
      so: 'Hoggaamiyaha Web-ka & Tayada',
      am: 'የሙሉ-ስታክ ድር እና ጥራት መሪ',
      ar: 'قائد تطوير الويب وضمان الجودة',
    },
    bio: {
      en: 'Leads institutional dashboards, database modeling, automated testing, and client support across Jigjiga and regional partners.',
      so: 'Wuxuu hoggaamiyaa dhismaha dashboard-yada hay’adaha, tayaynta koodhka, iyo taageerada macaamiisha.',
      am: 'የተቋማት ዳሽቦርዶችን፣ የውሂብ ጎታ አደረጃጀትን እና በጅግጅጋ የሚገኙ አጋሮችን ድጋፍ ይመራል።',
      ar: 'يقود تطوير لوحات التحكم المؤسسية وقواعد البيانات وضمان الجودة ودعم الشركاء في جيجيغا.',
    },
  },
];

export const SKILLS_AND_TOOLS = [
  {
    group: { en: 'Mobile', so: 'Moobilka', am: 'ሞባይል', ar: 'تطبيقات الجوال' },
    items: ['React Native', 'Flutter', 'TypeScript', 'Expo', 'Offline SQLite'],
  },
  {
    group: { en: 'Web & 3D', so: 'Web-ka & 3D', am: 'ድር እና 3D', ar: 'الويب والرسوميات' },
    items: ['React 19', 'Next.js', 'Three.js / WebGL', 'Tailwind CSS', 'Motion'],
  },
  {
    group: { en: 'Backend & Data', so: 'Server-ka & Xogta', am: 'ሰርቨር እና ውሂብ', ar: 'الخوادم والبيانات' },
    items: ['Node.js', 'Express', 'PostgreSQL', 'Firebase', 'REST & WebSockets'],
  },
  {
    group: { en: 'Design & Workflow', so: 'Naqshadda & Qalabka', am: 'ዲዛይን እና መሳሪያዎች', ar: 'التصميم وسير العمل' },
    items: ['Figma', 'Design Systems', 'RTL / i18n', 'CI/CD', 'Performance Audits'],
  },
];

export interface PricingTier {
  id: 'starter' | 'growth' | 'enterprise';
  price: string;
  recommended?: boolean;
  timeline: LocalizedText;
  name: LocalizedText;
  tagline: LocalizedText;
  features: LocalizedList;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    price: '$950',
    timeline: {
      en: '3–4 Weeks · Single Platform',
      so: '3–4 Toddobaad · Hal Aalad',
      am: '3–4 ሳምንታት · ነጠላ መድረክ',
      ar: '٣–٤ أسابيع · منصة واحدة',
    },
    name: {
      en: 'Starter MVP',
      so: 'Bilowga (MVP)',
      am: 'መነሻ (MVP)',
      ar: 'الباقة الأساسية',
    },
    tagline: {
      en: 'Ideal for cafe & hotel QR menus, gym check-in tools, or focused single-purpose apps.',
      so: 'Ku habboon liisaska QR ee maqaaxiyaha & hoteellada, jimicsiga, ama ababka fudud.',
      am: 'ለካፌ እና ሆቴል QR ሜኑዎች፣ ለጂም ወይም ለአንድ ዓላማ መተግበሪያዎች ተስማሚ።',
      ar: 'مثالية لقوائم المطاعم والفنادق الرقمية أو تطبيقات الأندية الصغيرة والمشاريع الناشئة.',
    },
    features: {
      en: [
        'Custom UI/UX design in Dark & Light mode',
        'Mobile app (Android/iOS) or responsive Web app',
        'Bilingual or multilingual interface support',
        'Cloud database setup & launch deployment',
        '30 days post-launch warranty',
      ],
      so: [
        'Naqshad gaar ah oo leh hab madow iyo iftiin',
        'App moobil ama web degdeg ah',
        'Taageero luuqado badan ah',
        'Xogta daruuraha (Cloud) iyo furitaanka',
        '30 maalmood oo dammaanad ah furitaanka kadib',
      ],
      am: [
        'በጨለማ እና ብርሃን ገጽታ የተሰራ ብጁ UI/UX ዲዛይን',
        'የሞባይል መተግበሪያ ወይም ፈጣን የድር ስርዓት',
        'ባለብዙ ቋንቋ ድጋፍ',
        'የክላውድ ዳታቤዝ እና የማስጀመር ስራ',
        'ከተለቀቀ በኋላ የ30 ቀን ድጋፍ',
      ],
      ar: [
        'تصميم واجهات مخصص بالوضعين الداكن والفاتح',
        'تطبيق جوال أو منصة ويب متجاوبة',
        'دعم متعدد اللغات مع اتجاه RTL',
        'إعداد قاعدة البيانات السحابية والنشر',
        'ضمان فني لمدة ٣٠ يوماً بعد الإطلاق',
      ],
    },
  },
  {
    id: 'growth',
    price: '$2,400',
    recommended: true,
    timeline: {
      en: '6–8 Weeks · Mobile + Admin Web',
      so: '6–8 Toddobaad · Moobil + Maamul Web',
      am: '6–8 ሳምንታት · ሞባይል + አስተዳደር',
      ar: '٦–٨ أسابيع · جوال + لوحة تحكم',
    },
    name: {
      en: 'Growth Suite',
      so: 'Xirmada Kobaca',
      am: 'የእድገት ጥቅል',
      ar: 'باقة النمو المتكاملة',
    },
    tagline: {
      en: 'Built for universities, attendance trackers, gyms, and multi-branch hospitality teams.',
      so: 'Loogu talagalay jaamacadaha, nidaamyada xaadirinta, jimicsiga, iyo ganacsiyada waaweyn.',
      am: 'ለዩኒቨርሲቲዎች፣ ለመገኘት መቆጣጠሪያዎች፣ ለጂሞች እና ለሆቴል ቡድኖች የተዘጋጀ።',
      ar: 'مصممة للجامعات وأنظمة الحضور والأندية الرياضية والضيافة متعددة الفروع.',
    },
    features: {
      en: [
        'iOS + Android mobile apps & Web Admin console',
        'Offline-first sync for low-connectivity areas',
        'QR check-in, analytics & CSV/PDF exports',
        'Full 4-language & RTL localization ready',
        '90 days priority support & team training',
      ],
      so: [
        'iOS + Android iyo Dashboard maamul oo web ah',
        'Shaqayn internet la’aan ah (Offline sync)',
        'Iskaanka QR, warbixinno, iyo dhoofinta CSV/PDF',
        'Taageero buuxda oo 4 luuqadood ah',
        '90 maalmood oo taageero degdeg ah & tababar',
      ],
      am: [
        'የiOS + Android መተግበሪያዎች እና የድር አስተዳደር ዳሽቦርድ',
        'ያለ ኢንተርኔት የሚሰራ የውሂብ ማመሳሰል',
        'የQR መገኘት፣ ትንተና እና PDF/CSV ሪፖርት',
        'የ4 ቋንቋዎች ሙሉ ድጋፍ',
        'የ90 ቀናት ቅድሚያ ድጋፍ እና የቡድን ስልጠና',
      ],
      ar: [
        'تطبيقات iOS وأندرويد مع لوحة تحكم ويب كاملة',
        'مزامنة ذكية للعمل حتى مع ضعف الإنترنت',
        'نظام مسح QR وتحليلات وتصدير تقارير PDF/CSV',
        'توطين كامل لأربع لغات واتجاه RTL',
        '٩٠ يوماً من الدعم ذي الأولوية وتدريب الفريق',
      ],
    },
  },
  {
    id: 'enterprise',
    price: '$4,800+',
    timeline: {
      en: '10+ Weeks · Custom Architecture',
      so: '10+ Toddobaad · Dhisme Gaar ah',
      am: '10+ ሳምንታት · ብጁ መዋቅር',
      ar: '١٠+ أسابيع · هيكلة مخصصة',
    },
    name: {
      en: 'Enterprise & Custom',
      so: 'Hay’adaha & Gaarka',
      am: 'የተቋማት እና ብጁ',
      ar: 'باقة المؤسسات والأنظمة الخاصة',
    },
    tagline: {
      en: 'For multi-city platforms, healthcare rosters, logistics fleets, and custom API integrations.',
      so: 'Nidaamyada magaalooyin badan ka shaqeeya, caafimaadka, gaarsiinta, iyo isku-xirka API.',
      am: 'በበርካታ ከተሞች ለሚሰሩ ተቋማት፣ ለህክምና ማዕከላት እና ለሎጂስቲክስ ስርዓቶች።',
      ar: 'للمنصات متعددة المدن والمنشآت الصحية وأساطيل التوصيل والتكامل البرمجي المخصص.',
    },
    features: {
      en: [
        'Dedicated system architecture & multi-role RBAC',
        'Custom payment, SMS & third-party API bridges',
        'High-availability database & automated backups',
        'Store publishing & enterprise security audit',
        'Dedicated engineering Slack/WhatsApp channel',
      ],
      so: [
        'Naqshad server oo gaar ah iyo maamulka doorka',
        'Isku-xirka lacag-bixinta, SMS, iyo API-yada kale',
        'Keydinta xogta oo toos ah iyo amni adag',
        'Daabacaadda dukaamada abka iyo hubinta amniga',
        'Kanaal toos ah oo lala xiriiro injineerrada',
      ],
      am: [
        'ብጁ የስርዓት መዋቅር እና የተጠቃሚ ሚና ቁጥጥር',
        'የክፍያ፣ የSMS እና የውጭ API ውህደት',
        'ከፍተኛ አስተማማኝነት ያለው ዳታቤዝ እና መጠባበቂያ',
        'የመተግበሪያ መደብር ህትመት እና የደህንነት ኦዲት',
        'ቀጥተኛ የምህንድስና ቡድን ግንኙነት',
      ],
      ar: [
        'هيكلة أنظمة مخصصة وصلاحيات متعددة المستويات',
        'ربط مخصص لبوابات الدفع والرسائل والواجهات البرمجية',
        'قواعد بيانات عالية التوافر ونسخ احتياطي تلقائي',
        'نشر على المتاجر وتدقيق أمني شامل',
        'قناة تواصل مباشرة ومخصصة مع المهندسين',
      ],
    },
  },
];

export const SUPPORT_RETAINER = {
  price: '$150',
  period: { en: '/ month', so: '/ bishii', am: '/ በወር', ar: '/ شهرياً' },
  title: {
    en: 'Monthly Care & Hosting Retainer',
    so: 'Daryeelka & Martigelinta Bisha',
    am: 'ወርሃዊ የድጋፍ እና ሆስቲንግ ጥቅል',
    ar: 'باقة الرعاية والاستضافة الشهرية',
  },
  description: {
    en: 'Optional ongoing uptime monitoring, database backups, OS compatibility updates, and priority bug fixes for live apps.',
    so: 'La socodka joogtada ah, kaydinta xogta, cusboonaysiinta nidaamka, iyo xallinta degdegga ah ee ababka shaqeeya.',
    am: 'ለሚሰሩ መተግበሪያዎች የስርዓት ክትትል፣ የዳታቤዝ መጠባበቂያ፣ የOS ማሻሻያ እና ፈጣን ጥገና።',
    ar: 'مراقبة مستمرة للاستقرار، نسخ احتياطي يومي، تحديثات الأنظمة، وإصلاحات فورية للتطبيقات العاملة.',
  },
};

