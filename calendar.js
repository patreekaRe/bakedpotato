(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shows = window.SHOWS || [];
  const byDate = Object.fromEntries(shows.map((s) => [s.date, s]));

  // Same "tonight" rule as the homepage: Los Angeles time, rolling over at 3AM.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date(Date.now() - 3 * 3600e3));

  const months = [...new Set(shows.map((s) => s.date.slice(0, 7)))].sort();
  if (!months.includes(today.slice(0, 7))) months.push(today.slice(0, 7));
  months.sort();
  let mi = months.indexOf(today.slice(0, 7));
  let selected = byDate[today] ? today : (shows.find((s) => s.date >= today) || {}).date;

  const priceLine = ([a, b, p]) => `${a === b ? `Inside $${a}` : `Inside $${a} / $${b}`} · Patio $${p}`;
  const long = (iso) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(new Date(iso + "T12:00:00Z"));

  const renderDay = () => {
    const el = document.getElementById("day");
    const s = byDate[selected];
    if (!s) { el.innerHTML = selected ? `<p class="lede">${esc(long(selected))}: lineup to be announced.</p>` : ""; return; }
    const past = s.date < today;
    el.innerHTML = `
      <article class="tonight">
        <img src="${esc(s.img)}" alt="" width="800" height="450">
        <div class="tonight-body">
          <p class="badge">${s.date === today ? "Tonight · " : ""}${esc(long(s.date))}</p>
          <h2>${esc(s.title)}</h2>
          ${s.feat ? `<p class="feat">${esc(s.feat)}</p>` : ""}
          <p class="names">${esc(s.lineup.map(([n]) => n).slice(0, 6).join(", "))}${s.lineup.length > 6 ? ` + ${s.lineup.length - 6} more` : ""}</p>
          <p class="prices">${esc(s.priceText)}</p>
          ${past ? `<p class="names">This show has passed.</p>` : `<a class="btn btn-lg" href="tickets.html?event=${s.id}">Get tickets</a>`}
        </div>
      </article>`;
  };

  const render = () => {
    const [y, m] = months[mi].split("-").map(Number);
    const first = new Date(Date.UTC(y, m - 1, 1));
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    document.getElementById("month").textContent = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "long", year: "numeric" }).format(first);
    document.getElementById("prev").disabled = mi === 0;
    document.getElementById("next").disabled = mi === months.length - 1;

    let h = "<span></span>".repeat(first.getUTCDay());
    for (let d = 1; d <= days; d++) {
      const iso = `${months[mi]}-${String(d).padStart(2, "0")}`;
      const s = byDate[iso];
      const cls = ["cal-cell", s ? "has-show" : "", iso < today ? "past" : "", iso === today ? "today" : "", iso === selected ? "sel" : ""].join(" ");
      h += s
        ? `<button type="button" class="${cls}" data-d="${iso}" aria-label="${esc(long(iso))}: ${esc(s.title)}" aria-pressed="${iso === selected}"
             style="background-image:linear-gradient(rgba(20,10,10,.35),rgba(20,10,10,.82)),url('${esc(s.img)}')"><b>${d}</b><span>${esc(s.title)}</span></button>`
        : `<span class="${cls}"><b>${d}</b></span>`;
    }
    document.getElementById("cal").innerHTML = h;
    renderDay();
  };

  document.getElementById("cal").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]");
    if (!b) return;
    selected = b.dataset.d;
    render();
    document.getElementById("day").scrollIntoView({ block: "nearest" });
  });
  document.getElementById("prev").addEventListener("click", () => { mi--; render(); });
  document.getElementById("next").addEventListener("click", () => { mi++; render(); });
  render();
})();
