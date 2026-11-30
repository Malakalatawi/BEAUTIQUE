// BEAUTIQUE SERVICE MENU

const menuData = {
  "Nails": [
    ["Classic Manicure","80 SR"],
    ["Classic Pedicure","90 SR"],
    ["Pedicure (Dry Skin)","150 SR"],
    ["Mani / Pedi","170 SR"],
    ["Mani / Pedi (VIP)","350 SR"],
    ["Manicure (VIP)","150 SR"],
    ["Pedicure (VIP)","200 SR"],
    ["Polish","20 SR"],
    ["Gel Polish","60 SR"],
    ["Gel Remover","120 SR"],
    ["French Nail","40 SR"],
    ["Acrylic","450 SR"],
    ["Refill Acrylic","200 SR"],
    ["Remove Acrylic","200 SR"],
    ["Nails Extension","150 SR"],
    ["Stickers","10 SR"],
    ["Nail Art (Starting)","15 SR"],
    ["Chrome (Full Hand)","60 SR"]
  ],

  "Hair": [
    ["Bangs Cut","30 SR"],
    ["Hair Ends Cut","45 SR"],
    ["Style Cut (Starting)","100 SR"],
    ["Short Cut","150 SR"],
    ["Classic Blowdry (Starting)","60 SR"],
    ["Volume Blowdry (Starting)","120 SR"],
    ["Wavy Hair (Starting)","100 SR"],
    ["Retro Hair (Starting)","150 SR"],
    ["Hair Style (Starting)","200 SR"],
    ["Hair Test","30 SR"],
    ["Roots Dye (Starting)","150 SR"],
    ["One Color Dye (Starting)","250 SR"],
    ["Highlight / Lowlight (Starting)","300 SR"],
    ["Ransaj Dye (Starting)","150 SR"],
    ["Contour","150 SR"],
    ["Color Correction (Starting)","100 SR"]
  ],

  "Hair Treatments": [
    ["Hair Wash","30 SR"],
    ["Colored Hair Wash","35 SR"],
    ["Protein Hair Wash","35 SR"],
    ["Kerastase Wash","45 SR"],
    ["Collagen Hair Mask","85 SR"],
    ["Sider or Hennah","95 SR"],
    ["Olaplex Treatment","150–250 SR"],
    ["Trendy Treatment","250–350 SR"],
    ["K18 Treatment","250–350 SR"],
    ["Nano Protein Silk Hair","600–1,500 SR"],
    ["Scalp Detox","250 SR"]
  ],

  "Kids": [
    ["Classic Manicure","35 SR"],
    ["Classic Pedicure","35 SR"],
    ["Polish","10 SR"],
    ["Nail Stickers","5 SR"],
    ["Hair End Cut","30 SR"],
    ["Style Cut","50 SR"],
    ["Classic Blowdry","50 SR"],
    ["Wavy","80 SR"],
    ["Hair Style / Braiding","100 SR"],
    ["Hair Wash","25 SR"]
  ],

  "Massage": [
    ["Neck & Shoulder Massage · 30 min","150 SR"],
    ["Deep Foot Massage · 30 min","115 SR"],
    ["Swedish Massage","250 SR"],
    ["Ventosa Massage","250 SR"],
    ["Pregnancy Massage","250 SR"],
    ["Hot Stone Massage","300 SR"],
    ["Thai Herbal Massage","350 SR"],
    ["Wood Therapy Massage","400 SR"],
    ["Therapeutic Massage · 90+ min","450 SR"]
  ],

  "Moroccan Bath": [
    ["Musk & Rose Moroccan Bath","350 SR"],
    ["Nelah Moroccan Bath","250 SR"],
    ["Herbals Bath","250 SR"],
    ["Bride VIP Bath · hair mask + blowdry","450 SR"],
    ["Moroccan Loofah","50 SR"]
  ],

  "Lashes & Brows": [
    ["Cat Eye Lashes","280 SR"],
    ["Classic Lashes","350 SR"],
    ["Hybrid Lashes (Kyile)","400 SR"],
    ["Volume Lashes","500 SR"],
    ["Lash Removal","60 SR"],
    ["Eyebrow Threads","60 SR"],
    ["Eyebrow Threads & Colored","80 SR"],
    ["Bleached & Colored","80 SR"]
  ],

  "Wax": [
    ["Upper Lip Wax","30 SR"],
    ["Full Face Wax","80 SR"],
    ["Tummy Wax","50 SR"],
    ["Back Wax","50 SR"],
    ["Under Arm Wax","50 SR"],
    ["Full Arms Wax","100 SR"],
    ["Full Legs Wax","120 SR"],
    ["Half Arm Wax","50 SR"],
    ["Half Leg Wax","60 SR"],
    ["Bikini Wax","100 SR"],
    ["Full Body Wax","350 SR"]
  ],

  "Gym": [
    ["1 Month Membership","350 SR"],
    ["3 Months · 60 min massage + 20 stop days","950 SR"],
    ["6 Months · 60 min massage + private locker + 40 stop days","1,900 SR"],
    ["Locker Rental · 1 month","50 SR"],
    ["Yoga Class","90 SR"],
    ["1 Month Yoga · 2 classes/week","360 SR"],
    ["Personal Training","500 SR"],
    ["Diet Plans","100 SR"]
  ],

  "Gift Cards": [
    ["Gift Card + Welcoming Treat","35 SR"],
    ["Birthday Package","45 SR"],
    ["Bride Package","45 SR"],
    ["Graduation Package","45 SR"]
  ]
};


