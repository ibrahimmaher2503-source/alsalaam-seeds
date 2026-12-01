import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const VARIETIES = [
  {
    name: 'MELISSA',
    category: 'Cucumber (Winter)',
    breeder: 'Ad Rossen Seeds',
    season: 'Winter',
    method: 'Greenhouse',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'Ccu, CMV',
    summary:
      'Winter greenhouse cucumber, semi-multi (1-2 fruits/node), straight 15-16 cm glossy ribbed dark-green fruits, early production and long shelf life.',
  },
  {
    name: 'PS 01',
    category: 'Cucumber (Winter)',
    breeder: 'PS Pride Seeds',
    season: 'Winter',
    method: 'Greenhouse',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'PM, SCAB, CMV, CVYV',
    summary:
      'Cold-tolerant winter greenhouse cucumber with 1-2 fruits/node on main stem and 2-3 on laterals, ribbed dark-green skin, and 6-month harvest cycle.',
  },
  {
    name: 'TATYANA',
    category: 'Cucumber (Spiny)',
    breeder: 'Ad Rossen Seeds',
    season: 'Winter',
    method: 'Greenhouse',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'Ccu, CMV, PM',
    summary:
      'Greenhouse spiny cucumber with multi-fruited nodes, medium internodes, short lateral shoots, and crisp 4-5 cm dark-green fruits.',
  },
  {
    name: 'PS 106',
    category: 'Cucumber (Summer)',
    breeder: 'PS Pride Seeds',
    season: 'Summer',
    method: 'Greenhouse',
    yield: 'Very High',
    shelfLife: 'Long',
    resistance: 'PM, CMV, ZYMV, CVYV, CYSDV',
    summary:
      'Strong blue-leaf summer greenhouse cucumber with reliable heat fruit set, self-pruning laterals, and glossy dark-green 15-17 cm ribbed fruits.',
  },
  {
    name: 'DREW',
    category: 'Zucchini',
    breeder: 'PS Pride Seeds',
    season: 'All Season',
    method: 'Open Field',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'ZYMV, WMV, PM',
    summary:
      'Upright high-yielding zucchini adapted for open fields, greenhouses, and tunnels, maintaining stable green color under high temperatures.',
  },
  {
    name: 'NICOLE',
    category: 'Charleston Pepper',
    breeder: 'Ad Rossen Seeds',
    season: 'All Season',
    method: 'Tunnel',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'TMV, TSWV',
    summary:
      'Sweet Charleston pepper for open fields and tunnels with very vigorous plants, tender light-green 19-21 cm fruits, and long shelf life.',
  },
  {
    name: 'PS 920',
    category: 'Stuffing Pepper',
    breeder: 'PS Pride Seeds',
    season: 'All Season',
    method: 'Open Field',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'TMV, TOMV',
    summary:
      'Early 60-day spring/autumn green stuffing pepper (7 x 5 cm thin skin) with strong set on main stem and laterals even in cool weather.',
  },
  {
    name: 'BEYONSE',
    category: 'Chili Pepper',
    breeder: 'PS Pride Seeds',
    season: 'All Season',
    method: 'Greenhouse',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'TMV, TSWV',
    summary:
      'Prolific hot chili pepper hybrid producing slender 14-16 cm glossy green fruits with thick walls, balanced pungency, and continuous set.',
  },
  {
    name: 'PS 435',
    category: 'Spring / Autumn Tomato',
    breeder: 'PS Pride Seeds',
    season: 'All Season',
    method: 'Open Field',
    yield: 'Very High',
    shelfLife: 'Long',
    resistance: 'ToMV, TYLCV, F1, F2, N',
    summary:
      'Determinate 75-day spring/autumn plum tomato with short internodes, good leaf cover, and firm dark-red 120-140 g fruits.',
  },
  {
    name: 'PS 055',
    category: 'Summer Heat-Set Tomato',
    breeder: 'PS Pride Seeds',
    season: 'Summer',
    method: 'Open Field',
    yield: 'Very High',
    shelfLife: 'Long',
    resistance: 'ToMV, V, TYLCV, F1, F2, N',
    summary:
      'Early 65-day summer heat-setting determinate plum tomato with dense sun-protective foliage, high dry matter, and firm 120-140 g dark-red fruits.',
  },
  {
    name: 'PS 419',
    category: 'Galia Cantaloupe',
    breeder: 'PS Pride Seeds',
    season: 'Winter',
    method: 'Tunnel',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'MNSV, PM, F0, F1',
    summary:
      'Export-grade Galia melon yielding 6-8 uniform netted 1.5-2 kg round fruits per plant with sweet flesh, tight cavity, and long shelf life.',
  },
  {
    name: 'PS 401',
    category: 'Ananas Melon',
    breeder: 'PS Pride Seeds',
    season: 'Summer',
    method: 'Open Field',
    yield: 'High',
    shelfLife: 'Long',
    resistance: 'PM, F0, F1, F2',
    summary:
      'Early 65-day export Ananas melon producing dense-netted 2.5-3.5 kg fruits with thick sweet flesh, tight seed cavity, and long shelf life.',
  },
];

