// Show page, ticket picker, donation and "resend tickets" flows.
// MOCK: nothing here charges a card or sends anything. On a live site the last
// step of each flow would hand off to the club's ticketing provider.
(() => {
  const FEE = 6.25; // processing fee per ticket
  const MAX = 8; // most tickets of one kind in one order
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const usd = (n) => "$" + n.toFixed(2);
  const q = new URLSearchParams(location.search);
  const page = document.getElementById("page");
  const DEMO = `<p class="demo-note"><strong>Demo only.</strong> Nothing was charged or sent. On the live site this step continues to secure payment.</p>`;

  if (q.get("view") === "calendar") { location.replace("calendar.html"); return; }

  const eventId = q.get("event");
  const show = /^\d+$/.test(eventId || "") && (window.SHOWS || []).find((s) => String(s.id) === eventId);

  // ------------------------------------------------------------ a single show
  if (show) {
    const d = new Date(show.date + "T12:00:00Z");
    const when = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(d);
    const tiers = show.tiers.map(([name, note, price], i) => ({ key: "t" + i, name, note, price }));
    const qty = Object.fromEntries(tiers.map((t) => [t.key, 0]));
    const hasPatio = tiers.some((t) => /video/i.test(t.note));

    const ymd = show.date.replace(/-/g, "");
    const next = new Date(d.getTime() + 864e5).toISOString().slice(0, 10).replace(/-/g, "");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `UID:${show.id}@thebakedpotato`, `DTSTART;VALUE=DATE:${ymd}`, `DTEND;VALUE=DATE:${next}`,
      `SUMMARY:${show.title} at The Baked Potato`, "LOCATION:3787 Cahuenga Blvd\\, Studio City\\, CA 91604", "END:VEVENT", "END:VCALENDAR"].join("\r\n");

    document.title = `${show.title}, ${when} — The Baked Potato`;
    page.innerHTML = `
      <p class="crumb"><a href="index.html#shows">Shows</a> / ${esc(show.title)}</p>
      <article class="event">
        <img src="${esc(show.img)}" alt="" width="800" height="450">
        <div class="event-body">
          <p class="badge">${esc(when)} · ${esc(show.times)}</p>
          <h1>${esc(show.title)}</h1>
          ${show.feat ? `<p class="feat">${esc(show.feat)}</p>` : ""}
          <div class="event-actions">
            <a class="btn btn-ghost btn-sm" download="baked-potato-${show.id}.ics" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}">Add to calendar</a>
            <button class="btn btn-ghost btn-sm" id="share" type="button">Share</button>
          </div>
          <h2>Lineup</h2>
          <ul class="lineup">${show.lineup.length ? show.lineup.map(([n, r]) => `<li><span>${esc(n)}</span><em>${esc(r)}</em></li>`).join("") : "<li><em>Lineup to be announced</em></li>"}</ul>
        </div>
      </article>

      <section class="order" id="order" aria-labelledby="order-h">
        <h2 id="order-h">Choose your tickets</h2>
        <ul class="tiers">
          ${tiers.map((t) => `
          <li>
            <span>${t.name} <b>$${t.price}</b><small>${t.note}</small></span>
            <span class="stepper">
              <button type="button" data-k="${t.key}" data-d="-1" aria-label="Fewer ${t.name} tickets">−</button>
              <output id="q-${t.key}" aria-live="polite">0</output>
              <button type="button" data-k="${t.key}" data-d="1" aria-label="More ${t.name} tickets">+</button>
            </span>
          </li>`).join("")}
        </ul>
        <dl class="summary" id="summary"></dl>
        <button class="btn btn-lg" id="pay" type="button" disabled>Select tickets</button>
        <p class="policy">No refunds, exchanges or transfers.${hasPatio ? " Patio seats watch a live video feed and are not inside the club." : ""}</p>
      </section>`;

    const count = () => Object.values(qty).reduce((a, b) => a + b, 0);
    const subtotal = () => tiers.reduce((sum, t) => sum + qty[t.key] * t.price, 0);
    const lines = () => tiers.filter((t) => qty[t.key]).map((t) => `<div><dt>${qty[t.key]} × ${t.name}</dt><dd>${usd(qty[t.key] * t.price)}</dd></div>`).join("");
    const totals = () => `${lines()}<div><dt>Processing fee (${count()} × ${usd(FEE)})</dt><dd>${usd(count() * FEE)}</dd></div><div class="total"><dt>Total</dt><dd>${usd(subtotal() + count() * FEE)}</dd></div>`;

    const refresh = () => {
      tiers.forEach((t) => (document.getElementById("q-" + t.key).textContent = qty[t.key]));
      const n = count();
      document.getElementById("summary").innerHTML = n ? totals() : "";
      const pay = document.getElementById("pay");
      pay.disabled = !n;
      pay.textContent = n ? `Continue to payment · ${usd(subtotal() + n * FEE)}` : "Select tickets";
    };

    const order = document.getElementById("order");
    order.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-k]");
      if (b) { qty[b.dataset.k] = Math.max(0, Math.min(MAX, qty[b.dataset.k] + Number(b.dataset.d))); refresh(); return; }
      if (e.target.id === "pay" && count()) {
        order.innerHTML = `
          <h2>Your order</h2>
          <p class="lede">${esc(show.title)} · ${esc(when)}</p>
          <dl class="summary">${totals()}</dl>
          ${DEMO}
          <a class="btn btn-ghost" href="${location.pathname.split("/").pop()}?event=${show.id}">Change tickets</a>`;
        order.scrollIntoView({ block: "start" });
      }
    });

    document.getElementById("share").addEventListener("click", async (e) => {
      const data = { title: `${show.title} at The Baked Potato`, text: `${show.title}, ${when}`, url: location.href };
      try {
        if (navigator.share) await navigator.share(data);
        else { await navigator.clipboard.writeText(location.href); e.target.textContent = "Link copied"; }
      } catch { /* the visitor closed the share sheet */ }
    });
    return;
  }

  // ----------------------------------------------------------------- donate
  if (q.get("view") === "donate") {
    document.title = "Don Randi Baked Potato Music Scholarship — The Baked Potato";
    let amount = 50, monthly = false;
    page.innerHTML = `
      <p class="crumb"><a href="index.html">Home</a> / Scholarship</p>
      <div class="give-intro">
        <img src="https://assets.thundertix.com/campaigns/3480/original/New-Don-Randi-pic.webp" alt="Don Randi, founder of The Baked Potato" width="167" height="250">
        <h1>Don Randi Baked Potato Music Scholarship</h1>
      </div>
      <p class="lede">Honor the legacy of our founder, jazz legend Don Randi. Your donation gives financial aid to aspiring musicians and keeps jazz, fusion and contemporary music alive for generations to come.</p>
      <section class="order" id="give">
        <div class="seg" role="group" aria-label="How often">
          <button type="button" data-m="0" aria-pressed="true">One-time</button>
          <button type="button" data-m="1" aria-pressed="false">Monthly</button>
        </div>
        <div class="amounts" role="group" aria-label="Amount">
          ${[25, 50, 100, 250].map((a) => `<button type="button" data-a="${a}" aria-pressed="${a === 50}">$${a}</button>`).join("")}
        </div>
        <label class="field">Other amount
          <span class="money"><input id="other" type="number" inputmode="decimal" min="1" step="1" placeholder="0"></span>
        </label>
        <button class="btn btn-lg" id="donate" type="button"></button>
      </section>`;
    const give = document.getElementById("give");
    const paint = () => {
      give.querySelectorAll("[data-m]").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.m === "1") === monthly)));
      give.querySelectorAll("[data-a]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.a) === amount)));
      const btn = document.getElementById("donate");
      btn.disabled = !(amount > 0);
      btn.textContent = amount > 0 ? `Donate $${amount}${monthly ? " a month" : ""}` : "Choose an amount";
    };
    give.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.m) monthly = b.dataset.m === "1";
      else if (b.dataset.a) { amount = Number(b.dataset.a); document.getElementById("other").value = ""; }
      else if (b.id === "donate" && amount > 0) {
        give.innerHTML = `<h2>Thank you</h2><p class="lede">$${amount}${monthly ? " a month" : ""} to the Don Randi Baked Potato Music Scholarship.</p>${DEMO}<a class="btn btn-ghost" href="index.html">Back to home</a>`;
        return;
      }
      paint();
    });
    give.addEventListener("input", (e) => { if (e.target.id === "other") { amount = Math.max(0, Math.floor(Number(e.target.value) || 0)); paint(); } });
    paint();
    return;
  }

  // ----------------------------------------------------------------- resend
  if (q.get("view") === "resend") {
    document.title = "Resend my tickets — The Baked Potato";
    page.innerHTML = `
      <p class="crumb"><a href="index.html">Home</a> / Resend my tickets</p>
      <h1>Resend my tickets</h1>
      <p class="lede">Enter the email you bought with and we'll send your tickets again.</p>
      <form class="order" id="resend">
        <label class="field">Email address<input type="email" required autocomplete="email" placeholder="you@example.com"></label>
        <button class="btn btn-lg" type="submit">Resend my tickets</button>
      </form>`;
    document.getElementById("resend").addEventListener("submit", (e) => {
      e.preventDefault(); // mock: the address is not sent or stored anywhere
      e.target.innerHTML = `<h2>Check your inbox</h2><p class="lede">If we find an order for that address, your tickets are on the way.</p>${DEMO}<a class="btn btn-ghost" href="index.html#shows">Back to shows</a>`;
    });
    return;
  }

  page.innerHTML = `
    <p class="crumb"><a href="index.html">Home</a> / Tickets</p>
    <h1>Tickets</h1>
    <p class="lede">We couldn't find that show. It may have already happened.</p>
    <div class="checkout"><a class="btn btn-lg" href="index.html#shows">See upcoming shows</a></div>`;
})();