// ELEMENTS

const tabs = document.getElementById("serviceTabs");
const grid = document.getElementById("serviceGrid");
const bookingCategory = document.getElementById("bookingCategory");
const languageOverlay = document.getElementById("languageOverlay");
const languageSwitch = document.getElementById("languageSwitch");

let language = localStorage.getItem("beautiqueLanguage") || "en";
let selectedCategory = "Nails";


// CATEGORY TRANSLATIONS

const categoryArabic = {
  "Nails": "الأظافر",
  "Hair": "الشعر",
  "Hair Treatments": "علاجات الشعر",
  "Kids": "الأطفال",
  "Massage": "المساج",
  "Moroccan Bath": "الحمام المغربي",
  "Lashes & Brows": "الرموش والحواجب",
  "Wax": "الشمع",
  "Gym": "النادي الرياضي",
  "Gift Cards": "بطاقات الهدايا"
};


// SERVICE TRANSLATIONS

const serviceArabic = {
  "Classic Manicure": "مانيكير كلاسيكي",
  "Classic Pedicure": "باديكير كلاسيكي",
  "Pedicure (Dry Skin)": "باديكير للبشرة الجافة",
  "Mani / Pedi": "مانيكير وباديكير",
  "Mani / Pedi (VIP)": "مانيكير وباديكير VIP",
  "Manicure (VIP)": "مانيكير VIP",
  "Pedicure (VIP)": "باديكير VIP",
  "Polish": "طلاء الأظافر",
  "Gel Polish": "طلاء جل",
  "Gel Remover": "إزالة الجل",
  "French Nail": "فرنش للأظافر",
  "Acrylic": "أكريليك",
  "Refill Acrylic": "تعبئة أكريليك",
  "Remove Acrylic": "إزالة الأكريليك",
  "Nails Extension": "إطالة الأظافر",
  "Stickers": "ملصقات الأظافر",
  "Nail Art (Starting)": "فن الأظافر (ابتداءً)",
  "Chrome (Full Hand)": "كروم لليدين",

  "Bangs Cut": "قص الغرة",
  "Hair Ends Cut": "قص أطراف الشعر",
  "Style Cut (Starting)": "قص وتصفيف (ابتداءً)",
  "Short Cut": "قص قصير",
  "Classic Blowdry (Starting)": "استشوار كلاسيكي (ابتداءً)",
  "Volume Blowdry (Starting)": "استشوار حجم (ابتداءً)",
  "Wavy Hair (Starting)": "تمويج الشعر (ابتداءً)",
  "Retro Hair (Starting)": "تسريحة ريترو (ابتداءً)",
  "Hair Style (Starting)": "تسريحة شعر (ابتداءً)",
  "Hair Test": "اختبار الشعر",
  "Roots Dye (Starting)": "صبغ الجذور (ابتداءً)",
  "One Color Dye (Starting)": "صبغة لون واحد (ابتداءً)",
  "Highlight / Lowlight (Starting)": "هايلايت / لولايت (ابتداءً)",
  "Ransaj Dye (Starting)": "صبغة رنساج (ابتداءً)",
  "Contour": "كونتور الشعر",
  "Color Correction (Starting)": "تصحيح لون الشعر (ابتداءً)",

  "Hair Wash": "غسيل الشعر",
  "Colored Hair Wash": "غسيل الشعر المصبوغ",
  "Protein Hair Wash": "غسيل بروتين",
  "Kerastase Wash": "غسيل كيراستاس",
  "Collagen Hair Mask": "ماسك كولاجين للشعر",
  "Sider or Hennah": "سدر أو حناء",
  "Olaplex Treatment": "علاج أولابلكس",
  "Trendy Treatment": "علاج ترندي",
  "K18 Treatment": "علاج K18",
  "Nano Protein Silk Hair": "بروتين نانو للشعر",
  "Scalp Detox": "تنظيف فروة الرأس",

  "Neck & Shoulder Massage · 30 min": "مساج الرقبة والكتفين · ٣٠ دقيقة",
  "Deep Foot Massage · 30 min": "مساج عميق للقدم · ٣٠ دقيقة",
  "Swedish Massage": "مساج سويدي",
  "Ventosa Massage": "مساج كاسات الهواء",
  "Pregnancy Massage": "مساج الحمل",
  "Hot Stone Massage": "مساج الحجر الساخن",
  "Thai Herbal Massage": "مساج الأعشاب التايلندي",
  "Wood Therapy Massage": "مساج العلاج بالخشب",
  "Therapeutic Massage · 90+ min": "مساج علاجي · ٩٠ دقيقة أو أكثر",

  "Musk & Rose Moroccan Bath": "حمام مغربي بالمسك والورد",
  "Nelah Moroccan Bath": "حمام مغربي نيلة",
  "Herbals Bath": "حمام بالأعشاب",
  "Bride VIP Bath · hair mask + blowdry": "حمام العروس VIP · ماسك واستشوار",
  "Moroccan Loofah": "ليفة مغربية",

  "Cat Eye Lashes": "رموش كات آي",
  "Classic Lashes": "رموش كلاسيكية",
  "Hybrid Lashes (Kyile)": "رموش هايبرد",
  "Volume Lashes": "رموش فوليوم",
  "Lash Removal": "إزالة الرموش",
  "Eyebrow Threads": "تشذيب الحواجب بالخيط",
  "Eyebrow Threads & Colored": "تشذيب وتلوين الحواجب",
  "Bleached & Colored": "تفتيح وتلوين",

  "Upper Lip Wax": "شمع الشفة العليا",
  "Full Face Wax": "شمع الوجه كامل",
  "Tummy Wax": "شمع البطن",
  "Back Wax": "شمع الظهر",
  "Under Arm Wax": "شمع الإبط",
  "Full Arms Wax": "شمع اليدين كامل",
  "Full Legs Wax": "شمع الساقين كامل",
  "Half Arm Wax": "شمع نصف اليد",
  "Half Leg Wax": "شمع نصف الساق",
  "Bikini Wax": "شمع البكيني",
  "Full Body Wax": "شمع الجسم كامل",

  "1 Month Membership": "اشتراك شهر",
  "3 Months · 60 min massage + 20 stop days": "٣ أشهر · مساج ٦٠ دقيقة + ٢٠ يوم توقف",
  "6 Months · 60 min massage + private locker + 40 stop days": "٦ أشهر · مساج ٦٠ دقيقة + خزانة خاصة + ٤٠ يوم توقف",
  "Locker Rental · 1 month": "إيجار خزانة · شهر",
  "Yoga Class": "حصة يوغا",
  "1 Month Yoga · 2 classes/week": "يوغا شهر · حصتان أسبوعياً",
  "Personal Training": "تدريب شخصي",
  "Diet Plans": "خطط غذائية",

  "Gift Card + Welcoming Treat": "بطاقة هدية مع ضيافة",
  "Birthday Package": "باقة عيد الميلاد",
  "Bride Package": "باقة العروس",
  "Graduation Package": "باقة التخرج",

  "Classic Blowdry": "استشوار كلاسيكي",
  "Wavy": "ويفي",
  "Hair Style / Braiding": "تسريحة شعر / ضفائر"
};


