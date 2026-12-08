/* Ribat API — ملف واحد مكتفي بذاته (بدون مكتبات خارجية) */
var window = globalThis;
/* بيانات تجريبية للتطبيق — تُستخدم أول مرة فقط (وضع العرض المحلي أو الخادم) */
window.RIBAT_SEED = {
  org: {
    name: "جمعية رباط للأعمال الخيرية والتنموية",
    short: "جمعية رباط",
    reg: "مقيدة برقم ٧٧٥٩ لسنة ٢٠٢٥",
    place: "إمبابة — الجيزة",
    structure: [
      { id: "s-fund", name: "أمانة الصندوق", units: [
        { id: "u-fin", name: "إدارة الماليات" },
        { id: "u-store", name: "إدارة المخازن" },
        { id: "u-recv", name: "لجنة الاستلام والتقييم" }
      ] },
      { id: "s-gen", name: "الأمانة العامة", units: [
        { id: "u-hq", name: "إدارة المقر" },
        { id: "u-vol", name: "إدارة التطوع" }
      ] },
      { id: "s-tech", name: "الأمانة الفنية", units: [
        { id: "u-research", name: "إدارة الأبحاث" },
        { id: "u-media", name: "إدارة الدعايا" },
        { id: "u-res", name: "إدارة الموارد" }
      ] },
      { id: "s-serv", name: "الأمانة الخدمية", units: [
        { id: "u-zad", name: "نشاط زاد", subs: [
          { id: "u-zad-osman", name: "تكية عثمان" },
          { id: "u-zad-pharm", name: "صيدلية رباط" }
        ] },
        { id: "u-scout", name: "نشاط الكشافة", subs: [
          { id: "u-scout-train", name: "تدريبات" },
          { id: "u-scout-camp", name: "معسكرات" },
          { id: "u-scout-league", name: "دوري رباط" }
        ] }
      ] }
    ]
  },

  users: [
    { id: "u-admin", name: "أحمد عبد الرحمن", phone: "01000000001", role: "admin", pin: "1234",
      position: "الأمين العام", unit: { sec: "s-gen", unit: "u-hq", sub: "" }, task: "الإشراف العام على الأمانات الأربع",
      skill: "إدارة", availability: "طوال الأسبوع", status: "active", createdAt: "2025-11-01T09:00:00+02:00", createdBy: "seed" },
    { id: "u-staff", name: "منى سيد", phone: "01000000002", role: "staff", pin: "1111",
      position: "مسؤول إدارة الأبحاث", unit: { sec: "s-tech", unit: "u-research", sub: "" }, task: "البحث الاجتماعي واعتماد الحالات",
      skill: "بحث اجتماعي", availability: "السبت–الخميس ١٠ص–٤م", status: "active", createdAt: "2025-11-05T09:00:00+02:00", createdBy: "seed" },
    { id: "u-vol1", name: "محمود حسن", phone: "01000000003", role: "volunteer", pin: "2222",
      position: "قائد فريق", unit: { sec: "s-serv", unit: "u-scout", sub: "u-scout-train" }, task: "تدريب الكشافة وإعداد القوافل",
      skill: "بحث حالة ميداني", availability: "الجمعة والسبت", status: "active", createdAt: "2025-12-01T09:00:00+02:00", createdBy: "seed" },
    { id: "u-vol2", name: "سارة إبراهيم", phone: "01000000004", role: "volunteer", pin: "2222",
      position: "متطوعة", unit: { sec: "s-serv", unit: "u-zad", sub: "u-zad-osman" }, task: "تجهيز وتوزيع وجبات تكية عثمان",
      skill: "تجهيز قوافل وتوزيع", availability: "أيام الأسبوع بعد ٥م", status: "active", createdAt: "2026-01-12T09:00:00+02:00", createdBy: "seed" },
    { id: "u-vol3", name: "كريم فتحي", phone: "01000000005", role: "volunteer", pin: "2222",
      position: "متطوع", unit: { sec: "s-tech", unit: "u-media", sub: "" }, task: "تصوير الفعاليات وإدارة السوشيال ميديا",
      skill: "تصوير وسوشيال ميديا", availability: "الجمعة", status: "active", createdAt: "2026-02-20T09:00:00+02:00", createdBy: "seed" },
    { id: "u-vol4", name: "يوسف عادل", phone: "01000000006", role: "volunteer", pin: "2222",
      position: "أمين مخزن", unit: { sec: "s-fund", unit: "u-store", sub: "" }, task: "استلام التبرعات العينية وفرزها بالمخزن",
      skill: "إدخال بيانات", availability: "السبت–الخميس ١٠ص–٤م", status: "active", createdAt: "2026-03-04T09:00:00+02:00", createdBy: "seed" },
    { id: "u-staff2", name: "هبة كامل", phone: "01000000007", role: "staff", pin: "1111",
      position: "منسقة بروتوكولات", unit: { sec: "s-tech", unit: "u-res", sub: "" }, task: "متابعة بروتوكولات المعامل والمراكز والشركات",
      skill: "تسويق وجمع تبرعات", availability: "طوال الأسبوع", status: "active", createdAt: "2026-04-11T09:00:00+02:00", createdBy: "seed" },
    { id: "u-member1", name: "مصطفى الشريف", phone: "01000000008", role: "member", pin: "3333",
      position: "عضو جمعية عمومية", unit: { sec: "s-gen", unit: "u-vol", sub: "" }, task: "متابعة أنشطة التطوع وحضور الاجتماعات",
      skill: "", availability: "حسب الظروف", status: "active", membershipUntil: "2027-01-05",
      createdAt: "2026-05-20T09:00:00+02:00", createdBy: "seed" },
    { id: "u-member2", name: "نادية فؤاد", phone: "01000000009", role: "member", pin: "3333",
      position: "عضو مجلس إدارة", unit: { sec: "s-fund", unit: "u-fin", sub: "" }, task: "مراجعة الميزانية والتقارير المالية",
      skill: "", availability: "حسب الظروف", status: "active", membershipUntil: "2026-11-20",
      createdAt: "2026-06-02T09:00:00+02:00", createdBy: "seed" },
    { id: "u-recv1", name: "خالد منصور", phone: "01000000010", role: "staff", pin: "1111",
      position: "مقرر لجنة الاستلام والتقييم", unit: { sec: "s-fund", unit: "u-recv", sub: "" }, task: "مراجعة الحالات الواردة وقرار الاعتماد أو الرفض",
      skill: "تقييم حالات", availability: "السبت–الخميس ١٠ص–٤م", status: "active", createdAt: "2025-11-10T09:00:00+02:00", createdBy: "seed" }
  ],

  cases: [
    {
      id: "c-1001", code: "RB-2026-0001", btype: "family", createdAt: "2026-11-12T11:20:00+02:00",
      createdBy: "u-vol1", createdByName: "محمود حسن",
      bname: "س. م. ع.", familyName: "س. م. ع.", guardian: "أرملة — ربة منزل", nationalId: "29603120101234", phone: "01099990001",
      address: "شارع الترعة البولاقية — إمبابة", area: "إمبابة", familySize: 5, monthlyIncome: 0,
      needType: "إيجار", needAmount: 3500, urgency: "عاجل",
      publicSummary: "أسرة من ٥ أفراد بلا عائل، الأم ربّة منزل ولا يوجد مصدر دخل ثابت. متأخر عليها إيجار شهرين ومهددة بالإخلاء، والأطفال في مراحل التعليم الأساسي.",
      researchNote: "زيارة ميدانية ١٢/١١: السكن إيجار قديم ١٨٠٠ جنيه شهريًا. شهادة وفاة الأب موجودة، وقسيمة الزواج. الأم تعمل أحيانًا باليومية في التنظيف. الأولاد ٣ في المدارس ومحتاجين مصاريف أنشطة. أوصي بصرف الإيجار المتأخر ثم مساعدة شهرية مؤقتة.",
      documents: [{ name: "شهادة-وفاة.pdf", size: 240000, kind: "pdf" }, { name: "صورة-عقد-الإيجار.jpg", size: 820000, kind: "img" }],
      status: "approved",
      statusHistory: [
        { at: "2026-11-12T11:20:00+02:00", by: "محمود حسن", to: "under_review", note: "تسجيل الحالة من الزيارة الميدانية" },
        { at: "2026-11-13T10:05:00+02:00", by: "منى سيد", to: "approved", note: "تم التحقق من المستندات — معتمدة للعرض" }
      ]
    },
    {
      id: "c-1002", code: "RB-2026-0002", btype: "family", createdAt: "2026-11-18T13:40:00+02:00",
      createdBy: "u-staff", createdByName: "منى سيد",
      bname: "ع. ح. م.", familyName: "ع. ح. م.", guardian: "رب أسرة — عامل يومي", nationalId: "28909150105678", phone: "01099990002",
      address: "عزبة الصعايدة — إمبابة", area: "إمبابة", familySize: 6, monthlyIncome: 2500,
      needType: "علاج", needAmount: 6000, urgency: "عاجل",
      publicSummary: "رب أسرة يعاني من فشل كلوي ويحتاج ٣ جلسات غسيل أسبوعيًا. دخل الأسرة لا يغطي تكلفة الجلسات والأدوية، ولديه ٤ أطفال في سن المدرسة.",
      researchNote: "تقرير طبي من مستشفى إمبابة العام يوضح الحاجة لـ ١٢ جلسة شهريًا. الأب توقف عن العمل بعد إصابته. الزوجة تعمل خياطة بالأجرة. أوصي بتغطية ٦٠٠٠ جنيه لمدة شهرين.",
      documents: [{ name: "تقرير-طبي.pdf", size: 310000, kind: "pdf" }],
      status: "approved",
      statusHistory: [
        { at: "2026-11-18T13:40:00+02:00", by: "منى سيد", to: "under_review", note: "تسجيل الحالة" },
        { at: "2026-11-19T09:30:00+02:00", by: "منى سيد", to: "approved", note: "تقرير طبي معتمد" }
      ]
    },
    {
      id: "c-1003", code: "RB-2026-0003", btype: "family", createdAt: "2026-10-24T16:10:00+02:00",
      createdBy: "u-vol2", createdByName: "سارة إبراهيم",
      bname: "ن. أ. س.", familyName: "ن. أ. س.", guardian: "يتيمة — تحت رعاية الجدة", nationalId: "30101010109876", phone: "01099990003",
      address: "شارع الوحدة — إمبابة", area: "إمبابة", familySize: 3, monthlyIncome: 1800,
      needType: "تجهيز عروسة", needAmount: 9000, urgency: "متوسط",
      publicSummary: "فتاة يتيمة في سن الزواج تعيش مع جدتها بمعاش صغير. تحتاج مساعدة في تجهيز الزواج (أجهزة منزلية أساسية ومفروشات) ولا تملك أي دخل.",
      researchNote: "بحث اجتماعي ٢٤/١٠: الجدة هي المعيلة بمعاش ١٨٠٠ جنيه. البنت خطبت ولا يوجد أي تجهيز. الأقارب يساعدون بشكل محدود. أوصي بتجهيز بالأساسيات فقط وقيمتها ٩٠٠٠ جنيه.",
      documents: [{ name: "شهادة-ميلاد.jpg", size: 410000, kind: "img" }, { name: "بحث-اجتماعي.pdf", size: 180000, kind: "pdf" }],
      status: "approved",
      statusHistory: [
        { at: "2026-10-24T16:10:00+02:00", by: "سارة إبراهيم", to: "under_review", note: "تسجيل الحالة" },
        { at: "2026-10-26T11:00:00+02:00", by: "منى سيد", to: "approved", note: "تم اعتماد القيمة" }
      ]
    },
    {
      id: "c-1004", code: "RB-2026-0004", btype: "family", createdAt: "2026-12-02T10:15:00+02:00",
      createdBy: "u-vol1", createdByName: "محمود حسن",
      bname: "ط. ر. ع.", familyName: "ط. ر. ع.", guardian: "طالب جامعي", nationalId: "30305050107777", phone: "01099990004",
      address: "شارع السودان — إمبابة", area: "إمبابة", familySize: 4, monthlyIncome: 3000,
      needType: "تعليم", needAmount: 4500, urgency: "متوسط",
      publicSummary: "طالب في السنة الثالثة بكلية الهندسة، الأب متوفى والأم تعمل باليومية. مهدد بالرسوب هذا العام بسبب عدم سداد مصاريف الدراسة والمشروع.",
      researchNote: "إفادة قيد + بيان مصاريف من الكلية ٤٥٠٠ جنيه. الطالب من الأوائل وحصل على تقدير جيد جدًا العام الماضي. أوصي بالسداد مباشرة للكلية.",
      documents: [{ name: "إفادة-قيد.pdf", size: 120000, kind: "pdf" }],
      status: "approved",
      statusHistory: [
        { at: "2026-12-02T10:15:00+02:00", by: "محمود حسن", to: "under_review", note: "تسجيل الحالة" },
        { at: "2026-12-03T12:20:00+02:00", by: "منى سيد", to: "approved", note: "مستندات سليمة" }
      ]
    },
    {
      id: "c-1005", code: "RB-2026-0005", btype: "family", createdAt: "2026-10-28T09:30:00+02:00",
      createdBy: "u-staff", createdByName: "منى سيد",
      bname: "ف. م. ح.", familyName: "ف. م. ح.", guardian: "ربة منزل — بلا عائل", nationalId: "29208120102222", phone: "01099990005",
      address: "المنيرة الغربية — إمبابة", area: "المنيرة الغربية", familySize: 7, monthlyIncome: 900,
      needType: "سلة غذاء", needAmount: 1200, urgency: "عادي",
      publicSummary: "أسرة من ٧ أفراد تعيش على معاش ضمان ٩٠٠ جنيه شهريًا. تحتاج سلة غذاء شهرية ومواد تنظيف أساسية.",
      researchNote: "زيارة ميدانية: الشقة ٣ حجرات، الكهرباء مقطوعة عن بعض الغرف. لا يوجد مصدر دخل آخر. أوصي بسلة غذاء شهرية لمدة ٦ أشهر.",
      documents: [],
      status: "funded",
      statusHistory: [
        { at: "2026-10-28T09:30:00+02:00", by: "منى سيد", to: "under_review", note: "تسجيل" },
        { at: "2026-10-29T10:00:00+02:00", by: "منى سيد", to: "approved", note: "اعتماد" },
        { at: "2026-11-20T14:00:00+02:00", by: "أحمد عبد الرحمن", to: "funded", note: "تم تغطية المبلغ بالكامل" }
      ]
    },
    {
      id: "c-1006", code: "RB-2026-0006", btype: "family", createdAt: "2026-12-05T17:45:00+02:00",
      createdBy: "u-vol2", createdByName: "سارة إبراهيم",
      bname: "م. ص. أ.", familyName: "م. ص. أ.", guardian: "شاب — إعاقة حركية", nationalId: "29907070105555", phone: "01099990006",
      address: "شارع الحرية — إمبابة", area: "إمبابة", familySize: 3, monthlyIncome: 2200,
      needType: "أجهزة", needAmount: 5000, urgency: "متوسط",
      publicSummary: "شاب في العشرينيات لديه إعاقة حركية ويحتاج كرسيًا متحركًا مناسبًا لمساعدته على الحركة والانتقال للعلاج.",
      researchNote: "تقرير طبي يحدد مواصفات الكرسي. الأسرة تتحمل جزءًا من التكلفة. أوصي بشراء كرسي مستعمل بحالة جيدة أو جديد حسب المتاح في المخزن.",
      documents: [{ name: "تقرير-طبي.pdf", size: 200000, kind: "pdf" }],
      status: "approved",
      statusHistory: [
        { at: "2026-12-05T17:45:00+02:00", by: "سارة إبراهيم", to: "under_review", note: "تسجيل الحالة" },
        { at: "2026-12-06T11:30:00+02:00", by: "منى سيد", to: "approved", note: "معتمدة" }
      ]
    },
    {
      id: "c-1007", code: "RB-2026-0007", btype: "family", createdAt: "2026-12-07T12:00:00+02:00",
      createdBy: "u-vol1", createdByName: "محمود حسن",
      bname: "ح. ك. ر.", familyName: "ح. ك. ر.", guardian: "رب أسرة — عاطل", nationalId: "28812120109999", phone: "01099990007",
      address: "عزبة خير الله — إمبابة", area: "عزبة خير الله", familySize: 4, monthlyIncome: 1500,
      needType: "غذاء", needAmount: 1000, urgency: "عادي",
      publicSummary: "أسرة من ٤ أفراد، رب الأسرة بلا عمل ثابت منذ ٤ أشهر.",
      researchNote: "زيارة أولية — في انتظار مستندات الدخل.",
      documents: [],
      status: "under_review",
      statusHistory: [
        { at: "2026-12-07T12:00:00+02:00", by: "محمود حسن", to: "under_review", note: "تسجيل الحالة من الميدان" }
      ]
    },
    {
      id: "c-1008", code: "RB-2026-0008", btype: "family", createdAt: "2026-09-14T10:00:00+02:00",
      createdBy: "u-staff", createdByName: "منى سيد",
      bname: "أ. ب. م.", familyName: "أ. ب. م.", guardian: "أرملة", nationalId: "29411110103333", phone: "01099990008",
      address: "شارع الجيش — إمبابة", area: "إمبابة", familySize: 4, monthlyIncome: 1200,
      needType: "كسوة", needAmount: 2000, urgency: "عادي",
      publicSummary: "أسرة من ٤ أفراد تحتاج ملابس وأحذية للشتاء للأطفال في سن المدرسة.",
      researchNote: "تم صرف الكسوة من مخزن الجمعية في أكتوبر. الحالة مقفولة.",
      documents: [],
      status: "closed",
      statusHistory: [
        { at: "2026-09-14T10:00:00+02:00", by: "منى سيد", to: "under_review", note: "تسجيل" },
        { at: "2026-09-15T10:00:00+02:00", by: "منى سيد", to: "approved", note: "اعتماد" },
        { at: "2026-10-05T15:00:00+02:00", by: "أحمد عبد الرحمن", to: "closed", note: "تم التسليم وإغلاق الحالة" }
      ]
    },
    {
      id: "c-1009", code: "RB-2026-0009", btype: "training", createdAt: "2026-12-01T09:40:00+02:00",
      createdBy: "u-staff", createdByName: "منى سيد",
      bname: "تدريب خياطة — دفعة الشتاء", bcontact: "أ. سميرة حسن", bphone: "01099990011",
      address: "مركز شباب إمبابة", area: "إمبابة", bcount: 20,
      needType: "تدريب مهني", needAmount: 12000, urgency: "متوسط",
      publicSummary: "تدريب مهني على الخياطة لـ ٢٠ شابة من إمبابة على مدى ٦ أسابيع، يشمل ٥ ماكينات ومستلزمات الخامات وشنطة عدة لكل متدربة.",
      researchNote: "التدريب بالتعاون مع نشاط زاد. المدربة متطوعة. المطلوب: ٥ ماكينات خياطة + خامات + شنط عدة. المكان جاهز في مركز الشباب.",
      documents: [{ name: "عرض-سعر-المعدات.pdf", size: 150000, kind: "pdf" }],
      status: "approved",
      statusHistory: [
        { at: "2026-12-01T09:40:00+02:00", by: "منى سيد", to: "under_review", note: "تسجيل المستفيد (تدريب)" },
        { at: "2026-12-02T10:00:00+02:00", by: "أحمد عبد الرحمن", to: "approved", note: "معتمد — ضمن خطة نشاط زاد" }
      ]
    },
    {
      id: "c-1010", code: "RB-2026-0010", btype: "org", createdAt: "2026-12-04T14:20:00+02:00",
      createdBy: "u-staff2", createdByName: "هبة كامل",
      bname: "جمعية تنمية المجتمع المحلي — الوراق", bcontact: "أ. محمود عبد الله", bphone: "0223456790",
      address: "الوراق — الجيزة", area: "الوراق", bcount: 150,
      needType: "توزيع كراتين", needAmount: 8000, urgency: "عاجل",
      publicSummary: "جمعية شريكة توزع ١٥٠ كرتونة غذاء على أسر في الوراق، ومحتاجة دعم لشراء الكراتين وتغطية النقل داخل المنطقة.",
      researchNote: "بروتوكول تعاون موقّع مع الجمعية. التوزيع بمشاركة فريق الكشافة. المطلوب دعم مالي فقط، التوزيع على حساب الجمعية الشريكة.",
      documents: [{ name: "بروتوكول-تعاون.pdf", size: 260000, kind: "pdf" }],
      status: "approved",
      statusHistory: [
        { at: "2026-12-04T14:20:00+02:00", by: "هبة كامل", to: "under_review", note: "تسجيل مستفيد من نوع جمعية" },
        { at: "2026-12-05T09:15:00+02:00", by: "منى سيد", to: "approved", note: "بروتوكول ساري — معتمد" }
      ]
    },
    {
      id: "c-1011", code: "RB-2026-0011", btype: "individual", createdAt: "2026-12-08T10:05:00+02:00",
      createdBy: "u-vol1", createdByName: "محمود حسن",
      bname: "حالة فردية — شاب بلا مأوى", bcontact: "", bphone: "01099990012",
      address: "تحت كوبري إمبابة", area: "إمبابة", bcount: 1,
      needType: "مساعدة عاجلة", needAmount: 1500, urgency: "عاجل",
      publicSummary: "شاب في الثلاثينيات بلا مأوى ولا أوراق ثبوتية، يحتاج ملابس شتوية ووجبات لمدة شهر ومتابعة لاستخراج الأوراق.",
      researchNote: "تم رصده في القافلة الأخيرة. رافض الذهاب لدور الرعاية حاليًا. أوصي بمتابعة أسبوعية مع أخصائي.",
      documents: [],
      status: "under_review",
      statusHistory: [
        { at: "2026-12-08T10:05:00+02:00", by: "محمود حسن", to: "under_review", note: "تسجيل من الميدان" }
      ]
    }
  ],

  donors: [
    { id: "dn-1", name: "أ. محمد سعيد", dtype: "individual", phone: "01111110001", contact: "", note: "متبرع شهري — ١٠٠٠ جنيه", createdAt: "2026-10-01T10:00:00+02:00", createdBy: "منى سيد" },
    { id: "dn-2", name: "شركة النور للأدوية", dtype: "institution", category: "شركة", phone: "0223450002", contact: "أ. هشام فؤاد", note: "تبرع عيني: أدوية ومستلزمات صيدلية رباط", createdAt: "2026-09-12T11:00:00+02:00", createdBy: "هبة كامل" },
    { id: "dn-3", name: "مؤسسة يد الخير", dtype: "institution", category: "مؤسسة", phone: "0223450003", contact: "أ. دينا رأفت", note: "شريك في قوافل الشتاء", createdAt: "2026-08-20T09:30:00+02:00", createdBy: "أحمد عبد الرحمن" },
    { id: "dn-4", name: "جمعية تنمية المجتمع المحلي — الوراق", dtype: "institution", category: "جمعية", phone: "0223456790", contact: "أ. محمود عبد الله", note: "بروتوكول تعاون — توزيع مشترك", createdAt: "2026-11-02T13:00:00+02:00", createdBy: "هبة كامل" },
    { id: "dn-5", name: "أ. سارة منير", dtype: "individual", phone: "01111110005", contact: "", note: "تبرعات عينية موسمية", createdAt: "2026-11-15T18:00:00+02:00", createdBy: "سارة إبراهيم" },
    { id: "dn-6", name: "معمل المختبر — إمبابة", dtype: "institution", category: "شركة", phone: "0223450001", contact: "أ. طارق سمير", note: "خصم ٤٠٪ على التحاليل لحالات الجمعية", createdAt: "2026-03-01T09:00:00+02:00", createdBy: "هبة كامل" }
  ],

  donations: [
    { id: "d-5001", receiptNo: "RC-2026-0001", at: "2026-11-15T19:10:00+02:00", recordedBy: "u-vol1", recordedByName: "محمود حسن", donorId: "dn-1", donorName: "أ. محمد سعيد", donorPhone: "01111110001", type: "cash", amount: 1000, channel: "فودافون كاش", caseId: "c-1001", note: "تبرع نقدي للإيجار", status: "allocated", statusHistory: [{ at: "2026-11-15T19:10:00+02:00", by: "محمود حسن", to: "pending", note: "تسجيل من المتطوع" }, { at: "2026-11-16T10:00:00+02:00", by: "منى سيد", to: "confirmed", note: "تم استلام المبلغ" }, { at: "2026-11-16T10:05:00+02:00", by: "منى سيد", to: "allocated", note: "مخصص لحالة RB-2026-0001" }] },
    { id: "d-5002", receiptNo: "RC-2026-0002", at: "2026-11-17T13:30:00+02:00", recordedBy: "u-staff", recordedByName: "منى سيد", donorId: "dn-3", donorName: "مؤسسة يد الخير", donorPhone: "0223450003", type: "inkind", itemName: "بطاطين", qty: 20, unit: "قطعة", caseId: null, note: "تبرع عيني لمخزن الجمعية", status: "confirmed", statusHistory: [{ at: "2026-11-17T13:30:00+02:00", by: "منى سيد", to: "confirmed", note: "تم الاستلام ودخل المخزن" }] },
    { id: "d-5003", receiptNo: "RC-2026-0003", at: "2026-11-20T11:00:00+02:00", recordedBy: "u-vol2", recordedByName: "سارة إبراهيم", donorId: "dn-5", donorName: "أ. سارة منير", donorPhone: "01111110005", type: "cash", amount: 1200, channel: "نقدي", caseId: "c-1005", note: "تغطية سلة غذاء", status: "delivered", statusHistory: [{ at: "2026-11-20T11:00:00+02:00", by: "سارة إبراهيم", to: "pending", note: "تسجيل" }, { at: "2026-11-20T14:00:00+02:00", by: "أحمد عبد الرحمن", to: "confirmed", note: "مستلم" }, { at: "2026-11-21T09:00:00+02:00", by: "أحمد عبد الرحمن", to: "delivered", note: "تم تسليم السلة للأسرة" }] },
    { id: "d-5004", receiptNo: "RC-2026-0004", at: "2026-11-26T20:45:00+02:00", recordedBy: "u-vol1", recordedByName: "محمود حسن", donorId: "dn-1", donorName: "أ. محمد سعيد", donorPhone: "01111110001", type: "cash", amount: 2000, channel: "انستاباي", caseId: "c-1003", note: "مساهمة في تجهيز العروسة", status: "allocated", statusHistory: [{ at: "2026-11-26T20:45:00+02:00", by: "محمود حسن", to: "pending", note: "تسجيل" }, { at: "2026-11-27T09:30:00+02:00", by: "منى سيد", to: "confirmed", note: "تم التحويل" }, { at: "2026-11-27T09:35:00+02:00", by: "منى سيد", to: "allocated", note: "مخصص لتجهيز العروسة" }] },
    { id: "d-5005", receiptNo: "RC-2026-0005", at: "2026-12-01T10:20:00+02:00", recordedBy: "u-staff", recordedByName: "منى سيد", donorId: "dn-2", donorName: "شركة النور للأدوية", donorPhone: "0223450002", type: "cash", amount: 3000, channel: "تحويل بنكي", caseId: "c-1002", note: "جلسات غسيل كلوي", status: "delivered", statusHistory: [{ at: "2026-12-01T10:20:00+02:00", by: "منى سيد", to: "confirmed", note: "وصل التحويل" }, { at: "2026-12-02T11:00:00+02:00", by: "منى سيد", to: "delivered", note: "تم سداد ٦ جلسات بالمستشفى" }] },
    { id: "d-5006", receiptNo: "RC-2026-0006", at: "2026-12-03T21:00:00+02:00", recordedBy: "u-vol2", recordedByName: "سارة إبراهيم", donorId: "dn-3", donorName: "مؤسسة يد الخير", donorPhone: "0223450003", type: "inkind", itemName: "أرز وسكر وزيت", qty: 30, unit: "كرتونة", caseId: null, note: "لتوزيع القافلة", status: "confirmed", statusHistory: [{ at: "2026-12-03T21:00:00+02:00", by: "سارة إبراهيم", to: "confirmed", note: "دخلت المخزن" }] },
    { id: "d-5007", receiptNo: "RC-2026-0007", at: "2026-12-05T18:30:00+02:00", recordedBy: "u-vol1", recordedByName: "محمود حسن", donorId: "dn-1", donorName: "أ. محمد سعيد", donorPhone: "01111110001", type: "cash", amount: 1500, channel: "فودافون كاش", caseId: "c-1004", note: "مصاريف دراسة", status: "confirmed", statusHistory: [{ at: "2026-12-05T18:30:00+02:00", by: "محمود حسن", to: "pending", note: "تسجيل" }, { at: "2026-12-06T09:00:00+02:00", by: "منى سيد", to: "confirmed", note: "تم الاستلام" }] },
    { id: "d-5008", receiptNo: "RC-2026-0008", at: "2026-12-06T12:10:00+02:00", recordedBy: "u-staff", recordedByName: "منى سيد", donorId: "dn-2", donorName: "شركة النور للأدوية", donorPhone: "0223450002", type: "cash", amount: 500, channel: "نقدي", caseId: null, note: "تبرع عام", status: "confirmed", statusHistory: [{ at: "2026-12-06T12:10:00+02:00", by: "منى سيد", to: "confirmed", note: "استلمت الخزينة" }] },
    { id: "d-5009", receiptNo: "RC-2026-0009", at: "2026-12-07T15:40:00+02:00", recordedBy: "u-vol3", recordedByName: "كريم فتحي", donorId: "dn-5", donorName: "أ. سارة منير", donorPhone: "01111110005", type: "inkind", itemName: "ملابس شتوية", qty: 45, unit: "قطعة", caseId: "c-1008", note: "كسوة شتاء", status: "pending", statusHistory: [{ at: "2026-12-07T15:40:00+02:00", by: "كريم فتحي", to: "pending", note: "تسجيل من المتطوع — في انتظار التأكيد" }] },
    { id: "d-5010", receiptNo: "RC-2026-0010", at: "2026-12-08T11:15:00+02:00", recordedBy: "u-vol1", recordedByName: "محمود حسن", donorId: null, donorName: "متبرع", donorPhone: "01111110010", type: "cash", amount: 700, channel: "فودافون كاش", caseId: "c-1006", note: "مساهمة كرسي متحرك", status: "pending", statusHistory: [{ at: "2026-12-08T11:15:00+02:00", by: "محمود حسن", to: "pending", note: "تسجيل" }] }
  ],

  inventory: [
    { id: "i-1", item: "بطاطين", qty: 34, unit: "قطعة", location: "مخزن الجمعية", note: "تبرع عيني — ديسمبر", status: "in_stock", updatedAt: "2026-12-03T10:00:00+02:00" },
    { id: "i-2", item: "أرز ٥ كجم", qty: 22, unit: "كيس", location: "مخزن الجمعية", note: "", status: "in_stock", updatedAt: "2026-12-03T10:00:00+02:00" },
    { id: "i-3", item: "زيت طعام ١ لتر", qty: 40, unit: "زجاجة", location: "مخزن الجمعية", note: "", status: "in_stock", updatedAt: "2026-12-03T10:00:00+02:00" },
    { id: "i-4", item: "كرسي متحرك", qty: 1, unit: "قطعة", location: "مخزن الجمعية", note: "مستعمل بحالة جيدة — مرشح لحالة RB-2026-0006", status: "in_stock", updatedAt: "2026-12-06T12:00:00+02:00" },
    { id: "i-5", item: "ملابس شتوية أطفال", qty: 45, unit: "قطعة", location: "مخزن الجمعية", note: "في انتظار فرز", status: "in_stock", updatedAt: "2026-12-07T15:40:00+02:00" },
    { id: "i-6", item: "شنط مدرسية", qty: 0, unit: "قطعة", location: "مخزن الجمعية", note: "تم صرفها كلها في سبتمبر", status: "out_of_stock", updatedAt: "2026-09-30T10:00:00+02:00" },
    { id: "i-7", item: "ماكينة خياطة", qty: 2, unit: "قطعة", location: "مخزن الجمعية", note: "لتدريب الخياطة — مطلوب ٣ كمان", status: "in_stock", updatedAt: "2026-12-02T10:00:00+02:00" }
  ],

  inventoryMoves: [
    { id: "mv-1", at: "2026-12-07T16:10:00+02:00", by: "u-vol4", byName: "يوسف عادل",
      itemId: "i-4", itemName: "كرسي متحرك", measure: "قطعة", qty: 1,
      caseId: "c-1006", caseCode: "RB-2026-0006", caseName: "م. ص. أ.",
      caseUnit: { sec: "s-serv", unit: "u-zad", sub: "u-zad-osman" },
      note: "الكرسي المستعمل مناسب لمواصفات التقرير الطبي",
      status: "pending", decidedBy: "", decidedAt: "", decisionNote: "" }
  ],

  referrals: [
    { id: "rf-1", code: "RF-2026-0001", refNo: "RF-2026-0001", at: "2026-12-04T10:20:00+02:00",
      caseId: "c-1006", caseCode: "RB-2026-0006", caseName: "م. ص. أ.",
      protocolId: "p-1", protocolName: "معمل المختبر — إمبابة", ptype: "lab",
      service: "تحاليل دم وكيمياء", note: "بخطاب من إدارة الأبحاث — الرقم المرجعي بيتكتب على الخطاب",
      status: "accepted", createdBy: "u-staff2", createdByName: "هبة كامل",
      statusHistory: [
        { at: "2026-12-04T10:20:00+02:00", by: "هبة كامل", to: "pending", note: "إحالة جديدة" },
        { at: "2026-12-04T13:05:00+02:00", by: "هبة كامل", to: "accepted", note: "المعمل قبل الإحالة" }
      ] }
  ],

  statements: [],

  convoys: [
    { id: "v-1", name: "قافلة الخير — إمبابة", date: "2026-12-12", place: "شارع الترعة — إمبابة", status: "planned", notes: "١٢٠ شنطة غذاء + كسوة شتاء", expected: 60, unitId: "u-scout-camp" },
    { id: "v-2", name: "قافلة الشتاء — المنيرة", date: "2026-11-21", place: "المنيرة الغربية", status: "done", notes: "تم توزيع ٨٠ شنطة", expected: 50, unitId: "u-scout-camp" },
    { id: "v-3", name: "قافلة عيادة متنقلة", date: "2026-10-17", place: "عزبة الصعايدة", status: "done", notes: "كشف ٩٥ حالة", expected: 40, unitId: "u-zad-pharm" }
  ],

  attendance: [
    { id: "a-1", convoyId: "v-2", userId: "u-vol1", userName: "محمود حسن", at: "2026-11-21T09:10:00+02:00", by: "منى سيد" },
    { id: "a-2", convoyId: "v-2", userId: "u-vol2", userName: "سارة إبراهيم", at: "2026-11-21T09:15:00+02:00", by: "منى سيد" },
    { id: "a-3", convoyId: "v-3", userId: "u-vol1", userName: "محمود حسن", at: "2026-10-17T08:50:00+02:00", by: "منى سيد" },
    { id: "a-4", convoyId: "v-1", userId: "u-vol3", userName: "كريم فتحي", at: "2026-12-07T13:00:00+02:00", by: "كريم فتحي" }
  ],

  /* بروتوكولات إدارة الموارد: معامل، مراكز أشعة، جمعيات، شركات */
  protocols: [
    { id: "p-1", name: "معمل المختبر — إمبابة", ptype: "lab", contact: "أ. طارق سمير", phone: "0223450001",
      services: ["تحاليل دم وكيمياء", "خصم ٤٠٪ لحالات الجمعية", "سحب عينات منزلي"],
      activityIds: ["u-research", "u-zad-pharm"], jointActivities: ["قوافل التحاليل المجانية", "يوم صحة شهري"],
      startDate: "2026-03-01", status: "active", note: "التحويل بخطاب من إدارة الأبحاث" },
    { id: "p-2", name: "مركز الشفاء للأشعة", ptype: "radiology", contact: "أ. هالة منير", phone: "0223450004",
      services: ["أشعة عادية وتلفزيونية", "أشعة مقطعية بخصم ٣٠٪", "تقرير طبي مجاني"],
      activityIds: ["u-research"], jointActivities: ["حملة كشف مبكر"],
      startDate: "2026-05-10", status: "active", note: "" },
    { id: "p-3", name: "مستشفى إمبابة العام", ptype: "hospital", contact: "د. عمرو صابر", phone: "0223450005",
      services: ["جلسات غسيل كلوي", "عمليات صغرى", "حضانات أطفال"],
      activityIds: ["u-research", "u-zad-pharm"], jointActivities: ["قافلة عيادة متنقلة"],
      startDate: "2025-12-01", status: "active", note: "تحويل الحالات الطبية عبر إدارة الأبحاث" },
    { id: "p-4", name: "شركة النور للأدوية", ptype: "company", contact: "أ. هشام فؤاد", phone: "0223450002",
      services: ["أدوية بأسعار الجملة", "تبرعات عينية شهرية لصيدلية رباط"],
      activityIds: ["u-zad-pharm"], jointActivities: ["تجهيز صيدلية رباط", "حملة أدوية الشتاء"],
      startDate: "2026-09-12", status: "active", note: "" },
    { id: "p-5", name: "جمعية تنمية المجتمع المحلي — الوراق", ptype: "association", contact: "أ. محمود عبد الله", phone: "0223456790",
      services: ["توزيع مشترك للكراتين", "قاعدة بيانات أسر", "قاعة للتدريب"],
      activityIds: ["u-scout-camp", "u-zad-osman"], jointActivities: ["قافلة الوراق المشتركة", "توزيع ١٥٠ كرتونة"],
      startDate: "2026-11-02", status: "active", note: "بروتوكول تعاون موقّع" },
    { id: "p-6", name: "نادي الكشافة المصري", ptype: "association", contact: "قائد/ سامح رشدي", phone: "0223450006",
      services: ["تدريب قادة كشافة", "معسكرات صيفية", "دعم دوري رباط"],
      activityIds: ["u-scout-train", "u-scout-camp", "u-scout-league", "u-vol"], jointActivities: ["معسكر الشتاء", "دوري رباط الأول"],
      startDate: "2026-02-15", status: "active", note: "" },
    { id: "p-7", name: "مركز نور الحياة للتحاليل", ptype: "lab", contact: "أ. رامي نبيل", phone: "0223450007",
      services: ["تحاليل فيروس سي", "خصم ٢٥٪"],
      activityIds: ["u-research"], jointActivities: ["حملة فيروس سي"],
      startDate: "2025-08-01", status: "paused", note: "متوقف مؤقتًا لحين تجديد الاتفاق" }
  ],

  /* طلبات الأعضاء وخدماتهم */
  requests: [
    { id: "rq-1", type: "خطاب عضوية", userId: "u-member1", userName: "مصطفى الشريف", title: "خطاب إثبات عضوية لجهة عمل",
      note: "محتاج خطاب باسم الجمعية يوضح أني عضو جمعية عمومية.", status: "done", at: "2026-11-20T10:00:00+02:00",
      handledBy: "أحمد عبد الرحمن", handledAt: "2026-11-21T12:00:00+02:00", reply: "تم إصدار الخطاب وتسليمه من المقر." },
    { id: "rq-2", type: "حجز قاعة/مقر", userId: "u-member2", userName: "نادية فؤاد", title: "حجز قاعة لاجتماع لجنة الماليات",
      note: "الخميس القادم من ٥ لـ ٧ مساءً، ٨ أفراد.", status: "approved", at: "2026-12-06T09:30:00+02:00",
      hallDate: "2026-12-17", hallFrom: "17:00", hallTo: "19:00",
      handledBy: "أحمد عبد الرحمن", handledAt: "2026-12-06T15:00:00+02:00", reply: "القاعة محجوزة — إدارة المقر أكدت." },
    { id: "rq-5", type: "حجز قاعة/مقر", userId: "u-member1", userName: "مصطفى الشريف", title: "حجز قاعة لورشة المتطوعين",
      note: "نفس القاعة — ورشة تدريب من ٦ لـ ٨ مساءً.", status: "pending", at: "2026-12-07T18:00:00+02:00",
      hallDate: "2026-12-17", hallFrom: "18:00", hallTo: "20:00", handledBy: "", handledAt: "", reply: "" },
    { id: "rq-3", type: "مشاركة في نشاط", userId: "u-member1", userName: "مصطفى الشريف", title: "المشاركة في قافلة ١٢ ديسمبر",
      note: "أقدر أشارك بالتوزيع من ٩ص لـ ٢م.", status: "pending", at: "2026-12-07T20:10:00+02:00",
      handledBy: "", handledAt: "", reply: "" },
    { id: "rq-4", type: "تجديد العضوية", userId: "u-member2", userName: "نادية فؤاد", title: "تجديد عضوية ٢٠٢٧",
      note: "تحويل الاشتراك تم من حساب الجمعية.", status: "pending", at: "2026-12-08T08:45:00+02:00",
      handledBy: "", handledAt: "", reply: "" }
  ],

  /* الأرشيف: سجلات منتهية جاهزة للتصدير للتطبيق الأرشيفي */
  archive: [],

  audit: []
};

