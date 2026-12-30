// One list for both pages. To add a file, copy one block, change it, and upload its cover next to this file.
// offer and offerUrl: the price and Razorpay page for the first 24 hours after opens. Leave both out for no offer.
// type: the shelf it sits on, one of TYPES below.
// level: one line for beginners, shown on how-to-edit.html once the file is on sale.
// opens: when the file goes on sale. Until then the page shows only a blurred cover and the date, never the name.
const FILES = [
  {
    name: "One Ball, One Full Story", type: "ae",
    level: "Easy. Good first file.",
    price: "₹799", cover: "cover-one-ball.jpg",
    about: "A ball meets a locked door, a broken heart, a hill and a clock, then climbs into 2027. All shape layers.",
    url: "https://rzp.io/rzp/ajju-one-ball", opens: "2026-12-27T20:30:00+05:30"
  },
  {
    name: "He Passed Maths", type: "ae",
    level: "Medium. The hanging pieces and camera shake run on expressions.",
    price: "₹1,499", cover: "cover-maths.jpg",
    about: "The full story reel about a boy who failed every subject except one, with a black hole made only from effects. Images made with AI.",
    url: "https://rzp.io/rzp/ajju-he-passed-maths",
    offer: "₹1,349", offerUrl: "https://rzp.io/rzp/ajju-maths-offer", opens: "2026-12-29T20:30:00+05:30"
  },
  {
    name: "The Ban", type: "ae",
    level: "Medium. The flying paper and sparks run on expressions.",
    price: "₹1,499", cover: "cover-the-ban.jpg",
    about: "The full New Year story reel, with a ball of 100 bulbs and a night of falling sparks. Images made with AI.",
    url: "https://rzp.io/rzp/ajju-the-ban",
    offer: "₹1,349", offerUrl: "https://rzp.io/rzp/ajju-the-ban-offer", opens: "2026-12-30T20:30:00+05:30"
  },
  {
    name: "One Day vs Day One", type: "ae",
    level: "Easy text and calendar. The characters use a rig: move the nulls, the arms and legs follow.",
    price: "₹799", cover: "cover-one-day.jpg",
    about: "Two rigged characters and a calendar that counts a full year from one slider. All shape layers.",
    url: "https://rzp.io/rzp/ajju-one-day",
    offer: "₹719", offerUrl: "https://rzp.io/rzp/ajju-one-day-offer", opens: "2026-12-31T20:30:00+05:30"
  },
  {
    name: "She Sold Time", type: "ae",
    level: "Text is easy, it has its own folder. The dust, rain and flying pieces are for people who know After Effects.",
    price: "₹1,499", cover: "cover-she-sold-time.jpg",
    about: "The full Ruth Belville story reel, with a photo that shouts. Images made with AI.",
    url: "https://rzp.io/rzp/ajju-she-sold-time",
    offer: "₹1,349", offerUrl: "https://rzp.io/rzp/ajju-sold-time-offer", opens: "2027-01-02T20:30:00+05:30"
  },
  {
    name: "21 Elephants", type: "ae",
    level: "Text, pictures and camera are easy. The walking elephants are for people who know After Effects.",
    price: "₹1,499", cover: "cover-21-elephants.jpg",
    about: "The full Lawrence Anthony story reel, with text that sits behind the elephant. Images made with AI.",
    url: "https://rzp.io/rzp/ajju-21-elephants",
    offer: "₹1,349", offerUrl: "https://rzp.io/rzp/ajju-elephants-offer", opens: "2027-01-07T20:30:00+05:30"
  },
  {
    name: "10 Product Ad Prompts", type: "prompts", price: "₹499", cover: "cover-ad-prompts.jpg",
    about: "Ten ad ideas with the full prompt, why each one works and what to swap for your product. PDF, text file and pictures.",
    url: "https://rzp.io/rzp/ajju-ad-prompts", opens: "2026-12-28T13:00:00+05:30"
  },
  {
    name: "Product Ad Poster Pack", type: "posters", price: "₹999", cover: "cover-ad-posters.jpg",
    about: "Ten finished product ads as layered Photoshop files. Every word is editable, fonts included. Photos made with AI.",
    url: "https://rzp.io/rzp/ajju-ad-posters",
    offer: "₹899", offerUrl: "https://rzp.io/rzp/ajju-ad-posters-offer", opens: "2026-12-29T11:00:00+05:30"
  },
  {
    name: "The Great Hedge of India", type: "ae",
    level: "Text, pictures and camera are easy. It is a big project, so take it one scene at a time.",
    price: "₹1,499", cover: "cover-great-hedge.jpg",
    about: "The full story reel about a wall of thorns across India, with a number that counts to 12,000. Images made with AI.",
    url: "https://rzp.io/rzp/ajju-great-hedge",
    offer: "₹1,349", offerUrl: "https://rzp.io/rzp/ajju-hedge-offer", opens: "2027-01-05T20:30:00+05:30"
  },
  {
    name: "He Built Light", type: "ae",
    level: "Text, pictures and camera are easy. To change the light, redraw its path with the Pen tool.",
    price: "₹1,499", cover: "cover-he-built-light.jpg",
    about: "The full story reel about a boy who lit up his home with scrap, with one line of light that runs through every scene. Images made with AI.",
    url: "https://rzp.io/rzp/ajju-he-built-light",
    offer: "₹1,349", offerUrl: "https://rzp.io/rzp/ajju-light-offer", opens: "2027-01-09T20:30:00+05:30"
  }
];

