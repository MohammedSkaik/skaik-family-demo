// =============================================================================
// SKAIK FAMILY OFFICIAL PLATFORM — 2026 INTERACTIVE PROTOTYPE ENGINE
// =============================================================================

const OCCASIONS = [
  {
    id: 'occ-1',
    year: '2026',
    category: 'weddings',
    categoryLabel: 'أفراح العائلة',
    badgeClass: 'tag-gold',
    title: 'حفل زفاف المهندس عمر محمد سكيك بحضور أبناء ووجهاء العائلة',
    date: '28 ديسمبر 2026',
    timeAgo: 'منذ ساعتين',
    excerpt: 'أقيم حفل زفاف المهندس عمر وسط أجواء عائلية بهيجة جمعت أبناء العائلة والوجهاء من مختلف المناطق، وتم توثيق أبرز اللقطات في الألبوم.',
    photos: [
      { src: './assets/images/occasion-wedding.jpg', caption: 'لحظة استقبال المهنئين من أبناء ووجهاء العائلة في قاعة الحفل' },
      { src: './assets/images/council-diwan.jpg', caption: 'لقطة جماعية لأعضاء مجلس العائلة والأعمام خلال الحفل' },
      { src: './assets/images/heritage-archive.jpg', caption: 'توثيق المناسبة ضمن سجل أفراح عائلة سكيك 2026' },
    ],
    taggedPeople: [
      { id: 'omar', name: 'عمر' },
      { id: 'khaled', name: 'خالد' },
      { id: 'abdullah', name: 'عبد الله' },
    ]
  },
  {
    id: 'occ-2',
    year: '2026',
    category: 'success',
    categoryLabel: 'نجاح وتفوق',
    badgeClass: 'tag-emerald',
    title: 'تهنئة الدكتورة سارة خليل بنيل درجة الدكتوراه وتكريم أوائل العائلة',
    date: '24 ديسمبر 2026',
    timeAgo: 'قبل يومين',
    excerpt: 'بمبادرة من اللجنة الثقافية، تم تكريم الدكتورة سارة وأوائل الثانوية العامة والجامعات من أبناء العائلة للعام الدراسي 2026.',
    photos: [
      { src: './assets/images/heritage-archive.jpg', caption: 'درع التميز العلمي المقدم من اللجنة الثقافية لعائلة سكيك' },
      { src: './assets/images/council-diwan.jpg', caption: 'جانب من لقاء تكريم المتفوقين بحضور أولياء الأمور' },
    ],
    taggedPeople: [
      { id: 'sara', name: 'سارة' },
      { id: 'ahmad', name: 'أحمد' },
      { id: 'mazen', name: 'مازن' },
    ]
  },
  {
    id: 'occ-3',
    year: '2026',
    category: 'council',
    categoryLabel: 'مجلس العائلة',
    badgeClass: 'tag-gold',
    title: 'الاجتماع الدوري لمجلس عائلة سكيك واعتماد خطة الأرشفة والتكافل 2026',
    date: '19 ديسمبر 2026',
    timeAgo: 'قبل أسبوع',
    excerpt: 'ناقش المجلس في جلسته الدورية إطلاق المنصة الرقمية الرسمية، وتحديث سجل الشجرة الإلكتروني، وخطة عمل اللجان الإغاثية والثقافية.',
    photos: [
      { src: './assets/images/council-diwan.jpg', caption: 'الجلسة الدورية لأعضاء مجلس عائلة سكيك في الديوان' },
      { src: './assets/images/heritage-archive.jpg', caption: 'استعراض أرشيف محاضر المجالس السابقة والوثائق التاريخية' },
    ],
    taggedPeople: [
      { id: 'khaled', name: 'خالد' },
      { id: 'samir', name: 'سمير' },
    ]
  },
  {
    id: 'occ-4',
    year: '2025',
    category: 'gatherings',
    categoryLabel: 'زيارات ولقاءات',
    badgeClass: 'tag-gold',
    title: 'اللقاء السنوي لأبناء العائلة في الرياض وعمّان لتعزيز صلة الرحم',
    date: '14 نوفمبر 2025',
    timeAgo: 'نوفمبر 2025',
    excerpt: 'اجتمع أبناء العائلة المغتربون في لقاء أخوي دافئ لتعريف الأجيال الجديدة ببعضها البعض وتبادل الخبرات المهنية والأكاديمية.',
    photos: [
      { src: './assets/images/council-diwan.jpg', caption: 'صورة تذكارية للقاء أبناء العائلة في المهجر' },
      { src: './assets/images/occasion-wedding.jpg', caption: 'الضيافة العربية الأصيلة خلال اللقاء العائلي' },
    ],
    taggedPeople: [
      { id: 'tariq', name: 'طارق' },
      { id: 'reem', name: 'ريم' },
    ]
  },
  {
    id: 'occ-5',
    year: '2026',
    category: 'condolences',
    categoryLabel: 'التعازي والوفيات',
    badgeClass: 'tag-slate',
    title: 'إنا لله وإنا إليه راجعون — تعزية بوفاة الحاج محمود سكيك',
    date: '10 ديسمبر 2026',
    timeAgo: 'قبل أسبوعين',
    excerpt: 'بقلوب مؤمنة بقضاء الله وقدره تنعى عائلة سكيك فقيدها الراحل، وتُوثّق سيرته ومآثره في موسوعة الراحلين. رحمه الله وأسكنه فسيح جناته.',
    photos: [
      { src: './assets/images/heritage-archive.jpg', caption: 'من سجل الذكرى والوفاء في موسوعة الراحلين' },
    ],
    taggedPeople: [
      { id: 'mahmoud', name: 'محمود' },
    ]
  }
];

