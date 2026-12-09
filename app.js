(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // "Tonight" in Los Angeles. The club runs until 1AM, so the night doesn't roll over until 3AM.
  const laDate = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(d);
  const today = laDate(new Date(Date.now() - 3 * 3600e3));

  const parts = (iso) => {
    const d = new Date(iso + "T12:00:00Z");
    const f = (opt) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...opt }).format(d);
    return { dow: f({ weekday: "short" }), dowLong: f({ weekday: "long" }), mon: f({ month: "short" }), day: f({ day: "numeric" }) };
  };

  const priceLine = ([first, second, patio]) => {
    const inside = first === second ? `Inside $${first}` : `Inside $${first} / $${second}`;
    return `${inside} · Patio $${patio}`;
  };

  const lineupHtml = (lineup) =>
    lineup.length
      ? `<ul class="lineup">${lineup.map(([n, r]) => `<li><span>${esc(n)}</span><em>${esc(r)}</em></li>`).join("")}</ul>`
      : `<ul class="lineup"><li><em>Lineup to be announced</em></li></ul>`;

  const upcoming = (window.SHOWS || []).filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date));

  // ---- Tonight / next up ----
  const tonightEl = document.getElementById("tonight");
  const next = upcoming[0];
  if (next) {
    const p = parts(next.date);
    const isTonight = next.date === today;
    const names = next.lineup.slice(0, 5).map(([n]) => n).join(", ") + (next.lineup.length > 5 ? ` + ${next.lineup.length - 5} more` : "");
    tonightEl.innerHTML = `
      <img src="${esc(next.img)}" alt="" width="800" height="450">
      <div class="tonight-body">
        <p class="badge">${isTonight ? "Tonight" : "Next up"} · ${p.dow}, ${p.mon} ${p.day}</p>
        <h2>${esc(next.title)}</h2>
        ${next.feat ? `<p class="feat">${esc(next.feat)}</p>` : ""}
        <p class="names">${esc(names)}</p>
        <p class="prices">${esc(next.priceText)}</p>
        <a class="btn btn-lg" href="tickets.html?event=${next.id}">Get tickets</a>
      </div>`;
  } else {
    tonightEl.innerHTML = `
      <div class="tonight-body">
        <p class="badge">Live nightly</p>
        <h2>See who's playing</h2>
        <a class="btn btn-lg" href="tickets.html?view=calendar">View the calendar</a>
      </div>`;
  }

  // ---- Show list ----
  const FIRST = 14; // nights shown before "Show all"
  const list = document.getElementById("show-list");
  list.innerHTML = upcoming.length
    ? upcoming.map((s, i) => {
        const p = parts(s.date);
        const sub = s.feat || s.lineup.slice(0, 3).map(([n]) => n).join(", ");
        return `
        <li class="show${s.date === today ? " is-tonight" : ""}${i >= FIRST ? " extra" : ""}" data-q="${esc((s.title + " " + (s.feat || "") + " " + s.lineup.flat().join(" ")).toLowerCase())}">
          <details>
            <summary>
              <span class="date" aria-label="${p.dowLong}, ${p.mon} ${p.day}"><small>${p.dow}</small><b>${p.day}</b><small>${p.mon}</small></span>
              <img src="${esc(s.img)}" alt="" loading="lazy" width="64" height="64">
              <span class="info"><strong>${esc(s.title)}</strong><span>${esc(sub)}</span></span>
              <span class="chev" aria-hidden="true"></span>
            </summary>
            ${lineupHtml(s.lineup)}
          </details>
          <div class="show-foot">
            <span class="prices">${esc(s.priceText)}</span>
            <a class="btn btn-sm" href="tickets.html?event=${s.id}" aria-label="Tickets for ${esc(s.title)}, ${p.mon} ${p.day}">Tickets</a>
          </div>
        </li>`;
      }).join("")
    : `<li class="empty">The schedule is being updated. <a href="tickets.html?view=calendar">See the full calendar</a>.</li>`;

  const showAll = document.getElementById("show-all");
  if (upcoming.length > FIRST) {
    showAll.hidden = false;
    showAll.textContent = "Show all " + upcoming.length + " shows";
    showAll.addEventListener("click", () => { list.classList.add("all"); showAll.hidden = true; });
  }

  // ---- Show search ----
  const showQ = document.getElementById("show-q");
  const showCount = document.getElementById("show-count");
  showQ.addEventListener("input", () => {
    const t = showQ.value.trim().toLowerCase();
    list.classList.toggle("searching", !!t);
    let n = 0;
    list.querySelectorAll(".show").forEach((li) => { const ok = !t || li.dataset.q.includes(t); li.hidden = !ok; if (ok) n++; });
    showCount.textContent = t ? (n ? n + (n === 1 ? " night" : " nights") + ' with "' + showQ.value.trim() + '"' : 'No upcoming shows match "' + showQ.value.trim() + '"') : "";
  });

  // ---- Artists ----
  const artists = window.ARTISTS || {};
  document.getElementById("artist-list").innerHTML = Object.entries(artists)
    .map(([letter, names]) => `<div class="letter"><h3>${letter}</h3><ul>${names.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`)
    .join("");
})();
