/* -----------------------------------------
   ✨ STJÄRNBILDEN – punkter och linjer som rör sig väldigt långsamt bakom sidan
   Punkter som är nära varandra kopplas ihop med en linje.
   Färgen följer temat. Den som valt minskad rörelse får en stilla bild.
----------------------------------------- */

const ANTAL = 40;          // antal punkter
const AVSTAND = 170;       // max avstånd för en linje (px)
const FART = 0.12;         // hur fort punkterna rör sig

export function initStarfield() {
    const canvas = document.createElement("canvas");
    canvas.id = "starfield";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    const stilla = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let punkter = [];

    // Canvasen är lika stor som fönstret
    function storlek() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // Varje punkt har en plats (x, y) och en riktning (dx, dy)
    function skapaPunkter() {
        punkter = Array.from({ length: ANTAL }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            dx: (Math.random() - 0.5) * FART,
            dy: (Math.random() - 0.5) * FART
        }));
    }

    function rita() {
        const ljust = document.body.classList.contains("light");
        // Ljust läge: violett, sidans teknikfärg (rosa är huvudfärgen).
        // Ljust läge har mörkare toner, så att den syns lika bra på den ljusa bakgrunden
        const linje = ljust ? "124, 58, 237" : "154, 140, 255";    // violett / lila
        const prick = ljust ? "#7c3aed" : "#c9c6ff";              // samma violett / ljuslila

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Linjerna: ju närmare punkterna är, desto tydligare linje
        for (let i = 0; i < punkter.length; i++) {
            for (let j = i + 1; j < punkter.length; j++) {
                const a = punkter[i], b = punkter[j];
                const d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < AVSTAND) {
                    ctx.strokeStyle = `rgba(${linje}, ${1 - d / AVSTAND})`;
                    ctx.lineWidth = ljust ? 1 : 0.7;   // lite tjockare på ljus bakgrund
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }

        // Punkterna
        ctx.fillStyle = prick;
        punkter.forEach((p) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, ljust ? 2.4 : 2, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // Flyttar punkterna lite varje bildruta. Vid kanten vänder de.
    function flytta() {
        punkter.forEach((p) => {
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        });
        rita();
        requestAnimationFrame(flytta);
    }

    storlek();
    skapaPunkter();

    window.addEventListener("resize", () => {
        storlek();
        skapaPunkter();
        rita();
    });

    if (stilla) {
        rita();
        // Ritas om när temat byts, så att färgen följer med
        new MutationObserver(rita).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    } else {
        flytta();
    }
}