/* منطق العمل المشترك بين المتصفح (وضع محلي) والخادم (وضع مشترك) — بدون DOM */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.RibatOps = api;
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  var ROLES = { admin: 'مدير', staff: 'موظف', volunteer: 'متطوع', member: 'عضو' };
  var BTYPES = { family: 'أسرة', training: 'تدريب', org: 'جمعية / مؤسسة', individual: 'حالة فردية' };
  var PTYPES = { lab: 'معمل تحاليل', radiology: 'مركز أشعة', hospital: 'مستشفى', association: 'جمعية', company: 'شركة' };
  var REQ_TYPES = ['خطاب عضوية', 'تجديد العضوية', 'حجز قاعة/مقر', 'مشاركة في نشاط', 'طلب تصوير/إعلام', 'استفسار'];
  var CASE_FLOW = {
    under_review: ['approved', 'rejected'],
    approved: ['funded', 'closed', 'rejected'],
    funded: ['closed', 'finished'],
    rejected: ['under_review'],
    closed: ['finished', 'under_review'],
    finished: []
  };
  var DONATION_FLOW = {
    pending: ['confirmed', 'rejected'],
    confirmed: ['allocated', 'delivered', 'rejected'],
    allocated: ['delivered'],
    delivered: [],
    rejected: ['confirmed']
  };
  var COUNTED = ['confirmed', 'allocated', 'delivered'];

  function hash(pin) {
    var s = 'ribat:' + String(pin), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return 'h' + (h >>> 0).toString(16);
  }

  function now() {
    var d = new Date(), off = -d.getTimezoneOffset(), sign = off >= 0 ? '+' : '-', a = Math.abs(off);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' +
      p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) +
      sign + p(Math.floor(a / 60)) + ':' + p(a % 60);
  }

  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function nextCode(db, list, prefix) {
    var year = new Date().getFullYear(), max = 0;
    db[list].forEach(function (r) {
      var m = String(r.code || r.receiptNo || '').match(/(\d{4})-(\d+)$/);
      if (m) max = Math.max(max, parseInt(m[2], 10));
    });
    var n = String(max + 1);
    while (n.length < 4) n = '0' + n;
    return prefix + '-' + year + '-' + n;
  }

  /* ---------- الهيكل التنظيمي ---------- */
  function structure(db) { return (db.org && db.org.structure) || []; }

  function secOf(db, secId) {
    return structure(db).filter(function (s) { return s.id === secId; })[0] || null;
  }

  function unitsFlat(db) {
    var out = [];
    structure(db).forEach(function (s) {
      (s.units || []).forEach(function (u) {
        out.push({ id: u.id, name: u.name, secId: s.id, secName: s.name, sub: '' });
        (u.subs || []).forEach(function (sub) {
          out.push({ id: sub.id, name: sub.name, secId: s.id, secName: s.name, parentId: u.id, parentName: u.name, sub: sub.id });
        });
      });
    });
    return out;
  }

  function unitById(db, id) {
    if (!id) return null;
    return unitsFlat(db).filter(function (x) { return x.id === id; })[0] || null;
  }

  function unitPath(db, unit) {
    if (!unit || !unit.unit) return { sec: '', unit: '', sub: '', label: 'غير محدد' };
    var s = secOf(db, unit.sec);
    var flat = unitById(db, unit.unit);
    var sub = unit.sub ? unitById(db, unit.sub) : null;
    var label = (s ? s.name : '') + ' › ' + (flat ? flat.name : '') + (sub ? ' › ' + sub.name : '');
    return { sec: s ? s.name : '', unit: flat ? flat.name : '', sub: sub ? sub.name : '', label: label };
  }

  function normalize(seed) {
    var db = JSON.parse(JSON.stringify(seed));
    ['users', 'cases', 'donations', 'inventory', 'inventoryMoves', 'convoys', 'attendance', 'audit', 'donors', 'protocols', 'requests', 'archive', 'referrals', 'alerts', 'statements'].forEach(function (k) {
      if (!Array.isArray(db[k])) db[k] = [];
    });
    if (!db.org) db.org = {};
    if (!Array.isArray(db.org.structure) || !db.org.structure.length) {
      db.org.structure = (seed.org && seed.org.structure) || [];
    }
    db.users.forEach(function (u) {
      if (u.pin) { u.pinHash = hash(u.pin); delete u.pin; }
      if (!u.status) u.status = 'active';
      if (!u.unit) u.unit = { sec: '', unit: '', sub: '' };
      if (!u.position) u.position = ROLES[u.role] || '';
    });
    /* كل سجل بيتبع أمانة/إدارة: بتتحدد من اللي سجّله. السجلات القديمة بتترحّل تلقائيًا */
    var byId = {};
    db.users.forEach(function (u) { byId[u.id] = u; });
    function ownerUnit(rec, fallback) {
      var u = byId[rec.createdBy] || byId[rec.recordedBy];
      if (u && u.unit && (u.unit.sec || u.unit.unit)) {
        return { sec: u.unit.sec || '', unit: u.unit.unit || '', sub: u.unit.sub || '' };
      }
      return { sec: fallback[0], unit: fallback[1], sub: '' };
    }
    db.cases.forEach(function (c) {
      if (!c.statusHistory) c.statusHistory = [];
      if (!c.documents) c.documents = [];
      if (!c.btype) c.btype = 'family';
      if (!c.bname) c.bname = c.familyName || '';
      if (!c.unit || (!c.unit.sec && !c.unit.unit)) c.unit = ownerUnit(c, ['s-tech', 'u-research']);
    });
    db.donations.forEach(function (d) {
      if (!d.statusHistory) d.statusHistory = [];
      if (!d.donorId) d.donorId = null;
      if (!d.unit || (!d.unit.sec && !d.unit.unit)) {
        var dc = d.caseId ? db.cases.filter(function (c) { return c.id === d.caseId; })[0] : null;
        d.unit = (dc && dc.unit) ? { sec: dc.unit.sec || '', unit: dc.unit.unit || '', sub: dc.unit.sub || '' }
          : ownerUnit(d, ['s-fund', 'u-fin']);
      }
    });
    db.donors.forEach(function (d) { if (!d.dtype) d.dtype = 'individual'; });
    db.protocols.forEach(function (p) { if (!p.activityIds) p.activityIds = []; if (!p.services) p.services = []; });
    db.requests.forEach(function (r) { if (!r.status) r.status = 'pending'; });
    db.version = 3;
    return db;
  }

  /* ---------- صلاحيات ---------- */
  function can(actor, action) {
    var role = actor && actor.role;
    if (!role) return false;
    if (role === 'admin') return true;
    var table = {
      'case.create': ['volunteer', 'staff'],
      'case.review': ['staff'],
      'case.status': ['staff'],
      'case.research': ['staff'],
      'case.archive': ['staff'],
      'donation.create': ['volunteer', 'staff'],
      'donation.status': ['staff'],
      'donor.create': ['volunteer', 'staff'],
      'inventory.write': ['staff'],
      'convoy.create': ['staff'],
      'convoy.close': ['staff'],
      'attendance.mark': ['volunteer', 'staff'],
      'report.view': ['staff'],
      'user.list': ['staff'],
      'user.create': [],
      'user.status': [],
      'user.assign': [],
      'protocol.create': ['staff'],
      'request.create': ['member', 'volunteer', 'staff'],
      'request.status': ['staff'],
      'archive.export': ['staff']
    };
    return (table[action] || []).indexOf(role) !== -1;
  }

  /* ---------- صلاحيات الأمانات: الدور + الأمانة/الإدارة ---------- */
  /* كل عمل إداري بيتحدد بالأمانة اللي السجل تابع لها، والمدير فقط بيشوف الكل.
     شوية قرارات محتاجة إدارة بعينها مهما كانت الأمانة. */
  var UNIT_CAPS = {
    'case.committee': ['u-recv'],      /* قرار الاعتماد/الرفض — لجنة الاستلام والتقييم */
    'inventory.write': ['u-store'],    /* المخزن — إدارة المخازن */
    'protocol.create': ['u-res'],      /* البروتوكولات — إدارة الموارد */
    'request.status': ['u-hq']         /* طلبات الأعضاء — إدارة المقر */
  };

  function unitOf(actor) {
    var u = (actor && actor.unit) || {};
    return { sec: u.sec || '', unit: u.unit || '', sub: u.sub || '' };
  }
  function caseUnitOf(actor) {
    var u = unitOf(actor);
    return (u.sec || u.unit) ? u : { sec: 's-tech', unit: 'u-research', sub: '' };
  }
  function unitsOf(actor) {
    var u = unitOf(actor);
    return [u.sec, u.unit, u.sub].filter(Boolean);
  }
  function hasUnit(actor, ids) {
    if (!actor) return false;
    if (actor.role === 'admin') return true;
    var mine = unitsOf(actor);
    var list = Array.isArray(ids) ? ids : [ids];
    return list.some(function (id) { return id && mine.indexOf(id) !== -1; });
  }
  function capUnit(actor, action) {
    var ids = UNIT_CAPS[action];
    if (!actor) return false;
    if (actor.role === 'admin') return true;
    if (!ids || !ids.length) return false;
    return hasUnit(actor, ids);
  }
  function canDecide(actor) { return capUnit(actor, 'case.committee'); }
  function canInventory(actor) {
    if (!actor) return false;
    if (actor.role === 'admin') return true;
    if (actor.role === 'member') return false;
    return hasUnit(actor, UNIT_CAPS['inventory.write']);
  }
  function recUnits(rec) {
    var u = (rec && rec.unit) || {};
    return [u.sec, u.unit, u.sub].filter(Boolean);
  }
  function inScope(actor, rec) {
    if (!actor) return false;
    if (actor.role === 'admin') return true;
    if (!rec) return false;
    if (rec.createdBy && rec.createdBy === actor.id) return true;
    if (rec.recordedBy && rec.recordedBy === actor.id) return true;
    var mine = unitsOf(actor), theirs = recUnits(rec);
    if (!mine.length || !theirs.length) return false;
    return theirs.some(function (x) { return mine.indexOf(x) !== -1; });
  }
  function requireScope(actor, rec, what) {
    if (inScope(actor, rec)) return;
    fail('السجل تابع لأمانة تانية — ' + (what || 'التعديل') + ' مسموح لأمانة السجل أو المدير');
  }
  /* الإجراءات المتاحة على الحالة حسب المستخدم — بتستخدمها الواجهة */
  function nextCaseActions(actor, c) {
    if (!actor || !c || !can(actor, 'case.status')) return [];
    if (c._scope && c._scope !== 'full' && c._scope !== 'committee') return [];
    var flow = (CASE_FLOW[c.status] || []).slice();
    if (c.status === 'under_review') return canDecide(actor) ? flow : [];
    return inScope(actor, c) ? flow : [];
  }

  function log(db, actor, action, entity, entityId, detail) {
    db.audit.unshift({
      id: uid('log'), at: now(),
      by: actor ? actor.name : 'زائر', byId: actor ? actor.id : 'public',
      action: action, entity: entity, entityId: entityId, detail: detail || ''
    });
    if (db.audit.length > 2000) db.audit.length = 2000;
  }

  function fail(msg) { var e = new Error(msg); e.userMessage = msg; throw e; }
  function req(v, msg) { if (v === undefined || v === null || String(v).trim() === '') fail(msg); }

  function login(db, phone, pin) {
    var u = db.users.find(function (x) { return String(x.phone).replace(/\s/g, '') === String(phone).replace(/\s/g, ''); });
    if (!u) return null;
    if (u.status !== 'active') return null;
    if (u.pinHash !== hash(pin)) return null;
    return u;
  }

  function publicUser(u) {
    return {
      id: u.id, name: u.name, phone: u.phone, role: u.role, skill: u.skill,
      availability: u.availability, status: u.status, position: u.position || '',
      unit: u.unit || { sec: '', unit: '', sub: '' }, task: u.task || '', photo: u.photo || ''
    };
  }

  function caseCollected(db, caseId) {
    return db.donations.filter(function (d) {
      return d.caseId === caseId && COUNTED.indexOf(d.status) !== -1 && d.type === 'cash';
    }).reduce(function (s, d) { return s + (Number(d.amount) || 0); }, 0);
  }

  function donorTotal(db, donorId) {
    return db.donations.filter(function (d) {
      return d.donorId === donorId && COUNTED.indexOf(d.status) !== -1;
    }).reduce(function (s, d) { return s + (Number(d.amount) || 0); }, 0);
  }

  /* ---------- الأرشيف ---------- */
  function archiveSnapshot(db, c) {
    var donations = db.donations.filter(function (d) { return d.caseId === c.id; }).map(function (d) {
      return {
        receiptNo: d.receiptNo, at: d.at, type: d.type, amount: d.amount, itemName: d.itemName,
        qty: d.qty, unit: d.unit, channel: d.channel, donorName: d.donorName, status: d.status
      };
    });
    return {
      refType: 'case', refId: c.id, code: c.code, btype: c.btype, bname: c.bname,
      needType: c.needType, needAmount: c.needAmount, collected: caseCollected(db, c.id),
      urgency: c.urgency, publicSummary: c.publicSummary, researchNote: c.researchNote,
      createdAt: c.createdAt, createdByName: c.createdByName, status: c.status,
      statusHistory: c.statusHistory || [], documents: (c.documents || []).map(function (d) {
        return { name: d.name, size: d.size, kind: d.kind };
      }),
      donations: donations,
      org: db.org ? { name: db.org.name, reg: db.org.reg, place: db.org.place } : {}
    };
  }

  /* ---------- تطبيق العمليات ---------- */
  function apply(db, actor, op, data) {
    data = data || {};
    var at = now();

    if (op === 'user.register') {
      req(data.name, 'الاسم مطلوب');
      req(data.phone, 'رقم الموبايل مطلوب');
      req(data.pin, 'كود الدخول مطلوب');
      if (String(data.pin).length < 4) fail('كود الدخول ٤ أرقام على الأقل');
      if (db.users.some(function (u) { return u.phone === String(data.phone).trim(); })) fail('الرقم مسجل بالفعل — جرّب الدخول');
      var nu = {
        id: uid('u'), name: String(data.name).trim(), phone: String(data.phone).trim(),
        role: 'volunteer', position: 'متطوع',
        unit: { sec: '', unit: '', sub: '' }, task: '',
        skill: data.skill || '', availability: data.availability || '',
        pinHash: hash(data.pin), status: 'active', createdAt: at, createdBy: 'تسجيل ذاتي'
      };
      db.users.push(nu);
      log(db, null, 'user.register', 'user', nu.id, 'تسجيل متطوع جديد: ' + nu.name);
      return { ok: true, user: publicUser(nu) };
    }

    if (op === 'user.create') {
      if (!actor || actor.role !== 'admin') fail('التسجيل متاح للمدير فقط');
      req(data.name, 'الاسم مطلوب'); req(data.phone, 'رقم الموبايل مطلوب'); req(data.pin, 'كود الدخول مطلوب');
      if (db.users.some(function (u) { return u.phone === String(data.phone).trim(); })) fail('الرقم مسجل بالفعل');
      var u2 = {
        id: uid('u'), name: String(data.name).trim(), phone: String(data.phone).trim(),
        role: ROLES[data.role] ? data.role : 'volunteer',
        position: data.position || (ROLES[data.role] || 'متطوع'),
        unit: { sec: data.sec || '', unit: data.unit || '', sub: data.sub || '' },
        task: data.task || '',
        skill: data.skill || '', availability: data.availability || '',
        pinHash: hash(data.pin), status: 'active', createdAt: at, createdBy: actor.name
      };
      db.users.push(u2);
      log(db, actor, 'user.create', 'user', u2.id, 'إضافة مستخدم بدور ' + ROLES[u2.role]);
      return { ok: true, user: publicUser(u2) };
    }

    if (op === 'user.status') {
      if (!actor || actor.role !== 'admin') fail('غير مسموح');
      var u3 = db.users.find(function (x) { return x.id === data.id; });
      if (!u3) fail('المستخدم غير موجود');
      if (u3.id === actor.id) fail('لا يمكنك إيقاف حسابك أنت');
      u3.status = data.status === 'active' ? 'active' : 'suspended';
      log(db, actor, 'user.status', 'user', u3.id, (u3.status === 'active' ? 'تفعيل' : 'إيقاف') + ' حساب ' + u3.name);
      return { ok: true };
    }

    if (op === 'user.assign') {
      if (!actor || actor.role !== 'admin') fail('التعيين متاح للمدير فقط');
      var u4 = db.users.find(function (x) { return x.id === data.id; });
      if (!u4) fail('المستخدم غير موجود');
      if (data.position !== undefined) u4.position = String(data.position).trim();
      if (data.task !== undefined) u4.task = String(data.task).trim();
      if (data.sec !== undefined || data.unit !== undefined) {
        u4.unit = { sec: data.sec || '', unit: data.unit || '', sub: data.sub || '' };
      }
      if (data.role && ROLES[data.role]) u4.role = data.role;
      log(db, actor, 'user.assign', 'user', u4.id, 'تحديث ملف ' + u4.name + ' — ' + unitPath(db, u4.unit).label);
      return { ok: true, user: publicUser(u4) };
    }

    if (op === 'user.profile') {
      if (!actor) fail('لازم تسجل دخول');
      var target = data.id && data.id !== actor.id ? db.users.find(function (x) { return x.id === data.id; }) : db.users.find(function (x) { return x.id === actor.id; });
      if (!target) fail('المستخدم غير موجود');
      if (target.id !== actor.id && actor.role !== 'admin') fail('غير مسموح');
      if (data.name !== undefined) { req(data.name, 'الاسم مطلوب'); target.name = String(data.name).trim(); }
      if (data.photo !== undefined) target.photo = String(data.photo || '');
      if (data.availability !== undefined) target.availability = String(data.availability || '');
      if (data.skill !== undefined) target.skill = String(data.skill || '');
      log(db, actor, 'user.profile', 'user', target.id, 'تحديث الملف الشخصي');
      return { ok: true, user: publicUser(target) };
    }

    if (op === 'user.pin') {
      if (!actor) fail('لازم تسجل دخول');
      var me = db.users.find(function (x) { return x.id === actor.id; });
      if (!me) fail('المستخدم غير موجود');
      if (me.pinHash !== hash(data.oldPin)) fail('الكود الحالي غير صحيح');
      req(data.newPin, 'الكود الجديد مطلوب');
      if (String(data.newPin).length < 4) fail('الكود الجديد ٤ أرقام على الأقل');
      me.pinHash = hash(data.newPin);
      log(db, actor, 'user.pin', 'user', me.id, 'تغيير كود الدخول');
      return { ok: true };
    }

    if (op === 'case.create') {
      if (!can(actor, 'case.create')) fail('غير مسموح بتسجيل الحالات');
      var btype = BTYPES[data.btype] ? data.btype : 'family';
      if (btype === 'family') req(data.familyName || data.bname, 'اسم الأسرة مطلوب');
      else req(data.bname, 'اسم المستفيد مطلوب');
      req(data.needAmount, 'المبلغ المطلوب');
      if (Number(data.needAmount) <= 0) fail('المبلغ المطلوب يجب أن يكون أكبر من صفر');
      req(data.needType, 'نوع المساعدة مطلوب');
      req(data.publicSummary, 'الوصف العام مطلوب (يظهر للمتبرعين بدون بيانات شخصية)');
      var c = {
        id: uid('c'), code: nextCode(db, 'cases', 'RB'), createdAt: at,
        createdBy: actor.id, createdByName: actor.name, btype: btype, unit: caseUnitOf(actor),
        bname: String(data.bname || data.familyName || '').trim(),
        bcontact: data.bcontact || '', bphone: data.bphone || data.phone || '', bcount: Number(data.bcount) || 0,
        familyName: data.familyName || data.bname || '', guardian: data.guardian || '', nationalId: data.nationalId || '',
        phone: data.phone || data.bphone || '', address: data.address || '', area: data.area || 'إمبابة',
        familySize: Number(data.familySize) || 0, monthlyIncome: Number(data.monthlyIncome) || 0,
        needType: data.needType, needAmount: Number(data.needAmount), urgency: data.urgency || 'عادي',
        publicSummary: String(data.publicSummary).trim(), researchNote: data.researchNote || '',
        documents: Array.isArray(data.documents) ? data.documents : [],
        status: 'under_review',
        statusHistory: [{ at: at, by: actor.name, to: 'under_review', note: 'تسجيل ' + (BTYPES[btype] || 'مستفيد') }]
      };
      db.cases.unshift(c);
      log(db, actor, 'case.create', 'case', c.id, 'تسجيل ' + (BTYPES[btype] || '') + ' جديد ' + c.code);
      return { ok: true, id: c.id, code: c.code };
    }

    if (op === 'case.status') {
      if (!can(actor, 'case.status')) fail('غير مسموح بتغيير حالة الحالات');
      var c2 = db.cases.find(function (x) { return x.id === data.id; });
      if (!c2) fail('الحالة غير موجودة');
      var isDecision = c2.status === 'under_review' && (data.status === 'approved' || data.status === 'rejected');
      if (isDecision) {
        if (!canDecide(actor)) fail('قرار الاعتماد أو الرفض من اختصاص لجنة الاستلام والتقييم');
      } else {
        requireScope(actor, c2, 'تغيير الحالة');
      }
      var allowed = CASE_FLOW[c2.status] || [];
      if (allowed.indexOf(data.status) === -1) fail('تغيير غير مسموح: من ' + c2.status + ' إلى ' + data.status);
      c2.status = data.status;
      c2.statusHistory.push({ at: at, by: actor.name, to: data.status, note: data.note || '' });
      log(db, actor, 'case.status', 'case', c2.id, c2.code + ' → ' + data.status + (data.note ? ' — ' + data.note : ''));
      return { ok: true };
    }

    if (op === 'case.research') {
      if (!can(actor, 'case.research')) fail('غير مسموح');
      var c3 = db.cases.find(function (x) { return x.id === data.id; });
      if (!c3) fail('الحالة غير موجودة');
      requireScope(actor, c3, 'إضافة ملاحظة بحث');
      req(data.note, 'الملاحظة مطلوبة');
      c3.researchNote = (c3.researchNote ? c3.researchNote + '\n\n' : '') + '[' + at.slice(0, 10) + ' — ' + actor.name + '] ' + data.note;
      log(db, actor, 'case.research', 'case', c3.id, 'إضافة ملاحظة بحث اجتماعي');
      return { ok: true };
    }

    /* إنهاء السجل وأرشفته: مفيش حذف — الحالة بتتحول "منتهية" وبتتسجل نسخة للأرشيف */
    if (op === 'case.finish') {
      if (!can(actor, 'case.archive')) fail('غير مسموح بأرشفة الحالات');
      var c4 = db.cases.find(function (x) { return x.id === data.id; });
      if (!c4) fail('الحالة غير موجودة');
      requireScope(actor, c4, 'أرشفة الحالة');
      if (c4.status === 'finished') fail('الحالة منتهية بالفعل');
      c4.status = 'finished';
      c4.statusHistory.push({ at: at, by: actor.name, to: 'finished', note: data.note || 'إنهاء السجل وتجهيزه للأرشيف' });
      var snap = archiveSnapshot(db, c4);
      var rec = {
        id: uid('ar'), refType: 'case', refId: c4.id, code: c4.code,
        title: (BTYPES[c4.btype] || '') + ' — ' + c4.needType + ' — ' + c4.bname,
        at: at, by: actor.name, exportedAt: null, payload: snap
      };
      db.archive.unshift(rec);
      log(db, actor, 'case.finish', 'case', c4.id, c4.code + ' → منتهية، سجل أرشيف ' + rec.id);
      return { ok: true, archiveId: rec.id };
    }

    if (op === 'archive.export') {
      if (!can(actor, 'archive.export')) fail('غير مسموح');
      if (actor.role !== 'admin') fail('تصدير الأرشيف متاح للمدير فقط');
      var rec2 = db.archive.find(function (x) { return x.id === data.id; });
      if (!rec2) fail('سجل الأرشيف غير موجود');
      rec2.exportedAt = at;
      rec2.exportedBy = actor.name;
      log(db, actor, 'archive.export', 'archive', rec2.id, 'تصدير ' + rec2.code + ' للتطبيق الأرشيفي');
      return { ok: true, record: rec2 };
    }

    if (op === 'donation.create' || op === 'donation.public') {
      var isPublic = op === 'donation.public';
      if (!isPublic && !can(actor, 'donation.create')) fail('غير مسموح بتسجيل التبرعات');
      if (data.type === 'cash') { req(data.amount, 'المبلغ مطلوب'); if (Number(data.amount) <= 0) fail('المبلغ يجب أن يكون أكبر من صفر'); }
      else { req(data.itemName, 'اسم الصنف مطلوب'); }
      var d = {
        id: uid('d'), receiptNo: nextCode(db, 'donations', 'RC'), at: at,
        recordedBy: actor ? actor.id : 'public', recordedByName: actor ? actor.name : 'زائر (صفحة المتبرعين)',
        donorId: data.donorId || null,
        donorName: data.donorName || 'متبرع', donorPhone: data.donorPhone || '',
        donorType: data.donorType === 'institution' ? 'institution' : 'individual',
        type: data.type === 'inkind' ? 'inkind' : 'cash',
        amount: data.type === 'inkind' ? 0 : Number(data.amount),
        itemName: data.itemName || '', qty: Number(data.qty) || 0, unit: data.unit || '',
        caseId: data.caseId || null, channel: data.channel || (isPublic ? 'نقدي' : ''), note: data.note || '',
        status: 'pending',
        statusHistory: [{ at: at, by: actor ? actor.name : 'زائر', to: 'pending', note: 'تسجيل تبرع' }]
      };
      var _dcase = d.caseId ? db.cases.find(function (x) { return x.id === d.caseId; }) : null;
      d.unit = (_dcase && _dcase.unit)
        ? { sec: _dcase.unit.sec || '', unit: _dcase.unit.unit || '', sub: _dcase.unit.sub || '' }
        : (actor ? unitOf(actor) : { sec: 's-fund', unit: 'u-fin', sub: '' });
      if (!d.unit.sec && !d.unit.unit) d.unit = { sec: 's-fund', unit: 'u-fin', sub: '' };
      db.donations.unshift(d);
      if (d.type === 'inkind' && d.status === 'confirmed') addStock(db, d, actor);
      log(db, actor, 'donation.create', 'donation', d.id, 'تبرع ' + d.receiptNo + ' (' + (d.type === 'cash' ? d.amount + ' ج.م' : d.itemName + ' × ' + d.qty) + ')');
      var _c = d.caseId ? db.cases.find(function (x) { return x.id === d.caseId; }) : null;
      return {
        ok: true, id: d.id, receiptNo: d.receiptNo, status: d.status,
        receipt: {
          receiptNo: d.receiptNo, at: d.at, type: d.type, amount: d.amount, itemName: d.itemName,
          qty: d.qty, unit: d.unit, channel: d.channel, donorName: d.donorName, status: d.status,
          caseCode: _c ? _c.code : null, caseNeedType: _c ? _c.needType : null
        }
      };
    }

    if (op === 'donation.status') {
      if (!can(actor, 'donation.status')) fail('غير مسموح بتأكيد التبرعات');
      var d2 = db.donations.find(function (x) { return x.id === data.id; });
      if (!d2) fail('التبرع غير موجود');
      if (actor.role !== 'admin') {
        var _dc2 = d2.caseId ? db.cases.find(function (x) { return x.id === d2.caseId; }) : null;
        if (!inScope(actor, _dc2 || { unit: d2.unit, recordedBy: d2.recordedBy })) {
          fail('التبرع تابع لحالة أو أمانة تانية — التأكيد من أمانة الصندوق أو المدير');
        }
      }
      var al = DONATION_FLOW[d2.status] || [];
      if (al.indexOf(data.status) === -1) fail('تغيير غير مسموح');
      if (data.status === 'allocated' && data.caseId) d2.caseId = data.caseId;
      d2.status = data.status;
      d2.statusHistory.push({ at: at, by: actor.name, to: data.status, note: data.note || '' });
      if (d2.type === 'inkind' && data.status === 'confirmed') addStock(db, d2, actor);
      log(db, actor, 'donation.status', 'donation', d2.id, d2.receiptNo + ' → ' + data.status);
      return { ok: true };
    }

    if (op === 'donor.create') {
      if (!can(actor, 'donor.create')) fail('غير مسموح بإضافة متبرعين');
      req(data.name, 'اسم المتبرع مطلوب');
      var dn = {
        id: uid('dn'), name: String(data.name).trim(),
        dtype: data.dtype === 'institution' ? 'institution' : 'individual',
        category: data.category || (data.dtype === 'institution' ? 'مؤسسة' : ''),
        phone: data.phone || '', contact: data.contact || '', note: data.note || '',
        createdAt: at, createdBy: actor.name
      };
      db.donors.unshift(dn);
      log(db, actor, 'donor.create', 'donor', dn.id, 'إضافة ' + (dn.dtype === 'institution' ? 'متبرع مؤسسي' : 'متبرع فرد') + ': ' + dn.name);
      return { ok: true, id: dn.id };
    }

    if (op === 'protocol.create') {
      if (!can(actor, 'protocol.create')) fail('غير مسموح بإضافة بروتوكولات');
      if (!hasUnit(actor, UNIT_CAPS['protocol.create'])) fail('البروتوكولات مسؤولية إدارة الموارد');
      req(data.name, 'اسم الجهة مطلوب');
      req(data.ptype, 'نوع الجهة مطلوب');
      var pr = {
        id: uid('p'), name: String(data.name).trim(), ptype: PTYPES[data.ptype] ? data.ptype : 'company',
        contact: data.contact || '', phone: data.phone || '',
        services: Array.isArray(data.services) ? data.services : String(data.services || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean),
        activityIds: Array.isArray(data.activityIds) ? data.activityIds : [],
        jointActivities: Array.isArray(data.jointActivities) ? data.jointActivities : String(data.jointActivities || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean),
        startDate: data.startDate || at.slice(0, 10), status: data.status || 'active', note: data.note || '',
        createdAt: at, createdBy: actor.name
      };
      db.protocols.unshift(pr);
      log(db, actor, 'protocol.create', 'protocol', pr.id, 'بروتوكول جديد: ' + pr.name);
      return { ok: true, id: pr.id };
    }

    /* ---------- إحالات البروتوكول: رقم مرجعي مربوط بحالة مستفيد ---------- */
    if (op === 'referral.create') {
      if (!capUnit(actor, 'protocol.create')) fail('الإحالات مسؤولية إدارة الموارد');
      var cseR = db.cases.find(function (x) { return x.id === data.caseId; });
      if (!cseR) fail('اختار الحالة اللي هتتحال');
      var prR = db.protocols.find(function (x) { return x.id === data.protocolId; });
      if (!prR) fail('اختار الجهة/البروتوكول');
      if (prR.status && prR.status !== 'active') fail('البروتوكول مش ساري');
      var refCode = nextCode(db, 'referrals', 'RF');
      var rf = {
        id: uid('rf'), code: refCode, refNo: refCode, at: at,
        caseId: cseR.id, caseCode: cseR.code, caseName: cseR.bname || cseR.familyName || '',
        protocolId: prR.id, protocolName: prR.name, ptype: prR.ptype,
        service: data.service || '', note: data.note || '',
        status: 'pending', createdBy: actor.id, createdByName: actor.name,
        statusHistory: [{ at: at, by: actor.name, to: 'pending', note: 'إحالة جديدة' }]
      };
      db.referrals.unshift(rf);
      log(db, actor, 'referral.create', 'referral', rf.id,
        'إحالة ' + rf.refNo + ' — ' + cseR.code + ' → ' + prR.name);
      return { ok: true, id: rf.id, refNo: rf.refNo };
    }

    if (op === 'referral.status') {
      if (!capUnit(actor, 'protocol.create')) fail('الإحالات مسؤولية إدارة الموارد');
      var rf2 = db.referrals.find(function (x) { return x.id === data.id; });
      if (!rf2) fail('الإحالة غير موجودة');
      if (['accepted', 'rejected', 'done'].indexOf(data.status) === -1) fail('حالة غير معروفة');
      if (rf2.status === 'done') fail('الإحالة خلصت');
      rf2.status = data.status;
      rf2.statusHistory.push({ at: at, by: actor.name, to: data.status, note: data.note || '' });
      log(db, actor, 'referral.status', 'referral', rf2.id, rf2.refNo + ' → ' + data.status);
      return { ok: true, status: rf2.status };
    }

    /* ---------- بيان/إقرار متبرع برقم مرجعي ---------- */
    if (op === 'statement.create') {
      if (actor.role !== 'admin' && (actor.role !== 'staff' || !hasUnit(actor, ['u-fin']))) fail('بيانات المتبرعين مسؤولية إدارة الماليات');
      var dsel = data.donorId ? (db.donors || []).filter(function (x) { return x.id === data.donorId; })[0] : null;
      var ph = String(data.donorPhone || (dsel && dsel.phone) || '').replace(/\s/g, '');
      var nm = String(data.donorName || (dsel && dsel.name) || '');
      var from = String(data.from || '').slice(0, 10);
      var to = String(data.to || '').slice(0, 10);
      var lines = db.donations.filter(function (d) {
        if (COUNTED.indexOf(d.status) === -1) return false;
        if (data.donorId && d.donorId === data.donorId) return true;
        if (ph && String(d.donorPhone || '').replace(/\s/g, '') === ph) return true;
        if (nm && String(d.donorName || '') === nm) return true;
        return false;
      }).filter(function (d) {
        var day = String(d.at || '').slice(0, 10);
        if (from && day < from) return false;
        if (to && day > to) return false;
        return true;
      });
      if (!lines.length) fail('مفيش تبرعات مؤكدة للمتبرع ده في الفترة المختارة');
      var totalS = lines.reduce(function (sum, d) { return sum + (d.type === 'cash' ? (Number(d.amount) || 0) : 0); }, 0);
      var codeMap = {};
      lines.forEach(function (d) {
        var c = d.caseId ? db.cases.find(function (x) { return x.id === d.caseId; }) : null;
        if (c) codeMap[c.code] = true;
      });
      var stCode = nextCode(db, 'statements', 'ST');
      var st = {
        id: uid('st'), code: stCode, no: stCode, at: at,
        donorName: lines[0].donorName || '', donorPhone: ph || lines[0].donorPhone || '',
        from: from, to: to, total: totalS, count: lines.length,
        caseCodes: Object.keys(codeMap), createdBy: actor.name,
        lines: lines.map(function (d) {
          var c = d.caseId ? db.cases.find(function (x) { return x.id === d.caseId; }) : null;
          return {
            receiptNo: d.receiptNo, at: d.at, type: d.type, amount: d.amount,
            itemName: d.itemName, qty: d.qty, unit: d.unit, channel: d.channel,
            caseCode: c ? c.code : '', status: d.status
          };
        })
      };
      db.statements.unshift(st);
      log(db, actor, 'statement.create', 'statement', st.id,
        'بيان متبرع ' + st.no + ' — ' + st.donorName + ' — ' + st.count + ' تبرع');
      return { ok: true, statement: st };
    }

    if (op === 'request.create') {
      if (!can(actor, 'request.create')) fail('غير مسموح');
      req(data.type, 'نوع الطلب مطلوب');
      req(data.title, 'عنوان الطلب مطلوب');
      var rq = {
        id: uid('rq'), type: data.type, userId: actor.id, userName: actor.name,
        unit: unitOf(actor),
        title: String(data.title).trim(), note: data.note || '', status: 'pending', at: at,
        handledBy: '', handledAt: '', reply: ''
      };
      db.requests.unshift(rq);
      log(db, actor, 'request.create', 'request', rq.id, 'طلب: ' + rq.type + ' — ' + rq.title);
      return { ok: true, id: rq.id };
    }

    if (op === 'request.status') {
      if (!can(actor, 'request.status')) fail('غير مسموح');
      var rq2 = db.requests.find(function (x) { return x.id === data.id; });
      if (!rq2) fail('الطلب غير موجود');
      if (!capUnit(actor, 'request.status') && !inScope(actor, rq2)) fail('الطلبات مسؤولية إدارة المقر');
      if (['pending', 'approved', 'rejected', 'done'].indexOf(data.status) === -1) fail('حالة غير معروفة');
      rq2.status = data.status;
      rq2.handledBy = actor.name;
      rq2.handledAt = at;
      if (data.reply) rq2.reply = data.reply;
      log(db, actor, 'request.status', 'request', rq2.id, rq2.title + ' → ' + data.status);
      return { ok: true };
    }

    if (op === 'inventory.add') {
      if (!canInventory(actor)) fail('المخزن مسؤولية إدارة المخازن');
      req(data.item, 'اسم الصنف مطلوب');
      var it = db.inventory.find(function (x) { return x.item === data.item && x.unit === (data.unit || 'قطعة'); });
      if (it) { it.qty = Number(it.qty) + Number(data.qty || 0); it.updatedAt = at; }
      else {
        it = { id: uid('i'), item: data.item, qty: Number(data.qty) || 0, unit: data.unit || 'قطعة', location: data.location || 'مخزن الجمعية', note: data.note || '', status: 'in_stock', updatedAt: at };
        db.inventory.unshift(it);
      }
      if (it.qty > 0) it.status = 'in_stock';
      log(db, actor, 'inventory.add', 'inventory', it.id, 'إضافة ' + data.qty + ' ' + it.unit + ' من ' + it.item);
      return { ok: true, id: it.id };
    }

    if (op === 'inventory.adjust') {
      if (!canInventory(actor)) fail('المخزن مسؤولية إدارة المخازن');
      var it2 = db.inventory.find(function (x) { return x.id === data.id; });
      if (!it2) fail('الصنف غير موجود');
      var q = Number(data.qty);
      if (isNaN(q) || q < 0) fail('الكمية غير صحيحة');
      it2.qty = q; it2.status = q > 0 ? 'in_stock' : 'out_of_stock'; it2.updatedAt = at;
      if (data.note) it2.note = data.note;
      log(db, actor, 'inventory.adjust', 'inventory', it2.id, it2.item + ' → ' + q + ' ' + it2.unit);
      return { ok: true };
    }

    /* ---------- صرف من المخزن: حركة مربوطة بحالة، والقرار للجنة الاستلام ---------- */
    if (op === 'inventory.issue') {
      if (!canInventory(actor)) fail('الصرف من المخزن مسؤولية إدارة المخازن');
      var it3 = db.inventory.find(function (x) { return x.id === data.itemId; });
      if (!it3) fail('الصنف غير موجود في المخزن');
      var q3 = Number(data.qty);
      if (!q3 || q3 <= 0) fail('الكمية لازم تكون أكبر من صفر');
      if (q3 > Number(it3.qty)) fail('الكمية المتاحة في المخزن ' + it3.qty + ' ' + it3.unit + ' بس');
      var cse = db.cases.find(function (x) { return x.id === data.caseId; });
      if (!cse) fail('اختار الحالة اللي هيتم الصرف لها');
      if (['approved', 'funded'].indexOf(cse.status) === -1) fail('الصرف متاح للحالات المعتمدة أو المكتملة التمويل فقط');
      var mv = {
        id: uid('mv'), at: at, by: actor.id, byName: actor.name,
        itemId: it3.id, itemName: it3.item, measure: it3.unit, qty: q3,
        caseId: cse.id, caseCode: cse.code, caseName: cse.bname || cse.familyName || '',
        caseUnit: cse.unit || null, note: data.note || '',
        status: 'pending', decidedBy: '', decidedAt: '', decisionNote: ''
      };
      db.inventoryMoves.unshift(mv);
      log(db, actor, 'inventory.issue', 'inventory', mv.id,
        'طلب صرف ' + q3 + ' ' + it3.unit + ' من ' + it3.item + ' للحالة ' + cse.code + ' — بانتظار قرار اللجنة');
      return { ok: true, id: mv.id };
    }

    if (op === 'inventory.decide') {
      if (!canDecide(actor)) fail('قرار الصرف من اختصاص لجنة الاستلام والتقييم');
      var mv2 = db.inventoryMoves.find(function (x) { return x.id === data.id; });
      if (!mv2) fail('حركة الصرف غير موجودة');
      if (mv2.status !== 'pending') fail('اتقرر في الحركة دي بالفعل');
      if (data.decision === 'approved') {
        var it4 = db.inventory.find(function (x) { return x.id === mv2.itemId; });
        if (!it4) fail('الصنف مابقاش في المخزن');
        if (Number(it4.qty) < Number(mv2.qty)) fail('الكمية المتاحة أقل من المطلوب (' + it4.qty + ' ' + it4.unit + ')');
        it4.qty = Number(it4.qty) - Number(mv2.qty);
        it4.status = it4.qty > 0 ? 'in_stock' : 'out_of_stock';
        it4.updatedAt = at;
        mv2.status = 'approved';
      } else if (data.decision === 'rejected') {
        mv2.status = 'rejected';
      } else fail('قرار غير معروف');
      mv2.decidedBy = actor.name; mv2.decidedAt = at; mv2.decisionNote = data.note || '';
      log(db, actor, 'inventory.decide', 'inventory', mv2.id,
        'قرار اللجنة: ' + (mv2.status === 'approved' ? 'موافقة وصرف ' : 'رفض صرف ') + mv2.qty + ' ' + mv2.measure +
        ' من ' + mv2.itemName + ' للحالة ' + mv2.caseCode);
      return { ok: true, status: mv2.status };
    }

    if (op === 'convoy.create') {
      if (!can(actor, 'convoy.create')) fail('غير مسموح');
      req(data.name, 'اسم القافلة مطلوب'); req(data.date, 'التاريخ مطلوب');
      var v = { id: uid('v'), name: data.name, date: data.date, place: data.place || '', status: 'planned', notes: data.notes || '', expected: Number(data.expected) || 0, unitId: data.unitId || '' };
      db.convoys.unshift(v);
      log(db, actor, 'convoy.create', 'convoy', v.id, 'إنشاء قافلة ' + v.name);
      return { ok: true, id: v.id };
    }

    if (op === 'convoy.close') {
      if (!can(actor, 'convoy.close')) fail('غير مسموح');
      var v2 = db.convoys.find(function (x) { return x.id === data.id; });
      if (!v2) fail('القافلة غير موجودة');
      v2.status = v2.status === 'done' ? 'planned' : 'done';
      log(db, actor, 'convoy.close', 'convoy', v2.id, v2.name + ' → ' + v2.status);
      return { ok: true };
    }

    if (op === 'attendance.mark') {
      if (!can(actor, 'attendance.mark')) fail('غير مسموح');
      var v3 = db.convoys.find(function (x) { return x.id === data.convoyId; });
      if (!v3) fail('القافلة غير موجودة');
      var who = data.userId || actor.id;
      if (who !== actor.id && actor.role === 'volunteer') fail('يمكنك تسجيل حضورك فقط');
      var target = db.users.find(function (x) { return x.id === who; });
      if (!target) fail('المستخدم غير موجود');
      var already = db.attendance.find(function (a) { return a.convoyId === v3.id && a.userId === who; });
      if (already) fail('الحضور مسجل بالفعل');
      var a = { id: uid('a'), convoyId: v3.id, userId: who, userName: target.name, at: at, by: actor.name };
      db.attendance.push(a);
      log(db, actor, 'attendance.mark', 'attendance', a.id, target.name + ' — ' + v3.name);
      return { ok: true, id: a.id };
    }

    fail('عملية غير معروفة: ' + op);
  }

  function addStock(db, donation, actor) {
    var item = donation.itemName || 'تبرع عيني';
    var it = db.inventory.find(function (x) { return x.item === item; });
    if (it) { it.qty = Number(it.qty) + (Number(donation.qty) || 0); it.updatedAt = now(); it.status = 'in_stock'; }
    else db.inventory.unshift({ id: uid('i'), item: item, qty: Number(donation.qty) || 0, unit: donation.unit || 'قطعة', location: 'مخزن الجمعية', note: 'من تبرع ' + donation.receiptNo, status: 'in_stock', updatedAt: now() });
  }

  function trackDonation(db, receiptNo) {
    var d = db.donations.find(function (x) { return String(x.receiptNo).toUpperCase() === String(receiptNo).trim().toUpperCase(); });
    if (!d) return null;
    var c = d.caseId ? db.cases.find(function (x) { return x.id === d.caseId; }) : null;
    return {
      receiptNo: d.receiptNo, at: d.at, type: d.type, amount: d.amount, itemName: d.itemName, qty: d.qty, unit: d.unit,
      channel: d.channel, status: d.status, statusHistory: d.statusHistory,
      caseCode: c ? c.code : null, casePublic: c ? c.publicSummary : null, caseNeedType: c ? c.needType : null
    };
  }

  /* الحالة كما تظهر للمتبرع: بدون أي بيانات شخصية */
  function publicCases(db) {
    return db.cases.filter(function (c) { return ['approved', 'funded'].indexOf(c.status) !== -1; })
      .map(function (c) {
        var title;
        if (c.btype === 'family') title = 'أسرة من ' + (c.familySize || 0) + ' أفراد';
        else if (c.btype === 'training') title = 'تدريب لـ ' + (c.bcount || 0) + ' متدرب';
        else if (c.btype === 'org') title = 'جمعية شريكة — ' + (c.area || 'الجيزة');
        else title = 'حالة فردية';
        return {
          id: c.id, code: c.code, btype: c.btype, btypeLabel: BTYPES[c.btype] || '', title: title,
          needType: c.needType, needAmount: c.needAmount, urgency: c.urgency,
          publicSummary: c.publicSummary, familySize: c.familySize, bcount: c.bcount,
          collected: caseCollected(db, c.id), status: c.status
        };
      });
  }

  /* ---------- التنبيهات: محسوبة من البيانات نفسها كل مرة ---------- */
  function lastStatusAt(c) {
    var h = (c.statusHistory || []);
    return h.length ? h[h.length - 1].at : c.createdAt;
  }
  function daysSince(iso) {
    if (!iso) return null;
    var d = new Date(iso);
    if (isNaN(d)) return null;
    return Math.floor((Date.now() - d.getTime()) / 86400000);
  }
  function daysLeft(iso) {
    if (!iso) return null;
    var d = new Date(iso);
    if (isNaN(d)) return null;
    return Math.ceil((d.getTime() - Date.now()) / 86400000);
  }
  function hm(s) {
    var m = String(s || '').match(/^(\d{1,2}):(\d{2})$/);
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  }
  function alerts(db) {
    var out = [];

    /* ١) تجديد العضوية */
    (db.users || []).forEach(function (u) {
      if (u.role !== 'member' || u.status !== 'active' || !u.membershipUntil) return;
      var left = daysLeft(u.membershipUntil);
      if (left === null || left > 30) return;
      out.push({
        id: 'al-m-' + u.id, kind: 'membership', severity: left < 0 ? 'high' : 'medium',
        title: (left < 0 ? 'عضوية منتهية — ' : 'عضوية قربت تنتهي — ') + u.name,
        detail: (left < 0 ? 'انتهت من ' + Math.abs(left) + ' يوم' : 'فاضل ' + left + ' يوم') + ' (' + String(u.membershipUntil).slice(0, 10) + ')',
        refId: u.id, date: u.membershipUntil, unit: u.unit || null
      });
    });

    /* ٢) تعارض حجز القاعة */
    var halls = (db.requests || []).filter(function (r) {
      return r.type === 'حجز قاعة/مقر' && ['pending', 'approved'].indexOf(r.status) !== -1 && r.hallDate;
    });
    for (var i = 0; i < halls.length; i++) {
      for (var j = i + 1; j < halls.length; j++) {
        var a = halls[i], b = halls[j];
        if (a.hallDate !== b.hallDate) continue;
        var af = hm(a.hallFrom), at2 = hm(a.hallTo), bf = hm(b.hallFrom), bt = hm(b.hallTo);
        if (af === null || at2 === null || bf === null || bt === null) continue;
        if (af >= bt || bf >= at2) continue;
        out.push({
          id: 'al-h-' + a.id + '-' + b.id, kind: 'hall', severity: 'high',
          title: 'تعارض حجز قاعة — ' + a.hallDate,
          detail: a.title + ' (' + a.hallFrom + '–' + a.hallTo + ') × ' + b.title + ' (' + b.hallFrom + '–' + b.hallTo + ')',
          refId: a.id, refId2: b.id, date: a.hallDate, unit: null
        });
      }
    }

    /* ٣) حالات متعطلة */
    (db.cases || []).forEach(function (c) {
      if (['under_review', 'approved', 'funded'].indexOf(c.status) === -1) return;
      var base = c.status === 'under_review' ? c.createdAt : lastStatusAt(c);
      var d = daysSince(base);
      if (d === null) return;
      var limit = c.status === 'under_review' ? 7 : (c.status === 'approved' ? 30 : 21);
      if (d < limit) return;
      var why = c.status === 'under_review' ? 'قيد المراجعة' : (c.status === 'approved' ? 'معتمدة من غير ما تكتمل تمويلها' : 'مكتملة التمويل من غير إغلاق');
      out.push({
        id: 'al-c-' + c.id, kind: 'case', severity: d > limit * 2 ? 'high' : 'medium',
        title: 'حالة متعطلة — ' + c.code,
        detail: why + ' من ' + d + ' يوم (' + String(base).slice(0, 10) + ')',
        refId: c.id, date: base, unit: c.unit || null
      });
    });

    var rank = { high: 0, medium: 1, low: 2 };
    return out.sort(function (x, y) {
      if (rank[x.severity] !== rank[y.severity]) return rank[x.severity] - rank[y.severity];
      return String(x.date) < String(y.date) ? -1 : 1;
    });
  }

  function stats(db) {
    var cash = db.donations.filter(function (d) { return d.type === 'cash' && COUNTED.indexOf(d.status) !== -1; })
      .reduce(function (s, d) { return s + (Number(d.amount) || 0); }, 0);
    return {
      casesTotal: db.cases.length,
      casesOpen: db.cases.filter(function (c) { return ['approved', 'funded'].indexOf(c.status) !== -1; }).length,
      needTotal: db.cases.filter(function (c) { return ['approved', 'funded'].indexOf(c.status) !== -1; })
        .reduce(function (s, c) { return s + (Number(c.needAmount) || 0); }, 0),
      cashTotal: cash,
      donationsTotal: db.donations.length,
      pendingDonations: db.donations.filter(function (d) { return d.status === 'pending'; }).length,
      volunteers: db.users.filter(function (u) { return u.role === 'volunteer' && u.status === 'active'; }).length,
      staff: db.users.filter(function (u) { return u.role === 'staff' && u.status === 'active'; }).length,
      members: db.users.filter(function (u) { return u.role === 'member' && u.status === 'active'; }).length,
      inventoryItems: db.inventory.reduce(function (s, i) { return s + (Number(i.qty) || 0); }, 0),
      convoysDone: db.convoys.filter(function (v) { return v.status === 'done'; }).length,
      protocolsActive: (db.protocols || []).filter(function (p) { return p.status === 'active'; }).length,
      donorsCount: (db.donors || []).length,
      donorsInst: (db.donors || []).filter(function (d) { return d.dtype === 'institution'; }).length,
      requestsOpen: (db.requests || []).filter(function (r) { return r.status === 'pending'; }).length,
      archiveReady: (db.archive || []).filter(function (a) { return !a.exportedAt; }).length,
      finished: db.cases.filter(function (c) { return c.status === 'finished'; }).length
    };
  }

  return {
    ROLES: ROLES, BTYPES: BTYPES, PTYPES: PTYPES, REQ_TYPES: REQ_TYPES,
    CASE_FLOW: CASE_FLOW, DONATION_FLOW: DONATION_FLOW, COUNTED: COUNTED,
    hash: hash, now: now, uid: uid, normalize: normalize, can: can, login: login,
    publicUser: publicUser, apply: apply, caseCollected: caseCollected, trackDonation: trackDonation,
    publicCases: publicCases, stats: stats, structure: structure, secOf: secOf,
    unitsFlat: unitsFlat, unitById: unitById, unitPath: unitPath, donorTotal: donorTotal,
    archiveSnapshot: archiveSnapshot,
    alerts: alerts, lastStatusAt: lastStatusAt,
    UNIT_CAPS: UNIT_CAPS, unitOf: unitOf, caseUnitOf: caseUnitOf, unitsOf: unitsOf, hasUnit: hasUnit,
    capUnit: capUnit, canDecide: canDecide, canInventory: canInventory, inScope: inScope,
    nextCaseActions: nextCaseActions
  };
});

