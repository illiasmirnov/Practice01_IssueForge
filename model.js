const people = ["Member A", "Member B", "Lead"];
const levels = ["Low", "Normal", "High", "Critical"];
const routes = {
  Open: ["In Progress"],
  "In Progress": ["Resolved"],
  Resolved: ["In Progress", "Closed"],
  Closed: [],
};
const seed = [
  [
    "Checkout fails after payment",
    "Payment succeeds but the order is missing from the account.",
    0,
    3,
    0,
  ],
  [
    "Export stops at 100 rows",
    "The CSV contains only the first page of records.",
    1,
    2,
    1,
  ],
  [
    "Login fails after password reset",
    "The new password is accepted only after restarting the browser.",
    2,
    2,
    0,
  ],
  [
    "Duplicate invoice emails",
    "A single order triggers two identical confirmation emails.",
    3,
    3,
    1,
  ],
  [
    "Profile picture looks blurry",
    "The preview uses the smallest thumbnail on high-density screens.",
    0,
    1,
  ],
  [
    "Address form loses focus",
    "Typing the postal code moves focus to the city field.",
    0,
  ],
  [
    "Session expires during upload",
    "Uploading a large file signs the user out before completion.",
    2,
    3,
    2,
  ],
  [
    "Footer links overlap",
    "The policy links overlap at narrow window widths.",
    1,
    0,
    0,
  ],
];
function issue(n, title, description, author, time) {
  return {
    id: "ISS-" + String(n).padStart(3, "0"),
    title,
    description,
    author,
    time,
    status: "Open",
    priority: null,
    assignee: null,
    comments: [],
  };
}
function dataset() {
  return seed.map(([title, description, s, p, a], i) => ({
    ...issue(
      i + 1,
      title,
      description,
      people[(i + 1) % 3],
      "2026-12-20 10:0" + i,
    ),
    status: Object.keys(routes)[s],
    priority: levels[p] || null,
    assignee: people[a] || null,
  }));
}
function important(x) {
  return ["High", "Critical"].includes(x.priority) && x.status !== "Closed";
}
function choices(x, key, user) {
  if (!people.includes(user)) return [];
  if (key === "status") return x.assignee === user ? routes[x.status] : [];
  if (user !== "Lead") return [];
  return key === "priority" ? levels : key === "assignee" ? people : [];
}
function applyChoice(x, key, value, user) {
  if (!choices(x, key, user).includes(value) || value === x[key]) return false;
  x[key] = value;
  return true;
}
