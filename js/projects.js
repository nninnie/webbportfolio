/* -----------------------------------------
   📁 PORTFOLIO – projektdata, projektkort och projekt-popup (modal)
   Lägg till ett projekt = lägg till ett objekt i listan nedan.
   Ordningen är den en arbetsgivare bör se dem i: det viktigaste först.
----------------------------------------- */

import { isEnglishPage } from "./utils.js?v=5";

// icon = linjeikon i image/projects (Lucide, ISC-licens)
// Höj BILD_V när en projektbild byts, så att webbläsaren hämtar den nya
const BILD_V = 5;

// Bildens sökväg med tillägg före filändelsen, t.ex. "-dark" eller "-liten" (halv storlek för mobil)
const bild = (img, tillagg) => img.replace(/\.(\w+)$/, `${tillagg}.$1`) + `?v=${BILD_V}`;

const projectsSv = {
    "Snooker Tournament API": {
        icon: "trophy",
        description: "Turnerings-API i ASP.NET Core Web API med EF Core och SQL Server, byggt med TDD och xUnit.",
        fullDescription: "Ett API för spelare, snookerturneringar, anmälningar och lottning av matcher. Startprojektet hade avsiktliga buggar och ofärdiga affärsregler. Jag rättade dem med testdriven utveckling: först ett test som fallerar (RED), sedan koden som får det att gå igenom (GREEN), i separata commits. Byggt som individuell examination i kursen Testdriven utveckling.",
        github: "https://github.com/nninnie/SnookerTournamentAPI",
        demo: "https://github.com/nninnie/SnookerTournamentAPI#readme",
        tech: ["C#", ".NET", "SQL"],
        features: ["ASP.NET Core Web API + EF Core (SQL Server)", "TDD med RED- och GREEN-commits", "26 tester: xUnit, Moq och integrationstester", "Max 16 deltagare, ingen dubbelanmälan (409)", "Lottning av matcher, Swagger UI"],
        img: "image/portfolio/snooker.jpg",
        alt: "Swagger för Snooker Tournament API och en testkörning där 26 av 26 tester går igenom"
    },

    "MyBank – Bankadministration": {
        icon: "landmark",
        description: "Webbsystem för bankpersonal byggt i ASP.NET Core Razor Pages, EF Core och Identity.",
        fullDescription: "Admin- och kassörsystem för kunder, konton och transaktioner. Byggt i tre lager (webb, services, data access) med rollbaserad inloggning, validering på server och klient, AJAX-laddning av transaktioner och Response Caching.",
        github: "https://github.com/nninnie/Banksystem",
        demo: "https://bankapp-ninnie-afebhbh6b8cjezg0.swedencentral-01.azurewebsites.net",
        tech: ["C#", ".NET", "SQL"],
        features: ["ASP.NET Core Razor Pages", "EF Core (Database First)", "Identity med rollerna Admin/Cashier", "Saldo ändras bara via transaktioner", "Lagerindelning + AutoMapper"],
        img: "image/portfolio/bankapp.jpg",
        alt: "MyBank-webbappen med landsstatistik och konsolprogrammet som hittar misstänkta transaktioner"
    },

    "APIAnnons – REST API": {
        icon: "braces",
        description: "REST API för annonser, byggt i ASP.NET Core Web API med EF Core och SQL Server.",
        fullDescription: "Ett API med grundfunktionerna för en köp- och säljsida: lista, hämta, skapa, uppdatera, ändra delar av och ta bort annonser. Klienten skickar DTO:er, svaren har rätt statuskoder och API:t testas och dokumenteras med Swagger UI.",
        github: "https://github.com/nninnie/APIAnnons",
        demo: "https://github.com/nninnie/APIAnnons#readme",
        tech: ["C#", ".NET", "SQL"],
        features: ["ASP.NET Core Web API (controllers)", "EF Core Code First", "GET, POST, PUT, PATCH och DELETE", "DTO:er och rätt statuskoder (201, 204, 400, 404)", "Swagger UI"],
        img: "image/portfolio/apiannons.jpg",
        alt: "Swagger för APIAnnons med ett GET-anrop som svarar 200 OK med annonser"
    },

    "Bra Surr – Forum": {
        icon: "messages-square",
        description: "Diskussionsforum med trådar, citat och moderering, byggt i ASP.NET Core MVC och EF Core.",
        fullDescription: "Började som BlixtSchack i kursen Agil systemutveckling. Där låg fokus på att arbeta agilt i grupp, med sprintar och retrospektiv, och inte på att bli klara med appen, så vi hann bara bygga grunden. Efter kursen byggde jag färdigt forumet själv tillsammans med Claude (AI), för att lära mig hur man arbetar med en AI-assistent i ett riktigt projekt. Jag täppte säkerhetshål och lade till medlemmar, citat, sök, sidbläddring, moderering och tester, och jag gick igenom och godkände varje steg.",
        github: "https://github.com/nninnie/BraSurr",
        demo: "https://brasurr-ninnie-bkf7g5ecevacb8f3.swedencentral-01.azurewebsites.net",
        tech: ["C#", ".NET", "SQL"],
        features: ["ASP.NET Core MVC + EF Core (SQLite)", "Identity med rollerna Admin/Moderator", "Citat, sök och sidbläddring", "Fästa, låsa och anmäla inlägg", "28 tester med MSTest"],
        img: "image/portfolio/bra-surr.jpg",
        alt: "Bra Surr-forumets startsida och en tråd med inlägg"
    },

    "Webbportfolio – nninnie.se": {
        icon: "globe",
        description: "Den här sidan: responsiv portfolio i HTML, CSS och JavaScript med One UI-design.",
        fullDescription: "Byggd utan ramverk, med ES-moduler och en CSS-fil per del av sidan. Mörkt och ljust läge, svenska och engelska på samma sida via en egen ordlista, väder från Open-Meteo och ett kontaktformulär med validering. Första versionen byggde jag själv. Designuppdateringen till One UI gjorde jag med Claude som verktyg, och jag granskade och testade varje steg.",
        github: "https://github.com/nninnie/webbportfolio",
        demo: "https://github.com/nninnie/webbportfolio#readme",
        tech: ["HTML", "CSS", "JavaScript"],
        features: ["ES-moduler, en modul per ansvar", "Mörkt/ljust läge och egen glödfärg", "Två språk via data-i18n och en ordlista", "Väder-API (Open-Meteo) med fetch", "HTML-validering och Lighthouse i GitHub Actions"],
        img: "image/portfolio/webbportfolio.jpg",
        alt: "Den här portfoliosidan i mörkt och ljust tema"
    },

    "Hotellbokningssystem": {
        icon: "bed-double",
        description: "Konsolapp för hotellbokningar, byggt i C# och .NET med EF Core och SQL Server.",
        fullDescription: "Konsolapplikation för rum, gäster, bokningar, fakturor och betalningar. Databasen skapas med EF Core Code First, beroenden hanteras med Autofac och gränssnittet är byggt med Spectre.Console.",
        github: "https://github.com/nninnie/HotelBooking",
        demo: "https://github.com/nninnie/HotelBooking#readme",
        tech: ["C#", ".NET", "SQL"],
        features: ["EF Core Code First", "Dependency Injection (Autofac)", "Kontroll av dubbelbokningar", "Fakturor och betalningar", "Inloggning med roller"],
        img: "image/portfolio/hotel-booking.jpg",
        alt: "Hotellbokningens rumslista och bokningsvy"
    },

    "Guldkortet": {
        icon: "credit-card",
        description: "Windows Forms-app som tar emot kortkoder över TCP och delar ut belöningar via SQL.",
        fullDescription: "Programmet är en TCP-server som tar emot koder från ett externt program (NOS_Export), kontrollerar kund och kort mot två SQL-databaser och skickar tillbaka en belöning. Nätverkstrafiken körs asynkront i bakgrunden så att fönstret aldrig fryser, och belöningarna är byggda med arv och polymorfism.",
        github: "https://github.com/nninnie/Guldkortet",
        demo: "https://github.com/nninnie/Guldkortet",
        tech: ["C#", ".NET", "SQL"],
        features: ["TCP-server (TcpListener, NetworkStream)", "async/await och trådsäker UI-uppdatering (Invoke)", "Arv och polymorfism för belöningar", "Parametriserade SQL-frågor", "Loggning till fil"],
        img: "image/portfolio/guldkortet.jpg",
        alt: "Guldkortet-appen som tar emot kortkoder och NOS-exportprogrammet som skickar dem"
    },

    "Filmregister": {
        icon: "clapperboard",
        description: "Filmregister byggt i C# med klassisk dataåtkomst via ADO.NET och SQL Server.",
        fullDescription: "Konsolapplikation där man kan visa, söka, lägga till, uppdatera och ta bort filmer. Dataåtkomsten är skriven med ADO.NET och parametriserade SQL-frågor i ett repository-lager.",
        github: "https://github.com/nninnie/ADONet-MovieRegister",
        demo: "https://github.com/nninnie/ADONet-MovieRegister#readme",
        tech: ["C#", ".NET", "SQL"],
        features: ["ADO.NET (SqlConnection, SqlCommand)", "Parametriserade SQL-frågor", "Repository-mönster", "Relation Genre (1) → Movie (N)", "Spectre.Console-UI"],
        img: "image/portfolio/movie-register.jpg",
        alt: "Filmregistrets filmlista och huvudmeny i konsolen"
    },

    "Kassasystem": {
        icon: "shopping-cart",
        description: "Kassasystem för en frukthandel, byggt i C# och .NET med objektorienterad design.",
        fullDescription: "Konsolapplikation där kassören slår in varor med PLU-kod och antal/vikt, ser kundvagnen och får ett kvitto med kampanjrabatter. Produkter, kampanjer och kvitton sparas i textfiler, och koden är uppdelad i controllers, services och dataklasser.",
        github: "https://github.com/nninnie/CashRegisterSystem",
        demo: "https://github.com/nninnie/CashRegisterSystem",
        tech: ["C#", ".NET"],
        features: ["Inslag med PLU-kod och vikt/antal", "Kampanjer och rabatter", "Kvitto med löpnummer", "Filbaserad lagring", "OOP och lagerindelning"],
        img: "image/portfolio/kassa-system.jpg",
        alt: "Kassasystemet i konsolen och ett utskrivet kvitto"
    }
};

