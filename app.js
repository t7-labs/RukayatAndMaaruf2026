const wedding = window.WEDDING || {};
const weddingDate = new Date(wedding.date || "2026-12-26T09:00:00+01:00");
const pad = n => String(n).padStart(2, "0");
function tick() {
  const diff = Math.max(0, weddingDate - new Date());
  const values = { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 };
  Object.entries(values).forEach(([id, value]) => { const el = document.getElementById(id); if (el) el.textContent = id === "days" ? value : pad(value); });
}
tick(); setInterval(tick, 1000);

const form = document.getElementById("rsvp-form");
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!wedding.celebrationContactWhatsApp) { alert("The celebration contact’s WhatsApp number has not been added yet. Please contact the families directly."); return; }
  const data = new FormData(form);
  const name = data.get("name").trim();
  const attending = data.get("attending");
  const guests = data.get("guests");
  const message = data.get("message").trim();
  const text = `Hello, this is ${name}. ${attending === "Yes" ? `I will be attending` : `I will be unable to attend`} the wedding of ${wedding.bride} & ${wedding.groom}${attending === "Yes" ? ` with ${guests} guest(s)` : ""}.${message ? ` A note: ${message}` : ""}`;
  window.open(`https://wa.me/${wedding.celebrationContactWhatsApp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
});

const phoneLink = document.getElementById("celebration-contact-link");
if (wedding.celebrationContactWhatsApp) {
  phoneLink.href = `https://wa.me/${wedding.celebrationContactWhatsApp}`;
  phoneLink.target = "_blank";
  phoneLink.rel = "noreferrer";
} else {
  phoneLink.addEventListener("click", event => { event.preventDefault(); alert("The celebration contact’s WhatsApp number has not been added yet."); });
}

const hotelGrid = document.getElementById("hotel-grid");
(wedding.hotels || []).forEach(hotel => {
  const card = document.createElement("article");
  card.className = "hotel-card";
  card.innerHTML = `<img src="${hotel.image}" alt="A welcoming hotel stay in Kubwa" loading="lazy"><div class="hotel-content"><span class="hotel-tag">KUBWA STAY IDEA</span><h3>${hotel.name}</h3><p class="hotel-area">${hotel.area}</p><p class="hotel-note">${hotel.note}</p><a class="text-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.mapQuery || hotel.name + " Kubwa Abuja")}" target="_blank" rel="noreferrer">View on Google Maps ↗</a></div>`;
  hotelGrid.append(card);
});

const giftGrid = document.getElementById("gift-grid");
(wedding.gifts || []).forEach(gift => {
  const card = document.createElement("article");
  card.className = "registry-card";
  card.innerHTML = `<div class="registry-image"><img src="${gift.image}" alt="${gift.name}" loading="lazy"><span class="gift-badge">OPTIONAL</span></div><div class="registry-content"><span class="gift-category">${gift.category || "FOR OUR HOME"}</span><h3>${gift.name}</h3><p>${gift.detail}</p><button class="gift-cta open-gift-modal" type="button" data-gift="${gift.name}">Gift this idea <span>↗</span></button></div>`;
  giftGrid.append(card);
});

const modal = document.getElementById("gift-modal");
const accounts = document.getElementById("account-list");
document.querySelectorAll(".open-gift-modal").forEach(button => button.addEventListener("click", () => {
  document.getElementById("modal-gift-name").textContent = button.dataset.gift === "A thoughtful gesture"
    ? "Thank you for your kindness. Choose any account below to send your contribution."
    : `Thank you for considering “${button.dataset.gift}”. If you prefer, you can contribute toward this gift using any account below.`;
  renderGiftAccounts();
  document.getElementById("copy-status").textContent = "";
  modal.showModal();
}));
document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });

function renderGiftAccounts() {
  const list = wedding.giftAccounts || [];
  accounts.innerHTML = "";
  list.forEach((account, index) => {
    const hasDetails = Boolean(account.accountNumber && account.accountName);
    const item = document.createElement("section");
    item.className = "account-row";
    item.innerHTML = `<div class="account-row-heading"><b>${account.provider || `Account ${index + 1}`}</b>${account.bank ? `<span>${account.bank}</span>` : ""}</div><p class="account-name">${account.accountName || "Account name to be added"}</p><div class="account-number-row"><span>${account.accountNumber || "Account number to be added"}</span><button type="button" class="copy-account" ${hasDetails ? "" : "disabled"} data-number="${account.accountNumber || ""}">Copy number</button></div>`;
    accounts.append(item);
  });
  accounts.querySelectorAll(".copy-account:not(:disabled)").forEach(button => button.addEventListener("click", async () => {
    const number = button.dataset.number;
    try {
      await navigator.clipboard.writeText(number);
    } catch {
      const field = document.createElement("textarea"); field.value = number; field.style.position = "fixed"; field.style.opacity = "0"; document.body.append(field); field.select(); document.execCommand("copy"); field.remove();
    }
    document.getElementById("copy-status").textContent = "Account number copied.";
  }));
}

const opayLink = document.getElementById("opay-link");
const platform = navigator.userAgent.toLowerCase();
if (/iphone|ipad|ipod/.test(platform)) opayLink.href = wedding.opayApps?.ios || "https://apps.apple.com/ng/app/opay-beyond-banking/id1463776084";
else if (/android/.test(platform)) opayLink.href = wedding.opayApps?.android || "https://play.google.com/store/apps/details?id=team.opay.pay";
else opayLink.href = "https://www.opayweb.com/";

document.getElementById("calendar").addEventListener("click", () => {
  const start = weddingDate.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const endDate = new Date(weddingDate.getTime() + 3 * 60 * 60 * 1000);
  const end = endDate.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rukayat and Maaruf//Wedding//EN", "BEGIN:VEVENT", `DTSTART:${start}`, `DTEND:${end}`, "SUMMARY:Wedding Fatiha — Rukayat & Maaruf", "LOCATION:Ansar-ud-Deen Society, Kubwa Branch, Abuja", "DESCRIPTION:Reception follows immediately at Blossom Forth Event Centre.", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); link.download = "rukayat-and-maaruf-wedding.ics"; link.click(); URL.revokeObjectURL(link.href);
});

const themeButton = document.querySelector(".theme-toggle");
themeButton.addEventListener("click", () => { document.body.classList.toggle("dark"); localStorage.setItem("wedding-theme", document.body.classList.contains("dark") ? "dark" : "light"); });
if (localStorage.getItem("wedding-theme") === "dark") document.body.classList.add("dark");
const menuButton = document.querySelector(".menu-toggle");
menuButton.addEventListener("click", () => { const open = document.querySelector(".nav").classList.toggle("open"); menuButton.setAttribute("aria-expanded", open); });
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => { document.querySelector(".nav").classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); }));
document.querySelectorAll(".section").forEach(section => section.classList.add("reveal"));
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(section => observer.observe(section));
} else document.querySelectorAll(".reveal").forEach(section => section.classList.add("visible"));
document.querySelector(".hashtag").textContent = wedding.hashtag || "#RukayatAndMaaruf2026";