/* نواة الخادم: صلاحيات على السيرفر، أكواد مشفرة، جلسات، وفلترة البيانات قبل ما تنزل للمتصفح
   مشترك بين Deno وNode — بدون أي مكتبة خارجية. يعتمد على globalThis.RibatOps (ops.js) */

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;     // 12 ساعة
const LOCK_AFTER = 5;                          // محاولات فاشلة
const LOCK_MS = 15 * 60 * 1000;                // 15 دقيقة قفل
const PBKDF2_ITER = 120000;

function hex(buf) {
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}
function randHex(n) {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return hex(a);
}
async function pbkdf2(pin, saltHex) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(String(pin)), 'PBKDF2', false, ['deriveBits']);
  const salt = Uint8Array.from(saltHex.match(/.{2}/g).map(h => parseInt(h, 16)));
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: PBKDF2_ITER, hash: 'SHA-256' }, key, 256);
  return hex(bits);
}

/* ---------- التخزين: ملف واحد JSON (KV أو ملف) مع قفل بسيط ---------- */
function makeStore(adapter) {
  let queue = Promise.resolve();
  let cache = null;
  async function load() {
    if (cache) return cache;
    const raw = await adapter.read();
    cache = raw ? JSON.parse(raw) : null;
    return cache;
  }
  async function save(state) {
    cache = state;
    await adapter.write(JSON.stringify(state));
  }
  return {
    async state() { await queue; return load(); },
    // تعديل متسلسل: يمنع تعارض الكتابة بين طلبين في نفس اللحظة
    async mutate(fn) {
      const run = queue.then(async () => {
        const st = await load();
        const res = await fn(st);
        await save(st);
        return res;
      });
      queue = run.catch(() => { });
      return run;
    },
    async setState(st) { await save(st); }
  };
}