const projectsEn = {
    "Snooker Tournament API": {
        icon: "trophy",
        description: "Tournament API built with ASP.NET Core Web API, EF Core and SQL Server, using TDD and xUnit.",
        fullDescription: "An API for players, snooker tournaments, registrations and match draws. The starter project had deliberate bugs and unfinished business rules. I fixed them with test-driven development: first a failing test (RED), then the code that makes it pass (GREEN), in separate commits. Built as an individual exam in the course Test-Driven Development.",
        github: "https://github.com/nninnie/SnookerTournamentAPI",
        demo: "https://github.com/nninnie/SnookerTournamentAPI#readme",
        tech: ["C#", ".NET", "SQL"],
        features: ["ASP.NET Core Web API + EF Core (SQL Server)", "TDD with RED and GREEN commits", "26 tests: xUnit, Moq and integration tests", "Max 16 players, no double registration (409)", "Match draws, Swagger UI"],
        img: "image/portfolio/snooker.jpg",
        alt: "Swagger for Snooker Tournament API and a test run where 26 of 26 tests pass"
    },

    "MyBank – Bank administration": {
        icon: "landmark",
        description: "Web system for bank staff built with ASP.NET Core Razor Pages, EF Core and Identity.",
        fullDescription: "Admin and cashier system for customers, accounts and transactions. Built in three layers (web, services, data access) with role-based login, server and client validation, AJAX-loaded transactions and Response Caching.",
        github: "https://github.com/nninnie/Banksystem",
        demo: "https://bankapp-ninnie-afebhbh6b8cjezg0.swedencentral-01.azurewebsites.net",
        tech: ["C#", ".NET", "SQL"],
        features: ["ASP.NET Core Razor Pages", "EF Core (Database First)", "Identity with Admin/Cashier roles", "Balance only changes via transactions", "Layered architecture + AutoMapper"],
        img: "image/portfolio/bankapp.jpg",
        alt: "The MyBank web app with country statistics and the console app that finds suspicious transactions"
    },

    "APIAnnons – REST API": {
        icon: "braces",
        description: "REST API for classified ads, built with ASP.NET Core Web API, EF Core and SQL Server.",
        fullDescription: "An API with the core features of a buy-and-sell site: list, get, create, update, partially update and delete ads. The client sends DTOs, responses use the correct status codes and the API is tested and documented with Swagger UI.",
        github: "https://github.com/nninnie/APIAnnons",
        demo: "https://github.com/nninnie/APIAnnons#readme",
        tech: ["C#", ".NET", "SQL"],
        features: ["ASP.NET Core Web API (controllers)", "EF Core Code First", "GET, POST, PUT, PATCH and DELETE", "DTOs and correct status codes (201, 204, 400, 404)", "Swagger UI"],
        img: "image/portfolio/apiannons.jpg",
        alt: "Swagger for APIAnnons with a GET request returning 200 OK with ads"
    },

    "Bra Surr – Forum": {
        icon: "messages-square",
        description: "Discussion forum with threads, quotes and moderation, built with ASP.NET Core MVC and EF Core.",
        fullDescription: "Started as BlixtSchack in an agile development course. The focus there was on working agile as a team, with sprints and retrospectives, not on finishing the app, so we only had time to build the foundation. After the course I finished the forum myself together with Claude (AI), to learn how to work with an AI assistant in a real project. I closed security holes and added members, quotes, search, paging, moderation and tests, and I reviewed and approved every step.",
        github: "https://github.com/nninnie/BraSurr",
        demo: "https://brasurr-ninnie-bkf7g5ecevacb8f3.swedencentral-01.azurewebsites.net",
        tech: ["C#", ".NET", "SQL"],
        features: ["ASP.NET Core MVC + EF Core (SQLite)", "Identity with Admin/Moderator roles", "Quotes, search and paging", "Pin, lock and report posts", "28 tests with MSTest"],
        img: "image/portfolio/bra-surr.jpg",
        alt: "The Bra Surr forum start page and a thread with posts"
    },

    "Web portfolio – nninnie.se": {
        icon: "globe",
        description: "This site: a responsive portfolio in HTML, CSS and JavaScript with a One UI design.",
        fullDescription: "Built without frameworks, using ES modules and one CSS file per part of the page. Dark and light mode, Swedish and English on the same page through my own dictionary, weather from Open-Meteo and a contact form with validation. I built the first version myself. The redesign to One UI was done with Claude as a tool, and I reviewed and tested every step.",
        github: "https://github.com/nninnie/webbportfolio",
        demo: "https://github.com/nninnie/webbportfolio#readme",
        tech: ["HTML", "CSS", "JavaScript"],
        features: ["ES modules, one module per responsibility", "Dark/light mode and custom glow colour", "Two languages via data-i18n and a dictionary", "Weather API (Open-Meteo) with fetch", "HTML validation and Lighthouse in GitHub Actions"],
        img: "image/portfolio/webbportfolio.jpg",
        alt: "This portfolio site in dark and light theme"
    },

    "Hotel Booking System": {
        icon: "bed-double",
        description: "Console app for hotel bookings, built in C# and .NET with EF Core and SQL Server.",
        fullDescription: "Console application for rooms, guests, bookings, invoices and payments. The database is created with EF Core Code First, dependencies are handled with Autofac and the UI is built with Spectre.Console.",
        github: "https://github.com/nninnie/HotelBooking",
        demo: "https://github.com/nninnie/HotelBooking#readme",
        tech: ["C#", ".NET", "SQL"],
        features: ["EF Core Code First", "Dependency Injection (Autofac)", "Double booking checks", "Invoices and payments", "Login with roles"],
        img: "image/portfolio/hotel-booking.jpg",
        alt: "The hotel booking room list and booking view"
    },

    "Gold Card": {
        icon: "credit-card",
        description: "Windows Forms app that receives card codes over TCP and hands out rewards via SQL.",
        fullDescription: "The program is a TCP server that receives codes from an external program (NOS_Export), checks customer and card against two SQL databases and sends back a reward. Network traffic runs asynchronously in the background so the window never freezes, and the rewards are built with inheritance and polymorphism.",
        github: "https://github.com/nninnie/Guldkortet",
        demo: "https://github.com/nninnie/Guldkortet",
        tech: ["C#", ".NET", "SQL"],
        features: ["TCP server (TcpListener, NetworkStream)", "async/await and thread-safe UI updates (Invoke)", "Inheritance and polymorphism for rewards", "Parameterized SQL queries", "Logging to file"],
        img: "image/portfolio/guldkortet.jpg",
        alt: "The Guldkortet app receiving card codes and the NOS export program sending them"
    },

    "Movie Register": {
        icon: "clapperboard",
        description: "Movie register built in C# with classic data access using ADO.NET and SQL Server.",
        fullDescription: "Console application for listing, searching, adding, updating and deleting movies. Data access is written with ADO.NET and parameterized SQL queries in a repository layer.",
        github: "https://github.com/nninnie/ADONet-MovieRegister",
        demo: "https://github.com/nninnie/ADONet-MovieRegister#readme",
        tech: ["C#", ".NET", "SQL"],
        features: ["ADO.NET (SqlConnection, SqlCommand)", "Parameterized SQL queries", "Repository pattern", "Relation Genre (1) → Movie (N)", "Spectre.Console UI"],
        img: "image/portfolio/movie-register.jpg",
        alt: "The movie register list and main menu in the console"
    },

    "Cash Register System": {
        icon: "shopping-cart",
        description: "Cash register system for a fruit store, built in C# and .NET with object-oriented design.",
        fullDescription: "Console application where the cashier enters items by PLU code and quantity/weight, sees the cart and gets a receipt with campaign discounts. Products, campaigns and receipts are stored in text files, and the code is split into controllers, services and data classes.",
        github: "https://github.com/nninnie/CashRegisterSystem",
        demo: "https://github.com/nninnie/CashRegisterSystem",
        tech: ["C#", ".NET"],
        features: ["PLU entry with weight/quantity", "Campaigns and discounts", "Numbered receipts", "File-based storage", "OOP and layered structure"],
        img: "image/portfolio/kassa-system.jpg",
        alt: "The console cash register and a printed receipt"
    }
};

