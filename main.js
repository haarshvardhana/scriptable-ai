async function main() {
const WIDGET_NAME = "MY DAILY FOCUS";

// Start counting from 24 December 2026.
const START_DATE = "2026-12-24";

// Add holidays here in YYYY-MM-DD format.
// Sundays are excluded automatically and never increase the day count.
const holidays = [
  // "2026-12-28",
];

const dark = {
  bg1: "#101526", bg2: "#1B2040", panel: "#202941",
  primary: "#F4EAD4", secondary: "#B9BDD0", gold: "#E8C982",
  purple: "#A99BEA", blue: "#91B9E8", muted: "#858BA4", line: "#414762"
};

const light = {
  bg1: "#F4F1FA", bg2: "#E9E7F5", panel: "#FFFFFF",
  primary: "#25213B", secondary: "#69647D", gold: "#9A702E",
  purple: "#7563BA", blue: "#477BAF", muted: "#918BA3", line: "#DDD7EA"
};

const C = Device.isUsingDarkAppearance() ? dark : light;

function key(date) {
  return date.getFullYear() + "-" +
    String(date.getMonth() + 1).padStart(2, "0") + "-" +
    String(date.getDate()).padStart(2, "0");
}

function fromKey(value) {
  const p = value.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2]);
}

function isWorkingDay(date) {
  return date.getDay() !== 0 && !holidays.includes(key(date));
}

function countWorkingDaysThrough(date) {
  const start = fromKey(START_DATE);
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  let count = 0;

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    if (isWorkingDay(d)) count++;
  }
  return count;
}

const now = new Date();
const todayKey = key(now);
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const started = today >= fromKey(START_DATE);
const workingToday = started && isWorkingDay(today);
const dayNumber = started
  ? countWorkingDaysThrough(today) + (workingToday ? 0 : 1)
  : 1;
const dayLabel = "DAY " + String(dayNumber).padStart(2, "0");

const weeklyPlan = {
  1: ["Case Prep", "Guess Estimates", "Analytics Frameworks", "SQL Practice", "Book Reading"],
  2: ["Case Prep", "Guess Estimates", "Business Frameworks", "Pandas Practice", "TEDx / AI"],
  3: ["Case Prep", "Guess Estimates", "Analytics Frameworks", "SQL Practice", "Book Reading"],
  4: ["Case Prep", "Guess Estimates", "Business Frameworks", "Pandas Practice", "TEDx / AI"],
  5: ["Case Prep", "Guess Estimates", "Analytics Frameworks", "SQL Practice", "Book Reading"],
  6: ["Case Prep", "Guess Estimates", "Business Frameworks", "Pandas Practice", "TEDx / AI"]
};

const tasks = workingToday ? (weeklyPlan[now.getDay()] || []) : [];

function addText(parent, value, size, color, bold) {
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

const widget = new ListWidget();
const gradient = new LinearGradient();
gradient.colors = [new Color(C.bg1), new Color(C.bg2)];
gradient.locations = [0, 1];
widget.backgroundGradient = gradient;
widget.setPadding(14, 15, 12, 15);
widget.spacing = 0;

const header = widget.addStack();
header.centerAlignContent();
addText(header, WIDGET_NAME, 10, C.gold, true);
header.addSpacer();
addText(header, now.toLocaleDateString("en-IN", {
  weekday: "short", day: "2-digit", month: "short"
}).toUpperCase(), 9, C.secondary, false);

widget.addSpacer(10);

addText(widget, workingToday ? dayLabel : (now.getDay() === 0 ? "SUNDAY RESET" : (holidays.includes(todayKey) ? "HOLIDAY" : dayLabel)), 27, C.primary, true);
widget.addSpacer(2);
addText(widget, workingToday ? "Show up. Do the work. Repeat." :
  (now.getDay() === 0 ? "Rest day. Your count stays paused." :
  (holidays.includes(todayKey) ? "Enjoy your day off. Your count stays paused." :
  (started ? "Your plan starts tomorrow." : "Your plan begins on 24 December."))),
  10, C.secondary, false);

widget.addSpacer(12);
addDivider(widget);
widget.addSpacer(10);

addText(widget, workingToday ? "TODAY'S PLAN" : "UP NEXT", 9, C.gold, true);
widget.addSpacer(7);

const taskNames = ["01  CASE PREP", "02  GUESS ESTIMATES", "03  FRAMEWORKS", "04  PRACTICE", "05  READING"];
const accents = [C.gold, C.purple, C.blue, C.gold, C.purple];

if (tasks.length) {
  for (let i = 0; i < tasks.length; i++) {
    const row = widget.addStack();
    row.centerAlignContent();
    const dot = row.addText("•");
    dot.font = Font.boldSystemFont(13);
    dot.textColor = new Color(accents[i]);
    row.addSpacer(7);
    const label = addText(row, taskNames[i], 9, C.secondary, true);
    row.addSpacer();
    const value = addText(row, tasks[i], 11, C.primary, true);
    value.lineLimit = 1;
    widget.addSpacer(7);
  }
} else {
  const tomorrow = new Date(today);
  do {
    tomorrow.setDate(tomorrow.getDate() + 1);
  } while (!isWorkingDay(tomorrow));
  const nextTasks = weeklyPlan[tomorrow.getDay()];
  addText(widget, "Next: " + tomorrow.toLocaleDateString("en-IN", {
    weekday: "long", day: "2-digit", month: "short"
  }), 11, C.primary, true);
  widget.addSpacer(8);
  for (let i = 0; i < nextTasks.length; i++) {
    const row = widget.addStack();
    row.centerAlignContent();
    addText(row, taskNames[i], 9, C.secondary, true);
    row.addSpacer();
    addText(row, nextTasks[i], 11, C.primary, true);
    widget.addSpacer(7);
  }
}

widget.addSpacer(5);
addDivider(widget);
widget.addSpacer(8);

const footer = widget.addStack();
footer.centerAlignContent();
addText(footer, "SUNDAYS + DECLARED HOLIDAYS DON'T COUNT", 8, C.muted, true);

widget.url = "scriptable:///run?scriptName=" + encodeURIComponent(WIDGET_NAME);
widget.refreshAfterDate = new Date(Date.now() + 60 * 60 * 1000);

Script.setWidget(widget);
if (!config.runsInWidget) await widget.presentLarge();
Script.complete();
}

