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
  return seed.map(([title, description, s, p, a], i) =>
    Object.assign(
      issue(
        i + 1,
        title,
        description,
        people[(i + 1) % 3],
        "2026-12-20 10:0" + i,
      ),
      {
        status: Object.keys(routes)[s],
        priority: levels[p] || null,
        assignee: people[a] || null,
      },
    ),
  );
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
// Native grayscale frames. Work only in an empty Design page.
async function build() {
  const page = figma.currentPage;
  if (page.children.length) throw Error("Select an empty page first.");
  const font = (style) => ({ family: "Inter", style });
  for (const style of ["Regular", "Bold"])
    await figma.loadFontAsync(font(style));
  const frames = {},
    links = [],
    data = dataset();
  const paint = (v) => [{ type: "SOLID", color: { r: v, g: v, b: v } }];
  function box(p, name, x, y, w, h, bg = 1, component = false) {
    const n = component ? figma.createComponent() : figma.createFrame();
    p.appendChild(n);
    n.name = name;
    n.resize(w, h);
    n.x = x;
    n.y = y;
    n.fills = paint(bg);
    return n;
  }
  function label(p, value, x, y, size = 16, bold = false, color = 0.12) {
    const n = figma.createText();
    p.appendChild(n);
    n.fontName = font(bold ? "Bold" : "Regular");
    n.fontSize = size;
    n.characters = value;
    n.name = value;
    n.fills = paint(color);
    n.x = x;
    n.y = y;
    return n;
  }
  let position = 0;
  function screen(name, w = 1120, h = 820) {
    const p = box(
      page,
      name,
      (position % 4) * 1210,
      Math.floor(position / 4) * 910,
      w,
      h,
      0.94,
    );
    position++;
    frames[name] = p;
    return p;
  }
  const applyMaster = box(
    page,
    "Components / Apply disabled",
    1100,
    -200,
    110,
    44,
    0.88,
    true,
  );
  applyMaster.cornerRadius = 6;
  label(applyMaster, "Apply", 14, 12, 15, true, 0.36);
  function button(p, name, x, y, w, active = true, action = "", to = "") {
    if (name === "Apply" && !active) {
      const instance = applyMaster.createInstance();
      p.appendChild(instance);
      instance.x = x;
      instance.y = y;
      return instance;
    }
    const n = box(p, name, x, y, w, 44, active ? 0.18 : 0.88);
    n.cornerRadius = 6;
    label(n, name, 14, 12, 15, true, active ? 1 : 0.36);
    if (action) links.push([n, action, to]);
    return n;
  }
  const A = "S-02-A",
    B = "S-02-B",
    C = "S-02-C";
  const origin = screen(A),
    focus = screen(B),
    zero = screen(C);
  const master = box(
    page,
    "Components / Issue row",
    0,
    -200,
    1032,
    60,
    1,
    true,
  );
  const cols = [18, 142, 598, 755, 888];
  const headers = ["ID", "Title", "Status", "Priority", "Assignee"];
  headers.forEach(
    (h, i) => (label(master, h, cols[i], 20, 15, i === 1).name = h),
  );
  function row(p, x, y) {
    const n = master.createInstance();
    p.appendChild(n);
    n.name = x.id;
    n.x = 44;
    n.y = y;
    const vals = [
      x.id,
      x.title,
      x.status,
      x.priority || "Not Set",
      x.assignee || "Unassigned",
    ];
    n.children.forEach((c, i) => (c.characters = vals[i]));
    links.push([
      n,
      "NAVIGATE",
      p.name === "S-02-A First" ? "S-03 New Empty" : "S-03 " + x.id,
    ]);
  }
  const newItem = issue(9, "New issue", "Steps", "Lead", "2026-12-26 14:00");
  function listFrame(p, items, tab, modal, allTarget = A, importantTarget = B) {
    label(p, "Issues List", 44, 38, 32, true);
    button(p, "Create Issue", 900, 34, 175, true, "OVERLAY", modal);
    button(
      p,
      "All Issues",
      44,
      109,
      135,
      tab !== B,
      tab === B ? "NAVIGATE" : "",
      allTarget,
    );
    button(
      p,
      "Important Issues",
      195,
      109,
      190,
      tab === B,
      tab === A ? "NAVIGATE" : "",
      importantTarget,
    );
    headers.forEach((h, i) => label(p, h, 44 + cols[i], 184, 15, true));
    items.forEach((x, i) => row(p, x, 220 + 63 * i));
    if (!items.length) label(p, "No issues yet", 483, 330, 20, true);
  }
  listFrame(origin, data, A, "M-01");
  listFrame(focus, data.filter(important), B, "M-01 Important");
  listFrame(zero, [], C, "M-01 Empty");
  listFrame(
    screen("S-02-A Created"),
    data.concat(newItem),
    A,
    "M-01",
    A,
    "S-02-B Created",
  );
  listFrame(
    screen("S-02-B Created"),
    data.filter(important),
    B,
    "M-01 Important",
    "S-02-A Created",
  );
  listFrame(screen("S-02-A First"), [newItem], C, "M-01 Empty");
  const boundary = screen("S-01", 600, 160);
  label(boundary, "Authentication entry — mechanism TBD", 40, 55, 22, true);
  function overlay(name, t, d, error, target) {
    const p = screen(name, 530, 470);
    label(p, "Create Issue", 32, 30, 26, true);
    label(p, "Title *", 32, 92, 16, true);
    label(box(p, "Title", 32, 120, 466, 46), t, 12, 12);
    label(p, "Description *", 32, 209, 16, true);
    label(box(p, "Description", 32, 236, 466, 100), d, 12, 12);
    if (error) label(p, error, 32, t ? 346 : 174, 15, true);
    button(p, "Cancel", 242, 396, 114, true, "CLOSE");
    button(p, "Create", 372, 396, 126, true, target ? "NAVIGATE" : "", target);
  }
  overlay("M-01", "New issue", "Steps", "", "S-03 ISS-009");
  overlay("M-01 Important", "New issue", "Steps", "", "S-03 New Important");
  overlay("M-01 Empty", "New issue", "Steps", "", "S-03 New Empty");
  overlay("M-01 Default", "", "", "", "");
  overlay("M-01 Missing Title", "", "Steps", "Title is required", "");
  overlay(
    "M-01 Missing Description",
    "New issue",
    "",
    "Description is required",
    "",
  );
  function detail(x, name, back, actor = "Lead", state = "") {
    const p = screen(name);
    button(
      p,
      "Return to Issues List",
      38,
      32,
      230,
      true,
      back === "BACK" ? "BACK" : "NAVIGATE",
      back,
    );
    label(p, x.id, 40, 112, 18, true);
    label(p, x.title, 40, 150, 28, true);
    label(
      p,
      "Author     " + x.author + "          Created at     " + x.time,
      40,
      204,
    );
    label(p, "Description", 40, 268, 18, true);
    label(p, x.description, 40, 308);
    ["assignee", "priority", "status"].forEach((k, i) => {
      const y = 256 + i * 134;
      const enabled = choices(x, k, actor).length > 0;
      label(p, ["Assignee", "Priority", "Status"][i], 732, y, 16, true);
      label(
        box(p, k, 732, y + 31, 212, 44, enabled ? 1 : 0.9),
        x[k] || (i ? "Not Set" : "Unassigned"),
        12,
        12,
        16,
        false,
        enabled ? 0.12 : 0.4,
      );
      button(p, "Apply", 954, y + 31, 110, false);
      label(
        p,
        enabled
          ? "Choose a new value to enable Apply"
          : i !== 2
            ? "Team lead only"
            : x.status === "Closed"
              ? "Closed is final"
              : !x.assignee
                ? "Assign someone first"
                : "Current assignee only",
        732,
        y + 86,
        14,
      );
    });
    label(p, "Comments", 40, 395, 23, true);
    if (state === "saved") {
      label(p, "Member A     2026-12-26 14:10", 40, 441, 15, true);
      label(p, "Verified in browser.", 40, 472);
    }
    label(p, "Comment", 40, 522, 16, true);
    const input = box(p, "Comment input", 40, 553, 600, 98);
    if (state === "error") label(input, "Verified in browser.", 12, 12);
    if (state === "error" || state === "validation")
      label(
        p,
        state === "error"
          ? "Comment could not be saved."
          : "Comment is required",
        40,
        662,
        16,
        true,
      );
    button(p, "Add Comment", 40, 709, 175);
  }
  data.forEach((x) => detail(x, "S-03 " + x.id, "BACK"));
  detail(newItem, "S-03 ISS-009", "S-02-A Created");
  detail(newItem, "S-03 New Important", "S-02-B Created");
  detail(newItem, "S-03 New Empty", "S-02-A First");
  for (const s of ["ready", "validation", "saved", "error"])
    detail(data[2], "S-03 Member A " + s, A, "Member A", s);
  const ref = screen("REF-01");
  label(ref, "Review notes   /   REF-01", 40, 40, 30, true);
  const notes = box(ref, "State reference", 40, 110, 1040, 656, 1);
  notes.layoutMode = "VERTICAL";
  notes.primaryAxisSizingMode = "FIXED";
  notes.counterAxisSizingMode = "FIXED";
  notes.paddingLeft = 20;
  notes.paddingTop = 20;
  notes.itemSpacing = 14;
  [
    "Actor · Issue · Status                  Assign        Priority        Change status",
    "Member B · ISS-003 · Resolved        No                 No                 No",
    "Member A · ISS-003 · Resolved        No                 No                 Yes",
    "Lead · ISS-003 · Resolved                 Yes                Yes                No",
    "Lead · ISS-007 · Resolved                 Yes                Yes                Yes",
    "All can view, create and comment. No assignee = no status change.",
    "Open → In Progress",
    "In Progress → Resolved",
    "Resolved → In Progress / Closed",
    "Closed → No transition",
    "Priority options: Low, Normal, High, Critical. Not Set means absent.",
    "Assignee options: Member A, Member B, Lead. Apply follows selection.",
    "Main flow: Lead. Start at S-02-A. Created issue and time are simulated.",
    "Examples outside the main flow show validation and comment results.",
    "US-01–08 · BR-08.1 · AC-07.4 · D-01–08",
  ].forEach((s, i) => {
    if (i > 4) label(notes, s, 20, 20 + 38 * i, 17, false);
    else {
      const r = box(notes, "Context " + i, 0, 0, 990, 24);
      s.split(/  +/).forEach((cell, j) =>
        label(r, cell, [0, 395, 565, 745][j], 0, 17, i === 0),
      );
    }
  });
  for (const [node, kind, target] of links) {
    if (target && kind === "NAVIGATE" && !frames[target]) throw Error(target);
    const action = ["CLOSE", "BACK"].includes(kind)
      ? { type: kind }
      : {
          type: "NODE",
          destinationId: frames[target].id,
          navigation: kind,
          transition: null,
        };
    await node.setReactionsAsync([
      { trigger: { type: "ON_CLICK" }, actions: [action] },
    ]);
  }
  figma.viewport.scrollAndZoomIntoView([origin]);
  figma.closePlugin(
    Object.keys(frames).length + " frames / " + links.length + " interactions",
  );
}
build().catch((e) => figma.closePlugin(String(e)));
