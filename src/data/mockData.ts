import type { Category, Course, GalleryItem, NewsArticle, Statistic, Testimonial, Trainer } from '@/types';

/**
 * ALL MOCK DATA — editable sample content for design display.
 * Replace or regenerate via the Django API later; nothing here is official
 * institutional data except names/contact info documented in `utils/constants.ts`.
 */

const IMG = {
  classroom:
    'https://images.pexels.com/photos/7092447/pexels-photo-7092447.jpeg?auto=compress&cs=tinysrgb&w=1200',
  classroom2:
    'https://images.pexels.com/photos/8199168/pexels-photo-8199168.jpeg?auto=compress&cs=tinysrgb&w=1200',
  exam:
    'https://images.pexels.com/photos/6683675/pexels-photo-6683675.jpeg?auto=compress&cs=tinysrgb&w=1200',
  study:
    'https://images.pexels.com/photos/37852096/pexels-photo-37852096.jpeg?auto=compress&cs=tinysrgb&w=1200',
  lectureHall:
    'https://images.pexels.com/photos/31367502/pexels-photo-31367502.jpeg?auto=compress&cs=tinysrgb&w=1200',
  science:
    'https://images.pexels.com/photos/8471913/pexels-photo-8471913.jpeg?auto=compress&cs=tinysrgb&w=1200',
  science2:
    'https://images.pexels.com/photos/5427683/pexels-photo-5427683.jpeg?auto=compress&cs=tinysrgb&w=1200',
  english:
    'https://images.pexels.com/photos/5408919/pexels-photo-5408919.jpeg?auto=compress&cs=tinysrgb&w=1200',
  arabic:
    'https://images.pexels.com/photos/29256590/pexels-photo-29256590.jpeg?auto=compress&cs=tinysrgb&w=1200',
  books:
    'https://images.pexels.com/photos/29171843/pexels-photo-29171843.jpeg?auto=compress&cs=tinysrgb&w=1200',
  writing:
    'https://images.pexels.com/photos/32410282/pexels-photo-32410282.jpeg?auto=compress&cs=tinysrgb&w=1200',
  sewing:
    'https://images.pexels.com/photos/13206031/pexels-photo-13206031.jpeg?auto=compress&cs=tinysrgb&w=1200',
  sewing2:
    'https://images.pexels.com/photos/6461151/pexels-photo-6461151.jpeg?auto=compress&cs=tinysrgb&w=1200',
  electricity:
    'https://images.pexels.com/photos/14319099/pexels-photo-14319099.jpeg?auto=compress&cs=tinysrgb&w=1200',
  electricity2:
    'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1200',
  pastry:
    'https://images.pexels.com/photos/3983578/pexels-photo-3983578.jpeg?auto=compress&cs=tinysrgb&w=1200',
  pastry2:
    'https://images.pexels.com/photos/3983699/pexels-photo-3983699.jpeg?auto=compress&cs=tinysrgb&w=1200',
  pastry3:
    'https://images.pexels.com/photos/16135140/pexels-photo-16135140.jpeg?auto=compress&cs=tinysrgb&w=1200',
  makeup:
    'https://images.pexels.com/photos/6954005/pexels-photo-6954005.jpeg?auto=compress&cs=tinysrgb&w=1200',
  makeup2:
    'https://images.pexels.com/photos/8031803/pexels-photo-8031803.jpeg?auto=compress&cs=tinysrgb&w=1200',
  film:
    'https://images.pexels.com/photos/5642758/pexels-photo-5642758.jpeg?auto=compress&cs=tinysrgb&w=1200',
  film2:
    'https://images.pexels.com/photos/4625880/pexels-photo-4625880.jpeg?auto=compress&cs=tinysrgb&w=1200',
  kidsRobotics:
    'https://images.pexels.com/photos/7869084/pexels-photo-7869084.jpeg?auto=compress&cs=tinysrgb&w=1200',
  kidsRobotics2:
    'https://images.pexels.com/photos/7869245/pexels-photo-7869245.jpeg?auto=compress&cs=tinysrgb&w=1200',
  kidsComputers:
    'https://images.pexels.com/photos/10638070/pexels-photo-10638070.jpeg?auto=compress&cs=tinysrgb&w=1200',
  online:
    'https://images.pexels.com/photos/5212666/pexels-photo-5212666.jpeg?auto=compress&cs=tinysrgb&w=1200',
  online2:
    'https://images.pexels.com/photos/6937717/pexels-photo-6937717.jpeg?auto=compress&cs=tinysrgb&w=1200',
  graduation:
    'https://images.pexels.com/photos/7972741/pexels-photo-7972741.jpeg?auto=compress&cs=tinysrgb&w=1200',
  graduation2:
    'https://images.pexels.com/photos/7944181/pexels-photo-7944181.jpeg?auto=compress&cs=tinysrgb&w=1200',
  celebration:
    'https://images.pexels.com/photos/7713518/pexels-photo-7713518.jpeg?auto=compress&cs=tinysrgb&w=1200',
  teacher1:
    'https://images.pexels.com/photos/5905527/pexels-photo-5905527.jpeg?auto=compress&cs=tinysrgb&w=1200',
  teacher2:
    'https://images.pexels.com/photos/5905607/pexels-photo-5905607.jpeg?auto=compress&cs=tinysrgb&w=1200',
  teacher3:
    'https://images.pexels.com/photos/5212340/pexels-photo-5212340.jpeg?auto=compress&cs=tinysrgb&w=1200',
  teacher4:
    'https://images.pexels.com/photos/5427819/pexels-photo-5427819.jpeg?auto=compress&cs=tinysrgb&w=1200',
  studentsWorkshop:
    'https://images.pexels.com/photos/7868828/pexels-photo-7868828.jpeg?auto=compress&cs=tinysrgb&w=1200',
  kidsScreen:
    'https://images.pexels.com/photos/7743253/pexels-photo-7743253.jpeg?auto=compress&cs=tinysrgb&w=1200',
  portraitM1:
    'https://images.pexels.com/photos/9092308/pexels-photo-9092308.jpeg?auto=compress&cs=tinysrgb&w=800',
  portraitM2:
    'https://images.pexels.com/photos/7580994/pexels-photo-7580994.jpeg?auto=compress&cs=tinysrgb&w=800',
  portraitM3:
    'https://images.pexels.com/photos/10812247/pexels-photo-10812247.jpeg?auto=compress&cs=tinysrgb&w=800',
  portraitW1:
    'https://images.pexels.com/photos/40755637/pexels-photo-40755637.jpeg?auto=compress&cs=tinysrgb&w=800',
  portraitW2:
    'https://images.pexels.com/photos/20022691/pexels-photo-20022691.jpeg?auto=compress&cs=tinysrgb&w=800',
  portraitW3:
    'https://images.pexels.com/photos/8727530/pexels-photo-8727530.jpeg?auto=compress&cs=tinysrgb&w=800',
};

export const categoriesData: Category[] = [
  {
    id: 'cat-academic',
    slug: 'academic-support',
    icon: 'GraduationCap',
    image: IMG.exam,
    sortOrder: 1,
    name: { ar: 'الدعم المدرسي', fr: 'Soutien scolaire', en: 'Academic Support' },
    description: {
      ar: 'مرافقة تربوية لجميع المستويات من الطور الابتدائي إلى الثانوي، مع تحضير مكثف للبكالوريا وشهادة التعليم المتوسط.',
      fr: "Accompagnement pédagogique du primaire au lycée, avec préparation intensive au BAC et au BEM.",
      en: 'School coaching for every level from primary to secondary, with intensive BAC and BEM preparation.',
    },
  },
  {
    id: 'cat-languages',
    slug: 'languages',
    icon: 'Languages',
    image: IMG.english,
    sortOrder: 2,
    name: { ar: 'اللغات', fr: 'Langues', en: 'Languages' },
    description: {
      ar: 'دورات في الإنجليزية والفرنسية والألمانية لجميع المستويات، مع تركيز على المحادثة والتعبير.',
      fr: 'Cours d’anglais, de français et d’allemand tous niveaux, axés sur la conversation.',
      en: 'English, French, and German courses for all levels, with a conversation-first focus.',
    },
  },
  {
    id: 'cat-professional',
    slug: 'professional-training',
    icon: 'Wrench',
    image: IMG.sewing,
    sortOrder: 3,
    name: { ar: 'التكوين المهني', fr: 'Formation professionnelle', en: 'Professional Training' },
    description: {
      ar: 'تخصصات ميدانية عملية: الخياطة والتفصيل، التصوير ومونتاج الفيديو، الماكياج، الحلويات، الكهرباء الصناعية، والمزيد.',
      fr: 'Formations pratiques : couture, photo et montage vidéo, maquillage, pâtisserie, électricité et plus.',
      en: 'Hands-on trades: sewing and tailoring, photography and video editing, makeup, pastry, industrial electricity, and more.',
    },
  },
  {
    id: 'cat-children',
    slug: 'children-programs',
    icon: 'Blocks',
    image: IMG.kidsRobotics,
    sortOrder: 4,
    name: { ar: 'برامج الأطفال', fr: 'Programmes enfants', en: 'Children’s Programs' },
    description: {
      ar: 'أنشطة تربوية ممتعة للأطفال: الروبوتيك، البرمجة، أنشطة صيفية، وبرامج تحفيظ وتعليم مبكر.',
      fr: 'Activités éducatives pour enfants : robotique, programmation, activités estivales et éveil.',
      en: 'Fun educational programs for kids: robotics, programming, summer activities, and early learning.',
    },
  },
  {
    id: 'cat-online',
    slug: 'online-learning',
    icon: 'MonitorSmartphone',
    image: IMG.online,
    sortOrder: 5,
    name: { ar: 'التكوين عن بعد', fr: 'Apprentissage en ligne', en: 'Online Learning' },
    description: {
      ar: 'حصص مصغّرة عبر الإنترنت لغير القادرين على الحضور المباشر، بنفس جودة التأطير.',
      fr: 'Cours en ligne pour ceux qui ne peuvent pas se déplacer, avec la même qualité d’encadrement.',
      en: 'Live online sessions for those who cannot attend in person, with the same mentoring quality.',
    },
  },
];

