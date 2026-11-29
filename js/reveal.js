/* -----------------------------------------
   ✨ REVEAL – sektionerna tonar in mjukt när man scrollar fram till dem
   Klassen .reveal-ready sätts bara när JavaScript körs, så utan JS
   syns allt som vanligt. Den som valt minskad rörelse får ingen animation.
----------------------------------------- */

export function initReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const items = document.querySelectorAll(
        ".oneui-section .oneui-head, .oneui-section .glass, .contact-section .contact-title, .contact-section .device-frame"
    );

    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);   // tonas in en gång
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    items.forEach((item) => observer.observe(item));
}
