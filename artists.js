(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date(Date.now() - 3 * 3600e3));
  const short = (iso) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" }).format(new Date(iso + "T12:00:00Z"));

  // Everyone in an upcoming lineup, with every night they play.
  const soon = new Map();
  (window.SHOWS || []).filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date)).forEach((s) =>
    s.lineup.forEach(([name, role]) => {
      if (!soon.has(name)) soon.set(name, { name, role, nights: [] });
      soon.get(name).nights.push(s);
    }));
  const people = [...soon.values()].sort((a, b) => a.name.localeCompare(b.name));
  const hall = window.ARTISTS || {};

  const render = (term) => {
    const t = term.trim().toLowerCase();
    const hit = (s) => !t || s.toLowerCase().includes(t);

    const p = people.filter((x) => hit(x.name) || hit(x.role) || x.nights.some((n) => hit(n.title)));
    document.getElementById("soon").innerHTML = p.map((x) => `
      <li>
        <div><strong>${esc(x.name)}</strong><em>${esc(x.role)}</em></div>
        <div class="nights">${x.nights.map((n) => `<a href="tickets.html?event=${n.id}" title="${esc(n.title)}">${short(n.date)}</a>`).join("")}</div>
      </li>`).join("");
    document.getElementById("soon-sec").hidden = !p.length;

    let total = 0;
    document.getElementById("hall").innerHTML = Object.entries(hall).map(([letter, names]) => {
      const list = names.filter(hit);
      total += list.length;
      return list.length ? `<div class="letter"><h3>${letter}</h3><ul>${list.map((n) => `<li>${esc(n)}${soon.has(n) ? ` <a class="pill" href="tickets.html?event=${soon.get(n).nights[0].id}">${short(soon.get(n).nights[0].date)}</a>` : ""}</li>`).join("")}</ul></div>` : "";
    }).join("");
    document.getElementById("hall-sec").hidden = !total;

    document.getElementById("count").textContent = t ? (p.length + total ? `${p.length + total} match${p.length + total === 1 ? "" : "es"} for "${term.trim()}"` : `No one found for "${term.trim()}"`) : "";
  };

  const input = document.getElementById("q");
  input.addEventListener("input", () => render(input.value));
  input.value = new URLSearchParams(location.search).get("q") || "";
  render(input.value);
})();
