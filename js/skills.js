/* -----------------------------------------
   🗄️ KUNSKAPER – en SQL-konsol
   Flikarna byter WHERE i frågan, och svaret visas som en resultattabell.
   Varje skill har en lista med projekt där den används.
   Antalet glödande segment = antalet projekt. Namnen syns när man pekar.
   Nytt projekt = lägg till namnet i listan för de skills det använder.
----------------------------------------- */

import { isEnglishPage } from "./utils.js?v=3";

// Projektnamnen är samma som korten i Portfolio (js/projects.js)
const SNOOKER = "Snooker", BANK = "MyBank", API = "APIAnnons", SURR = "Bra Surr", WEB = "Webbportfolio",
      HOTELL = "Hotellbokning", GULD = "Guldkortet", FILM = "Filmregister", KASSA = "Kassasystem";
const ALLA = [SNOOKER, BANK, API, SURR, WEB, HOTELL, GULD, FILM, KASSA];

// typ: [svenska, engelska]
const skills = {
    Backend: [
        { namn: "C# / .NET", typ: ["Språk", "Language"], projekt: [SNOOKER, BANK, API, SURR, HOTELL, GULD, FILM, KASSA] },
        { namn: "SQL Server", typ: ["Databas", "Database"], projekt: [SNOOKER, BANK, API, HOTELL, GULD, FILM] },
        // Kassasystemet har LINQ men inte EF Core
        { namn: "EF Core · LINQ", typ: ["ORM", "ORM"], projekt: [SNOOKER, BANK, API, SURR, HOTELL, KASSA] },
        { namn: "ASP.NET Core", typ: ["Ramverk", "Framework"], projekt: [SNOOKER, BANK, API, SURR] },
        { namn: "REST API", typ: ["API", "API"], projekt: [SNOOKER, API] },
        { namn: "TDD · xUnit · MSTest", typ: ["Test", "Testing"], projekt: [SNOOKER, SURR] }
    ],
    Frontend: [
        { namn: "HTML5 · CSS3", typ: ["Webb", "Web"], projekt: [WEB, BANK, SURR] },
        { namn: "JavaScript", typ: ["Språk", "Language"], projekt: [WEB, BANK] },
        { namn: "Bootstrap", typ: ["Ramverk", "Framework"], projekt: [BANK] },
        { namn: "Responsiv design", namnEn: "Responsive design", typ: ["Layout", "Layout"], projekt: [WEB, BANK, SURR] },
        { namn: "UX/UI · Figma", typ: ["Design", "Design"], projekt: [WEB] },
        // MyBank läggs till när den är granskad mot WCAG
        { namn: "Tillgänglighet (WCAG)", namnEn: "Accessibility (WCAG)", typ: ["Kvalitet", "Quality"], projekt: [WEB, SURR] }
    ],
    Verktyg: [
        { namn: "Git · GitHub", typ: ["Versionshantering", "Version control"], projekt: ALLA },
        { namn: "Visual Studio", typ: ["IDE", "IDE"], projekt: [SNOOKER, BANK, API, SURR, HOTELL, GULD, FILM, KASSA] },
        { namn: "VS Code", typ: ["Editor", "Editor"], projekt: [WEB] },
        { namn: "Azure", typ: ["Moln", "Cloud"], projekt: [BANK, SURR] },
        { namn: "GitHub Actions · CI", typ: ["Automation", "Automation"], projekt: [WEB] },
        { namn: "Swagger", typ: ["API-test", "API testing"], projekt: [SNOOKER, API] }
    ]
};

const flikNamn = { Backend: "Backend", Frontend: "Frontend", Verktyg: isEnglishPage ? "Tools" : "Verktyg" };
const t = isEnglishPage
    ? { kolumner: ["name", "type", "projects"], rader: "rows", projekt: "projects", projekt1: "project", kolumn: "projects" }
    : { kolumner: ["namn", "typ", "antal projekt"], rader: "rader", projekt: "projekt", projekt1: "projekt", kolumn: "antal_projekt" };

export function initSkills() {
    const konsol = document.getElementById("skillConsole");
    if (!konsol) return;

    const flikar = konsol.querySelector(".sql-tabs");
    const fraga = konsol.querySelector(".sql-query");
    const tabell = konsol.querySelector(".sql-result");

    // Flikarna skapas från kategorierna
    Object.keys(skills).forEach((kategori, i) => {
        const knapp = document.createElement("button");
        knapp.type = "button";
        knapp.className = "sql-tab";
        knapp.setAttribute("role", "tab");
        knapp.textContent = flikNamn[kategori];
        knapp.addEventListener("click", () => visa(kategori));
        knapp.dataset.kategori = kategori;
        flikar.appendChild(knapp);
        if (i === 0) visa(kategori);
    });

    // Skriver frågan och fyller tabellen för vald kategori
    function visa(kategori) {
        flikar.querySelectorAll(".sql-tab").forEach((k) => {
            const vald = k.dataset.kategori === kategori;
            k.classList.toggle("is-active", vald);
            k.setAttribute("aria-selected", vald);
        });

        const rader = skills[kategori];
        fraga.innerHTML =
            `<span class="sql-k">SELECT</span> ${t.kolumner[0]}, ${t.kolumner[1]}, ${t.kolumn} ` +
            `<span class="sql-k">FROM</span> skills <span class="sql-k">WHERE</span> ` +
            `${isEnglishPage ? "category" : "kategori"} = <span class="sql-s">'${flikNamn[kategori]}'</span>;` +
            `<span class="sql-c">  -- ${rader.length} ${t.rader}</span>`;

        tabell.innerHTML =
            `<tr><th>${t.kolumner[0]}</th><th>${t.kolumner[1]}</th><th>${t.kolumner[2]}</th></tr>` +
            rader.map((s, i) => {
                const namn = isEnglishPage && s.namnEn ? s.namnEn : s.namn;
                const antal = s.projekt.length;
                // Ett segment per projekt, av alla projekt i Portfolio
                const segment = ALLA.map((_, k) => `<i class="${k < antal ? "on" : ""}"></i>`).join("");
                return `<tr class="sql-c${i + 1}">
                    <td><span class="sql-name">${namn}</span></td>
                    <td>${s.typ[isEnglishPage ? 1 : 0]}</td>
                    <td title="${s.projekt.join(", ")}"><span class="sql-seg" aria-hidden="true">${segment}</span>
                        <span class="sql-count">${antal} ${antal === 1 ? t.projekt1 : t.projekt}</span>
                        <span class="sql-list">${s.projekt.join(" · ")}</span></td>
                </tr>`;
            }).join("");
    }
}
