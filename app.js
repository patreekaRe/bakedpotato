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
        <p class="prices"><span class="times">${esc(next.times)}</span>${esc(next.priceText)}</p>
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
  // Each row is one link to the show's page, where the lineup, prices and tickets are.
  const FIRST = 10; // nights shown before "Show all"
  const list = document.getElementById("show-list");
  list.innerHTML = upcoming.length
    ? upcoming.map((s, i) => {
        const p = parts(s.date);
        const isTonight = s.date === today;
        const sub = s.feat || s.lineup.slice(0, 3).map(([n]) => n).join(", ");
        return `
        <li class="show${isTonight ? " is-tonight" : ""}${i >= FIRST ? " extra" : ""}" data-q="${esc((s.title + " " + (s.feat || "") + " " + s.lineup.flat().join(" ")).toLowerCase())}">
          <a href="tickets.html?event=${s.id}">
            <span class="date"><small>${p.dow}</small><b>${p.day}</b><small>${p.mon}</small></span>
            <span class="info"><strong>${esc(s.title)}${isTonight ? ' <span class="pill">Tonight</span>' : ""}</strong>${sub ? `<span>${esc(sub)}</span>` : ""}</span>
            <span class="price">${esc(s.priceText)}</span>
            <span class="go" aria-hidden="true"></span>
          </a>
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
})();