export const trainersData: Trainer[] = [
  {
    id: 'tr-1',
    slug: 'amine-b',
    photo: IMG.portraitM1,
    experienceYears: 8,
    isSample: true,
    name: { ar: 'الأستاذ أمين بن يوسف', fr: 'M. Amine Ben Youcef', en: 'Mr. Amine Ben Youcef' },
    role: { ar: 'أستاذ اللغة الإنجليزية', fr: 'Professeur d’anglais', en: 'English Teacher' },
    bio: {
      ar: 'مدرب لغة إنجليزية شغوف بتبسيط القواعد وكسر حاجز الخوف من المحادثة، يواكب متعلميه حتى الوصول إلى الطلاقة.',
      fr: 'Formateur d’anglais passionné par la simplification de la grammaire et la perte de la peur de parler.',
      en: 'An English trainer passionate about simplifying grammar and breaking the fear of speaking, coaching learners to fluency.',
    },
    specializations: {
      ar: ['الإنجليزية العامة', 'التحضير لآيلتس', 'المحادثة'],
      fr: ['Anglais général', 'Préparation IELTS', 'Conversation'],
      en: ['General English', 'IELTS Preparation', 'Conversation'],
    },
  },
  {
    id: 'tr-2',
    slug: 'sara-m',
    photo: IMG.portraitW1,
    experienceYears: 6,
    isSample: true,
    name: { ar: 'الأستاذة سارة مرزوقي', fr: 'Mme Sara Marzouki', en: 'Ms. Sara Marzouki' },
    role: { ar: 'أستاذة اللغة الفرنسية', fr: 'Professeure de français', en: 'French Teacher' },
    bio: {
      ar: 'متخصصة في تدريس اللغة الفرنسية لغير الناطقين، تركّز على التقنيات الحديثة في التعبير الكتابي والشفهي.',
      fr: 'Spécialiste du français langue étrangère, axée sur l’expression écrite et orale avec des méthodes modernes.',
      en: 'Specialist in teaching French to non-native speakers, focused on modern written and oral expression techniques.',
    },
    specializations: {
      ar: ['اللغة الفرنسية', 'التعبير الكتابي', 'القواعد'],
      fr: ['Langue française', 'Expression écrite', 'Grammaire'],
      en: ['French Language', 'Written Expression', 'Grammar'],
    },
  },
  {
    id: 'tr-3',
    slug: 'khaled-t',
    photo: IMG.portraitM2,
    experienceYears: 10,
    isSample: true,
    name: { ar: 'الأستاذ خالد الطيب', fr: 'M. Khaled Tayeb', en: 'Mr. Khaled Tayeb' },
    role: {
      ar: 'مدرس الرياضيات والعلوم',
      fr: 'Professeur de maths et sciences',
      en: 'Math & Science Teacher',
    },
    bio: {
      ar: 'مدرس مخضرم في الدعم العلمي، يبسّط مفاهيم الرياضيات والعلوم الطبيعية بتقنيات تعتمد على الأمثلة والتجارب.',
      fr: 'Formateur expérimenté en soutien scientifique, il simplifie les maths et les sciences par des exemples concrets.',
      en: 'Veteran academic-support teacher who simplifies mathematics and sciences through examples and experiments.',
    },
    specializations: {
      ar: ['الرياضيات', 'العلوم الطبيعية', 'تحضير BAC/BEM'],
      fr: ['Mathématiques', 'Sciences', 'Préparation BAC/BEM'],
      en: ['Mathematics', 'Natural Sciences', 'BAC/BEM Prep'],
    },
  },
  {
    id: 'tr-4',
    slug: 'nadia-h',
    photo: IMG.portraitW2,
    experienceYears: 7,
    isSample: true,
    name: { ar: 'الأستاذة نادية حمدي', fr: 'Mme Nadia Hamdi', en: 'Ms. Nadia Hamdi' },
    role: { ar: 'مدربة الحلويات والماكياج', fr: 'Formatrice pâtisserie et maquillage', en: 'Pastry & Makeup Trainer' },
    bio: {
      ar: 'حرفية متمرسة في فنون الحلويات التقليدية والعصرية وأيضاً في التجميل، ترافق المتكوّنين من الصفر إلى الاحتراف.',
      fr: 'Artisane expérimentée en pâtisserie traditionnelle et moderne ainsi qu’en maquillage.',
      en: 'Skilled craftswoman in traditional and modern pastry arts and beauty, guiding learners from zero to professional.',
    },
    specializations: {
      ar: ['الحلويات التقليدية', 'الحلويات العصرية', 'الماكياج'],
      fr: ['Pâtisserie traditionnelle', 'Pâtisserie moderne', 'Maquillage'],
      en: ['Traditional Pastry', 'Modern Pastry', 'Makeup'],
    },
  },
  {
    id: 'tr-5',
    slug: 'omar-z',
    photo: IMG.portraitM3,
    experienceYears: 9,
    isSample: true,
    name: { ar: 'الأستاذ عمر زيتوني', fr: 'M. Omar Zitouni', en: 'Mr. Omar Zitouni' },
    role: { ar: 'مدرس البرمجة والروبوتيك', fr: 'Formateur programmation et robotique', en: 'Programming & Robotics Trainer' },
    bio: {
      ar: 'مهندس معلوماتية يقدّم ورشات البرمجة والروبوتيك للأطفال والشباب بأسلوب ترفيهي وتعليمي في نفس الوقت.',
      fr: 'Ingénieur en informatique, il anime des ateliers de programmation et robotique pour enfants et jeunes.',
      en: 'A software engineer delivering fun, educational programming and robotics workshops for kids and teens.',
    },
    specializations: {
      ar: ['البرمجة', 'الروبوتيك', 'المعلوماتية'],
      fr: ['Programmation', 'Robotique', 'Informatique'],
      en: ['Programming', 'Robotics', 'Computer Science'],
    },
  },
  {
    id: 'tr-6',
    slug: 'lina-a',
    photo: IMG.portraitW3,
    experienceYears: 5,
    isSample: true,
    name: { ar: 'الأستاذة لينة عوني', fr: 'Mme Lina Aouni', en: 'Ms. Lina Aouni' },
    role: { ar: 'مدربة التصوير والمونتاج', fr: 'Formatrice photo et montage vidéo', en: 'Photography & Video Editing Trainer' },
    bio: {
      ar: 'مصورة ومونتيرة محترفة، تُدرب على أساسيات التصوير الضوئي ومونتاج الفيديو باستعمال أشهر البرامج.',
      fr: 'Photographe et monteuse professionnelle, elle forme aux bases de la photo et du montage vidéo.',
      en: 'A professional photographer and editor training learners on photography basics and video editing with leading software.',
    },
    specializations: {
      ar: ['التصوير الضوئي', 'مونتاج الفيديو', 'التسويق البصري'],
      fr: ['Photographie', 'Montage vidéo', 'Marketing visuel'],
      en: ['Photography', 'Video Editing', 'Visual Marketing'],
    },
  },
];

