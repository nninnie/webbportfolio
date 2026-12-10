/* =========================================================
   main.js – startpunkten för all JavaScript
   Varje del av sidan har en egen modul (separation of concerns),
   här importeras de och startas i rätt ordning.
   type="module" i HTML gör att filen körs först när sidan laddats (som defer).
   ========================================================= */

import { initLanguage } from "./i18n.js";
import { initTheme } from "./theme.js";
import { initWeather } from "./weather.js";
import { initDeviceClock } from "./device-clock.js";
import { initNavbar } from "./navbar.js";
import { initHeroTyping } from "./hero-typing.js";
import { initContact } from "./contact.js";
import { initProjects } from "./projects.js";
import { initCourses } from "./courses.js";
import { initStatusWidget } from "./status-widget.js";
import { initReveal } from "./reveal.js";
import { initScroll } from "./scroll.js";
import { initGithub } from "./github.js";
import { initStarfield } from "./starfield.js";
import { initSkills } from "./skills.js";
import { initReferences } from "./references.js";

initLanguage();    // först, så att texterna är rätt innan resten startar
initTheme();
initWeather();      // async – sidan väntar inte på vädret
initDeviceClock();
initNavbar();
initHeroTyping();
initContact();
initProjects();
initCourses();
initStatusWidget(); // rutan i Kontakt som följer datumen
initReveal();
initScroll();
initGithub();       // async – rutan visas när GitHub-datan har kommit
initStarfield();    // punkterna och linjerna i bakgrunden
initSkills();       // Kunskaper som SQL-konsol
initReferences();   // Referenserna som hologramkort
