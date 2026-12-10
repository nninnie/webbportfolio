/* -----------------------------------------
   🟩 GITHUB-AKTIVITET – bidragen senaste året
   Hämtar mina GitHub-bidrag från ett gratis öppet API (ingen nyckel behövs)
   och ritar rutnätet själv, så att det får sajtens färger.
   Uppdateras automatiskt varje gång sidan öppnas.
   Om API:t inte svarar förblir kortet dolt.
----------------------------------------- */

import { isEnglishPage } from "./utils.js?v=2";

const GITHUB_URL = "https://github-contributions-api.jogruber.de/v4/nninnie?y=last";

// GitHubs eget API: mina repon, det senast uppdaterade först
const REPOS_URL = "https://api.github.com/users/nninnie/repos?sort=pushed&per_page=100";

const DAYS_IN_YEAR = 365;
const REPOS_TO_SHOW = 2;   // två repon med datum ryms på en rad

// Samma gräns som vädret: efter 5 sekunder ger vi upp
const TIMEOUT_MS = 5000;

const LOCALE = isEnglishPage ? "en-US" : "sv-SE";

// Texterna som JavaScript skriver, på båda språken
const TEXT = isEnglishPage
    ? { total: "contributions in the last year", day: "contributions", last30: "Last 30 d", active: "Active days", repos: "Public repos", repoUnit: "repos", latest: "Latest commit", today: "Today", yesterday: "Yesterday", at: "at" }
    : { total: "bidrag senaste året", day: "bidrag", last30: "Senaste 30 d", active: "Aktiva dagar", repos: "Publika repon", repoUnit: "repon", latest: "Senaste commit", today: "Idag", yesterday: "Igår", at: "kl" };

// En siffra med text under, samma utseende för alla fyra
const statHtml = (name, value, unit) =>
    `<div class="gh-stat"><dt>${name}</dt><dd><b>${value}</b> <span>${unit}</span></dd></div>`;

const formatNumber = (n) => n.toLocaleString(LOCALE);

export async function initGithub() {
    // Repona hämtas samtidigt, men för sig: om det ena API:t inte svarar fungerar det andra ändå
    showRecentRepos();

    const card = document.getElementById("ghCard");
    const cal = document.getElementById("ghCal");
    const months = document.getElementById("ghMonths");
    const grid = document.getElementById("ghGrid");
    const total = document.getElementById("ghTotal");
    const stats = document.getElementById("ghStats");
    if (!card || !cal || !months || !grid || !total || !stats) return;

    try {
        const response = await fetch(GITHUB_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        // data.contributions = en lista med { date, count, level } för varje dag.
        // API:t skickar ibland ett par dagar extra, så vi tar exakt de senaste 365
        const data = await response.json();
        const days = data.contributions.slice(-DAYS_IN_YEAR);
        const sum = days.reduce((total, day) => total + day.count, 0);

        const label = `${formatNumber(sum)} ${TEXT.total}`;
        total.textContent = label;
        grid.setAttribute("aria-label", `GitHub: ${label}`);

        drawCalendar(days, cal, months, grid);
        // Bidragens två siffror först. Repo-siffrorna läggs till sist av showRecentRepos
        stats.insertAdjacentHTML("afterbegin", statsHtml(days));

        card.hidden = false;

        // På smala skärmar scrollar rutnätet – visa de senaste veckorna först
        cal.scrollLeft = cal.scrollWidth;

    } catch (err) {
        console.error("GitHub error:", err);
        // Kortet förblir dolt, så att sidan inte ser trasig ut
    }
}

// "Senast aktiv i": de tre repon jag senast har pushat till, som länkar.
// Samma data ger två siffror: antal publika repon och när jag senast committade.
// Forks och profil-repot (nninnie/nninnie) räknas inte
async function showRecentRepos() {
    const box = document.getElementById("ghRepos");
    const list = document.getElementById("ghRepoList");
    const stats = document.getElementById("ghStats");
    if (!box || !list || !stats) return;

    try {
        const response = await fetch(REPOS_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const repos = (await response.json())
            .filter((repo) => !repo.fork && repo.name.toLowerCase() !== "nninnie");
        if (!repos.length) return;

        stats.insertAdjacentHTML("beforeend",
            statHtml(TEXT.repos, formatNumber(repos.length), TEXT.repoUnit) + latestCommitHtml(repos[0].pushed_at));

        list.innerHTML = repos
            .slice(0, REPOS_TO_SHOW)
            .map((repo) => {
                const date = new Date(repo.pushed_at).toLocaleString(LOCALE, { day: "numeric", month: "short" });
                return `<a class="gh-repo" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}<span>${date}</span></a>`;
            })
            .join("");
        box.hidden = false;

    } catch (err) {
        console.error("GitHub repos error:", err);
        // Raden förblir dold
    }
}

// Rutnätet har en kolumn per vecka och börjar på söndag, som på GitHub.
// Ovanför står månadens namn vid veckan där månaden börjar.
function drawCalendar(days, cal, months, grid) {
    // getUTCDay, eftersom "2025-11-30" läses som midnatt UTC
    const offset = new Date(days[0].date).getUTCDay();
    const weeks = Math.ceil((offset + days.length) / 7);
    cal.style.setProperty("--weeks", weeks);

    // Tomma rutor först, så att första dagen hamnar på rätt veckodag
    const cells = Array(offset).fill('<span class="gh-day gh-empty"></span>');
    const labels = [];
    let lastLabel = -3;

    days.forEach((day, i) => {
        const date = new Date(day.date);
        const column = Math.floor((offset + i) / 7) + 1;

        // Månadens namn där den börjar. Hoppas över om förra namnet står för nära
        // eller om det är för nära slutet, så att namnen inte krockar
        if (date.getUTCDate() === 1 && column - lastLabel >= 3 && column < weeks - 1) {
            lastLabel = column;
            const name = date.toLocaleString(LOCALE, { month: "short", timeZone: "UTC" }).replace(".", "").slice(0, 3); // tre bokstäver får alltid plats
            labels.push(`<span style="grid-column: ${column} / span 3">${name}</span>`);
        }

        cells.push(`<span class="gh-day" data-level="${day.level}" title="${day.count} ${TEXT.day} ${day.date}"></span>`);
    });

    months.innerHTML = labels.join("");
    grid.innerHTML = cells.join("");
}

// Två siffror från bidragen: senaste 30 dagarna och aktiva dagar
function statsHtml(days) {
    const last30 = days.slice(-30).reduce((sum, day) => sum + day.count, 0);
    const active = days.filter((day) => day.count > 0).length;

    return statHtml(TEXT.last30, formatNumber(last30), TEXT.day)
        + statHtml(TEXT.active, formatNumber(active), `/ ${days.length}`);
}

// "Idag kl 14:32", "Igår kl 09:10" eller "28 nov kl 19:37".
// Tiden visas i besökarens egen tidszon
function latestCommitHtml(pushedAt) {
    const pushed = new Date(pushedAt);
    const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysAgo = Math.round((startOfDay(new Date()) - startOfDay(pushed)) / msPerDay);

    const time = pushed.toLocaleTimeString(LOCALE, { hour: "2-digit", minute: "2-digit" });

    let day;
    if (daysAgo <= 0) day = TEXT.today;
    else if (daysAgo === 1) day = TEXT.yesterday;
    else day = pushed.toLocaleString(LOCALE, { day: "numeric", month: "short" }).replace(".", "");

    return statHtml(TEXT.latest, day, `${TEXT.at} ${time}`);
}