export const coursesData: Course[] = [
  {
    id: 'c-1',
    slug: 'english-conversation',
    categoryId: 'cat-languages',
    image: IMG.english,
    status: 'open',
    level: 'all',
    formats: ['onsite', 'online'],
    durationWeeks: 12,
    sessionsPerWeek: 3,
    sessionDurationHours: 1.5,
    trainerId: 'tr-1',
    isFeatured: true,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'دورة اللغة الإنجليزية للمحادثة', fr: 'Cours d’anglais conversationnel', en: 'English Conversation Course' },
    summary: {
      ar: 'دورة مكثفة لتحسين الطلاقة في المحادثة الإنجليزية مع تطبيقات عملية يومية.',
      fr: 'Cours intensif pour améliorer votre fluidité en anglais avec des exercices pratiques.',
      en: 'An intensive course to boost your English speaking fluency with daily practical exercises.',
    },
    description: {
      ar: 'دورة شاملة في اللغة الإنجليزية تركز على المحادثة والتعبير عن النفس بثقة. تمر الدورة بثلاث مراحل: بناء الرصيد اللغوي، تطبيق المحادثة في مواقف حياتية، ثم محاكاة مقابلات العمل والمقابلات الشخصية.',
      fr: 'Un cours complet d’anglais axé sur la conversation et la confiance en soi. Trois phases : enrichissement du vocabulaire, mise en situation, puis simulation d’entretiens.',
      en: 'A comprehensive English course focused on conversation and confident self-expression. Three phases: vocabulary building, real-life speaking scenarios, then job and personal interview simulations.',
    },
    objectives: {
      ar: ['إكساب طلاقة في المحادثة اليومية', 'توسيع الرصيد اللغوي', 'إتقان التعبير عن الرأي بثقة', 'الاستعداد لمقابلات العمل بالإنجليزية'],
      fr: ['Gagner en fluidité au quotidien', 'Enrichir le vocabulaire', 'Exprimer ses opinions avec assurance', 'Se préparer aux entretiens en anglais'],
      en: ['Gain fluency in daily conversation', 'Expand vocabulary', 'Express opinions confidently', 'Prepare for English job interviews'],
    },
    modules: {
      ar: ['أساسيات النطق والاستماع', 'المحادثة في المواقف اليومية', 'الإنجليزية المهنية', 'مشاريع ومحاكاة واقعية'],
      fr: ['Bases de la prononciation et écoute', 'Conversation au quotidien', 'Anglais professionnel', 'Projets et mises en situation'],
      en: ['Pronunciation & listening foundations', 'Everyday conversation scenarios', 'Professional English', 'Projects and real-life simulations'],
    },
    audience: {
      ar: 'الطلبة والمهنيون والمتقدمون للعمل أو السفر الذين يرغبون في تحسين مهاراتهم الشفهية.',
      fr: 'Étudiants, professionnels et candidats à l’emploi ou au voyage souhaitant améliorer leur oral.',
      en: 'Students, professionals, and job or travel seekers who want to improve their speaking skills.',
    },
    certificate: {
      ar: 'شهادة إتمام من أسباير سكول في نهاية الدورة.',
      fr: 'Certificat de fin de cours Aspire School.',
      en: 'Certificate of completion from Aspire School at the end of the course.',
    },
    schedule: {
      ar: 'السبت، الاثنين، الأربعاء — 16:00 إلى 17:30',
      fr: 'Samedi, lundi, mercredi — 16h à 17h30',
      en: 'Saturday, Monday, Wednesday — 4:00 PM to 5:30 PM',
    },
  },
  {
    id: 'c-2',
    slug: 'french-expression',
    categoryId: 'cat-languages',
    image: IMG.arabic,
    status: 'open',
    level: 'intermediate',
    formats: ['onsite'],
    durationWeeks: 10,
    sessionsPerWeek: 2,
    sessionDurationHours: 2,
    trainerId: 'tr-2',
    isFeatured: true,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'دورة اللغة الفرنسية — التعبير والقواعد', fr: 'Cours de français — expression et grammaire', en: 'French Course — Expression & Grammar' },
    summary: {
      ar: 'تقوية قواعد اللغة الفرنسية والتعبير الكتابي والشفهي لتلاميذ المدارس والطلبة.',
      fr: 'Renforcement de la grammaire et de l’expression écrite et orale pour collégiens et lycéens.',
      en: 'Strengthening French grammar plus written and oral expression for school pupils and students.',
    },
    description: {
      ar: 'دورة موجهة لتحسين مستوى الفرنسية في التعبير الكتابي والشفهي، مع اهتمام خاص بالقواعد والإملاء والنصوص الأدبية. مثالية لتلاميذ الطور الثانوي والجامعيين.',
      fr: 'Un cours dédié à l’amélioration du français écrit et oral, avec un accent sur la grammaire, l’orthographe et les textes littéraires. Idéal pour lycéens et étudiants.',
      en: 'A course dedicated to improving written and oral French, with special attention to grammar, spelling, and literary texts. Ideal for secondary and university students.',
    },
    objectives: {
      ar: ['تقوية القواعد والإملاء', 'تحسين التعبير الكتابي', 'تنمية التعبير الشفهي', 'قراءة النصوص وتحليلها'],
      fr: ['Renforcer grammaire et orthographe', 'Améliorer l’écrit', 'Développer l’oral', 'Lire et analyser des textes'],
      en: ['Strengthen grammar and spelling', 'Improve written expression', 'Develop oral skills', 'Read and analyze texts'],
    },
    modules: {
      ar: ['مراجعة شاملة للقواعد', 'تقنيات التعبير الكتابي', 'قراءة ونصوص أدبية', 'مشاريع عرض شفهي'],
      fr: ['Révision grammaticale', 'Techniques d’expression écrite', 'Lecture et textes littéraires', 'Projets d’exposés oraux'],
      en: ['Comprehensive grammar review', 'Written expression techniques', 'Reading and literary texts', 'Oral presentation projects'],
    },
    audience: {
      ar: 'تلاميذ الطور الثانوي والطلبة الجامعيين، وأي شخص يرغب في تحسين مستواه في الفرنسية.',
      fr: 'Lycéens, étudiants et toute personne souhaitant progresser en français.',
      en: 'Secondary school pupils, university students, and anyone wishing to improve their French.',
    },
    certificate: {
      ar: 'شهادة إتمام من أسباير سكول.',
      fr: 'Certificat de fin de cours Aspire School.',
      en: 'Certificate of completion from Aspire School.',
    },
    schedule: {
      ar: 'الأحد والثلاثاء — 15:00 إلى 17:00',
      fr: 'Dimanche et mardi — 15h à 17h',
      en: 'Sunday and Tuesday — 3:00 PM to 5:00 PM',
    },
  },
  {
    id: 'c-3',
    slug: 'german-basics',
    categoryId: 'cat-languages',
    image: IMG.books,
    status: 'coming-soon',
    level: 'beginner',
    formats: ['onsite', 'online'],
    durationWeeks: 14,
    sessionsPerWeek: 2,
    sessionDurationHours: 2,
    trainerId: 'tr-1',
    isFeatured: false,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'أساسيات اللغة الألمانية A1', fr: 'Allemand débutant A1', en: 'German Basics A1' },
    summary: {
      ar: 'ابدأ من الصفر في تعلم اللغة الألمانية — المستوى A1 مع شهادة إتمام.',
      fr: 'Apprenez l’allemand de zéro — niveau A1 avec certificat de fin de cours.',
      en: 'Start learning German from scratch — A1 level with a completion certificate.',
    },
    description: {
      ar: 'دورة تأسيسية في اللغة الألمانية من الصفر للمبتدئين تماماً، تغطي الأبجدية، التحيات، الأرقام، والجمل الأساسية للتعريف بالنفس والاستعمال اليومي.',
      fr: 'Cours d’initiation à l’allemand pour grands débutants : alphabet, salutations, nombres et phrases de base.',
      en: 'A foundational German course for complete beginners covering the alphabet, greetings, numbers, and basic sentences for self-introduction and daily use.',
    },
    objectives: {
      ar: ['إتقان الأبجدية والنطق', 'التعريف بالنفس والاستعمال اليومي', 'بناء قواعد أساسية', 'الوصول لمستوى A1'],
      fr: ['Maîtriser l’alphabet et la prononciation', 'Se présenter et parler du quotidien', 'Construire des bases grammaticales', 'Atteindre le niveau A1'],
      en: ['Master the alphabet and pronunciation', 'Introduce yourself and handle daily situations', 'Build core grammar', 'Reach A1 level'],
    },
    modules: {
      ar: ['الأبجدية والأصوات', 'التحيات والتعريف بالنفس', 'الأرقام والتسوق والاتجاهات', 'ترسيخ ومحادثة بسيطة'],
      fr: ['Alphabet et sons', 'Salutations et présentation', 'Nombres, achats, orientations', 'Consolidation et petite conversation'],
      en: ['Alphabet and sounds', 'Greetings and self-introduction', 'Numbers, shopping, directions', 'Consolidation and simple conversation'],
    },
    audience: {
      ar: 'المبتدئون تماماً والراغبون في السفر أو الدراسة أو العمل في ألمانيا.',
      fr: 'Grands débutants et personnes envisageant de voyager, étudier ou travailler en Allemagne.',
      en: 'Complete beginners and those planning to travel, study, or work in Germany.',
    },
    certificate: {
      ar: 'شهادة إتمام من أسباير سكول (مستوى A1).',
      fr: 'Certificat de fin de cours Aspire School (niveau A1).',
      en: 'Certificate of completion from Aspire School (A1 level).',
    },
    schedule: {
      ar: 'يُحدد لاحقاً — قيد فتح باب الرغبات',
      fr: 'À définir — en cours de planification',
      en: 'To be confirmed — currently gathering interest',
    },
  },
  {
    id: 'c-4',
    slug: 'bac-preparation',
    categoryId: 'cat-academic',
    image: IMG.exam,
    status: 'open',
    level: 'advanced',
    formats: ['onsite', 'online'],
    durationWeeks: 24,
    sessionsPerWeek: 4,
    sessionDurationHours: 2,
    trainerId: 'tr-3',
    isFeatured: true,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'تحضير شهادة البكالوريا', fr: 'Préparation au BAC', en: 'BAC Preparation Program' },
    summary: {
      ar: 'برنامج مراجعة مكثف للبكالوريا في شعبة العلوم والرياضيات مع تدريبات وامتحانات تجريبية.',
      fr: 'Programme de révision intensive BAC (sciences et maths) avec examens blancs.',
      en: 'An intensive BAC revision program for science and math streams with mock exams.',
    },
    description: {
      ar: 'برنامج تحضيري شامل لشهادة البكالوريا يشمل مراجعة منهجية لجميع الدروس، تمارين تطبيقية، وامتحانات تجريبية في ظل التوقيت الرسمي. يشمل متابعة فردية لكل تلميذ.',
      fr: 'Programme complet de préparation au BAC : révision méthodique, exercices et examens blancs en temps réel. Suivi individuel inclus.',
      en: 'A complete BAC preparation program covering systematic revision, applied exercises, and timed mock exams. Includes individual follow-up for every pupil.',
    },
    objectives: {
      ar: ['مراجعة شاملة لمنهاج البكالوريا', 'إتقان منهجية حل المسائل', 'إدارة وقت الامتحان بفعالية', 'الاستعداد النفسي ليوم الامتحان'],
      fr: ['Réviser tout le programme BAC', 'Maîtriser la méthodologie de résolution', 'Gérer le temps de l’examen', 'Se préparer mentalement au jour J'],
      en: ['Full revision of the BAC syllabus', 'Master problem-solving methodology', 'Manage exam time effectively', 'Build mental readiness for exam day'],
    },
    modules: {
      ar: ['الرياضيات', 'العلوم الطبيعية', 'الفيزياء', 'امتحانات تجريبية وتصحيح مفصل'],
      fr: ['Mathématiques', 'Sciences naturelles', 'Physique', 'Examens blancs et correction détaillée'],
      en: ['Mathematics', 'Natural sciences', 'Physics', 'Mock exams and detailed correction'],
    },
    audience: {
      ar: 'تلاميذ السنة الثالثة ثانوي — شعب العلوم والرياضيات والتقني رياضي.',
      fr: 'Élèves de 3e année secondaire — filières sciences, mathématiques et technique.',
      en: 'Third-year secondary pupils — science, mathematics, and technical streams.',
    },
    certificate: {
      ar: 'تقرير متابعة دوري وشهادة مشاركة.',
      fr: 'Rapport de suivi et certificat de participation.',
      en: 'Regular progress report and a participation certificate.',
    },
    schedule: {
      ar: 'الجمعة والسبت — 09:00 إلى 13:00 + حصص مسائية',
      fr: 'Vendredi et samedi — 9h à 13h + séances du soir',
      en: 'Friday and Saturday — 9:00 AM to 1:00 PM + evening sessions',
    },
  },
  {
    id: 'c-5',
    slug: 'bem-preparation',
    categoryId: 'cat-academic',
    image: IMG.study,
    status: 'open',
    level: 'intermediate',
    formats: ['onsite'],
    durationWeeks: 20,
    sessionsPerWeek: 3,
    sessionDurationHours: 2,
    trainerId: 'tr-3',
    isFeatured: false,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'تحضير شهادة التعليم المتوسط (ب ب كالوريا)', fr: 'Préparation au BEM', en: 'BEM Preparation Program' },
    summary: {
      ar: 'مرافقة تربوية لتلاميذ الرابعة متوسط للتحضير لشهادة التعليم المتوسط بثقة.',
      fr: 'Accompagnement des élèves de 4e année moyenne pour le BEM en toute confiance.',
      en: 'Educational coaching for fourth-year middle school pupils to face the BEM exam confidently.',
    },
    description: {
      ar: 'برنامج دعم مكثف لتلاميذ الرابعة متوسط يغطي المواد الأساسية مع تركيز على المنهجية والتمارين النموذجية وامتحانات تجريبية.',
      fr: 'Programme de soutien intensif pour 4AM couvrant les matières clés, la méthodologie et des examens blancs.',
      en: 'An intensive support program for fourth-year middle school pupils covering core subjects with focus on methodology, model exercises, and mock exams.',
    },
    objectives: {
      ar: ['تثبيت أساسيات المواد الأساسية', 'إتقان منهجية الامتحان', 'زيادة الثقة وتقليل التوتر'],
      fr: ['Consolider les bases des matières clés', 'Maîtriser la méthodologie d’examen', 'Gagner en confiance et réduire le stress'],
      en: ['Solidify core subject foundations', 'Master exam methodology', 'Boost confidence and reduce stress'],
    },
    modules: {
      ar: ['الرياضيات', 'اللغة العربية', 'اللغات الأجنبية', 'علوم الطبيعة والحياة'],
      fr: ['Mathématiques', 'Langue arabe', 'Langues étrangères', 'Sciences naturelles'],
      en: ['Mathematics', 'Arabic language', 'Foreign languages', 'Natural sciences'],
    },
    audience: {
      ar: 'تلاميذ السنة الرابعة متوسط المحضرون لشهادة التعليم المتوسط.',
      fr: 'Élèves de 4e année moyenne préparant le BEM.',
      en: 'Fourth-year middle school pupils preparing for the BEM exam.',
    },
    certificate: {
      ar: 'شهادة مشاركة وتقرير متابعة.',
      fr: 'Certificat de participation et rapport de suivi.',
      en: 'Participation certificate and progress report.',
    },
    schedule: {
      ar: 'الخميس والسبت — 14:00 إلى 17:00',
      fr: 'Jeudi et samedi — 14h à 17h',
      en: 'Thursday and Saturday — 2:00 PM to 5:00 PM',
    },
  },
  {
    id: 'c-6',
    slug: 'sewing-tailoring',
    categoryId: 'cat-professional',
    image: IMG.sewing,
    status: 'open',
    level: 'beginner',
    formats: ['onsite'],
    durationWeeks: 16,
    sessionsPerWeek: 2,
    sessionDurationHours: 3,
    trainerId: 'tr-4',
    isFeatured: true,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'الخياطة والتفصيل', fr: 'Couture et confection', en: 'Sewing & Tailoring' },
    summary: {
      ar: 'تعلّم فن الخياطة والتفصيل من القص إلى الخياطة النهائية بيدك الخاصة.',
      fr: 'Apprenez la couture et la confection, de la coupe à la finition, de vos propres mains.',
      en: 'Learn the art of sewing and tailoring from cutting to final stitching with your own hands.',
    },
    description: {
      ar: 'دورة عملية شاملة في الخياطة والتفصيل تشمل القص، التفصيل، الخياطة باليد وبالآلة، وتنفيذ قطع كاملة من الملابس النسائية والرجالية والأطفال.',
      fr: 'Cours pratique complet de couture : coupe, patronage, couture main et machine, réalisation de pièces complètes.',
      en: 'A comprehensive hands-on sewing and tailoring course covering cutting, pattern making, hand and machine sewing, and completing full garments for women, men, and children.',
    },
    objectives: {
      ar: ['إتقان استعمال آلة الخياطة', 'القص والتفصيل حسب المقاسات', 'تنفيذ قطع ملابس كاملة', 'اكتساب مهارة قابلة للدخل'],
      fr: ['Maîtriser la machine à coudre', 'Couper et patronner aux bonnes mesures', 'Réaliser des pièces complètes', 'Acquérir une compétence monnayable'],
      en: ['Master the sewing machine', 'Cut and pattern to measurements', 'Complete full garments', 'Build an income-ready skill'],
    },
    modules: {
      ar: ['مقدمة وأدوات المهنة', 'القص والتفصيل', 'الخياطة بالآلة', 'مشروع نهائي: قطعة كاملة'],
      fr: ['Introduction et outils du métier', 'Coupe et patronage', 'Couture machine', 'Projet final : une pièce complète'],
      en: ['Introduction and trade tools', 'Cutting and pattern making', 'Machine sewing', 'Final project: a complete garment'],
    },
    audience: {
      ar: 'النساء والرجال الراغبون في اكتساب مهارة حرفية أو بدء مشروع خاص.',
      fr: 'Femmes et hommes souhaitant acquérir un savoir-faire ou lancer un projet.',
      en: 'Women and men looking to gain a craft skill or start their own venture.',
    },
    certificate: {
      ar: 'شهادة إتمام تكوين من أسباير سكول.',
      fr: 'Certificat de fin de formation Aspire School.',
      en: 'Training completion certificate from Aspire School.',
    },
    schedule: {
      ar: 'الأحد والثلاثاء — 14:00 إلى 17:00',
      fr: 'Dimanche et mardi — 14h à 17h',
      en: 'Sunday and Tuesday — 2:00 PM to 5:00 PM',
    },
  },
  {
    id: 'c-7',
    slug: 'photography-video-editing',
    categoryId: 'cat-professional',
    image: IMG.film,
    status: 'open',
    level: 'beginner',
    formats: ['onsite', 'online'],
    durationWeeks: 8,
    sessionsPerWeek: 2,
    sessionDurationHours: 2,
    trainerId: 'tr-6',
    isFeatured: true,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'التصوير ومونتاج الفيديو', fr: 'Photographie et montage vidéo', en: 'Photography & Video Editing' },
    summary: {
      ar: 'من أساسيات التصوير إلى المونتاج الاحترافي — أطلق إبداعك البصري.',
      fr: 'Des bases de la photo au montage pro — libérez votre créativité visuelle.',
      en: 'From photography fundamentals to professional editing — unleash your visual creativity.',
    },
    description: {
      ar: 'دورة متكاملة في التصوير الضوئي ومونتاج الفيديو تغطي التكوين، الإضاءة، التحرير، وأشهر برامج المونتاج، مع مشاريع تطبيقية حقيقية.',
      fr: 'Cours complet de photo et montage vidéo : composition, lumière, édition et logiciels majeurs, avec projets réels.',
      en: 'A complete photography and video editing course covering composition, lighting, editing, and leading software, with real applied projects.',
    },
    objectives: {
      ar: ['فهم أساسيات التصوير والتكوين', 'التعامل مع الإضاءة الطبيعية والصناعية', 'مونتاج فيديو احترافي', 'بناء معرض أعمال شخصي'],
      fr: ['Comprendre les bases de la photo et de la composition', 'Gérer lumière naturelle et artificielle', 'Monter des vidéos pro', 'Construire un portfolio'],
      en: ['Understand photography and composition basics', 'Handle natural and artificial lighting', 'Edit videos professionally', 'Build a personal portfolio'],
    },
    modules: {
      ar: ['أساسيات الكاميرا والتكوين', 'الإضاءة', 'مونتاج الفيديو', 'مشروع تخرج: فيلم قصير'],
      fr: ['Bases de la caméra et composition', 'Éclairage', 'Montage vidéo', 'Projet final : court-métrage'],
      en: ['Camera and composition basics', 'Lighting', 'Video editing', 'Final project: a short film'],
    },
    audience: {
      ar: 'المبدعون، أصحاب المشاريع، والراغبون في العمل الحر في صناعة المحتوى.',
      fr: 'Créatifs, entrepreneurs et freelances de la création de contenu.',
      en: 'Creatives, business owners, and freelancers in content creation.',
    },
    certificate: {
      ar: 'شهادة إتمام تكوين من أسباير سكول.',
      fr: 'Certificat de fin de formation Aspire School.',
      en: 'Training completion certificate from Aspire School.',
    },
    schedule: {
      ar: 'الاثنين والأربعاء — 18:00 إلى 20:00',
      fr: 'Lundi et mercredi — 18h à 20h',
      en: 'Monday and Wednesday — 6:00 PM to 8:00 PM',
    },
  },
  {
    id: 'c-8',
    slug: 'traditional-modern-pastry',
    categoryId: 'cat-professional',
    image: IMG.pastry,
    status: 'open',
    level: 'all',
    formats: ['onsite'],
    durationWeeks: 10,
    sessionsPerWeek: 2,
    sessionDurationHours: 3,
    trainerId: 'tr-4',
    isFeatured: false,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'الحلويات التقليدية والعصرية', fr: 'Pâtisserie traditionnelle et moderne', en: 'Traditional & Modern Pastry' },
    summary: {
      ar: 'أسرار الحلويات الجزائرية التقليدية والعالمية العصرية في دورة واحدة عملية.',
      fr: 'Les secrets de la pâtisserie algérienne et internationale en un seul cours pratique.',
      en: 'The secrets of traditional Algerian and modern international pastries in one hands-on course.',
    },
    description: {
      ar: 'دورة عملية في فن الحلويات تشمل الحلويات التقليدية الجزائرية، الحلويات العالمية العصرية، تقنيات التزيين، وأساسيات إدارة مشروع حلويات منزلي.',
      fr: 'Cours pratique de pâtisserie : douceurs traditionnelles algériennes, pâtisserie moderne, techniques de décoration et bases d’un projet à domicile.',
      en: 'A practical pastry course covering traditional Algerian sweets, modern international pastries, decoration techniques, and the basics of running a home pastry business.',
    },
    objectives: {
      ar: ['إعداد الحلويات التقليدية بإتقان', 'تقنيات الحلويات العصرية', 'التزيين والتقديم الاحترافي', 'أساسيات البيع والتسويق'],
      fr: ['Réussir les douceurs traditionnelles', 'Techniques modernes', 'Décoration et présentation pro', 'Bases de la vente et du marketing'],
      en: ['Perfect traditional Algerian sweets', 'Modern pastry techniques', 'Professional decoration and presentation', 'Sales and marketing basics'],
    },
    modules: {
      ar: ['مقدمة وأدوات', 'حلويات تقليدية', 'حلويات عصرية', 'تزيين ومشروع نهائي'],
      fr: ['Introduction et outils', 'Douceurs traditionnelles', 'Pâtisserie moderne', 'Décoration et projet final'],
      en: ['Introduction and tools', 'Traditional sweets', 'Modern pastries', 'Decoration and final project'],
    },
    audience: {
      ar: 'عشاق الحلويات والراغبات في بدء مشروع منزلي مربح.',
      fr: 'Passionnés de pâtisserie et personnes visant un projet à domicile.',
      en: 'Pastry lovers and those aiming to launch a profitable home business.',
    },
    certificate: {
      ar: 'شهادة إتمام تكوين من أسباير سكول.',
      fr: 'Certificat de fin de formation Aspire School.',
      en: 'Training completion certificate from Aspire School.',
    },
    schedule: {
      ar: 'السبت والأربعاء — 14:00 إلى 17:00',
      fr: 'Samedi et mercredi — 14h à 17h',
      en: 'Saturday and Wednesday — 2:00 PM to 5:00 PM',
    },
  },
  {
    id: 'c-9',
    slug: 'makeup-arts',
    categoryId: 'cat-professional',
    image: IMG.makeup,
    status: 'coming-soon',
    level: 'beginner',
    formats: ['onsite'],
    durationWeeks: 8,
    sessionsPerWeek: 2,
    sessionDurationHours: 2,
    trainerId: 'tr-4',
    isFeatured: false,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'فنون الماكياج', fr: 'Arts du maquillage', en: 'Makeup Arts' },
    summary: {
      ar: 'دورة عملية في فنون الماكياج — من إعداد البشرة إلى الإطلالات المناسبة للمناسبات.',
      fr: 'Cours pratique de maquillage — de la préparation de la peau aux looks événementiels.',
      en: 'A hands-on makeup course — from skin preparation to event-ready looks.',
    },
    description: {
      ar: 'دورة في فنون الماكياج تشمل تحضير البشرة، تقنيات الماكياج النهاري والمسائي، ماكياج العروس، وأدوات المهنة وأصناف المنتجات.',
      fr: 'Cours de maquillage : préparation de la peau, maquillage de jour et de soir, maquillage de mariée, outils et produits.',
      en: 'A makeup course covering skin preparation, day and evening techniques, bridal makeup, plus professional tools and product categories.',
    },
    objectives: {
      ar: ['تحضير البشرة بشكل احترافي', 'إتقان الماكياج النهاري والمسائي', 'ماكياج العروس والمناسبات', 'بناء مجموعة أدوات شخصية'],
      fr: ['Préparer la peau comme une pro', 'Maîtriser le maquillage jour et soir', 'Maquillage de mariée et événements', 'Construire sa trousse personnelle'],
      en: ['Prepare skin professionally', 'Master day and evening makeup', 'Bridal and event makeup', 'Build a personal kit'],
    },
    modules: {
      ar: ['مقدمة وأدوات', 'تحضير البشرة', 'تقنيات الماكياج', 'ماكياج العروس'],
      fr: ['Introduction et outils', 'Préparation de la peau', 'Techniques de maquillage', 'Maquillage de mariée'],
      en: ['Introduction and tools', 'Skin preparation', 'Makeup techniques', 'Bridal makeup'],
    },
    audience: {
      ar: 'الراغبات في الاحتراف في عالم التجميل أو تقديم الخدمة كعمل حر.',
      fr: 'Personnes souhaitant se professionnaliser en beauté ou travailler en freelance.',
      en: 'Those aiming to go professional in beauty or offer freelance services.',
    },
    certificate: {
      ar: 'شهادة إتمام تكوين من أسباير سكول.',
      fr: 'Certificat de fin de formation Aspire School.',
      en: 'Training completion certificate from Aspire School.',
    },
    schedule: {
      ar: 'يُحدد لاحقاً — قيد فتح باب الرغبات',
      fr: 'À définir — en cours de planification',
      en: 'To be confirmed — currently gathering interest',
    },
  },
  {
    id: 'c-10',
    slug: 'industrial-electricity',
    categoryId: 'cat-professional',
    image: IMG.electricity,
    status: 'open',
    level: 'beginner',
    formats: ['onsite'],
    durationWeeks: 12,
    sessionsPerWeek: 2,
    sessionDurationHours: 3,
    trainerId: 'tr-5',
    isFeatured: false,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'الكهرباء الصناعية', fr: 'Électricité industrielle', en: 'Industrial Electricity' },
    summary: {
      ar: 'تعلّم أساسيات الكهرباء الصناعية والقراءة التقنية للمخططات والتمديدات.',
      fr: 'Apprenez les bases de l’électricité industrielle, la lecture de schémas et le câblage.',
      en: 'Learn industrial electricity fundamentals, technical diagram reading, and wiring.',
    },
    description: {
      ar: 'دورة ميدانية في الكهرباء الصناعية تغطي المفاهيم الأساسية، التمديدات، القراءة التقنية للمخططات، الصيانة، والسلامة المهنية.',
      fr: 'Cours pratique d’électricité industrielle : concepts clés, câblage, lecture de schémas, maintenance et sécurité.',
      en: 'A hands-on industrial electricity course covering core concepts, wiring, technical diagram reading, maintenance, and workplace safety.',
    },
    objectives: {
      ar: ['فهم المفاهيم الأساسية للكهرباء', 'قراءة المخططات التقنية', 'إنجاز التمديدات بأمان', 'إجراء الصيانة الأولية'],
      fr: ['Comprendre les bases de l’électricité', 'Lire les schémas techniques', 'Réaliser un câblage sécurisé', 'Effectuer une maintenance de premier niveau'],
      en: ['Understand electricity fundamentals', 'Read technical diagrams', 'Perform safe wiring', 'Carry out first-level maintenance'],
    },
    modules: {
      ar: ['أساسيات الكهرباء', 'التمديدات والتركيب', 'قراءة المخططات', 'الصيانة والسلامة'],
      fr: ['Bases de l’électricité', 'Câblage et installation', 'Lecture de schémas', 'Maintenance et sécurité'],
      en: ['Electricity fundamentals', 'Wiring and installation', 'Diagram reading', 'Maintenance and safety'],
    },
    audience: {
      ar: 'الشباب الباحثون عن مهنة تقنية مطلوبة وسريع التشغيل.',
      fr: 'Jeunes en quête d’un métier technique recherché et rapidement employable.',
      en: 'Young people seeking a high-demand, quickly employable technical trade.',
    },
    certificate: {
      ar: 'شهادة إتمام تكوين من أسباير سكول.',
      fr: 'Certificat de fin de formation Aspire School.',
      en: 'Training completion certificate from Aspire School.',
    },
    schedule: {
      ar: 'السبت والخميس — 15:00 إلى 18:00',
      fr: 'Samedi et jeudi — 15h à 18h',
      en: 'Saturday and Thursday — 3:00 PM to 5:00 PM',
    },
  },
  {
    id: 'c-11',
    slug: 'programming-robotics-kids',
    categoryId: 'cat-children',
    image: IMG.kidsRobotics,
    status: 'open',
    level: 'beginner',
    formats: ['onsite'],
    durationWeeks: 12,
    sessionsPerWeek: 1,
    sessionDurationHours: 2,
    trainerId: 'tr-5',
    isFeatured: true,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'البرمجة والروبوتيك للأطفال', fr: 'Programmation et robotique pour enfants', en: 'Programming & Robotics for Kids' },
    summary: {
      ar: 'ورشات ممتعة تعرّف الأطفال على البرمجة والروبوتيك من خلال مشاريع شيّقة.',
      fr: 'Ateliers ludiques initiant les enfants à la programmation et la robotique via des projets.',
      en: 'Fun workshops introducing kids to programming and robotics through exciting projects.',
    },
    description: {
      ar: 'برنامج ترفيهي تعليمي للأطفال من 8 إلى 14 سنة يقدّم مفاهيم البرمجة والروبوتيك عبر مشاريع تفاعلية تحفز التفكير المنطقي والإبداع.',
      fr: 'Programme éducatif pour les 8-14 ans introduisant programmation et robotique par des projets interactifs stimulant logique et créativité.',
      en: 'An educational program for ages 8–14 introducing programming and robotics concepts through interactive projects that spark logical thinking and creativity.',
    },
    objectives: {
      ar: ['فهم منطق البرمجة', 'بناء روبوتات بسيطة', 'تنمية التفكير المنطقي والإبداع', 'العمل الجماعي في مشاريع'],
      fr: ['Comprendre la logique de programmation', 'Construire des robots simples', 'Développer logique et créativité', 'Travailler en équipe sur des projets'],
      en: ['Understand programming logic', 'Build simple robots', 'Develop logical and creative thinking', 'Collaborate on team projects'],
    },
    modules: {
      ar: ['مقدمة في البرمجة', 'المشاريع التفاعلية', 'بناء الروبوتات', 'معرض المشاريع'],
      fr: ['Introduction à la programmation', 'Projets interactifs', 'Construction de robots', 'Exposition des projets'],
      en: ['Introduction to programming', 'Interactive projects', 'Robot building', 'Project showcase'],
    },
    audience: {
      ar: 'الأطفال من 8 إلى 14 سنة الفضوليون في التكنولوجيا.',
      fr: 'Enfants de 8 à 14 ans curieux de technologie.',
      en: 'Curious kids aged 8 to 14 interested in technology.',
    },
    certificate: {
      ar: 'شهادة مشاركة وإنجاز مشروع.',
      fr: 'Certificat de participation et de projet réalisé.',
      en: 'Participation and project-completion certificate.',
    },
    schedule: {
      ar: 'السبت — 10:00 إلى 12:00',
      fr: 'Samedi — 10h à 12h',
      en: 'Saturday — 10:00 AM to 12:00 PM',
    },
  },
  {
    id: 'c-12',
    slug: 'online-english-boost',
    categoryId: 'cat-online',
    image: IMG.online2,
    status: 'open',
    level: 'all',
    formats: ['online'],
    durationWeeks: 8,
    sessionsPerWeek: 2,
    sessionDurationHours: 1.5,
    trainerId: 'tr-1',
    isFeatured: false,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'الإنجليزية عن بعد — برنامج مكثف', fr: 'Anglais en ligne — programme intensif', en: 'Online English Boost' },
    summary: {
      ar: 'حصص إنجليزية مباشرة عبر الإنترنت لغير القادرين على الحضور المباشر.',
      fr: 'Cours d’anglais en direct en ligne pour ceux qui ne peuvent pas se déplacer.',
      en: 'Live online English sessions for those who cannot attend in person.',
    },
    description: {
      ar: 'برنامج إنجليزي عن بعد بحصص مباشرة عبر الإنترنت، مع تمارين تفاعلية ومتابعة أسبوعية عبر منصة إلكترونية سهلة الاستعمال.',
      fr: 'Programme d’anglais à distance avec cours en direct, exercices interactifs et suivi hebdomadaire sur une plateforme simple.',
      en: 'A remote English program with live online sessions, interactive exercises, and weekly follow-up through an easy-to-use platform.',
    },
    objectives: {
      ar: ['تحسين المهارات الشفهية عن بعد', 'مرونة كاملة في الجدولة', 'متابعة ذاتية عبر تمارين إلكترونية'],
      fr: ['Améliorer l’oral à distance', 'Flexibilité totale des horaires', 'Autonomie via des exercices en ligne'],
      en: ['Improve speaking skills remotely', 'Full scheduling flexibility', 'Self-paced practice with online exercises'],
    },
    modules: {
      ar: ['حصص مباشرة تفاعلية', 'تمارين إلكترونية أسبوعية', 'محادثات جماعية افتراضية'],
      fr: ['Cours en direct interactifs', 'Exercices hebdomadaires en ligne', 'Conversations de groupe virtuelles'],
      en: ['Interactive live sessions', 'Weekly online exercises', 'Virtual group conversations'],
    },
    audience: {
      ar: 'الموظفون، سكان المناطق البعيدة، وأصحاب الجداول المزدحمة.',
      fr: 'Salariés, habitants de zones éloignées et personnes très occupées.',
      en: 'Employees, residents of remote areas, and busy professionals.',
    },
    certificate: {
      ar: 'شهادة إتمام من أسباير سكول.',
      fr: 'Certificat de fin de cours Aspire School.',
      en: 'Certificate of completion from Aspire School.',
    },
    schedule: {
      ar: 'الثلاثاء والخميس — 19:00 إلى 20:30 (عبر الإنترنت)',
      fr: 'Mardi et jeudi — 19h à 20h30 (en ligne)',
      en: 'Tuesday and Thursday — 7:00 PM to 8:30 PM (online)',
    },
  },
  {
    id: 'c-13',
    slug: 'kids-summer-activities',
    categoryId: 'cat-children',
    image: IMG.kidsScreen,
    status: 'closed',
    level: 'all',
    formats: ['onsite'],
    durationWeeks: 6,
    sessionsPerWeek: 3,
    sessionDurationHours: 3,
    trainerId: 'tr-5',
    isFeatured: false,
    isSample: true,
    priceNote: {
      ar: 'سعر توضيحي — اتصل بنا للتفاصيل',
      fr: 'Tarif indicatif — contactez-nous',
      en: 'Sample price note — contact us for details',
    },
    title: { ar: 'الأنشطة الصيفية التعليمية', fr: 'Activités estivales éducatives', en: 'Educational Summer Activities' },
    summary: {
      ar: 'برنامج صيفي ممتع يجمع بين التعليم والترفيه والأمان للأطفال.',
      fr: 'Programme estival alliant éducation, amusement et sécurité pour les enfants.',
      en: 'A fun summer program blending education, entertainment, and safety for kids.',
    },
    description: {
      ar: 'ننشئ بيئة صيفية مثالية لأطفالكم تجمع بين المرح والتعليم: ورشات إبداعية، أنشطة ثقافية، رياضية، وترفيهية. البرنامج مغلق حالياً — تابعونا للإعلان عن الدفعة القادمة.',
      fr: 'Un été idéal pour vos enfants mêlant amusement et apprentissage : ateliers créatifs, activités culturelles et sportives. Programme actuellement fermé — restez informés.',
      en: 'An ideal summer environment for your children blending fun and learning: creative workshops, cultural, sports, and recreational activities. Currently closed — stay tuned for the next batch.',
    },
    objectives: {
      ar: ['تنمية الإبداع والمهارات الحركية', 'اكتساب صداقات جديدة', 'استثمار العطلة الصيفية بشكل إيجابي'],
      fr: ['Développer créativité et motricité', 'Se faire de nouveaux amis', 'Profiter positivement des vacances'],
      en: ['Develop creativity and motor skills', 'Make new friends', 'Make positive use of the summer break'],
    },
    modules: {
      ar: ['ورشات فنية وإبداعية', 'أنشطة ثقافية وترفيهية', 'رحلات وأنشطة رياضية'],
      fr: ['Ateliers artistiques', 'Activités culturelles et ludiques', 'Sorties et activités sportives'],
      en: ['Art and creativity workshops', 'Cultural and recreational activities', 'Trips and sports activities'],
    },
    audience: {
      ar: 'الأطفال من 6 إلى 12 سنة خلال العطلة الصيفية.',
      fr: 'Enfants de 6 à 12 ans pendant les vacances d’été.',
      en: 'Children aged 6 to 12 during the summer break.',
    },
    certificate: {
      ar: 'شهادة مشاركة.',
      fr: 'Certificat de participation.',
      en: 'Participation certificate.',
    },
    schedule: {
      ar: 'يوليو وأغسطس — الأحد، الثلاثاء، الخميس 10:00 إلى 13:00',
      fr: 'Juillet-août — dimanche, mardi, jeudi 10h à 13h',
      en: 'July–August — Sunday, Tuesday, Thursday 10:00 AM to 1:00 PM',
    },
  },
];