const COUNCIL_ERAS = [
  {
    year: '2020 – 2026',
    shortYear: '2026',
    isCurrent: true,
    title: 'المجلس الحالي لعائلة سكيك (الدورة الحالية)',
    subtitle: 'الشخصيات القائمة على إدارة شؤون العائلة ومبادراتها ولجانها',
    summary: 'يضم المجلس الحالي نخبة من أبناء العائلة أصحاب الخبرة الأكاديمية والإدارية والمجتمعية، لخدمة العائلة وتوثيق إرثها وتفعيل لجانها.',
    achievements: ['إطلاق المنصة الرسمية وتوثيق إرث العائلة', 'تنظيم اللجان الإغاثية والثقافية والإعلامية', 'حوكمة الخصوصية وتكريم المتفوقين'],
    members: [
      { id: 'cm-khaled', photo: './assets/images/member-president.jpg', name: 'د. خالد عبد الله سكيك', role: 'رئيس مجلس العائلة', isPresident: true, term: '2020 – 2026', committee: 'رئاسة المجلس', bio: 'أكاديمي وإداري بارز يحمل درجة الدكتوراه في الإدارة، قاد مبادرة مأسسة عمل المجلس وتوحيد جهود أبناء العائلة في فلسطين والمهجر، وأشرف على صياغة ميثاق الخصوصية وحفظ الأرشيف العائلي للأجيال القادمة.', initiatives: ['تأسيس المنصة الرقمية الرسمية للعائلة', 'تعزيز التواصل مع أبناء العائلة في الخارج', 'اعتماد ميثاق الحوكمة والخصوصية'], treeId: 'khaled' },
      { id: 'cm-mazen', photo: './assets/images/member-vp.jpg', name: 'أ.د. مازن خليل سكيك', role: 'نائب رئيس المجلس', isPresident: false, term: '2020 – 2026', committee: 'اللجنة الثقافية والمكتبة', bio: 'أستاذ جامعي في القانون الدولي ومؤلف لأربعة كتب وأبحاث محكّمة، يشرف على اللجنة الثقافية وتوثيق المكتبة الرقمية ورعاية حفلات تكريم المتفوقين وأوائل الثانوية العامة.', initiatives: ['تأسيس المكتبة الرقمية لمؤلفات أبناء العائلة', 'رعاية برنامج تكريم أوائل الثانوية والدراسات العليا'], treeId: 'mazen' },
      { id: 'cm-nidal', photo: './assets/images/member-elder.jpg', name: 'الحاج نضال سمير سكيك', role: 'أمين الصندوق ومسؤول اللجنة الإغاثية', isPresident: false, term: '2020 – 2026', committee: 'اللجنة الإغاثية والتكافل', bio: 'رجل أعمال وناشط مخضرم في العمل الخيري والتكافل الاجتماعي، يشرف على الحملات الإغاثية الموسمية مع التزام صارم بعدم كشف أسماء أو صور المستفيدين واعتماد التقارير الإجمالية بدقة.', initiatives: ['حملات التكافل الشتوي والرمضاني السنوية', 'تأسيس آلية سرية كاملة لطلبات المساعدة'], treeId: 'nidal' },
      { id: 'cm-tariq', photo: './assets/images/member-vp.jpg', name: 'د. طارق سمير سكيك', role: 'عضو المجلس — ممثل أبناء المهجر', isPresident: false, term: '2020 – 2026', committee: 'التواصل والمهجر', bio: 'استشاري جراحة القلب في الرياض، يضطلع بدور محوري في تنظيم لقاءات أبناء العائلة في دول الخليج والعالم، وبناء جسور التواصل بين الأجيال الجديدة وأصلها في الوطن.', initiatives: ['اللقاء السنوي لأبناء العائلة في الخليج', 'دعم المبادرات الصحية والأكاديمية'], treeId: 'tariq' },
      { id: 'cm-fadi', photo: './assets/images/member-exec.jpg', name: 'فادي خليل سكيك', role: 'أمين السر ومسؤول اللجنة الإعلامية', isPresident: false, term: '2020 – 2026', committee: 'اللجنة الإعلامية', bio: 'متخصص في الإعلام المؤسسي والتوثيق البصري، يتولى مراجعة الأخبار والمناسبات قبل نشرها، وحفظ الهوية البصرية للعائلة وأرشفة الأفراح والتعازي حسب السنوات.', initiatives: ['بناء أرشيف المناسبات السنوي الموثّق', 'تطوير الهوية الإعلامية وبطاقات المشاركة الرسمية'], treeId: 'fadi' },
      { id: 'cm-omar', photo: './assets/images/member-exec.jpg', name: 'م. عمر محمد سكيك', role: 'عضو المجلس — مسؤول التحول الرقمي', isPresident: false, term: '2020 – 2026', committee: 'التقنية والأرشفة', bio: 'مهندس برمجيات ونظم معلومات، يتولى الإشراف التقني على المنصة الإلكترونية وتدقيق بيانات السجلات الرقمية وتطوير أدوات الأرشفة والبحث.', initiatives: ['الإشراف على المنصة الرقمية وقاعدة البيانات', 'رقمنة السجلات التاريخية وصور العائلة'], treeId: 'omar' },
    ]
  },
  {
    year: '2011 – 2019',
    shortYear: '2011',
    isCurrent: false,
    title: 'مجلس اللجان المتخصصة (2011 – 2019)',
    subtitle: 'الشخصيات التي أسّست اللجان الثلاث وبدأت الأرشفة',
    summary: 'شهدت هذه الدورة نقلة تنظيمية بتوزيع المهام على ثلاث لجان متخصصة (إغاثية، ثقافية، إعلامية) مع بدء جمع صور الراحلين والوثائق التاريخية.',
    achievements: ['تأسيس اللجان الثلاث المتخصصة', 'جمع وأرشفة صور الراحلين والأجداد', 'إطلاق تكريم أوائل الثانوية سنوياً'],
    members: [
      { id: 'cm-samir', photo: './assets/images/member-vp.jpg', name: 'أ. سمير يوسف سكيك', role: 'رئيس المجلس (2011 – 2019)', isPresident: true, term: '2011 – 2019', committee: 'رئاسة المجلس والتوثيق', bio: 'تربوي ومؤرخ عائلي، بذل جهوداً متواصلة على مدار عقود في جمع الوثائق والمخطوطات القديمة وتدقيق الروايات التاريخية للعائلة.', initiatives: ['جمع أرشيف الوثائق التاريخية', 'تأسيس اللجنة الثقافية'], treeId: 'samir' },
      { id: 'cm-hassan', photo: './assets/images/member-elder.jpg', name: 'الحاج حسن إبراهيم سكيك', role: 'نائب الرئيس ومسؤول التكافل', isPresident: false, term: '2011 – 2019', committee: 'اللجنة الإغاثية', bio: 'من أعيان العائلة ورجالاتها المشهود لهم بالخير ودعم الأسر المتعففة وتوسيع صندوق التكافل الاجتماعي.', initiatives: ['توسيع صندوق التكافل العائلي'], treeId: 'hassan' },
      { id: 'cm-khalil', photo: './assets/images/member-president.jpg', name: 'الحاج خليل محمود سكيك', role: 'مسؤول لجنة الإصلاح والوجاهة', isPresident: false, term: '2011 – 2019', committee: 'لجنة الإصلاح', bio: 'شخصية مجتمعية معروفة بالحكمة والإصلاح ذات البين وتمثيل العائلة في المحافل واللقاءات الوطنية والاجتماعية.', initiatives: ['تمثيل العائلة في لجان الإصلاح'], treeId: 'khalil' },
    ]
  },
  {
    year: '1998 – 2010',
    shortYear: '1998',
    isCurrent: false,
    title: 'مجلس التوسع والتكافل (1998 – 2010)',
    subtitle: 'دعم الطلبة الجامعيين وتوسيع جسور التواصل',
    summary: 'أسّس صندوق دعم الطالب الجامعي، وطوّر مرافق ديوان العائلة، ووثّق مئات السجلات والصور العائلية.',
    achievements: ['إطلاق صندوق دعم الطالب الجامعي', 'تطوير ديوان العائلة ومرافقه', 'توثيق أكثر من 300 وثيقة تاريخية'],
    members: [
      { id: 'cm-salem', photo: './assets/images/member-elder.jpg', name: 'الحاج سالم يوسف سكيك', role: 'رئيس المجلس (1998 – 2010)', isPresident: true, term: '1998 – 2010', committee: 'رئاسة المجلس', bio: 'من رجالات العائلة البارزين، قاد تأسيس صندوق دعم الطلبة الجامعيين وتطوير ديوان العائلة وتقوية الروابط الاجتماعية.', initiatives: ['صندوق دعم الطالب الجامعي', 'تطوير مرافق ديوان العائلة'], treeId: 'salem' },
      { id: 'cm-saeed', photo: './assets/images/member-president.jpg', name: 'الحاج سعيد محمود سكيك', role: 'أمين الصندوق', isPresident: false, term: '1998 – 2010', committee: 'المالية والتكافل', bio: 'أشرف على انتظام مساهمات التكافل العائلي وتنظيم السجلات المالية للدورة بأمانة وشفافية.', initiatives: ['تنظيم سجلات الصندوق العائلي'], treeId: 'saeed' },
    ]
  },
  {
    year: '1984 – 1997',
    shortYear: '1984',
    isCurrent: false,
    title: 'المجلس التأسيسي الأول (1984 – 1997)',
    subtitle: 'الجيل المؤسس للعمل العائلي المنظم وديوان العائلة',
    summary: 'وضع اللبنات الأولى للعمل المؤسسي المنظم للعائلة، وأسّس ديوان العائلة، ووثّق أول شجرة نسب جامعة.',
    achievements: ['تأسيس ديوان العائلة الرسمي', 'صياغة أول ميثاق للتكافل العائلي', 'توثيق شجرة النسب الأولى'],
    members: [
      { id: 'cm-abdullah', photo: './assets/images/member-elder.jpg', name: 'الحاج عبد الله إبراهيم سكيك', role: 'المؤسس ورئيس المجلس الأول (رحمه الله)', isPresident: true, term: '1984 – 1997', committee: 'التأسيس ورئاسة المجلس', bio: 'من أبرز رجالات ومؤسسي العمل العائلي المنظم (1938 – 2019)، قاد تأسيس الديوان وجمع شمل العائلة، وموثّق في موسوعة الراحلين بما تركه من أثر طيب.', initiatives: ['تأسيس مجلس العائلة الأول 1984', 'بناء ديوان العائلة'], treeId: 'abdullah' },
      { id: 'cm-mahmoud', photo: './assets/images/member-elder.jpg', name: 'الحاج محمود سكيك', role: 'عضو مؤسس — كبير الوجهاء (رحمه الله)', isPresident: false, term: '1984 – 1997', committee: 'الإصلاح والوجاهة', bio: 'أحد أعمدة الجيل المؤسس، عُرف بحكمته وسعيه الدائم للإصلاح وصلة الرحم، وتنعاه العائلة وتخلّد ذكراه ومآثره في موسوعة الراحلين.', initiatives: ['صياغة ميثاق التكافل الأول'], treeId: 'mahmoud' },
      { id: 'cm-yousef', photo: './assets/images/member-vp.jpg', name: 'الحاج يوسف سكيك', role: 'عضو مؤسس (رحمه الله)', isPresident: false, term: '1984 – 1997', committee: 'الوجاهة والتوثيق', bio: 'شارك في تأسيس المجلس الأول وحفظ أصول النسب والروايات التاريخية الموثّقة للعائلة.', initiatives: ['توثيق شجرة النسب الورقية الأولى'], treeId: 'yousef' },
    ]
  }
];

