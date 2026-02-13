document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("themeToggle").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});

document.getElementById("menuBtn").addEventListener("click", function() {
  document.getElementById("menu").classList.toggle("show");
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("formMessage").textContent =
    "Thank you for your message. I will respond soon.";
  this.reset();
});

const hour = new Date().getHours();
let greeting = "Welcome";
if (hour < 12) greeting = "Good Morning";
else if (hour < 18) greeting = "Good Afternoon";
else greeting = "Good Evening";

document.getElementById("greeting").textContent = greeting;