// WEBSITE TRANSLATIONS

const translations = {

  announcement: "لحظة لكِ. طقوس من الجمال. ✦",

  nav: [
    "قصتنا",
    "خدماتنا",
    "التجربة",
    "بطاقات الهدايا",
    "احجزي موعدك"
  ],

  heroEyebrow: "الجمال · العافية · أنتِ",
  heroTitle: "حيث يصبح الجمال<br><em>طقساً من العناية.</em>",
  heroCopy: "تجربة راقية تمنحكِ لحظات من الراحة والتجدد لتخرجي بإشراقة.",
  heroButton: "اكتشفي خدماتنا",
  heroLink: "احجزي لحظتكِ ↗",
  heroSide: "ملاذكِ للعناية بنفسك",

  introLabel: "فلسفتنا",
  introEyebrow: "أهلاً بكِ في بيوتيك",
  introTitle: "الجمال أكثر من<br>مجرد <em>مظهر.</em>",
  introCopy: "اكتشفي عالمًا من الجمال والعناية. من مانيكير مثالي إلى طقوس سبا مريحة وتجارب مليئة بالحيوية، صُممت كل التفاصيل من أجلكِ.",
  introLink: "اكتشفي بيوتيك ↗",

  menuEyebrow: "قائمة بيوتيك",
  servicesTitle: "خدماتنا",
  sectionNote: "اكتشفي علاجاتنا وطقوسنا<br>ولحظاتنا الفاخرة.",
  priceNote: "الأسعار بالريال السعودي. قد تختلف الخدمات التي تبدأ بأسعار معينة حسب طول الشعر أو الأسلوب أو متطلبات العلاج.",

  featureEyebrow: "تجربة بيوتيك",
  featureTitle: "قليل من الفخامة.<br><em>الكثير منكِ.</em>",
  featureCopy: "إضاءة ناعمة وتفاصيل مدروسة وقائمة خدمات تجعل كل زيارة لحظة تجدد. تعالي للعناية، واستمتعي بالشعور.",
  featureLink: "خططي لزيارتك",

  giftEyebrow: "قدّمي هدية من الجمال",
  giftTitle: "هدايا مميزة.<br><em>لحظات جميلة.</em>",
  giftCopy: "احتفلي بأعياد الميلاد أو العرائس أو التخرج أو ببساطة بشخص يستحق بعض العناية.",
  giftFoot: "يرجى ترتيب طلبات الكيك أو الزهور قبل ٢٤ ساعة على الأقل.",

  bookingEyebrow: "لحظتك تبدأ هنا",
  bookingTitle: "امنحي نفسكِ<br><em>وقتاً.</em>",
  bookingCopy: "أرسلي لنا الخدمة والوقت المناسب لكِ، وسيقوم فريقنا بتأكيد تفاصيل موعدك.",
  bookingDetail: "اختاري خدمتكِ<br>حددي التاريخ المناسب<br>وسنتواصل لتأكيد الموعد",

  labels: [
    "الاسم",
    "رقم الهاتف",
    "نوع الخدمة",
    "التاريخ المفضل",
    "الوقت المفضل",
    "هل لديكِ أي ملاحظات؟"
  ],

  placeholders: [
    "الاسم الكامل",
    "+966 ...",
    "ملاحظات اختيارية"
  ],

  times: [
    "اختاري الوقت",
    "الصباح",
    "بعد الظهر",
    "المساء"
  ],

  submit: "طلب حجز موعد ↗",

  disclaimer: "نموذج تجريبي: يجب ربط النموذج بنظام الحجز أو واتساب أو البريد الإلكتروني لاستقبال الطلبات.",

  footerLinks: [
    "العودة للأعلى ↑",
    "خدماتنا",
    "المواعيد"
  ],

  footerTagline: "الجمال. العافية. لحظة لكِ.",

  giftNames: [
    "بطاقة هدية مع ضيافة",
    "باقة عيد الميلاد",
    "باقة العروس",
    "باقة التخرج"
  ],

  giftLabels: [
    "هدية ٠١",
    "احتفال ٠٢",
    "عروس ٠٣",
    "إنجاز ٠٤"
  ]
};