const ALL_COUNCIL_MEMBERS = COUNCIL_ERAS.flatMap(e => e.members);

const COMMITTEES = {
  relief: {
    badge: 'اللجنة الإغاثية والتكافل',
    badgeCls: 'tag-emerald',
    title: 'مبادرات التكافل الاجتماعي بسرية وكرامة تامة',
    desc: 'تعمل اللجنة على مساندة الأسر المحتاجة والطارئة وفق ضوابط خصوصية صارمة: لا تُنشر أسماء أو صور المستفيدين مطلقاً، وتُراجع التقارير المالية الإجمالية وتُعتمد قبل نشرها.',
    metrics: [
      { v: '140+', l: 'أسرة مستفيدة بسرية' },
      { v: '100%', l: 'حماية بيانات المستفيدين' },
      { v: '4', l: 'حملات موسمية معتمدة' },
    ],
    ctaLabel: 'تقديم طلب مساعدة سري للجنة',
    requestType: 'relief'
  },
  cultural: {
    badge: 'اللجنة الثقافية والعلمية',
    badgeCls: 'tag-gold',
    title: 'رعاية المتفوقين والمبدعين وإثراء مكتبة العائلة',
    desc: 'توثّق الإنجازات العلمية والأدبية، وتنظم احتفالات تكريم أوائل الثانوية وحملة الدراسات العليا، وتشرف على جمع الكتب والرسائل الجامعية لأبناء العائلة في المكتبة الرقمية.',
    metrics: [
      { v: '85+', l: 'متفوقاً ومكرّماً' },
      { v: '42', l: 'كتاباً وبحثاً موثّقاً' },
      { v: '12', l: 'ندوة ولقاءً علمياً' },
    ],
    ctaLabel: 'إرسال كتاب أو إنجاز علمي',
    requestType: 'news'
  },
  media: {
    badge: 'اللجنة الإعلامية والتوثيق',
    badgeCls: 'tag-gold',
    title: 'حفظ الهوية البصرية وتوثيق المناسبات والبيانات الرسمية',
    desc: 'تتولى مراجعة الأخبار والصور قبل نشرها، وضبط بطاقات المشاركة الرسمية على واتساب بشعار عائلة سكيك، وحفظ أرشيف المناسبات والأفراح والتعازي حسب السنوات.',
    metrics: [
      { v: '1,200+', l: 'صورة ومناسبة مؤرشفة' },
      { v: '4 خطوات', l: 'دورة التحقق قبل النشر' },
      { v: '24/7', l: 'تحديث شريط الأخبار' },
    ],
    ctaLabel: 'أرسل خبراً أو مناسبة مصوّرة',
    requestType: 'news'
  }
};

const LIBRARY_BOOKS = [
  {
    id: 'book-1',
    type: 'books',
    typeLabel: 'كتاب ومؤلَّف',
    coverStyle: 'emerald-cover',
    title: 'دراسات معاصرة في القانون الدولي الإنساني',
    author: 'أ.د. مازن خليل سكيك',
    year: '2024',
    publisher: 'دار الفكر القانوني — عمّان',
    pages: '348 صفحة',
    canDownload: true,
    rightsNote: 'متاح للقراءة والتحميل بإذن خطي من المؤلف',
    summary: 'مرجع أكاديمي معمّق يتناول قواعد الحماية الدولية للمدنيين والأعيان الثقافية والتاريخية، ويضم دراسات حالة تطبيقية موثّقة وملاحق قانونية للباحثين وطلبة الدراسات العليا.',
    treeId: 'mazen'
  },
  {
    id: 'book-2',
    type: 'theses',
    typeLabel: 'رسالة دكتوراه',
    coverStyle: 'ivory-cover',
    title: 'أثر التحول الرقمي في حوكمة المؤسسات الأهلية والمجتمعية',
    author: 'د. سارة خليل سكيك',
    year: '2026',
    publisher: 'جامعة القاهرة — كلية الاقتصاد والعلوم الإدارية',
    pages: '290 صفحة',
    canDownload: true,
    rightsNote: 'متاح للاطلاع العلمي بإذن الباحثة',
    summary: 'أطروحة دكتوراه حائزة على تقدير امتياز مع التوصية بالطبع والتبادل بين الجامعات، وتقدّم نموذجاً عملياً لحفظ الخصوصية وأرشفة البيانات في المنصات المجتمعية.',
    treeId: 'sara'
  },
  {
    id: 'book-3',
    type: 'poetry',
    typeLabel: 'ديوان شعري',
    coverStyle: '',
    title: 'أغصان الزيتون — مختارات شعرية من الذاكرة الفلسطينية',
    author: 'أ. سمير يوسف سكيك',
    year: '2018',
    publisher: 'إصدار اللجنة الثقافية لعائلة سكيك',
    pages: '164 صفحة',
    canDownload: true,
    rightsNote: 'حقوق النشر محفوظة للمؤلف واللجنة الثقافية — متاح للقراءة',
    summary: 'ديوان يجمع قصائد وطنية واجتماعية توثّق الحنين إلى الجذور، وتحتفي بالقيم العائلية الأصيلة ومآثر الأجداد عبر أربعة عقود.',
    treeId: 'samir'
  },
  {
    id: 'book-4',
    type: 'research',
    typeLabel: 'بحث علمي محكّم',
    coverStyle: 'emerald-cover',
    title: 'التطورات الحديثة في جراحة الصمامات القلبية بالتدخل المحدود',
    author: 'د. طارق سمير سكيك',
    year: '2025',
    publisher: 'المجلة العربية لأمراض القلب — الرياض',
    pages: '42 صفحة',
    canDownload: false,
    rightsNote: 'عرض تعريفي فقط — حقوق النشر الكاملة محفوظة للمجلة الناشرة',
    summary: 'دراسة سريرية محكّمة تستعرض أحدث البروتوكولات الجراحية لتحسين سرعة تعافي المرضى وتقليل المضاعفات بعد عمليات الصمامات القلبية.',
    treeId: 'tariq'
  },
  {
    id: 'book-5',
    type: 'lectures',
    typeLabel: 'تسجيل ومحاضرة علمية',
    coverStyle: 'ivory-cover',
    title: 'العمارة التراثية الفلسطينية واستدامة المدن الحديثة',
    author: 'م. ريم سمير سكيك',
    year: '2025',
    publisher: 'ندوة اللجنة الثقافية — عمّان',
    pages: 'محاضرة مصوّرة • 48 دقيقة',
    canDownload: true,
    rightsNote: 'تسجيل رسمي متاح لأبناء العائلة بإذن المحاضِرة',
    summary: 'محاضرة معمارية مصوّرة تشرح فلسفة الحجر والقباب والأفنية في البيوت الفلسطينية التاريخية وكيفية توظيفها في التصميم المعاصر.',
    treeId: 'reem'
  }
];

