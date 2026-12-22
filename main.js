// AI-managed Scriptable widget
// ChatGPT can update this file in your GitHub repository.

async function main() {
  const widget = new ListWidget();
  widget.backgroundColor = new Color("#111827");
  widget.setPadding(18, 18, 18, 18);

  const heading = widget.addText("I love you, Celin.");
  heading.font = Font.boldSystemFont(18);
  heading.textColor = Color.white();

  widget.addSpacer(8);

  const status = widget.addText("You are the softest part of my days, the thought that makes ordinary moments glow. If I could gather every little star and place it in your hands, it still would not say half of what my heart feels. In every quiet moment, I find another reason to love you.");
  status.font = Font.systemFont(12);
  status.textColor = new Color("#A7F3D0");

  widget.addSpacer(12);

  const date = widget.addText(
    new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    })
  );
  date.font = Font.systemFont(11);
  date.textColor = new Color("#D1D5DB");

  widget.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);

  if (config.runsInWidget) {
    Script.setWidget(widget);
  } else {
    await widget.presentMedium();
  }
  Script.complete();
}
