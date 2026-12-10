// Snapshot of the club's ThunderTix listing, taken 2026-12-08 (32 shows, Dec 8 to Jan 11).
// Each show: id (ThunderTix event id), date (YYYY-MM-DD), title, optional feat line,
// image, lineup [name, role], and ticket tiers [name, note, price].
// std(a, b, p) is the usual night: 1st set inside (8PM), 2nd set inside (10PM), patio.
// Sets are at 8PM and 10PM unless a show gives its own `times`.
const TIX = "https://thebakedpotato.thundertix.com/events/";
const IMG = "https://assets.thundertix.com/events/multi/";
const INSIDE = "Inside the club";
const PATIO = "Live video feed, not inside the club";
const std = (a, b, p) => [["1st set · 8PM", INSIDE, a], ["2nd set · 10PM", INSIDE, b], ["Patio", PATIO, p]];

const OZ_JOE = [["Oz Noy", "Guitar"], ["Joe Bonamassa", "Guitar"], ["Will Lee", "Bass"], ["Steve Ferrone", "Drums"]];
const STERN = [["Mike Stern", "Guitar"], ["Dennis Chambers", "Drums"], ["Leni Stern", "Guitar / Vocals"], ["Janik Gwizdala", "Bass"], ["Bob Franceschini", "Sax"]];
const DAVERSA = [
  ["John Daversa", "Trumpet & EVI"], ["Maiya Sykes", "Vocals"],
  ["Jeff Driskill", "Sax"], ["Phil O'Connor", "Sax"], ["Sal Lozano", "Sax"], ["Hitomi Oba", "Sax"], ["Phil Feather", "Sax"],
  ["Chad Willis", "Trumpet"], ["Barbara Laronga", "Trumpet"], ["Anne King", "Trumpet"], ["Kris Bergh", "Trumpet"],
  ["Charlie Morillas", "Trombone"], ["Derek Pyle", "Trombone"], ["Ryan Dragon", "Trombone"], ["Rose Doylemason", "Trombone"],
  ["Zane Carney", "Guitar"], ["Jerry Watts Jr.", "Bass"], ["Trevor Lawrence Jr.", "Drums"],
];
const CHILDS = [["Billy Childs", "Rhodes"], ["Andrew Renfroe", "Guitar"], ["Aubrey Situmorang", "Bass"], ["Christian Euman", "Drums"]];

