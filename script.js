document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!menuToggle || !navLinks) {
    console.warn("menuToggle atau navLinks tidak ditemukan di DOM.");
    return;
  }

  menuToggle.addEventListener("click", () => {
    const isActive = navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
    // aksesibilitas: beri tahu screen reader state menu
    menuToggle.setAttribute("aria-expanded", isActive ? "true" : "false");
  });

  // Tutup menu saat klik salah satu link (berguna di mobile)
  navLinks.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
});
