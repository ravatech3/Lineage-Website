// Accessible menu toggling for mobile and submenus
(function () {
  "use strict";

  var menuToggle = document.querySelector(".menu-toggle");
  var mainNav = document.querySelector(".main-nav");
  var submenuParents = document.querySelectorAll(".main-nav .has-submenu");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var isActive = mainNav.classList.toggle("active");
      // Update aria-expanded on the toggle button for screen readers
      menuToggle.setAttribute("aria-expanded", isActive ? "true" : "false");
    });

    // Allow keyboard activation (Enter / Space) on the button
    menuToggle.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        menuToggle.click();
      }
    });
  }

  // For each submenu parent, add a button toggle for keyboard users if not present
  submenuParents.forEach(function (parent) {
    var link = parent.querySelector("a");
    var submenu = parent.querySelector(".submenu");

    if (!link || !submenu) return;

    // Make the parent link a toggle if it doesn't already have aria-expanded
    link.setAttribute("aria-haspopup", "true");
    link.setAttribute("aria-expanded", "false");
    link.addEventListener("click", function (e) {
      // On small screens, prevent navigation and toggle submenu
      if (window.matchMedia("(max-width: 768px)").matches) {
        e.preventDefault();
        var isOpen = parent.classList.toggle("active");
        link.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }
    });

    // Allow toggling with Enter/Space for keyboard users
    link.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        if (window.matchMedia("(max-width: 768px)").matches) {
          e.preventDefault();
          link.click();
        }
      }
    });

    // Close submenu when clicking outside
    document.addEventListener("click", function (e) {
      if (!parent.contains(e.target) && parent.classList.contains("active")) {
        parent.classList.remove("active");
        link.setAttribute("aria-expanded", "false");
      }
    });
  });
})();