// Teknik → ikonfil i image/skills (små SVG-filer i stället för hela devicon-fonten)
const techIcons = {
    "HTML": "html5.svg",
    "CSS": "css3.svg",
    "JavaScript": "javascript.svg",
    "UI/UX": "figma.svg",
    "API": "nodejs.svg",
    "C#": "csharp.svg",
    ".NET": "dotnetcore.svg",
    "SQL": "microsoftsqlserver.svg"
};


/* ---------- 🗂️ Projektkort ---------- */

function renderProjectCards(projects) {
    const projectsGrid = document.getElementById("projectsGrid");
    const projectButtonText = isEnglishPage ? "View project" : "Se projekt";

    projectsGrid.innerHTML = "";

    // Object.entries ger [titel, data] för varje projekt.
    // Varje projekt blir ett app-fönster i raden "Senaste appar".
    Object.entries(projects).forEach(([title, data]) => {
        const card = document.createElement("div");
        card.className = "folder-item win";
        card.tabIndex = 0;                      // går att nå med tangentbordet
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `${title}, ${projectButtonText.toLowerCase()}`);

        const tags = data.tech.map((tech) => `<span>${tech}</span>`).join("");

        card.innerHTML = `
            <div class="win-head">
                <span class="win-icon" aria-hidden="true"><span class="proj-glyph" style="--icon: url(../image/projects/${data.icon}.svg)"></span></span>
                <span class="folder-title">${title}</span>
            </div>

            <div class="win-body glass">
                <!-- Två skärmbilder: mörk och ljus, CSS visar rätt för temat. srcset ger mobilen den halvstora bilden. -->
                <div class="win-shot">
                    <img src="${bild(data.img, "-dark")}" srcset="${bild(data.img, "-dark-liten")} 1060w, ${bild(data.img, "-dark")} 2120w" sizes="(max-width: 760px) 92vw, 420px" alt="${data.alt}" class="img-dark" loading="lazy">
                    <img src="${bild(data.img, "")}" srcset="${bild(data.img, "-liten")} 1060w, ${bild(data.img, "")} 2120w" sizes="(max-width: 760px) 92vw, 420px" alt="${data.alt}" class="img-light" loading="lazy">
                </div>
                <div class="win-meta">
                    <p>${data.description}</p>
                    <div class="win-tags">${tags}</div>
                    <p class="project-click">${projectButtonText} <span class="arrow">→</span></p>
                </div>
            </div>
        `;

        // Enter och mellanslag öppnar projektet, precis som ett klick
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.click();
            }
        });

        projectsGrid.appendChild(card);
    });
}


