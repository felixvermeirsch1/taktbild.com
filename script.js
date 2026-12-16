/* ==========================================================
   TAKTBILD – Videos hier eintragen
   ----------------------------------------------------------
   id:        die YouTube-Video-ID (der Teil nach "v=" im Link)
              z. B. https://www.youtube.com/watch?v=dQw4w9WgXcQ
                                                    ^^^^^^^^^^^ das ist die ID
   kategorie: "Musikvideo", "Wettbewerb", "Konzert" oder "Kurzfilm"
   titel_en / kuenstler_en: optional, englische Fassung für /en/
   ========================================================== */
const VIDEOS = [
  { id: "iLgMAPz6ovI", titel: "Ascending",                                     kuenstler: "Dominik Wagner",                kategorie: "Musikvideo" },
  { id: "U-yLOlLQHe4", titel: "bird’s nest",                                   kuenstler: "nilena",                        kategorie: "Musikvideo" },
  { id: "JVwez0vWPhE", titel: "Mancini & Mercer: Moon River",                  kuenstler: "Dominik Wagner & Lauma Skride", kategorie: "Musikvideo" },
  { id: "-7KdBwsf9rw", titel: "Brahms: Rhapsodie Es-Dur, op. 119 Nr. 4",       kuenstler: "Dmytro Choni · Klavier",        kategorie: "Musikvideo", titel_en: "Brahms: Rhapsody in E-flat major, Op. 119 No. 4", kuenstler_en: "Dmytro Choni · Piano" },
  { id: "uBRQA8v3UAk", titel: "Max Richter: Mercy",                            kuenstler: "Dominik Wagner & Lauma Skride", kategorie: "Musikvideo" },
  { id: "-M1cmArfOi8", titel: "The Photographer",                              kuenstler: "Jean Felicien",                kategorie: "Musikvideo" },
  { id: "rZXsuTHanpM", titel: "Bach: Suite Nr. 1, BWV 1007 – Prélude",        kuenstler: "Dominik Wagner",                kategorie: "Musikvideo", titel_en: "Bach: Suite No. 1, BWV 1007 – Prélude" },
  { id: "auLwNxixJoo", titel: "Chopin: Nocturne op. 9 Nr. 2",                  kuenstler: "Dominik Wagner & Lauma Skride", kategorie: "Musikvideo", titel_en: "Chopin: Nocturne Op. 9 No. 2" },
  { id: "k4znU0gKCjI", titel: "Gershwin: Rhapsody in Blue",                    kuenstler: "Dominik Wagner & Polina Sasko", kategorie: "Konzert" },
  { id: "x5v_DCbJR04", titel: "Fauré: Klavierquartett Nr. 1 c-Moll, op. 15",  kuenstler: "Tara Festival 2025",            kategorie: "Konzert", titel_en: "Fauré: Piano Quartet No. 1 in C minor, Op. 15" },
  { id: "d_ErIOPp2qg", titel: "Chapters – A Double Bass Story",               kuenstler: "Dominik Wagner & Lauma Skride · Album-Trailer", kategorie: "Kurzfilm", kuenstler_en: "Dominik Wagner & Lauma Skride · Album trailer" },
  { id: "U15xyR_-dGA", titel: "Tara Festival 2025",                            kuenstler: "Aftermovie",                   kategorie: "Kurzfilm" },
  { id: "nzapQRoSoaw", titel: "Schubert/Liszt: Der Wanderer",                  kuenstler: "Bella Schütz · Klavier",        kategorie: "Wettbewerb", kuenstler_en: "Bella Schütz · Piano" },
  { id: "vx0gi6VdEso", titel: "Schumann: Cellokonzert a-Moll, op. 129 – I. Satz", kuenstler: "Joël Geniet · Violoncello",  kategorie: "Wettbewerb", titel_en: "Schumann: Cello Concerto in A minor, Op. 129 – I", kuenstler_en: "Joël Geniet · Cello" },
];

