export type ContactEntry = {
  office: string;
  address: string;
  phone: string;
  website: string;
};

export type CourseEntry = {
  name: string;
  description: string;
};

export type FaqEntry = {
  q: string;
  a: string;
};

export type BlogLinkEntry = {
  href: string;
  label: string;
};

export type LocaleRich = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  registrationLead: string;
  registrationOfficeName: string;
  registrationOfficeAddress: string;
  registrationOfficeWebsite: string;
  registrationDocs: string[];
  permitLead: string;
  permitStatusSNote?: string;
  healthPremium: string;
  healthSubsidyInfo: string;
  healthHospitalNote: string;
  courses: CourseEntry[];
  housingAvgRent: string;
  housingPortals: string[];
  housingAidInfo: string;
  faq: FaqEntry[];
  blogLinks: BlogLinkEntry[];
  arrivalPlan?: { title: string; steps: Array<{ title: string; text: string; href: string }> };
  summaryAnswer?: string;
  reviewedAt?: string;
  appliesTo?: string;
  jurisdiction?: string;
  officialSources?: Array<{
    name: string;
    url: string;
  }>;
  // UI labels
  sectionRegistration: string;
  sectionPermit: string;
  sectionHealth: string;
  sectionCourses: string;
  sectionHousing: string;
  sectionContacts: string;
  sectionFaq: string;
  sectionOtherCantons: string;
  sectionOtherCantonsDesc: string;
  colOffice: string;
  colAddress: string;
  colPhone: string;
  colWebsite: string;
  deadline: string;
  requiredDocs: string;
  avgPremium: string;
  avgRent: string;
};

export type CantonRich = {
  contacts: ContactEntry[];
  en: LocaleRich;
  uk: LocaleRich;
};

