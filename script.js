/* ==========================================
   BEAUTIQUE WEBSITE JAVASCRIPT
========================================== */


/* ==========================================
   SERVICE MENU & PRICES
========================================== */

const menuData = {

    "Nails": [
        ["Classic Manicure", 80],
        ["Classic Pedicure", 90],
        ["Pedicure (Dry Skin)", 150],
        ["Mani / Pedi", 170],
        ["Mani / Pedi (VIP)", 350],
        ["Manicure (VIP)", 150],
        ["Pedicure (VIP)", 200],
        ["Polish", 20],
        ["Gel Polish", 60],
        ["Gel Remover", 120],
        ["French Nail", 40],
        ["Acrylic", 450],
        ["Refill Acrylic", 200],
        ["Remove Acrylic", 200],
        ["Nails Extension", 150],
        ["Stickers", 10],
        ["Nail Art (Starting)", 15],
        ["Chrome (Full Hand)", 60]
    ],

    "Hair": [
        ["Bangs Cut", 30],
        ["Hair Ends Cut", 45],
        ["Style Cut (Starting)", 100],
        ["Short Cut", 150],
        ["Classic Blowdry (Starting)", 60],
        ["Volume Blowdry (Starting)", 120],
        ["Wavy Hair (Starting)", 100],
        ["Retro Hair (Starting)", 150],
        ["Hair Style (Starting)", 200],
        ["Hair Test", 30],
        ["Roots Dye (Starting)", 150],
        ["One Color Dye (Starting)", 250],
        ["Highlight / Lowlight (Starting)", 300],
        ["Ransaj Dye (Starting)", 150],
        ["Contour", 150],
        ["Color Correction (Starting)", 100]
    ],

    "Hair Treatments": [
        ["Hair Wash", 30],
        ["Colored Hair Wash", 35],
        ["Protein Hair Wash", 35],
        ["Kerastase Wash", 45],
        ["Collagen Hair Mask", 85],
        ["Sider or Hennah", 95],
        ["Olaplex Treatment", 150],
        ["Trendy Treatment", 250],
        ["K18 Treatment", 250],
        ["Nano Protein Silk Hair", 600],
        ["Scalp Detox", 250]
    ],

    "Kids": [
        ["Classic Manicure", 35],
        ["Classic Pedicure", 35],
        ["Polish", 10],
        ["Nail Stickers", 5],
        ["Hair End Cut", 30],
        ["Style Cut", 50],
        ["Classic Blowdry", 50],
        ["Wavy", 80],
        ["Hair Style / Braiding", 100],
        ["Hair Wash", 25]
    ],

    "Massage": [
        ["Neck & Shoulder Massage · 30 min", 150],
        ["Deep Foot Massage · 30 min", 115],
        ["Swedish Massage", 250],
        ["Ventosa Massage", 250],
        ["Pregnancy Massage", 250],
        ["Hot Stone Massage", 300],
        ["Thai Herbal Massage", 350],
        ["Wood Therapy Massage", 400],
        ["Therapeutic Massage · 90+ min", 450]
    ],

    "Moroccan Bath": [
        ["Musk & Rose Moroccan Bath", 350],
        ["Nelah Moroccan Bath", 250],
        ["Herbals Bath", 250],
        ["Bride VIP Bath", 450],
        ["Moroccan Loofah", 50]
    ],

    "Lashes & Brows": [
        ["Cat Eye Lashes", 280],
        ["Classic Lashes", 350],
        ["Hybrid Lashes (Kyile)", 400],
        ["Volume Lashes", 500],
        ["Lash Removal", 60],
        ["Eyebrow Threads", 60],
        ["Eyebrow Threads & Colored", 80],
        ["Bleached & Colored", 80]
    ],

    "Wax": [
        ["Upper Lip Wax", 30],
        ["Full Face Wax", 80],
        ["Tummy Wax", 50],
        ["Back Wax", 50],
        ["Under Arm Wax", 50],
        ["Full Arms Wax", 100],
        ["Full Legs Wax", 120],
        ["Half Arm Wax", 50],
        ["Half Leg Wax", 60],
        ["Bikini Wax", 100],
        ["Full Body Wax", 350]
    ],

    "Gym": [
        ["1 Month Membership", 350],
        ["3 Months Membership", 950],
        ["6 Months Membership", 1900],
        ["Locker Rental · 1 month", 50],
        ["Yoga Class", 90],
        ["1 Month Yoga · 2 classes/week", 360],
        ["Personal Training", 500],
        ["Diet Plans", 100]
    ],

    "Gift Cards": [
        ["Gift Card + Welcoming Treat", 35],
        ["Birthday Package", 45],
        ["Bride Package", 45],
        ["Graduation Package", 45]
    ]

};


