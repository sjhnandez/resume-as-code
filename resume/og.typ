// Open Graph card (1200 x 630 px at 96 ppi) for link previews.
// Compiled by scripts/build-cv.sh from the same JSON as the site and PDFs.
// Matches the site's first screen. og-track.png is a still of src/track, drawn
// by createScene() at clock 1.19, while the stalled request changes lanes.
#let d = json("data/en.json")
#set page(width: 900pt, height: 472.5pt, margin: 0pt, background: image("og-track.png", width: 100%))
#set text(font: "Carlito", fill: rgb("#16163a"))

#place(top + left, dx: 52pt, dy: 58pt)[
  #set par(leading: 0.24em)
  #text(font: "Besley", weight: 800, size: 60pt, tracking: -1.5pt)[#{ let p = d.name.split(" "); p.first(); linebreak(); p.slice(1).join(" ") }]
  #v(-34pt)
  #text(size: 24pt, d.role)
]

#place(bottom + left, dx: 53pt, dy: -50pt, text(size: 18pt, d.meta.site.replace("https://", "")))
