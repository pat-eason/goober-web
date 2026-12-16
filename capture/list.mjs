// One entry per picture: which screen, what to do first, what to number, what to crop to.
const text = (t, exact = true) => (p) => p.getByText(t, { exact });
const button = (name, exact = true) => (p) => p.getByRole("button", { name, exact });
const field = (label) => (p) => p.getByLabel(label, { exact: true });
const label = (t) => (p) => p.locator("main label, main div > label").filter({ hasText: new RegExp(`^${t}`) });
const suggested = '[aria-label="Tasks Margo suggests"]';
const add = (p) => p.locator(suggested).getByRole("button", { name: "Add" }).first();
const skip = (p) => p.locator(suggested).getByRole("button", { name: "Skip" }).first();
const up = (find, n) => (p) => find(p).first().locator(`xpath=ancestor::*[${n}]`);

// The build screen also has a browser and a stage line, which come in later versions.
const buildOnly = async (p) => {
  await p.locator('[aria-label="Workspace tabs"]').getByRole("button", { name: "Tasks", exact: true }).click();
  await p.evaluate(() => {
    document.querySelector('[aria-label="Blueprint progress"]')?.remove();
    document.querySelectorAll('[aria-label="Workspace tabs"] button').forEach((b) => {
      if (["Browser", "Changes"].includes(b.textContent.trim()) || b.getAttribute("aria-label") === "Add a tab") b.remove();
    });
  });
};
// Goes to the next task in the review. It counts as seen a moment after it's on screen.
const nextTask = async (p) => {
  await p.getByRole("button", { name: "Next task" }).click();
  await p.waitForTimeout(300);
};
const dropRows = (...names) => (p) => p.evaluate((list) => {
  for (const n of list) {
    const hit = [...document.querySelectorAll("main div")].filter((d) => getComputedStyle(d).borderTopWidth !== "0px" && d.textContent.trim().startsWith(n));
    hit.at(-1)?.remove();
  }
}, names);

