// One list for both pages. To add a file, copy one block, change it, and upload its cover next to this file.
// opens: when the Buy button appears. The newest file shows first.
const FILES = [
  {
    name: "One Ball, One Full Story", price: "₹799", cover: "cover-one-ball.jpg",
    about: "A ball meets a locked door, a broken heart, a hill and a clock, then climbs into 2027. All shape layers.",
    url: "https://rzp.io/rzp/ajju-one-ball", opens: "2026-12-27T20:30:00+05:30"
  },
  {
    name: "One Day vs Day One", price: "₹799", cover: "cover-one-day.jpg",
    about: "Two rigged characters and a calendar that counts a full year from one slider. All shape layers.",
    url: "https://rzp.io/rzp/ajju-one-day", opens: "2026-12-31T20:30:00+05:30"
  },
  {
    name: "She Sold Time", price: "₹1,499", cover: "cover-she-sold-time.jpg",
    about: "The full Ruth Belville story reel, with a photo that shouts. Images made with AI.",
    url: "https://rzp.io/rzp/ajju-she-sold-time", opens: "2027-01-01T20:30:00+05:30"
  },
  {
    name: "21 Elephants", price: "₹1,499", cover: "cover-21-elephants.jpg",
    about: "The full Lawrence Anthony story reel, with text that sits behind the elephant. Images made with AI.",
    url: "https://rzp.io/rzp/ajju-21-elephants", opens: "2027-01-02T20:30:00+05:30"
  }
];

function card(f, full) {
  const live = Date.now() >= Date.parse(f.opens);
  const el = document.createElement("article");
  el.className = "file";
  const add = (tag, cls, text, to) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    (to || el).appendChild(n);
    return n;
  };
  const img = add("img");
  img.src = f.cover; img.alt = f.name + " cover"; img.width = 720; img.height = 720;
  const cap = add("div", "cap");
  add("b", "", f.name, cap);
  if (full) add("p", "about", f.about, cap);
  add("span", "price", f.price, cap);
  if (live) {
    const a = add("a", "buy", "Buy now", cap);
    a.href = f.url; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", "Buy " + f.name);
  } else {
    const d = new Date(f.opens).toLocaleDateString("en-GB", {day: "numeric", month: "short", timeZone: "Asia/Kolkata"});
    const t = new Date(f.opens).toLocaleTimeString("en-US", {hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata"});
    const s = add("span", "soon", "Opens " + d, cap);
    add("br", "", "", s);
    s.append(t + " IST");
  }
  return el;
}

// Files on sale come first, newest at the top. Coming files follow, nearest first.
function showFiles(box, max) {
  const now = Date.now(), at = f => Date.parse(f.opens);
  const live = FILES.filter(f => at(f) <= now).sort((a, b) => at(b) - at(a));
  const next = FILES.filter(f => at(f) > now).sort((a, b) => at(a) - at(b));
  live.concat(next).slice(0, max || FILES.length).forEach(f => box.appendChild(card(f, !max)));
}
