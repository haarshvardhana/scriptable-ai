async function main() {
const WIDGET_NAME = "MY DAILY FOCUS";

// ==========================================
// 1. COLOUR PALETTE
// ==========================================

const dark = {
  bg1: "#101526",
  bg2: "#1B2040",
  panel: "#202941",
  primary: "#F4EAD4",
  secondary: "#B9BDD0",
  gold: "#E8C982",
  purple: "#A99BEA",
  blue: "#91B9E8",
  muted: "#858BA4",
  line: "#414762"
};

const light = {
  bg1: "#F4F1FA",
  bg2: "#E9E7F5",
  panel: "#FFFFFF",
  primary: "#25213B",
  secondary: "#69647D",
  gold: "#9A702E",
  purple: "#7563BA",
  blue: "#477BAF",
  muted: "#918BA3",
  line: "#DDD7EA"
};

const C = Device.isUsingDarkAppearance() ? dark : light;

// ==========================================
// 2. DAILY SCHEDULE
// [SQL, IKIGAI, OUTREACH, PYTHON MINUTES]
// ==========================================

const schedule = {
  "2026-12-18": [6, 1, null, 0],
  "2026-12-19": [6, 1, null, 0],
  "2026-12-20": [0, 0, 7, 0],
  "2026-12-21": [6, 1, 7, 60],

  // December 22: Leave day, outreach only
  "2026-12-22": [0, 0, 7, 0],

  // Remaining schedule shifted forward
  "2026-12-23": [6, 1, 7, 60],
  "2026-12-24": [6, 1, 7, 60],
  "2026-12-25": [0, 1, 7, 0],
  "2026-12-26": [0, 0, 7, 0],
  "2026-12-27": [6, 1, 7, 60],
  "2026-12-28": [0, 0, 7, 0],
  "2026-12-29": [6, 1, 7, 60],
  "2026-12-30": [6, 1, 7, 60],
  "2026-12-31": [6, 1, 7, 60],
  "2027-01-01": [6, 1, 7, 60]
};

// ==========================================
// 3. OSMOSIS SCHEDULE
// DECEMBER 21: DAY 03 COMPLETED
// REMAINING SESSIONS SHIFTED
// ==========================================

const osmosisPlan = {
  "2026-12-18": "Day 01",
  "2026-12-19": "Day 02",
  "2026-12-21": "Day 03",
  "2026-12-23": "Day 04",
  "2026-12-24": "Day 05",
  "2026-12-27": "Day 06",
  "2026-12-29": "Day 07",
  "2026-12-30": "Day 08",
  "2026-12-31": "Day 09",
  "2027-01-01": "Day 10"
};

// ==========================================
// 4. IKIGAI READING PLAN
// CHAPTERS I AND II COMPLETED
// ==========================================

const readingPlan = {
  "2026-12-23": {
    title: "III. From Logotherapy to Ikigai",
    subtitle: "How to live longer and better by finding your purpose",
    page: 35
  },

  "2026-12-24": {
    title: "IV. Find Flow in Everything You Do",
    subtitle: "How to turn work and free time into spaces for growth",
    page: 53
  },

  "2026-12-25": {
    title: "V. Masters of Longevity",
    subtitle: "Words of wisdom from the longest-living people",
    page: 87
  },

  "2026-12-27": {
    title: "VI. Lessons from Japan's Centenarians",
    subtitle: "Traditions and proverbs for happiness and longevity",
    page: 101
  },

  "2026-12-29": {
    title: "VII. The Ikigai Diet",
    subtitle: "What the world's longest-living people eat and drink",
    page: 119
  },

  "2026-12-30": {
    title: "VIII. Gentle Movements, Longer Life",
    subtitle: "Exercises from the East that promote health and longevity",
    page: 133
  },

  "2026-12-31": {
    title: "IX. Resilience and Wabi-Sabi",
    subtitle: "How to face life's challenges without letting stress and worry age you",
    page: 163
  },

  "2027-01-01": {
    title: "Epilogue: Ikigai, The Art of Living",
    subtitle: "The closing section of the book",
    page: 181
  }
};

// ==========================================
// 5. QUOTES
// ==========================================

const quotes = [
  {
    text: "Stay hungry. Stay foolish.",
    author: "Steve Jobs"
  },
  {
    text: "I am the greatest. I said that even before I knew I was.",
    author: "Muhammad Ali"
  },
  {
    text: "The credit belongs to the man who is actually in the arena.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Nothing great was ever achieved without enthusiasm.",
    author: "Ralph Waldo Emerson"
  },
  {
    text: "No one can make you feel inferior without your consent.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "Once you learn to quit, it becomes a habit.",
    author: "Vince Lombardi"
  },
  {
    text: "Success is a first-hand creation.",
    author: "Henry Ford"
  },
  {
    text: "Never do less well than you can do.",
    author: "J. R. D. Tata"
  },
  {
    text: "Do it with full passion, and work really hard towards it.",
    author: "Virat Kohli"
  },
  {
    text: "Excellence is not an act, but a habit.",
    author: "Will Durant"
  }
];

// ==========================================
// 6. DATE CALCULATIONS
// ==========================================

const now = new Date();

function dateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

const todayKey = dateKey(now);

const todayData = schedule[todayKey] || [0, 0, null, 0];

const [sql, book, outreach, pythonMinutes] = todayData;

// Quote rotation

const yearStart = new Date(now.getFullYear(), 0, 0);

const dayNumber = Math.floor(
  (now - yearStart) / 86400000
);

const quote = quotes[dayNumber % quotes.length];

// Osmosis

const osmosisDay = osmosisPlan[todayKey] || null;

// Today's reading

const reading = book > 0
  ? readingPlan[todayKey]
  : null;

// ==========================================
// 7. HELPER FUNCTIONS
// ==========================================

function addText(parent, value, size, color, bold = false) {
  const t = parent.addText(String(value));

  t.font = bold
    ? Font.boldSystemFont(size)
    : Font.systemFont(size);

  t.textColor = new Color(color);

  return t;
}

function addDivider(parent) {
  const line = parent.addStack();

  line.size = new Size(0, 1);
  line.backgroundColor = new Color(C.line);
}

function target(value, unit) {
  return value !== null && value > 0
    ? `${value} ${unit}`
    : "Not scheduled for today.";
}

// ==========================================
// 8. OBJECTIVE CARD
// ==========================================

function objectiveCard(parent, number, title, value, accent) {
  const card = parent.addStack();

  card.layoutVertically();
  card.backgroundColor = new Color(C.panel);
  card.cornerRadius = 10;
  card.setPadding(7, 9, 7, 9);
  card.spacing = 3;

  card.size = new Size(150, 51);

  const heading = card.addStack();
  heading.layoutHorizontally();
  heading.centerAlignContent();

  addText(heading, number, 9, accent, true);

  heading.addSpacer(5);

  addText(heading, title, 10, C.primary, true);

  const detail = addText(
    card,
    value,
    10,
    C.secondary,
    true
  );

  detail.lineLimit = 1;

  return card;
}

// ==========================================
// 9. WIDGET BACKGROUND
// ==========================================

const widget = new ListWidget();

const gradient = new LinearGradient();

gradient.colors = [
  new Color(C.bg1),
  new Color(C.bg2)
];

gradient.locations = [0, 1];

widget.backgroundGradient = gradient;
widget.setPadding(10, 12, 8, 12);
widget.spacing = 0;

// ==========================================
// 10. HEADER
// ==========================================

const header = widget.addStack();

header.layoutHorizontally();
header.centerAlignContent();

addText(
  header,
  "MY DAILY FOCUS",
  10,
  C.gold,
  true
);

header.addSpacer();

addText(
  header,
  now.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).toUpperCase(),
  9,
  C.secondary
);

