/* -----------------------------------------
   🍔 NAVBAR – mobilmeny, skugga och glödlinje vid scroll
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

    // Klassen .scrolled ger navbaren bakgrund när man scrollat ner
    // Glödlinjen: --scroll går från 0 (överst) till 1 (längst ner)
    function onScroll() {
        nav.classList.toggle("scrolled", window.scrollY > 10);

        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? window.scrollY / max : 0;
        nav.style.setProperty("--scroll", progress.toFixed(3));
    }

    window.addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
    onScroll();
}
