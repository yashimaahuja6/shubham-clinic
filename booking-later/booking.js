/* DEMO booking. Nothing is sent or saved anywhere.
   To use Google Calendar, set googleBookingUrl in config.js. */
(function () {
  const C = window.CLINIC;
  const { mins, nowIST } = window.CLINIC_HELPERS;
  const root = document.getElementById("booking");

  if (C.googleBookingUrl) {
    root.innerHTML = `<iframe class="gcal" title="Book an appointment" src="${C.googleBookingUrl}"></iframe>`;
    return;
  }

  const form = document.getElementById("demo-form");
  const daysBox = document.getElementById("days");
  const slotsBox = document.getElementById("slots");
  const result = document.getElementById("result");
  const select = document.getElementById("service");
  const submit = form.querySelector("[type=submit]");

  C.services.forEach((s) => select.add(new Option(s.name, s.name)));
  const wanted = new URLSearchParams(location.search).get("service");
  if (C.services.some((s) => s.name === wanted)) select.value = wanted;

  const label12 = (t) => {
    const h = Math.floor(mins(t) / 60);
    return `${h % 12 || 12}:${t.slice(3)} ${h < 12 ? "AM" : "PM"}`;
  };

  // Times still ahead on the given day
  function slotsFor(date) {
    const now = nowIST();
    const today = date.toDateString() === now.toDateString();
    const nowMins = now.getHours() * 60 + now.getMinutes();
    return C.sampleSlots.filter((t) => !today || mins(t) > nowMins);
  }

  // Next 6 open days that still have a slot
  const days = [];
  const d = nowIST();
  for (let i = 0; i < 30 && days.length < 6; i++) {
    if (C.openDays.includes(d.getDay()) && slotsFor(d).length) days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }

  const fmt = (date, opts) => date.toLocaleDateString("en-IN", opts);
  let day = days[0];
  let slot = "";

  function update() {
    submit.disabled = !slot;
    result.hidden = true;
  }

  function drawSlots() {
    slot = "";
    slotsBox.innerHTML = slotsFor(day).map((t) =>
      `<button type="button" class="chip" aria-pressed="false" data-slot="${t}">${label12(t)}</button>`).join("");
    update();
  }

  daysBox.innerHTML = days.map((date, i) =>
    `<button type="button" class="chip day" aria-pressed="${i === 0}" data-day="${i}">
       <small>${fmt(date, { weekday: "short" })}</small>${fmt(date, { day: "numeric", month: "short" })}</button>`).join("");

  function press(box, button) {
    box.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === button));
  }

  daysBox.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    day = days[Number(b.dataset.day)];
    press(daysBox, b);
    drawSlots();
  });

  slotsBox.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    slot = b.dataset.slot;
    press(slotsBox, b);
    update();
  });

  select.addEventListener("change", () => (result.hidden = true));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!slot) return;
    result.innerHTML = `<strong>Demo only. No appointment has been booked.</strong>
      <p>You picked <b>${select.value}</b> on <b>${fmt(day, { weekday: "long", day: "numeric", month: "long" })}</b> at <b>${label12(slot)}</b>.
      Nothing was sent or saved. To arrange a real visit, call <a href="tel:${C.phoneLink}">${C.phoneDisplay}</a>.</p>`;
    result.hidden = false;
    result.scrollIntoView({ block: "nearest" });
  });

  drawSlots();
})();