function wrapText(text, font, fontSize, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function main() {
  const pdf = await PDFDocument.create();
  pdf.setTitle('Al-Salam International — Vegetable Seeds Catalogue 2026');
  pdf.setAuthor('Al-Salam International for Development & Agricultural Investments');

  const serif = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const sans = await pdf.embedFont(StandardFonts.Helvetica);
  const sansBold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const forest = rgb(0.063, 0.196, 0.118);
  const deepForest = rgb(0.043, 0.141, 0.082);
  const gold = rgb(0.875, 0.757, 0.471);
  const cream = rgb(0.969, 0.965, 0.941);
  const stone = rgb(0.937, 0.925, 0.89);
  const ink = rgb(0.067, 0.165, 0.106);
  const muted = rgb(0.29, 0.35, 0.31);
  const white = rgb(0.98, 0.98, 0.96);

  const cover = pdf.addPage([595.28, 841.89]);
  cover.drawRectangle({ x: 0, y: 0, width: 595.28, height: 841.89, color: cream });
  cover.drawRectangle({ x: 0, y: 510, width: 595.28, height: 332, color: forest });
  cover.drawRectangle({ x: 0, y: 504, width: 595.28, height: 6, color: gold });

  cover.drawText('AL-SALAM INTERNATIONAL', {
    x: 48,
    y: 780,
    size: 11,
    font: sansBold,
    color: gold,
  });
  cover.drawText('For Development & Agricultural Investments', {
    x: 48,
    y: 763,
    size: 9.5,
    font: sans,
    color: rgb(0.82, 0.88, 0.84),
  });

  cover.drawText('High-Performance', { x: 48, y: 678, size: 38, font: serif, color: white });
  cover.drawText('Vegetable Seeds', { x: 48, y: 634, size: 38, font: serif, color: white });
  cover.drawText('2026 Commercial Variety Catalogue', {
    x: 48,
    y: 595,
    size: 14,
    font: sansBold,
    color: gold,
  });
  cover.drawText(
    'Selected hybrid varieties for higher yields, disease resistance, wide adaptability, and long shelf life.',
    { x: 48, y: 554, size: 11, font: sans, color: rgb(0.85, 0.9, 0.87), maxWidth: 490 },
  );

  cover.drawText('Key Performance Pillars', {
    x: 48,
    y: 455,
    size: 18,
    font: serif,
    color: ink,
  });

  const pillars = [
    ['High Yield & Early Production', 'Rapid fruit set and strong lateral branching for earlier market entry.'],
    ['Disease Resistance', 'Targeted genetic protection against Ccu, CMV, CVYV, TYLCV, ZYMV, MNSV & PM.'],
    ['Wide Adaptability', 'Validated across winter greenhouses, spring tunnels, and open fields.'],
    ['Long Shelf Life', 'Firm fruit structure and gloss retention suited for local & export supply chains.'],
  ];

  pillars.forEach(([title, desc], idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 48 + col * 256;
    const by = 342 - row * 102;
    cover.drawRectangle({ x: bx, y: by, width: 242, height: 86, color: stone });
    cover.drawRectangle({ x: bx, y: by + 83, width: 242, height: 3, color: forest });
    cover.drawText(title, { x: bx + 14, y: by + 62, size: 11, font: sansBold, color: ink });
    const lines = wrapText(desc, sans, 9.2, 214);
    lines.forEach((line, li) => {
      cover.drawText(line, { x: bx + 14, y: by + 44 - li * 13, size: 9.2, font: sans, color: muted });
    });
  });

  cover.drawRectangle({ x: 48, y: 64, width: 499, height: 115, color: deepForest });
  cover.drawText('Agronomy & Commercial Enquiries', {
    x: 68,
    y: 152,
    size: 13,
    font: serif,
    color: gold,
  });
  cover.drawText('Address: 14 Agricultural Investment Axis, Cairo-Alexandria Desert Road, Egypt', {
    x: 68,
    y: 128,
    size: 9.5,
    font: sans,
    color: white,
  });
  cover.drawText('Phone / WhatsApp: +20 100 000 4820    |    Email: info@alsalamseeds.com', {
    x: 68,
    y: 109,
    size: 9.5,
    font: sans,
    color: white,
  });
  cover.drawText('Breeder Partners: Ad Rossen Seeds  &  PS Pride Seeds', {
    x: 68,
    y: 86,
    size: 9.5,
    font: sansBold,
    color: gold,
  });

  for (let pageIdx = 0; pageIdx < 2; pageIdx++) {
    const page = pdf.addPage([595.28, 841.89]);
    page.drawRectangle({ x: 0, y: 0, width: 595.28, height: 841.89, color: cream });
    page.drawRectangle({ x: 0, y: 784, width: 595.28, height: 58, color: forest });
    page.drawRectangle({ x: 0, y: 781, width: 595.28, height: 3, color: gold });

    page.drawText('AL-SALAM SEEDS — VARIETY DIRECTORY', {
      x: 42,
      y: 808,
      size: 12,
      font: sansBold,
      color: white,
    });
    page.drawText(`Page ${pageIdx + 2} of 3`, {
      x: 500,
      y: 808,
      size: 9.5,
      font: sans,
      color: gold,
    });

    const slice = VARIETIES.slice(pageIdx * 6, pageIdx * 6 + 6);
    slice.forEach((v, i) => {
      const yTop = 754 - i * 118;
      page.drawRectangle({
        x: 42,
        y: yTop - 102,
        width: 511,
        height: 102,
        color: rgb(1, 1, 1),
        borderColor: rgb(0.88, 0.87, 0.83),
        borderWidth: 1,
      });
      page.drawRectangle({ x: 42, y: yTop - 102, width: 6, height: 102, color: forest });

      page.drawText(v.name, { x: 60, y: yTop - 22, size: 14, font: serif, color: ink });
      page.drawText(`${v.category}  •  ${v.breeder}`, {
        x: 60,
        y: yTop - 37,
        size: 9.5,
        font: sansBold,
        color: rgb(0.28, 0.53, 0.23),
      });

      const badgeText = `Resistance: ${v.resistance}`;
      const badgeW = sansBold.widthOfTextAtSize(badgeText, 8.5) + 16;
      page.drawRectangle({
        x: 538 - badgeW,
        y: yTop - 28,
        width: badgeW,
        height: 18,
        color: stone,
      });
      page.drawText(badgeText, {
        x: 546 - badgeW,
        y: yTop - 22,
        size: 8.5,
        font: sansBold,
        color: ink,
      });

      const meta = `Season: ${v.season}   |   Method: ${v.method}   |   Yield: ${v.yield}   |   Shelf Life: ${v.shelfLife}`;
      page.drawText(meta, { x: 60, y: yTop - 54, size: 8.8, font: sansBold, color: muted });

      const lines = wrapText(v.summary, sans, 9, 476);
      lines.forEach((line, li) => {
        page.drawText(line, { x: 60, y: yTop - 72 - li * 12, size: 9, font: sans, color: muted });
      });
    });
  }

  const outPath = path.resolve(process.cwd(), 'public', 'catalogues', 'Al-Salam-Seeds-Catalogue.pdf');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const bytes = await pdf.save();
  fs.writeFileSync(outPath, bytes);
  console.log(`Generated PDF catalogue (${bytes.length} bytes) at ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
