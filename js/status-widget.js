/* -----------------------------------------
   📅 STATUSRUTAN I KONTAKT – följer datumen av sig själv
   Före LIA:      kurserna som är kvar, den som pågår får en grön prick
   Under LIA:     LIA-kortet (del 1, sommaruppehåll, del 2)
   Efter LIA:     examensarbetet
   Efter examen:  rutan försvinner, och "Söker jobb" säger "Tillgänglig nu"
   Testa ett datum: lägg till ?datum=2027-06-15 i adressen.
----------------------------------------- */

import { COURSES } from "./courses.js?v=2";
import { isEnglishPage } from "./utils.js?v=2";

const LIA = {
    company: "Dekiru",
    url: "https://www.dekiru.se/sv/",
    part1: { start: "2027-03-08", end: "2027-05-28" },
    part2: { start: "2027-08-30", end: "2027-11-19" }
};

const EXAM = COURSES.find((course) => course.sv === "Examensarbete");
const AVAILABLE_FROM = "2028-01-03"; // första måndagen i januari 2028

// Dagens datum som text, t.ex. "2026-12-09" (svenskt format = ÅÅÅÅ-MM-DD).
// ?datum=ÅÅÅÅ-MM-DD i adressen låter en testa hur rutan ser ut en annan dag.
function today() {
    const test = new URLSearchParams(window.location.search).get("datum");
    if (/^\d{4}-\d{2}-\d{2}$/.test(test || "")) return test;
    return new Date().toLocaleDateString("sv-SE");
}

// "2027-03-08" → "8 mars" (eller "8 Mar" på engelska)
function day(date) {
    return new Date(date).toLocaleDateString(isEnglishPage ? "en-GB" : "sv-SE", {
        day: "numeric", month: "short", timeZone: "UTC"
    }).replace(".", "");
}

const range = (period) => `${day(period.start)} – ${day(period.end)}`;
const year = (date) => date.slice(0, 4);

// Kurserna före LIA som inte är klara än
function coursesLeft(now) {
    return COURSES.filter((course) => course.end < LIA.part1.start && course.end >= now);
}

function coursesHtml(courses, now) {
    const title = isEnglishPage ? "Courses before LIA" : "Kurser före LIA";
    const rows = courses.map((course) => {
        const name = course.short ? course.short[isEnglishPage ? "en" : "sv"] : course[isEnglishPage ? "en" : "sv"];
        const isNow = course.start <= now;
        const label = isNow ? `<span class="visually-hidden">${isEnglishPage ? " (in progress)" : " (pågår)"}</span>` : "";
        return `<li${isNow ? ' class="is-now"' : ""}><span>${name}${label}</span><span class="lia-sub">${range(course)}</span></li>`;
    }).join("");

    return `<span class="lia-status"><span class="lia-glyph" aria-hidden="true"></span>${title}</span>
        <ul class="course-list">${rows}</ul>`;
}

function liaHtml(now) {
    const title = isEnglishPage ? "LIA at" : "LIA hos";
    const link = `<a href="${LIA.url}" target="_blank" rel="noopener" class="lia-link">${LIA.company}</a>`;
    let dates = `${range(LIA.part1)} ${year(LIA.part1.end)}`;
    let sub = `+ ${range(LIA.part2)} ${year(LIA.part2.end)}`;

    if (now > LIA.part1.end && now < LIA.part2.start) {
        // Sommaruppehåll mellan del 1 och del 2
        dates = `${range(LIA.part2)} ${year(LIA.part2.end)}`;
        sub = isEnglishPage ? `Part 2 starts ${day(LIA.part2.start)}` : `Del 2 börjar ${day(LIA.part2.start)}`;
    } else if (now >= LIA.part2.start) {
        dates = `${range(LIA.part2)} ${year(LIA.part2.end)}`;
        sub = isEnglishPage ? "Part 2 of 2" : "Del 2 av 2";
    }

    return `<span class="lia-status"><span class="lia-dot" aria-hidden="true"></span><span>${title} ${link}</span></span>
        <strong class="lia-dates">${dates}</strong>
        <span class="lia-sub">${sub}</span>`;
}

function examHtml() {
    const title = isEnglishPage ? "Degree project" : "Examensarbete";
    const sub = isEnglishPage ? `Graduating ${day(EXAM.end)}` : `Examen ${day(EXAM.end)}`;
    return `<span class="lia-status"><span class="lia-glyph" aria-hidden="true"></span>${title}</span>
        <strong class="lia-dates">${range(EXAM)} ${year(EXAM.end)}</strong>
        <span class="lia-sub">${sub}</span>`;
}

export function initStatusWidget() {
    const widget = document.getElementById("statusWidget");
    if (!widget) return;

    const now = today();

    // Efter examen: "Söker jobb" säger att jag kan börja direkt
    if (now >= AVAILABLE_FROM) {
        const jobDates = document.getElementById("jobDates");
        if (jobDates) jobDates.textContent = isEnglishPage ? "Available now" : "Tillgänglig nu";
    }

    const left = coursesLeft(now);

    if (left.length) {
        widget.innerHTML = coursesHtml(left, now);
    } else if (now <= LIA.part2.end) {
        widget.classList.remove("courses-widget");
        widget.innerHTML = liaHtml(now);
    } else if (EXAM && now <= EXAM.end) {
        widget.classList.remove("courses-widget");
        widget.innerHTML = examHtml();
    } else {
        widget.remove(); // utbildningen är klar
    }
}
