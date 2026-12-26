"use strict";
const $ = (selector) => document.querySelector(selector);
const main = $("main"),
  modal = $("dialog"),
  form = $("form");
const query = new URLSearchParams(location.search);
const user = people[Number(query.get("actor") ?? 2)] || "Lead";
const issues = query.has("empty") ? [] : dataset();
let filtered = false;
const safe = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const now = () => new Date().toLocaleString("sv-SE").slice(0, 16);
const display = (x, key) =>
  x[key] || (key === "assignee" ? "Unassigned" : "Not Set");
if (["gray", "ref", "auth"].some((k) => query.has(k)))
  document.body.className = "gray";

function list() {
  document.title = "Issues List";
  const rows = filtered ? issues.filter(important) : issues;
  main.innerHTML = `
 <header><h1>Issues List</h1><button class="primary" id="new">Create Issue</button></header>
 <nav><button id="all" aria-pressed="${!filtered}">All Issues <b>${issues.length}</b></button>
 <button id="important" aria-pressed="${filtered}">Important Issues <b>${issues.filter(important).length}</b></button></nav>
 <section class="list"><table><thead><tr>${["ID", "Title", "Status", "Priority", "Assignee"].map((h) => "<th>" + h + "</th>").join("")}</tr></thead>
 <tbody>${rows
   .map(
     (
       x,
     ) => `<tr><td class="code">${x.id}</td><td><button class="title" id="${x.id}">${safe(x.title)}</button></td>
 <td><span class="badge state${Object.keys(routes).indexOf(x.status)}">${x.status}</span></td>
 <td><strong class="p${levels.indexOf(x.priority)}">${display(x, "priority")}</strong></td>
 <td>${display(x, "assignee")}</td></tr>`,
   )
   .join("")}</tbody></table>
 ${rows.length ? "" : '<p class="empty">' + (filtered ? "No important issues" : "No issues yet") + "</p>"}</section>`;
  for (const x of rows) $("#" + x.id).onclick = () => details(x);
  $("#all").onclick = () => {
    filtered = false;
    list();
  };
  $("#important").onclick = () => {
    filtered = true;
    list();
  };
  $("#new").onclick = () => {
    form.reset();
    form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
    modal.showModal();
  };
}
$("#cancel").onclick = () => modal.close();
form.onsubmit = (e) => {
  e.preventDefault();
  const title = form.elements.title.value.trim(),
    description = form.elements.description.value.trim();
  $("#titleError").textContent = title ? "" : "Title is required";
  $("#descriptionError").textContent = description
    ? ""
    : "Description is required";
  if (!title || !description) return;
  const x = issue(issues.length + 1, title, description, user, now());
  issues.push(x);
  modal.close();
  details(x);
};
function control(x, key) {
  const label = key[0].toUpperCase() + key.slice(1);
  const options = choices(x, key, user);
  const hint =
    key === "status"
      ? x.status === "Closed"
        ? "Closed is final."
        : !x.assignee
          ? "Assign someone first."
          : "Only the current assignee can change status."
      : "Only the team lead can change this.";
  return `<div class="field"><label for="${key}">${label}</label>
 <div class="line"><select id="${key}" ${options.length ? "" : "disabled"}>
 <option value="" disabled selected hidden>${display(x, key)}</option>
 ${options.map((v) => `<option>${v}</option>`).join("")}</select>
 <button aria-label="Apply ${key}" id="apply-${key}" disabled>Apply</button></div>
 ${options.length ? "" : '<div class="hint">' + hint + "</div>"}</div>`;
}
function details(x) {
  document.title = x.id;
  main.innerHTML = `<button id="back">← Return to Issues List</button>
 <div class="grid"><div><section><small>${x.id}</small><h1>${safe(x.title)}</h1>
 <p class="meta">Author　<strong>${x.author}</strong>　　 Created at　<strong>${x.time}</strong></p>
 <h3>Description</h3><div class="text">${safe(x.description)}</div></section>
 <section><h2>Comments</h2><div id="entries">${x.comments.map((c) => `<article><strong>${c.author}</strong>　<time>${c.time}</time><div class="text">${safe(c.text)}</div></article>`).join("")}</div>
 <label>Comment<textarea id="comment" rows="3" aria-describedby="saveError"></textarea></label>
 <div role="alert" class="error" id="saveError"></div><button class="primary" id="add">Add Comment</button></section></div>
 <section id="controls"></section></div>`;
  $("#back").onclick = list;
  function refresh() {
    const keys = ["assignee", "priority", "status"];
    $("#controls").innerHTML = keys.map((k) => control(x, k)).join("");
    for (const k of keys) {
      const select = $("#" + k),
        button = $("#apply-" + k);
      select.onchange = () =>
        (button.disabled = !select.value || select.value === x[k]);
      button.onclick = () => {
        if (applyChoice(x, k, select.value, user)) refresh();
      };
    }
  }
  refresh();
  $("#add").onclick = () => {
    const text = $("#comment").value.trim();
    if (!text || query.has("fail")) {
      $("#saveError").textContent = text
        ? "Comment could not be saved."
        : "Comment is required";
      return;
    }
    x.comments.push({ text, author: user, time: now() });
    details(x);
  };
}
if (query.has("auth"))
  main.innerHTML = "<section>Authentication entry — mechanism TBD</section>";
else if (query.has("ref"))
  main.innerHTML = `<h1>REF-01 · Interaction states</h1>
<section><h2>Permissions</h2><p>All three team members can view, create and comment.</p>
<table><tr><th>Actor / issue</th><th>Assignee</th><th>Priority</th><th>Status</th></tr>
${[
  [1, 2],
  [0, 2],
  [2, 2],
  [2, 6],
]
  .map(
    ([u, i]) =>
      `<tr><td>${people[u]} · ${issues[i].id} · Resolved</td>${["assignee", "priority", "status"].map((k) => "<td>" + (choices(issues[i], k, people[u]).length ? "Enabled" : "Disabled") + "</td>").join("")}</tr>`,
  )
  .join("")}</table>
<h3>Current assignee only</h3>
${Object.entries(routes)
  .map(
    ([s, t]) => "<p>" + s + " → " + (t.join(" / ") || "No transition") + "</p>",
  )
  .join("")}
<p>Unassigned → no status change. Priority options: Low, Normal, High, Critical.</p></section>`;
else if (issues[Number(query.get("issue")) - 1])
  details(issues[Number(query.get("issue")) - 1]);
else list();
