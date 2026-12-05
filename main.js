"use strict";

// Mobile navigation accessibility and footer year.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.getElementById("menuBtn");
  const navigation = document.getElementById("navlinks");

  if (menuButton && navigation) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Live local time/date widget, if the portfolio includes its clock markup.
  const timeElement = document.getElementById("clockTime");
  const dateElement = document.getElementById("clockDate");

  function updateClock() {
    const now = new Date();
    if (timeElement) {
      timeElement.textContent = now.toLocaleTimeString([], {
        hour: "2-digit", minute: "2-digit", second: "2-digit"
      });
    }
    if (dateElement) {
      dateElement.textContent = now.toLocaleDateString([], {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      });
    }
  }
  updateClock();
  window.setInterval(updateClock, 1000);
});
