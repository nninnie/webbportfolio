/* -----------------------------------------
   💬 REFERENSER – ett nätverk av personer
   Läser referenserna som redan finns i HTML (och är översatta av i18n.js)
   och bygger om dem: citatet stort överst och personerna som punkter
   i ett nätverk under, som stjärnbilden i bakgrunden.
   Den valda personen lyser och har linjer till de andra.
   Utan JavaScript syns de vanliga bubblorna.
   Nätverket byter person av sig själv, men stannar när man pekar på det
   och för den som valt minskad rörelse.
----------------------------------------- */

import { isEnglishPage } from "./utils.js?v=2";

const BYT_EFTER = 7000;   // millisekunder mellan bytena
const SVG = "http://www.w3.org/2000/svg";

export function initReferences() {
    const chat = document.querySelector("#reference .chat");
    if (!chat) return;

    // Hämta namn, roll, citat och initialer från varje meddelande
    const personer = [...chat.querySelectorAll(".msg")].map((msg) => {
        const sign = msg.querySelector(".msg-sign");
        const namn = sign.querySelector(".sig").textContent;
        const roll = sign.textContent.replace(namn, "").replace(/^,\s*/, "");
        return {
            initialer: msg.querySelector(".msg-avatar").textContent,
            namn,
            roll,
            kortRoll: roll.split(",")[0],                       // "VD, Qualified…" → "VD"
            // Citattecknen tas bort, det stora tecknet ovanför räcker
            citat: msg.querySelector("blockquote p").innerHTML.trim().replace(/^[”“"]\s*|\s*[”“"]$/g, "")
        };
    });
    if (!personer.length) return;

    const t = isEnglishPage ? { lista: "References" } : { lista: "Referenser" };

    // Bygg den nya strukturen.
    // Alla citat ligger på samma plats (grid), så rutan blir lika hög som det längsta
    // och hoppar inte när personen byts.
    chat.classList.add("nat");
    chat.innerHTML = `
        <div class="nat-quotes" aria-live="polite">
            <span class="nat-mark" aria-hidden="true">”</span>
            ${personer.map((p) => `
                <div class="nat-q">
                    <blockquote><p>${p.citat}</p></blockquote>
                    <p class="msg-sign nat-sign"><span class="sig">${p.namn}</span><span class="nat-role">${p.roll}</span></p>
                </div>`).join("")}
        </div>
        <div class="nat-stage">
            <svg class="nat-lines" aria-hidden="true">
                <defs>
                    <linearGradient id="natGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
                        <stop offset="0" class="nat-stop-1"/>
                        <stop offset="0.5" class="nat-stop-2"/>
                        <stop offset="1" class="nat-stop-3"/>
                    </linearGradient>
                </defs>
                <g class="nat-faint"></g>
                <g class="nat-on"></g>
            </svg>
            <div class="nat-nodes" role="tablist" aria-label="${t.lista}">
                ${personer.map((p, i) => `
                    <button type="button" class="nat-node nat-node-${i + 1}" role="tab" data-index="${i}" aria-label="${p.namn}, ${p.roll}">
                        <span class="nat-av" aria-hidden="true">${p.initialer}</span>
                        <span class="nat-name" aria-hidden="true">${p.namn.split(" ")[0]}</span>
                        <span class="nat-short" aria-hidden="true">${p.kortRoll}</span>
                    </button>`).join("")}
            </div>
        </div>`;

    const stage = chat.querySelector(".nat-stage");
    const svg = chat.querySelector(".nat-lines");
    const grad = chat.querySelector("#natGrad");
    const svagaLinjer = chat.querySelector(".nat-faint");
    const valdaLinjer = chat.querySelector(".nat-on");
    const noder = [...chat.querySelectorAll(".nat-node")];
    const citat = [...chat.querySelectorAll(".nat-q")];
    let aktiv = 0;

    // Mitten och radien av en persons cirkel, räknat från nätverkets övre vänstra hörn
    function mitten(nod) {
        const s = stage.getBoundingClientRect();
        const r = nod.querySelector(".nat-av").getBoundingClientRect();
        return { x: r.left + r.width / 2 - s.left, y: r.top + r.height / 2 - s.top, r: r.width / 2 };
    }

    // En linje mellan två cirklar, som börjar och slutar vid kanten (inte i mitten)
    function linje(a, b) {
        const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const dx = (b.x - a.x) / d, dy = (b.y - a.y) / d;
        const l = document.createElementNS(SVG, "line");
        l.setAttribute("x1", a.x + dx * a.r); l.setAttribute("y1", a.y + dy * a.r);
        l.setAttribute("x2", b.x - dx * b.r); l.setAttribute("y2", b.y - dy * b.r);
        return l;
    }

    // Ritar linjerna: svaga mellan alla, starka från den valda personen.
    // Räknas om när rutan ändrar storlek, så att linjerna alltid träffar cirklarna.
    function ritaLinjer() {
        const w = stage.clientWidth, h = stage.clientHeight;
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
        grad.setAttribute("x2", w);
        const punkter = noder.map(mitten);
        svagaLinjer.replaceChildren();
        valdaLinjer.replaceChildren();
        punkter.forEach((a, i) => punkter.forEach((b, j) => {
            if (j <= i) return;
            const vald = i === aktiv || j === aktiv;
            (vald ? valdaLinjer : svagaLinjer).append(linje(a, b));
        }));
    }

    // Visar en person: citatet överst och den lysande punkten
    function visa(index) {
        aktiv = (index + personer.length) % personer.length;
        noder.forEach((n, i) => {
            n.classList.toggle("is-active", i === aktiv);
            n.setAttribute("aria-selected", i === aktiv);
            n.tabIndex = i === aktiv ? 0 : -1;
        });
        citat.forEach((c, i) => {
            c.classList.toggle("is-active", i === aktiv);
            c.setAttribute("aria-hidden", i !== aktiv);
        });
        ritaLinjer();
    }

    noder.forEach((n) => n.addEventListener("click", () => { visa(Number(n.dataset.index)); starta(); }));

    // Piltangenterna flyttar mellan personerna, som i en vanlig flikrad
    chat.querySelector(".nat-nodes").addEventListener("keydown", (e) => {
        const steg = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!steg) return;
        e.preventDefault();
        visa(aktiv + steg);
        noder[aktiv].focus();
    });

    // Swipe på mobil: dra åt vänster = nästa, åt höger = föregående
    let startX = null;
    chat.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    chat.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) { visa(dx < 0 ? aktiv + 1 : aktiv - 1); starta(); }
        startX = null;
    });

    // Byter av sig själv, men inte vid minskad rörelse eller när man pekar på nätverket
    let timer = null;
    const stilla = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function starta() {
        clearInterval(timer);
        if (!stilla) timer = setInterval(() => visa(aktiv + 1), BYT_EFTER);
    }

    chat.addEventListener("mouseenter", () => clearInterval(timer));
    chat.addEventListener("mouseleave", starta);
    chat.addEventListener("focusin", () => clearInterval(timer));
    chat.addEventListener("focusout", starta);

    new ResizeObserver(ritaLinjer).observe(stage);

    visa(0);   // Robin först
    starta();
}