/* ---------- الأدوات ---------- */
function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: Object.assign({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }, extra)
  });
}

const PUBLIC_USER_FIELDS = ['id', 'name', 'phone', 'role', 'position', 'unit', 'task', 'skill', 'availability', 'status', 'photo', 'createdAt'];

function safeUser(u) {
  const o = {};
  for (const k of PUBLIC_USER_FIELDS) if (u[k] !== undefined) o[k] = u[k];
  return o;
}

/* الحالة كما تظهر للمتبرع: بدون أي بيانات شخصية (نفس قاعدة صفحة المتبرعين) */
function publicCase(c, Ops, db) {
  const title = c.btype === 'family' ? 'أسرة من ' + (c.familySize || 0) + ' أفراد'
    : c.btype === 'training' ? 'تدريب لـ ' + (c.bcount || 0) + ' متدرب'
      : c.btype === 'org' ? 'جمعية شريكة — ' + (c.area || 'الجيزة')
        : 'حالة فردية';
  return {
    id: c.id, code: c.code, btype: c.btype, btypeLabel: Ops.BTYPES[c.btype] || '', title,
    needType: c.needType, needAmount: c.needAmount, urgency: c.urgency,
    publicSummary: c.publicSummary, familySize: c.familySize, bcount: c.bcount,
    collected: Ops.caseCollected(db, c.id), status: c.status
  };
}

