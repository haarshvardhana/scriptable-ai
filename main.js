async function main() {
const WIDGET_NAME = "MY DAILY FOCUS";

// Day 01 begins on 24 December 2026.
// Add any holidays below as YYYY-MM-DD. Sundays are excluded automatically.
const START_DATE = "2026-12-25";
const holidays = [
  // "2026-12-28",
];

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
// 2. DAILY QUOTES
// A new quote rotates each working day.
// ==========================================

const quotes = [
  { text: "Stay hungry. Stay foolish.", author: "Steve Jobs" },
  { text: "Nothing great was ever achieved without enthusiasm.", author: "Ralph Waldo Emerson" },
  { text: "No one can make you feel inferior without your consent.", author: "Eleanor Roosevelt" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "If you get tired, learn to rest, not to quit.", author: "Banksy" },
  { text: "Excellence is not an act, but a habit.", author: "Will Durant" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "I am the greatest. I said that even before I knew I was.", author: "Muhammad Ali" },
  { text: "Nothing will work unless you do.", author: "Maya Angelou" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Don't count the days, make the days count.", author: "Muhammad Ali" },
  { text: "Great works are performed not by strength but by perseverance.", author: "Samuel Johnson" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
  { text: "Do it with full passion, and work really hard towards it.", author: "Virat Kohli" },
  { text: "Never do less well than you can do.", author: "J. R. D. Tata" },
  { text: "Once you learn to quit, it becomes a habit.", author: "Vince Lombardi" },
  { text: "The credit belongs to the man who is actually in the arena.", author: "Theodore Roosevelt" }
];

// ==========================================
// 3. DATE AND WORKING-DAY COUNTER
// Sundays and declared holidays pause the count.
// ==========================================

function dateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function dateFromKey(value) {
  const parts = value.split("-").map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function isWorkingDay(date) {
  return date.getDay() !== 0 && !holidays.includes(dateKey(date)) && dateKey(date) !== "2026-12-24";
}

function countWorkingDaysThrough(date) {
  const start = dateFromKey(START_DATE);
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  let count = 0;

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    if (isWorkingDay(d)) count++;
  }
  return count;
}

const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const todayKey = dateKey(today);
const started = today >= dateFromKey(START_DATE);
const sunday = today.getDay() === 0;
const holiday = holidays.includes(todayKey);
const examCelebration = todayKey === "2026-12-24";
const workingToday = started && isWorkingDay(today);

// On a rest day, show the day number that resumes on the next working day.
const dayNumber = started
  ? countWorkingDaysThrough(today) + (workingToday ? 0 : 1)
  : 1;

const dayLabel = "DAY " + String(dayNumber).padStart(2, "0");

// Day 01 = SQL + Book. Day 02 = Pandas + Future Feed.
// The pattern advances only on working days.
const sqlDay = dayNumber % 2 === 1;
const practiceName = sqlDay ? "SQL Practice" : "Pandas Practice";
const practiceTarget = sqlDay ? "6 Questions" : "6 Questions";
const learningName = sqlDay ? "Book Reading" : "Future Feed";
const learningTarget = sqlDay ? "1 Chapter" : "1 Video";

// ==========================================
// 4. HELPER FUNCTIONS
// ==========================================

function addText(parent, value, size, color, bold = false) {
  const t = parent.addText(String(value));
  t.font = bold ? Font.boldSystemFont(size) : Font.systemFont(size);
  t.textColor = new Color(color);
  return t;
}

function addDivider(parent) {
  const line = parent.addStack();
  line.size = new Size(0, 1);
  line.backgroundColor = new Color(C.line);
}

function objectiveCard(parent, number, title, value, accent) {
  const card = parent.addStack();
  card.layoutVertically();
  card.backgroundColor = new Color(C.panel);
  card.cornerRadius = 10;
  card.setPadding(8, 9, 8, 9);
  card.spacing = 4;
  card.size = new Size(150, 58);

  const heading = card.addStack();
  heading.layoutHorizontally();
  heading.centerAlignContent();

  addText(heading, number, 9, accent, true);
  heading.addSpacer(5);
  const titleText = addText(heading, title, 9, C.primary, true);
  titleText.lineLimit = 1;

  const detail = addText(card, value, 10, C.secondary, true);
  detail.lineLimit = 1;

  return card;
}

function addObjectiveRow(parent, left, right) {
  const row = parent.addStack();
  row.layoutHorizontally();
  row.spacing = 8;
  objectiveCard(row, left.number, left.title, left.value, left.accent);
  objectiveCard(row, right.number, right.title, right.value, right.accent);
}

// ==========================================
// 5. WIDGET BACKGROUND
// ==========================================

const widget = new ListWidget();
const gradient = new LinearGradient();
gradient.colors = [new Color(C.bg1), new Color(C.bg2)];
gradient.locations = [0, 1];
widget.backgroundGradient = gradient;
widget.setPadding(10, 12, 8, 12);
widget.spacing = 0;

// ==========================================
// 6. HEADER
// ==========================================

const header = widget.addStack();
header.layoutHorizontally();
header.centerAlignContent();

addText(header, "MY DAILY FOCUS", 10, C.gold, true);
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
// 7. HERO
// ==========================================

// IMPORTANT PENDINGS - Muse edits only this list. Empty = hidden.
const importantPendings = [
  "S&P Global assessment",
  "HSBC assessment",
  "Citi Plum assessment",
  "Portfolio website design planning",
  "FT Balancer: quantifiable result tracker",
  "Assortment updation"
];

const heroRow = widget.addStack();
heroRow.layoutHorizontally();
heroRow.topAlignContent();

const heroLeft = heroRow.addStack();
heroLeft.layoutVertically();

addText(
  heroLeft,
  examCelebration ? "You made it, sir!" : (sunday ? "Rest. You've earned it." : (holiday ? "Take the day off." : "Own your day.")),
  23,
  C.primary,
  true
);

heroLeft.addSpacer(1);

addText(
  heroLeft,
  examCelebration
    ? "LAST EXAM DONE. TODAY IS YOURS."
    : (sunday ? "A little pause is part of the plan." : (holiday ? "Your day counter is on pause." : "Make every hour count.")),
  10,
  C.secondary
);

if (importantPendings.length) {
  widget.addSpacer(5);
  addText(widget, "IMPORTANT PENDINGS", 8, C.gold, true);
  widget.addSpacer(4);

  function pendingMiniCard(parent, item) {
    const card = parent.addStack();
    card.layoutVertically();
    card.backgroundColor = new Color(C.panel);
    card.cornerRadius = 9;
    card.setPadding(7, 8, 7, 8);
    card.size = new Size(150, 42);
    card.centerAlignContent();

    const label = addText(card, item, 8, C.primary, true);
    label.lineLimit = 2;
  }

  for (let i = 0; i < importantPendings.length; i += 2) {
    const pendRow = widget.addStack();
    pendRow.layoutHorizontally();
    pendRow.spacing = 7;
    pendingMiniCard(pendRow, importantPendings[i]);

    if (importantPendings[i + 1]) {
      pendingMiniCard(pendRow, importantPendings[i + 1]);
    }
    if (i + 2 < importantPendings.length) widget.addSpacer(5);
  }
}

widget.addSpacer(7);

// ==========================================
// 8. QUOTE
// ==========================================

addText(widget, "A THOUGHT TO REMEMBER", 8, C.gold, true);
widget.addSpacer(3);

const quoteIndex = Math.max(0, dayNumber - 1) % quotes.length;
const quote = quotes[quoteIndex];

const quoteText = addText(widget, '"' + quote.text + '"', 11, C.primary, true);
quoteText.lineLimit = 2;

widget.addSpacer(2);
addText(widget, "— " + quote.author, 9, C.secondary);
widget.addSpacer(7);

addDivider(widget);
widget.addSpacer(5);

// ==========================================
// 9. DAILY OBJECTIVES OR SUNDAY REST CARD
// ==========================================

if (examCelebration) {
  addText(widget, "EXAM FINALE  •  24 DEC", 9, C.gold, true);
  widget.addSpacer(6);

  const celebrationCard = widget.addStack();
  celebrationCard.layoutVertically();
  celebrationCard.backgroundColor = new Color(C.panel);
  celebrationCard.cornerRadius = 10;
  celebrationCard.setPadding(12, 12, 12, 12);
  celebrationCard.spacing = 7;

  addText(celebrationCard, "Bro, you made it to the finish line!", 14, C.primary, true);
  addText(
    celebrationCard,
    "Sir, this is your LAST EXAM! You must be very tired after all the work you have put in. Today, forget the targets and take proper rest. Talk to Celin bae, spend some time with mums, and enjoy having your exams finally behind you. From tomorrow, you will be back to your routine, sir, so today is absolutely worth taking off. Just one tiny reminder: do not forget your gym session and the push routine, sir. Happy exam ending! You have earned this break. ❤️",
    10,
    C.secondary
  );
  celebrationCard.addSpacer(2);
  addText(celebrationCard, "No targets today. Rest up, sir. ❤️", 10, C.gold, true);

} else if (sunday) {
  addText(widget, "SUNDAY RESET", 9, C.gold, true);
  widget.addSpacer(6);

  const restCard = widget.addStack();
  restCard.layoutVertically();
  restCard.backgroundColor = new Color(C.panel);
  restCard.cornerRadius = 10;
  restCard.setPadding(13, 12, 13, 12);
  restCard.spacing = 7;

  addText(restCard, "You've done a lot this week.", 14, C.primary, true);
  addText(
    restCard,
    "Please rest today. Step away from the targets, take your time, and enjoy the little things. Spend some time with Celin bae & mums, have a proper break, and let yourself recharge. You deserve a peaceful Sunday.",
    11,
    C.secondary
  );
  restCard.addSpacer(2);
  addText(restCard, "No targets. No guilt. Just rest.", 10, C.gold, true);

} else if (holiday) {
  addText(widget, "HOLIDAY RESET", 9, C.gold, true);
  widget.addSpacer(6);

  const holidayCard = widget.addStack();
  holidayCard.layoutVertically();
  holidayCard.backgroundColor = new Color(C.panel);
  holidayCard.cornerRadius = 10;
  holidayCard.setPadding(12, 12, 12, 12);
  addText(holidayCard, "Enjoy your day off.", 13, C.primary, true);
  addText(holidayCard, "Your working-day count and alternate-day rotation will resume on the next working day.", 10, C.secondary);

} else if (!started) {
  addText(widget, "STARTS TOMORROW", 9, C.gold, true);
  widget.addSpacer(5);
  addText(widget, "Day 01 begins on 24 December.", 12, C.primary, true);

} else {
  addText(widget, "TODAY'S OBJECTIVES  •  " + dayLabel, 9, C.gold, true);
  widget.addSpacer(5);

  addObjectiveRow(widget,
    { number: "01", title: "Applications", value: "10 Applications", accent: C.gold },
    { number: "02", title: "Case Study", value: "1 Case Study", accent: C.purple }
  );

  widget.addSpacer(5);

  addObjectiveRow(widget,
    { number: "03", title: "Guess Estimate", value: "1 Estimate", accent: C.blue },
    { number: "04", title: "FO Tools", value: "Daily Practice", accent: C.gold }
  );

  widget.addSpacer(5);

  addObjectiveRow(widget,
    { number: "05", title: practiceName, value: practiceTarget, accent: C.purple },
    { number: "06", title: learningName, value: learningTarget, accent: C.blue }
  );
}



// ==========================================
// 10. FOOTER
// ==========================================

widget.addSpacer(6);
addDivider(widget);
widget.addSpacer(4);

const footer = widget.addStack();
footer.centerAlignContent();
footer.addSpacer();

addText(
  footer,
  sunday ? "REST IS PART OF THE PLAN" : "DISCIPLINE OVER MOTIVATION",
  8,
  C.muted,
  true
);

footer.addSpacer();

// ==========================================
// 11. REFRESH
// ==========================================

widget.url = "scriptable:///run?scriptName=" + encodeURIComponent(WIDGET_NAME);
widget.refreshAfterDate = new Date(Date.now() + 60 * 60 * 1000);

Script.setWidget(widget);

if (!config.runsInWidget) {
  await widget.presentLarge();
}

Script.complete();
}