/* ==========================================
   ARABIC CATEGORY TRANSLATIONS
========================================== */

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


/* ==========================================
   ARABIC SERVICE TRANSLATIONS
========================================== */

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
    "Nail Art (Starting)": "فن الأظافر ابتداءً",
    "Chrome (Full Hand)": "كروم لليدين",

    "Bangs Cut": "قص الغرة",
    "Hair Ends Cut": "قص أطراف الشعر",
    "Style Cut (Starting)": "قص وتصفيف ابتداءً",
    "Short Cut": "قص قصير",
    "Classic Blowdry (Starting)": "استشوار كلاسيكي ابتداءً",
    "Volume Blowdry (Starting)": "استشوار حجم ابتداءً",
    "Wavy Hair (Starting)": "تمويج الشعر ابتداءً",
    "Retro Hair (Starting)": "تسريحة ريترو ابتداءً",
    "Hair Style (Starting)": "تسريحة شعر ابتداءً",
    "Hair Test": "اختبار الشعر",
    "Roots Dye (Starting)": "صبغ الجذور ابتداءً",
    "One Color Dye (Starting)": "صبغة لون واحد ابتداءً",
    "Highlight / Lowlight (Starting)": "هايلايت / لولايت ابتداءً",
    "Ransaj Dye (Starting)": "صبغة رنساج ابتداءً",
    "Contour": "كونتور الشعر",
    "Color Correction (Starting)": "تصحيح لون الشعر ابتداءً",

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
    "Bride VIP Bath": "حمام العروس VIP",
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
    "3 Months Membership": "اشتراك ٣ أشهر",
    "6 Months Membership": "اشتراك ٦ أشهر",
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


/* ==========================================
   TRANSLATION TEXT
========================================== */

