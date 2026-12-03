"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isExpanded);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
        menuToggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });

  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  if (contactForm instanceof HTMLFormElement && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      formStatus.textContent = "Your enquiry has not been sent because this front-end demo has no mail service. Please email hello@dbltech.example to contact the team.";
      contactForm.reset();
    });
  }

  const searchInput = document.querySelector("#insights-search");
  const insightCards = Array.from(document.querySelectorAll("[data-insight]"));
  const categoryButtons = Array.from(document.querySelectorAll("button[data-category]"));
  const emptyMessage = document.querySelector("#insights-empty");
  let activeCategory = "all";

  const filterInsights = () => {
    if (!searchInput || insightCards.length === 0) return;

    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    insightCards.forEach((card) => {
      const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
      const matchesQuery = card.textContent.toLocaleLowerCase().includes(query);
      const isVisible = matchesCategory && matchesQuery;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
  };

  if (searchInput && insightCards.length > 0) {
    searchInput.addEventListener("input", filterInsights);

    categoryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.dataset.category || "all";
        categoryButtons.forEach((categoryButton) => {
          const isActive = categoryButton === button;
          categoryButton.classList.toggle("is-active", isActive);
          categoryButton.setAttribute("aria-pressed", String(isActive));
        });
        filterInsights();
      });
    });
  }
});