const MEMORY_ARCHIVE = [
  {
    id: 'mem-1',
    type: 'documents',
    typeLabel: 'وثيقة ومخطوطة تاريخية',
    year: '1928',
    verification: 'verified',
    verificationLabel: '✓ موثّق بوثيقة رسمية',
    verificationCls: 'tag-emerald',
    title: 'سجل الأراضي والعقود القديمة لجذور عائلة سكيك',
    source: 'المصدر: أرشيف الحاج عبد الله إبراهيم (نسخة مصوّرة معتمدة)',
    image: './assets/images/heritage-archive.jpg',
    privacyNote: 'وثيقة مصرح بنشر نسختها التاريخية بعد مراجعة لجنة التوثيق',
    story: 'وثيقة تاريخية نادرة تعود لعام 1928م تحمل توقيعات وأختام عدد من وجهاء العائلة، وتثبت امتداد الحضور التاريخي للعائلة ومراحل استقرارها وتعاونها المجتمعي.'
  },
  {
    id: 'mem-2',
    type: 'photos',
    typeLabel: 'صورة تاريخية للمجلس',
    year: '1984',
    verification: 'verified',
    verificationLabel: '✓ موثّق بوثيقة وصورة',
    verificationCls: 'tag-emerald',
    title: 'الصورة التذكارية لتأسيس مجلس عائلة سكيك الأول في الديوان',
    source: 'المصدر: أرشيف ديوان العائلة الرسمي',
    image: './assets/images/council-diwan.jpg',
    privacyNote: 'تمت موافقة ذوي الشخصيات الظاهرة على النشر التوثيقي',
    story: 'توثّق هذه اللقطة التاريخية الجلسة التأسيسية الأولى لمجلس العائلة عام 1984م بحضور الجيل المؤسس، حيث تم إقرار أول ميثاق للتكافل الاجتماعي وتأسيس الديوان.'
  },
  {
    id: 'mem-3',
    type: 'stories',
    typeLabel: 'رواية تاريخية وقصة',
    year: '1948 – 1967',
    verification: 'oral',
    verificationLabel: 'رواية منقولة • موثّقة شفهياً',
    verificationCls: 'tag-amber',
    title: 'مراحل انتقال أبناء العائلة وتوزّعهم بين فلسطين والأردن والخليج',
    source: 'المصدر: مقابلات مسجّلة مع كبار السن — أ. سمير يوسف',
    image: './assets/images/heritage-archive.jpg',
    privacyNote: 'رواية شفوية يجري تدقيق تواريخها التفصيلية بالمقارنة مع السجلات',
    story: 'تجميع لقصص وذكريات كبار السن حول المحطات التاريخية التي مرّت بها العائلة، وكيف حافظ أبناؤها على صلة الرحم والترابط رغم تباعد المسافات.'
  },
  {
    id: 'mem-4',
    type: 'photos',
    typeLabel: 'أرشيف المناسبات القديمة',
    year: '1994',
    verification: 'verified',
    verificationLabel: '✓ موثّق بالتاريخ والمصدر',
    verificationCls: 'tag-emerald',
    title: 'احتفال العائلة بتخريج الفوج الأول من صندوق دعم الطالب الجامعي',
    source: 'المصدر: أرشيف اللجنة الثقافية (1994)',
    image: './assets/images/occasion-wedding.jpg',
    privacyNote: 'أرشيف عام معتمد للنشر من اللجنة الإعلامية',
    story: 'أحد أبرز اللقاءات العائلية في تسعينيات القرن الماضي، شهد تكريم أوائل الخريجين الذين دعمهم صندوق العائلة، وكان نقطة انطلاق لتقليد التكريم السنوي.'
  },
  {
    id: 'mem-5',
    type: 'documents',
    typeLabel: 'مخطوطة نسب قديمة',
    year: '1962',
    verification: 'pending',
    verificationLabel: 'قيد التحقق والتدقيق',
    verificationCls: 'tag-slate',
    title: 'مخطوطة يدوية لفروع العائلة في ستينيات القرن الماضي',
    source: 'المصدر: مساهمة عائلية قيد المطابقة مع لجنة الشجرة',
    image: './assets/images/heritage-archive.jpg',
    privacyNote: 'معروضة بملاحظة «قيد التحقق» التزاماً بمبدأ المصداقية والدقة',
    story: 'مخطوطة خطّها أحد كبار العائلة باليد عام 1962م، وتعمل لجنة التوثيق ومشرف الشجرة حالياً على مطابقة أسمائها مع السجلات الرسمية قبل اعتماد كافة تفاصيلها.'
  },
  {
    id: 'mem-6',
    type: 'media',
    typeLabel: 'تسجيل صوتي ومرئي',
    year: '2008',
    verification: 'verified',
    verificationLabel: '✓ تسجيل أصلي محفوظ',
    verificationCls: 'tag-emerald',
    title: 'كلمة الحاج عبد الله إبراهيم حول قيم الإصلاح والتكافل العائلي',
    source: 'المصدر: تسجيل أرشيف الديوان — مدة 14 دقيقة',
    image: './assets/images/council-diwan.jpg',
    privacyNote: 'منشور بإذن أسرة الراحل ضمن موسوعة الراحلين',
    story: 'تسجيل مؤثّر يوصي فيه المؤسس الأول لمجلس العائلة الأجيال القادمة بالحفاظ على وحدة الصف، وصون كرامة المحتاجين، وتوثيق تاريخ العائلة بأمانة.'
  }
];

const DIRECTORY_MEMBERS = [
  { id: 'tariq', name: 'د. طارق سمير', specialty: 'طب وجراحة', title: 'استشاري جراحة القلب', city: 'الرياض', degree: 'زمالة طبية', contact: 'تواصل عبر البريد المعتمد: dr.tariq@skaik-family.org (بموافقته)', treeId: 'tariq' },
  { id: 'reem', name: 'م. ريم سمير', specialty: 'هندسة', title: 'مهندسة معمارية وتصميم عمراني', city: 'عمّان', degree: 'ماجستير هندسة', contact: 'تواصل عبر LinkedIn المعتمد في الملف (بموافقتها)', treeId: 'reem' },
  { id: 'mazen', name: 'أ.د. مازن خليل', specialty: 'أكاديميون', title: 'أستاذ القانون الدولي', city: 'فلسطين', degree: 'دكتوراه', contact: 'تواصل أكاديمي عبر البريد الجامعي المعتمد', treeId: 'mazen' },
  { id: 'khaled', name: 'د. خالد عبد الله', specialty: 'إدارة ومجالس', title: 'عضو مجلس عائلة سكيك', city: 'فلسطين', degree: 'دكتوراه إدارة', contact: 'قنوات التواصل الرسمية لمجلس العائلة', treeId: 'khaled' },
  { id: 'sara', name: 'د. سارة خليل', specialty: 'أكاديميون', title: 'باحثة دكتوراه — أوائل 2026', city: 'القاهرة', degree: 'دكتوراه بامتياز', contact: 'تواصل عبر اللجنة الثقافية (بموافقتها)', treeId: 'sara' },
  { id: 'omar', name: 'م. عمر محمد', specialty: 'هندسة', title: 'مهندس برمجيات ونظم معلومات', city: 'عمّان', degree: 'بكالوريوس هندسة', contact: 'تواصل عبر بريد الدليل الرسمي (بموافقته)', treeId: 'omar' },
];