const translations = {

    en: {

        announcement: "A moment for yourself. A ritual of beauty. ✦",

        navStory: "Our Story",
        navServices: "Services",
        navExperience: "The Experience",
        navGift: "Gift Cards",
        navLocation: "Find Us",
        navBook: "Book an Appointment",

        heroEyebrow: "BEAUTY · WELLNESS · YOU",
        heroTitle: "Where beauty<br><em>becomes a ritual.</em>",
        heroCopy: "An elevated escape designed to help you slow down, feel renewed and leave glowing.",
        heroButton: "Explore our services",
        heroLink: "Reserve your moment ↗",
        heroSide: "YOUR SANCTUARY FOR SELF-CARE",

        storyLabel: "OUR PHILOSOPHY",
        storyEyebrow: "WELCOME TO BEAUTIQUE",
        storyTitle: "Beauty is more than<br>what you <em>see.</em>",
        storyCopy: "Discover a considered world of beauty and wellbeing. From the finishing touch of a perfect manicure to restorative spa rituals and energising movement, every detail is designed around you.",
        storyLink: "Discover Beautique ↗",

        servicesEyebrow: "THE BEAUTIQUE MENU",
        servicesTitle: "Our <em>services</em>",
        servicesCopy: "Explore our treatments, rituals<br>and little moments of luxury.",
        priceNote: "Prices shown in Saudi Riyals (SR). Services marked 'from' may vary.",

        basketEyebrow: "YOUR BEAUTIQUE SELECTION",
        basketTitle: "Your <em>basket</em>",
        basketEmpty: "Your basket is currently empty. Explore our services and add something you love.",
        basketExplore: "Explore services",
        basketTotal: "Total",
        basketCheckout: "Continue to booking",
        basketItems: "items",
        basketAdd: "Add to booking",
        basketAdded: "Added",
        basketRemove: "Remove",

        experienceEyebrow: "THE BEAUTIQUE EXPERIENCE",
        experienceTitle: "A little luxury.<br><em>A lot of you.</em>",
        experienceCopy: "Soft lighting, thoughtful details, and a menu created to make every visit feel like a reset. Come for a treatment. Stay for the feeling.",
        experienceLink: "Plan your visit ↗",

        giftEyebrow: "GIVE THE GIFT OF BEAUTY",
        giftTitle: "Thoughtful gifts.<br><em>Beautiful moments.</em>",
        giftCopy: "Celebrate birthdays, brides, graduations or simply someone who deserves a little care.",
        gift1: "Gift Card + Welcoming Treat",
        gift2: "Birthday Package",
        gift3: "Bride Package",
        gift4: "Graduation Package",
        giftFoot: "Cake or flower orders should be arranged at least 24 hours in advance.",

        bookingEyebrow: "YOUR MOMENT STARTS HERE",
        bookingTitle: "Make time for<br><em>yourself.</em>",
        bookingCopy: "Select your services and preferred appointment details. Send your request directly to us through WhatsApp.",
        bookingSteps: "Choose your treatments<br>Tell us your preferred date<br>Send your booking via WhatsApp",

        labelName: "Your name",
        labelPhone: "Phone number",
        labelDate: "Preferred date",
        labelTime: "Preferred time",
        labelNotes: "Anything you'd like us to know?",

        placeholderName: "Full name",
        placeholderPhone: "+966 ...",
        placeholderNotes: "Optional notes",

        timeDefault: "Select a time",
        timeMorning: "Morning",
        timeAfternoon: "Afternoon",
        timeEvening: "Evening",
        timeFlexible: "Flexible",

        formOrderTitle: "Your selected services",
        formOrderEmpty: "No services selected yet.",

        submitButton: "Book via WhatsApp ↗",

        disclaimer: "Your booking is a request and will be confirmed by the salon through WhatsApp.",

        locationEyebrow: "COME VISIT US",
        locationTitle: "Find your way<br><em>to Beautique.</em>",
        locationCopy: "We look forward to welcoming you. Visit us in Tabuk, Saudi Arabia.",
        locationName: "Beautique Salon",
        locationAddress: "Tabuk, Saudi Arabia",
        locationPhone: "Contact us",
        locationButton: "Open in Google Maps ↗",

        socialEyebrow: "STAY CONNECTED",
        socialTitle: "Follow our <em>world.</em>",
        socialCopy: "Beauty inspiration, salon moments and a little everyday luxury.",

        footerTagline: "Beauty. Wellness. A moment for you.",
        footerServices: "Services",
        footerBooking: "Appointments",
        footerLocation: "Location",
        footerTop: "Back to top ↑",

        whatsappIntro: "Hello Beautique! I'd like to request an appointment.",
        whatsappName: "Name",
        whatsappPhone: "Phone",
        whatsappServices: "Selected services",
        whatsappTotal: "Total",
        whatsappDate: "Preferred date",
        whatsappTime: "Preferred time",
        whatsappNotes: "Additional notes",
        whatsappConfirm: "Please let me know if this time is available. Thank you!"

    },


    ar: {

        announcement: "لحظة لكِ. طقوس من الجمال. ✦",

        navStory: "قصتنا",
        navServices: "خدماتنا",
        navExperience: "التجربة",
        navGift: "بطاقات الهدايا",
        navLocation: "موقعنا",
        navBook: "احجزي موعدك",

        heroEyebrow: "الجمال · العافية · أنتِ",
        heroTitle: "حيث يصبح الجمال<br><em>طقساً من العناية.</em>",
        heroCopy: "تجربة راقية تمنحكِ لحظات من الراحة والتجدد لتخرجي بإشراقة.",
        heroButton: "اكتشفي خدماتنا",
        heroLink: "احجزي لحظتكِ ↗",
        heroSide: "ملاذكِ للعناية بنفسك",

        storyLabel: "فلسفتنا",
        storyEyebrow: "أهلاً بكِ في بيوتيك",
        storyTitle: "الجمال أكثر من<br>مجرد <em>مظهر.</em>",
        storyCopy: "اكتشفي عالمًا من الجمال والعناية. من مانيكير مثالي إلى طقوس سبا مريحة وتجارب مليئة بالحيوية، صُممت كل التفاصيل من أجلكِ.",
        storyLink: "اكتشفي بيوتيك ↗",

        servicesEyebrow: "قائمة بيوتيك",
        servicesTitle: "خدماتنا",
        servicesCopy: "اكتشفي علاجاتنا وطقوسنا<br>ولحظاتنا الفاخرة.",
        priceNote: "الأسعار بالريال السعودي. قد تختلف الأسعار لبعض الخدمات حسب المتطلبات.",

        basketEyebrow: "اختياراتكِ من بيوتيك",
        basketTitle: "سلة <em>الخدمات</em>",
        basketEmpty: "سلتكِ فارغة حالياً. اكتشفي خدماتنا وأضيفي ما يعجبكِ.",
        basketExplore: "اكتشفي الخدمات",
        basketTotal: "المجموع",
        basketCheckout: "متابعة الحجز",
        basketItems: "خدمات",
        basketAdd: "أضيفي للحجز",
        basketAdded: "تمت الإضافة",
        basketRemove: "إزالة",

        experienceEyebrow: "تجربة بيوتيك",
        experienceTitle: "قليل من الفخامة.<br><em>الكثير منكِ.</em>",
        experienceCopy: "إضاءة ناعمة وتفاصيل مدروسة وقائمة خدمات تجعل كل زيارة لحظة تجدد. تعالي للعناية، واستمتعي بالشعور.",
        experienceLink: "خططي لزيارتكِ ↗",

        giftEyebrow: "قدّمي هدية من الجمال",
        giftTitle: "هدايا مميزة.<br><em>لحظات جميلة.</em>",
        giftCopy: "احتفلي بأعياد الميلاد أو العرائس أو التخرج أو ببساطة بشخص يستحق بعض العناية.",
        gift1: "بطاقة هدية مع ضيافة",
        gift2: "باقة عيد الميلاد",
        gift3: "باقة العروس",
        gift4: "باقة التخرج",
        giftFoot: "يرجى ترتيب طلبات الكيك أو الزهور قبل ٢٤ ساعة على الأقل.",

        bookingEyebrow: "لحظتكِ تبدأ هنا",
        bookingTitle: "امنحي نفسكِ<br><em>وقتاً.</em>",
        bookingCopy: "اختاري خدماتكِ وتفاصيل الموعد المناسبة، ثم أرسلي طلبكِ مباشرة عبر واتساب.",
        bookingSteps: "اختاري خدماتكِ<br>حددي التاريخ المناسب<br>أرسلي طلب الحجز عبر واتساب",

        labelName: "الاسم",
        labelPhone: "رقم الهاتف",
        labelDate: "التاريخ المفضل",
        labelTime: "الوقت المفضل",
        labelNotes: "هل لديكِ أي ملاحظات؟",

        placeholderName: "الاسم الكامل",
        placeholderPhone: "+966 ...",
        placeholderNotes: "ملاحظات اختيارية",

        timeDefault: "اختاري الوقت",
        timeMorning: "الصباح",
        timeAfternoon: "بعد الظهر",
        timeEvening: "المساء",
        timeFlexible: "أي وقت مناسب",

        formOrderTitle: "الخدمات المختارة",
        formOrderEmpty: "لم يتم اختيار خدمات بعد.",

        submitButton: "احجزي عبر واتساب ↗",

        disclaimer: "طلب الحجز يحتاج إلى تأكيد من الصالون عبر واتساب.",

        locationEyebrow: "زورينا",
        locationTitle: "طريقكِ<br><em>إلى بيوتيك.</em>",
        locationCopy: "نتطلع إلى استقبالكم. زورينا في تبوك، المملكة العربية السعودية.",
        locationName: "صالون بيوتيك",
        locationAddress: "تبوك، المملكة العربية السعودية",
        locationPhone: "تواصلي معنا",
        locationButton: "افتحي الموقع في خرائط جوجل ↗",

        socialEyebrow: "ابقِي على تواصل",
        socialTitle: "تابعي <em>عالمنا.</em>",
        socialCopy: "إلهام للجمال، لحظات من الصالون ولمسات من الفخامة اليومية.",

        footerTagline: "الجمال. العافية. لحظة لكِ.",
        footerServices: "الخدمات",
        footerBooking: "المواعيد",
        footerLocation: "الموقع",
        footerTop: "العودة للأعلى ↑",

        whatsappIntro: "مرحباً بيوتيك! أود طلب موعد.",
        whatsappName: "الاسم",
        whatsappPhone: "رقم الهاتف",
        whatsappServices: "الخدمات المختارة",
        whatsappTotal: "المجموع",
        whatsappDate: "التاريخ المفضل",
        whatsappTime: "الوقت المفضل",
        whatsappNotes: "ملاحظات إضافية",
        whatsappConfirm: "يرجى إبلاغي إذا كان هذا الوقت متاحاً. شكراً!"

    }

};


