// AI-managed Scriptable widget
// ChatGPT can update this file in your GitHub repository.

async function main() {
  const widget = new ListWidget();
  widget.backgroundColor = new Color("#111827");
  widget.setPadding(18, 18, 18, 18);

  const heading = widget.addText("I am ChatGPT, and I am controlling this widget from here.");
  heading.font = Font.boldSystemFont(18);
  heading.textColor = Color.white();

  widget.addSpacer(8);

  const status = widget.addText("Your instructions are received. Code and updates are managed through GitHub.");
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