/* ---------- ↔️ Raden med projekt: pilarna ---------- */

function initProjectRail() {
    const rail = document.getElementById("projectsGrid");
    const buttons = document.querySelectorAll(".rail-btn");
    if (!rail || buttons.length < 2) return;

    // Pilarna scrollar ett kort åt gången
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const card = rail.querySelector(".win");
            const step = card ? card.getBoundingClientRect().width + 22 : rail.clientWidth;
            rail.scrollBy({ left: step * Number(btn.dataset.dir), behavior: "smooth" });
        });
    });

    // En pil är avstängd när man redan är i början eller slutet av raden
    function updateButtons() {
        buttons[0].disabled = rail.scrollLeft <= 2;
        buttons[1].disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
    }

    // Prickar under raden som visar var man är, som sidindikatorn i One UI
    const dots = document.createElement("div");
    dots.className = "rail-dots";
    dots.setAttribute("aria-hidden", "true");
    rail.after(dots);

    function updateDots() {
        const cards = rail.querySelectorAll(".win");
        if (dots.children.length !== cards.length) {
            dots.innerHTML = "<span></span>".repeat(cards.length);
        }
        const card = cards[0];
        const step = card ? card.getBoundingClientRect().width + 22 : rail.clientWidth;
        const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
        const index = atEnd ? cards.length - 1 : Math.round(rail.scrollLeft / step);
        [...dots.children].forEach((dot, i) => dot.classList.toggle("active", i === index));
    }

    rail.addEventListener("scroll", () => requestAnimationFrame(() => { updateButtons(); updateDots(); }), { passive: true });
    window.addEventListener("resize", () => { updateButtons(); updateDots(); });
    updateButtons();
    updateDots();
    new MutationObserver(updateDots).observe(rail, { childList: true });
}


