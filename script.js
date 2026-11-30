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