/* ==========================================
   ELEMENTS
========================================== */

const serviceTabs = document.getElementById("serviceTabs");

const serviceGrid = document.getElementById("serviceGrid");

const basketContent = document.getElementById("basketContent");

const basketEmpty = document.getElementById("basketEmpty");

const basketSummary = document.getElementById("basketSummary");

const basketTotal = document.getElementById("basketTotal");

const basketCount = document.getElementById("basketCount");

const formOrderItems = document.getElementById("formOrderItems");

const formTotal = document.getElementById("formTotal");

const languageOverlay = document.getElementById("languageOverlay");

const languageSwitch = document.getElementById("languageSwitch");

const bookingForm = document.getElementById("bookingForm");

const bookingCategory = document.getElementById("bookingCategory");


/* ==========================================
   STATE
========================================== */

let currentLanguage = localStorage.getItem("beautiqueLanguage") || "";

let currentCategory = "Nails";

let basket = [];


/* ==========================================
   HELPER FUNCTIONS
========================================== */

function translateService(name) {

    if (currentLanguage === "ar") {
        return serviceArabic[name] || name;
    }

    return name;

}


function translateCategory(name) {

    if (currentLanguage === "ar") {
        return categoryArabic[name] || name;
    }

    return name;

}


function money(amount) {

    return Number(amount).toLocaleString(
        currentLanguage === "ar" ? "ar-SA" : "en-US"
    ) + " SR";

}