/* ---------- فلترة البيانات حسب الدور والقسم ---------- */
function filterDb(db, actor, Ops) {
  const role = actor.role;
  const myUnits = Ops.unitsOf(actor);
  const isCommittee = role !== 'admin' && Ops.hasUnit(actor, 'u-recv');
  const out = {};

  // المستخدمون: للجميع بيانات العرض فقط، والأكواد لا تخرج أبدًا
  const users = (db.users || []).map(safeUser);
  if (role === 'admin' || role === 'staff') {
    out.users = users;
  } else {
    out.users = users.map(u => ({ id: u.id, name: u.name, role: u.role, position: u.position, unit: u.unit, photo: u.photo }));
  }

  if (role === 'admin' || role === 'staff') {
    // المدير بيشوف الكل. الموظف بيشوف حالات أمانته كاملة، وحالات تانية للعرض فقط
    // (الحالات قيد المراجعة بتروح للجنة الاستلام والتقييم بالتفاصيل الكاملة)
    out.cases = (db.cases || []).map(c => {
      if (Ops.inScope(actor, c)) return Object.assign({}, c, { _scope: 'full' });
      if (isCommittee && c.status === 'under_review') return Object.assign({}, c, { _scope: 'committee' });
      const pub = publicCase(c, Ops, db);
      // بنوضح للأمانات التانية صاحب السجل وأمانته (بدون أي بيانات شخصية)
      pub.unit = c.unit || { sec: '', unit: '', sub: '' };
      pub.createdAt = c.createdAt;
      pub._scope = c.status === 'under_review' ? 'review' : 'public';
      return pub;
    });
    out.donations = (db.donations || []).filter(d => {
      if (!d.caseId) return true;
      const dc = (db.cases || []).find(x => x.id === d.caseId);
      return dc ? Ops.inScope(actor, dc) : true;
    });
    out.donors = db.donors || [];
    out.audit = (db.audit || []).slice(0, 300);
    out.requests = db.requests || [];
  } else {
    // متطوع: حالاته كاملة + الحالات المعتمدة بشكل عام بدون بيانات شخصية
    const own = (db.cases || []).filter(c => c.createdBy === actor.id);
    const ownIds = new Set(own.map(c => c.id));
    const others = (db.cases || []).filter(c => ['approved', 'funded'].indexOf(c.status) !== -1 && !ownIds.has(c.id)).map(c => {
      const pub = publicCase(c, Ops, db);
      pub.unit = c.unit || { sec: '', unit: '', sub: '' };
      pub.createdAt = c.createdAt;
      return pub;
    });
    out.cases = own.concat(others);
    out.donations = (db.donations || []).filter(d => d.recordedBy === actor.id);
    out.donors = (db.donors || []).map(d => ({ id: d.id, name: d.name, dtype: d.dtype, category: d.category }));
    out.requests = (db.requests || []).filter(r => r.userId === actor.id);
    out.audit = [];
  }

  out.org = db.org || {};
  out.myCaps = role === 'admin' ? { committee: true, inventory: true }
    : { committee: Ops.canDecide(actor), inventory: Ops.canInventory(actor),
        protocols: Ops.hasUnit(actor, Ops.UNIT_CAPS['protocol.create']),
        requests: Ops.hasUnit(actor, Ops.UNIT_CAPS['request.status']) };
  out.inventory = db.inventory || [];
  const seesStore = role === 'admin' || role === 'staff' || Ops.hasUnit(actor, Ops.UNIT_CAPS['inventory.write']);
  out.inventoryMoves = (db.inventoryMoves || [])
    .filter(m => seesStore || m.by === actor.id)
    .slice(0, 200);
  out.convoys = db.convoys || [];
  out.attendance = db.attendance || [];
  out.protocols = db.protocols || [];
  out.referrals = (db.referrals || []).filter(r => role === 'admin' || role === 'staff' || r.createdBy === actor.id);
  const seesMoney = role === 'admin' || (role === 'staff' && Ops.hasUnit(actor, 'u-fin'));
  out.statements = seesMoney ? (db.statements || []) : [];
  out.alerts = Ops.alerts(db).filter(a => {
    if (role === 'admin') return true;
    if (role === 'staff') {
      if (a.kind === 'membership') return Ops.inScope(actor, { unit: a.unit });
      if (!a.unit) return true;
      return Ops.inScope(actor, { unit: a.unit });
    }
    return a.kind === 'membership' && a.refId === actor.id;
  });
  out.archive = (db.archive || []).map(a => ({ id: a.id, refType: a.refType, refId: a.refId, code: a.code, title: a.title, at: a.at, by: a.by, exportedAt: a.exportedAt }));
  out.version = db.version;
  return out;
}