window.SHOWS = [
  { id: 271293, date: "2026-12-08", title: "Oz Noy & Joe Bonamassa Band", feat: "Four-night run", img: "218453/template3/oz_and_joe_2_dec_2026.jpg?1788896373", lineup: OZ_JOE, tiers: std(140, 140, 25) },
  { id: 271294, date: "2026-12-09", title: "Oz Noy & Joe Bonamassa Band", feat: "Four-night run", img: "218454/template3/oz_and_joe_dec_2026.jpg?1788896693", lineup: OZ_JOE, tiers: std(140, 140, 25) },
  { id: 271295, date: "2026-12-10", title: "Oz Noy & Joe Bonamassa Band", feat: "Four-night run", img: "218456/template3/oz_and_joe_3_dec_2026.jpg?1788896892", lineup: OZ_JOE, tiers: std(140, 140, 25) },
  { id: 271296, date: "2026-12-11", title: "Mike Stern", feat: "With Dennis Chambers on drums", img: "218881/template3/STERN_2.jpeg?1789189082", lineup: STERN, tiers: std(95, 90, 20) },
  { id: 271297, date: "2026-12-12", title: "Mike Stern", feat: "With Dennis Chambers on drums", img: "218882/template3/STERN_2.jpeg?1789189281", lineup: STERN, tiers: std(95, 90, 20) },
  {
    id: 271298, date: "2026-12-13", title: "Cranktones Christmas Show", img: "218905/template3/cranktones_new.jpg?1789244083",
    lineup: [["Carl Verheyen", "Guitar / Vocals"], ["Craig Copeland", "Guitar / Vocals"], ["Jim Cox", "B3 / Keys"], ["Chad Wackerman", "Drums"], ["John Ferraro", "Drums"], ["Tom Childs", "Bass"]],
    tiers: std(35, 30, 20),
  },
  { id: 271299, date: "2026-12-14", title: "Jason Harnell Solo Christmas Extravaganza", img: "218927/template3/Harnell_Dec_2022.jpg?1789271213", lineup: [["Jason Harnell", "Drums, Visuals & More"]], tiers: std(20, 20, 15) },
  { id: 271300, date: "2026-12-15", title: "Lynne Fiddmont Christmas Pajama Party", feat: "All-star R&B jazz", img: "218928/template3/LynneFiddmont-150x150.jpg?1789271556", lineup: [["Lynne Fiddmont", "Vocals"]], tiers: std(30, 25, 15) },
  {
    id: 271301, date: "2026-12-16", title: "Benny Rietveld Christmas Orchestra", feat: "With Andy Vargas and Benny Rietveld of Santana", img: "218929/template3/Benny_Rietveld.jpg?1789271859",
    lineup: [
      ["Benny Rietveld", "Bass"], ["Andy Vargas", "Vocals"], ["Scott Bell", "Trumpet"], ["Ido Meshulam", "Trombone"],
      ["Josh Childress", "Alto Sax, Flute"], ["Alex Budman", "Tenor Sax, Flute"], ["Alex Lui", "Baritone Sax"],
      ["Victoria Theodore", "Keyboards"], ["Kenny", "Guitar"], ["Tony Pia", "Drums"], ["El \"Chamo\" Suárez", "Percussion"], ["Aiida", "Vocals"],
    ],
    tiers: std(35, 30, 15),
  },
  {
    id: 271302, date: "2026-12-17", title: "Bob Reynolds Group", img: "218930/template3/B-Reynolds_purple.jpeg?1789272074",
    lineup: [["Bob Reynolds", "Saxophone"], ["Ruslan Sirota", "Keys"], ["Janek Gwizdala", "Bass"], ["Gene Coye", "Drums"]],
    tiers: std(30, 25, 15),
  },
  { id: 271303, date: "2026-12-18", title: "John Daversa \"Holiday\" Big Band", feat: "The hottest big band in L.A.", img: "219030/template3/J-daversa-1.jpeg?1789424832", lineup: DAVERSA, tiers: std(50, 45, 20) },
  { id: 271304, date: "2026-12-19", title: "John Daversa \"Holiday\" Big Band", feat: "The hottest big band in L.A.", img: "219026/template3/J-Daversa-2.jpeg?1789423992", lineup: DAVERSA, tiers: std(50, 45, 20) },
  { id: 271305, date: "2026-12-20", title: "John Daversa \"Holiday\" Big Band", feat: "The hottest big band in L.A.", img: "219029/template3/J-daversa-3.jpeg?1789424282", lineup: DAVERSA, tiers: std(50, 45, 20) },
  {
    id: 271306, date: "2026-12-21", title: "Zane Carney", img: "224424/template3/zane_carney_dec_2026.jpeg?1794525872",
    lineup: [["Zane Carney", "Guitar / Vocals"], ["Jerry Watts", "Bass"], ["Gene Coye", "Drums"]],
    tiers: std(30, 25, 15),
  },
  {
    id: 271307, date: "2026-12-22", title: "Christmas in L.A.: Chad Willis Jazz Orchestra", feat: "Holiday favorites with the power and swing of a live big band", img: "219046/template3/CWJO_Christmas_in_LA_12-22-26_.png?1789437385",
    lineup: [
      ["Moelle", "Vocals"], ["Rich Bullock", "Vocals"], ["Nina Herzog", "Vocals"], ["Santa Myk", "Vocals"],
      ["Brandon Wilkins", "Sax"], ["Steven Ragsdale", "Sax"], ["Phillip Whack", "Sax"], ["Kyle Zimmerman", "Sax"], ["Quinn Dymalski", "Sax"],
      ["Sean Billings", "Trumpet"], ["Roger Garcia", "Trumpet"], ["Anne King", "Trumpet"], ["Tony Guerrero", "Trumpet"],
      ["Lindsay McMurray", "Trombone"], ["Bob Lawrence", "Trombone"], ["Tommy Griffith", "Trombone"], ["Robert Todd Jr.", "Trombone"],
      ["Bryan Velasco", "Keys"], ["Andrew Synowiec", "Guitar"], ["John Urban", "Bass"], ["Marcello Carelli", "Drums"],
    ],
    tiers: std(30, 25, 15),
  },
  {
    id: 271308, date: "2026-12-23", title: "Kirk Fletcher", feat: "Birthday band, with Michael Landau", img: "219037/template3/KirkFletcher.jpg?1789426969",
    lineup: [["Kirk Fletcher", "Guitar / Vocals"], ["Michael Landau", "Guitar"], ["Travis Carlton", "Bass"], ["Toss Panos", "Drums"]],
    tiers: std(30, 25, 15),
  },
  { id: 271309, date: "2026-12-26", title: "Billy Childs", feat: "Six-time Grammy winner", img: "219034/template3/billy_childs1.png?1789426207", lineup: CHILDS, tiers: [["1st show · 8PM", INSIDE, 45], ["2nd show · 10PM", INSIDE, 40]] },
  { id: 271310, date: "2026-12-27", title: "Billy Childs", feat: "Six-time Grammy winner", img: "219035/template3/billy_childs1.png?1789426397", lineup: CHILDS, tiers: [["1st show · 8PM", INSIDE, 45], ["2nd show · 10PM", INSIDE, 40]] },
  {
    id: 271311, date: "2026-12-28", title: "Brandon Fields Allstar B-Day", feat: "Plus special guests", img: "219038/template3/brandon_fields.jpeg?1789427117",
    lineup: [["Brandon Fields", "Saxophone"], ["Walt Fowler", "Trumpet"], ["Mitch Forman", "Keys"], ["Rene Camacho", "Bass"], ["Lenny Castro", "Percussion"], ["Chad Wackerman", "Drums"]],
    tiers: std(25, 25, 15),
  },
  {
    id: 271312, date: "2026-12-29", title: "David Garfield and Friends", feat: "Jazz / Latin / Funk", img: "224427/template3/Garfield_blank.jpeg?1794526594",
    lineup: [["David Garfield", "Keyboards"], ["Chad Wackerman", "Drums"], ["Lenny Castro", "Percussion"], ["John Pena", "Bass"], ["Brandon Fields", "Saxophone"]],
    tiers: std(30, 25, 15),
  },
  {
    id: 271315, date: "2026-12-30", title: "Nutty", feat: "Classic rock, all jazzed up", img: "224428/template3/NUTTY_PIC_New.jpg?1794526979",
    lineup: [
      ["Sonny Moon", "Voice, Arrangements"], ["Guy Wonder", "Bass, Arrangements"], ["Dan Spector", "Keyboard"], ["Greg Sadler", "Drums"], ["Scott Breadman", "Percussion"],
      ["Jacob Scesney", "Tenor / Alto Sax, Flute"], ["Mike Reznick", "Baritone Sax, Flute"], ["Brian Beukelman", "Trumpet"], ["Bob Lawrence", "Trombone"],
    ],
    tiers: std(30, 25, 15),
  },
  {
    id: 271324, date: "2026-12-31", title: "Don Randi & Quest", feat: "New Year's Eve celebration, 8PM. Dinner, drinks and all-star jazz", img: "219040/template3/new-year-colorful-fireworks-over-city-animated-gif.gif?1789427269",
    lineup: [["Don Randi", "Keyboards"], ["Jonathan Dresel", "Drums"], ["Jerry Watts Jr.", "Bass"], ["John De Patie", "Guitar"], ["Billy Hulting", "Percussion"]],
    tiers: [["Full package", "All-inclusive night", 210], ["Cover only", INSIDE, 105], ["Patio cover", PATIO, 25]],
    priceText: "Package $210 · Cover $105 · Patio $25", times: "8PM",
  },
  {
    id: 274127, date: "2027-01-02", title: "The Lao Tizer Band", feat: "Contemporary jazz, with special guest Elliott Yamin", img: "224330/template3/LAO_TIZER_JAN_2027.jpeg?1794447629",
    lineup: [["Lao Tizer", "Keys"], ["Elliott Yamin", "Vocals"], ["Anthony Crawford", "Bass"], ["Danny Janklow", "Sax / Flute"], ["Gene Coye", "Drums"], ["Munyungo Jackson", "Percussion"]],
    tiers: [["Inside", INSIDE, 40], ["Patio", PATIO, 20]],
  },
  {
    id: 274128, date: "2027-01-03", title: "Dennis Jones", feat: "Blues you can rock to. 2025 Blues Music Award nominee", img: "224329/template3/Dennis-Jones-2026-466x500.jpg?1794447490",
    lineup: [["Dennis Jones", "Guitar / Vocals"], ["Rob McDonald", "Bass"], ["Raymond Johnson", "Drums"]],
    tiers: std(25, 20, 15),
  },
  {
    id: 274130, date: "2027-01-04", title: "Swingin' at the Spud", feat: "With special guest Ponpon", img: "226173/template3/DECHTER_FRANK_JAN_2027.PNG?1796522633",
    lineup: [["Graham Dechter", "Guitar"], ["Alex Frank", "Upright Bass"], ["Jordon Segiel", "Fender Rhodes"], ["Ryan Shaw", "Drums"], ["Ponpon", "Special Guest"]],
    tiers: std(40, 30, 15),
  },
  { id: 274131, date: "2027-01-05", title: "Doug Webb Group", img: "224327/template3/DougWebb-1.jpg?1794447407", lineup: [], tiers: std(25, 20, 15) },
  { id: 274133, date: "2027-01-06", title: "Kinsey Sessions", feat: "Ultra modern electric jazz", img: "224326/template3/Scott_Kinsey_new_reg_image.jpeg?1794447371", lineup: [["Scott Kinsey", "Keys"]], tiers: std(25, 20, 15) },
  {
    id: 274134, date: "2027-01-07", title: "Marvin \"Smitty\" Smith", img: "224325/template3/marvin_smitty_smith.jpg?1794447172",
    lineup: [
      ["Marvin \"Smitty\" Smith", "Drums"], ["Chris Lowery", "Trumpet"], ["Dale Fielder", "Alto / Baritone Sax"], ["Philip Whack", "Tenor / Soprano Sax"],
      ["Lemar Guillary", "Trombone"], ["Adam Ledbetter", "Piano"], ["Rene Camacho", "Bass"], ["Christian Moraga", "Percussion"],
    ],
    tiers: std(30, 25, 15),
  },
  { id: 274135, date: "2027-01-08", title: "Tom Scott", img: "224324/template3/TOM-SCOTT-LG.jpg?1794447084", lineup: [], tiers: std(40, 35, 20) },
  {
    id: 274161, date: "2027-01-09", title: "Tom Scott", img: "224323/template3/TOM-SCOTT-LG.jpg?1794447050",
    lineup: [["Tom Scott", "Saxophone, Aerophone, Jokes & Stories"], ["Aaron Janik", "Trumpet"], ["Ruslan Sirota", "Fender Rhodes / Keys"], ["Chris Colangelo", "Bass"], ["Gary Novak", "Drums"]],
    tiers: std(40, 35, 20),
  },
  { id: 274162, date: "2027-01-10", title: "Jason Harnell Quartet", img: "224322/template3/Harnell_solo.jpg?1794446998", lineup: [], tiers: [["Inside", INSIDE, 20], ["Patio", PATIO, 15]] },
  { id: 274165, date: "2027-01-11", title: "Gary Novak & Company", img: "224321/template3/g_novak.png?1794446922", lineup: [], tiers: std(25, 20, 15) },
].map((s) => {
  // One-line price summary for lists, e.g. "Inside $95 / $90 · Patio $20".
  const inside = [...new Set(s.tiers.filter((t) => t[1] === INSIDE).map((t) => "$" + t[2]))].join(" / ");
  const patio = s.tiers.find((t) => t[1] === PATIO);
  const priceText = s.priceText || [inside && "Inside " + inside, patio && "Patio $" + patio[2]].filter(Boolean).join(" · ");
  return { ...s, img: IMG + s.img, url: TIX + s.id, priceText, times: s.times || "8PM & 10PM" };
});

