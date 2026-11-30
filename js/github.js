/* -----------------------------------------
   🟩 GITHUB-AKTIVITET – bidragen senaste året
   Hämtar mina GitHub-bidrag från ett gratis öppet API (ingen nyckel behövs)
   och ritar rutnätet själv, så att det får sajtens färger.
   Uppdateras automatiskt varje gång sidan öppnas.
   Om API:t inte svarar förblir kortet dolt.
----------------------------------------- */

import { isEnglishPage } from "./utils.js";

const GITHUB_URL = "https://github-contributions-api.jogruber.de/v4/nninnie?y=last";

// Samma gräns som vädret: efter 5 sekunder ger vi upp
const TIMEOUT_MS = 5000;

export async function initGithub() {
    const card = document.getElementById("ghCard");
    const grid = document.getElementById("ghGrid");
    const total = document.getElementById("ghTotal");
    if (!card || !grid || !total) return;

    try {
        const response = await fetch(GITHUB_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        // data.contributions = en lista med { date, count, level } för varje dag
        const data = await response.json();
        const days = data.contributions;
        const sum = data.total.lastYear;

        const number = sum.toLocaleString(isEnglishPage ? "en-US" : "sv-SE");
        const label = isEnglishPage
            ? `${number} contributions in the last year`
            : `${number} bidrag senaste året`;

        total.textContent = label;
        grid.setAttribute("aria-label", `GitHub: ${label}`);

        // Rutnätet har en kolumn per vecka och börjar på söndag, som på GitHub.
        // Tomma rutor först, så att första dagen hamnar på rätt veckodag.
        // getUTCDay, eftersom "2025-11-30" läses som midnatt UTC
        const firstWeekday = new Date(days[0].date).getUTCDay();
        const cells = [];

        for (let i = 0; i < firstWeekday; i++) {
            cells.push('<span class="gh-day gh-empty"></span>');
        }

        days.forEach((day) => {
            const text = isEnglishPage
                ? `${day.count} contributions ${day.date}`
                : `${day.count} bidrag ${day.date}`;
            cells.push(`<span class="gh-day" data-level="${day.level}" title="${text}"></span>`);
        });

        grid.innerHTML = cells.join("");
        card.hidden = false;

        // På smala skärmar scrollar rutnätet – visa de senaste veckorna först
        grid.scrollLeft = grid.scrollWidth;

    } catch (err) {
        console.error("GitHub error:", err);
        // Kortet förblir dolt, så att sidan inte ser trasig ut
    }
}