// CREATE SERVICES

function renderServices(category) {

    selectedCategory = category;
    grid.innerHTML = "";

    menuData[category].forEach(([name, price]) => {

        const card = document.createElement("article");
        card.className = "service-card reveal";

        const translated =
            language === "ar"
            ? (serviceArabic[name] || name)
            : name;

        card.innerHTML = `
            <div>
                <h3>${translated}</h3>
            </div>

            <div class="service-price">
                ${price}
            </div>
        `;

        grid.appendChild(card);
    });

    document.querySelectorAll(".service-tab").forEach(tab => {

        tab.classList.toggle(
            "active",
            tab.dataset.category === category
        );

        tab.setAttribute(
            "aria-selected",
            tab.dataset.category === category ? "true" : "false"
        );

        tab.textContent =
            language === "ar"
            ? (categoryArabic[tab.dataset.category] || tab.dataset.category)
            : tab.dataset.category;

    });

    observeReveals();
}


// CREATE CATEGORY BUTTONS

Object.keys(menuData).forEach((category, index) => {

    const button = document.createElement("button");

    button.className = "service-tab";
    button.type = "button";
    button.dataset.category = category;

    button.textContent = category;

    button.addEventListener("click", () => {
        renderServices(category);
    });

    tabs.appendChild(button);

    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    bookingCategory.appendChild(option);

});


