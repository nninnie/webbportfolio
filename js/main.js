/* =========================================================
   main.js – startpunkten för all JavaScript
   Varje del av sidan har en egen modul (separation of concerns),
   här importeras de och startas i rätt ordning.
   type="module" i HTML gör att filen körs först när sidan laddats (som defer).
   ?v=5 på alla importer: höj siffran överallt när JS ändras, så hämtar
   webbläsaren de nya filerna i stället för en gammal sparad kopia.
   ========================================================= */

import { initLanguage } from "./i18n.js?v=5";
import { initTheme } from "./theme.js?v=5";
import { initWeather } from "./weather.js?v=5";
import { initDeviceClock } from "./device-clock.js?v=5";
import { initNavbar } from "./navbar.js?v=5";
import { initHeroTyping } from "./hero-typing.js?v=5";
import { initContact } from "./contact.js?v=5";
import { initProjects } from "./projects.js?v=5";
import { initCourses } from "./courses.js?v=5";
import { initStatusWidget } from "./status-widget.js?v=5";
import { initReveal } from "./reveal.js?v=5";
import { initScroll } from "./scroll.js?v=5";
import { initGithub } from "./github.js?v=5";
import { initStarfield } from "./starfield.js?v=5";
import { initSkills } from "./skills.js?v=5";
import { initReferences } from "./references.js?v=5";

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
initReferences();   // Referenserna som ett nätverk