/* ---------- 🔍 Projekt-popup (modal) ---------- */

function initProjectModal(projects) {
    const modal = document.getElementById("projectModal");
    const modalContent = document.querySelector(".project-modal-content");
    const titleEl = document.getElementById("projectTitle");
    const descEl = document.getElementById("projectDescription");
    const githubEl = document.getElementById("githubLink");
    const demoEl = document.getElementById("demoLink");
    const linksEl = document.querySelector(".project-links");
    const privateNoteEl = document.getElementById("privateNote");
    const techEl = document.getElementById("projectTech");
    const featuresEl = document.getElementById("features");

    // Fyll popupen med valt projekt och visa den
    document.querySelectorAll(".folder-item").forEach((folder) => {
        folder.addEventListener("click", (e) => {
            e.stopPropagation(); // annars stänger "klick utanför" direkt

            const name = folder.querySelector(".folder-title").textContent;
            const project = projects[name];

            titleEl.textContent = name;

            techEl.innerHTML = `
                <div class="card-tech">
                    ${project.tech.filter((t) => techIcons[t]).map((t) => `<img src="image/skills/${techIcons[t]}" alt="${t}" width="24" height="24">`).join("")}
                </div>
            `;

            descEl.innerHTML = project.fullDescription;
            featuresEl.innerHTML = project.features.map((f) => `<li>${f}</li>`).join("");

            githubEl.href = project.github;
            demoEl.href = project.demo;

            // Privat repo: visa texten i stället för länkar som skulle ge 404
            const isPrivate = project.isPrivate === true;
            linksEl.hidden = isPrivate;
            privateNoteEl.hidden = !isPrivate;

            modal.style.display = "flex";
        });
    });

    const closeModal = () => { modal.style.display = "none"; };

    document.querySelector(".close-modal").addEventListener("click", closeModal);

    // Klick utanför innehållet stänger popupen
    document.addEventListener("click", (e) => {
        if (modal.style.display === "flex" &&
            !modalContent.contains(e.target) &&
            !e.target.closest(".folder-item")) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
}


export function initProjects() {
    const projects = isEnglishPage ? projectsEn : projectsSv;

    renderProjectCards(projects);
    initProjectModal(projects);
    initProjectRail();
}