// LANGUAGE SWITCHING

function applyLanguage(lang) {

    language = lang;

    const ar = lang === "ar";

    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";

    document.body.classList.toggle("arabic", ar);


    // ENGLISH

    if (!ar) {

        document.querySelector(".announcement").innerHTML =
            'A moment for yourself. A ritual of beauty. <span>✦</span>';

        const links = document.querySelectorAll(".navigation a");

        [
            "Our Story",
            "Services",
            "The Experience",
            "Gift Cards",
            "Book an Appointment"
        ].forEach((text, index) => {
            links[index].textContent = text;
        });


        document.querySelector(".hero .eyebrow").textContent =
            "BEAUTY · WELLNESS · YOU";

        document.querySelector(".hero h1").innerHTML =
            "Where beauty<br><em>becomes a ritual.</em>";

        document.querySelector(".hero-copy").textContent =
            "An elevated escape designed to help you slow down, feel renewed and leave glowing.";

        document.querySelector(".hero-actions .button").textContent =
            "Explore our services";

        document.querySelector(".hero-actions .text-link").textContent =
            "Reserve your moment ↗";

        document.querySelector(".hero-side-note").textContent =
            "YOUR SANCTUARY FOR SELF-CARE";


        document.querySelector(".intro-label").innerHTML =
            "<span>01</span> OUR PHILOSOPHY";

        document.querySelector(".intro-main .eyebrow").textContent =
            "WELCOME TO BEAUTIQUE";

        document.querySelector(".intro-main h2").innerHTML =
            "Beauty is more than<br>what you <em>see.</em>";

        document.querySelector(".intro-copy p").textContent =
            "Discover a considered world of beauty and wellbeing. From the finishing touch of a perfect manicure to restorative spa rituals and energising movement, every detail is designed around you.";

        document.querySelector(".intro-copy a").textContent =
            "Discover Beautique ↗";


        document.querySelector(".section-heading .eyebrow").textContent =
            "THE BEAUTIQUE MENU";

        document.querySelector(".section-heading h2").innerHTML =
            "Our <em>services</em>";

        document.querySelector(".section-note").innerHTML =
            "Explore our treatments, rituals<br>and little moments of luxury.";

        document.querySelector(".price-note").textContent =
            "Prices shown in Saudi Riyals (SR). Services marked ‘from’ may vary according to hair length, style or treatment requirements.";


        document.querySelector(".feature-panel .eyebrow").textContent =
            "THE BEAUTIQUE EXPERIENCE";

        document.querySelector(".feature-panel h2").innerHTML =
            "A little luxury.<br><em>A lot of you.</em>";

        document.querySelector(".feature-panel p:not(.eyebrow)").textContent =
            "Soft lighting, thoughtful details, and a menu created to make every visit feel like a reset. Come for a treatment. Stay for the feeling.";

        document.querySelector(".feature-panel a").textContent =
            "Plan your visit";


        document.querySelector(".gift .eyebrow").textContent =
            "GIVE THE GIFT OF BEAUTY";

        document.querySelector(".gift h2").innerHTML =
            "Thoughtful gifts.<br><em>Beautiful moments.</em>";

        document.querySelector(".gift-copy>p:not(.eyebrow)").textContent =
            "Celebrate birthdays, brides, graduations or simply someone who deserves a little care.";

        document.querySelector(".gift-footnote").textContent =
            "Cake or flower orders should be arranged at least 24 hours in advance.";


        document.querySelector(".booking-intro .eyebrow").textContent =
            "YOUR MOMENT STARTS HERE";

        document.querySelector(".booking h2").innerHTML =
            "Make time for<br><em>yourself.</em>";

        document.querySelector(".booking-intro>p:not(.eyebrow)").textContent =
            "Send us your preferred treatment and time. Our team can confirm your appointment details.";

        document.querySelector(".booking-detail p").innerHTML =
            "Choose your treatment<br>Tell us your preferred date<br>We'll get back to you to confirm";


        setFormEnglish();

        document.querySelector(".booking-form button").textContent =
            "Request an appointment ↗";

        document.querySelector(".form-disclaimer").textContent =
            "Demo form: connect this form to the salon's booking system, WhatsApp or email to receive real requests.";


        document.querySelectorAll(".gift-card h3").forEach((heading, index) => {

            heading.textContent = [
                "Gift Card + Welcoming Treat",
                "Birthday Package",
                "Bride Package",
                "Graduation Package"
            ][index];

        });

        document.querySelectorAll(".gift-card span").forEach((span, index) => {

            span.textContent = [
                "01 / GIFT",
                "02 / CELEBRATION",
                "03 / BRIDAL",
                "04 / ACHIEVEMENT"
            ][index];

        });


        const footerLinks = document.querySelectorAll(".footer-links a");

        [
            "Back to top ↑",
            "Services",
            "Appointments"
        ].forEach((text, index) => {
            footerLinks[index].textContent = text;
        });

        document.querySelector(".footer>p").textContent =
            "Beauty. Wellness. A moment for you.";

        document.querySelectorAll(".brand-name small").forEach(element => {
            element.textContent = "NAIL · HAIR · SPA · GYM";
        });

        languageSwitch.textContent = "🇸🇦 العربية";

    }


    // ARABIC

    else {

        document.querySelector(".announcement").textContent =
            translations.announcement;

        const links = document.querySelectorAll(".navigation a");

        translations.nav.forEach((text, index) => {
            links[index].textContent = text;
        });


        document.querySelector(".hero .eyebrow").textContent =
            translations.heroEyebrow;

        document.querySelector(".hero h1").innerHTML =
            translations.heroTitle;

        document.querySelector(".hero-copy").textContent =
            translations.heroCopy;

        document.querySelector(".hero-actions .button").textContent =
            translations.heroButton;

        document.querySelector(".hero-actions .text-link").textContent =
            translations.heroLink;

        document.querySelector(".hero-side-note").textContent =
            translations.heroSide;


        document.querySelector(".intro-label").innerHTML =
            "<span>01</span> " + translations.introLabel;

        document.querySelector(".intro-main .eyebrow").textContent =
            translations.introEyebrow;

        document.querySelector(".intro-main h2").innerHTML =
            translations.introTitle;

        document.querySelector(".intro-copy p").textContent =
            translations.introCopy;

        document.querySelector(".intro-copy a").textContent =
            translations.introLink;


        document.querySelector(".section-heading .eyebrow").textContent =
            translations.menuEyebrow;

        document.querySelector(".section-heading h2").innerHTML =
            translations.servicesTitle;

        document.querySelector(".section-note").innerHTML =
            translations.sectionNote;

        document.querySelector(".price-note").textContent =
            translations.priceNote;


        document.querySelector(".feature-panel .eyebrow").textContent =
            translations.featureEyebrow;

        document.querySelector(".feature-panel h2").innerHTML =
            translations.featureTitle;

        document.querySelector(".feature-panel p:not(.eyebrow)").textContent =
            translations.featureCopy;

        document.querySelector(".feature-panel a").textContent =
            translations.featureLink;


        document.querySelector(".gift .eyebrow").textContent =
            translations.giftEyebrow;

        document.querySelector(".gift h2").innerHTML =
            translations.giftTitle;

        document.querySelector(".gift-copy>p:not(.eyebrow)").textContent =
            translations.giftCopy;

        document.querySelector(".gift-footnote").textContent =
            translations.giftFoot;


        document.querySelectorAll(".gift-card h3").forEach((heading, index) => {
            heading.textContent = translations.giftNames[index];
        });

        document.querySelectorAll(".gift-card span").forEach((span, index) => {
            span.textContent = translations.giftLabels[index];
        });


        document.querySelector(".booking-intro .eyebrow").textContent =
            translations.bookingEyebrow;

        document.querySelector(".booking h2").innerHTML =
            translations.bookingTitle;

        document.querySelector(".booking-intro>p:not(.eyebrow)").textContent =
            translations.bookingCopy;

        document.querySelector(".booking-detail p").innerHTML =
            translations.bookingDetail;


        setFormArabic();

        document.querySelector(".booking-form button").textContent =
            translations.submit;

        document.querySelector(".form-disclaimer").textContent =
            translations.disclaimer;


        const footerLinks = document.querySelectorAll(".footer-links a");

        translations.footerLinks.forEach((text, index) => {
            footerLinks[index].textContent = text;
        });

        document.querySelector(".footer>p").textContent =
            translations.footerTagline;

        document.querySelectorAll(".brand-name small").forEach(element => {
            element.textContent = "أظافر · شعر · سبا · نادي";
        });

        languageSwitch.textContent = "🇬🇧 English";

    }


    // UPDATE SERVICES

    renderServices(selectedCategory);

    bookingCategory.querySelectorAll("option").forEach(option => {

        option.textContent = ar
            ? (categoryArabic[option.value] || option.value)
            : option.value;

    });

}


