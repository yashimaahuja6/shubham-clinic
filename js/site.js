/* Shared header, footer and page content. Text to edit is in config.js. */
(function () {
  const C = window.CLINIC;
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const pages = [
    ["index.html", "Home"],
    ["services.html", "Services"],
    ["about.html", "About"],
    ["contact.html", "Contact"]
  ];
  const current = location.pathname.split("/").pop() || "index.html";
  const slug = (t) => t.toLowerCase().replace(/[^a-z]+/g, "-");
  const link = ([href, label]) =>
    `<a href="${href}"${href === current ? ' aria-current="page"' : ""}>${label}</a>`;

  const mapsUrl = C.mapsLink;
  const telUrl = "tel:" + C.phoneLink;
  const waLink = (message) => C.whatsapp ? "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(message) : "";
  const waUrl = waLink("Hello, I would like to ask about an appointment.");

  $("#site-header").innerHTML = `
    ${C.showDraftBanner ? `<div class="draft" role="note"><strong>Draft</strong> This website is still being prepared.</div>` : ""}
    <div class="bar wrap">
      <a class="brand" href="index.html" aria-label="${C.name} - home">
        <b>${C.shortName}</b><small>${C.tagline}</small>
      </a>
      <button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav id="nav">${pages.map(link).join("")}<a class="btn" data-book href="${telUrl}">Book Appointment</a></nav>
    </div>`;

  $(".menu").addEventListener("click", (e) => {
    const open = $("#nav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });

  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  $("#site-footer").innerHTML = `
    <div class="wrap foot">
      <div class="about brand"><b>${C.shortName}</b><small>${C.tagline}</small>
        <p class="rule">Dental care in Jamalpur, Ludhiana, with time to talk through your comfort, your health and the smile you want.</p></div>
      <div><h3>Quick Links</h3><ul>${pages.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}<li><a data-book href="${telUrl}">Book Appointment</a></li></ul></div>
      <div><h3>Contact Us</h3><ul class="icons">
        <li>${icon('<path d="M12 21s7-6.300 7-11.500A7 7 0 0 0 5 9.500C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>')}<a href="${mapsUrl}" target="_blank" rel="noopener">${C.address}</a></li>
        <li>${icon('<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>')}<a href="${telUrl}">${C.phoneDisplay}</a></li>
        <li>${icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}<span>${C.hoursText}. ${C.closedText}.</span></li>
      </ul></div>
    </div>
    <div class="wrap base"><span>&copy; ${new Date().getFullYear()} ${C.name}</span><span>General information, not medical advice.</span></div>
    <div class="callbar">
      <a href="${telUrl}">Call</a>
      ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
      <a href="${mapsUrl}" target="_blank" rel="noopener">Directions</a>
    </div>
    <dialog class="book" aria-labelledby="book-title">
      <form method="dialog"><button class="close" aria-label="Close">&times;</button></form>
      <h2 id="book-title">Book Appointment</h2>
      <p>Call or message the clinic to arrange a time.<br>${C.hoursText}.</p>
      <a class="btn" href="${telUrl}">Call ${C.phoneDisplay}</a>
      ${waUrl ? `<a class="btn alt" data-book-wa href="${waUrl}" target="_blank" rel="noopener">Message on WhatsApp</a>` : ""}
    </dialog>`;

  /* Every "Book" button opens the call / WhatsApp choice. data-book="Dental Implants"
     mentions that service in the WhatsApp message. */
  const dialog = $("dialog.book");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-book]");
    if (b) {
      e.preventDefault();
      const wa = dialog.querySelector("[data-book-wa]");
      if (wa) wa.href = waLink(`Hello, I would like to book an appointment${b.dataset.book ? " for " + b.dataset.book : ""}.`);
      dialog.showModal();
    } else if (e.target === dialog) dialog.close();
  });

  /* Fill in details used inside the pages: <span data-clinic="address"></span> */
  $$("[data-clinic]").forEach((el) => (el.textContent = C[el.dataset.clinic]));
  $$("[data-tel]").forEach((el) => (el.href = telUrl));
  $$("[data-map]").forEach((el) => (el.href = mapsUrl));
  $$("[data-wa]").forEach((el) => (waUrl ? (el.href = waUrl) : el.remove()));

  /* Open / closed badge, always worked out in Indian time */
  const mins = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const nowIST = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  $$("[data-status]").forEach((el) => {
    const n = nowIST();
    const m = n.getHours() * 60 + n.getMinutes();
    const open = C.openDays.includes(n.getDay()) && m >= mins(C.openTime) && m < mins(C.closeTime);
    el.textContent = open ? "Open now" : "Closed now";
    el.classList.add(open ? "is-open" : "is-closed");
  });

  /* Service cards. data-services="6" shows the first six; data-full adds the longer text. */
  $$("[data-services]").forEach((box) => {
    const limit = Number(box.dataset.services) || C.services.length;
    const full = box.hasAttribute("data-full");
    box.innerHTML = C.services.slice(0, limit).map((s) => `
      <article class="card" id="${slug(s.name)}">
        <div class="pic"><img src="${s.image}" alt="" width="800" height="430" loading="lazy"></div>
        <div class="text"><h3>${s.name}</h3>
          <p>${s.summary}${full ? " " + s.detail : ""}</p>
          ${full ? `<a class="more" data-book="${s.name}" href="${telUrl}" aria-label="Book ${s.name}">Book this service</a>`
                 : `<a class="more" href="services.html#${slug(s.name)}" aria-label="Learn more about ${s.name}">Learn more</a>`}</div>
      </article>`).join("");
  });

  $$("[data-stats]").forEach((box) => {
    box.innerHTML = C.stats.map((s) => `<div><b>${s.figure}</b><span>${s.label}</span></div>`).join("");
  });

  /* Google rating, then either the reviews in config.js or the topics patients mention */
  const stars = (n) => "\u2605".repeat(n) + "\u2606".repeat(5 - n);
  const G = C.google;
  $$("[data-rating]").forEach((box) => {
    box.innerHTML = `<div class="score"><b>${G.rating}</b><div><div class="stars" role="img" aria-label="${G.rating} out of 5">${stars(Math.round(G.rating))}</div>
        <span>${G.count} reviews on Google</span></div></div>
      <blockquote>\u201c${G.quote}\u201d<small>Google review</small></blockquote>
      <a class="btn alt" href="${mapsUrl}" target="_blank" rel="noopener">Read all reviews</a>`;
  });
  $$("[data-reviews]").forEach((box) => {
    box.innerHTML = C.reviews.length
      ? C.reviews.map((r) => `<figure class="review"><div class="stars" role="img" aria-label="${r.stars} out of 5 stars">${stars(r.stars)}</div>
          <blockquote>${r.text}</blockquote><b>${r.name}</b><small>${r.treatment}</small></figure>`).join("")
      : G.topics.map((t) => `<div class="review"><h3>${t.name}</h3><p>${t.text}</p><small>Mentioned in ${t.mentions} Google reviews</small></div>`).join("");
  });

  /* "Why Patients Choose Us" plays once, when it scrolls into view */
  $$("[data-animate]").forEach((el) => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("waiting");
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add("playing");
      seen.disconnect();
    }, { threshold: 0.25 });
    seen.observe(el);
  });

  $$("[data-faqs]").forEach((box) => {
    box.innerHTML = C.faqs.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
  });

  /* The cards are added by this script, so jump to a linked one once they exist */
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

  window.CLINIC_HELPERS = { mins, nowIST };
})();
