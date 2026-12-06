import { readFile } from "node:fs/promises"
import assert from "node:assert/strict"
import sharp from "sharp"

const routes = ["index", "compartir", "projects", "workbench", "introduction", "blog", "notes", "blog/building-papigecode-portfolio"]
for (const route of routes) {
  const page = await readFile(new URL("../out/" + route + ".html", import.meta.url), "utf8")
  const head = page.split("</head>")[0]
  const tag = name => {
    const matches = [...head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"\/?\s*>/g)].filter(match => match[1] === name)
    assert.equal(matches.length, 1, route + ": " + name)
    return matches[0][2]
  }
  if (route === "compartir") assert.equal(tag("og:url"), "https://papigegamer.com/compartir")
  assert.ok(tag("og:title"))
  assert.ok(tag("og:description"))
  assert.equal(tag("og:locale"), "es_ES")
  assert.equal(tag("og:image:type"), "image/png")
  assert.equal(tag("twitter:card"), "summary_large_image")
  const image = new URL(tag("og:image"))
  assert.equal(image.origin, "https://papigegamer.com")
  assert.equal(tag("twitter:image"), image.href)
  const bytes = await readFile(new URL("../out" + image.pathname, import.meta.url))
  const metadata = await sharp(bytes).metadata()
  assert.equal(metadata.format, "png")
  assert.equal(metadata.width, Number(tag("og:image:width")))
  assert.equal(metadata.height, Number(tag("og:image:height")))
  assert.ok(bytes.length < 300_000)
  console.log(route, image.pathname, bytes.length + " bytes")
}
