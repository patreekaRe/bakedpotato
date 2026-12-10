// Shared header, footer and phone tab bar for the inner pages (store, tickets).
// Include with <script src="chrome.js"></script> as the first thing in <body>.
(() => {
  const DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=The+Baked+Potato+3787+Cahuenga+Blvd+Studio+City+CA";

  const here = location.pathname.split("/").pop() || "index.html";
  const cur = (f) => (f === here ? ' aria-current="page"' : "");

  // The tab bar goes in right away (not with the footer) so it is on screen for the page transition.
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="top">
    <a class="logo" href="index.html" aria-label="The Baked Potato, home">
      <img src="https://es5tphr8wqq.exactdn.com/wp-content/uploads/2017/08/logo-1.png?strip=all" alt="The Baked Potato, est. 1970" width="215" height="56">
    </a>
    <nav class="top-nav" aria-label="Main">
      <a href="index.html#shows">Shows</a>
      <a href="menu.html"${cur("menu.html")}>Menu</a>
      <a href="index.html#visit">Visit</a>
    </nav>
    <a class="btn btn-sm" href="index.html#shows">Tickets</a>
  </header>
  <nav class="tabbar" aria-label="Quick actions">
    <a href="index.html#shows"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>Shows</a>
    <a href="menu.html"${cur("menu.html")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 2-3 5-3 8h4v10"/></svg>Menu</a>
    <a href="${DIRECTIONS}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/></svg>Directions</a>
    <a href="tel:+18189801615"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Call</a>
  </nav>`);

  document.addEventListener("DOMContentLoaded", () => {
    document.body.insertAdjacentHTML("beforeend", `
  <footer class="foot">
    <p class="foot-name">The Baked Potato</p>
    <p class="foot-about">Home to some of the greatest musicians in the world since 1970. Stellar music nightly and great food.</p>
    <p>3787 Cahuenga Blvd, Studio City, CA 91604<br><a href="tel:+18189801615">818-980-1615</a></p>
    <p class="foot-links">
      <a href="store.html">Gift shop</a>
      <a href="artists.html">Artists</a>
      <a href="calendar.html">Calendar</a>
      <a href="tickets.html?view=donate">Scholarship</a>
      <a href="tickets.html?view=resend">Resend tickets</a>
    </p>
    <p class="social">
      <a href="https://www.facebook.com/thebakedpotato/">Facebook</a>
      <a href="https://www.instagram.com/bakedpotatojazzclub/">Instagram</a>
      <a href="https://twitter.com/BakedPotatoJazz">X</a>
    </p>
    <p class="foot-note">Unofficial concept by Patrick Rosal, not affiliated with The Baked Potato.</p>
  </footer>`);
  });
})();