// FORM TRANSLATIONS

function setFormEnglish() {

    const labels = document.querySelectorAll(".booking-form label");

    const text = [
        "Your name",
        "Phone number",
        "Service category",
        "Preferred date",
        "Preferred time",
        "Anything you'd like us to know?"
    ];

    labels.forEach((label, index) => {

        const first = label.childNodes[0];

        if (first && first.nodeType === 3) {
            first.textContent = text[index];
        }

    });

    document.querySelector('input[name="name"]').placeholder =
        "Full name";

    document.querySelector('input[name="phone"]').placeholder =
        "+966 ...";

    document.querySelector('textarea[name="notes"]').placeholder =
        "Optional notes";

    const time = document.querySelector('select[name="time"]');

    [
        "Select a time",
        "Morning",
        "Afternoon",
        "Evening"
    ].forEach((text, index) => {
        time.options[index].text = text;
    });

}


function setFormArabic() {

    const labels = document.querySelectorAll(".booking-form label");

    translations.labels.forEach((text, index) => {

        const first = labels[index].childNodes[0];

        if (first && first.nodeType === 3) {
            first.textContent = text;
        }

    });

    document.querySelector('input[name="name"]').placeholder =
        translations.placeholders[0];

    document.querySelector('input[name="phone"]').placeholder =
        translations.placeholders[1];

    document.querySelector('textarea[name="notes"]').placeholder =
        translations.placeholders[2];

    const time = document.querySelector('select[name="time"]');

    translations.times.forEach((text, index) => {
        time.options[index].text = text;
    });

}