// =============================================================================
// STATE & NAVIGATION (Smooth View Transitions + Progress Bar)
// =============================================================================
let activeView = 'home';
let homeFilter = 'all';
let archiveYear = 'all';
let archiveCategory = 'all';
let activeLibTab = 'books';
let activeBookType = 'all';
let activeMemType = 'all';
let activeLightboxOcc = null;
let activeLightboxIdx = 0;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

function switchView(view) {
  if (view === activeView) return;
  const bar = document.getElementById('routeProgress');
  bar.classList.remove('done');
  bar.classList.add('running');

  const swap = () => {
    document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
    const next = document.getElementById('view-' + view);
    if (next) next.classList.add('active');
    activeView = view;

    ['home', 'council', 'tree', 'archive', 'library', 'directory'].forEach(k => {
      document.getElementById('dnav-' + k)?.classList.toggle('active', k === view);
      document.getElementById('mnav-' + k)?.classList.toggle('active', k === view);
    });

    if (view === 'tree' && window.SkaikTree) {
      setTimeout(() => SkaikTree.resizeCanvas(), 45);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => { bar.classList.remove('running'); bar.classList.add('done'); }, 220);
  };

  if (document.startViewTransition) document.startViewTransition(swap);
  else swap();
}

function jumpToTreeNode(nodeId) {
  closeAllModals();
  switchView('tree');
  setTimeout(() => {
    SkaikTree.resizeCanvas();
    SkaikTree.focusNode(nodeId);
  }, 260);
}

function quickSearchToTree(e) {
  e.preventDefault();
  const q = document.getElementById('quickTreeQuery').value.trim();
  switchView('tree');
  setTimeout(() => {
    SkaikTree.resizeCanvas();
    const matches = SkaikTree.searchNodes(q);
    if (matches.length > 0) {
      SkaikTree.focusNode(matches[0].id);
      showToast(`تم الانتقال إلى: ${SkaikTree.fullLineage(matches[0])}`);
    } else {
      showToast('لم يتم العثور على اسم مطابق — جرّب البحث داخل الشجرة');
    }
  }, 260);
}

