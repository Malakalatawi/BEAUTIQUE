const menuData = {

  "Nails": [
    ["Classic Manicure", "80 SR"],
    ["Classic Pedicure", "90 SR"],
    ["Pedicure (Dry Skin)", "150 SR"],
    ["Mani / Pedi", "170 SR"],
    ["Mani / Pedi (VIP)", "350 SR"],
    ["Manicure (VIP)", "150 SR"],
    ["Pedicure (VIP)", "200 SR"],
    ["Polish", "20 SR"],
    ["Gel Polish", "60 SR"],
    ["Gel Remover", "120 SR"],
    ["French Nail", "40 SR"],
    ["Acrylic", "450 SR"],
    ["Refill Acrylic", "200 SR"],
    ["Remove Acrylic", "200 SR"],
    ["Nails Extension", "150 SR"],
    ["Stickers", "10 SR"],
    ["Nail Art (Starting)", "15 SR"],
    ["Chrome (Full Hand)", "60 SR"]
  ],

  "Hair": [
    ["Bangs Cut", "30 SR"],
    ["Hair Ends Cut", "45 SR"],
    ["Style Cut (Starting)", "100 SR"],
    ["Short Cut", "150 SR"],
    ["Classic Blowdry (Starting)", "60 SR"],
    ["Volume Blowdry (Starting)", "120 SR"],
    ["Wavy Hair (Starting)", "100 SR"],
    ["Retro Hair (Starting)", "150 SR"],
    ["Hair Style (Starting)", "200 SR"],
    ["Hair Test", "30 SR"],
    ["Roots Dye (Starting)", "150 SR"],
    ["One Color Dye (Starting)", "250 SR"],
    ["Highlight / Lowlight (Starting)", "300 SR"],
    ["Ransaj Dye (Starting)", "150 SR"],
    ["Contour", "150 SR"],
    ["Color Correction (Starting)", "100 SR"]
  ],

  "Hair Treatments": [
    ["Hair Wash", "30 SR"],
    ["Colored Hair Wash", "35 SR"],
    ["Protein Hair Wash", "35 SR"],
    ["Kerastase Wash", "45 SR"],
    ["Collagen Hair Mask", "85 SR"],
    ["Sider or Hennah", "95 SR"],
    ["Olaplex Treatment", "150–250 SR"],
    ["Trendy Treatment", "250–350 SR"],
    ["K18 Treatment", "250–350 SR"],
    ["Nano Protein Silk Hair", "600–1,500 SR"],
    ["Scalp Detox", "250 SR"]
  ],

  "Kids": [
    ["Classic Manicure", "35 SR"],
    ["Classic Pedicure", "35 SR"],
    ["Polish", "10 SR"],
    ["Nail Stickers", "5 SR"],
    ["Hair End Cut", "30 SR"],
    ["Style Cut", "50 SR"],
    ["Classic Blowdry", "50 SR"],
    ["Wavy", "80 SR"],
    ["Hair Style / Braiding", "100 SR"],
    ["Hair Wash", "25 SR"]
  ],

  "Massage": [
    ["Neck & Shoulder Massage · 30 min", "150 SR"],
    ["Deep Foot Massage · 30 min", "115 SR"],
    ["Swedish Massage", "250 SR"],
    ["Ventosa Massage", "250 SR"],
    ["Pregnancy Massage", "250 SR"],
    ["Hot Stone Massage", "300 SR"],
    ["Thai Herbal Massage", "350 SR"],
    ["Wood Therapy Massage", "400 SR"],
    ["Therapeutic Massage · 90+ min", "450 SR"]
  ],

  "Moroccan Bath": [
    ["Musk & Rose Moroccan Bath", "350 SR"],
    ["Nelah Moroccan Bath", "250 SR"],
    ["Herbals Bath", "250 SR"],
    ["Bride VIP Bath · hair mask + blowdry", "450 SR"],
    ["Moroccan Loofah", "50 SR"]
  ],

  "Lashes & Brows": [
    ["Cat Eye Lashes", "280 SR"],
    ["Classic Lashes", "350 SR"],
    ["Hybrid Lashes (Kyile)", "400 SR"],
    ["Volume Lashes", "500 SR"],
    ["Lash Removal", "60 SR"],
    ["Eyebrow Threads", "60 SR"],
    ["Eyebrow Threads & Colored", "80 SR"],
    ["Bleached & Colored", "80 SR"]
  ],

  "Wax": [
    ["Upper Lip Wax", "30 SR"],
    ["Full Face Wax", "80 SR"],
    ["Tummy Wax", "50 SR"],
    ["Back Wax", "50 SR"],
    ["Under Arm Wax", "50 SR"],
    ["Full Arms Wax", "100 SR"],
    ["Full Legs Wax", "120 SR"],
    ["Half Arm Wax", "50 SR"],
    ["Half Leg Wax", "60 SR"],
    ["Bikini Wax", "100 SR"],
    ["Full Body Wax", "350 SR"]
  ],

  "Gym": [
    ["1 Month Membership", "350 SR"],
    ["3 Months · 60 min massage + 20 stop days", "950 SR"],
    ["6 Months · 60 min massage + private locker + 40 stop days", "1,900 SR"],
    ["Locker Rental · 1 month", "50 SR"],
    ["Yoga Class", "90 SR"],
    ["1 Month Yoga · 2 classes/week", "360 SR"],
    ["Personal Training", "500 SR"],
    ["Diet Plans", "100 SR"]
  ],

  "Gift Cards": [
    ["Gift Card + Welcoming Treat", "35 SR"],
    ["Birthday Package", "45 SR"],
    ["Bride Package", "45 SR"],
    ["Graduation Package", "45 SR"]
  ]

};


