
/* =========================================
   ABUJAHOMEFIX — WEBSITE JAVASCRIPT
   Professional Services + CALL AN ERRAND
   ========================================= */

// SERVICE CATEGORIES

const professionalServices = [
  "Plumbing",
  "Electrical Repairs",
  "AC Services",
  "Generator Repairs",
  "Appliance Repairs",
  "Painting",
  "Solar & Inverter",
  "Professional Cleaning"
];

const errandServices = [
  "Market & Shopping",
  "Fetching Water",
  "Washing Plates",
  "Home Cleaning",
  "Laundry Assistance",
  "Grass Cutting",
  "Compound Sweeping",
  "Waste Disposal",
  "Pick Up & Delivery",
  "Other Small Errands"
];

// GET PAGE ELEMENTS

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

const serviceDivision = document.getElementById("serviceDivision");
const serviceCategory = document.getElementById("serviceCategory");

const bookingTypeGroup = document.getElementById("bookingTypeGroup");
const bookingType = document.getElementById("bookingType");

const hoursGroup = document.getElementById("hoursGroup");
const hours = document.getElementById("hours");

const shoppingBudgetGroup =
  document.getElementById("shoppingBudgetGroup");

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

// MOBILE NAVIGATION

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// CURRENT YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// SET MINIMUM BOOKING DATE

const serviceDate = document.getElementById("serviceDate");

if (serviceDate) {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  );

  serviceDate.min = localDate.toISOString().split("T")[0];
}

// UPDATE SERVICE CATEGORIES

function updateServiceCategories() {
  const division = serviceDivision.value;

  serviceCategory.innerHTML =
    '<option value="">Select your service</option>';

  let categories = [];

  if (division === "Professional Home Services") {
    categories = professionalServices;
  }

  if (division === "CALL AN ERRAND") {
    categories = errandServices;
  }

  categories.forEach(function (service) {
    const option = document.createElement("option");
    option.value = service;
    option.textContent = service;
    serviceCategory.appendChild(option);
  });

  updateBookingFields();
}

// UPDATE CONDITIONAL BOOKING FIELDS

function updateBookingFields() {
  const isErrand =
    serviceDivision.value === "CALL AN ERRAND";

  const isShopping =
    serviceCategory.value === "Market & Shopping";

  bookingTypeGroup.hidden = !isErrand;
  shoppingBudgetGroup.hidden = !isErrand || !isShopping;

  if (!isErrand) {
    bookingType.value = "";
    hoursGroup.hidden = true;
  }

  bookingType.required = isErrand;

  document.getElementById("shoppingBudget").required =
    isErrand && isShopping;
}

// HOURLY BOOKING

bookingType.addEventListener("change", function () {
  const isHourly =
    bookingType.value === "Hourly Assistance";

  hoursGroup.hidden = !isHourly;
});

// LISTEN FOR DIVISION CHANGES

serviceDivision.addEventListener(
  "change",
  updateServiceCategories
);

serviceCategory.addEventListener(
  "change",
  updateBookingFields
);

// SCROLL TO BOOKING FORM

function openBooking() {
  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}

// PROFESSIONAL SERVICE BUTTONS

document.querySelectorAll(".service-book").forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedService = button.dataset.service;

    serviceDivision.value = "Professional Home Services";

    updateServiceCategories();

    serviceCategory.value = selectedService;

    updateBookingFields();

    openBooking();
  });
});

// ERRAND SERVICE BUTTONS

document.querySelectorAll(".errand-book").forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedService = button.dataset.service;

    serviceDivision.value = "CALL AN ERRAND";

    updateServiceCategories();

    serviceCategory.value = selectedService;

    updateBookingFields();

    if (bookingType.value === "") {
      bookingType.value = "Quick Errand";
    }

    updateBookingFields();

    openBooking();
  });
});

// QUICK ERRAND AND HOURLY ASSISTANCE BUTTONS

document.querySelectorAll(".choose-booking").forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedType = button.dataset.type;

    serviceDivision.value = "CALL AN ERRAND";

    updateServiceCategories();

    serviceCategory.value = "Other Small Errands";

    bookingType.value = selectedType;

    updateBookingFields();

    openBooking();
  });
});

// BOOKING FORM SUBMISSION

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  const customerName =
    document.getElementById("customerName").value.trim();

  const customerPhone =
    document.getElementById("customerPhone").value.trim();

  const customerAddress =
    document.getElementById("customerAddress").value.trim();

  const date =
    document.getElementById("serviceDate").value;

  const time =
    document.getElementById("serviceTime").value;

  const division = serviceDivision.value;
  const category = serviceCategory.value;

  const description =
    document.getElementById("taskDescription").value.trim();

  const selectedType = bookingType.value;

  const selectedHours = hours.value;

  const shoppingBudget =
    document.getElementById("shoppingBudget").value;

  const phoneDigits = customerPhone.replace(/\D/g, "");

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    formMessage.textContent =
      "Please enter a valid phone number.";

    formMessage.style.color = "#c0392b";
    return;
  }

  const isErrand = division === "CALL AN ERRAND";

  let bookingDetails = "";

  bookingDetails += "NEW ABUJAHOMEFIX BOOKING REQUEST\n\n";

  bookingDetails += "CUSTOMER INFORMATION\n";
  bookingDetails += "Name: " + customerName + "\n";
  bookingDetails += "Phone: " + customerPhone + "\n";
  bookingDetails += "Address: " + customerAddress + "\n\n";

  bookingDetails += "BOOKING INFORMATION\n";
  bookingDetails += "Division: " + division + "\n";
  bookingDetails += "Service: " + category + "\n";

  if (isErrand) {
    bookingDetails += "Booking type: " + selectedType + "\n";

    if (selectedType === "Hourly Assistance") {
      bookingDetails += "Hours requested: " + selectedHours + "\n";
    }
  }

  if (isErrand && category === "Market & Shopping") {
    bookingDetails +=
      "Shopping budget: NGN " +
      (shoppingBudget || "Not specified") + "\n";
  }

  bookingDetails += "Preferred date: " + date + "\n";
  bookingDetails += "Preferred time: " + time + "\n\n";

  bookingDetails += "TASK DESCRIPTION\n";
  bookingDetails += description + "\n\n";

  bookingDetails +=
    "Please contact the customer to confirm availability and pricing.\n";

  const subject = encodeURIComponent(
    "New AbujaHomeFix Booking - " + category
  );

  const body = encodeURIComponent(bookingDetails);

  const emailLink =
    "mailto:abujahomefix@gmail.com?subject=" +
    subject +
    "&body=" +
    body;

  formMessage.style.color = "#197b57";

  formMessage.textContent =
    "Your booking details are ready. Your email app will open so you can send your request.";

  window.location.href = emailLink;
});

// INITIALIZE PAGE

updateServiceCategories();

console.log("AbujaHomeFix website is ready.");
console.log("Professional Home Services initialized.");
console.log("CALL AN ERRAND initialized.");