/* ---------- Sprache ---------- */
const EN = document.documentElement.lang === "en";
const T = EN ? {
  cat: { Musikvideo: "Music video", Konzert: "Concert", Kurzfilm: "Short film & trailer", Wettbewerb: "Audition & competition" },
  play: "Play video", soon: "Video coming soon",
  missing: "Please fill in the highlighted fields.",
  sending: "Sending …",
  thanks: "Thank you! Your enquiry has arrived. I will be in touch shortly.",
  fail: 'Something went wrong. Please write to me directly at <a href="mailto:hallo@taktbild.com">hallo@taktbild.com</a>.',
  subject: "Enquiry (EN)",
} : {
  cat: { Musikvideo: "Musikvideo", Konzert: "Konzert", Kurzfilm: "Kurzfilm & Trailer", Wettbewerb: "Vorspiel & Wettbewerb" },
  play: "Video abspielen", soon: "Video folgt",
  missing: "Bitte füllen Sie die markierten Felder aus.",
  sending: "Wird gesendet …",
  thanks: "Danke! Ihre Anfrage ist angekommen. Ich melde mich in Kürze.",
  fail: 'Das hat leider nicht geklappt. Schreiben Sie mir gern direkt an <a href="mailto:hallo@taktbild.com">hallo@taktbild.com</a>.',
  subject: "Anfrage",
};

/* ---------- Videos anzeigen ---------- */
const grid = document.getElementById("video-grid");

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

VIDEOS.forEach(v => {
  const titel = (EN && v.titel_en) || v.titel;
  const kuenstler = (EN && v.kuenstler_en) || v.kuenstler;
  const card = document.createElement("figure");
  card.className = "card reveal";
  card.dataset.kategorie = v.kategorie;

  const hasVideo = v.id && v.id.trim() !== "";
  const player = hasVideo
    ? `<button class="player" data-id="${escapeHtml(v.id)}" aria-label="${T.play}: ${escapeHtml(titel)}">
         <img src="https://i.ytimg.com/vi/${escapeHtml(v.id)}/hqdefault.jpg" alt="" loading="lazy">
         <span class="play" aria-hidden="true"></span>
       </button>`
    : `<div class="player is-empty"><span>${T.soon}</span></div>`;

  card.innerHTML = `
    ${player}
    <figcaption class="card-meta">
      <div>
        <h3 class="card-title">${escapeHtml(titel)}</h3>
        <p class="card-artist">${escapeHtml(kuenstler)}</p>
      </div>
      <span class="card-cat">${escapeHtml(T.cat[v.kategorie] || v.kategorie)}</span>
    </figcaption>`;
  grid.appendChild(card);
});

/* Video erst beim Klick laden (schneller + datenschutzfreundlich) */
grid.addEventListener("click", e => {
  const btn = e.target.closest(".player[data-id]");
  if (!btn || btn.querySelector("iframe")) return;
  const id = encodeURIComponent(btn.dataset.id);
  btn.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0"
    title="YouTube-Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
});

/* ---------- Filter ---------- */
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".card").forEach(card => {
      card.hidden = !(f === "alle" || card.dataset.kategorie === f);
    });
  });
});

/* ---------- Header beim Scrollen ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Sanftes Einblenden ---------- */
document.querySelectorAll(".movements li, .about-text, .about-photo, .pricing-note, .contact-intro, .form")
  .forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- Kontaktformular (Web3Forms) ---------- */
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", async e => {
  e.preventDefault();
  statusEl.className = "form-status";

  // Pflichtfelder prüfen
  let ok = true;
  form.querySelectorAll("[required]").forEach(input => {
    const wrapper = input.closest(".field, .consent");
    const valid = input.type === "checkbox" ? input.checked : input.checkValidity() && input.value.trim() !== "";
    wrapper.classList.toggle("is-invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    statusEl.textContent = T.missing;
    statusEl.classList.add("err");
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  if (data.botcheck) return; // Spam
  data.subject = `${T.subject}: ${data.projekt} – ${data.name}`;

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  statusEl.textContent = T.sending;

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (json.success) {
      form.reset();
      statusEl.textContent = T.thanks;
      statusEl.classList.add("ok");
    } else {
      throw new Error(json.message);
    }
  } catch (err) {
    statusEl.innerHTML = T.fail;
    statusEl.classList.add("err");
  } finally {
    button.disabled = false;
  }
});

form.querySelectorAll("input, select, textarea").forEach(el =>
  el.addEventListener("input", () => el.closest(".field, .consent")?.classList.remove("is-invalid"))
);

/* ---------- Jahr im Footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