function findService(name) {

    for (const category in menuData) {

        const found = menuData[category].find(service => service[0] === name);

        if (found) {
            return found;
        }

    }

    return null;

}


/* ==========================================
   BUILD SERVICE CATEGORY TABS
========================================== */

function createTabs() {

    serviceTabs.innerHTML = "";

    Object.keys(menuData).forEach(category => {

        const button = document.createElement("button");

        button.className = "service-tab";

        button.textContent = translateCategory(category);

        button.dataset.category = category;

        if (category === currentCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {

            currentCategory = category;

            createTabs();

            renderServices();

        });

        serviceTabs.appendChild(button);

    });

}


/* ==========================================
   DISPLAY SERVICES
========================================== */

function renderServices() {

    serviceGrid.innerHTML = "";

    const services = menuData[currentCategory];

    services.forEach(service => {

        const name = service[0];

        const price = service[1];

        const alreadyAdded = basket.some(item => item.name === name);

        const card = document.createElement("article");

        card.className = "service-card reveal";

        card.innerHTML = `

            <div>

                <h3>${translateService(name)}</h3>

            </div>

            <div class="service-price">
                ${money(price)}
            </div>

            <button
                class="add-service"
                data-service="${name}"
                type="button"
            >
                ${alreadyAdded
                    ? translations[currentLanguage].basketAdded
                    : translations[currentLanguage].basketAdd}
            </button>

        `;


        const button = card.querySelector(".add-service");

        button.addEventListener("click", () => {

            addToBasket(name);

        });

        serviceGrid.appendChild(card);

    });

}