// Get the HTML elements

const tabs = document.getElementById("serviceTabs");

const grid = document.getElementById("serviceGrid");

const bookingCategory = document.getElementById("bookingCategory");


// Function to display the services

function renderServices(category) {

  grid.innerHTML = "";

  menuData[category].forEach(([name, price]) => {

    const card = document.createElement("article");

    card.className = "service-card reveal";

    card.innerHTML = `
      <div>
        <h3>${name}</h3>
      </div>

      <div class="service-price">
        ${price}
      </div>
    `;

    grid.appendChild(card);

  });


  // Highlight the selected category

  document.querySelectorAll(".service-tab").forEach(tab => {

    tab.classList.toggle(
      "active",
      tab.dataset.category === category
    );

    tab.setAttribute(
      "aria-selected",
      tab.dataset.category === category ? "true" : "false"
    );

  });

  observeReveals();

}


// Create the category buttons

Object.keys(menuData).forEach((category, index) => {

  const button = document.createElement("button");

  button.className = "service-tab";

  if (index === 0) {
    button.classList.add("active");
  }

  button.type = "button";

  button.dataset.category = category;

  button.setAttribute("role", "tab");

  button.setAttribute(
    "aria-selected",
    index === 0 ? "true" : "false"
  );

  button.textContent = category;


  // When clicked, show the selected category

  button.addEventListener("click", () => {

    renderServices(category);

  });


  tabs.appendChild(button);


  // Add the categories to the booking dropdown

  const option = document.createElement("option");

  option.value = category;

  option.textContent = category;

  bookingCategory.appendChild(option);

});


// Show Nails when the website first loads

renderServices("Nails");


// Mobile navigation menu

const toggle = document.querySelector(".menu-toggle");

const nav = document.querySelector(".navigation");


toggle.addEventListener("click", () => {

  const open = nav.classList.toggle("open");

  toggle.setAttribute("aria-expanded", open);

});


// Close menu after clicking a navigation link

nav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");

    toggle.setAttribute("aria-expanded", "false");

  });

});


// Automatically update the copyright year

document.getElementById("year").textContent =
  new Date().getFullYear();


// Prevent booking dates in the past

const dateField = document.querySelector('input[name="date"]');

dateField.min = new Date().toISOString().split("T")[0];


// Appointment form

