# AI image prompts — brand-exact replacements
Stock photos show the *dish*; these prompts produce Ermunai-specific shots (your pouch in frame).
Works with Midjourney / Ideogram / Firefly / Gemini. For product shots, upload a photo of the real pouch as a reference image so the label stays accurate — AI will not render your label text reliably on its own.

**Style suffix (append to every prompt):**
`warm natural window light, earthy palette of forest green, turmeric yellow and cream, rustic wooden or stone surface, brass and banana-leaf props, shallow depth of field, editorial food photography, 85mm, high detail --ar 1:1`

| Slot | Size | Prompt |
|---|---|---|
| Hero (heroSpread) | 1600×1600 | Overhead South Indian breakfast spread on banana leaf: millet adai, ragi dosa, idli with podi and gingelly oil, coconut chutney, sambar in brass bowl, a kraft-paper Ermunai pouch at the edge |
| Ready-to-Cook | 1200×900 | Crisp golden millet adai on cast-iron tawa, batter bowl and kraft pouch beside, steam rising |
| Idli Podis | 900×900 | Soft idlis dusted with dark curry-leaf podi, small brass bowl of podi with gingelly oil swirl |
| Soups | 900×900 | Bowl of vibrant moringa-leaf soup, pepper and cumin scattered, fresh drumstick leaves |
| Instant | 900×900 | Sprouted millet health-mix porridge in clay bowl, almonds and jaggery |
| Ready to Serve | 900×900 | Temple-style puliyodharai in a brass plate, roasted peanuts and curry leaves |
| Herbal | 900×900 | Dried yellow avaram flowers and herbal powder in wooden scoop, glass of golden herbal tea |
| Combos | 900×900 | Four kraft-paper pouches arranged in a jute basket with grains spilling out |
| Each product | 1000×1000 | "[product name] prepared and plated, with its kraft-paper pouch standing behind" |
| Story banner | 2000×1000 | Tamil Nadu farmer in millet field at golden hour, wide shot, space on left for text |
| Process 1–4 | 600×600 | (1) hands holding fresh millet heads (2) millets roasting in iron kadai (3) hands sealing kraft pouches (4) family breakfast at home |

Save files into `/images/` and point the keys in `assets/js/data.js` → `IMG` at them, e.g. `IMG.heroSpread = "images/hero.jpg"`.
