/* -----------------------------------------
   🧰 UTILS – små hjälpare som flera moduler använder
   (samma tanke som en Helpers-mapp i BankApp)
----------------------------------------- */

// Sidans språk: ?lang=en i länken går först, annars det man valde senast, annars svenska
function savedLanguage() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
}

const fromLink = new URLSearchParams(window.location.search).get("lang");
export const language = fromLink === "en" || fromLink === "sv" ? fromLink : savedLanguage() === "en" ? "en" : "sv";
export const isEnglishPage = language === "en";

// Sätter text bara om elementet finns → ingen krasch på sidor som saknar elementet
export function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
}
