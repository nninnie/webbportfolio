/* -----------------------------------------
   🧭 SCROLL – hopp till sektionerna och pilen som följer med
   Varje sektion har luft ovanför rubriken (40vh, 12vh på mobil). Vanliga #-länkar
   hamnar därför i luften. Här räknar vi i stället från rubriken
   och centrerar sektionen på skärmen.
----------------------------------------- */

const SECTION_IDS = ["about", "skills", "now", "portfolio", "reference", "contact"];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function navHeight() {
    const nav = document.querySelector(".navbar");
    return nav ? nav.offsetHeight : 0;
}

// Sektionens innehåll börjar vid rubriken, luften ovanför räknas inte
function contentBox(section) {
    const heading = section.querySelector(".oneui-head, .contact-title") || section;
    const top = heading.getBoundingClientRect().top + window.scrollY;
    const bottom = section.getBoundingClientRect().bottom + window.scrollY;
    return { top, height: bottom - top };
}

// Får sektionen plats centreras den, annars hamnar rubriken precis under menyn
function scrollToSection(section, smooth = true) {
    const nav = navHeight();
    const { top, height } = contentBox(section);
    const space = window.innerHeight - nav;
    const offset = height < space ? (space - height) / 2 : 16;

    window.scrollTo({
        top: top - nav - offset,
        behavior: smooth && !reducedMotion ? "smooth" : "auto"
    });
}

// Nästa sektion är den första vars rubrik ligger nedanför mitten av skärmen
// (en sektion som redan är centrerad räknas alltså inte)
function nextSection() {
    const limit = window.scrollY + window.innerHeight / 2;
    return SECTION_IDS
        .map((id) => document.getElementById(id))
        .find((section) => section && contentBox(section).top > limit);
}

export function initScroll() {
    const mobileMenu = document.getElementById("mobileMenu");
    const hamburgerBtn = document.getElementById("hamburgerBtn");

    // Alla länkar till en sektion (pilen i hero och menyn) använder samma hopp
    document.addEventListener("click", (event) => {
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;

        const id = link.getAttribute("href").slice(1);
        if (!SECTION_IDS.includes(id)) return;

        event.preventDefault();
        scrollToSection(document.getElementById(id));
        history.pushState(null, "", `#${id}`);

        // Stäng mobilmenyn efter ett val
        if (mobileMenu && mobileMenu.style.display === "flex") {
            mobileMenu.style.display = "none";
            hamburgerBtn?.setAttribute("aria-expanded", "false");
        }
    });

    // Öppnas sidan med en länk som nninnie.se/#about hamnar vi rätt direkt
    window.addEventListener("load", () => {
        const section = document.getElementById(location.hash.slice(1));
        if (section && SECTION_IDS.includes(section.id)) scrollToSection(section, false);
    });

    // Pilen som följer med: syns överallt, även i hero, men inte vid sista sektionen
    const arrow = document.getElementById("nextSection");
    const hero = document.querySelector(".lockscreen");
    if (!arrow) return;

    // Pilen döljs när den skulle hamna ovanpå ett kort eller en rubrik
    function coversContent() {
        const box = arrow.getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + box.height / 2;
        return document.elementsFromPoint(x, y)
            .some((el) => el !== arrow && !arrow.contains(el) && el.closest(".glass, .oneui-head, .contact-title, .device-frame, .lock"));
    }

    function updateArrow() {
        arrow.classList.toggle("is-hidden", !nextSection() || coversContent());
    }

    arrow.addEventListener("click", () => {
        const section = nextSection();
        if (section) scrollToSection(section);
    });

    window.addEventListener("scroll", () => requestAnimationFrame(updateArrow), { passive: true });
    window.addEventListener("resize", updateArrow);
    updateArrow();

    // Den sektion man står i markeras i menyn (tunn gradientlinje under länken)
    const links = document.querySelectorAll('.nav-links a[href^="#"], .mobile-menu a[href^="#"]');
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const markActive = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((link) => {
                const active = link.getAttribute("href") === "#" + entry.target.id;
                link.classList.toggle("is-active", active);
                if (active) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach((section) => markActive.observe(section));
}