/* ==========================================
   ADD SERVICE TO BASKET
========================================== */

function addToBasket(name) {

    const existing = basket.find(item => item.name === name);

    if (existing) {

        existing.quantity++;

    } else {

        const service = findService(name);

        if (!service) return;

        basket.push({
            name: service[0],
            price: service[1],
            quantity: 1
        });

    }

    updateBasket();

    renderServices();

}


/* ==========================================
   CHANGE QUANTITY
========================================== */

function changeQuantity(name, amount) {

    const item = basket.find(item => item.name === name);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        basket = basket.filter(item => item.name !== name);

    }

    updateBasket();

    renderServices();

}


/* ==========================================
   REMOVE FROM BASKET
========================================== */

function removeFromBasket(name) {

    basket = basket.filter(item => item.name !== name);

    updateBasket();

    renderServices();

}


/* ==========================================
   CALCULATE TOTAL
========================================== */

function getTotal() {

    return basket.reduce((total, item) => {

        return total + item.price * item.quantity;

    }, 0);

}


function getItemCount() {

    return basket.reduce((total, item) => {

        return total + item.quantity;

    }, 0);

}


/* ==========================================
   UPDATE BASKET DISPLAY
========================================== */

function updateBasket() {

    basketContent.innerHTML = "";

    const totalItems = getItemCount();

    const total = getTotal();

    const t = translations[currentLanguage];


    basketCount.textContent = `${totalItems} ${t.basketItems}`;


    if (basket.length === 0) {

        basketContent.appendChild(basketEmpty);

        basketEmpty.style.display = "block";

        basketSummary.classList.remove("show");

    } else {

        basketEmpty.style.display = "none";

        basketSummary.classList.add("show");


        basket.forEach(item => {

            const row = document.createElement("div");

            row.className = "basket-item";

            row.innerHTML = `

                <div class="basket-item-name">
                    ${translateService(item.name)}
                </div>

                <div class="basket-item-price">
                    ${money(item.price * item.quantity)}
                </div>

                <div class="quantity-control">

                    <button
                        type="button"
                        class="quantity-minus"
                        aria-label="Decrease quantity"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        type="button"
                        class="quantity-plus"
                        aria-label="Increase quantity"
                    >+</button>

                </div>

                <button class="remove-item" type="button">
                    ${t.basketRemove}
                </button>

            `;


            row.querySelector(".quantity-minus").addEventListener("click", () => {
                changeQuantity(item.name, -1);
            });

            row.querySelector(".quantity-plus").addEventListener("click", () => {
                changeQuantity(item.name, 1);
            });

            row.querySelector(".remove-item").addEventListener("click", () => {
                removeFromBasket(item.name);
            });


            basketContent.appendChild(row);

        });

    }


    basketTotal.textContent = money(total);

    updateBookingSummary();

}


/* ==========================================
   BOOKING SUMMARY
========================================== */

function updateBookingSummary() {

    const t = translations[currentLanguage];

    formOrderItems.innerHTML = "";

    if (basket.length === 0) {

        const empty = document.createElement("p");

        empty.className = "form-order-empty";

        empty.textContent = t.formOrderEmpty;

        formOrderItems.appendChild(empty);

    } else {

        basket.forEach(item => {

            const row = document.createElement("div");

            row.className = "form-order-item";

            row.innerHTML = `

                <span>
                    ${translateService(item.name)} × ${item.quantity}
                </span>

                <span>
                    ${money(item.price * item.quantity)}
                </span>

            `;

            formOrderItems.appendChild(row);

        });

    }

    formTotal.textContent = money(getTotal());

}


/* ==========================================
   APPLY LANGUAGE
========================================== */