// LANGUAGE POPUP BUTTONS

document.querySelectorAll(".language-option").forEach(button => {

    button.addEventListener("click", () => {

        language = button.dataset.language;

        localStorage.setItem("beautiqueLanguage", language);

        languageOverlay.classList.add("hidden");

        applyLanguage(language);

    });

});


// HEADER LANGUAGE SWITCH

languageSwitch.addEventListener("click", () => {

    const nextLanguage = language === "en" ? "ar" : "en";

    localStorage.setItem("beautiqueLanguage", nextLanguage);

    applyLanguage(nextLanguage);

});


// SHOW LANGUAGE POPUP ONLY FIRST VISIT

if (!localStorage.getItem("beautiqueLanguage")) {

    languageOverlay.classList.remove("hidden");

} else {

    languageOverlay.classList.add("hidden");

    applyLanguage(language);

}


// MOBILE MENU

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".navigation");

toggle.addEventListener("click", () => {

    const open = nav.classList.toggle("open");

    toggle.setAttribute("aria-expanded", open);

});

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        toggle.setAttribute("aria-expanded", "false");

    });

});


// COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// MINIMUM BOOKING DATE

const dateField = document.querySelector('input[name="date"]');

dateField.min = new Date().toISOString().split("T")[0];


// BOOKING FORM DEMO

document.getElementById("bookingForm").addEventListener("submit", event => {

    event.preventDefault();

    const data = new FormData(event.currentTarget);

    document.getElementById("formMessage").textContent =
        language === "ar"
        ? `شكراً ${data.get("name")}! تم تسجيل طلبك التجريبي لخدمة ${bookingCategory.options[bookingCategory.selectedIndex].text}. النموذج لا يرسل حجوزات فعلية بعد.`
        : `Thank you, ${data.get("name")}! Your request for ${data.get("category")} has been noted. This demo form does not send bookings yet—connect it to the salon's booking service to receive requests.`;

    event.currentTarget.reset();

});


// SERVICE CARD ANIMATION

function observeReveals() {

    const items = document.querySelectorAll(".service-card.reveal:not(.visible)");

    if (!("IntersectionObserver" in window)) {

        items.forEach(item => item.classList.add("visible"));

        return;

    }

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: .08
    });

    items.forEach(item => observer.observe(item));

}