widget.addSpacer(5);

// ==========================================
// 11. HERO
// ==========================================

addText(
  widget,
  "Own your day.",
  24,
  C.primary,
  true
);

widget.addSpacer(1);

addText(
  widget,
  "Make every hour count.",
  10,
  C.secondary
);

widget.addSpacer(7);

// ==========================================
// 12. QUOTE
// ==========================================

addText(
  widget,
  "A THOUGHT TO REMEMBER",
  8,
  C.gold,
  true
);

widget.addSpacer(3);

const quoteText = addText(
  widget,
  `"${quote.text}"`,
  11,
  C.primary,
  true
);

quoteText.lineLimit = 2;

widget.addSpacer(2);

addText(
  widget,
  `— ${quote.author}`,
  9,
  C.secondary
);

widget.addSpacer(7);

addDivider(widget);

widget.addSpacer(5);

// ==========================================
// 13. OBJECTIVES
// ==========================================

addText(
  widget,
  "TODAY'S OBJECTIVES",
  9,
  C.gold,
  true
);

widget.addSpacer(5);

// First row

const row1 = widget.addStack();

row1.layoutHorizontally();
row1.spacing = 8;

objectiveCard(
  row1,
  "01",
  "SQL Practice",
  target(sql, "Questions"),
  C.gold
);

objectiveCard(
  row1,
  "02",
  "Python Practice",
  pythonMinutes > 0
    ? `${pythonMinutes} Minutes`
    : "Not scheduled for today.",
  C.purple
);

// Second row

widget.addSpacer(5);

const row2 = widget.addStack();

row2.layoutHorizontally();
row2.spacing = 8;

objectiveCard(
  row2,
  "03",
  "Outreach",
  target(outreach, "applications"),
  C.blue
);

objectiveCard(
  row2,
  "04",
  "Osmosis",
  osmosisDay || "Not scheduled for today.",
  C.gold
);

widget.addSpacer(6);

// ==========================================
// 14. IKIGAI FULL-WIDTH CARD
// ==========================================

const readingRow = widget.addStack();

readingRow.layoutHorizontally();

const readingCard = readingRow.addStack();

readingCard.layoutVertically();
readingCard.backgroundColor = new Color(C.panel);
readingCard.cornerRadius = 10;
readingCard.setPadding(8, 10, 8, 10);
readingCard.spacing = 3;

readingCard.size = new Size(310, 0);

addText(
  readingCard,
  "IKIGAI  |  TODAY'S READING",
  8,
  C.gold,
  true
);

if (reading) {
  addText(
    readingCard,
    reading.title,
    12,
    C.primary,
    true
  );

  addText(
    readingCard,
    reading.subtitle,
    9,
    C.secondary
  );

  addText(
    readingCard,
    `PAGE ${reading.page}`,
    8,
    C.purple,
    true
  );
} else {
  addText(
    readingCard,
    "Not scheduled for today.",
    10,
    C.secondary
  );
}

// ==========================================
// 15. FOOTER
// ==========================================

widget.addSpacer(5);

addDivider(widget);

widget.addSpacer(4);

const footer = widget.addStack();

footer.centerAlignContent();

footer.addSpacer();

addText(
  footer,
  "DISCIPLINE OVER MOTIVATION",
  8,
  C.muted,
  true
);

footer.addSpacer();

// ==========================================
// 16. REFRESH
// ==========================================

widget.url =
  "scriptable:///run?scriptName=" +
  encodeURIComponent(WIDGET_NAME);

widget.refreshAfterDate =
  new Date(Date.now() + 60 * 60 * 1000);

Script.setWidget(widget);

if (!config.runsInWidget) {
  await widget.presentLarge();
}

Script.complete();

}
