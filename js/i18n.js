/* -----------------------------------------
   🌐 SPRÅK – en sida, två språk
   Svenska står direkt i index.html. Element med data-i18n="nyckel"
   får sin engelska text härifrån när man valt engelska.
   data-i18n-attr="aria-label:nyckel" översätter ett attribut i stället.
   Språket väljs med knappen i menyn (sparas i webbläsaren) eller ?lang=en i länken.
----------------------------------------- */

import { isEnglishPage, language } from "./utils.js";

const EN = {
    "page.1": "Skip to content",
    "header.1.aria-label": "Main menu",
    "hamburgerBtn.1.aria-label": "Open menu",
    "navLinks.1": "About me",
    "navLinks.2": "Skills",
    "navLinks.3": "References",
    "navLinks.4": "Contact",
    "navLinks.5": "Download CV",
    "themeToggle.1.aria-label": "Switch theme",
    "languageToggle.1.aria-label": "Switch language",
    "languageToggle.2": "EN",
    "header.2": "Language",
    "mobileMenu.1": "About me",
    "mobileMenu.2": "Skills",
    "mobileMenu.3": "References",
    "mobileMenu.4": "Contact",
    "mobileMenu.5": "Download CV",
    "main.1.aria-label": "Introduction",
    "main.2": ".NET System Developer • Stockholm",
    "main.3": "Current focus",
    "skills-hero-text.1": "Backend • C# • .NET • SQL • API development",
    "main.4.alt": "Portrait of Ninnie Dahlström",
    "glowDarkPicker.1.aria-label": "Choose glow colour for dark mode",
    "glowLightPicker.1.aria-label": "Choose glow colour for light mode",
    "about.1": "<span class=\"accent\">/</span> About me",
    "about.2": ".NET System Developer · Stockholm",
    "about.3": "I am a junior system developer within <span class=\"key-pink\">.NET</span> currently studying with a focus on backend, API development and fullstack. I work with <span class=\"key-orange\">C#</span>, SQL, CRUD and SOLID to build structured and scalable solutions, combined with modern frontend to create clear and user-friendly interfaces.",
    "about.4": "As a <span class=\"key-purple\">problem solver</span>, I am driven by clean code, smart architecture and understanding how systems connect. With an interest in <span class=\"key-blue\">UX/UI</span>, AI and web development, I aim to create solutions that are logical, modern and intuitive.",
    "about.5": ".NET System Developer",
    "about.6": "Location",
    "about.7": "GitHub activity",
    "about.8": "View on GitHub →",
    "about.9": "Less",
    "about.10": "More",
    "about.11": "Contributions = commits, pull requests and issues",
    "about.12": "Recently active in",
    "now.1": "<span class=\"accent\">/</span> Currently",
    "now.2": "Projects",
    "now.3": "What I'm building",
    "now.4": "Ongoing",
    "now.5": "Snooker Tournament API",
    "now.6": "Nov – Dec 2026",
    "now.7": "Upcoming",
    "now.8": "Own project",
    "now.9": "Planning phase",
    "navLinks.6": "Currently",
    "mobileMenu.6": "Currently",
    "skills.1": "<span class=\"accent\">/</span> Skills",
    "skills.2": "What I work with the most within <span class=\"key-pink\">.NET</span>, web development and <span class=\"key-blue\">UX/UI</span>.",
    "skills.3": "Testing (MSTest)",
    "skills.4": "Responsive design",
    "skills.5": "Accessibility (WCAG)",
    "skills.6": "Tools",
    "skills.7": "Design patterns",
    "skills.8": "Courses",
    "skills.9": ".NET System Developer · YH Akademin",
    "projectsGrid.1.aria-label": "Projects, scroll sideways",
    "portfolio.1.aria-label": "Previous project",
    "portfolio.2.aria-label": "Next project",
    "projectModal.1.aria-label": "Close project window",
    "githubLink.1.aria-label": "Open project",
    "demoLink.1.aria-label": "Open project",
    "privateNote.1": "🔒 Code available on request",
    "reference.1": "<span class=\"accent\">/</span> References",
    "reference.2": "“Ninnie had a lot of responsibility in the store and always kept many balls in the air without dropping any. She is quick, solution-oriented and has a natural feel for both customers and colleagues. A reliable employee who makes the whole team better.”",
    "reference.3": "<span class=\"sig\">Robin Ollenberg</span>, Store Manager, ICA",
    "reference.4": "“Ninnie is smart, calm and very steady in group work. She has a great ability to see the big picture, take initiative when needed and work efficiently without stress. I appreciate her clarity and how she creates a sense of security through her overview.”",
    "reference.5": "<span class=\"sig\">Jill Jeginder Hilmersson</span>, Classmate",
    "reference.6": "“Ninnie is a reassuring and present person who always delivers, often with that little extra. She combines professionalism with humility and builds trust through her calm and reliable manner. As a classmate, she has consistently been a great asset to our learning and someone you can always count on.”",
    "reference.7": "<span class=\"sig\">Lina Samuelsson</span>, Classmate",
    "reference.8": "“Ninnie handled invoices, orders and customer contact with high precision and professionalism. She quickly gets to grips with new systems, takes initiative and gets things done. A confident and independent employee who raises the quality of the whole organisation.”",
    "reference.9": "<span class=\"sig\">David Marténg</span>, CEO, Qualified Sales Sweden AB",
    "contactTitle.1": "<span class=\"accent\">/</span> Contact",
    "weatherDesc.1": "Loading weather…",
    "contact.1": "<span class=\"lia-glyph\" aria-hidden=\"true\"></span>Courses before LIA",
    "contact.2": "TDD &amp; unit tests",
    "contact.3": "Nov 30 – Dec 25",
    "contact.4": "Windows apps",
    "contact.5": "Dec 28 – Feb 5",
    "contact.6": "Cloud services",
    "contact.7": "Feb 8 – Mar 5",
    "contact.8.aria-label": "Shortcuts",
    "contact.9": "<span class=\"desktop-icon-img\" aria-hidden=\"true\"><img src=\"image/portfolio/bankapp-dark.webp\" alt=\"\" width=\"34\" height=\"34\" class=\"desk-thumb\"></span>Projects",
    "contact.10": "<span class=\"desktop-icon-img\" aria-hidden=\"true\"><img src=\"image/portrait-ninnie-dahlstrom.webp\" alt=\"\" width=\"34\" height=\"34\" class=\"desk-thumb desk-thumb-round\" loading=\"lazy\"></span>About me",
    "contact.11": "Phone",
    "contact.12.aria-label": "Contact form",
    "contact.13": "Contact",
    "contact.14": "Seeking a job",
    "contact.15": "From January 2028",
    "contact.16": "Graduating December 2027",
    "contact.17": "Stockholm or remote",
    "contactCard.1.aria-label": "Close the form",
    "contactCardTitle.1": "Send a message",
    "contactForm.1": "<span class=\"field-glyph glyph-user\" aria-hidden=\"true\"></span> Name",
    "contactForm.2": "<span class=\"field-glyph glyph-mail\" aria-hidden=\"true\"></span> Email",
    "contactForm.3": "<span class=\"field-glyph glyph-message\" aria-hidden=\"true\"></span> Message",
    "contactForm.4": "Send <span class=\"field-glyph glyph-send\" aria-hidden=\"true\"></span>",
    "footer.1": "<span class=\"copy-symbol\">©</span> Designed &amp; developed by <span class=\"name\">Ninnie Dahlström</span>",
    "nextSection.1.aria-label": "To the next section",
};

export function initLanguage() {
    // Spara valet, så att sidan minns det nästa gång
    try { localStorage.setItem("lang", language); } catch (e) { /* privat läge: inget sparas */ }

    if (!isEnglishPage) return;

    document.documentElement.lang = "en";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const text = EN[element.dataset.i18n];
        if (text) element.innerHTML = text;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
        element.dataset.i18nAttr.split(";").forEach((pair) => {
            const [attribute, key] = pair.split(":");
            if (EN[key]) element.setAttribute(attribute, EN[key]);
        });
    });
}