export const newsData: NewsArticle[] = [
  {
    id: 'n-1',
    slug: 'new-semester-open',
    publishedAt: '2026-09-05',
    image: IMG.graduation,
    isSample: true,
    title: {
      ar: 'انطلاق التسجيل للدورة الجديدة',
      fr: "Ouverture des inscriptions pour la nouvelle session",
      en: 'Registration Opens for the New Session',
    },
    tag: { ar: 'تسجيل', fr: 'Inscriptions', en: 'Enrollment' },
    excerpt: {
      ar: 'أعلنت إدارة أسباير سكول عن فتح باب التسجيل للدورة الجديدة في جميع البرامج — الأماكن محدودة.',
      fr: "La direction d'Aspire School annonce l'ouverture des inscriptions pour la nouvelle session dans tous les programmes — places limitées.",
      en: 'Aspire School administration announces open registration for the new session across all programs — limited seats.',
    },
    body: {
      ar: [
        'يسرّ إدارة أسباير سكول أن تعلن عن فتح باب التسجيل للدورة التكوينية الجديدة في جميع البرامج: الدعم المدرسي، اللغات، والتكوين المهني.',
        'يُنصح بالتسجيل المبكر نظراً لمحدودية المقاعد في بعض الدورات. يمكنكم التسجيل مباشرة من الموقع أو بالاتصال بنا.',
        'لمزيد من المعلومات، تفضلوا بزيارتنا في المركز أو التواصل عبر الهاتف أو واتساب.',
      ],
      fr: [
        "La direction d'Aspire School a le plaisir d'annoncer l'ouverture des inscriptions pour la nouvelle session dans tous les programmes : soutien scolaire, langues et formation professionnelle.",
        "Une inscription anticipée est recommandée en raison du nombre limité de places dans certains cours. Inscrivez-vous directement sur le site ou par téléphone.",
        "Pour plus d'informations, veuillez nous rendre visite au centre ou nous contacter par téléphone ou WhatsApp.",
      ],
      en: [
        'The Aspire School administration is pleased to announce that registration for the new session is now open across all programs: academic support, languages, and professional training.',
        'Early registration is recommended due to limited seats in some courses. You can register directly on the website or by calling us.',
        'For more information, please visit the center or contact us by phone or WhatsApp.',
      ],
    },
  },
  {
    id: 'n-2',
    slug: 'new-workshops-opened',
    publishedAt: '2026-10-12',
    image: IMG.sewing2,
    isSample: true,
    title: {
      ar: 'ورشات جديدة في التكوين المهني',
      fr: 'Nouveaux ateliers de formation professionnelle',
      en: 'New Professional Training Workshops',
    },
    tag: { ar: 'تكوين مهني', fr: 'Formation professionnelle', en: 'Professional Training' },
    excerpt: {
      ar: 'أضفنا ورشات جديدة في الحلويات والتصوير والخياطة بمعدات حديثة وأطر مؤهلة.',
      fr: "Nous avons ajouté de nouveaux ateliers de pâtisserie, photo et couture avec des équipements modernes.",
      en: 'We added new workshops in pastry, photography, and sewing with modern equipment and qualified trainers.',
    },
    body: {
      ar: [
        'في إطار توسيع عرضنا التكويني، أضافت أسباير سكول ورشات جديدة مجهزة بأحدث المعدات في مجالات الحلويات، التصوير والمونتاج، والخياطة والتفصيل.',
        'الورشات بقيادة مدربين مؤهلين، وتعتمد على التطبيق العملي المباشر من الحصة الأولى.',
        'تابعونا لمعرفة مواعيد انطلاق كل ورشة وإمكانية التسجيل.',
      ],
      fr: [
        "Dans le cadre de l'élargissement de notre offre, Aspire School a ajouté de nouveaux ateliers équipés d'infrastructures modernes en pâtisserie, photo/montage et couture.",
        'Animés par des formateurs qualifiés, ils privilégient la pratique concrète dès la première séance.',
        'Suivez-nous pour connaître les dates de lancement et les modalités d’inscription.',
      ],
      en: [
        'As part of expanding our training offer, Aspire School has added new workshops equipped with modern facilities in pastry, photography and editing, and sewing and tailoring.',
        'Led by qualified trainers, they focus on hands-on practice from the very first session.',
        'Follow us for launch dates and registration details.',
      ],
    },
  },
  {
    id: 'n-3',
    slug: 'bac-prep-launch',
    publishedAt: '2026-11-02',
    image: IMG.study,
    isSample: true,
    title: {
      ar: 'انطلاق برنامج تحضير البكالوريا',
      fr: 'Lancement du programme de préparation au BAC',
      en: 'BAC Preparation Program Launch',
    },
    tag: { ar: 'دعم مدرسي', fr: 'Soutien scolaire', en: 'Academic Support' },
    excerpt: {
      ar: 'برنامج مكثف لتلاميذ السنة الثالثة ثانوي مع امتحانات تجريبية أسبوعية ومتابعة فردية.',
      fr: 'Programme intensif pour les élèves de terminale avec examens blancs hebdomadaires et suivi individuel.',
      en: 'An intensive program for final-year secondary pupils with weekly mock exams and individual follow-up.',
    },
    body: {
      ar: [
        'أطلقت أسباير سكول برنامجها التحضيري الخاص بامتحان شهادة البكالوريا للسنة الحالية، موجهاً لتلاميذ شعب العلوم والرياضيات.',
        'يشمل البرنامج مراجعة شاملة، امتحانات تجريبية أسبوعية، وجلسات دعم نفسي قبل الامتحان.',
        'الأماكن محدودة — سارعوا بالتسجيل.',
      ],
      fr: [
        "Aspire School a lancé son programme spécifique de préparation au BAC, destiné aux élèves des filières sciences et mathématiques.",
        'Il comprend une révision complète, des examens blancs hebdomadaires et des séances de préparation mentale avant l’examen.',
        'Places limitées — inscrivez-vous rapidement.',
      ],
      en: [
        'Aspire School has launched its dedicated BAC exam preparation program for this year, aimed at science and mathematics stream pupils.',
        'The program includes comprehensive revision, weekly mock exams, and mental preparation sessions before the exam.',
        'Seats are limited — register soon.',
      ],
    },
  },
  {
    id: 'n-4',
    slug: 'graduation-ceremony',
    publishedAt: '2026-11-20',
    image: IMG.graduation2,
    isSample: true,
    title: {
      ar: 'حفل توزيع الشهادات على الدفعة السابقة',
      fr: 'Cérémonie de remise des certificats de la précédente promotion',
      en: 'Certificate Ceremony for the Previous Cohort',
    },
    tag: { ar: 'فعاليات', fr: 'Événements', en: 'Events' },
    excerpt: {
      ar: 'احتفلنا مع متكوّني الدورة السابقة في حفل توزيع الشهادات بحضور الأولياء والمدربين.',
      fr: 'Nous avons célébré les apprenants de la session précédente lors d’une cérémonie en présence des parents et formateurs.',
      en: 'We celebrated the previous cohort’s learners at a certificate ceremony attended by parents and trainers.',
    },
    body: {
      ar: [
        'نظّمت أسباير سكول حفل توزيع الشهادات على متكوّني الدورة السابقة بحضور السيدة والسادة الأولياء والمدربين.',
        'شهد الحفل كلمات تحفيزية وتوزيع شهادات الإتمام على الحاصلين على أعلى المعدلات.',
        'مبروك للجميع، وونراك في الدورة القادمة بمزيد من النجاح.',
      ],
      fr: [
        "Aspire School a organisé une cérémonie de remise des certificats en présence des parents et des formateurs.",
        'Des discours motivants et la remise des certificats aux meilleurs dossiers ont marqué la cérémonie.',
        'Félicitations à tous, rendez-vous à la prochaine session avec encore plus de réussite.',
      ],
      en: [
        'Aspire School held a certificate ceremony for the previous cohort in the presence of parents and trainers.',
        'The ceremony featured motivational speeches and the distribution of completion certificates to the highest achievers.',
        'Congratulations to everyone — see you next session with even more success.',
      ],
    },
  },
];

