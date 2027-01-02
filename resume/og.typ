// Open Graph card (1200 x 630 px at 96 ppi) for link previews.
// Compiled by scripts/build-cv.sh from the same JSON as the site and PDFs.
// It shows the site's header taken apart: the page, its outline and its code.
#let d = json("data/en.json")
#let (pool, shade, steel, signal, ink) = ("#a9d2e2", "#70aac5", "#a5113c", "#ffb31a", "#16163a").map(rgb)

#set page(width: 900pt, height: 472.5pt, margin: 0pt)
#set text(font: "Carlito", size: 27pt, fill: ink)
#set par(leading: 0pt, spacing: 0pt)

#let (first, ..rest) = d.name.split(" ")
#let last = rest.join(sym.space.nobreak)

// Typst only smooths the slanted edges of shapes that have a corner radius.
#let smooth = 0.5pt

// One sheet, tipped back and turned the way src/lib/sheets.ts does it.
#let sheet(level, paper, name, role, button, address) = place(center + horizon, dy: level * 98pt, scale(
  x: 74%,
  y: 74% * calc.cos(60deg),
  rotate(-20deg, block(width: 900pt, height: 400pt, fill: paper, radius: smooth, inset: (x: 46pt, y: 40pt), {
    set align(top + left)
    for line in name { block(height: 102pt, line) }
    v(16pt)
    role
    place(bottom + left, button)
    place(bottom + right, address)
  })),
))

#let display = text.with(font: "Besley", weight: 800, size: 107pt, tracking: -2.7pt)
#let address = d.meta.site.replace("https://", "")

// Code
#let code = text.with(font: "DejaVu Sans Mono", size: 22pt, fill: white)
#let mark = text.with(fill: pool)
#let tag(name, body) = code(mark("<" + name + ">") + body + mark("</" + name + ">"))
#let big(body) = { v(14pt); code(weight: 700, size: 74pt, tracking: -2.2pt, body) }
#let cursor = box(width: 38pt, height: 72pt, baseline: 11pt, radius: smooth, fill: signal)
#sheet(1, ink, (big(mark("<h1>") + first), big(last + mark("</h1>") + h(10pt) + cursor)),
  tag("p", d.role), tag("a", "Download CV"), tag("a", address))

// Outline
#let line = 2.5pt + white
#let outline(body) = { place(display(stroke: 7pt + white, body)); display(fill: shade, body) }
#let empty(body) = box(radius: 2pt, stroke: line, hide(body))
#sheet(0, shade, (outline(first), outline(last)),
  empty(d.role), box(width: 190pt, height: 50pt, radius: 25pt, stroke: line), empty(address))

// Page
#sheet(-1, pool, (display(first), display(last)),
  d.role, box(width: 190pt, height: 50pt, radius: 25pt, fill: steel, align(center + horizon, text(size: 23pt, fill: white)[Download CV])), address)
