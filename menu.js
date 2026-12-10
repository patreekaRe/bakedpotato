// Menu content, transcribed from the club's menu document dated 10-13-25.
// Item rows are [name, price, description?, tag?]. Tags: "v" vegetarian, "vg" vegan.
window.MENU = [
  {
    id: "potatoes", title: "Our Famous Baked Potatoes",
    note: "Served with a side salad with red wine vinaigrette, plus sour cream and butter.",
    numbered: true,
    items: [
      [24, "The Chef's Nightly Special", 28],
      [1, "Melted Cheddar Cheese", 16, "", "v"],
      [2, "Sautéed Tomato & Cheddar Cheese", 17, "", "v"],
      [3, "Maple Ham & Cheddar Cheese", 25.5],
      [4, "Sautéed Spinach & Mozzarella Cheese", 19.25, "", "v"],
      [5, "Sautéed Mushroom & Cheddar Cheese", 19.25, "", "v"],
      [6, "Broccoli & Cheddar Cheese", 19.75, "", "v"],
      [7, "Egg and Sautéed Spinach", 21, "", "v"],
      [8, "Egg and Sautéed Mushroom", 21, "", "v"],
      [9, "Egg and Maple Ham", 26],
      [10, "Sautéed Mushroom", 18.5, "", "vg"],
      [11, "Bacon and Sautéed Tomato", 20],
      [12, "Sautéed Spinach", 18.5, "", "vg"],
      [13, "Maple Ham and Corn", 25.5],
      [14, "Maple Ham, Corn and Pineapple", 25.75],
      [15, "Hot Dog and Sauerkraut", 19.5],
      [16, "Marinated Steak", 28.5],
      [17, "Marinated Steak with Pizzaiola", 29.5],
      [18, "Pizzaiola Sauce", 19.5, "", "vg"],
      [19, "Teriyaki Chicken", 25.5],
      [20, "Chicken Parmesan", 26.75],
      [21, "Buffalo Bleu Chicken", 26.75],
      [22, "Philly Cheese Steak", 27, "Steak, onion, cheese"],
      [23, "Savanna's Mondo Veggie", 24, "Mushrooms, broccoli, spinach, sweet onions, bell peppers, corn", "vg"],
    ],
    extras: [
      ["Add cheddar or mozzarella, onion, corn or tomatoes", 3.5],
      ["Add spinach, mushrooms or broccoli", 4],
      ["Add bacon or eggs", 5],
      ["Split plate", 4.5],
    ],
  },
  {
    id: "salads", title: "Salads & Dessert",
    items: [
      ["B.P. Big Salad", 15.75, "Mixed greens, mushrooms, tomatoes, cucumber, cheese, house red wine vinaigrette"],
      ["Chicken Salad", 24.5, "Grilled, teriyaki or buffalo chicken. Mixed greens, mushrooms, tomatoes, cucumber, cheese, house red wine vinaigrette"],
      ["Grilled Steak Salad", 27, "Mixed greens, mushrooms, tomatoes, cucumber, cheese, house red wine vinaigrette"],
      ["Dessert", 12, "Ask our waitstaff. Can substitute for one drink of the minimum."],
    ],
  },
  {
    id: "cocktails", title: "Classic Cocktails", price: 17,
    items: [
      ["French 75", null, "Gin, fresh lemon juice and simple syrup, topped off with champagne"],
      ["Negroni", null, "Equal parts gin, Campari and vermouth rosso"],
      ["Classic Martini", null, "Tito's vodka or Bombay Sapphire gin with a dry vermouth rinse, shaken and served up"],
      ["Cosmopolitan", null, "Ketel One vodka, orange liqueur, cranberry juice and lime, served up"],
      ["Baked Potato Mule", null, "Tito's vodka, Maker's Mark or Cazadores reposado with a splash of lime juice, topped off with ginger beer"],
      ["White Russian", null, "Ketel One vodka, Kahlúa coffee liqueur and cream"],
      ["Old Fashioned", null, "Maker's Mark bourbon, sugar and Angostura bitters"],
      ["Manhattan", null, "Maker's Mark bourbon, vermouth rosso and Angostura bitters, served up"],
      ["Fresh Margarita", null, "Cazadores reposado, orange liqueur, fresh lime juice and simple syrup with a salt rim"],
      ["Baked Potato Bloody", null, "Tito's vodka or Cazadores reposado with tomato juice, fresh lime juice, Worcestershire and Tabasco"],
      ["Classic Daiquiri", null, "Bacardi rum, lime juice and sugar, shaken and served up"],
      ["Dark 'n' Stormy", null, "Myers's dark rum and a splash of lime juice, topped off with ginger beer"],
    ],
  },
  {
    id: "stepup", title: "Step Up Cocktails", price: 20, nav: false,
    items: [
      ["Step Up Martini", null, "Grey Goose vodka or Hendrick's gin with a dry vermouth rinse, shaken and served up"],
      ["Mai Tai", null, "Appleton Estate rum, orgeat, orange liqueur and lime juice, topped with Myers's rum"],
      ["Casamigos Cadillac Margarita", null, "Casamigos reposado, lime juice, simple syrup, Grand Marnier"],
      ["Angel's Envy Paper Plane", null, "Angel's Envy bourbon, Aperol, Amaro Nonino, lemon juice"],
      ["Sidecar", null, "Hennessy cognac, orange liqueur and fresh lemon juice, served up with a sugar rim"],
    ],
  },
  {
    id: "wine", title: "Wine", note: "By the glass unless marked.",
    groups: [
      ["Chardonnay", [["Sycamore Lane, Napa Valley", "$12"], ["Joel Gott, Napa Valley", "$17 · bottle $75"], ["Sonoma-Cutrer, Russian River", "$19 · bottle $85"]]],
      ["Pinot Grigio", [["Sycamore Lane, Napa Valley", "$12"]]],
      ["Sauvignon Blanc", [["La Playa, Maule Valley, Chile", "$13"], ["Joel Gott, Napa Valley", "$17 · bottle $75"]]],
      ["Rosé", [["Josh, Hopland, CA", "$14"]]],
      ["Champagne", [["Brut split", "$13"]]],
      ["Cabernet", [["Sycamore Lane, Napa Valley", "$12"], ["Joel Gott 815, Napa Valley", "$18 · bottle $80"], ["Austin Hope, Paso Robles", "bottle only $90"], ["Caymus, Napa Valley (liter)", "bottle only $140"]]],
      ["Merlot", [["Sycamore Lane, Napa Valley", "$12"]]],
      ["Pinot Noir", [["Trinity Oaks, Napa Valley", "$13"]]],
      ["Bordeaux", [["La Cave du Roc, France 2016", "$16"]]],
      ["Malbec", [["Norton, Mendoza, Argentina", "$16 · bottle $50"]]],
    ],
  },
  {
    id: "beer", title: "Beer & Cider",
    groups: [
      ["Bottles · $7", [["Coors Light"], ["Miller Lite"]]],
      ["Bottles · $9", [["Stella Artois"], ["Corona"], ["Modelo"], ["Heineken"], ["Blue Moon"], ["805"], ["Sam Adams Boston Lager"], ["Sierra Nevada Pale Ale"], ["Lagunitas IPA"], ["Newcastle"], ["Guinness"], ["Amstel Light"]]],
      ["Cider & hard seltzer · $9", [["White Claw"], ["Angry Orchard"]]],
      ["Non-alcoholic beer", [["Heineken 0.0", "$8"], ["Corona 0.0", "$8"], ["Guinness 0.0", "$11"]]],
    ],
  },
  {
    id: "na", title: "Non-Alcoholic",
    items: [
      ["Soft drinks & tea", 6, "Coke, Diet Coke, Sprite, tonic, ginger ale, iced tea, hot tea, lemonade, bottled water"],
      ["Juices", 6.5, "Cranberry, orange, pineapple, grapefruit, tomato"],
      ["Perrier or Pellegrino", 7.5],
      ["Ginger beer or Red Bull", 9],
    ],
    foot: "As a mixer: juice +$1, Red Bull or ginger beer +$2.",
  },
  {
    id: "spirits", title: "Liquor List", collapsed: true,
    groups: [
      ["Vodka", [["Well", "$12"], ["Stoli", "$14"], ["Absolut", "$14"], ["Tito's", "$15"], ["Ketel One", "$15"], ["Grey Goose", "$17"], ["Belvedere", "$17"], ["Flavored vodkas (orange, raspberry, lemon, pear, vanilla and more)", "$14"]]],
      ["Gin", [["Well", "$12"], ["Beefeater", "$13"], ["Tanqueray", "$14"], ["Bombay Sapphire", "$15"], ["Hendrick's", "$17"]]],
      ["Tequila", [["Well", "$12"], ["1800", "$14"], ["Cazadores", "$15"], ["Herradura Silver", "$15"], ["Herradura Reposado", "$16"], ["Patrón Silver", "$17"], ["1800 Cristalino", "$18"], ["Tres Generaciones Añejo", "$18"], ["Don Julio Reposado", "$18"], ["Casamigos", "$18"], ["La Gritona (Danny Carey)", "$18"], ["Maestro Dobel (Perry Farrell)", "$18"], ["Don Julio Añejo", "$20"], ["Gran Centenario Cristalino (Kevin Hart)", "$30"], ["Gran Coramino Añejo Extra", "$40"], ["Don Julio 1942", "$40"]]],
      ["Mezcal", [["Mezcal El Silencio", "$16"]]],
      ["Whiskey", [["Well", "$12"], ["Jack Daniel's", "$14"], ["Wild Turkey", "$14"], ["Maker's Mark", "$15"], ["Buffalo Trace", "$15"], ["Maker's 46", "$16"], ["Knob Creek", "$16"], ["Angel's Envy", "$18"], ["Basil Hayden", "$18"], ["Woodford Reserve", "$19"]]],
      ["Rye", [["Bulleit Rye", "$16"], ["WhistlePig", "$20"]]],
      ["Irish Whiskey", [["Bushmills", "$14"], ["Jameson", "$15"], ["Tullamore Dew", "$16"]]],
      ["Scotch", [["Well", "$12"], ["Cutty Sark", "$12"], ["J&B", "$13"], ["Dewar's White Label", "$14"], ["Chivas", "$14"], ["Glenlivet", "$15"], ["Johnnie Walker Black", "$15"], ["Glenfiddich", "$16"], ["Macallan", "$20"], ["Balvenie", "$22"], ["Oban", "$24"], ["Lagavulin", "$26"]]],
      ["Canadian Whisky", [["Seagram's 7", "$13"], ["Crown Royal", "$15"]]],
      ["Rum", [["Well", "$12"], ["Bacardi", "$13"], ["Myers's", "$13"], ["Captain Morgan", "$13"], ["Sailor Jerry", "$13"], ["Malibu", "$13"], ["Appleton Estate", "$16"]]],
      ["Brandy & Cognac", [["Well", "$12"], ["Grand Marnier", "$15"], ["Hennessy", "$17"], ["Courvoisier", "$17"], ["Rémy Martin", "$20"]]],
      ["Liqueurs", [["Screwball", "$12"], ["Midori", "$13"], ["Galliano", "$13"], ["Aperol", "$13"], ["Southern Comfort", "$13"], ["Jägermeister", "$13"], ["Cointreau", "$13"], ["Chambord", "$13"], ["Kahlúa", "$14"], ["Baileys", "$14"], ["Fernet-Branca", "$14"], ["Amaretto Disaronno", "$14"], ["Campari", "$14"], ["Frangelico", "$14"], ["Drambuie", "$14"]]],
    ],
  },
];