// =============================================================================
// RENDERERS (Home Feed, Archive, Council Timeline, Committees, Directory)
// =============================================================================
function renderOccasionCard(occ) {
  return `
    <article class="occ-card">
      <div class="occ-main">
        <div class="occ-thumb" onclick="openLightbox('${occ.id}')">
          <img src="${occ.photos[0].src}" alt="${occ.title}" />
          <span class="occ-count">${occ.photos.length} صور</span>
        </div>
        <div class="occ-body">
          <div class="occ-meta">
            <span class="tag ${occ.badgeClass}">${occ.categoryLabel}</span>
            <span class="occ-date">${occ.date} • ${occ.timeAgo}</span>
          </div>
          <div class="occ-title" onclick="openLightbox('${occ.id}')">${occ.title}</div>
          <p class="occ-excerpt">${occ.excerpt}</p>
        </div>
      </div>
      <div class="occ-footer">
        <span style="font-size:11.5px; color:var(--ink-muted);">اضغط لاستعراض التفاصيل والألبوم الكامل</span>
        <div class="card-tools">
          <button class="mini-action" onclick="openLightbox('${occ.id}')">الألبوم (${occ.photos.length})</button>
          <button class="mini-action" onclick="openWhatsAppCard('${occ.id}')">بطاقة واتساب ↗</button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeFeed() {
  const box = document.getElementById('homeFeedList');
  if (!box) return;
  const list = OCCASIONS.filter(o => {
    if (homeFilter === 'all') return o.category !== 'condolences'; // Keep condolences dignified & separate on default Home view!
    return o.category === homeFilter;
  });
  box.innerHTML = list.length ? list.map(renderOccasionCard).join('') : `<p style="padding:20px; color:var(--ink-muted);">لا توجد مناسبات في هذا التصنيف حالياً.</p>`;
}

function setHomeFilter(cat, btn) {
  homeFilter = cat;
  document.querySelectorAll('#homeFilterStrip .filter-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderHomeFeed();
}

function renderArchive() {
  const box = document.getElementById('archiveList');
  if (!box) return;
  const list = OCCASIONS.filter(o =>
    (archiveYear === 'all' || o.year === archiveYear) &&
    (archiveCategory === 'all' || o.category === archiveCategory)
  );
  box.innerHTML = list.length
    ? list.map(renderOccasionCard).join('')
    : `<div class="editorial-box" style="text-align:center; padding:28px;">لا توجد مناسبات مسجلة لهذه السنة / التصنيف.</div>`;
}

function setArchiveYear(yr, btn) {
  archiveYear = yr;
  document.querySelectorAll('#archiveYearStrip .filter-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderArchive();
}

function setArchiveCategory(cat, btn) {
  archiveCategory = cat;
  document.querySelectorAll('#archiveCatStrip .filter-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderArchive();
}

function toggleMourningMode() {
  const isOn = document.body.classList.toggle('mourning-mode');
  const btn = document.getElementById('mourningToggleBtn');
  if (btn) btn.innerHTML = isOn ? '<span>◼</span> إيقاف وضع الحداد' : '<span>◼</span> وضع الحداد';
  showToast(isOn
    ? 'تم تفعيل «وضع الحداد الرسمي» — يتحول الموقع بالكامل لثيم الوقار والحداد'
    : 'تمت العودة للوضع الاعتيادي للموقع');
}

function renderCouncilMemberCard(m) {
  return `
    <div class="cm-card ${m.isPresident ? 'president' : ''}" onclick="openCouncilMemberModal('${m.id}')">
      <div class="cm-card-top">
        <img class="cm-photo" src="${m.photo}" alt="${m.name}" />
        <div class="cm-info">
          <span class="tag ${m.isPresident ? 'tag-emerald' : 'tag-gold'}" style="margin-bottom:4px;">${m.committee}</span>
          <h4>${m.name}</h4>
          <div class="cm-role">${m.role}</div>
        </div>
      </div>
      <p class="cm-bio-full">${m.bio}</p>
      <div class="cm-card-foot">
        <span>اقرأ السيرة والنبذة الكاملة</span>
        <span>←</span>
      </div>
    </div>
  `;
}

function renderHomeCouncilPeople() {
  const box = document.getElementById('homeCouncilPeople');
  if (!box) return;
  const topMembers = COUNCIL_ERAS[0].members.slice(0, 4);
  box.innerHTML = topMembers.map(m => `
    <div class="home-person-mini" onclick="openCouncilMemberModal('${m.id}')">
      <img src="${m.photo}" alt="${m.name}" />
      <div class="cm-info">
        <h4>${m.name}</h4>
        <div class="cm-role">${m.role}</div>
      </div>
      <span style="color:var(--gold); font-size:12px; font-weight:800;">النبذة ←</span>
    </div>
  `).join('');
}

function renderCouncilPage() {
  const current = COUNCIL_ERAS[0];
  const currGrid = document.getElementById('currentCouncilMembers');
  if (currGrid) {
    currGrid.innerHTML = current.members.map(renderCouncilMemberCard).join('');
  }
  renderHomeCouncilPeople();
  renderPastCouncil(1);
}

function renderPastCouncil(eraIdx = 1) {
  const era = COUNCIL_ERAS[eraIdx];
  if (!era) return;
  document.querySelectorAll('#pastCouncilYears .year-btn').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.idx) === eraIdx);
  });
  const stage = document.getElementById('pastCouncilStage');
  if (!stage) return;
  stage.style.gridTemplateColumns = '1fr';
  stage.innerHTML = `
    <div>
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
        <span class="tag tag-gold">دورة ${era.year}</span>
        <span style="font-size:12px; color:var(--ink-muted);">${era.members.length} شخصيات موثّقة في هذه الدورة</span>
      </div>
      <h3 style="font-size:19px; font-weight:800; margin:8px 0 4px;">${era.title}</h3>
      <p style="font-size:13.5px; color:var(--ink-2);">${era.summary}</p>
      <div class="tl-achievements">
        ${era.achievements.map(a => `<span class="tl-ach-item">✓ ${a}</span>`).join('')}
      </div>
      <div style="font-family:'Cairo'; font-size:13.5px; font-weight:800; color:var(--emerald); margin-top:18px;">شخصيات وأعضاء هذه الدورة (اضغط على أي عضو لقراءة النبذة الكاملة):</div>
      <div class="past-members-row">
        ${era.members.map(renderCouncilMemberCard).join('')}
      </div>
    </div>
  `;
}

function openCouncilMemberModal(memberId) {
  const m = ALL_COUNCIL_MEMBERS.find(x => x.id === memberId);
  if (!m) return;
  document.getElementById('cmModalPhoto').src = m.photo;
  document.getElementById('cmModalPhoto').alt = m.name;
  document.getElementById('cmModalName').textContent = m.name;
  document.getElementById('cmModalRole').textContent = `${m.role} • دورة ${m.term}`;
  document.getElementById('cmModalComm').textContent = m.committee;
  document.getElementById('cmModalBio').textContent = m.bio;
  document.getElementById('cmModalInit').innerHTML = m.initiatives.map(i => `<span class="tl-ach-item">✓ ${i}</span>`).join('');
  document.getElementById('cmModalTreeBtn').onclick = () => jumpToTreeNode(m.treeId);
  document.getElementById('councilMemberModal').classList.add('open');
}

function renderCouncilTimeline(idx = 0) {
  const era = COUNCIL_ERAS[idx];
  document.querySelectorAll('#homeTimelineYears .year-btn').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.idx) === idx);
  });
  const stage = document.getElementById('timelineStage');
  if (!stage) return;
  stage.style.gridTemplateColumns = '1fr';
  stage.innerHTML = `
    <div>
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
        <span class="tag ${era.isCurrent ? 'tag-emerald' : 'tag-gold'}">${era.isCurrent ? 'المجلس الحالي • ' : 'دورة '}${era.year}</span>
        <button class="btn-outline" onclick="switchView('council')">فتح صفحة المجالس الكاملة ←</button>
      </div>
      <h3 style="font-size:18px; font-weight:800; margin:8px 0 4px;">${era.title}</h3>
      <p style="font-size:13.5px; color:var(--ink-2); margin-bottom:14px;">${era.summary}</p>
      <div class="past-members-row">
        ${era.members.slice(0, 3).map(renderCouncilMemberCard).join('')}
      </div>
    </div>
  `;
}

function renderCommittee(key = 'relief') {
  const c = COMMITTEES[key];
  document.querySelectorAll('.comm-tab').forEach(b => b.classList.toggle('active', b.dataset.key === key));
  const panel = document.getElementById('committeePanel');
  if (!panel) return;
  panel.innerHTML = `
    <div>
      <span class="tag ${c.badgeCls}">${c.badge}</span>
      <h3 style="font-size:18px; font-weight:800; margin:10px 0 6px;">${c.title}</h3>
      <p style="font-size:13.5px; color:var(--ink-2); margin-bottom:14px;">${c.desc}</p>
      <button class="btn-primary" onclick="openContributeModal('${c.requestType}')">${c.ctaLabel} ←</button>
    </div>
    <div class="comm-metrics">
      ${c.metrics.map(m => `<div class="comm-metric"><strong>${m.v}</strong><span>${m.l}</span></div>`).join('')}
    </div>
  `;
}

function renderDirectory() {
  const q = (document.getElementById('dirSearch')?.value || '').trim();
  const spec = document.getElementById('dirSpecialty')?.value || 'all';
  const city = document.getElementById('dirCity')?.value || 'all';
  const list = DIRECTORY_MEMBERS.filter(m =>
    (!q || m.name.includes(q) || m.title.includes(q) || m.city.includes(q)) &&
    (spec === 'all' || m.specialty === spec) &&
    (city === 'all' || m.city === city)
  );
  const grid = document.getElementById('directoryGrid');
  if (!grid) return;
  grid.innerHTML = list.length ? list.map(m => `
    <div class="member-card">
      <div class="member-head">
        <div class="member-av">${m.name.replace(/^(د\.|م\.|أ\.د\.)\s+/, '').charAt(0)}</div>
        <div>
          <h4 style="font-size:15px; font-weight:800;">${m.name}</h4>
          <div style="font-size:12px; color:var(--ink-2);">${m.title}</div>
        </div>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <span class="tag tag-gold">${m.specialty}</span>
        <span class="tag tag-emerald">${m.city}</span>
        <span class="tag tag-slate">${m.degree}</span>
      </div>
      <div class="member-contact-box" id="contact-${m.id}">${m.contact}</div>
      <div style="display:flex; gap:8px; margin-top:4px;">
        <button class="btn-outline" style="flex:1;" onclick="jumpToTreeNode('${m.treeId}')">موقعه بالشجرة ←</button>
        <button class="btn-primary" style="flex:1;" onclick="toggleContact('${m.id}')">وسيلة التواصل</button>
      </div>
    </div>
  `).join('') : `<p style="color:var(--ink-muted); padding:16px;">لا توجد نتائج مطابقة للبحث.</p>`;
}

function toggleContact(id) {
  const el = document.getElementById('contact-' + id);
  if (el) el.classList.toggle('open');
}

// =============================================================================
// INTERACTIVE MODALS (Lightbox, WhatsApp Card, Command Search, Contribute)
// =============================================================================
function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
}

function openLightbox(occId) {
  const occ = OCCASIONS.find(o => o.id === occId);
  if (!occ) return;
  activeLightboxOcc = occ;
  activeLightboxIdx = 0;
  updateLightboxSlide();
  document.getElementById('lbTitle').textContent = occ.title;
  document.getElementById('lbDate').textContent = `${occ.categoryLabel} • ${occ.date}`;
  document.getElementById('lbExcerpt').textContent = occ.excerpt;
  document.getElementById('lbTags').innerHTML = occ.taggedPeople.map(p =>
    `<button class="leaf-chip" onclick="jumpToTreeNode('${p.id}')"><span class="leaf-dot"></span>${p.name}</button>`
  ).join('');
  document.getElementById('lbWaBtn').onclick = () => { closeAllModals(); openWhatsAppCard(occ.id); };
  document.getElementById('lightboxModal').classList.add('open');
}

function updateLightboxSlide() {
  if (!activeLightboxOcc) return;
  const photos = activeLightboxOcc.photos;
  const cur = photos[activeLightboxIdx];
  document.getElementById('lbImg').src = cur.src;
  document.getElementById('lbCaption').textContent = cur.caption;
  document.getElementById('lbCounter').textContent = `${activeLightboxIdx + 1} / ${photos.length}`;
}

function stepLightbox(dir) {
  if (!activeLightboxOcc) return;
  const len = activeLightboxOcc.photos.length;
  activeLightboxIdx = (activeLightboxIdx + dir + len) % len;
  updateLightboxSlide();
}

function openWhatsAppCard(occId) {
  const occ = OCCASIONS.find(o => o.id === occId);
  if (!occ) return;
  document.getElementById('waBadge').textContent = occ.categoryLabel;
  document.getElementById('waTitle').textContent = occ.title;
  document.getElementById('waDate').textContent = occ.date;
  document.getElementById('waImg').src = occ.photos[0].src;
  document.getElementById('waModal').classList.add('open');
}

function copyWhatsAppShare() {
  closeAllModals();
  showToast('تم نسخ رابط وبطاقة الواتساب الرسمية بشعار عائلة سكيك ✓');
}

function openCommandSearch() {
  document.getElementById('cmdModal').classList.add('open');
  const inp = document.getElementById('cmdInput');
  inp.value = '';
  renderCommandResults('');
  setTimeout(() => inp.focus(), 100);
}

function renderCommandResults(q) {
  const query = (q || '').trim();
  const box = document.getElementById('cmdResults');
  const people = SkaikTree.searchNodes(query).slice(0, 4);
  const occs = OCCASIONS.filter(o => !query || o.title.includes(query) || o.categoryLabel.includes(query)).slice(0, 3);

  let html = '';
  if (people.length) {
    html += `<div style="font-family:'Cairo'; font-size:11px; font-weight:800; color:var(--gold); margin:6px 0;">أفراد في شجرة الزيتون</div>`;
    html += people.map(p => `
      <div class="search-item" onclick="jumpToTreeNode('${p.id}')">
        <div><strong>${SkaikTree.fullLineage(p)}</strong><small>الجيل ${p.genNum} • ${p.childIds.length} أبناء</small></div>
        <span class="tag tag-emerald">الشجرة ←</span>
      </div>
    `).join('');
  }
  if (occs.length) {
    html += `<div style="font-family:'Cairo'; font-size:11px; font-weight:800; color:var(--gold); margin:10px 0 6px;">المناسبات والأخبار</div>`;
    html += occs.map(o => `
      <div class="search-item" onclick="closeAllModals(); openLightbox('${o.id}')">
        <div><strong>${o.title}</strong><small>${o.categoryLabel} • ${o.date}</small></div>
        <span class="tag tag-gold">الألبوم ←</span>
      </div>
    `).join('');
  }
  box.innerHTML = html || `<p style="padding:16px; text-align:center; color:var(--ink-muted);">لا توجد نتائج مطابقة.</p>`;
}

function openContributeModal(type = 'news') {
  const sel = document.getElementById('contribType');
  if (sel) sel.value = type;
  updateContribHint();
  document.getElementById('contribModal').classList.add('open');
}

function updateContribHint() {
  const val = document.getElementById('contribType').value;
  const hint = document.getElementById('contribPrivacyHint');
  if (val === 'feedback') {
    hint.textContent = 'اكتب ملاحظتك أو التعديل المقترح على التصميم أو الأقسام ليتم اعتماده قبل بدء البرمجة النهائية.';
  } else if (val === 'relief') {
    hint.textContent = 'سرية تامة: يُرسل الطلب مباشرة لمسؤول اللجنة الإغاثية فقط ولا يظهر لأي زائر أو عضو آخر.';
  } else if (val === 'tree') {
    hint.textContent = 'يصل الطلب إلى مشرف الشجرة للتحقق من النسب واعتماده قبل إضافته تلقائياً لشجرة الزيتون.';
  } else {
    hint.textContent = 'تراجع اللجنة الإعلامية المادة وتتحقق من موافقة أصحاب الصور قبل النشر الرسمي.';
  }
}

function switchLibTab(tab) {
  activeLibTab = tab;
  document.getElementById('libtab-books')?.classList.toggle('active', tab === 'books');
  document.getElementById('libtab-memory')?.classList.toggle('active', tab === 'memory');
  document.getElementById('libPanelBooks').style.display = tab === 'books' ? 'block' : 'none';
  document.getElementById('libPanelMemory').style.display = tab === 'memory' ? 'block' : 'none';
}

function setBookType(type, btn) {
  activeBookType = type;
  document.querySelectorAll('#bookFilterStrip .filter-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderLibraryBooks();
}

function setMemType(type, btn) {
  activeMemType = type;
  document.querySelectorAll('#memFilterStrip .filter-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderMemoryArchive();
}

function renderLibraryBooks() {
  const grid = document.getElementById('booksGrid');
  if (!grid) return;
  const q = (document.getElementById('bookSearch')?.value || '').trim();
  const list = LIBRARY_BOOKS.filter(b =>
    (activeBookType === 'all' || b.type === activeBookType) &&
    (!q || b.title.includes(q) || b.author.includes(q) || b.summary.includes(q))
  );
  grid.innerHTML = list.length ? list.map(b => `
    <article class="book-card" onclick="openBookModal('${b.id}')">
      <div class="book-cover ${b.coverStyle}">
        <span class="book-cover-type">${b.typeLabel}</span>
        <span class="book-cover-title">${b.title}</span>
        <span class="book-cover-year">${b.year}</span>
      </div>
      <div class="book-info">
        <div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:5px;">
            <span class="tag tag-gold">${b.typeLabel}</span>
            <span class="tag ${b.canDownload ? 'tag-emerald' : 'tag-slate'}">${b.canDownload ? 'متاح للقراءة' : 'تعريفي فقط'}</span>
          </div>
          <h4>${b.title}</h4>
          <div class="book-author">${b.author}</div>
          <p class="book-desc">${b.summary}</p>
        </div>
        <div class="book-meta-foot">
          <span>${b.publisher} • ${b.year}</span>
          <span style="color:var(--gold); font-family:'Cairo'; font-weight:800;">التفاصيل ←</span>
        </div>
      </div>
    </article>
  `).join('') : `<p style="padding:20px; color:var(--ink-muted);">لا توجد إصدارات مطابقة للبحث.</p>`;
}

function renderMemoryArchive() {
  const grid = document.getElementById('memoryGrid');
  if (!grid) return;
  const list = MEMORY_ARCHIVE.filter(m => activeMemType === 'all' || m.type === activeMemType);
  grid.innerHTML = list.map(m => `
    <article class="memory-card" onclick="openMemoryModal('${m.id}')">
      <div class="memory-thumb">
        <img src="${m.image}" alt="${m.title}" />
        <span class="memory-year-badge">${m.year}</span>
      </div>
      <div class="memory-body">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <span class="tag ${m.verificationCls}">${m.verificationLabel}</span>
          <span class="tag tag-gold">${m.typeLabel}</span>
        </div>
        <h4>${m.title}</h4>
        <p>${m.story}</p>
        <div class="memory-source">
          <span>${m.source}</span>
          <span style="color:var(--gold); font-family:'Cairo'; font-weight:800;">قراءة الوثيقة ←</span>
        </div>
      </div>
    </article>
  `).join('');
}

function openBookModal(bookId) {
  const b = LIBRARY_BOOKS.find(x => x.id === bookId);
  if (!b) return;
  document.getElementById('bmType').textContent = b.typeLabel;
  document.getElementById('bmTitle').textContent = b.title;
  document.getElementById('bmAuthor').textContent = `المؤلف: ${b.author}`;
  document.getElementById('bmMeta').textContent = `${b.publisher}  •  سنة النشر: ${b.year}  •  ${b.pages}`;
  document.getElementById('bmSummary').textContent = b.summary;
  document.getElementById('bmRights').textContent = b.rightsNote;
  const actionBtn = document.getElementById('bmActionBtn');
  if (b.canDownload) {
    actionBtn.textContent = 'قراءة / تحميل الإصدار (PDF) ←';
    actionBtn.onclick = () => { closeAllModals(); showToast(`تم فتح نسخة القراءة المعتمدة: ${b.title}`); };
  } else {
    actionBtn.textContent = 'طلب نسخة مرجعية عبر اللجنة الثقافية';
    actionBtn.onclick = () => { closeAllModals(); openContributeModal('news'); };
  }
  document.getElementById('bookDetailModal').classList.add('open');
}

function openMemoryModal(memId) {
  const m = MEMORY_ARCHIVE.find(x => x.id === memId);
  if (!m) return;
  document.getElementById('mmImg').src = m.image;
  document.getElementById('mmVerif').className = `tag ${m.verificationCls}`;
  document.getElementById('mmVerif').textContent = m.verificationLabel;
  document.getElementById('mmYear').textContent = `${m.typeLabel} • ${m.year}`;
  document.getElementById('mmTitle').textContent = m.title;
  document.getElementById('mmStory').textContent = m.story;
  document.getElementById('mmSource').textContent = m.source;
  document.getElementById('mmPrivacy').textContent = m.privacyNote;
  document.getElementById('memoryDetailModal').classList.add('open');
}

function openLibraryView(tab = 'books') {
  switchView('library');
  switchLibTab(tab);
}

function openSectionMoreModal(sectionKey) {
  const titleEl = document.getElementById('moreModalTitle');
  const subEl = document.getElementById('moreModalSub');
  const bodyEl = document.getElementById('moreModalBody');
  if (!titleEl || !bodyEl) return;

  if (sectionKey === 'figures') {
    titleEl.textContent = 'أعلام وشخصيات عائلة سكيك';
    subEl.textContent = 'موسوعة تعريفية بالشخصيات التي أسهمت في خدمة العائلة والمجتمع والوطن';
    bodyEl.innerHTML = `<div style="display:grid; gap:10px;">${ALL_COUNCIL_MEMBERS.map(m => `
      <div class="home-person-mini" onclick="closeAllModals(); openCouncilMemberModal('${m.id}')">
        <img src="${m.photo}" alt="${m.name}" />
        <div class="cm-info">
          <h4>${m.name}</h4>
          <div class="cm-role">${m.role} • ${m.term}</div>
          <div style="font-size:11.5px; color:var(--ink-2); margin-top:2px;">${m.bio.slice(0, 90)}...</div>
        </div>
        <span style="color:var(--gold); font-size:12px; font-weight:800;">السيرة ←</span>
      </div>
    `).join('')}</div>`;
  } else if (sectionKey === 'committees') {
    titleEl.textContent = 'لجان عائلة سكيك — التفاصيل والضوابط';
    subEl.textContent = 'نظرة موسّعة على أعمال اللجان الثلاث ومشاريعها وضوابط الخصوصية المعتمدة';
    bodyEl.innerHTML = `<div style="display:grid; gap:12px;">${Object.values(COMMITTEES).map(c => `
      <div class="doc-card">
        <span class="tag ${c.badgeCls}" style="align-self:flex-start;">${c.badge}</span>
        <h4>${c.title}</h4>
        <p style="font-size:12.5px; color:var(--ink-2);">${c.desc}</p>
        <div class="comm-metrics" style="margin-top:6px;">
          ${c.metrics.map(m => `<div class="comm-metric" style="padding:8px;"><strong style="font-size:15px;">${m.v}</strong><span>${m.l}</span></div>`).join('')}
        </div>
      </div>
    `).join('')}</div>`;
  } else if (sectionKey === 'library') {
    titleEl.textContent = 'المكتبة والكتب وذاكرة العائلة';
    subEl.textContent = 'إصدارات أبناء العائلة والوثائق التاريخية المصنّفة حسب درجة التوثيق';
    const items = [
      { tag: '✓ موثّق بوثيقة رسمية', cls: 'tag-emerald', title: 'سجل جذور عائلة سكيك والوثائق العثمانية', desc: 'مخطوطات وسجلات قديمة موثّقة بالمصدر والتاريخ وموافقة أصحابها.' },
      { tag: 'كتاب موثّق • 2024', cls: 'tag-gold', title: 'دراسات في القانون الدولي — أ.د. مازن خليل سكيك', desc: 'مرجع أكاديمي منشور بإذن المؤلف ضمن مكتبة أبناء العائلة.' },
      { tag: 'رسالة دكتوراه • 2026', cls: 'tag-gold', title: 'أطروحة الدكتوراه — د. سارة خليل سكيك', desc: 'أطروحة علمية حائزة على تقدير امتياز ومكرّمة من اللجنة الثقافية.' },
      { tag: 'رواية منقولة • قيد التحقق', cls: 'tag-amber', title: 'مراحل انتقال العائلة وانتشارها في المهجر', desc: 'توثيق شفهي من كبار السن يجري تدقيقه ومطابقته مع السجلات.' },
      { tag: 'أرشيف صوتي ومرئي', cls: 'tag-slate', title: 'ذكريات الديوان والمجالس السابقة (1984 – 2019)', desc: 'صور قديمة وتسجيلات محفوظة للأجيال القادمة مع وصف ومصدر كل مادة.' },
    ];
    bodyEl.innerHTML = `<div style="display:grid; gap:10px;">${items.map(it => `
      <div class="doc-card">
        <span class="tag ${it.cls}" style="align-self:flex-start;">${it.tag}</span>
        <h4>${it.title}</h4>
        <p style="font-size:12.5px; color:var(--ink-2);">${it.desc}</p>
      </div>
    `).join('')}</div>`;
  }
  document.getElementById('sectionMoreModal').classList.add('open');
}

function submitContribution(e) {
  e.preventDefault();
  const title = document.getElementById('contribTitle').value.trim();
  if (!title) { showToast('يرجى كتابة العنوان أو التفاصيل أولاً'); return; }
  e.target.reset();
  closeAllModals();
  showToast('تم استلام طلبك بنجاح ودخل مرحلة «المراجعة والتحقق» ✓');
}

function handleTreeSearchInput(q) {
  const box = document.getElementById('searchResults');
  const matches = SkaikTree.searchNodes(q);
  box.innerHTML = matches.length === 0
    ? `<div class="search-item"><span>لا توجد نتائج مطابقة</span></div>`
    : matches.map(m => `
      <div class="search-item" onclick="SkaikTree.focusNode('${m.id}')">
        <div><strong>${SkaikTree.fullLineage(m)}</strong><small>الجيل ${m.genNum} • ${m.childIds.length} أبناء</small></div>
        <span class="tag tag-emerald">زووم ←</span>
      </div>
    `).join('');
  box.classList.add('open');
}

function runKinship() {
  const a = document.getElementById('kinA').value;
  const b = document.getElementById('kinB').value;
  SkaikTree.calculateKinship(a, b);
}

// Keyboard shortcuts (Cmd/Ctrl+K for Universal Search, Esc to close modals)
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandSearch();
  } else if (e.key === 'Escape') {
    closeAllModals();
  }
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.tree-search-wrap')) {
    document.getElementById('searchResults')?.classList.remove('open');
  }
});

// Boot everything cleanly
document.addEventListener('DOMContentLoaded', () => {
  SkaikTree.init();
  renderHomeFeed();
  renderCouncilPage();
  renderArchive();
  renderLibraryBooks();
  renderMemoryArchive();
  renderCouncilTimeline(0);
  renderCommittee('relief');
  renderDirectory();

  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
});


if (window.self !== window.top || new URLSearchParams(location.search).get('embed') === '1') {
  document.body.classList.add('in-device-frame');
}
function setPreviewDevice(mode) {
  const stage = document.getElementById('deviceStage');
  const bezel = document.getElementById('deviceBezel');
  const frame = document.getElementById('deviceIframe');
  const lbl = document.getElementById('deviceStageLabel');
  if (!stage || !bezel || !frame) return;
  ['desktop', 'tablet', 'mobile'].forEach(k => {
    document.getElementById('dev-' + k)?.classList.toggle('active', k === mode);
  });
  if (mode === 'desktop') {
    document.body.classList.remove('previewing-device');
    stage.classList.remove('open');
    if (window.SkaikTree) setTimeout(() => SkaikTree.resizeCanvas(), 80);
    return;
  }
  if (!frame.dataset.loaded) {
    const url = new URL(window.location.href);
    url.searchParams.set('embed', '1');
    url.searchParams.set('v', '7');
    frame.src = url.toString();
    frame.dataset.loaded = '1';
  }
  document.body.classList.add('previewing-device');
  stage.classList.add('open');
  bezel.className = 'device-bezel ' + mode;
  lbl.textContent = mode === 'mobile'
    ? 'معاينة الجوال الحقيقية — 390 × 812 بكسل (تعمل القائمة السفلية والتمرير بالكامل)'
    : 'معاينة الآيباد الحقيقية — 820 × 1024 بكسل';
}
