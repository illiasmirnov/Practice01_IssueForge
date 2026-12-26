// Isolated model of layer construction. Does not execute the Figma runtime.
const fs = require("fs"),
  path = require("path");
process.chdir(path.join(__dirname, "../Figma"));
let seq = 0;
class Layer {
  constructor() {
    this.children = [];
    this.id = String(++seq);
  }
  appendChild(n) {
    this.children.push(n);
  }
  resize(w, h) {
    this.width = w;
    this.height = h;
  }
  createInstance() {
    const n = Object.assign(new Layer(), this);
    n.children = this.children.map((c) => ({ ...c }));
    return n;
  }
  async setReactionsAsync(r) {
    this.action = r[0].actions[0];
  }
}
const page = new Layer();
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const files = (frame) => frame.name.replaceAll(" ", "_") + ".svg";
let links = [];
function svg(n, parent, index) {
  const shade = Math.round(n.fills[0].color.r * 255);
  const fill = "rgb(" + [shade, shade, shade].join(",") + ")";
  const auto = parent && parent.layoutMode === "VERTICAL";
  const x = parent ? (auto ? 20 : n.x) : 0,
    y = parent ? (auto ? 20 + index * 38 : n.y) : 0;
  if (n.action) {
    const dest = page.children.find((f) => f.id === n.action.destinationId);
    if (n.action.type === "NODE" && !dest) throw Error("Broken link");
    links.push(
      [
        parent.name,
        n.name,
        n.action.navigation || n.action.type,
        dest ? dest.name : "-",
      ].join(" | "),
    );
  }
  if (n.characters !== undefined)
    return `<text x="${x}" y="${y + n.fontSize}" fill="${fill}" font-family="Inter,Arial,sans-serif" font-size="${n.fontSize}" font-weight="${n.fontName.style === "Bold" ? 700 : 400}">${esc(n.characters)}</text>`;
  return `<g transform="translate(${x} ${y})"><rect width="${n.width}" height="${n.height}" rx="${n.cornerRadius || 0}" fill="${fill}"/>${n.children.map((c, i) => svg(c, n, i)).join("")}</g>`;
}
global.figma = {
  currentPage: page,
  createFrame: () => new Layer(),
  createText: () => new Layer(),
  createComponent: () => new Layer(),
  loadFontAsync: async () => {},
  viewport: { scrollAndZoomIntoView() {} },
  closePlugin(msg) {
    if (!msg.includes("frames /")) {
      console.error(msg);
      process.exitCode = 1;
      return;
    }
    console.log(msg);
    fs.mkdirSync("SVG", { recursive: true });
    for (const f of page.children.filter((n) => n.y >= 0)) {
      fs.writeFileSync(
        "SVG/" + files(f),
        `<svg xmlns="http://www.w3.org/2000/svg" width="${f.width}" height="${f.height}">${svg(f)}</svg>`,
      );
    }
    fs.writeFileSync("Connections.txt", links.join("\n"));
    const check = (from, to) =>
      links.some((l) => l.startsWith(from + " |") && l.endsWith(" | " + to));
    for (const pair of [
      ["S-02-A", "S-02-B"],
      ["S-02-B", "S-02-A"],
      ["S-02-A", "M-01"],
      ["M-01", "S-03 ISS-009"],
      ["S-02-B", "S-03 ISS-003"],
      ["S-02-A Created", "S-02-B Created"],
      ["S-02-B Created", "S-02-A Created"],
    ]) {
      if (!check(...pair)) {
        console.error("Missing", pair);
        process.exitCode = 1;
      }
    }
  },
};
require("../Figma/code.js");