window.ARTISTS = {
  A: ["Francisco Aguabella", "Andrew Akopov", "Sandro Albert", "Laura Allan", "Dave Anderson", "Teddy Andreas"],
  B: ["Chanda Bailey", "Randy Barach", "Cheryl Barnes", "Alfonzo Blackwell", "Paul Brandenburg", "Brian Bromberg", "Ron Brown", "Bunny Brunel", "Ron Bruner"],
  C: ["Andrew Campbell", "Code 3", "Cosmosquad"],
  D: ["Joey De Leon Jr.", "Peter Deneff", "Matthew Doran"],
  E: ["Antoine Edery", "Joe Elliott"],
  F: ["Rick Fierabracci", "Mitchel Forman", "Derek Frank"],
  G: ["Adrian Galysh", "Brett Garsed", "Jay Gore", "Stormie Graham", "David Gruber"],
  H: ["Andy Hall", "Lorin Hart", "Jim Hickey", "Allen Hinds", "Allan Holdsworth", "Huayucaltia", "Billy Hulting"],
  J: ["Jack Shit", "Tom Jazon", "Raymond Jones Jr."],
  K: ["Ron Kaplan", "Kevin Keith", "J.K. Kleutgens", "KNAGUI", "Jeff Kollman", "Kombo", "Wayne Kramer"],
  L: ["Lory Lacy", "Michael Landau", "Rick Latham", "Yarone Levy", "Alex Ligertwood", "Elaine Lucia"],
  M: ["Greg Mathieson", "Phil Maturano", "Arnold McCuller", "Floyd Miles", "Mike Miller", "Vik Momjian", "Zola Moon", "Matt Murphy"],
  N: ["Nothin' Personal", "John Novello"],
  O: ["OHM"],
  R: ["Brad Rabuchin", "Lean Randi", "Otmaro Ruis"],
  S: ["Chris Standring", "Larry Steen", "Leni Stern", "Andy Suzuki"],
  U: ["Upper Structure", "Urban Jazz Network", "Urth"],
  V: ["Carl Verheyen"],
  W: ["Caroline Waters", "Wei Wei Wuu"],
};
