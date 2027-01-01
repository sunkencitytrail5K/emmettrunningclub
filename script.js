// Lets the CSS know JavaScript is working
document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const button = document.querySelector(".menu-button");
const nav = document.querySelector("#main-nav");

// Phone menu: open and close
function setMenu(open) {
  nav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  button.setAttribute("aria-expanded", open);
  button.textContent = open ? "✕ Close" : "Menu";
}
button.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.matchMedia("(min-width: 801px)").addEventListener("change", () => setMenu(false));

// Laptop header: hide when scrolling down, show when scrolling up
let lastY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  header.classList.toggle("hidden", y > lastY && y > 120);
  lastY = y;
}, { passive: true });

// ===== Sign-up form =====
// PASTE your Apps Script web app URL between the quotes:
const SCRIPT_URL = "";

const form = document.querySelector("#signup-form");
if (form) {
  const status = document.querySelector("#form-status");
  const submit = form.querySelector("button[type=submit]");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!SCRIPT_URL) {
      status.textContent = "Sign-ups are not connected yet. Please just show up to a run!";
      return;
    }
    submit.disabled = true;
    status.textContent = "Sending...";
    try {
      const reply = await fetch(SCRIPT_URL, { method: "POST", body: new URLSearchParams(new FormData(form)) });
      const data = await reply.json();
      if (!data.ok) throw new Error("Not saved");
      form.reset();
      status.textContent = "You're signed up! A coach will contact you.";
    } catch (err) {
      status.textContent = "Something went wrong. Please try again, or tell a coach at a run.";
    }
    submit.disabled = false;
  });
}