// ---------------------------------------------------------------------------
// PLACEHOLDER PHOTOS. These are free stock photos from Unsplash, chosen to
// suggest each item. They are not photos of the club's food or drinks.
// Replace each id with a real photo before launch (see photoUrl below).
// Keys are the potato number, or the item name for everything else.
// ---------------------------------------------------------------------------
window.MENU_PHOTOS = {
  24: "https://es5tphr8wqq.exactdn.com/wp-content/uploads/2021/01/bp-potatoes-002.jpg?strip=all&w=900", // the club's own photo
  1: "1723473623397-05a40f0329b3", 2: "1589346250338-92429d70532a", 3: "1641659738231-ffb8c6aa7c30",
  4: "1600084804976-835d8f5df19f", 5: "1639389808572-0d3a1fcd6846", 6: "1642522685167-cf414ea225be",
  7: "1764333580731-0465788362c1", 8: "1558876586-7bbe51ea4650", 9: "1786423033368-3e4406d3570b",
  10: "1639390073545-528b73a56282", 11: "1761712826074-5f1bab2b2f32", 12: "1787761460248-672823a370dc",
  13: "1741983202166-889ab12cf4f0", 14: "1636799091321-277d21cd307f", 15: "1665931040985-88ceff0fd38e",
  16: "1608877907149-a206d75ba011", 17: "1608877906479-96f265ab5aab", 18: "1786052599667-0435a3888154",
  19: "1597377779407-51e50715cc7d", 20: "1604908176997-125f25cc6f3d", 21: "1579888944884-c7fc5a553848",
  22: "1699728088600-6d684acbeada", 23: "1764837534940-bb0185f68b7f",
  "B.P. Big Salad": "1607532941433-304659e8198a", "Chicken Salad": "1580013759032-c96505e24c1f",
  "Grilled Steak Salad": "1648995293978-8b33ec0b7aa0", "Dessert": "1700448293876-07dca826c161",
  "French 75": "1664459826230-5952f6f7eed4", "Negroni": "1626688445658-c948f32d68ba",
  "Classic Martini": "1671713682257-359a1baf806e", "Cosmopolitan": "1556855810-ac404aa91e85",
  "Baked Potato Mule": "1527628126150-086ff233b951", "White Russian": "1598294147169-fadc4e4a3ae4",
  "Old Fashioned": "1761361371739-546f12a9cee4", "Manhattan": "1665609951801-ff3f25c0f0f1",
  "Fresh Margarita": "1634003311194-152e30e732f7", "Baked Potato Bloody": "1708278420032-19495f20d844",
  "Classic Daiquiri": "1687852310878-654b4f39e8cd", "Dark 'n' Stormy": "1556679343-c7306c1976bc",
  "Step Up Martini": "1706925737212-869d063752c2", "Mai Tai": "1648757997020-94e698e36e55",
  "Casamigos Cadillac Margarita": "1632739186171-b2a442047bcd", "Angel's Envy Paper Plane": "1730390772107-6f1a29dd6333",
  "Sidecar": "1681640772333-88422bbb3ae9",
  wine: "1610065333275-b3e5c63fc872", beer: "1436076863939-06870fe779c2",
};

(() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => (n == null ? "" : typeof n === "string" ? n : "$" + (Number.isInteger(n) ? n : n.toFixed(2)));
  const TAGS = { v: "Vegetarian", vg: "Vegan" };
  const tagHtml = (t) => (t ? ` <abbr class="tag" title="${TAGS[t]}">${t.toUpperCase()}</abbr>` : "");

  // A full URL is used as-is; anything else is an Unsplash photo id.
  const photoUrl = (key, w, h) => {
    const p = window.MENU_PHOTOS[key];
    if (!p) return "";
    return p.startsWith("http") ? p : `https://images.unsplash.com/photo-${p}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
  };
  const img = (key, w, h, alt) => {
    const u = photoUrl(key, w, h);
    return u ? `<img src="${u}" alt="${esc(alt)}" loading="lazy" width="${w}" height="${h}">` : "";
  };

  // Plain text row (wine, beer, spirits, extras).
  const row = (name, price) => `
    <li><div class="dish"><span class="dish-name">${esc(name)}</span>${price != null ? `<b>${esc(money(price))}</b>` : ""}</div></li>`;

  // Photo on top: the potato grid.
  // Every potato is a photo tile. Tapping one lifts it out of the grid for a closer look; one is up at a time.
  const FILTERS = [["all", "All 24"], ["veg", "Vegetarian"], ["vegan", "Vegan"], ["chicken", "Chicken"], ["steak", "Steak"], ["ham", "Ham & Bacon"], ["egg", "Egg"]];
  const cats = (name, tag) => [tag && "veg", tag === "vg" && "vegan", /chicken/i.test(name) && "chicken", /steak/i.test(name) && "steak", /ham|bacon/i.test(name) && "ham", /egg/i.test(name) && "egg"].filter(Boolean).join(" ");
  const card = ([num, name, price, desc, tag]) => `
    <li class="ptile" data-cat="${cats(name, tag)}">
      <button type="button" aria-expanded="false">
        ${img(num, 900, 900, "")}
        <span class="num">${num === 24 ? "Special" : "No. " + num}</span>
        <span class="price">${money(price)}</span>
        <span class="ptile-text">
          <strong>${esc(name)}${tagHtml(tag)}</strong>
          <span class="ptile-more">${desc ? esc(desc) + ". " : ""}Served with a side salad, sour cream and butter. Add cheese, veggies, bacon or egg from $3.50.</span>
        </span>
        <span class="zoom" aria-hidden="true"></span>
      </button>
    </li>`;

  // Photo on the left: salads, dessert, cocktails.
  const media = ([name, price, desc, tag]) => `
    <li class="mcard">
      ${img(name, 320, 320, name)}
      <div>
        <div class="dish"><span class="dish-name">${esc(name)}${tagHtml(tag)}</span>${price != null ? `<b>${money(price)}</b>` : ""}</div>
        ${desc ? `<p>${esc(desc)}</p>` : ""}
      </div>
    </li>`;

  const body = (s) => {
    let h = "";
    if (window.MENU_PHOTOS[s.id]) h += `<div class="banner">${img(s.id, 1200, 420, "")}</div>`;
    if (s.note) h += `<p class="menu-note">${esc(s.note)}${s.numbered ? " Tap any potato for a closer look." : ""}</p>`;
    if (s.items && s.numbered) h += `
      <div class="pfilter" role="group" aria-label="Filter potatoes">${FILTERS.map(([k, label], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${label}</button>`).join("")}</div>
      <ul class="pgrid">${s.items.map(card).join("")}</ul>`;
    else if (s.items && s.items.some((i) => window.MENU_PHOTOS[i[0]])) h += `<ul class="mlist">${s.items.map(media).join("")}</ul>`;
    else if (s.items) h += `<ul class="dishes">${s.items.map(([n, p, d]) => `<li><div class="dish"><span class="dish-name">${esc(n)}</span><b>${money(p)}</b></div>${d ? `<p>${esc(d)}</p>` : ""}</li>`).join("")}</ul>`;
    if (s.extras) h += `<h3 class="sub">Extras</h3><ul class="dishes compact">${s.extras.map(([n, p]) => row(n, p)).join("")}</ul>`;
    if (s.groups) h += s.groups.map(([g, list]) => `<h3 class="sub">${esc(g)}</h3><ul class="dishes compact">${list.map(([n, p]) => row(n, p)).join("")}</ul>`).join("");
    if (s.foot) h += `<p class="menu-note">${esc(s.foot)}</p>`;
    return h;
  };

  const head = (s) => `${esc(s.title)}${s.price ? ` <span class="each">$${s.price} each</span>` : ""}`;

  document.getElementById("menu-nav").innerHTML = window.MENU.filter((s) => s.nav !== false)
    .map((s) => `<a href="#${s.id}">${esc(s.title.replace("Our Famous ", "").replace("Classic ", ""))}</a>`).join("");

  document.getElementById("menu-body").innerHTML = window.MENU.map((s) =>
    s.collapsed
      ? `<section id="${s.id}" class="menu-sec"><details><summary><h2>${head(s)}</h2><span class="chev" aria-hidden="true"></span></summary>${body(s)}</details></section>`
      : `<section id="${s.id}" class="menu-sec"><h2>${head(s)}</h2>${body(s)}</section>`
  ).join("");

  // Potato tiles: tap one and it lifts out of the grid to the middle of the screen, like picking a card
  // up off the table. The grid underneath never moves. Tap it again, tap outside or press Escape and it
  // drops back into its slot.
  const grid = document.querySelector(".pgrid");
  const shade = document.body.appendChild(Object.assign(document.createElement("div"), { className: "pshade" }));
  const TIMING = { duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 320, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "forwards" };
  let lifted = null;

  // The tile's slot in the grid, written as a transform away from where the lifted card rests.
  const toSlot = (tile, btn) => {
    const slot = tile.getBoundingClientRect(), up = btn.getBoundingClientRect();
    return `translate(${slot.left - up.left}px, ${slot.top - up.top}px) scale(${slot.width / up.width})`;
  };
  const settle = (tile) => {
    if (tile.landing) { tile.landing.onfinish = null; tile.landing.cancel(); tile.landing = null; }
    tile.querySelector("button").removeAttribute("style");
    tile.classList.remove("open");
  };

  const lift = (tile) => {
    settle(tile);
    const btn = tile.querySelector("button");
    const h = Math.min(innerHeight - 120, 640, (innerWidth - 32) * 1.25), w = h / 1.25; // same 4:5 shape as the tile
    Object.assign(btn.style, { position: "fixed", zIndex: 41, width: w + "px", height: h + "px", left: (innerWidth - w) / 2 + "px", top: (innerHeight - h) / 2 + "px", transformOrigin: "0 0" });
    tile.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    shade.classList.add("on");
    const rise = btn.animate([{ transform: toSlot(tile, btn) }, { transform: "none" }], TIMING);
    rise.onfinish = () => rise.cancel();
    lifted = tile;
  };

  const drop = () => {
    if (!lifted) return;
    const tile = lifted, btn = tile.querySelector("button");
    lifted = null;
    shade.classList.remove("on");
    btn.setAttribute("aria-expanded", "false");
    if (tile.hidden) return settle(tile);
    tile.landing = btn.animate([{ transform: "none" }, { transform: toSlot(tile, btn) }], TIMING);
    tile.landing.onfinish = () => settle(tile);
  };

  grid.addEventListener("click", (e) => {
    const tile = e.target.closest(".ptile");
    if (!tile) return;
    const again = tile === lifted;
    drop();
    if (!again) lift(tile);
  });
  shade.addEventListener("click", drop);
  addEventListener("keydown", (e) => { if (e.key === "Escape") drop(); });
  // Only a change of width counts: phones fire "resize" whenever the address bar slides away.
  let wide = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== wide) { wide = innerWidth; drop(); } });

  // Potato filters.
  document.querySelector(".pfilter").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]");
    if (!b) return;
    const f = b.dataset.f;
    drop();
    document.querySelectorAll(".pfilter button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    grid.querySelectorAll(".ptile").forEach((t) => {
      t.hidden = f !== "all" && !t.dataset.cat.split(" ").includes(f);
      if (t.hidden) settle(t); // a card filtered out mid-drop has no slot to land in
    });
  });

  // Open the liquor list when someone jumps to it from the chips.
  const openTarget = () => { const d = document.querySelector(`${location.hash || "#x"} details`); if (d) d.open = true; };
  addEventListener("hashchange", openTarget); openTarget();
})();