export const galleryData: GalleryItem[] = [
  { id: 'g-1', category: 'classrooms', isSample: true, title: { ar: 'قاعة الدعم المدرسي', fr: 'Salle de soutien scolaire', en: 'Academic support classroom' }, image: IMG.classroom },
  { id: 'g-2', category: 'classrooms', isSample: true, title: { ar: 'قاعة المحاضرات', fr: 'Salle de conférence', en: 'Lecture hall' }, image: IMG.lectureHall },
  { id: 'g-3', category: 'classrooms', isSample: true, title: { ar: 'قاعة اللغات', fr: 'Salle des langues', en: 'Language classroom' }, image: IMG.teacher3 },
  { id: 'g-4', category: 'teachers', isSample: true, title: { ar: 'شرح لدى الأستاذة', fr: 'Explication de la professeure', en: 'Teacher explaining' }, image: IMG.teacher1 },
  { id: 'g-5', category: 'teachers', isSample: true, title: { ar: 'تأطير التلاميذ', fr: 'Encadrement des élèves', en: 'Guiding pupils' }, image: IMG.teacher2 },
  { id: 'g-6', category: 'teachers', isSample: true, title: { ar: 'درس العلوم', fr: 'Cours de sciences', en: 'Science lesson' }, image: IMG.teacher4 },
  { id: 'g-7', category: 'students', isSample: true, title: { ar: 'ورشة الروبوتيك', fr: 'Atelier robotique', en: 'Robotics workshop' }, image: IMG.studentsWorkshop },
  { id: 'g-8', category: 'students', isSample: true, title: { ar: 'أطفال وشاشة تفاعلية', fr: 'Enfants et écran interactif', en: 'Kids with interactive screen' }, image: IMG.kidsScreen },
  { id: 'g-9', category: 'students', isSample: true, title: { ar: 'امتحانات تجريبية', fr: 'Examens blancs', en: 'Mock exams' }, image: IMG.exam },
  { id: 'g-10', category: 'workshops', isSample: true, title: { ar: 'ورشة الخياطة', fr: 'Atelier couture', en: 'Sewing workshop' }, image: IMG.sewing2 },
  { id: 'g-11', category: 'workshops', isSample: true, title: { ar: 'ورشة الحلويات', fr: 'Atelier pâtisserie', en: 'Pastry workshop' }, image: IMG.pastry3 },
  { id: 'g-12', category: 'workshops', isSample: true, title: { ar: 'ورشة الماكياج', fr: 'Atelier maquillage', en: 'Makeup workshop' }, image: IMG.makeup2 },
  { id: 'g-13', category: 'workshops', isSample: true, title: { ar: 'ورشة التصوير', fr: 'Atelier photo', en: 'Photography workshop' }, image: IMG.film2 },
  { id: 'g-14', category: 'events', isSample: true, title: { ar: 'حفل التخرج', fr: 'Cérémonie de fin de formation', en: 'Completion ceremony' }, image: IMG.graduation2 },
  { id: 'g-15', category: 'events', isSample: true, title: { ar: 'لحظات احتفالية', fr: 'Moments de célébration', en: 'Celebration moments' }, image: IMG.celebration },
  { id: 'g-16', category: 'events', isSample: true, title: { ar: 'تخرج دفعة سابقة', fr: 'Promotion précédente diplômée', en: 'Previous cohort graduation' }, image: IMG.graduation },
  { id: 'g-17', category: 'activities', isSample: true, title: { ar: 'تجارب علمية', fr: 'Expériences scientifiques', en: 'Science experiments' }, image: IMG.science2 },
  { id: 'g-18', category: 'activities', isSample: true, title: { ar: 'تعليم إلكتروني', fr: 'Apprentissage en ligne', en: 'Online learning' }, image: IMG.online2 },
  { id: 'g-19', category: 'activities', isSample: true, title: { ar: 'كتابة وإبداع', fr: 'Écriture et créativité', en: 'Writing and creativity' }, image: IMG.writing },
  { id: 'g-20', category: 'activities', isSample: true, title: { ar: 'أنشطة الأطفال', fr: 'Activités enfants', en: 'Children’s activities' }, image: IMG.kidsRobotics2 },
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't-1',
    authorName: 'أمين ب.',
    rating: 5,
    isSample: true,
    authorRole: { ar: 'متكوّن لغة إنجليزية', fr: 'Apprenant en anglais', en: 'English learner' },
    quote: {
      ar: 'التأطير ممتاز والأجواء محفزة جداً. تحسنت مستواي في المحادثة بشكل ملحوظ منذ الشهر الأول.',
      fr: 'L’encadrement est excellent et l’ambiance très motivante. Mon niveau en conversation s’est nettement amélioré dès le premier mois.',
      en: 'The mentoring is excellent and the atmosphere is very motivating. My conversation level improved noticeably from the first month.',
    },
  },
  {
    id: 't-2',
    authorName: 'سارة م.',
    rating: 5,
    isSample: true,
    authorRole: { ar: 'متكوّنة خياطة', fr: 'Apprenante en couture', en: 'Sewing learner' },
    quote: {
      ar: 'تعلمت الخياطة من الصفر، والآن أستطيع تنفيذ قطع كاملة بنفسي. المدربة صبورة ومحترفة.',
      fr: 'J’ai appris la couture de zéro, je réalise maintenant des pièces complètes moi-même. La formatrice est patiente et professionnelle.',
      en: 'I learned sewing from scratch and can now complete full garments myself. The trainer is patient and professional.',
    },
  },
  {
    id: 't-3',
    authorName: 'يوسف ك.',
    rating: 4,
    isSample: true,
    authorRole: { ar: 'تلميذ تحضير بكالوريا', fr: 'Élève préparation BAC', en: 'BAC preparation pupil' },
    quote: {
      ar: 'الامتحانات التجريبية الأسبوعية ساعدتني كثيراً على إدارة التوتر والوقت في الامتحان.',
      fr: 'Les examens blancs hebdomadaires m’ont beaucoup aidé à gérer le stress et le temps pendant l’examen.',
      en: 'The weekly mock exams really helped me manage stress and time during the exam.',
    },
  },
  {
    id: 't-4',
    authorName: 'نور الهدى ع.',
    rating: 5,
    isSample: true,
    authorRole: { ar: 'والدة متكوّنة', fr: 'Mère d’une apprenante', en: 'Parent of a learner' },
    quote: {
      ar: 'ابنتي سجّلت في ورشة الروبوتيك وكانت من أفضل التجارب — تعلّمت كثيراً واستمتعت في نفس الوقت.',
      fr: 'Ma fille s’est inscrite à l’atelier robotique et c’était l’une des meilleures expériences — elle a appris beaucoup tout en s’amusant.',
      en: 'My daughter joined the robotics workshop and it was one of the best experiences — she learned a lot while having fun.',
    },
  },
];

export const statisticsData: Statistic[] = [
  {
    id: 's-1',
    value: 500,
    suffix: '+',
    isDemo: true,
    label: { ar: 'متكوّن منذ الانطلاق', fr: 'Apprenants depuis l’ouverture', en: 'Learners since launch' },
  },
  {
    id: 's-2',
    value: 25,
    suffix: '+',
    isDemo: true,
    label: { ar: 'برنامج تكويني', fr: 'Programmes de formation', en: 'Training programs' },
  },
  {
    id: 's-3',
    value: 15,
    suffix: '+',
    isDemo: true,
    label: { ar: 'مدرس ومدرب', fr: 'Enseignants et formateurs', en: 'Teachers & trainers' },
  },
  {
    id: 's-4',
    value: 98,
    suffix: '%',
    isDemo: true,
    label: { ar: 'نسبة رضا المتكوّنين', fr: 'Taux de satisfaction', en: 'Learner satisfaction' },
  },
];