export const shots = [
  // homepage
  { name: "mission-control", screen: "Control", height: 1000 },
  { name: "talk", screen: "ThreadBack", height: 980 },
  { name: "build", screen: "TasksBuild", height: 1080, before: [buildOnly] },
  { name: "review", screen: "Files", height: 960 },
  { name: "assistant", screen: "AssistantReply", height: 980, clip: [".ask", ".ask svg"], clipPad: 7, clipTop: 12 },

  // getting started
  { name: "setup-limits", screen: "WelcomeLimits", height: 820, marks: [
    { at: "ol[aria-label=Setup]", pad: 4 },
    { at: up(text("Ask me first"), 3), side: "tl", pad: 4 },
    { at: up(text("Stop for the day"), 3), side: "tl", pad: 4 },
    { at: button("Use these limits") },
  ] },
  { name: "setup-project", screen: "WelcomeProject", height: 860, marks: [
    { at: (p) => p.getByRole("radio").nth(0), pad: 3 }, { at: (p) => p.getByRole("radio").nth(1), pad: 3 }, { at: (p) => p.getByRole("radio").nth(2), pad: 3 }, { at: button("Decide later") },
  ] },
  { name: "new-session", screen: "HomeMorning", marks: [
    { at: "main textarea" , pad: 4 }, { at: (p) => p.getByText("checkout-redesign", { exact: true }).last(), pad: 12 }, { at: [button("Margo", false), button("Finch", false)], side: "bl" }, { at: "main a[href='Thread.dc.html'], main form button[type=submit]", side: "tr" },
  ] },
  { name: "window", screen: "Control", height: 1000, marks: [
    { at: ".rail", pad: -2 }, { at: (p) => p.getByText("Growth", { exact: true }).first().locator("xpath=ancestor::*[contains(@class,'side') or self::nav or self::aside][1]"), pad: -3, side: "tr" },
    { at: 'a[aria-label^="Search, Command"]', side: "bl", pad: 3 }, { at: 'a[aria-label^="Ask Goober"]', side: "br", pad: 3 },
    { at: 'section[aria-label="Waiting on you"]', pad: -3, side: "tr" }, { at: 'section[aria-label="Running"]', pad: -3, side: "tr" }, { at: up(text("Parked threads"), 1), pad: -3, side: "tr" }, { at: up(text("API spend"), 1), side: "tl", pad: 6 },
  ] },

  // using it
  { name: "waiting", screen: "Control", height: 980, clip: ["section[aria-label='Waiting on you'] h1", "article.lane"], clipPad: 26, marks: [
    { at: (p) => p.locator("article.lane").first().locator("xpath=./div[1]"), pad: 8 }, { at: (p) => p.locator("article.lane").first().locator("xpath=./div[2]"), pad: 4, side: "tc" }, { at: (p) => p.getByText("Run pnpm db:migrate", { exact: false }).first(), side: "tr" }, { at: (p) => p.getByRole("link", { name: "Open terminal" }).first(), side: "bl", pad: 5 },
  ] },
  { name: "session", screen: "Thread", height: 980, marks: [
    { at: (p) => p.locator("main > div").first(), pad: -4, side: "tr" }, { at: (p) => p.locator("main article").first(), pad: 4, side: "tr" }, { at: (p) => p.locator("main article").nth(2), pad: 4, side: "tr" }, { at: (p) => p.getByRole("button", { name: /Thread open/ }), pad: 5, side: "tr" }, { at: button("Start a thread", false), side: "bl" }, { at: (p) => p.getByRole("link", { name: "Review the tasks" }), side: "tr" },
  ] },
  { name: "thread", screen: "Thread", height: 980, scale: 2, clip: ["aside[aria-label=Threads]"], clipPad: 10, marks: [
    { at: 'section[aria-label="Map of this session"]', pad: -3, side: "br" }, { at: (p) => p.getByRole("button", { name: "Branch from this message" }).first(), pad: 3, side: "bl" }, { at: (p) => p.locator("aside [role=log] button").filter({ hasText: "Does Google Pay" }), pad: 4, side: "bl" }, { at: button("Bring it back"), pad: 4 }, { at: button("Park it"), side: "tc", pad: 2 }, { at: button("Let it go"), side: "tr", pad: 2 }, { at: text("Letting it go", false), side: "bl", pad: 3 },
  ] },
  { name: "thread-merge", screen: "ThreadMerge", height: 1060, scale: 2, clip: ["aside[aria-label=Threads]"], clipPad: 10, marks: [
    { at: [button("Recap"), button("New session")], pad: 4, side: "tr" }, { at: "aside textarea", pad: 3, side: "tr" }, { at: (p) => p.getByText("stays open. When it comes back", { exact: false }), pad: 2, side: "tr" }, { at: text("Task #7 from this thread", false), pad: 4, side: "br" }, { at: button("Bring back the recap"), side: "bl", pad: 4 },
  ] },
  { name: "thread-back", screen: "ThreadBack", height: 980, scale: 2, clip: ["main[aria-label=Conversation]"], clipPad: 4, marks: [{ at: (p) => p.locator("main article").last(), pad: 6 }] },
  { name: "tasks-suggest", screen: "TasksChat", height: 1180, scale: 2, clip: [(p) => p.locator("main > div").first(), suggested], clipPad: 14, marks: [
    { at: up(text("List a customer's saved cards"), 1), pad: 5 }, { at: [add, skip], pad: 1, side: "br" }, { at: button("Show all of it"), pad: 4, side: "bl" }, { at: (p) => p.getByRole("button", { name: "Undo" }).locator("xpath=.."), pad: -1, side: "tr" }, { at: (p) => p.getByRole("link", { name: /suggestions to answer/ }), pad: 6, side: "br" },
  ] },
  { name: "tasks", screen: "Tasks", width: 1260, height: 1120, scale: 2, clip: ["main section[aria-label=Tasks]", "main aside"], clipPad: 14, clipTop: 72, clipBottom: 9, marks: [
    { at: '[data-tour-part="tasks-tab"]', pad: 3, side: "tr" }, { at: (p) => p.getByRole("listitem").nth(2), pad: -1, side: "bl" }, { at: (p) => p.getByRole("listitem").nth(5), pad: -1, side: "bl" }, { at: 'input[aria-label="Add a task"]', pad: 3, side: "bl" }, { at: "aside article", pad: 4, side: "tr" }, { at: [(p) => p.locator("aside section p").last(), button("Check the list against the conversation")], pad: 6, side: "br" }, { at: up(text("Builds"), 1), pad: 4, side: "tr" },
  ] },
  { name: "tasks-review", screen: "TasksReview", width: 1100, height: 1060, scale: 2, before: [nextTask, nextTask], clip: ["main", "aside"], clipPad: 8, marks: [
    { at: ["[data-task='8'] > div:nth-of-type(1)", "[data-task='8'] > div:nth-of-type(2)"], pad: 10 }, { at: button("Not this time, leave #8 out of this build"), pad: 2, side: "br" }, { at: button("Next task", false), pad: 4, side: "tc" }, { at: button("Confirm these", false), pad: 4, side: "tr" }, { at: up(text(/still to see/), 1), pad: -9, side: "br" }, { at: up(text("Not in this build"), 1), pad: 3, side: "br" },
  ] },
  { name: "handoff", screen: "TasksHandoff", width: 1190, height: 1060, scale: 2, clip: ["main", "aside"], clipPad: 8, marks: [
    { at: ["main section:first-of-type > div", "main section:first-of-type pre"], pad: 6, side: "tr" }, { at: [up(text("8 tasks"), 1), "main section:nth-of-type(2) pre > span:nth-child(5)"], pad: 3, side: "tr" }, { at: up(text("What starts"), 1), pad: -9, side: "br" }, { at: up(text("If anything here changes", false), 1), pad: 3, side: "br" }, { at: text("Start the build"), pad: 4, side: "tr" },
  ] },
  { name: "building", screen: "TasksBuild", height: 1080, before: [buildOnly], marks: [
    { at: button("Claude Code", false), side: "bl", pad: 2 }, { at: up(text("Run this command?"), 1), pad: 5, side: "tr" }, { at: 'section[aria-label="Workspace tabs"]', pad: -4, side: "tr" },
  ] },
  { name: "tasks-asked", screen: "TasksBuild", height: 1080, scale: 2, before: [buildOnly], clip: ['[aria-label="Workspace tabs"]'], clipPad: 12, marks: [
    { at: [text("Asked for 8 tasks", false), text("Goober can't see which ones", false)], pad: 7, side: "tr" }, { at: text("Mark done"), pad: 5, side: "br" }, { at: up(button("Undo", false), 1), pad: 5, side: "br" }, { at: up(text("Builds in this session"), 1), pad: 8, side: "tr" },
  ] },
  { name: "files", screen: "Files", height: 960, marks: [
    { at: '[aria-label="Workspace files"]', pad: -4, side: "tr" }, { at: (p) => p.locator(".plus").first(), pad: 5, side: "tr" }, { at: (p) => p.getByText("This will flash on a fast connection", { exact: false }).first(), pad: 12, side: "tr" }, { at: '[aria-label="Send to"]', pad: 4 }, { at: button("Send 2 comments", false), side: "bl", pad: 4 },
  ] },
  { name: "new-project", screen: "NewProject", height: 900, marks: [
    { at: '[aria-label="Work in"]', pad: 4 }, { at: label("Repository"), pad: 4 }, { at: [label("Project name"), label("Channel")], pad: 4 }, { at: label("Start from"), pad: 4 }, { at: up(text("Set up the new copy"), 3), pad: 4, side: "tr" }, { at: '[aria-label="What Goober will make"]', pad: 4, side: "tr" },
  ] },
  { name: "project-settings", screen: "ProjectSettings", height: 1230, scale: 2, clip: ["main > div"], clipPad: 28, marks: [
    { at: [label("Name"), label("Channel"), text("The branch and folder keep their names.")], pad: 6 }, { at: ["[role=group][aria-label=Colour]", "[role=group][aria-label=Icon]"], pad: 8 }, { at: label("Coding tool"), pad: 6 }, { at: up(text("Workspace setup"), 2), pad: 3 }, { at: [text("Margo and Finch come from", false), button("Add agent", false)], pad: 6, side: "tr" }, { at: up(text("Let agents suggest tasks"), 2), pad: 3 }, { at: text("Move to the Trash"), pad: 4 },
  ] },
  { name: "trash", screen: "WorkspaceTrash", height: 860, clip: ["[role=dialog]"], clipPad: 20 },
  { name: "agents", screen: "Team", height: 920, marks: [
    { at: button("New agent", false), side: "bl" }, { at: label("Name"), pad: 3 }, { at: label("Handle"), pad: 3, side: "tr" }, { at: [label("Provider"), label("Model")], pad: 3 }, { at: label("Personality"), pad: 3 }, { at: '[aria-label="Channels"]', pad: 3 },
  ] },
  { name: "search", screen: "SearchSession", height: 900, clip: ["[role=dialog]"], clipPad: 28, marks: [
    { at: "[role=combobox]", pad: 8 }, { at: '[aria-label="Show only"]', pad: -4, side: "tr" }, { at: (p) => p.locator("[role=option]").first(), pad: 2 }, { at: '[aria-label="Preview"]', pad: -4, side: "tr" }, { at: (p) => p.getByText("Ask Goober about", { exact: false }).locator("xpath=.."), pad: -3, side: "bl" },
  ] },
  { name: "search-setting", screen: "SearchLook", height: 900, clip: ["[role=dialog]"], clipPad: 28 },
  { name: "assistant-card", screen: "AssistantReply", height: 980, clip: [".ask"], clipPad: 26, clipTop: 78, marks: [
    { at: (p) => p.locator(".ask svg").first(), pad: 2, side: "tr" }, { at: (p) => p.locator(".ask ol"), pad: 4, side: "tr" }, { at: "[role=radiogroup]", pad: 4, side: "tr" }, { at: ".ask textarea", pad: 3, side: "tr" }, { at: (p) => p.locator(".ask").getByRole("button", { name: "Send", exact: true }).first(), pad: 4, side: "bl" },
  ] },
  { name: "assistant-settings", screen: "SettingsAssistant", height: 1120, clip: ["main > div"], clipPad: 28 },
  { name: "appearance", screen: "SettingsLook", height: 1390, clip: ["main > div"], clipPad: 28, marks: [
    { at: '[aria-label="Preview"]', pad: 4 }, { at: up(text("Colours"), 1), pad: 8 }, { at: up(text("Text"), 1), pad: 8 }, { at: up(text("Layout"), 1), pad: 8 }, { at: '[aria-label="Home picture"]', pad: 8 }, { at: button("Back to the standard look"), pad: 4 },
  ] },
  { name: "keys", screen: "SettingsKeys", height: 720, before: [dropRows("Linear")], clip: ["main > div"], clipPad: 28 },
  { name: "connect", screen: "SettingsConnect", height: 1050, clip: ["main > div"], clipPad: 28, marks: [
    { at: "[role=switch]", pad: 5, side: "tr" }, { at: "[role=alert]", pad: 3, side: "tr" }, { at: "main ol", pad: 6, side: "tr" }, { at: up(text("Connected"), 1), pad: 8, side: "tr" },
  ] },
  { name: "channel", screen: "ChannelSettings", height: 980, clip: ["main > div"], clipPad: 28 },
];