document.getElementById("bookingForm").addEventListener(
  "submit",
  event => {

    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const message = document.getElementById("formMessage");

    message.textContent =
      `Thank you, ${data.get("name")}! Your request for ${data.get("category")} has been noted. This demo form does not send bookings yet—connect it to the salon's booking service to receive requests.`;

    event.currentTarget.reset();

  }
);


// Animation for the service cards

function observeReveals() {

  const items = document.querySelectorAll(
    ".service-card.reveal:not(.visible)"
  );


  // If the browser doesn't support animations

  if (!("IntersectionObserver" in window)) {

    items.forEach(item => {

      item.classList.add("visible");

    });

    return;

  }


  // Detect when cards enter the screen

  const observer = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.08
    }
  );


  items.forEach(item => {

    observer.observe(item);

  });

}

// =====================================
// BEAUTIQUE LANGUAGE / COUNTRY SYSTEM
// =====================================

const languageOverlay = document.getElementById("languageOverlay");
const languageSwitch = document.getElementById("languageSwitch");

let currentLanguage = localStorage.getItem("beautiqueLanguage") || "en";

// Arabic translations for service categories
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

// Arabic translations for service names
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
  "Ventosa Massage": "مساج الفنتوزا",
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

// Main website translations
const pageArabic = {
  announcement: "لحظة لكِ. طقوس من الجمال.",
  story: "قصتنا",
  services: "خدماتنا",
  experience: "تجربتنا",
  gifts: "بطاقات الهدايا",
  book: "احجزي موعدك",
  eyebrow: "الجمال · العافية · أنتِ",
  heroTitle: "حيث يصبح الجمال<br><em>طقساً من العناية.</em>",
  heroCopy: "تجربة راقية تمنحكِ لحظات من الراحة والتجدد لتخرجي بإشراقة.",
  explore: "اكتشفي خدماتنا",
  reserve: "احجزي لحظتكِ ↗",
  sideNote: "ملاذكِ للعناية بنفسك",
  philosophy: "فلسفتنا",
  welcome: "أهلاً بكِ في بيوتيك",
  aboutTitle: "الجمال أكثر من<br>مجرد <em>مظهر.</em>",
  aboutCopy: "اكتشفي عالمًا من الجمال والعناية. من مانيكير مثالي إلى طقوس سبا مريحة وتجارب مليئة بالحيوية، صُممت كل التفاصيل من أجلكِ.",
  discover: "اكتشفي بيوتيك ↗",
  menu: "قائمة بيوتيك",
  serviceTitle: "خدماتنا",
  sectionNote: "اكتشفي علاجاتنا وطقوسنا<br>ولحظاتنا الفاخرة.",
  priceNote: "الأسعار بالريال السعودي. قد تختلف الخدمات التي تبدأ بأسعار معينة حسب طول الشعر أو الأسلوب أو متطلبات العلاج.",
  experienceTitle: "تجربة بيوتيك",
  featureTitle: "قليل من الفخامة.<br><em>الكثير منكِ.</em>",
  featureCopy: "إضاءة ناعمة وتفاصيل مدروسة وقائمة خدمات تجعل كل زيارة لحظة تجدد. تعالي للعناية، واستمتعي بالشعور.",
  planVisit: "خططي لزيارتك",
  giftEyebrow: "قدّمي هدية من الجمال",
  giftTitle: "هدايا مميزة.<br><em>لحظات جميلة.</em>",
  giftCopy: "احتفلي بأعياد الميلاد أو العرائس أو التخرج أو ببساطة بشخص يستحق بعض العناية.",
  giftFoot: "يرجى ترتيب طلبات الكيك أو الزهور قبل ٢٤ ساعة على الأقل.",
  bookingEyebrow: "لحظتك تبدأ هنا",
  bookingTitle: "امنحي نفسكِ<br><em>وقتاً.</em>",
  bookingCopy: "أرسلي لنا الخدمة والوقت المناسب لكِ، وسيقوم فريقنا بتأكيد تفاصيل موعدك.",
  bookingDetail: "اختاري خدمتكِ<br>حددي التاريخ المناسب<br>وسنتواصل لتأكيد الموعد",
  name: "الاسم",
  phone: "رقم الهاتف",
  category: "نوع الخدمة",
  date: "التاريخ المفضل",
  time: "الوقت المفضل",
  notes: "هل لديكِ أي ملاحظات؟",
  placeholderName: "الاسم الكامل",
  placeholderPhone: "+966 ...",
  placeholderNotes: "ملاحظات اختيارية",
  selectTime: "اختاري الوقت",
  morning: "الصباح",
  afternoon: "بعد الظهر",
  evening: "المساء",
  submit: "طلب حجز موعد ↗",
  footerTagline: "الجمال. العافية. لحظة لكِ.",
  backTop: "العودة للأعلى ↑",
  appointments: "المواعيد",
  disclaimer: "نموذج تجريبي: يجب ربط النموذج بنظام الحجز أو واتساب أو البريد الإلكتروني لاستقبال الطلبات.",
  thankYou: "شكراً لكِ"
};

