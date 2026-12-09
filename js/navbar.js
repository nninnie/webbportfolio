/* -----------------------------------------
   🍔 NAVBAR – mobilmeny och skugga vid scroll
----------------------------------------- */

export function initNavbar() {
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const nav = document.querySelector(".navbar");

    // Öppna/stäng mobilmenyn. aria-expanded berättar läget för skärmläsare
    // ☰ blir ✕ när menyn är öppen
    function setMenu(open) {
        mobileMenu.style.display = open ? "flex" : "none";
        hamburgerBtn.setAttribute("aria-expanded", open);
        hamburgerBtn.textContent = open ? "✕" : "☰";
    }

    hamburgerBtn.addEventListener("click", () => {
        setMenu(mobileMenu.style.display !== "flex");
    });

    // Menyn stängs när man har valt en sektion
    mobileMenu.querySelectorAll("a[href^=\"#\"]").forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
    });

    // Klassen .scrolled ger navbaren skugga när man scrollat ner
    window.addEventListener("scroll", () => {
        nav.classList.toggle("scrolled", window.scrollY > 10);
    }, { passive: true });
}
