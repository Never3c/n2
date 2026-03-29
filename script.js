document.addEventListener("DOMContentLoaded", () => {

  /* ========================
     NAV ACTIVE STATE
  ======================== */
  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("nav-active"));
      link.classList.add("nav-active");
    });
  });

  /* ========================
     FADE-IN ON LOAD
  ======================== */
  const elements = document.querySelectorAll("section, .card, table");

  elements.forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`;
    el.classList.add("fade-in");
  });

  /* ========================
     SEARCH FILTER (PAYOUT PAGE)
  ======================== */
  const searchInput = document.querySelector("input[placeholder*='Sök']");
  
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const value = this.value.toLowerCase();
      const rows = document.querySelectorAll("tbody tr");

      rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(value) ? "" : "none";
      });
    });
  }

  /* ========================
     BUTTON CLICK FEEDBACK
  ======================== */
  const buttons = document.querySelectorAll("button");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.style.transform = "scale(0.92)";
      setTimeout(() => {
        btn.style.transform = "";
      }, 150);
    });
  });

  /* ========================
     DARK MODE TOGGLE (optional)
  ======================== */
  const toggleDark = document.createElement("button");
  toggleDark.innerText = "🌙";
  toggleDark.style.position = "fixed";
  toggleDark.style.bottom = "20px";
  toggleDark.style.right = "20px";
  toggleDark.style.zIndex = "999";
  toggleDark.style.padding = "10px";
  toggleDark.style.borderRadius = "50%";
  toggleDark.style.background = "#000";
  toggleDark.style.color = "#fff";

  document.body.appendChild(toggleDark);

  toggleDark.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
  });

});