function translateStaticPage() {
  const isArabic = currentLanguage === "ar";

  document.documentElement.lang = isArabic ? "ar" : "en";
  document.body.classList.toggle("arabic", isArabic);
  document.documentElement.dir = isArabic ? "rtl" : "ltr";

  if (!isArabic) {
    location.reload();
    return;
  }

  const navLinks = document.querySelectorAll(".navigation a");
  navLinks[0].textContent = pageArabic.story;
  navLinks[1].textContent = pageArabic.services;
  navLinks[2].textContent = pageArabic.experience;
  navLinks[3].textContent = pageArabic.gifts;
  navLinks[4].textContent = pageArabic.book;

  document.querySelector(".announcement").innerHTML =
    `${pageArabic.announcement} <span>✦</span>`;

  document.querySelector(".hero .eyebrow").textContent = pageArabic.eyebrow;
  document.querySelector(".hero h1").innerHTML = pageArabic.heroTitle;
  document.querySelector(".hero-copy").textContent = pageArabic.heroCopy;
  document.querySelector(".hero-actions .button").textContent = pageArabic.explore;
  document.querySelector(".hero-actions .text-link").textContent = pageArabic.reserve;
  document.querySelector(".hero-side-note").textContent = pageArabic.sideNote;

  document.querySelector(".intro-label").innerHTML =
    `<span>01</span> ${pageArabic.philosophy}`;
  document.querySelector(".intro-main .eyebrow").textContent = pageArabic.welcome;
  document.querySelector(".intro-main h2").innerHTML = pageArabic.aboutTitle;
  document.querySelector(".intro-copy p").textContent = pageArabic.aboutCopy;
  document.querySelector(".intro-copy a").textContent = pageArabic.discover;

  document.querySelector(".section-heading .eyebrow").textContent = pageArabic.menu;
  document.querySelector(".section-heading h2").innerHTML = pageArabic.serviceTitle;
  document.querySelector(".section-note").innerHTML = pageArabic.sectionNote;
  document.querySelector(".price-note").textContent = pageArabic.priceNote;

  document.querySelector(".feature-panel .eyebrow").textContent = pageArabic.experienceTitle;
  document.querySelector(".feature-panel h2").innerHTML = pageArabic.featureTitle;
  document.querySelector(".feature-panel p:not(.eyebrow)").textContent = pageArabic.featureCopy;
  document.querySelector(".feature-panel a").textContent = pageArabic.planVisit;

  document.querySelector(".gift .eyebrow").textContent = pageArabic.giftEyebrow;
  document.querySelector(".gift h2").innerHTML = pageArabic.giftTitle;
  document.querySelector(".gift-copy>p:not(.eyebrow)").textContent = pageArabic.giftCopy;
  document.querySelector(".gift-footnote").textContent = pageArabic.giftFoot;

  document.querySelector(".booking-intro .eyebrow").textContent = pageArabic.bookingEyebrow;
  document.querySelector(".booking h2").innerHTML = pageArabic.bookingTitle;
  document.querySelector(".booking-intro>p:not(.eyebrow)").textContent = pageArabic.bookingCopy;
  document.querySelector(".booking-detail p").innerHTML = pageArabic.bookingDetail;

  const labels = document.querySelectorAll(".booking-form label");
  labels[0].childNodes[0].textContent = pageArabic.name;
  labels[1].childNodes[0].textContent = pageArabic.phone;
  labels[2].childNodes[0].textContent = pageArabic.category;
  labels[3].childNodes[0].textContent = pageArabic.date;
  labels[4].childNodes[0].textContent = pageArabic.time;
  labels[5].childNodes[0].textContent = pageArabic.notes;

  document.querySelector('input[name="name"]').placeholder = pageArabic.placeholderName;
  document.querySelector('input[name="phone"]').placeholder = pageArabic.placeholderPhone;
  document.querySelector('textarea[name="notes"]').placeholder = pageArabic.placeholderNotes;

  const timeSelect = document.querySelector('select[name="time"]');
  timeSelect.options[0].text = pageArabic.selectTime;
  timeSelect.options[1].text = pageArabic.morning;
  timeSelect.options[2].text = pageArabic.afternoon;
  timeSelect.options[3].text = pageArabic.evening;

  document.querySelector(".booking-form button").textContent = pageArabic.submit;
  document.querySelector(".form-disclaimer").textContent = pageArabic.disclaimer;

  document.querySelector(".footer-links a:first-child").textContent = pageArabic.backTop;
  document.querySelector(".footer-links a:nth-child(2)").textContent = pageArabic.services;
  document.querySelector(".footer-links a:nth-child(3)").textContent = pageArabic.appointments;
  document.querySelector(".footer>p").textContent = pageArabic.footerTagline;

  document.querySelector(".brand-name small").textContent = "أظافر · شعر · سبا · نادي";
  document.querySelector(".footer .brand-name small").textContent = "أظافر · شعر · سبا · نادي";

  document.querySelectorAll(".gift-card h3").forEach((heading, index) => {
    const giftTranslations = [
      "بطاقة هدية مع ضيافة",
      "باقة عيد الميلاد",
      "باقة العروس",
      "باقة التخرج"
    ];
    heading.textContent = giftTranslations[index];
  });

  document.querySelectorAll(".gift-card span").forEach((span, index) => {
    const giftLabels = ["هدية ٠١", "احتفال ٠٢", "عروس ٠٣", "إنجاز ٠٤"];
    span.textContent = giftLabels[index];
  });

  languageSwitch.textContent = "English";
  refreshServiceTranslations();
}