function applyLanguage(lang) {

    currentLanguage = lang;

    localStorage.setItem("beautiqueLanguage", lang);

    const t = translations[lang];

    const isArabic = lang === "ar";


    document.documentElement.lang = lang;

    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    document.body.classList.toggle("arabic", isArabic);


    // All translated elements

    document.querySelectorAll("[data-translate]").forEach(element => {

        const key = element.dataset.translate;

        if (t[key]) {
            element.innerHTML = t[key];
        }

    });


    // Text placeholders

    document.getElementById("customerName").placeholder =
        t.placeholderName;

    document.getElementById("customerPhone").placeholder =
        t.placeholderPhone;

    document.getElementById("bookingNotes").placeholder =
        t.placeholderNotes;


    // Language switch button

    languageSwitch.textContent = isArabic
        ? "🇬🇧 English"
        : "🇸🇦 العربية";


    // Re-render services

    createTabs();

    renderServices();

    updateBasket();

}


/* ==========================================
   LANGUAGE CHOOSER
========================================== */

document.querySelectorAll(".language-option").forEach(button => {

    button.addEventListener("click", () => {

        const language = button.dataset.language;

        languageOverlay.classList.add("hidden");

        applyLanguage(language);

    });

});


/* ==========================================
   LANGUAGE SWITCH
========================================== */

languageSwitch.addEventListener("click", () => {

    const nextLanguage = currentLanguage === "en" ? "ar" : "en";

    applyLanguage(nextLanguage);

});


/* ==========================================
   FIRST VISIT
========================================== */

if (!localStorage.getItem("beautiqueLanguage")) {

    languageOverlay.classList.remove("hidden");

} else {

    languageOverlay.classList.add("hidden");

    applyLanguage(currentLanguage);

}


/* ==========================================
   MOBILE MENU
========================================== */

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

    navigation.classList.toggle("open");

});


navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

    });

});


/* ==========================================
   BOOKING DATE
========================================== */

const dateInput = document.getElementById("bookingDate");

const today = new Date();

const localDate =
    today.getFullYear() +
    "-" +
    String(today.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(today.getDate()).padStart(2, "0");

dateInput.min = localDate;


/* ==========================================
   WHATSAPP BOOKING
========================================== */

// Salon's WhatsApp number in international format.
// Do not include +, spaces, or brackets.

const salonWhatsApp = "966535455949";


bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Customer must select at least one service.

    if (basket.length === 0) {

        alert(
            currentLanguage === "ar"
            ? "يرجى اختيار خدمة واحدة على الأقل قبل الحجز."
            : "Please add at least one service to your basket before booking."
        );

        document.getElementById("services").scrollIntoView({
            behavior: "smooth"
        });

        return;

    }


    // Read form information

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const preferredDate =
        document.getElementById("bookingDate").value;

    const preferredTime =
        document.getElementById("bookingTime").value;

    const notes =
        document.getElementById("bookingNotes").value.trim();


    const t = translations[currentLanguage];


    // Create WhatsApp message

    let message = `${t.whatsappIntro}\n\n`;

    message += `${t.whatsappName}: ${customerName}\n`;

    message += `${t.whatsappPhone}: ${customerPhone}\n\n`;

    message += `${t.whatsappServices}:\n`;


    basket.forEach(item => {

        message +=
            `• ${translateService(item.name)} × ${item.quantity} — ` +
            `${money(item.price * item.quantity)}\n`;

    });


    message += `\n${t.whatsappTotal}: ${money(getTotal())}\n`;

    message += `${t.whatsappDate}: ${preferredDate}\n`;

    message += `${t.whatsappTime}: ${preferredTime}\n`;


    if (notes !== "") {

        message += `\n${t.whatsappNotes}: ${notes}\n`;

    }


    message += `\n${t.whatsappConfirm}`;


    // Encode the message for WhatsApp

    const encodedMessage = encodeURIComponent(message);


    // Open WhatsApp

    const whatsappURL =
        `https://wa.me/${salonWhatsApp}?text=${encodedMessage}`;


    window.open(whatsappURL, "_blank");


});


/* ==========================================
   FOOTER YEAR
========================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ==========================================
   INITIAL SETUP
========================================== */

createTabs();

renderServices();

updateBasket();