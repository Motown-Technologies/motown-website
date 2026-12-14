// Renders seo-audit/changelogs/<slug>.md to <slug>.pdf next to it.
// Handles the subset the changelogs use: "#"/"##" headings, "- " bullets, paragraphs.
//   node scripts/seo-changelog.mjs <slug>
import { readFile, writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const [slug] = process.argv.slice(2);
if (!slug) throw new Error("usage: node scripts/seo-changelog.mjs <slug>");
const src = `seo-audit/changelogs/${slug}.md`;
// Standard fonts are WinAnsi only: map curly quotes and dashes to ASCII.
const md = (await readFile(src, "utf8")).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-");

const pdf = await PDFDocument.create();
const regular = await pdf.embedFont(StandardFonts.Helvetica);
const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
const W = 612, H = 792, M = 56;
let page, y;
const newPage = () => { page = pdf.addPage([W, H]); y = H - M; };
newPage();

function write(text, { font = regular, size = 10.5, indent = 0, gap = 4, color = rgb(0.1, 0.1, 0.1) } = {}) {
    const lines = [];
    let line = "";
    for (const word of text.replace(/`/g, "").split(/\s+/)) {
        const next = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(next, size) > W - 2 * M - indent && line) { lines.push(line); line = word; }
        else line = next;
    }
    lines.push(line);
    for (const l of lines) {
        if (y < M + size) newPage();
        y -= size * 1.35;
        page.drawText(l, { x: M + indent, y, size, font, color });
    }
    y -= gap;
}

for (const raw of md.split("\n")) {
    const l = raw.trim();
    if (!l) continue;
    if (l.startsWith("## ")) { y -= 8; write(l.slice(3), { font: bold, size: 13, gap: 6 }); }
    else if (l.startsWith("# ")) write(l.slice(2), { font: bold, size: 18, gap: 10 });
    else if (l.startsWith("- ")) {
        if (y < M + 12) newPage();
        page.drawText("-", { x: M + 4, y: y - 10.5 * 1.35, size: 10.5, font: regular });
        write(l.slice(2), { indent: 16 });
    } else write(l);
}

const out = src.replace(/\.md$/, ".pdf");
await writeFile(out, await pdf.save());
console.log(out);