function unitsOf(actor) {
  const u = actor.unit || {};
  return [u.sec, u.unit, u.sub].filter(Boolean);
}
function inUnits(c, myUnits) {
  const u = c.unit || {};
  return [u.sec, u.unit, u.sub].filter(Boolean).some(x => myUnits.indexOf(x) !== -1);
}

function publicStats(db, Ops) {
  const pub = Ops.publicCases(db);
  const need = pub.reduce((s, c) => s + (Number(c.needAmount) || 0), 0);
  const got = pub.reduce((s, c) => s + (Number(c.collected) || 0), 0);
  return { casesOpen: pub.length, needTotal: need, cashTotal: got };
}

/* ---------- إنشاء المعالج ---------- */
function makeHandler({ store, seed, Ops, allowOrigins }) {
  const origins = (allowOrigins || []).filter(Boolean);

  function cors(req) {
    const o = req.headers.get('origin') || '';
    // مسموح: قائمة الأصول المعروفة + أي موقع Netlify تابع للمشروع (الجلسة بتوكن مش كوكيز)
    const ok = origins.length === 0 || origins.indexOf(o) !== -1 || /^https:\/\/[a-z0-9-]+\.netlify\.app$/.test(o);
    return {
      'Access-Control-Allow-Origin': ok ? (o || origins[0] || '*') : origins[0] || '',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin'
    };
  }

  async function ensureState() {
    const st = await store.state();
    if (st && st.db) {
      // ترحيل تلقائي لما شكل البيانات يتغير (زي إضافة الأمانات للسجلات القديمة)
      if (st.db.version !== 3) {
        st.db = Ops.normalize(st.db);
        await store.setState(st);
      }
      return st;
    }
    const db = Ops.normalize(seed);
    const fresh = { db, sessions: {}, limits: {}, createdAt: new Date().toISOString() };
    await store.setState(fresh);
    return fresh;
  }

  function tokenFrom(req) {
    const h = req.headers.get('authorization') || '';
    const m = h.match(/^Bearer\s+([a-f0-9]{32,128})$/i);
    return m ? m[1] : null;
  }

  async function actorFor(req) {
    const t = tokenFrom(req);
    if (!t) return null;
    const st = await store.state();
    const s = st.sessions[t];
    if (!s) return null;
    if (s.exp < Date.now()) return null;
    const u = st.db.users.find(x => x.id === s.userId);
    if (!u || u.status !== 'active') return null;
    return { user: u, token: t, session: s };
  }

  async function login(phone, pin, ip) {
    const clean = String(phone || '').replace(/\s|-/g, '');
    const st = await store.state();
    const lim = st.limits[clean] || { fails: 0, until: 0 };
    if (lim.until && lim.until > Date.now()) {
      const mins = Math.ceil((lim.until - Date.now()) / 60000);
      return { error: 'الحساب مقفول مؤقتًا بعد محاولات خاطئة — جرّب بعد ' + mins + ' دقيقة', status: 429 };
    }
    const user = (st.db.users || []).find(u => String(u.phone).replace(/\s|-/g, '') === clean);
    if (!user || user.status !== 'active') {
      await store.mutate(s => {
        const l = s.limits[clean] || { fails: 0, until: 0 };
        l.fails++;
        if (l.fails >= LOCK_AFTER) { l.until = Date.now() + LOCK_MS; l.fails = 0; }
        s.limits[clean] = l;
      });
      return { error: 'الرقم أو الكود غير صحيح', status: 401 };
    }
    let ok = false;
    if (user.pinSalt && user.pinHash2) {
      ok = (await pbkdf2(pin, user.pinSalt)) === user.pinHash2;
    } else if (user.pinHash) {
      // ترقية الأكواد القديمة (هاش بسيط) لأول دخول
      ok = Ops.hash(pin) === user.pinHash;
      if (ok) {
        const salt = randHex(16);
        await store.mutate(s => {
          const u = s.db.users.find(x => x.id === user.id);
          u.pinSalt = salt;
          u.pinHash2 = null;
          delete u.pinHash;
        });
        const h2 = await pbkdf2(pin, salt);
        await store.mutate(s => { s.db.users.find(x => x.id === user.id).pinHash2 = h2; });
      }
    }
    if (!ok) {
      await store.mutate(s => {
        const l = s.limits[clean] || { fails: 0, until: 0 };
        l.fails++;
        if (l.fails >= LOCK_AFTER) { l.until = Date.now() + LOCK_MS; l.fails = 0; }
        s.limits[clean] = l;
      });
      return { error: 'الرقم أو الكود غير صحيح', status: 401 };
    }
    const token = randHex(24);
    const res = await store.mutate(s => {
      delete s.limits[clean];
      s.sessions[token] = { userId: user.id, exp: Date.now() + TOKEN_TTL_MS, ip: ip || '' };
      // تنظيف الجلسات المنتهية
      Object.keys(s.sessions).forEach(k => { if (s.sessions[k].exp < Date.now()) delete s.sessions[k]; });
      const fresh = s.db.users.find(x => x.id === user.id);
      return { user: safeUser(fresh) };
    });
    return { token, user: res.user };
  }

  async function handle(req) {
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const ip = req.headers.get('x-forwarded-for') || '';

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });

    if (path === '/api/health' || path === '/') {
      return json({ ok: true, service: 'ribat-api', version: 3, time: new Date().toISOString() }, 200, cors(req));
    }

    if (path === '/api/login' && req.method === 'POST') {
      let body = {};
      try { body = await req.json(); } catch (e) { }
      await ensureState();
      const r = await login(body.phone, body.pin, ip);
      if (r.error) return json({ ok: false, error: r.error }, r.status || 400, cors(req));
      return json({ ok: true, token: r.token, user: r.user }, 200, cors(req));
    }

    if (path === '/api/db' && req.method === 'GET') {
      await ensureState();
      const a = await actorFor(req);
      if (!a) return json({ ok: false, error: 'الجلسة انتهت — سجّل دخول تاني' }, 401, cors(req));
      return json({ ok: true, user: safeUser(a.user), db: filterDb(await store.state().then(s => s.db), a.user, Ops) }, 200, cors(req));
    }

    if (path === '/api/public' && req.method === 'GET') {
      await ensureState();
      const db = await store.state().then(s => s.db);
      return json({ ok: true, org: db.org || {}, stats: publicStats(db, Ops), cases: Ops.publicCases(db) }, 200, cors(req));
    }

    if (path === '/api/track' && req.method === 'GET') {
      await ensureState();
      const db = await store.state().then(s => s.db);
      const d = Ops.trackDonation(db, url.searchParams.get('no') || '');
      return json({ ok: !!d, donation: d }, 200, cors(req));
    }

    if (path === '/api/public/op' && req.method === 'POST') {
      let body = {};
      try { body = await req.json(); } catch (e) { }
      const allowed = ['donation.public', 'user.register'];
      if (allowed.indexOf(body.op) === -1) return json({ ok: false, error: 'عملية غير مسموحة' }, 403, cors(req));
      await ensureState();
      let salt = null, h2 = null;
      if (body.op === 'user.register' && body.data && body.data.pin) {
        salt = randHex(16);
        h2 = await pbkdf2(String(body.data.pin), salt);
      }
      try {
        const result = await store.mutate(s => {
          const r = Ops.apply(s.db, null, body.op, body.data || {});
          if (salt && r && r.user) {
            const nu = s.db.users.find(u => u.id === r.user.id);
            if (nu) { nu.pinSalt = salt; nu.pinHash2 = h2; delete nu.pinHash; }
          }
          return r;
        });
        return json(Object.assign({ ok: true }, result || {}), 200, cors(req));
      } catch (e) {
        return json({ ok: false, error: e.userMessage || e.message || 'تعذر تنفيذ العملية' }, 400, cors(req));
      }
    }

    if (path === '/api/op' && req.method === 'POST') {
      let body = {};
      try { body = await req.json(); } catch (e) { }
      await ensureState();
      const a = await actorFor(req);
      if (!a) return json({ ok: false, error: 'الجلسة انتهت — سجّل دخول تاني' }, 401, cors(req));
      try {
        const result = await store.mutate(s => {
          const actor = s.db.users.find(x => x.id === a.user.id);
          const r = Ops.apply(s.db, safeActor(actor), body.op, body.data || {});
          s.db.version = (s.db.version || 2);
          return r;
        });
        return json(Object.assign({ ok: true }, result || {}), 200, cors(req));
      } catch (e) {
        return json({ ok: false, error: e.userMessage || e.message || 'تعذر تنفيذ العملية' }, 400, cors(req));
      }
    }

    if (path === '/api/logout' && req.method === 'POST') {
      const a = await actorFor(req);
      if (a) await store.mutate(s => { delete s.sessions[a.token]; });
      return json({ ok: true }, 200, cors(req));
    }

    if (path === '/api/me' && req.method === 'GET') {
      const a = await actorFor(req);
      if (!a) return json({ ok: false }, 401, cors(req));
      return json({ ok: true, user: safeUser(a.user) }, 200, cors(req));
    }

    return json({ ok: false, error: 'مسار غير معروف' }, 404, cors(req));
  }

  function safeActor(u) {
    // Ops يتعامل مع actor ككائن بهوية ودور — بدون أي حقول حساسة
    return { id: u.id, name: u.name, role: u.role, unit: u.unit || {}, position: u.position || '' };
  }

  return async function handler(req) {
    try {
      return await handle(req);
    } catch (e) {
      return json({ ok: false, error: 'خطأ في الخادم' }, 500, cors(req));
    }
  };
}


var OPS = globalThis.RibatOps;
var SEED = globalThis.RIBAT_SEED;
var ALLOW_ORIGINS = ["https://ribat-demo.netlify.app"];

/* ---------- Netlify Functions (Node) ---------- */
import { getStore } from '@netlify/blobs';
/* المعاينة (branch deploy / deploy preview) بتاخد مخزن بيانات لوحدها — بيانات النسخة اللايف متتلمسش */
const CTX = process.env.CONTEXT || 'production';
const BRANCH = String(process.env.BRANCH || '').replace(/[^A-Za-z0-9-]/g, '-').toLowerCase();
const STORE_NAME = CTX === 'production' ? 'ribat'
  : 'ribat-' + CTX.replace(/[^A-Za-z0-9-]/g, '-') + (BRANCH ? '-' + BRANCH : '');
const blobs = getStore({ name: STORE_NAME, consistency: 'strong' });
const store = makeStore({
  async read() { const v = await blobs.get('state', { type: 'text' }); return v || null; },
  async write(v) { await blobs.set('state', v); }
});
const handler = makeHandler({ store, seed: SEED, Ops: OPS, allowOrigins: ALLOW_ORIGINS });
export default async (req) => handler(req);
export const config = { path: "/api/*" };
