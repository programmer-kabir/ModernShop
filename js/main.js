// Scroll Animation
function animateOnScroll() {
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const windowHeight = window.innerHeight;
    const scrollTop = window.pageYOffset;

    if (scrollTop > sectionTop - windowHeight + sectionHeight / 3) {
      section.classList.add("visible");
    }
  });
}

// Countdown Timer
function updateCountdown() {
  const countdownElements = {
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
    days: document.getElementById("days"),
    hours2: document.getElementById("hours2"),
    minutes2: document.getElementById("minutes2"),
  };

  // Simulate countdown
  let hours = parseInt(countdownElements.hours.textContent);
  let minutes = parseInt(countdownElements.minutes.textContent);
  let seconds = parseInt(countdownElements.seconds.textContent);

  seconds--;
  if (seconds < 0) {
    seconds = 59;
    minutes--;
    if (minutes < 0) {
      minutes = 59;
      hours--;
      if (hours < 0) {
        hours = 23;
      }
    }
  }

  countdownElements.hours.textContent = hours.toString().padStart(2, "0");
  countdownElements.minutes.textContent = minutes.toString().padStart(2, "0");
  countdownElements.seconds.textContent = seconds.toString().padStart(2, "0");
}

// FAQ Toggle
function toggleFAQ(element) {
  const answer = element.nextElementSibling;
  const isActive = answer.classList.contains("active");

  // Close all FAQ answers
  document.querySelectorAll(".faq-answer").forEach((ans) => {
    ans.classList.remove("active");
  });

  // Open clicked FAQ if it wasn't active
  if (!isActive) {
    answer.classList.add("active");
  }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobile-menu");
  mobileMenu.classList.toggle("hidden");
}

// Event Listeners
window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);

// Start countdown timer
setInterval(updateCountdown, 1000);

// Newsletter form submission
document
  .querySelector(".newsletter-form button")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const email = document.querySelector(".newsletter-input").value;
    if (email) {
      alert("Thank you for subscribing!");
      document.querySelector(".newsletter-input").value = "";
    }
  });

// Add to cart buttons
document.querySelectorAll(".btn").forEach((button) => {
  if (
    button.textContent.includes("Add to Cart") ||
    button.textContent.includes("Buy Now")
  ) {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      this.textContent = "Added! ✓";
      this.style.background = "#28a745";
      setTimeout(() => {
        this.textContent = this.textContent.includes("Added")
          ? "Add to Cart"
          : "Buy Now";
        this.style.background = "";
      }, 2000);
    });
  }
});
