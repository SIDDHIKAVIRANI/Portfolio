document.addEventListener("DOMContentLoaded", () => {

  const themeCheckbox = document.getElementById("theme-checkbox");

  if (themeCheckbox) {
    // Load saved theme
    if (localStorage.getItem("theme") === "light") {
      document.body.classList.add("light-mode");
      themeCheckbox.checked = true;
    }

    // Toggle theme
    themeCheckbox.addEventListener("change", () => {
      document.body.classList.toggle("light-mode");

      if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
      } else {
        localStorage.setItem("theme", "dark");
      }
    });
  }

  // ✅ Contact Form Alert
  const form = document.querySelector(".contact-form");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault(); // stop page reload

      alert("Thank you! Your message has been sent successfully.");

      form.reset(); // clear form
    });
  }

});