// The 6 priority cantons with full data
export const RICH_CANTONS: Record<string, CantonRich> = {
  zurich: {
    contacts: [
      {
        office: "Migrationsamt des Kantons Zürich",
        address: "Berninastrasse 45, 8090 Zürich",
        phone: "+41 43 259 88 00",
        website: "https://www.zh.ch/migrationsamt",
      },
      {
        office: "Amt für Wirtschaft – Arbeitsbewilligungen",
        address: "Walchestrasse 19, 8090 Zürich",
        phone: "+41 43 259 49 49",
        website: "https://www.zh.ch/arbeitsbewilligungen",
      },
      {
        office: "Personenmeldeamt Stadt Zürich",
        address: "—",
        phone: "—",
        website: "https://www.stadt-zuerich.ch/zuzug",
      },
      {
        office: "Welcome Desk Stadt Zürich",
        address: "—",
        phone: "+41 44 412 37 37",
        website: "https://www.zh.ch/de/migration-integration/willkommen/english/arriving.html",
      },
      {
        office: "Kantonales Sozialamt Zürich",
        address: "Röntgenstrasse 16/22, 8090 Zürich",
        phone: "+41 43 259 24 51",
        website: "https://www.zh.ch/sozialamt",
      },
      {
        office: "Universitätsspital Zürich (USZ)",
        address: "—",
        phone: "—",
        website: "https://www.usz.ch",
      },
    ],
    en: {
      metaTitle: "Moving to Zurich 2027: Registration, Permits & Housing",
      metaDescription:
        "Moving to Zurich? Register within 14 days, check your permit route (EU or non-EU) and insure yourself within three months. Timeline, documents, housing, tax.",
      h1: "Moving to Zurich: Guide for Newcomers and Expats",
      arrivalPlan: {
        title: "Your Zurich moving checklist and timeline",
        steps: [
          {
            title: "Before you move: settle the permit route",
            text: "EU/EFTA citizens can move first and apply after arrival. If you are from any other country, including the UK, your employer has to get the work permit approved before you come.",
            href: "#permit",
          },
          {
            title: "Before you move: find a home and keep the paperwork",
            text: "You need the rental contract or a written housing confirmation to register. If you start in temporary accommodation, ask the municipality what proof of address it accepts.",
            href: "#housing",
          },
          {
            title: "Days 1–14: register where you live",
            text: "Register within 14 days of moving in, and before your first working day. Apply for the residence permit in the same 14 days if you do not have one yet.",
            href: "/en/guides/zurich/registration",
          },
          {
            title: "After registration: photo and signature for the permit card",
            text: "The registration office books this appointment at the cantonal Migration Office. Non-EU/EFTA citizens also give fingerprints. The date can be moved online.",
            href: "https://www.zh.ch/de/migration-integration/aufenthalt/biometrische-auslaenderausweise.html",
          },
          {
            title: "Within three months: take out health insurance",
            text: "Cover and premiums both run back to the day you took up residence, so waiting does not save money.",
            href: "#health-insurance",
          },
          {
            title: "First payslip: check the withholding tax",
            text: "Without a C permit your employer usually deducts Quellensteuer from your salary. Requests to correct it for a given year are due by 31 March of the next year.",
            href: "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/Quellensteuerpflichtige-Personen.html",
          },
          {
            title: "Within 12 months: exchange your driving licence",
            text: "A foreign licence has to be converted within 12 months at the cantonal Road Traffic Office.",
            href: "https://www.zh.ch/de/migration-integration/willkommen/english/mobility.html",
          },
        ],
      },
      intro:
        "To move to Zurich you need three things in this order: a permit route that fits your nationality, an address, and an appointment to register within 14 days of moving in. Health insurance and tax follow. Check first whether your address is inside Zurich city: every other municipality in the canton has its own registration office.",
      summaryAnswer:
        "Register with the municipality where you live within 14 days of moving to Zurich and before you start work, and apply for your residence permit in the same 14 days. City residents use the Personenmeldeamt; everyone else in the canton uses their own Einwohnerkontrolle. The cantonal Migration Office issues the permit. Basic health insurance is due within three months.",
      reviewedAt: "2026-12-26",
      appliesTo:
        "New residents moving to the City of Zurich or another municipality in Canton Zurich. Permit documents vary by nationality and reason for stay.",
      jurisdiction:
        "Municipal registration, cantonal residence permits and federal health-insurance rules.",
      officialSources: [
        {
          name: "Canton Zurich — when you arrive: registration, permit, insurance, school",
          url: "https://www.zh.ch/de/migration-integration/willkommen/english/arriving.html",
        },
        {
          name: "City of Zurich — arrival, registration and appointments",
          url: "https://www.stadt-zuerich.ch/zuzug",
        },
        {
          name: "Canton Zurich — residence for EU/EFTA citizens (L and B permits)",
          url: "https://www.zh.ch/de/migration-integration/aufenthalt/aufenthalt-fuer-euefta-staatsangehoerige.html",
        },
        {
          name: "Canton Zurich — residence with work for non-EU/EFTA citizens, quotas",
          url: "https://www.zh.ch/de/migration-integration/aufenthalt/aufenthalt-mit-erwerbstaetigkeit-fuer-drittstaatsangehoerige.html",
        },
        {
          name: "Canton Zurich — permit cards and biometric appointments",
          url: "https://www.zh.ch/de/migration-integration/aufenthalt/biometrische-auslaenderausweise.html",
        },
        {
          name: "Canton Zurich — finding a home",
          url: "https://www.zh.ch/de/migration-integration/willkommen/english/living.html",
        },
        {
          name: "Canton Zurich — withholding tax (Quellensteuer) for residents",
          url: "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/Quellensteuerpflichtige-Personen.html",
        },
        {
          name: "State Secretariat for Migration — working in Switzerland",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "Federal Office of Public Health — insurance requirement",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "Federal Office of Public Health — average premiums by canton 2026/2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
        {
          name: "Canton Zurich — premium reduction",
          url: "https://www.zh.ch/en/gesundheit/praemienverbilligung_krankenversicherung.html",
        },
      ],
      registrationLead:
        "Your route depends on where you come from. From abroad: book the City of Zurich's arrival appointment (Zuzug aus dem Ausland) and attend in person; the booking page sends new arrivals to Zürich Süd, so follow the location in your confirmation. From another Swiss municipality: deregister there first, then check whether you can report the move online with eUmzugCH. Already living in the city and only changing address: use the city's address-change form. Living in Winterthur, Uster, Dübendorf or any other municipality: register there, not in Zurich city.",
      registrationOfficeName: "Personenmeldeamt Stadt Zürich",
      registrationOfficeAddress: "Location and time: see your appointment confirmation",
      registrationOfficeWebsite: "https://www.stadt-zuerich.ch/zuzug",
      registrationDocs: [
        "Passport; EU/EFTA citizens can use a valid national identity card",
        "Rental contract or written housing confirmation",
        "Employment contract or confirmation of study",
        "Non-EU/EFTA citizens: the permit assurance or visa you received before entry",
        "Families: marriage certificate and children's birth certificates",
        "Proof of Swiss health insurance if you already have it; otherwise hand it in within three months",
        "Status S holders: your S permit, or the document named in the appointment confirmation",
        "Money for the registration and permit fees; your registration office states the current amounts",
      ],
      permitLead:
        "You need a permit to live in Switzerland for more than three months, and the Canton of Zurich Migration Office issues it. EU/EFTA citizens apply at the registration office when they register: a job contract of more than three months but under a year leads to an L permit, an open-ended or longer contract to a B permit, provided you work more than 15 hours a week on average. Citizens of all other countries cannot apply on arrival. The Swiss employer applies first, the cantonal labour office and the federal migration authority (SEM) approve, and only then does the embassy issue a visa if you need one. SEM says to expect six to eight weeks, longer in complex cases.",
      permitStatusSNote:
        "People from Ukraine with temporary protection hold an S permit (Ausweis S). The Federal Council will not lift Status S before 4 March 2028 unless the situation in Ukraine changes fundamentally. In Canton Zurich you apply for the extension in person at your municipality, between three months and 14 days before the card expires.",
      healthPremium: "CHF 477 a month on average in 2027",
      healthSubsidyInfo:
        "The 2026 average was CHF 451.30. For 2027 young adults (19–25) pay CHF 333.80 on average and children CHF 129.90. Your own premium depends on your municipality, because the canton has three premium regions, and on the deductible, which you can set between CHF 300 and CHF 2,500. A high deductible lowers the premium but you pay that amount yourself if you fall ill. Every insurer has to accept you for basic insurance, whatever your age or health. Compare offers on priminfo.ch, the federal calculator. On a modest income, ask SVA Zurich about a premium reduction (IPV): it is granted only on application.",
      healthHospitalNote:
        "Miss the three-month deadline and cover starts only on the day you sign up, with a surcharge; the canton can also choose an insurer for you. If you work more than eight hours a week, your employer insures you against accidents. Ambulance: 144.",
      courses: [
        {
          name: "Start with the canton's course advice",
          description: "Canton Zurich runs a German course consultation service and lists subsidised courses. Your municipality can tell you what it co-finances.",
        },
        {
          name: "Reduced prices",
          description: "With a KulturLegi card from Caritas, some courses cost less for people on a low income.",
        },
        {
          name: "Why it matters for your permit",
          description: "The canton asks for proof of German when you extend certain residence permits or apply for a C permit. Ask early which certificate counts in your case.",
        },
      ],
      housingAvgRent: "Rent + additional charges + deposit",
      housingPortals: ["homegate.ch", "immoscout24.ch", "comparis.ch/immobilien", "ronorp.net"],
      housingAidInfo:
        "Flats are advertised online, in local papers and through agencies; non-profit housing associations offer lower rents. To apply you usually send a form with a short letter, salary statements, references and an extract from the debt register (Betreibungsregisterauszug). If you have just arrived and have no Swiss extract yet, ask the landlord what they accept instead. Have scans ready before a viewing. Note the net rent, charges and deposit separately, and compare commuting time before you rule out a municipality outside the city. Household and liability insurance are not required by law, but the canton strongly recommends both.",
      faq: [
        {
          q: "How long do I have to register after moving to Zurich?",
          a: "14 days from moving in, and before you start work. If the City of Zurich has no free appointment in time, book the next one and ask for a deadline extension through its contact form; a late booking does not extend the deadline by itself.",
        },
        {
          q: "Which Swiss work permit do I need to work in Zurich?",
          a: "EU/EFTA citizens: none for up to 90 working days a year if the job is reported online, an L permit for a contract of more than three months and under one year, a B permit for a longer or open-ended contract. Non-EU/EFTA citizens need an approved work permit from day one. In 2026 there were 4,500 B and 4,000 L permits for skilled workers from third countries across Switzerland.",
        },
        {
          q: "How do I move to Zurich from the UK?",
          a: "UK citizens have not had EU free movement rights in Switzerland since 1 January 2021. Your Swiss employer applies for the work permit before you move. The UK has its own quota: in 2026 it was 2,100 B and 1,400 L permits. After arrival you register within 14 days like everyone else.",
        },
        {
          q: "How do I get or change a residence permit appointment in Zurich?",
          a: "Your registration office books the appointment for your photo and signature at the Migration Office, Berninastrasse 45. You can move it online with the token on the confirmation, up to 24 hours before. The earliest new slot is seven working days later. The card arrives by post.",
        },
        {
          q: "Do I register in Zurich city if I live elsewhere in the canton?",
          a: "No. Your place of registration is the municipality where you actually live, even if you work in the city or have a Zurich postal address. If you later move to another municipality, report it there within 14 days.",
        },
        {
          q: "What is Quellensteuer and will I pay it?",
          a: "It is income tax your employer deducts from your salary. You pay it if you live in Canton Zurich without a C permit or Swiss passport and are not married to someone who has one. You must also file a tax return if your gross salary is CHF 120,000 a year or more, if you have at least CHF 3,000 of other income that is not taxed at source, or if your taxable assets worldwide are at least CHF 80,000 (CHF 160,000 for married couples). Property abroad does not count towards the last two limits. Otherwise you can ask for a return, for example to claim deductions, by 31 March of the following year.",
        },
        {
          q: "When do my children have to start school?",
          a: "Children between 4 and 15 must attend school or kindergarten in Switzerland. Contact your municipality or the local school as soon as you have an address.",
        },
      ],
      blogLinks: [
        {
          href: "/en/guides/zurich/registration",
          label: "Register in Zurich: appointment, deadline and required documents",
        },
        {
          href: "/en/blog/finding-apartment-switzerland",
          label: "Finding an apartment: applications and rental preparation",
        },
        {
          href: "/en/blog/swiss-residence-permit-guide",
          label: "Swiss residence permits: L, B and C explained",
        },
        {
          href: "/en/blog/work-permit-switzerland-non-eu-2026",
          label: "Work permits for non-EU citizens: how the employer applies",
        },
        {
          href: "/en/blog/swiss-tax-return-2026",
          label: "Swiss Tax Return 2026: deadline, CHF 120,000 rule and deductions",
        },
        {
          href: "/en/blog/how-to-find-job-switzerland-foreigner",
          label: "How to Find a Job in Switzerland as a Foreigner",
        },
        {
          href: "/uk/guides/zurich",
          label: "This guide in Ukrainian",
        },
        {
          href: "/en/places",
          label: "Places to visit from Zurich: routes and practical planning",
        },
      ],
      sectionRegistration: "First Steps After Arrival",
      sectionPermit: "Residence Permit",
      sectionHealth: "Health Insurance",
      sectionCourses: "German Language Courses",
      sectionHousing: "Finding Housing",
      sectionContacts: "Useful Contacts",
      sectionFaq: "Frequently Asked Questions",
      sectionOtherCantons: "Other Major Cantons",
      sectionOtherCantonsDesc: "Explore our newcomer guides for other Swiss cantons:",
      colOffice: "Office",
      colAddress: "Address",
      colPhone: "Phone",
      colWebsite: "Website",
      deadline: "Registration deadline: within 14 days of moving in and before you start work.",
      requiredDocs: "Documents to prepare (your registration office has the final list):",
      avgPremium:
        "Adults from 26 in Canton Zurich, all deductibles and models (Federal Office of Public Health):",
      avgRent: "Your housing budget:",
    },
    uk: {
      metaTitle: "Переїзд до Цюриха 2027: реєстрація, дозвіл, житло",
      metaDescription:
        "Переїжджаєте до Цюриха? Реєстрація протягом 14 днів, дозвіл B або L, статус S, медична страховка за три місяці, документи на житло. З офіційними джерелами.",
      h1: "Переїзд до Цюриха: гід для новоприбулих",
      arrivalPlan: {
        title: "Чекліст переїзду до Цюриха",
        steps: [
          { title: "До переїзду: підготуйте документи на житло", text: "Зберіть підтвердження оренди й документи для заявки. У бюджеті відокремте підтверджені витрати від приблизних.", href: "#housing" },
          { title: "Після прибуття: оберіть потрібний запис на реєстрацію", text: "Перш ніж записуватися, перевірте процедуру: прибуття з-за кордону чи переїзд усередині Швейцарії.", href: "#registration" },
          { title: "Далі: відстежуйте дозвіл і страхування", text: "Тримайте наступний запит від установи поруч зі страховими документами, щоб не пропустити крок після реєстрації.", href: "#permit" },
        ],
      },
      intro:
        "Після переїзду до Цюриха потрібно зареєструвати адресу протягом 14 днів, а впродовж трьох місяців оформити медичну страховку. Спершу перевірте, чи ваша адреса належить до міста Цюрих: кожна інша громада кантону має власну службу реєстрації.",
      summaryAnswer:
        "Після переїзду до Цюриха зареєструйтеся у громаді фактичного проживання протягом 14 днів. Жителі міста Цюрих записуються до Personenmeldeamt, а жителі інших громад кантону — до свого Einwohnerkontrolle. Дозволи вирішує Migrationsamt кантону, а базову страховку зазвичай потрібно оформити протягом трьох місяців.",
      reviewedAt: "2026-12-26",
      appliesTo:
        "Нові жителі міста Цюрих та інших громад кантону; документи залежать від громадянства й підстави перебування.",
      jurisdiction:
        "Муніципальна реєстрація, кантональні дозволи на проживання та федеральне медичне страхування.",
      officialSources: [
        {
          name: "Кантон Цюрих — перші кроки після приїзду (англійською)",
          url: "https://www.zh.ch/de/migration-integration/willkommen/english/arriving.html",
        },
        {
          name: "Кантон Цюрих — допомога українцям, статус S",
          url: "https://www.zh.ch/de/migration-integration/ukrainehilfe.html",
        },
        {
          name: "Місто Цюрих — прибуття та реєстрація",
          url: "https://www.stadt-zuerich.ch/zuzug",
        },
        {
          name: "Кантон Цюрих — проживання громадян ЄС/ЄАВТ",
          url: "https://www.zh.ch/de/migration-integration/aufenthalt/aufenthalt-fuer-euefta-staatsangehoerige.html",
        },
        {
          name: "Кантон Цюрих — Migrationsamt",
          url: "https://www.zh.ch/de/sicherheitsdirektion/migrationsamt.html",
        },
        {
          name: "BAG — обов'язок оформити медичне страхування",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "BAG — середні премії за кантонами, 2026 і 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
        {
          name: "Кантон Цюрих — субсидія на премії (Prämienverbilligung)",
          url: "https://www.zh.ch/en/gesundheit/praemienverbilligung_krankenversicherung.html",
        },
      ],
      registrationLead:
        "Зареєструйтеся у своїй громаді протягом 14 днів. Для прибуття з-за кордону до міста Цюрих потрібен особистий прийом за записом у Zürich Süd. Nord/West для переїздів усередині міста — інша процедура. Звірте місце й документи з підтвердженням запису; інші громади кантону мають власні офіси.",
      registrationOfficeName: "Personenmeldeamt міста Цюрих",
      registrationOfficeAddress: "Прибуття з-за кордону: Zürich Süd; звірте адресу під час запису",
      registrationOfficeWebsite: "https://www.stadt-zuerich.ch/zuzug",
      registrationDocs: [
        "Паспорт (громадяни ЄС/ЄАВТ можуть надати посвідчення особи)",
        "Договір оренди або письмове підтвердження адреси проживання",
        "Трудовий договір або дозвіл на роботу (за наявності)",
        "Для власників Status S: чинне посвідчення S або документ із підтвердження запису",
        "Документи сім'ї: свідоцтво про шлюб, свідоцтва про народження дітей",
        "Збори та способи оплати перевірте в офіційних інструкціях до запису",
      ],
      permitLead:
        "Migrationsamt des Kantons Zürich ухвалює рішення щодо дозволів на проживання. Громадяни ЄС/ЄАВТ зазвичай реєструються та подають заяву через громаду, а тип дозволу залежить від умов роботи або перебування. Для багатьох робочих маршрутів громадян країн поза ЄС/ЄАВТ роботодавець має подати заяву до початку роботи або в'їзду.",
      permitStatusSNote:
        "Документ людини зі статусом S — посвідчення S (Ausweis S), а не N: посвідчення N отримують шукачі притулку. Федеральна рада не скасує статус S раніше 4 березня 2028 року, якщо ситуація в Україні докорінно не зміниться. У кантоні Цюрих заяву на продовження подають особисто у своїй громаді, не раніше ніж за три місяці й не пізніше ніж за 14 днів до закінчення строку. Змінити громаду в межах кантону можна, якщо ви доведете, що надовго й повністю забезпечуєте себе власним коштом. Якщо ви отримуєте соціальну допомогу, потрібна згода нової громади: зверніться до її Asylkoordination.",
      healthPremium: "У середньому 477 CHF/місяць у 2027 році",
      healthSubsidyInfo:
        "У 2026 році середня премія становила 451,30 CHF. У 2027 році молоді дорослі (19–25 років) платять у середньому 333,80 CHF, діти — 129,90 CHF. Ваша премія залежить від громади, моделі та франшизи: її можна обрати від 300 до 2500 CHF на рік. Що вища франшиза, то нижча премія, але цю суму ви сплачуєте самі, якщо захворієте. Порівнюйте пропозиції на priminfo.ch. Субсидію на премії (Prämienverbilligung, IPV) надає SVA Zürich, і лише за заявою.",
      healthHospitalNote:
        "Щоб змінити страхову з 1 січня, лист про розірвання має надійти до неї не пізніше 30 листопада. Швидка допомога: 144.",
      courses: [
        {
          name: "Консультація кантону",
          description: "Кантон Цюрих консультує щодо курсів німецької та має перелік субсидованих курсів. Запитайте також у своїй громаді, які курси вона оплачує.",
        },
        {
          name: "Знижки з KulturLegi",
          description: "З карткою KulturLegi від Caritas частина курсів коштує дешевше для людей із низьким доходом.",
        },
        {
          name: "Чому це важливо для дозволу",
          description: "Для продовження дозволу або отримання дозволу C кантон може вимагати підтвердження рівня німецької. Дізнайтеся заздалегідь, який сертифікат потрібен саме вам.",
        },
      ],
      housingAvgRent: "Оренда + додаткові витрати + депозит",
      housingPortals: ["homegate.ch", "immoscout24.ch", "comparis.ch/immobilien", "ronorp.net"],
      housingAidInfo:
        "Квартири шукають онлайн, у місцевих газетах та через агенції; некомерційні житлові товариства пропонують нижчу оренду. До заявки зазвичай додають лист, довідки про зарплату, рекомендації та витяг із реєстру боргів (Betreibungsregisterauszug). Якщо ви щойно приїхали й витягу ще немає, запитайте орендодавця, який документ він прийме замість нього. Після переїзду зареєструйтеся у новій громаді протягом 14 днів.",
      faq: [
        {
          q: "Скільки часу є на реєстрацію в Цюриху?",
          a: "14 днів після переїзду. Якщо вільного запису в місті на цей час немає, візьміть найближчий і попросіть продовжити строк через контактну форму міста: пізніший запис сам собою строк не продовжує.",
        },
        {
          q: "Скільки коштує медична страховка в Цюриху у 2027 році?",
          a: "Дорослий у кантоні Цюрих платить у середньому 477 CHF на місяць. Це середнє для всіх франшиз і моделей. Ціну для вашого віку й адреси покаже федеральний калькулятор priminfo.ch.",
        },
        {
          q: "Де отримати консультацію російською чи англійською у Цюриху?",
          a: "Консультаційний центр Infodona (+41 44 412 84 00) безкоштовно допомагає мешканцям міста багатьма мовами, зокрема російською та англійською. Актуальну інформацію для українців українською мовою кантон публікує у Telegram-каналі @ukrainehilfeZH.",
        },
      ],
      blogLinks: [
        {
          href: "/uk/blog/status-s-shveytcariya-povnyy-gid",
          label: "Статус S у Швейцарії: Повний гід для українців",
        },
        {
          href: "/uk/blog/yak-zareyestruvatysya-v-shveytcariyi",
          label: "Як зареєструватися у Швейцарії: покрокова інструкція",
        },
        {
          href: "/uk/blog/poshuk-roboty-shveytcariya-2026",
          label: "Пошук роботи у Швейцарії 2026",
        },
      ],
      sectionRegistration: "Перші кроки після приїзду",
      sectionPermit: "Дозвіл на проживання",
      sectionHealth: "Медична страховка",
      sectionCourses: "Мовні курси",
      sectionHousing: "Пошук житла",
      sectionContacts: "Корисні контакти",
      sectionFaq: "Часті запитання",
      sectionOtherCantons: "Інші великі кантони",
      sectionOtherCantonsDesc: "Перегляньте наші гіди для новоприбулих в інших кантонах:",
      colOffice: "Установа",
      colAddress: "Адреса",
      colPhone: "Телефон",
      colWebsite: "Сайт",
      deadline: "Строк реєстрації: протягом 14 днів після переїзду.",
      requiredDocs: "Необхідні документи:",
      avgPremium: "Дорослі від 26 років у кантоні Цюрих, усі франшизи й моделі (BAG):",
      avgRent: "Ваш бюджет на житло:",
    },
  },

  geneva: {
    contacts: [
      {
        office: "Office cantonal de la population et des migrations (OCPM)",
        address: "Route de Chancy 88, Case postale 2652, 1211 Genève 2",
        phone: "+41 22 546 46 03",
        website: "https://www.ge.ch/organisation/office-cantonal-population-migrations-ocpm",
      },
      {
        office: "OCIRT – Service de la main-d'œuvre étrangère",
        address: "Rue David-Dufour 5, 1211 Genève 8",
        phone: "+41 22 388 74 00",
        website: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
      },
      {
        office: "Canton de Genève – Ukraine / statut S",
        address: "—",
        phone: "—",
        website: "https://www.ge.ch/conflit-ukraine",
      },
      {
        office: "Hospice général",
        address: "—",
        phone: "—",
        website: "https://www.hospicegeneral.ch",
      },
      {
        office: "Hôpitaux universitaires de Genève (HUG)",
        address: "—",
        phone: "—",
        website: "https://www.hug.ch",
      },
    ],
    en: {
      metaTitle: "Geneva OCPM: Registration, Residence Permits & Contacts",
      metaDescription:
        "New in Geneva? Register with the OCPM within 14 days of arrival and before starting work. Permit routes for EU and non-EU citizens, contacts, insurance costs for 2027.",
      h1: "Geneva: OCPM Registration and Residence Permits",
      intro:
        "In Geneva one cantonal office, the OCPM, handles both your arrival and your residence permit. This page covers that first administrative step, the documents, the permit routes and health insurance. For rents, transport and living across the French border, read our separate article on moving to Geneva.",
      summaryAnswer:
        "Register with Geneva's Office cantonal de la population et des migrations (OCPM) within 14 days of arriving and before you start work. EU/EFTA citizens apply for their permit after arrival with a job contract; citizens of other countries who come to work need an approved work permit first. Basic health insurance is due within three months.",
      reviewedAt: "2026-12-26",
      appliesTo: "People moving to the Canton of Geneva from abroad.",
      jurisdiction: "Cantonal registration and permits (OCPM), federal immigration and insurance law.",
      officialSources: [
        {
          name: "Canton of Geneva — OCPM",
          url: "https://www.ge.ch/organisation/office-cantonal-population-migrations-ocpm",
        },
        {
          name: "SEM — working in Switzerland (14-day rule, EU/EFTA and third countries)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — cantonal immigration and employment market authorities",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — residence permits: application and renewal",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "FOPH — requirement to take out health insurance",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "FOPH — average premiums by canton, 2026 and 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Announce your arrival to the OCPM within 14 days. Swiss law sets this limit for EU/EFTA and non-EU/EFTA citizens alike, and you may start work only after registering. Check on the OCPM page how to submit your file and whether you have to come in person.",
      registrationOfficeName: "Office cantonal de la population et des migrations (OCPM)",
      registrationOfficeAddress: "Route de Chancy 88, 1211 Genève 2",
      registrationOfficeWebsite: "https://www.ge.ch/organisation/office-cantonal-population-migrations-ocpm",
      registrationDocs: [
        "Passport; EU/EFTA citizens can use a valid national identity card",
        "Rental contract or written housing confirmation",
        "Employment contract or your employer's written declaration of employment",
        "Non-EU/EFTA citizens: the permit approval or visa issued before entry",
        "Status S holders: your S permit (Ausweis S), or the document the OCPM asks for",
        "Families: marriage certificate and children's birth certificates",
      ],
      permitLead:
        "EU/EFTA citizens need a job contract and apply for the permit with the OCPM, which also records their arrival: up to one year of work leads to an L permit, more than one year to a B permit, and jobs under three months only have to be reported. For everyone else the Swiss employer applies first, to Geneva's labour inspectorate OCIRT (Service de la main-d'œuvre étrangère). SEM then has to approve, and a visa may be needed before entry. SEM says to expect six to eight weeks, longer in complex cases.",
      healthPremium: "CHF 610.60 a month on average in 2027",
      healthSubsidyInfo:
        "The Geneva adult average rises from CHF 585.40 in 2026 to CHF 610.60 in 2027; young adults (19–25) pay CHF 453.00 on average and children CHF 157.70. That is the highest average of all cantons. Your own premium depends on your municipality, age, model and deductible, which ranges from CHF 300 to CHF 2,500. Compare offers on priminfo.ch, the federal calculator. To switch insurer for 1 January, your notice must reach the old one by 30 November. Each canton sets its own income limits for premium reductions; Priminfo links to the office in charge.",
      healthHospitalNote:
        "You have three months from taking up residence to insure yourself; cover and premiums run back to that day. After the deadline cover starts only when you sign up, and a surcharge applies. Ambulance: 144.",
      courses: [
        {
          name: "Ask the integration office first",
          description: "Cantons and larger cities have integration offices that know which French courses are subsidised. SEM keeps the contact list on its website (Ansprechstellen für Integration).",
        },
        {
          name: "Before you enrol",
          description: "Compare level, timetable, total price with materials, childcare and cancellation terms. Ask whether the course leads to a certificate that the migration office accepts.",
        },
      ],
      housingAvgRent: "Rent + additional charges + deposit",
      housingPortals: [
        "homegate.ch",
        "anibis.ch",
        "immoscout24.ch",
      ],
      housingAidInfo:
        "Rents change too quickly for a fixed figure to be useful, so check current listings for the size and area you need. Budget separately for net rent, additional charges, deposit and moving costs. A usual application contains salary statements, references and a debt-register extract. Rent in neighbouring France is an option, but then you live abroad and need a cross-border (G) permit instead of a B permit.",
      faq: [
        {
          q: "How long do I have to register in Geneva?",
          a: "14 days from arrival. The State Secretariat for Migration gives the same limit for EU/EFTA and third-country citizens, and both must register before they start work.",
        },
        {
          q: "Who decides on a work permit for a non-EU employee in Geneva?",
          a: "The employer sends the application to OCIRT, Rue David-Dufour 5. If OCIRT agrees, the file goes to SEM in Bern for approval. The OCPM then issues the residence permit.",
        },
        {
          q: "Do these rules apply to staff of international organisations?",
          a: "Not always. Staff with privileges under international law are exempt from compulsory Swiss health insurance, and their residence status follows its own procedure. Ask your organisation's HR department before you contact the OCPM.",
        },
        {
          q: "When should I renew my permit?",
          a: "No earlier than three months and no later than two weeks before it expires. In Geneva the OCPM handles residence permits, not the communes.",
        },
      ],
      blogLinks: [
        {
          href: "/en/blog/moving-to-geneva-guide",
          label: "Moving to Geneva: housing, transport and living across the border",
        },
        {
          href: "/en/blog/swiss-tax-return-2026",
          label: "Swiss tax return: deadlines and withholding tax",
        },
        {
          href: "/en/blog/how-to-find-job-switzerland-foreigner",
          label: "How to find a job in Switzerland as a foreigner",
        },
      ],
      sectionRegistration: "First Steps After Arrival",
      sectionPermit: "Residence Permit",
      sectionHealth: "Health Insurance",
      sectionCourses: "French Language Courses",
      sectionHousing: "Finding Housing",
      sectionContacts: "Useful Contacts",
      sectionFaq: "Frequently Asked Questions",
      sectionOtherCantons: "Other Major Cantons",
      sectionOtherCantonsDesc: "Explore our newcomer guides for other Swiss cantons:",
      colOffice: "Office",
      colAddress: "Address",
      colPhone: "Phone",
      colWebsite: "Website",
      deadline: "Registration deadline: within 14 days of arrival and before you start work.",
      requiredDocs: "Documents to prepare (your registration office has the final list):",
      avgPremium: "Adults from 26, all deductibles and models (Federal Office of Public Health):",
      avgRent: "Your housing budget:",
    },
    uk: {
      metaTitle: "Переїзд до Женеви 2027: реєстрація в OCPM і дозвіл",
      metaDescription:
        "Женева: реєстрація в OCPM протягом 14 днів, дозвіл L або B, статус S, медична страховка у 2027 році, контакти служб. З офіційними джерелами.",
      h1: "Путівник для новоприбулих: Женева",
      intro:
        "У Женеві реєстрацію після приїзду й дозвіл на проживання веде одна кантональна служба — OCPM. Тут зібрано строки, документи, порядок отримання дозволу та правила медичного страхування.",
      summaryAnswer:
        "Зареєструйтеся в OCPM протягом 14 днів після прибуття до Женеви і до початку роботи. Громадяни ЄС/ЄАВТ подають заяву на дозвіл після приїзду; громадянам інших країн, які їдуть працювати, дозвіл на роботу потрібен заздалегідь. Базову медичну страховку оформлюють протягом трьох місяців.",
      reviewedAt: "2026-12-26",
      appliesTo: "Люди, які переїжджають до кантону Женева з-за кордону.",
      jurisdiction: "Кантональна реєстрація і дозволи (OCPM), федеральне міграційне та страхове право.",
      officialSources: [
        {
          name: "Кантон Женева — OCPM",
          url: "https://www.ge.ch/organisation/office-cantonal-population-migrations-ocpm",
        },
        {
          name: "Кантон Женева — Україна, статус S",
          url: "https://www.ge.ch/conflit-ukraine",
        },
        {
          name: "SEM — робота у Швейцарії (правило 14 днів, ЄС/ЄАВТ і треті країни)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — адреси кантональних міграційних і трудових служб",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — дозволи на проживання: заява і продовження",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "BAG — обов'язок оформити медичне страхування",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "BAG — середні премії за кантонами, 2026 і 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Повідомте OCPM про прибуття протягом 14 днів. Цей строк однаковий для громадян ЄС/ЄАВТ та інших країн, а працювати можна лише після реєстрації. На сторінці OCPM перевірте, як подати документи і чи потрібно приходити особисто.",
      registrationOfficeName: "Office cantonal de la population et des migrations (OCPM)",
      registrationOfficeAddress: "Route de Chancy 88, 1211 Genève 2",
      registrationOfficeWebsite: "https://www.ge.ch/organisation/office-cantonal-population-migrations-ocpm",
      registrationDocs: [
        "Паспорт; громадяни ЄС/ЄАВТ можуть подати чинне посвідчення особи",
        "Договір оренди або письмове підтвердження житла",
        "Трудовий договір або письмове підтвердження роботодавця про роботу",
        "Громадяни країн поза ЄС/ЄАВТ: погодження дозволу або віза, отримані до в'їзду",
        "Для власників статусу S: посвідчення S (Ausweis S) або документ, який просить OCPM",
        "Для сімей: свідоцтво про шлюб і свідоцтва про народження дітей",
      ],
      permitLead:
        "Громадянам ЄС/ЄАВТ потрібен трудовий договір; заяву на дозвіл подають до OCPM: ця сама служба реєструє прибуття. Для роботи до одного року видають дозвіл L, понад рік — дозвіл B, а роботу до трьох місяців достатньо повідомити онлайн. Для громадян інших країн спершу заяву подає швейцарський роботодавець — до женевської інспекції праці OCIRT. Потім її погоджує SEM, і перед в'їздом може знадобитися віза. За даними SEM, розгляд зазвичай триває шість–вісім тижнів, у складних випадках довше.",
      permitStatusSNote:
        "Документ людини зі статусом S — посвідчення S (Ausweis S), а не N: посвідчення N отримують шукачі притулку. Федеральна рада продовжила статус S до 4 березня 2028 року. Інформацію для українців кантон публікує на ge.ch/conflit-ukraine.",
      healthPremium: "У середньому 610,60 CHF/місяць у 2027 році",
      healthSubsidyInfo:
        "Середня премія дорослого в кантоні Женева зростає з 585,40 CHF у 2026 році до 610,60 CHF у 2027 році; молоді дорослі (19–25 років) платять у середньому 453,00 CHF, діти — 157,70 CHF. Це найвищий показник серед усіх кантонів. Ваша премія залежить від громади, віку, моделі та франшизи (від 300 до 2500 CHF). Порівнюйте пропозиції на priminfo.ch. Щоб змінити страхову з 1 січня, лист про розірвання має надійти до неї не пізніше 30 листопада. Межі доходу для субсидії на премії встановлює кожен кантон; контакт потрібної служби є на Priminfo.",
      healthHospitalNote:
        "Застрахуватися потрібно протягом трьох місяців після переїзду; страхування і премії діють від дня поселення. Після цього строку захист починається лише з дня оформлення, і додається надбавка. Швидка допомога: 144.",
      courses: [
        {
          name: "Спершу запитайте в інтеграційній службі",
          description: "Кантони й великі міста мають інтеграційні служби, які знають, які курси французької субсидуються. Перелік контактів є на сайті SEM (Ansprechstellen für Integration).",
        },
        {
          name: "Перед записом на курс",
          description: "Порівняйте рівень, розклад, повну ціну з матеріалами, догляд за дітьми та умови скасування. Запитайте, чи дає курс сертифікат, який приймає міграційна служба.",
        },
      ],
      housingAvgRent: "Оренда + додаткові витрати + депозит",
      housingPortals: [
        "homegate.ch",
        "anibis.ch",
        "immoscout24.ch",
      ],
      housingAidInfo:
        "Ціни на оренду швидко змінюються, тому дивіться актуальні оголошення для потрібного розміру й району. Окремо порахуйте чисту оренду, додаткові витрати, депозит і переїзд. До заявки зазвичай додають довідки про зарплату, рекомендації та витяг із реєстру боргів.",
      faq: [
        {
          q: "Скільки часу є на реєстрацію в Женеві?",
          a: "14 днів після прибуття. SEM називає однаковий строк для громадян ЄС/ЄАВТ і третіх країн; зареєструватися потрібно до початку роботи.",
        },
        {
          q: "Чому медична страховка в Женеві така дорога?",
          a: "У 2027 році середня премія дорослого тут найвища серед усіх кантонів: 610,60 CHF на місяць. Знизити її допомагають вища франшиза та модель, у якій ви спершу звертаєтеся до сімейного лікаря, телемедичного центру чи аптеки.",
        },
        {
          q: "Де знайти інформацію для українців у Женеві?",
          a: "На сторінці кантону ge.ch/conflit-ukraine. Соціальну допомогу в кантоні надає Hospice général.",
        },
        {
          q: "Коли подавати заяву на продовження дозволу?",
          a: "Не раніше ніж за три місяці й не пізніше ніж за два тижні до закінчення строку. У Женеві дозволами займається OCPM, а не громади.",
        },
      ],
      blogLinks: [
        {
          href: "/uk/blog/status-s-shveytcariya-povnyy-gid",
          label: "Статус S у Швейцарії: Повний гід для українців",
        },
        {
          href: "/uk/blog/yak-zekonomyty-na-strakhovantsi-shveytcariya",
          label: "Як заощадити на медичному страхуванні у Швейцарії",
        },
        {
          href: "/uk/blog/poshuk-roboty-shveytcariya-2026",
          label: "Пошук роботи у Швейцарії 2026",
        },
      ],
      sectionRegistration: "Перші кроки після приїзду",
      sectionPermit: "Дозвіл на проживання",
      sectionHealth: "Медична страховка",
      sectionCourses: "Курси французької мови",
      sectionHousing: "Пошук житла",
      sectionContacts: "Корисні контакти",
      sectionFaq: "Часті запитання",
      sectionOtherCantons: "Інші великі кантони",
      sectionOtherCantonsDesc: "Перегляньте наші гіди для новоприбулих в інших кантонах:",
      colOffice: "Установа",
      colAddress: "Адреса",
      colPhone: "Телефон",
      colWebsite: "Сайт",
      deadline: "Строк реєстрації: протягом 14 днів після прибуття і до початку роботи.",
      requiredDocs: "Що підготувати (остаточний перелік дає ваша служба реєстрації):",
      avgPremium: "Дорослі від 26 років, усі франшизи й моделі (BAG):",
      avgRent: "Ваш бюджет на житло:",
    },
  },

  "basel-stadt": {
    contacts: [
      {
        office: "Einwohneramt Basel-Stadt",
        address: "Schwarzwaldallee (Provisorium, Badischer Bahnhof), 4058 Basel",
        phone: "+41 61 267 70 60",
        website: "https://www.bs.ch/einwohneramt",
      },
      {
        office: "Migrationsamt Basel-Stadt",
        address: "Schwarzwaldallee (Provisorium, Badischer Bahnhof), 4058 Basel",
        phone: "+41 61 267 70 70",
        website: "https://www.bs.ch/migrationsamt",
      },
      {
        office: "Amt für Wirtschaft und Arbeit (AWA)",
        address: "Utengasse 36, 4005 Basel",
        phone: "+41 61 267 87 87",
        website: "https://www.bs.ch/awa",
      },
      {
        office: "GGG Migration",
        address: "—",
        phone: "+41 61 206 92 22",
        website: "https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/neuinbasel",
      },
      {
        office: "Basel-Stadt – Ukraine / Status S",
        address: "—",
        phone: "—",
        website: "https://www.bs.ch/themen/arbeit-und-steuern/arbeitsbewilligungen/sonderregelungen-fuer-einzelne-laender-und-gebiete/ukraine",
      },
      {
        office: "Universitätsspital Basel (USB)",
        address: "—",
        phone: "—",
        website: "https://www.unispital-basel.ch",
      },
    ],
    en: {
      metaTitle: "Moving to Basel 2027: Registration, Permits & First Steps",
      metaDescription:
        "Moving to Basel? Book your registration online within 14 days (CHF 25 per person), then attend at the temporary counters by Badischer Bahnhof. Permits, insurance, German voucher.",
      h1: "Moving to Basel: Guide for Newcomers",
      intro:
        "In Basel you start your registration online, not at the counter. The city canton has also moved its registration and migration counters to a temporary building opposite Badischer Bahnhof until 2028, so older addresses such as Spiegelgasse no longer help you.",
      summaryAnswer:
        "Fill in Basel-Stadt's online registration form and reserve your appointment within 14 days of moving in; the date of the online booking counts. Registration costs CHF 25 per person. If you come from abroad you attend in person at the temporary counters opposite Badischer Bahnhof, where your fingerprints and photo are taken.",
      reviewedAt: "2026-12-26",
      appliesTo: "People moving to Basel, Riehen or Bettingen from abroad or another canton.",
      jurisdiction: "Cantonal registration and permits, federal immigration and insurance law.",
      officialSources: [
        {
          name: "Canton Basel-Stadt — moving to the canton: form, documents, fees",
          url: "https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/zuzug-den-kanton-basel-stadt",
        },
        {
          name: "Canton Basel-Stadt — temporary counters at Schwarzwaldallee",
          url: "https://www.bs.ch/jsd/bdm/provisorische-schalter-bevoelkerungsamt-und-migrationsamt",
        },
        {
          name: "Canton Basel-Stadt — new in Basel, German course voucher",
          url: "https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/neuinbasel",
        },
        {
          name: "SEM — working in Switzerland (14-day rule, EU/EFTA and third countries)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — cantonal immigration and employment market authorities",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — residence permits: application and renewal",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "FOPH — requirement to take out health insurance",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "FOPH — average premiums by canton, 2026 and 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "The online form takes about 15 minutes and cannot be saved halfway, so check step 1 first: it lists the documents for your case. Appointments open at most 30 days ahead. Documents must be in German; civil-status certificates are also accepted in French, Italian or English. If you hold an N, F or S permit, the online form is not for you: contact the Einwohneramt. In Riehen and Bettingen you can register at the local council. Non-EU citizens moving to Bettingen still have to go to Basel in person for biometrics; if you move to Riehen, ask the council whether this applies to you.",
      registrationOfficeName: "Einwohneramt Basel-Stadt",
      registrationOfficeAddress:
        "Temporary counters, Schwarzwaldallee, opposite the main entrance of Badischer Bahnhof, 4058 Basel",
      registrationOfficeWebsite:
        "https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/zuzug-den-kanton-basel-stadt",
      registrationDocs: [
        "Passport; EU/EFTA citizens can use a valid national identity card",
        "Rental contract or written housing confirmation",
        "Employment contract or your employer's written declaration of employment",
        "Non-EU/EFTA citizens: the permit approval or visa issued before entry",
        "Status S holders: your S permit (Ausweis S), or the document your municipality asks for",
        "Families: marriage certificate and children's birth certificates",
        "Your flat's administrative number (AWN), usually printed on the rental contract",
        "CHF 25 per person; the permit card is billed separately by the Migrationsamt",
      ],
      permitLead:
        "EU/EFTA citizens need a job contract and apply for the permit at the commune where they register: up to one year of work leads to an L permit, more than one year to a B permit, and jobs under three months only have to be reported. For everyone else the Swiss employer applies first, to Basel's Amt für Wirtschaft und Arbeit (AWA). SEM then has to approve, and a visa may be needed before entry. SEM says to expect six to eight weeks, longer in complex cases.",
      healthPremium: "CHF 570.60 a month on average in 2027",
      healthSubsidyInfo:
        "The Basel-Stadt adult average rises from CHF 546.10 in 2026 to CHF 570.60 in 2027; young adults (19–25) pay CHF 408.50 on average and children CHF 155.20. Only Geneva and Ticino are higher. Your own premium depends on your municipality, age, model and deductible, which ranges from CHF 300 to CHF 2,500. Compare offers on priminfo.ch, the federal calculator. To switch insurer for 1 January, your notice must reach the old one by 30 November. Each canton sets its own income limits for premium reductions; Priminfo links to the office in charge.",
      healthHospitalNote:
        "You have three months from taking up residence to insure yourself; cover and premiums run back to that day. After the deadline cover starts only when you sign up, and a surcharge applies. Ambulance: 144.",
      courses: [
        {
          name: "80 free German lessons",
          description: "If you receive a B permit and plan to stay longer term, Basel-Stadt gives you a voucher for 80 German lessons. You get it at the welcome talk in the Einwohneramt, and it is valid for 12 months after you move in.",
        },
        {
          name: "Advice in your language",
          description: "GGG Migration advises newcomers in 17 languages on money, legal and social questions, by appointment on +41 61 206 92 22.",
        },
      ],
      housingAvgRent: "Rent + additional charges + deposit",
      housingPortals: [
        "homegate.ch",
        "immoscout24.ch",
        "ronorp.net",
      ],
      housingAidInfo:
        "Rents change too quickly for a fixed figure to be useful, so check current listings for the size and area you need. Budget separately for net rent, additional charges, deposit and moving costs. A usual application contains salary statements, references and a debt-register extract.",
      faq: [
        {
          q: "Where is the Basel registration office now?",
          a: "Since 2 November 2026 the counters of the Einwohneramt and the Migrationsamt are in a temporary building on Schwarzwaldallee, opposite the main entrance of Badischer Bahnhof. The return to the renovated Spiegelhof is planned for 2028. Trams 1, 2, 6 and 21 stop nearby.",
        },
        {
          q: "What if the first free appointment is more than 14 days away?",
          a: "You are still on time if you reserved it online within 14 days of moving in. The canton counts the date of the reservation, not the date of the visit.",
        },
        {
          q: "Can I live in Germany or France and work in Basel?",
          a: "Yes, if you are an EU/EFTA citizen. You then need a cross-border permit (G) instead of an L or B permit, and you do not register in Basel. Stricter conditions apply to other nationalities. The Migrationsamt handles these permits.",
        },
        {
          q: "When should I renew my permit?",
          a: "No earlier than three months and no later than two weeks before it expires. Whether you apply to the commune or directly to the canton depends on the canton; ch.ch shows the right address.",
        },
      ],
      blogLinks: [
        {
          href: "/en/blog/swiss-residence-permit-guide",
          label: "Swiss Residence Permit B: Complete Guide for Expats",
        },
        {
          href: "/en/blog/how-to-register-switzerland",
          label: "How to Register in Switzerland as a Foreigner",
        },
        {
          href: "/en/blog/work-permit-switzerland-non-eu-2026",
          label: "Work Permit Switzerland for Non-EU Citizens (2026)",
        },
      ],
      sectionRegistration: "First Steps After Arrival",
      sectionPermit: "Residence Permit",
      sectionHealth: "Health Insurance",
      sectionCourses: "German Language Courses",
      sectionHousing: "Finding Housing",
      sectionContacts: "Useful Contacts",
      sectionFaq: "Frequently Asked Questions",
      sectionOtherCantons: "Other Major Cantons",
      sectionOtherCantonsDesc: "Explore our newcomer guides for other Swiss cantons:",
      colOffice: "Office",
      colAddress: "Address",
      colPhone: "Phone",
      colWebsite: "Website",
      deadline: "Registration deadline: within 14 days of arrival and before you start work.",
      requiredDocs: "Documents to prepare (your registration office has the final list):",
      avgPremium: "Adults from 26, all deductibles and models (Federal Office of Public Health):",
      avgRent: "Your housing budget:",
    },
    uk: {
      metaTitle: "Переїзд до Базеля 2027: реєстрація, дозвіл, перші кроки",
      metaDescription:
        "Базель: онлайн-реєстрація протягом 14 днів, 25 CHF з особи, тимчасові каси біля Badischer Bahnhof, дозволи, статус S, страховка та безкоштовна німецька.",
      h1: "Переїзд до Базеля: гід для новоприбулих",
      intro:
        "У Базелі реєстрація починається з онлайн-форми, а не з каси. До 2028 року каси реєстрації та міграційної служби працюють у тимчасовій будівлі навпроти вокзалу Badischer Bahnhof, тому стара адреса на Spiegelgasse вже не підходить.",
      summaryAnswer:
        "Заповніть онлайн-форму Базель-Штадту і забронюйте візит протягом 14 днів після переїзду: важлива дата бронювання. Реєстрація коштує 25 CHF з особи. Якщо ви приїхали з-за кордону, приходьте особисто: на місці візьмуть відбитки пальців і зроблять фото.",
      reviewedAt: "2026-12-26",
      appliesTo: "Люди, які переїжджають до Базеля, Рієна або Беттінгена з-за кордону чи з іншого кантону.",
      jurisdiction: "Кантональна реєстрація і дозволи, федеральне міграційне та страхове право.",
      officialSources: [
        {
          name: "Кантон Базель-Штадт — реєстрація: форма, документи, збори",
          url: "https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/zuzug-den-kanton-basel-stadt",
        },
        {
          name: "Кантон Базель-Штадт — тимчасові каси на Schwarzwaldallee",
          url: "https://www.bs.ch/jsd/bdm/provisorische-schalter-bevoelkerungsamt-und-migrationsamt",
        },
        {
          name: "Кантон Базель-Штадт — Україна, статус S",
          url: "https://www.bs.ch/themen/arbeit-und-steuern/arbeitsbewilligungen/sonderregelungen-fuer-einzelne-laender-und-gebiete/ukraine",
        },
        {
          name: "SEM — робота у Швейцарії (правило 14 днів, ЄС/ЄАВТ і треті країни)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — адреси кантональних міграційних і трудових служб",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — дозволи на проживання: заява і продовження",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "BAG — обов'язок оформити медичне страхування",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "BAG — середні премії за кантонами, 2026 і 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Онлайн-форма займає близько 15 хвилин і не зберігається, тому спершу пройдіть перший крок: він покаже потрібні саме вам документи. Записатися можна не більш як на 30 днів наперед. Документи подають німецькою; свідоцтва про народження, шлюб тощо приймають також французькою, італійською або англійською. Для посвідчень N, F і S онлайн-форма не призначена: зверніться до Einwohneramt. У Рієні та Беттінгені можна зареєструватися в місцевій громаді. Якщо ви не громадянин ЄС і переїжджаєте до Беттінгена, для біометрії все одно потрібно особисто прийти до Базеля; у Рієні уточніть це в громаді.",
      registrationOfficeName: "Einwohneramt Basel-Stadt",
      registrationOfficeAddress:
        "Тимчасові каси, Schwarzwaldallee, навпроти головного входу Badischer Bahnhof, 4058 Basel",
      registrationOfficeWebsite:
        "https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/zuzug-den-kanton-basel-stadt",
      registrationDocs: [
        "Паспорт; громадяни ЄС/ЄАВТ можуть подати чинне посвідчення особи",
        "Договір оренди або письмове підтвердження житла",
        "Трудовий договір або письмове підтвердження роботодавця про роботу",
        "Громадяни країн поза ЄС/ЄАВТ: погодження дозволу або віза, отримані до в'їзду",
        "Для власників статусу S: посвідчення S (Ausweis S) або документ, який просить громада",
        "Для сімей: свідоцтво про шлюб і свідоцтва про народження дітей",
        "Адміністративний номер квартири (AWN), зазвичай указаний у договорі оренди",
        "25 CHF з особи; посвідчення про дозвіл Migrationsamt виставляє окремим рахунком",
      ],
      permitLead:
        "Громадянам ЄС/ЄАВТ потрібен трудовий договір; заяву на дозвіл подають у громаді під час реєстрації. Для роботи до одного року видають дозвіл L, понад рік — дозвіл B, а роботу до трьох місяців достатньо повідомити онлайн. Для громадян інших країн спершу заяву подає швейцарський роботодавець — до базельського Amt für Wirtschaft und Arbeit (AWA). Потім її погоджує SEM, і перед в'їздом може знадобитися віза. За даними SEM, розгляд зазвичай триває шість–вісім тижнів, у складних випадках довше.",
      permitStatusSNote:
        "Документ людини зі статусом S — посвідчення S (Ausweis S), а не N: посвідчення N отримують шукачі притулку. Федеральна рада продовжила статус S до 4 березня 2028 року. Онлайн-форма реєстрації в Базелі для посвідчень S не діє, тому пишіть або телефонуйте до Einwohneramt. Працювати можна: роботодавець лише повідомляє про це службам.",
      healthPremium: "У середньому 570,60 CHF/місяць у 2027 році",
      healthSubsidyInfo:
        "Середня премія дорослого в кантоні Базель-Штадт зростає з 546,10 CHF у 2026 році до 570,60 CHF у 2027 році; молоді дорослі (19–25 років) платять у середньому 408,50 CHF, діти — 155,20 CHF. Вищі премії лише в Женеві та Тічино. Ваша премія залежить від громади, віку, моделі та франшизи (від 300 до 2500 CHF). Порівнюйте пропозиції на priminfo.ch. Щоб змінити страхову з 1 січня, лист про розірвання має надійти до неї не пізніше 30 листопада. Межі доходу для субсидії на премії встановлює кожен кантон; контакт потрібної служби є на Priminfo.",
      healthHospitalNote:
        "Застрахуватися потрібно протягом трьох місяців після переїзду; страхування і премії діють від дня поселення. Після цього строку захист починається лише з дня оформлення, і додається надбавка. Швидка допомога: 144.",
      courses: [
        {
          name: "80 безкоштовних уроків німецької",
          description: "Якщо ви отримуєте дозвіл B і плануєте залишитися надовго, кантон дає ваучер на 80 уроків. Його видають на вітальній розмові в Einwohneramt, і він діє 12 місяців після переїзду.",
        },
        {
          name: "Консультації рідною мовою",
          description: "GGG Migration консультує 17 мовами щодо фінансових, правових і соціальних питань. Запис: +41 61 206 92 22.",
        },
      ],
      housingAvgRent: "Оренда + додаткові витрати + депозит",
      housingPortals: [
        "homegate.ch",
        "immoscout24.ch",
        "ronorp.net",
      ],
      housingAidInfo:
        "Ціни на оренду швидко змінюються, тому дивіться актуальні оголошення для потрібного розміру й району. Окремо порахуйте чисту оренду, додаткові витрати, депозит і переїзд. До заявки зазвичай додають довідки про зарплату, рекомендації та витяг із реєстру боргів.",
      faq: [
        {
          q: "Де тепер служба реєстрації в Базелі?",
          a: "З 2 листопада 2026 року каси Einwohneramt і Migrationsamt працюють у тимчасовій будівлі на Schwarzwaldallee, навпроти головного входу Badischer Bahnhof. Повернення до відремонтованого Spiegelhof заплановане на 2028 рік.",
        },
        {
          q: "Що робити, якщо найближчий візит пізніше ніж за 14 днів?",
          a: "Нічого страшного, якщо ви забронювали його онлайн протягом 14 днів після переїзду. Кантон рахує дату бронювання, а не дату візиту.",
        },
        {
          q: "Де отримати консультацію українцям у Базелі?",
          a: "Щодо роботи зі статусом S — на сторінці кантону про Україну на bs.ch. Щодо інших питань допомагає GGG Migration: 17 мов, запис за номером +41 61 206 92 22.",
        },
        {
          q: "Коли подавати заяву на продовження дозволу?",
          a: "Не раніше ніж за три місяці й не пізніше ніж за два тижні до закінчення строку. Куди подавати, до громади чи одразу до кантону, залежить від кантону: потрібну адресу показує ch.ch.",
        },
      ],
      blogLinks: [
        {
          href: "/uk/blog/status-s-shveytcariya-povnyy-gid",
          label: "Статус S у Швейцарії: Повний гід для українців",
        },
        {
          href: "/uk/blog/medychne-strakhuvannya-shveytcariya",
          label: "Медичне страхування у Швейцарії для іноземців",
        },
        {
          href: "/uk/blog/poshuk-roboty-shveytcariya-2026",
          label: "Пошук роботи у Швейцарії",
        },
      ],
      sectionRegistration: "Перші кроки після приїзду",
      sectionPermit: "Дозвіл на проживання",
      sectionHealth: "Медична страховка",
      sectionCourses: "Мовні курси",
      sectionHousing: "Пошук житла",
      sectionContacts: "Корисні контакти",
      sectionFaq: "Часті запитання",
      sectionOtherCantons: "Інші великі кантони",
      sectionOtherCantonsDesc: "Перегляньте наші гіди для новоприбулих в інших кантонах:",
      colOffice: "Установа",
      colAddress: "Адреса",
      colPhone: "Телефон",
      colWebsite: "Сайт",
      deadline: "Строк реєстрації: протягом 14 днів після прибуття і до початку роботи.",
      requiredDocs: "Що підготувати (остаточний перелік дає ваша служба реєстрації):",
      avgPremium: "Дорослі від 26 років, усі франшизи й моделі (BAG):",
      avgRent: "Ваш бюджет на житло:",
    },
  },

  bern: {
    contacts: [
      {
        office: "Stadt Bern – Fremdenpolizei",
        address: "Predigergasse 5, 3011 Bern",
        phone: "+41 31 321 53 00",
        website: "https://www.bern.ch/themen/auslanderinnen-und-auslander",
      },
      {
        office: "Amt für Bevölkerungsdienste des Kantons Bern",
        address: "Ostermundigenstrasse 99B, 3006 Bern",
        phone: "+41 31 633 53 15",
        website: "https://www.migration.sid.be.ch/de/start.html",
      },
      {
        office: "Stadt Biel – Dienststelle Migration",
        address: "Neuengasse 28, 2501 Biel/Bienne",
        phone: "+41 32 326 12 25",
        website: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
      },
      {
        office: "Stadt Thun – Migrationsdienst",
        address: "Hofstettenstrasse 14, 3600 Thun",
        phone: "+41 33 225 82 94",
        website: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
      },
      {
        office: "Amt für Wirtschaft – Arbeitsbewilligungen",
        address: "Laupenstrasse 22, 3008 Bern",
        phone: "+41 31 633 55 85",
        website: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
      },
      {
        office: "Kanton Bern – Ukraine / Status S",
        address: "—",
        phone: "—",
        website: "http://www.be.ch/ukraine",
      },
      {
        office: "Inselspital Bern",
        address: "—",
        phone: "—",
        website: "https://www.insel.ch",
      },
    ],
    en: {
      metaTitle: "Moving to Bern 2027: Registration, Permit Office & First Steps",
      metaDescription:
        "Moving to Bern? Register within 14 days. The cities of Bern, Biel and Thun have their own migration offices; the canton covers everyone else. Addresses, permits, insurance.",
      h1: "Moving to Bern: Guide for Newcomers",
      intro:
        "Which office handles your permit in Canton Bern depends on your address. The cities of Bern, Biel/Bienne and Thun each run their own migration service; for the other communes the cantonal office in Ostermundigenstrasse is in charge.",
      summaryAnswer:
        "Register with your commune within 14 days of arriving and before you start work. If you live in the city of Bern, your permit matters go to the city's Fremdenpolizei at Predigergasse 5. Biel and Thun have their own offices too. In all other communes the cantonal Amt für Bevölkerungsdienste is responsible.",
      reviewedAt: "2026-12-26",
      appliesTo: "People moving to the city of Bern or another commune in Canton Bern.",
      jurisdiction:
        "Communal registration, municipal or cantonal permits, federal immigration and insurance law.",
      officialSources: [
        {
          name: "City of Bern — information for foreign nationals",
          url: "https://www.bern.ch/themen/auslanderinnen-und-auslander",
        },
        {
          name: "Canton Bern — migration",
          url: "https://www.migration.sid.be.ch/de/start.html",
        },
        {
          name: "SEM — working in Switzerland (14-day rule, EU/EFTA and third countries)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — cantonal immigration and employment market authorities",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — residence permits: application and renewal",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "FOPH — requirement to take out health insurance",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "FOPH — average premiums by canton, 2026 and 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Register in the commune where you live, not where you work. Check your commune's website for the appointment system, documents and fees before you go. Köniz, Ostermundigen and Muri bei Bern are separate communes with their own registration offices.",
      registrationOfficeName: "City of Bern – Fremdenpolizei",
      registrationOfficeAddress: "Predigergasse 5, 3011 Bern",
      registrationOfficeWebsite: "https://www.bern.ch/themen/auslanderinnen-und-auslander",
      registrationDocs: [
        "Passport; EU/EFTA citizens can use a valid national identity card",
        "Rental contract or written housing confirmation",
        "Employment contract or your employer's written declaration of employment",
        "Non-EU/EFTA citizens: the permit approval or visa issued before entry",
        "Status S holders: your S permit (Ausweis S), or the document your municipality asks for",
        "Families: marriage certificate and children's birth certificates",
      ],
      permitLead:
        "EU/EFTA citizens need a job contract and apply for the permit at the commune where they register: up to one year of work leads to an L permit, more than one year to a B permit, and jobs under three months only have to be reported. For everyone else the Swiss employer applies first, to the cantonal Amt für Wirtschaft. SEM then has to approve, and a visa may be needed before entry. SEM says to expect six to eight weeks, longer in complex cases.",
      healthPremium: "CHF 494.40 a month on average in 2027",
      healthSubsidyInfo:
        "The Canton Bern adult average rises from CHF 470.70 in 2026 to CHF 494.40 in 2027; young adults (19–25) pay CHF 336.70 on average and children CHF 125.80. That is slightly above the Swiss average of CHF 487.60. Your own premium depends on your municipality, age, model and deductible, which ranges from CHF 300 to CHF 2,500. Compare offers on priminfo.ch, the federal calculator. To switch insurer for 1 January, your notice must reach the old one by 30 November. Each canton sets its own income limits for premium reductions; Priminfo links to the office in charge.",
      healthHospitalNote:
        "You have three months from taking up residence to insure yourself; cover and premiums run back to that day. After the deadline cover starts only when you sign up, and a surcharge applies. Ambulance: 144.",
      courses: [
        {
          name: "Ask the integration office first",
          description: "Cantons and larger cities have integration offices that know which German courses are subsidised. SEM keeps the contact list on its website (Ansprechstellen für Integration).",
        },
        {
          name: "Before you enrol",
          description: "Compare level, timetable, total price with materials, childcare and cancellation terms. Ask whether the course leads to a certificate that the migration office accepts.",
        },
      ],
      housingAvgRent: "Rent + additional charges + deposit",
      housingPortals: [
        "homegate.ch",
        "immoscout24.ch",
        "comparis.ch/immobilien",
        "flatfox.ch",
      ],
      housingAidInfo:
        "Rents change too quickly for a fixed figure to be useful, so check current listings for the size and area you need. Budget separately for net rent, additional charges, deposit and moving costs. A usual application contains salary statements, references and a debt-register extract.",
      faq: [
        {
          q: "City of Bern or canton: which migration office is mine?",
          a: "Go by your home address. City of Bern: Fremdenpolizei, Predigergasse 5, +41 31 321 53 00. Biel/Bienne: Neuengasse 28, +41 32 326 12 25. Thun: Hofstettenstrasse 14, +41 33 225 82 94. Everywhere else in the canton: Amt für Bevölkerungsdienste, Ostermundigenstrasse 99B, +41 31 633 53 15.",
        },
        {
          q: "Can I start work before I register?",
          a: "No. EU/EFTA citizens and citizens of other countries both have to register with the commune before the first working day, and at the latest 14 days after arrival.",
        },
        {
          q: "When should I renew my permit?",
          a: "No earlier than three months and no later than two weeks before it expires. Whether you apply to the commune or directly to the canton depends on the canton; ch.ch shows the right address.",
        },
      ],
      blogLinks: [
        {
          href: "/en/blog/how-to-register-switzerland",
          label: "How to Register in Switzerland as a Foreigner",
        },
        {
          href: "/en/blog/swiss-tax-return-2026",
          label: "Swiss Tax Return 2026: Complete Guide for Expats",
        },
        {
          href: "/en/blog/best-expat-apps-switzerland",
          label: "Best Apps for Expats in Switzerland (2026)",
        },
      ],
      sectionRegistration: "First Steps After Arrival",
      sectionPermit: "Residence Permit",
      sectionHealth: "Health Insurance",
      sectionCourses: "German Language Courses",
      sectionHousing: "Finding Housing",
      sectionContacts: "Useful Contacts",
      sectionFaq: "Frequently Asked Questions",
      sectionOtherCantons: "Other Major Cantons",
      sectionOtherCantonsDesc: "Explore our newcomer guides for other Swiss cantons:",
      colOffice: "Office",
      colAddress: "Address",
      colPhone: "Phone",
      colWebsite: "Website",
      deadline: "Registration deadline: within 14 days of arrival and before you start work.",
      requiredDocs: "Documents to prepare (your registration office has the final list):",
      avgPremium: "Adults from 26, all deductibles and models (Federal Office of Public Health):",
      avgRent: "Your housing budget:",
    },
    uk: {
      metaTitle: "Переїзд до Берна 2027: реєстрація і міграційна служба",
      metaDescription:
        "Берн: реєстрація протягом 14 днів, окремі міграційні служби міст Берн, Біль і Тун, дозволи L та B, статус S, медична страховка у 2027 році, контакти.",
      h1: "Переїзд до Берна: гід для новоприбулих",
      intro:
        "Яка служба веде ваш дозвіл у кантоні Берн, залежить від адреси. Міста Берн, Біль і Тун мають власні міграційні служби, а для решти громад працює кантональна служба на Ostermundigenstrasse.",
      summaryAnswer:
        "Зареєструйтеся у своїй громаді протягом 14 днів після прибуття і до початку роботи. Мешканці міста Берн звертаються щодо дозволу до міської Fremdenpolizei на Predigergasse 5. Біль і Тун також мають власні служби, а для інших громад відповідає кантональне Amt für Bevölkerungsdienste.",
      reviewedAt: "2026-12-26",
      appliesTo: "Люди, які переїжджають до міста Берн або іншої громади кантону.",
      jurisdiction:
        "Реєстрація в громаді, міські або кантональні дозволи, федеральне міграційне та страхове право.",
      officialSources: [
        {
          name: "Місто Берн — інформація для іноземців",
          url: "https://www.bern.ch/themen/auslanderinnen-und-auslander",
        },
        {
          name: "Кантон Берн — міграція",
          url: "https://www.migration.sid.be.ch/de/start.html",
        },
        {
          name: "Кантон Берн — Україна",
          url: "http://www.be.ch/ukraine",
        },
        {
          name: "SEM — робота у Швейцарії (правило 14 днів, ЄС/ЄАВТ і треті країни)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — адреси кантональних міграційних і трудових служб",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — дозволи на проживання: заява і продовження",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "BAG — обов'язок оформити медичне страхування",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "BAG — середні премії за кантонами, 2026 і 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Реєструйтеся в громаді, де ви живете, а не де працюєте. Спершу перевірте на її сайті запис, перелік документів і збори. Кьоніц, Остермундіген і Мурі-бай-Берн — окремі громади з власними службами реєстрації.",
      registrationOfficeName: "Місто Берн – Fremdenpolizei",
      registrationOfficeAddress: "Predigergasse 5, 3011 Bern",
      registrationOfficeWebsite: "https://www.bern.ch/themen/auslanderinnen-und-auslander",
      registrationDocs: [
        "Паспорт; громадяни ЄС/ЄАВТ можуть подати чинне посвідчення особи",
        "Договір оренди або письмове підтвердження житла",
        "Трудовий договір або письмове підтвердження роботодавця про роботу",
        "Громадяни країн поза ЄС/ЄАВТ: погодження дозволу або віза, отримані до в'їзду",
        "Для власників статусу S: посвідчення S (Ausweis S) або документ, який просить громада",
        "Для сімей: свідоцтво про шлюб і свідоцтва про народження дітей",
      ],
      permitLead:
        "Громадянам ЄС/ЄАВТ потрібен трудовий договір; заяву на дозвіл подають у громаді під час реєстрації. Для роботи до одного року видають дозвіл L, понад рік — дозвіл B, а роботу до трьох місяців достатньо повідомити онлайн. Для громадян інших країн спершу заяву подає швейцарський роботодавець — до кантонального Amt für Wirtschaft. Потім її погоджує SEM, і перед в'їздом може знадобитися віза. За даними SEM, розгляд зазвичай триває шість–вісім тижнів, у складних випадках довше.",
      permitStatusSNote:
        "Документ людини зі статусом S — посвідчення S (Ausweis S), а не N: посвідчення N отримують шукачі притулку. Федеральна рада продовжила статус S до 4 березня 2028 року. Інформацію для українців кантон публікує на be.ch/ukraine.",
      healthPremium: "У середньому 494,40 CHF/місяць у 2027 році",
      healthSubsidyInfo:
        "Середня премія дорослого в кантоні Берн зростає з 470,70 CHF у 2026 році до 494,40 CHF у 2027 році; молоді дорослі (19–25 років) платять у середньому 336,70 CHF, діти — 125,80 CHF. Це трохи вище за середній показник Швейцарії (487,60 CHF). Ваша премія залежить від громади, віку, моделі та франшизи (від 300 до 2500 CHF). Порівнюйте пропозиції на priminfo.ch. Щоб змінити страхову з 1 січня, лист про розірвання має надійти до неї не пізніше 30 листопада. Межі доходу для субсидії на премії встановлює кожен кантон; контакт потрібної служби є на Priminfo.",
      healthHospitalNote:
        "Застрахуватися потрібно протягом трьох місяців після переїзду; страхування і премії діють від дня поселення. Після цього строку захист починається лише з дня оформлення, і додається надбавка. Швидка допомога: 144.",
      courses: [
        {
          name: "Спершу запитайте в інтеграційній службі",
          description: "Кантони й великі міста мають інтеграційні служби, які знають, які курси німецької субсидуються. Перелік контактів є на сайті SEM (Ansprechstellen für Integration).",
        },
        {
          name: "Перед записом на курс",
          description: "Порівняйте рівень, розклад, повну ціну з матеріалами, догляд за дітьми та умови скасування. Запитайте, чи дає курс сертифікат, який приймає міграційна служба.",
        },
      ],
      housingAvgRent: "Оренда + додаткові витрати + депозит",
      housingPortals: [
        "homegate.ch",
        "immoscout24.ch",
        "comparis.ch/immobilien",
        "flatfox.ch",
      ],
      housingAidInfo:
        "Ціни на оренду швидко змінюються, тому дивіться актуальні оголошення для потрібного розміру й району. Окремо порахуйте чисту оренду, додаткові витрати, депозит і переїзд. До заявки зазвичай додають довідки про зарплату, рекомендації та витяг із реєстру боргів.",
      faq: [
        {
          q: "Місто Берн чи кантон: яка міграційна служба моя?",
          a: "Дивіться на домашню адресу. Місто Берн: Fremdenpolizei, Predigergasse 5, +41 31 321 53 00. Біль: Neuengasse 28, +41 32 326 12 25. Тун: Hofstettenstrasse 14, +41 33 225 82 94. Решта кантону: Amt für Bevölkerungsdienste, Ostermundigenstrasse 99B, +41 31 633 53 15.",
        },
        {
          q: "Чи можна почати роботу до реєстрації?",
          a: "Ні. І громадяни ЄС/ЄАВТ, і громадяни інших країн спершу реєструються в громаді, не пізніше ніж через 14 днів після прибуття.",
        },
        {
          q: "Коли подавати заяву на продовження дозволу?",
          a: "Не раніше ніж за три місяці й не пізніше ніж за два тижні до закінчення строку. Куди подавати, до громади чи одразу до кантону, залежить від кантону: потрібну адресу показує ch.ch.",
        },
      ],
      blogLinks: [
        {
          href: "/uk/blog/status-s-shveytcariya-povnyy-gid",
          label: "Статус S у Швейцарії: Повний гід для українців",
        },
        {
          href: "/uk/blog/medychne-strakhuvannya-shveytcariya",
          label: "Медичне страхування у Швейцарії для іноземців",
        },
        {
          href: "/uk/blog/yak-zareyestruvatysya-v-shveytcariyi",
          label: "Як зареєструватися у Швейцарії",
        },
      ],
      sectionRegistration: "Перші кроки після приїзду",
      sectionPermit: "Дозвіл на проживання",
      sectionHealth: "Медична страховка",
      sectionCourses: "Мовні курси",
      sectionHousing: "Пошук житла",
      sectionContacts: "Корисні контакти",
      sectionFaq: "Часті запитання",
      sectionOtherCantons: "Інші великі кантони",
      sectionOtherCantonsDesc: "Перегляньте наші гіди для новоприбулих в інших кантонах:",
      colOffice: "Установа",
      colAddress: "Адреса",
      colPhone: "Телефон",
      colWebsite: "Сайт",
      deadline: "Строк реєстрації: протягом 14 днів після прибуття і до початку роботи.",
      requiredDocs: "Що підготувати (остаточний перелік дає ваша служба реєстрації):",
      avgPremium: "Дорослі від 26 років, усі франшизи й моделі (BAG):",
      avgRent: "Ваш бюджет на житло:",
    },
  },

  vaud: {
    contacts: [
      {
        office: "Ville de Lausanne – Service du contrôle des habitants",
        address: "Rue du Port-Franc 18, 1002 Lausanne",
        phone: "+41 21 315 31 33",
        website: "https://www.lausanne.ch",
      },
      {
        office: "Service de la population (SPOP)",
        address: "Avenue de Beaulieu 19, 1014 Lausanne",
        phone: "+41 21 316 46 46",
        website: "https://www.vd.ch/spop",
      },
      {
        office: "Direction générale de l'emploi et du marché du travail (DGEM)",
        address: "Rue Caroline 11, 1014 Lausanne",
        phone: "+41 21 316 60 00",
        website: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
      },
      {
        office: "Centre hospitalier universitaire vaudois (CHUV)",
        address: "—",
        phone: "—",
        website: "https://www.chuv.ch",
      },
    ],
    en: {
      metaTitle: "Moving to Lausanne (Vaud) 2027: Registration & Permits",
      metaDescription:
        "Moving to Lausanne? Register at the Contrôle des habitants, Rue du Port-Franc 18, within 14 days. Permits via SPOP, documents, health insurance costs for 2027.",
      h1: "Moving to Vaud and Lausanne: Guide for Newcomers",
      intro:
        "In Vaud you register with your commune, and the cantonal Service de la population (SPOP) decides on permits. In Lausanne the registration office is the Contrôle des habitants at Rue du Port-Franc 18. Offices work in French.",
      summaryAnswer:
        "Register with your commune within 14 days of arriving and before you start work. In Lausanne that is the Contrôle des habitants, Rue du Port-Franc 18. The canton's SPOP is responsible for residence permits. Basic health insurance is due within three months.",
      reviewedAt: "2026-12-26",
      appliesTo: "People moving to Lausanne or another commune in Canton Vaud.",
      jurisdiction: "Communal registration, cantonal permits (SPOP), federal immigration and insurance law.",
      officialSources: [
        {
          name: "Canton of Vaud — Service de la population (SPOP)",
          url: "https://www.vd.ch/spop",
        },
        {
          name: "SEM — working in Switzerland (14-day rule, EU/EFTA and third countries)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — cantonal immigration and employment market authorities",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — residence permits: application and renewal",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "FOPH — requirement to take out health insurance",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "FOPH — average premiums by canton, 2026 and 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Register in the commune where you live. Renens, Prilly, Pully and Morges are separate communes, so a Lausanne postal area does not mean you register in Lausanne. Check opening hours, documents and fees on your commune's website before you go.",
      registrationOfficeName: "Contrôle des habitants de Lausanne",
      registrationOfficeAddress: "Rue du Port-Franc 18, 1002 Lausanne",
      registrationOfficeWebsite: "https://www.lausanne.ch",
      registrationDocs: [
        "Passport; EU/EFTA citizens can use a valid national identity card",
        "Rental contract or written housing confirmation",
        "Employment contract or your employer's written declaration of employment",
        "Non-EU/EFTA citizens: the permit approval or visa issued before entry",
        "Status S holders: your S permit (Ausweis S), or the document your municipality asks for",
        "Families: marriage certificate and children's birth certificates",
      ],
      permitLead:
        "EU/EFTA citizens need a job contract and apply for the permit at the commune where they register: up to one year of work leads to an L permit, more than one year to a B permit, and jobs under three months only have to be reported. For everyone else the Swiss employer applies first, to the cantonal employment authority DGEM. SEM then has to approve, and a visa may be needed before entry. SEM says to expect six to eight weeks, longer in complex cases.",
      healthPremium: "CHF 543.50 a month on average in 2027",
      healthSubsidyInfo:
        "The Vaud adult average rises from CHF 526.60 in 2026 to CHF 543.50 in 2027; young adults (19–25) pay CHF 382.10 on average and children CHF 146.30. That is above the Swiss average of CHF 487.60. Your own premium depends on your municipality, age, model and deductible, which ranges from CHF 300 to CHF 2,500. Compare offers on priminfo.ch, the federal calculator. To switch insurer for 1 January, your notice must reach the old one by 30 November. Each canton sets its own income limits for premium reductions; Priminfo links to the office in charge.",
      healthHospitalNote:
        "You have three months from taking up residence to insure yourself; cover and premiums run back to that day. After the deadline cover starts only when you sign up, and a surcharge applies. Ambulance: 144.",
      courses: [
        {
          name: "Ask the integration office first",
          description: "Cantons and larger cities have integration offices that know which French courses are subsidised. SEM keeps the contact list on its website (Ansprechstellen für Integration).",
        },
        {
          name: "Before you enrol",
          description: "Compare level, timetable, total price with materials, childcare and cancellation terms. Ask whether the course leads to a certificate that the migration office accepts.",
        },
      ],
      housingAvgRent: "Rent + additional charges + deposit",
      housingPortals: [
        "homegate.ch",
        "immoscout24.ch",
        "anibis.ch",
      ],
      housingAidInfo:
        "Rents change too quickly for a fixed figure to be useful, so check current listings for the size and area you need. Budget separately for net rent, additional charges, deposit and moving costs. A usual application contains salary statements, references and a debt-register extract.",
      faq: [
        {
          q: "Where do I register in Lausanne?",
          a: "At the Service du contrôle des habitants, Rue du Port-Franc 18, 1002 Lausanne, phone +41 21 315 31 33. The deadline is 14 days after arrival, and you have to register before you start work.",
        },
        {
          q: "What does SPOP do?",
          a: "SPOP is the cantonal population office at Avenue de Beaulieu 19 in Lausanne. It is Vaud's migration authority for residence permits. Your commune takes your registration; SPOP decides on the permit.",
        },
        {
          q: "When should I renew my permit?",
          a: "No earlier than three months and no later than two weeks before it expires. Whether you apply to the commune or directly to the canton depends on the canton; ch.ch shows the right address.",
        },
      ],
      blogLinks: [
        {
          href: "/en/blog/how-to-register-switzerland",
          label: "How to register in Switzerland as a foreigner",
        },
        {
          href: "/en/blog/moving-to-geneva-guide",
          label: "Moving to Geneva: housing, transport and living across the border",
        },
        {
          href: "/en/blog/swiss-tax-return-2026",
          label: "Swiss tax return: deadlines and withholding tax",
        },
      ],
      sectionRegistration: "First Steps After Arrival",
      sectionPermit: "Residence Permit",
      sectionHealth: "Health Insurance",
      sectionCourses: "French Language Courses",
      sectionHousing: "Finding Housing",
      sectionContacts: "Useful Contacts",
      sectionFaq: "Frequently Asked Questions",
      sectionOtherCantons: "Other Major Cantons",
      sectionOtherCantonsDesc: "Explore our newcomer guides for other Swiss cantons:",
      colOffice: "Office",
      colAddress: "Address",
      colPhone: "Phone",
      colWebsite: "Website",
      deadline: "Registration deadline: within 14 days of arrival and before you start work.",
      requiredDocs: "Documents to prepare (your registration office has the final list):",
      avgPremium: "Adults from 26, all deductibles and models (Federal Office of Public Health):",
      avgRent: "Your housing budget:",
    },
    uk: {
      metaTitle: "Переїзд до Лозанни (кантон Во) 2027: реєстрація, дозвіл",
      metaDescription:
        "Лозанна: реєстрація в Contrôle des habitants, Rue du Port-Franc 18, протягом 14 днів, дозволи через SPOP, статус S, медична страховка у 2027 році.",
      h1: "Переїзд до кантону Во й Лозанни: гід для новоприбулих",
      intro:
        "У кантоні Во ви реєструєтеся у своїй громаді, а рішення про дозволи ухвалює кантональна служба SPOP. У Лозанні реєстрацією займається Contrôle des habitants на Rue du Port-Franc 18. Установи працюють французькою.",
      summaryAnswer:
        "Зареєструйтеся у своїй громаді протягом 14 днів після прибуття і до початку роботи. У Лозанні це Contrôle des habitants, Rue du Port-Franc 18. За дозволи на проживання відповідає кантональна служба SPOP. Медичну страховку оформлюють протягом трьох місяців.",
      reviewedAt: "2026-12-26",
      appliesTo: "Люди, які переїжджають до Лозанни або іншої громади кантону Во.",
      jurisdiction:
        "Реєстрація в громаді, кантональні дозволи (SPOP), федеральне міграційне та страхове право.",
      officialSources: [
        {
          name: "Кантон Во — Service de la population (SPOP)",
          url: "https://www.vd.ch/spop",
        },
        {
          name: "Кантон Во — Україна, статус S",
          url: "https://www.vd.ch/toutes-les-actualites/ukraine-obtenir-le-statut-de-protection-s-senregistrer-dans-un-cfa-accueillir-une-personne-migrante-faire-du-benevolat-securite-de-la-population-etc/",
        },
        {
          name: "SEM — робота у Швейцарії (правило 14 днів, ЄС/ЄАВТ і треті країни)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — адреси кантональних міграційних і трудових служб",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — дозволи на проживання: заява і продовження",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "BAG — обов'язок оформити медичне страхування",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "BAG — середні премії за кантонами, 2026 і 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Реєструйтеся в громаді, де ви живете. Ренан, Прії, Пюї та Морж — окремі громади, тож мешканці передмість реєструються не в Лозанні. Години роботи, документи та збори перевірте на сайті своєї громади.",
      registrationOfficeName: "Contrôle des habitants de Lausanne",
      registrationOfficeAddress: "Rue du Port-Franc 18, 1002 Lausanne",
      registrationOfficeWebsite: "https://www.lausanne.ch",
      registrationDocs: [
        "Паспорт; громадяни ЄС/ЄАВТ можуть подати чинне посвідчення особи",
        "Договір оренди або письмове підтвердження житла",
        "Трудовий договір або письмове підтвердження роботодавця про роботу",
        "Громадяни країн поза ЄС/ЄАВТ: погодження дозволу або віза, отримані до в'їзду",
        "Для власників статусу S: посвідчення S (Ausweis S) або документ, який просить громада",
        "Для сімей: свідоцтво про шлюб і свідоцтва про народження дітей",
      ],
      permitLead:
        "Громадянам ЄС/ЄАВТ потрібен трудовий договір; заяву на дозвіл подають у громаді під час реєстрації. Для роботи до одного року видають дозвіл L, понад рік — дозвіл B, а роботу до трьох місяців достатньо повідомити онлайн. Для громадян інших країн спершу заяву подає швейцарський роботодавець — до кантональної служби зайнятості DGEM. Потім її погоджує SEM, і перед в'їздом може знадобитися віза. За даними SEM, розгляд зазвичай триває шість–вісім тижнів, у складних випадках довше.",
      permitStatusSNote:
        "Документ людини зі статусом S — посвідчення S (Ausweis S), а не N: посвідчення N отримують шукачі притулку. Федеральна рада продовжила статус S до 4 березня 2028 року. Актуальну інформацію для українців кантон публікує на vd.ch.",
      healthPremium: "У середньому 543,50 CHF/місяць у 2027 році",
      healthSubsidyInfo:
        "Середня премія дорослого в кантоні Во зростає з 526,60 CHF у 2026 році до 543,50 CHF у 2027 році; молоді дорослі (19–25 років) платять у середньому 382,10 CHF, діти — 146,30 CHF. Це вище за середній показник Швейцарії (487,60 CHF). Ваша премія залежить від громади, віку, моделі та франшизи (від 300 до 2500 CHF). Порівнюйте пропозиції на priminfo.ch. Щоб змінити страхову з 1 січня, лист про розірвання має надійти до неї не пізніше 30 листопада. Межі доходу для субсидії на премії встановлює кожен кантон; контакт потрібної служби є на Priminfo.",
      healthHospitalNote:
        "Застрахуватися потрібно протягом трьох місяців після переїзду; страхування і премії діють від дня поселення. Після цього строку захист починається лише з дня оформлення, і додається надбавка. Швидка допомога: 144.",
      courses: [
        {
          name: "Спершу запитайте в інтеграційній службі",
          description: "Кантони й великі міста мають інтеграційні служби, які знають, які курси французької субсидуються. Перелік контактів є на сайті SEM (Ansprechstellen für Integration).",
        },
        {
          name: "Перед записом на курс",
          description: "Порівняйте рівень, розклад, повну ціну з матеріалами, догляд за дітьми та умови скасування. Запитайте, чи дає курс сертифікат, який приймає міграційна служба.",
        },
      ],
      housingAvgRent: "Оренда + додаткові витрати + депозит",
      housingPortals: [
        "homegate.ch",
        "immoscout24.ch",
        "anibis.ch",
      ],
      housingAidInfo:
        "Ціни на оренду швидко змінюються, тому дивіться актуальні оголошення для потрібного розміру й району. Окремо порахуйте чисту оренду, додаткові витрати, депозит і переїзд. До заявки зазвичай додають довідки про зарплату, рекомендації та витяг із реєстру боргів.",
      faq: [
        {
          q: "Де зареєструватися в Лозанні?",
          a: "У Service du contrôle des habitants, Rue du Port-Franc 18, 1002 Lausanne, телефон +41 21 315 31 33. Строк — 14 днів після прибуття; зареєструватися потрібно до початку роботи.",
        },
        {
          q: "Чим займається SPOP?",
          a: "SPOP (Avenue de Beaulieu 19, Лозанна) — міграційна служба кантону Во, яка вирішує питання дозволів на проживання. Реєстрацію приймає громада, рішення про дозвіл ухвалює SPOP.",
        },
        {
          q: "Коли подавати заяву на продовження дозволу?",
          a: "Не раніше ніж за три місяці й не пізніше ніж за два тижні до закінчення строку. Куди подавати, до громади чи одразу до кантону, залежить від кантону: потрібну адресу показує ch.ch.",
        },
      ],
      blogLinks: [
        {
          href: "/uk/blog/status-s-shveytcariya-povnyy-gid",
          label: "Статус S у Швейцарії: Повний гід для українців",
        },
        {
          href: "/uk/blog/yak-zekonomyty-na-strakhovantsi-shveytcariya",
          label: "Як заощадити на медичному страхуванні у Швейцарії",
        },
        {
          href: "/uk/blog/poshuk-roboty-shveytcariya-2026",
          label: "Пошук роботи у Швейцарії 2026",
        },
      ],
      sectionRegistration: "Перші кроки після приїзду",
      sectionPermit: "Дозвіл на проживання",
      sectionHealth: "Медична страховка",
      sectionCourses: "Курси французької мови",
      sectionHousing: "Пошук житла",
      sectionContacts: "Корисні контакти",
      sectionFaq: "Часті запитання",
      sectionOtherCantons: "Інші великі кантони",
      sectionOtherCantonsDesc: "Перегляньте наші гіди для новоприбулих в інших кантонах:",
      colOffice: "Установа",
      colAddress: "Адреса",
      colPhone: "Телефон",
      colWebsite: "Сайт",
      deadline: "Строк реєстрації: протягом 14 днів після прибуття і до початку роботи.",
      requiredDocs: "Що підготувати (остаточний перелік дає ваша служба реєстрації):",
      avgPremium: "Дорослі від 26 років, усі франшизи й моделі (BAG):",
      avgRent: "Ваш бюджет на житло:",
    },
  },

  lucerne: {
    contacts: [
      {
        office: "Amt für Migration des Kantons Luzern",
        address: "Fruttstrasse 15, 6002 Luzern",
        phone: "+41 41 228 77 80",
        website: "http://www.migration.lu.ch/",
      },
      {
        office: "Einwohnerdienste Stadt Luzern",
        address: "—",
        phone: "—",
        website: "https://www.stadtluzern.ch",
      },
      {
        office: "WAS wira Luzern – Arbeitsbewilligungen",
        address: "Bürgenstrasse 12, 6002 Luzern",
        phone: "+41 41 209 14 45",
        website: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
      },
      {
        office: "Dienststelle Asyl- und Flüchtlingswesen (DAF) – Status S",
        address: "—",
        phone: "—",
        website: "https://daf.lu.ch/Ukraine_Informationen/",
      },
      {
        office: "Luzerner Kantonsspital (LUKS)",
        address: "—",
        phone: "—",
        website: "https://www.luks.ch",
      },
    ],
    en: {
      metaTitle: "Moving to Lucerne 2027: Registration, Permits & Contacts",
      metaDescription:
        "Moving to Lucerne? Register with your commune within 14 days. Permits: Amt für Migration, Fruttstrasse 15. Documents, health insurance costs for 2027 and Status S contacts.",
      h1: "Moving to Lucerne: Guide for Newcomers",
      intro:
        "In Canton Lucerne your commune registers you and the cantonal Amt für Migration at Fruttstrasse 15 handles residence permits. People with protection status S deal with a different cantonal office, the DAF.",
      summaryAnswer:
        "Register with your commune within 14 days of arriving and before you start work. Residence permits are the job of the Amt für Migration, Fruttstrasse 15, 6002 Luzern. For Status S questions the canton's DAF is the contact. Basic health insurance is due within three months.",
      reviewedAt: "2026-12-26",
      appliesTo: "People moving to the city of Lucerne or another commune in the canton.",
      jurisdiction: "Communal registration, cantonal permits, federal immigration and insurance law.",
      officialSources: [
        {
          name: "Canton Lucerne — Amt für Migration",
          url: "http://www.migration.lu.ch/",
        },
        {
          name: "Canton Lucerne — information on Ukraine and Status S",
          url: "https://daf.lu.ch/Ukraine_Informationen/",
        },
        {
          name: "SEM — working in Switzerland (14-day rule, EU/EFTA and third countries)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — cantonal immigration and employment market authorities",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — residence permits: application and renewal",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "FOPH — requirement to take out health insurance",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "FOPH — average premiums by canton, 2026 and 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Register in the commune where you live. If your address is in the city of Lucerne, use the city's website to find the counter, documents and fees. Kriens, Emmen, Horw, Ebikon and Meggen are separate communes with their own offices.",
      registrationOfficeName: "City of Lucerne residents' services",
      registrationOfficeAddress: "Current counter address and opening hours: see the city's website",
      registrationOfficeWebsite: "https://www.stadtluzern.ch",
      registrationDocs: [
        "Passport; EU/EFTA citizens can use a valid national identity card",
        "Rental contract or written housing confirmation",
        "Employment contract or your employer's written declaration of employment",
        "Non-EU/EFTA citizens: the permit approval or visa issued before entry",
        "Status S holders: your S permit (Ausweis S), or the document your municipality asks for",
        "Families: marriage certificate and children's birth certificates",
      ],
      permitLead:
        "EU/EFTA citizens need a job contract and apply for the permit at the commune where they register: up to one year of work leads to an L permit, more than one year to a B permit, and jobs under three months only have to be reported. For everyone else the Swiss employer applies first, to WAS wira Luzern. SEM then has to approve, and a visa may be needed before entry. SEM says to expect six to eight weeks, longer in complex cases.",
      healthPremium: "CHF 422.20 a month on average in 2027",
      healthSubsidyInfo:
        "The Canton Lucerne adult average rises from CHF 403.90 in 2026 to CHF 422.20 in 2027; young adults (19–25) pay CHF 284.50 on average and children CHF 109.10. That is below the Swiss average of CHF 487.60. Your own premium depends on your municipality, age, model and deductible, which ranges from CHF 300 to CHF 2,500. Compare offers on priminfo.ch, the federal calculator. To switch insurer for 1 January, your notice must reach the old one by 30 November. Each canton sets its own income limits for premium reductions; Priminfo links to the office in charge.",
      healthHospitalNote:
        "You have three months from taking up residence to insure yourself; cover and premiums run back to that day. After the deadline cover starts only when you sign up, and a surcharge applies. Ambulance: 144.",
      courses: [
        {
          name: "Ask the integration office first",
          description: "Cantons and larger cities have integration offices that know which German courses are subsidised. SEM keeps the contact list on its website (Ansprechstellen für Integration).",
        },
        {
          name: "Before you enrol",
          description: "Compare level, timetable, total price with materials, childcare and cancellation terms. Ask whether the course leads to a certificate that the migration office accepts.",
        },
      ],
      housingAvgRent: "Rent + additional charges + deposit",
      housingPortals: [
        "homegate.ch",
        "immoscout24.ch",
        "flatfox.ch",
        "comparis.ch/immobilien",
      ],
      housingAidInfo:
        "Rents change too quickly for a fixed figure to be useful, so check current listings for the size and area you need. Budget separately for net rent, additional charges, deposit and moving costs. A usual application contains salary statements, references and a debt-register extract.",
      faq: [
        {
          q: "Which office issues residence permits in Lucerne?",
          a: "The Amt für Migration des Kantons Luzern, Fruttstrasse 15, 6002 Luzern, phone +41 41 228 77 80. The DAF is responsible for asylum and refugee matters, not for ordinary work or family permits.",
        },
        {
          q: "Can I start work before I register?",
          a: "No. EU/EFTA citizens and citizens of other countries both have to register with the commune before the first working day, and at the latest 14 days after arrival.",
        },
        {
          q: "When should I renew my permit?",
          a: "No earlier than three months and no later than two weeks before it expires. Whether you apply to the commune or directly to the canton depends on the canton; ch.ch shows the right address.",
        },
      ],
      blogLinks: [
        {
          href: "/en/blog/how-to-register-switzerland",
          label: "How to Register in Switzerland as a Foreigner",
        },
        {
          href: "/en/blog/best-expat-apps-switzerland",
          label: "Best Apps for Expats in Switzerland (2026)",
        },
        {
          href: "/en/blog/swiss-tax-return-2026",
          label: "Swiss Tax Return 2026: Complete Guide for Expats",
        },
      ],
      sectionRegistration: "First Steps After Arrival",
      sectionPermit: "Residence Permit",
      sectionHealth: "Health Insurance",
      sectionCourses: "German Language Courses",
      sectionHousing: "Finding Housing",
      sectionContacts: "Useful Contacts",
      sectionFaq: "Frequently Asked Questions",
      sectionOtherCantons: "Other Major Cantons",
      sectionOtherCantonsDesc: "Explore our newcomer guides for other Swiss cantons:",
      colOffice: "Office",
      colAddress: "Address",
      colPhone: "Phone",
      colWebsite: "Website",
      deadline: "Registration deadline: within 14 days of arrival and before you start work.",
      requiredDocs: "Documents to prepare (your registration office has the final list):",
      avgPremium: "Adults from 26, all deductibles and models (Federal Office of Public Health):",
      avgRent: "Your housing budget:",
    },
    uk: {
      metaTitle: "Переїзд до Люцерна 2027: реєстрація, дозвіл, контакти",
      metaDescription:
        "Люцерн: реєстрація в громаді протягом 14 днів, дозволи — Amt für Migration, Fruttstrasse 15, статус S — DAF. Документи, медична страховка у 2027 році.",
      h1: "Переїзд до Люцерна: гід для новоприбулих",
      intro:
        "У кантоні Люцерн вас реєструє громада, а дозволи на проживання веде кантональне Amt für Migration на Fruttstrasse 15. Люди зі статусом S звертаються до іншої кантональної служби — DAF.",
      summaryAnswer:
        "Зареєструйтеся у своїй громаді протягом 14 днів після прибуття і до початку роботи. Дозволи на проживання оформлює Amt für Migration, Fruttstrasse 15, 6002 Luzern. Щодо статусу S звертайтеся до кантональної служби DAF. Медичну страховку оформлюють протягом трьох місяців.",
      reviewedAt: "2026-12-26",
      appliesTo: "Люди, які переїжджають до міста Люцерн або іншої громади кантону.",
      jurisdiction: "Реєстрація в громаді, кантональні дозволи, федеральне міграційне та страхове право.",
      officialSources: [
        {
          name: "Кантон Люцерн — Amt für Migration",
          url: "http://www.migration.lu.ch/",
        },
        {
          name: "Кантон Люцерн — інформація про Україну і статус S",
          url: "https://daf.lu.ch/Ukraine_Informationen/",
        },
        {
          name: "SEM — робота у Швейцарії (правило 14 днів, ЄС/ЄАВТ і треті країни)",
          url: "https://www.sem.admin.ch/en/working-in-switzerlan",
        },
        {
          name: "SEM — адреси кантональних міграційних і трудових служб",
          url: "https://www.sem.admin.ch/en/cantonal-immigration-and-employment-market-authorities",
        },
        {
          name: "ch.ch — дозволи на проживання: заява і продовження",
          url: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/",
        },
        {
          name: "BAG — обов'язок оформити медичне страхування",
          url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
        },
        {
          name: "BAG — середні премії за кантонами, 2026 і 2027 (PDF)",
          url: "https://www.bag.admin.ch/dam/fr/sd-web/J6IJ1GWn3TP9/kantonale%20monatliche%20mittlere%20Pr%C3%A4mie%20pro%20Altersklasse_PG2027.pdf",
        },
      ],
      registrationLead:
        "Реєструйтеся в громаді, де ви живете. Якщо ваша адреса в місті Люцерн, адресу служби, документи та збори знайдете на сайті міста. Крієнс, Еммен, Горв, Ебікон і Мегген — окремі громади з власними службами.",
      registrationOfficeName: "Служба реєстрації міста Люцерн (Einwohnerdienste)",
      registrationOfficeAddress: "Актуальна адреса й години роботи: на сайті міста",
      registrationOfficeWebsite: "https://www.stadtluzern.ch",
      registrationDocs: [
        "Паспорт; громадяни ЄС/ЄАВТ можуть подати чинне посвідчення особи",
        "Договір оренди або письмове підтвердження житла",
        "Трудовий договір або письмове підтвердження роботодавця про роботу",
        "Громадяни країн поза ЄС/ЄАВТ: погодження дозволу або віза, отримані до в'їзду",
        "Для власників статусу S: посвідчення S (Ausweis S) або документ, який просить громада",
        "Для сімей: свідоцтво про шлюб і свідоцтва про народження дітей",
      ],
      permitLead:
        "Громадянам ЄС/ЄАВТ потрібен трудовий договір; заяву на дозвіл подають у громаді під час реєстрації. Для роботи до одного року видають дозвіл L, понад рік — дозвіл B, а роботу до трьох місяців достатньо повідомити онлайн. Для громадян інших країн спершу заяву подає швейцарський роботодавець — до служби WAS wira Luzern. Потім її погоджує SEM, і перед в'їздом може знадобитися віза. За даними SEM, розгляд зазвичай триває шість–вісім тижнів, у складних випадках довше.",
      permitStatusSNote:
        "Документ людини зі статусом S — посвідчення S (Ausweis S), а не N: посвідчення N отримують шукачі притулку. Федеральна рада продовжила статус S до 4 березня 2028 року. У кантоні Люцерн інформацію щодо статусу S надає DAF (Dienststelle Asyl- und Flüchtlingswesen).",
      healthPremium: "У середньому 422,20 CHF/місяць у 2027 році",
      healthSubsidyInfo:
        "Середня премія дорослого в кантоні Люцерн зростає з 403,90 CHF у 2026 році до 422,20 CHF у 2027 році; молоді дорослі (19–25 років) платять у середньому 284,50 CHF, діти — 109,10 CHF. Це нижче за середній показник Швейцарії (487,60 CHF). Ваша премія залежить від громади, віку, моделі та франшизи (від 300 до 2500 CHF). Порівнюйте пропозиції на priminfo.ch. Щоб змінити страхову з 1 січня, лист про розірвання має надійти до неї не пізніше 30 листопада. Межі доходу для субсидії на премії встановлює кожен кантон; контакт потрібної служби є на Priminfo.",
      healthHospitalNote:
        "Застрахуватися потрібно протягом трьох місяців після переїзду; страхування і премії діють від дня поселення. Після цього строку захист починається лише з дня оформлення, і додається надбавка. Швидка допомога: 144.",
      courses: [
        {
          name: "Спершу запитайте в інтеграційній службі",
          description: "Кантони й великі міста мають інтеграційні служби, які знають, які курси німецької субсидуються. Перелік контактів є на сайті SEM (Ansprechstellen für Integration).",
        },
        {
          name: "Перед записом на курс",
          description: "Порівняйте рівень, розклад, повну ціну з матеріалами, догляд за дітьми та умови скасування. Запитайте, чи дає курс сертифікат, який приймає міграційна служба.",
        },
      ],
      housingAvgRent: "Оренда + додаткові витрати + депозит",
      housingPortals: [
        "homegate.ch",
        "immoscout24.ch",
        "flatfox.ch",
        "comparis.ch/immobilien",
      ],
      housingAidInfo:
        "Ціни на оренду швидко змінюються, тому дивіться актуальні оголошення для потрібного розміру й району. Окремо порахуйте чисту оренду, додаткові витрати, депозит і переїзд. До заявки зазвичай додають довідки про зарплату, рекомендації та витяг із реєстру боргів.",
      faq: [
        {
          q: "Яка служба видає дозволи на проживання в Люцерні?",
          a: "Amt für Migration des Kantons Luzern, Fruttstrasse 15, 6002 Luzern, телефон +41 41 228 77 80. DAF займається притулком і статусом S, а не звичайними робочими чи сімейними дозволами.",
        },
        {
          q: "Чи можна почати роботу до реєстрації?",
          a: "Ні. І громадяни ЄС/ЄАВТ, і громадяни інших країн спершу реєструються в громаді, не пізніше ніж через 14 днів після прибуття.",
        },
        {
          q: "Коли подавати заяву на продовження дозволу?",
          a: "Не раніше ніж за три місяці й не пізніше ніж за два тижні до закінчення строку. Куди подавати, до громади чи одразу до кантону, залежить від кантону: потрібну адресу показує ch.ch.",
        },
      ],
      blogLinks: [
        {
          href: "/uk/blog/status-s-shveytcariya-povnyy-gid",
          label: "Статус S у Швейцарії: Повний гід для українців",
        },
        {
          href: "/uk/blog/yak-zareyestruvatysya-v-shveytcariyi",
          label: "Як зареєструватися у Швейцарії",
        },
        {
          href: "/uk/blog/vartist-zhyttya-u-shveytcariyi",
          label: "Вартість життя у Швейцарії",
        },
      ],
      sectionRegistration: "Перші кроки після приїзду",
      sectionPermit: "Дозвіл на проживання",
      sectionHealth: "Медична страховка",
      sectionCourses: "Мовні курси",
      sectionHousing: "Пошук житла",
      sectionContacts: "Корисні контакти",
      sectionFaq: "Часті запитання",
      sectionOtherCantons: "Інші великі кантони",
      sectionOtherCantonsDesc: "Перегляньте наші гіди для новоприбулих в інших кантонах:",
      colOffice: "Установа",
      colAddress: "Адреса",
      colPhone: "Телефон",
      colWebsite: "Сайт",
      deadline: "Строк реєстрації: протягом 14 днів після прибуття і до початку роботи.",
      requiredDocs: "Що підготувати (остаточний перелік дає ваша служба реєстрації):",
      avgPremium: "Дорослі від 26 років, усі франшизи й моделі (BAG):",
      avgRent: "Ваш бюджет на житло:",
    },
  },
};

// Slugs of the 6 priority cantons for cross-linking
export const PRIORITY_CANTON_SLUGS = ["zurich", "geneva", "basel-stadt", "bern", "vaud", "lucerne"] as const;

// Human-readable names per locale for cross-link labels
export const PRIORITY_CANTON_NAMES: Record<string, { en: string; uk: string; de: string }> = {
  zurich: { en: "Zurich", uk: "Цюрих", de: "Zürich" },
  geneva: { en: "Geneva", uk: "Женева", de: "Genf" },
  "basel-stadt": { en: "Basel", uk: "Базель", de: "Basel" },
  bern: { en: "Bern", uk: "Берн", de: "Bern" },
  vaud: { en: "Vaud", uk: "Во", de: "Waadt" },
  lucerne: { en: "Lucerne", uk: "Люцерн", de: "Luzern" },
};
