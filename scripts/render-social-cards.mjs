import sharp from "sharp"
import { fileURLToPath } from "node:url"
import { mkdir } from "node:fs/promises"

const cards = [
  ["home", "LABORATORIO DIGITAL", "PapiGECode", "Construyendo con código.", "01"],
  ["projects", "CATÁLOGO DE PROYECTOS", "Proyectos", "Del repositorio al producto.", "02"],
  ["workbench", "MESA DE DESARROLLO", "Workbench", "Código en movimiento.", "03"],
  ["blog", "NOTAS DE DESARROLLO", "Bitácora", "Ideas, decisiones y aprendizajes.", "04"],
  ["introduction", "PERFIL ABIERTO", "Pablo Schefer", "Código y comunidades.", "05"],
]
const dir = new URL("../public/social/", import.meta.url)
await mkdir(dir, { recursive: true })
for (const [slug, label, title, subtitle, number] of cards) {
  const ticks = Array.from({ length: 60 }, (_, i) =>
    '<path d="M920 ' + (i % 5 === 0 ? 109 : 115) + 'v' + (i % 5 === 0 ? 12 : 5) + '" transform="rotate(' + i * 6 + ' 920 315)" opacity="' + (i % 5 === 0 ? .8 : .3) + '"/>'
  ).join("")
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="background" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#05080e"/><stop offset="1" stop-color="#071a23"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="#13f0ef" stop-opacity=".21"/><stop offset="1" stop-color="#13f0ef" stop-opacity="0"/></radialGradient>
    <linearGradient id="mark" x2="1" y2="1"><stop stop-color="#dcffff"/><stop offset=".48" stop-color="#75fdf4"/><stop offset="1" stop-color="#13b6ca"/></linearGradient>
    <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#88edf5" stroke-opacity=".085"/></pattern>
    <clipPath id="frame"><rect x="28" y="28" width="1144" height="574" rx="26"/></clipPath>
  </defs>
  <rect width="1200" height="630" fill="#030609"/>
  <g clip-path="url(#frame)">
    <rect x="28" y="28" width="1144" height="574" fill="url(#background)"/>
    <rect x="665" y="28" width="507" height="574" fill="url(#grid)"/>
    <ellipse cx="929" cy="315" rx="301" ry="288" fill="url(#glow)"/>
    <path d="M665 29v572M29 115h1142M29 521h1142" stroke="#23414b" fill="none"/>
    <g fill="none" stroke="#45818b">
      ${ticks}
      <circle cx="920" cy="315" r="180" opacity=".52"/>
      <circle cx="920" cy="315" r="149" opacity=".47" stroke-dasharray="2 7"/>
      <circle cx="920" cy="315" r="111" opacity=".42"/>
      <path d="M920 129v37m0 298v37M735 315h36m298 0h36"/>
    </g>
    <path d="M764 225a180 180 0 0 1 152-90m159 270a180 180 0 0 1-152 90" fill="none" stroke="#56f5ed" stroke-opacity=".8" stroke-width="2"/>
    <circle cx="764" cy="225" r="4" fill="#64fff3"/><circle cx="1075" cy="405" r="4" fill="#64fff3"/>
    <path d="M833 270l-44 45 44 45m174-90 44 45-44 45M944 255l-48 120" stroke="url(#mark)" fill="none" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
    <g font-family="Consolas, monospace">
      <circle cx="79" cy="74" r="5" fill="#61f7ec"/>
      <text x="98" y="81" fill="#95ecec" font-size="17" font-weight="700" letter-spacing="3">PAPIGECODE / WEB LAB</text>
      <text x="1124" y="81" text-anchor="end" fill="#9db0bc" font-size="15" letter-spacing="3">INDEX / ${number}</text>
      <text x="77" y="237" fill="#70f5e9" font-size="20" font-weight="700" letter-spacing="3">${label}</text>
      <text x="77" y="568" fill="#b9ced8" font-size="19" letter-spacing="1.5">PAPIGEGAMER.COM</text>
      <text x="1124" y="568" text-anchor="end" fill="#99b4bf" font-size="15" letter-spacing="3">BUILD / WEB</text>
    </g>
    <text x="73" y="337" fill="#f3fbff" font-family="Arial, sans-serif" font-size="${title.length > 11 ? 71 : 84}" font-weight="700" letter-spacing="-4">${title}</text>
    <text x="78" y="395" fill="#b3c9d6" font-family="Arial, sans-serif" font-size="30">${subtitle}</text>
    <path d="M78 454h47m8 0h10m8 0h5" stroke="#54f4e9" stroke-width="3" stroke-linecap="round"/>
  </g>
  <rect x="28.5" y="28.5" width="1143" height="573" rx="25.5" fill="none" stroke="#36535d"/>
  </svg>`
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL(slug + "-v1.png", dir)))
}