// The shelves of the library, in the order the buttons show.
const TYPES = {ae: "After Effects", posters: "Ad posters", prompts: "AI prompts"};
const LOOK = `
.shelf{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.shelf .file{border:2px solid #6a35f2;box-shadow:0 8px 22px rgba(106,53,242,.16)}
.shelf .file:first-child:nth-last-child(odd){grid-column:1/-1}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin-bottom:8px}.row .price{margin:0}
.pick{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.pick a{display:flex;align-items:center;min-height:42px;padding:0 15px;border-radius:99px;border:1.5px solid #d6c9f7;background:#fff;color:#4b3a80;font-size:14px;font-weight:700;text-decoration:none}
.pick a[aria-current]{background:#1d1830;border-color:#1d1830;color:#fff}
.pick a:focus-visible{outline:3px solid #6a35f2;outline-offset:2px}
.kind{color:#625b7d;font-size:12.5px;font-weight:600}
.badge{background:#c8f560;color:#1d1830;font-size:11.5px;font-weight:800;padding:3px 8px;border-radius:99px}
.was{color:#625b7d;font-size:14px;text-decoration:line-through}
.ends{color:#4b3a80;font-size:12.5px;font-weight:600;margin:-4px 0 8px}
.next{font-size:17px;margin:22px 0 2px}
.hint{color:#625b7d;font-size:14px;line-height:1.45;margin:0 0 12px}
.secrets{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.secret{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:#1d1830;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px}
.secret img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(13px) brightness(.62) saturate(1.3);transform:scale(1.25)}
.secret>*:not(img){position:relative}
.secret svg{width:24px;height:24px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;margin-bottom:4px}
.secret small{font-size:12px}
.secret strong{font-size:19px;line-height:1.1}
@media(min-width:700px){.page .shelf{grid-template-columns:repeat(auto-fill,minmax(240px,300px))}.page .shelf .file:first-child{grid-column:auto}.page .secrets{grid-template-columns:repeat(auto-fill,180px)}}
`;

function make(tag, cls, text, to) {
const n = document.createElement(tag);
if (cls) n.className = cls;
if (text) n.textContent = text;
if (to) to.appendChild(n);
return n;
}

// Dates as people in India read them.
const day = t => new Date(t).toLocaleDateString("en-GB", {day: "numeric", month: "short", timeZone: "Asia/Kolkata"});
const time = t => new Date(t).toLocaleTimeString("en-US", {hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata"});

// A file on sale.
function card(f, full) {
const el = make("article", "file");
const img = make("img", "", "", el);
img.src = f.cover; img.alt = f.name + " cover"; img.width = 720; img.height = 720;
const cap = make("div", "cap", "", el);
make("span", "kind", TYPES[f.type], cap);
make("b", "", f.name, cap);
if (full) make("p", "about", f.about, cap);
const row = make("div", "row", "", cap);
const ends = Date.parse(f.opens) + 24 * 3600 * 1000;
const offer = f.offer && Date.now() < ends;
make("span", "price", offer ? f.offer : f.price, row);
if (offer) make("s", "was", f.price, row);
make("span", "badge", offer ? "10% off" : "Live now", row);
if (offer) make("p", "ends", "Offer ends " + day(ends) + ", " + time(ends) + " IST", cap);
const a = make("a", "buy", "Buy now", cap);
a.href = offer ? f.offerUrl : f.url; a.target = "_blank"; a.rel = "noopener";
a.setAttribute("aria-label", "Buy " + f.name);
return el;
}

// A file that is still a secret: blurred cover, date, nothing else.
function secret(f) {
const el = make("article", "secret");
const img = make("img", "", "", el);
img.src = f.cover; img.alt = "";
el.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>');
make("small", "", TYPES[f.type], el);
make("strong", "", day(f.opens), el);
make("small", "", "opens " + time(f.opens), el);
return el;
}

// The buttons at the top of the library. Only shelves that hold something get one.
function picker(box, now, go) {
const nav = make("nav", "pick", "", box);
nav.setAttribute("aria-label", "Choose a type");
const has = Object.keys(TYPES).filter(t => FILES.some(f => f.type === t));
[["", "All"]].concat(has.map(t => [t, TYPES[t]])).forEach(([t, label]) => {
const a = make("a", "", label, nav);
a.href = "store.html" + (t ? "#" + t : "");
if (go && t === now) a.setAttribute("aria-current", "true");
if (go) a.onclick = e => { e.preventDefault(); history.replaceState(null, "", t ? "#" + t : location.pathname); go(t); };
});
}

// Files on sale come first, newest at the top. The next secret files follow, nearest first.
function showFiles(box, max) {
make("style", "", LOOK, document.head);
box.style.display = "block";
const now = Date.now(), at = f => Date.parse(f.opens);
const draw = type => {
box.textContent = "";
const list = FILES.filter(f => !type || f.type === type);
const live = list.filter(f => at(f) <= now).sort((a, b) => at(b) - at(a)).slice(0, max || FILES.length);
const next = list.filter(f => at(f) > now).sort((a, b) => at(a) - at(b)).slice(0, max ? 3 : FILES.length);
picker(box, type, max ? null : draw);
const shelf = make("div", "shelf", "", box);
live.forEach(f => shelf.appendChild(card(f, !max)));
if (!next.length) return;
make("h3", "next", "Coming next", box);
make("p", "hint", next.some(f => f.offer) ? "Can you guess what it is? Be the first: 10% off here for the first 24 hours." : "Can you guess what it is? Be the first to get it.", box);
const row = make("div", "secrets", "", box);
next.forEach(f => row.appendChild(secret(f)));
};
const first = location.hash.slice(1);
draw(!max && TYPES[first] ? first : "");
}
