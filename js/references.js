/* -----------------------------------------
   💬 REFERENSER – hologramkort med kontaktlista
   Läser referenserna som redan finns i HTML (och är översatta av i18n.js)
   och bygger om dem: en lista med personer till vänster och den valda
   personen stort i ett glaskort. Utan JavaScript syns de vanliga bubblorna.
   Kortet byter person av sig själv, men stannar när man pekar på det
   och för den som valt minskad rörelse.
----------------------------------------- */

import { isEnglishPage } from "./utils.js";

const BYT_EFTER = 7000;   // millisekunder mellan bytena

export function initReferences() {
    const chat = document.querySelector("#reference .chat");
    if (!chat) return;

    // Hämta namn, roll, citat och initialer från varje meddelande
    const personer = [...chat.querySelectorAll(".msg")].map((msg) => {
        const sign = msg.querySelector(".msg-sign");
        const namn = sign.querySelector(".sig").textContent;
        return {
            initialer: msg.querySelector(".msg-avatar").textContent,
            avatar: [...msg.querySelector(".msg-avatar").classList].find((c) => c.startsWith("av-")),
            namn,
            roll: sign.textContent.replace(namn, "").replace(/^,\s*/, ""),
            citat: msg.querySelector("blockquote p").innerHTML
        };
    });
    if (!personer.length) return;

    const t = isEnglishPage
        ? { lista: "References", forra: "Previous reference", nasta: "Next reference" }
        : { lista: "Referenser", forra: "Föregående referens", nasta: "Nästa referens" };

    // Bygg den nya strukturen
    chat.classList.add("holo");
    chat.innerHTML = `
        <div class="holo-list" role="tablist" aria-label="${t.lista}">
            ${personer.map((p, i) => `
                <button type="button" class="holo-contact" role="tab" data-index="${i}">
                    <span class="holo-av msg-avatar ${p.avatar}" aria-hidden="true">${p.initialer}</span>
                    <span class="holo-who">${p.namn.split(" ")[0]}<small>${p.roll}</small></span>
                </button>`).join("")}
        </div>
        <article class="holo-card" aria-live="polite">
            <div class="holo-head">
                <span class="holo-av holo-av-big msg-avatar" aria-hidden="true"></span>
                <div><strong class="holo-name"></strong><span class="holo-role"></span></div>
            </div>
            <blockquote class="holo-quote"><p></p></blockquote>
            <p class="holo-sign msg-sign"><span class="sig"></span></p>
            <div class="holo-dots" aria-hidden="true">${personer.map(() => "<i></i>").join("")}</div>
            <div class="holo-arrows">
                <button type="button" class="holo-prev" aria-label="${t.forra}">‹</button>
                <button type="button" class="holo-next" aria-label="${t.nasta}">›</button>
            </div>
        </article>`;

    const kort = chat.querySelector(".holo-card");
    const kontakter = chat.querySelectorAll(".holo-contact");
    const prickar = chat.querySelectorAll(".holo-dots i");
    let aktiv = 0;

    // Visar en person i kortet och markerar den i listan
    function visa(index) {
        aktiv = (index + personer.length) % personer.length;
        const p = personer[aktiv];

        const stor = kort.querySelector(".holo-av-big");
        stor.className = `holo-av holo-av-big msg-avatar ${p.avatar}`;
        stor.textContent = p.initialer;
        kort.querySelector(".holo-name").textContent = p.namn;
        kort.querySelector(".holo-role").textContent = p.roll;
        kort.querySelector(".holo-quote p").innerHTML = p.citat;
        kort.querySelector(".sig").textContent = p.namn;

        kontakter.forEach((k, i) => {
            k.classList.toggle("is-active", i === aktiv);
            k.setAttribute("aria-selected", i === aktiv);
        });
        prickar.forEach((d, i) => d.classList.toggle("is-active", i === aktiv));

        // Liten intoning när personen byts
        kort.classList.remove("is-switching");
        void kort.offsetWidth;
        kort.classList.add("is-switching");
    }

    kontakter.forEach((k) => k.addEventListener("click", () => { visa(Number(k.dataset.index)); starta(); }));
    chat.querySelector(".holo-prev").addEventListener("click", () => { visa(aktiv - 1); starta(); });
    chat.querySelector(".holo-next").addEventListener("click", () => { visa(aktiv + 1); starta(); });

    // Swipe på mobil: dra åt vänster = nästa, åt höger = föregående
    let startX = null;
    kort.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    kort.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) { visa(dx < 0 ? aktiv + 1 : aktiv - 1); starta(); }
        startX = null;
    });

    // Byter av sig själv, men inte vid minskad rörelse eller när man pekar på kortet
    let timer = null;
    const stilla = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function starta() {
        clearInterval(timer);
        if (!stilla) timer = setInterval(() => visa(aktiv + 1), BYT_EFTER);
    }

    chat.addEventListener("mouseenter", () => clearInterval(timer));
    chat.addEventListener("mouseleave", starta);
    chat.addEventListener("focusin", () => clearInterval(timer));

    visa(0);
    starta();
}
