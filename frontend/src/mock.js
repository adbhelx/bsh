// بيانات مؤقتة - سيتم تعديلها لاحقاً

export const companyInfo = {
  name: 'مجموعة صالح الرياشي للتجارة والاستثمار',
  nameEn: 'Saleh Al-Rayashi Trading & Investment Group',
  tagline: 'شريكك الموثوق في حلول الطاقة والمعدات الصناعية',
  description: 'نحن مجموعة رائدة في اليمن متخصصة في توفير حلول الطاقة المتجددة والمعدات الزراعية والصناعية. نفخر بتقديم منتجات عالية الجودة وخدمات متميزة لعملائنا.',
  phone: '+967 777 123 456',
  email: 'info@saleh-alrayashi.com',
  whatsapp: '+967 777 123 456',
  address: 'صنعاء، الجمهورية اليمنية',
  workingHours: 'السبت - الخميس: 8:00 صباحاً - 5:00 مساءً'
};

export const services = [
  {
    id: 1,
    title: 'منظومة الطاقة المتجددة',
    description: 'حلول شاملة للطاقة الشمسية تشمل الألواح الشمسية والمضخات الشمسية وأنظمة الطاقة المتكاملة',
    icon: 'Sun',
    image: '/images/IMG-20251205-WA0006.jpg',
    features: [
      'ألواح شمسية عالية الكفاءة',
      'مضخات مياه شمسية',
      'أنظمة تخزين الطاقة',
      'حلول متكاملة للمنازل والمزارع'
    ]
  },
  {
    id: 2,
    title: 'المولدات الكهربائية',
    description: 'مولدات كهربائية بمختلف القدرات والأحجام لتلبية احتياجات المشاريع الصناعية والتجارية',
    icon: 'Zap',
    image: '/images/IMG-20251205-WA0005.jpg',
    features: [
      'مولدات ديزل وبنزين',
      'جميع القدرات والأحجام',
      'كفاءة عالية واستهلاك منخفض',
      'صيانة ودعم فني متواصل'
    ]
  },
  {
    id: 3,
    title: 'المعدات الزراعية',
    description: 'معدات وآلات زراعية حديثة لزيادة الإنتاجية وتحسين جودة المحاصيل',
    icon: 'Tractor',
    image: '/images/IMG-20251205-WA0002.jpg',
    features: [
      'مضخات مياه زراعية',
      'معدات ري حديثة',
      'آلات حصاد وزراعة',
      'أدوات وقطع غيار'
    ]
  },
  {
    id: 4,
    title: 'المعدات الصناعية والنفطية',
    description: 'معدات صناعية متطورة للقطاع النفطي والصناعات الثقيلة',
    icon: 'Factory',
    image: '/images/IMG-20251205-WA0007.jpg',
    features: [
      'معدات نفطية متخصصة',
      'أدوات صناعية ثقيلة',
      'قطع غيار أصلية',
      'حلول هندسية متكاملة'
    ]
  },
  {
    id: 5,
    title: 'المبيدات والأسمدة الزراعية',
    description: 'مبيدات وأسمدة زراعية عالية الجودة لحماية المحاصيل وزيادة الإنتاج',
    icon: 'Sprout',
    image: '/images/IMG-20251205-WA0008.jpg',
    features: [
      'مبيدات آمنة وفعالة',
      'أسمدة عضوية وكيميائية',
      'حلول وقائية وعلاجية',
      'استشارات زراعية متخصصة'
    ]
  }
];

export const galleryImages = [
  { id: 1, src: '/images/IMG-20251205-WA0002.jpg', alt: 'مضخات مياه زراعية', category: 'زراعي' },
  { id: 2, src: '/images/IMG-20251205-WA0003.jpg', alt: 'معدات ومنتجات', category: 'منتجات' },
  { id: 3, src: '/images/IMG-20251205-WA0004.jpg', alt: 'أجهزة ومعدات', category: 'معدات' },
  { id: 4, src: '/images/IMG-20251205-WA0005.jpg', alt: 'مولدات كهربائية', category: 'كهربائي' },
  { id: 5, src: '/images/IMG-20251205-WA0006.jpg', alt: 'أنظمة الطاقة الشمسية', category: 'طاقة' },
  { id: 6, src: '/images/IMG-20251205-WA0007.jpg', alt: 'معدات صناعية', category: 'صناعي' },
  { id: 7, src: '/images/IMG-20251205-WA0008.jpg', alt: 'منتجات زراعية', category: 'زراعي' },
  { id: 8, src: '/images/IMG-20251205-WA0009.jpg', alt: 'معدات متنوعة', category: 'منتجات' },
  { id: 9, src: '/images/IMG-20251205-WA0010.jpg', alt: 'أجهزة ومعدات متخصصة', category: 'معدات' },
  { id: 10, src: '/images/IMG-20251205-WA0011.jpg', alt: 'منتجات متنوعة', category: 'منتجات' },
  { id: 11, src: '/images/IMG-20251205-WA0012.jpg', alt: 'معدات وأدوات', category: 'معدات' }
];

export const stats = [
  { id: 1, number: '15+', label: 'سنوات من الخبرة' },
  { id: 2, number: '500+', label: 'عميل راضٍ' },
  { id: 3, number: '1000+', label: 'مشروع منجز' },
  { id: 4, number: '50+', label: 'منتج متنوع' }
];

export const features = [
  {
    id: 1,
    title: 'جودة عالية',
    description: 'منتجات ومعدات من أفضل الماركات العالمية',
    icon: 'Award'
  },
  {
    id: 2,
    title: 'أسعار تنافسية',
    description: 'أفضل الأسعار في السوق اليمني',
    icon: 'DollarSign'
  },
  {
    id: 3,
    title: 'دعم فني',
    description: 'فريق متخصص لتقديم الدعم والصيانة',
    icon: 'Wrench'
  },
  {
    id: 4,
    title: 'توصيل سريع',
    description: 'خدمة توصيل لجميع المحافظات',
    icon: 'Truck'
  }
];