function refreshServiceTranslations() {
  const isArabic = currentLanguage === "ar";

  document.querySelectorAll(".service-tab").forEach(button => {
    const original = button.dataset.category;
    button.textContent = isArabic ? categoryArabic[original] : original;
  });

  document.querySelectorAll(".service-card h3").forEach(heading => {
    const original = heading.dataset.original || heading.textContent;
    heading.dataset.original = original;
    heading.textContent = isArabic ? (serviceArabic[original] || original) : original;
  });

  const bookingOptions = [...bookingCategory.options];
  bookingOptions.forEach(option => {
    const original = option.dataset.original || option.textContent;
    option.dataset.original = original;
    option.textContent = isArabic ? (categoryArabic[original] || original) : original;
  });
}

// Remember selection
document.querySelectorAll(".country-option").forEach(button => {
  button.addEventListener("click", () => {
    currentLanguage = button.dataset.language;
    localStorage.setItem("beautiqueLanguage", currentLanguage);
    localStorage.setItem("beautiqueCountry", button.dataset.country);

    languageOverlay.classList.add("hidden");
    translateStaticPage();
    refreshServiceTranslations();
  });
});

// Language switch button
languageSwitch.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "ar" : "en";
  localStorage.setItem("beautiqueLanguage", currentLanguage);
  translateStaticPage();
});

// Show selector only on first visit
if (!localStorage.getItem("beautiqueLanguage")) {
  languageOverlay.classList.remove("hidden");
} else {
  languageOverlay.classList.add("hidden");
  if (currentLanguage === "ar") {
    translateStaticPage();
  }
}

tabs.addEventListener("click", () => {
  refreshServiceTranslations();
});