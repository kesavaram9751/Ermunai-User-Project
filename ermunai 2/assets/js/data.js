/* =========================================================
   PRODUCT CATALOG — edit this file to update the store.
   NOTE: Names, prices and pack sizes below are SAMPLE data.
   Replace with the live Ermunai catalogue before launch.
   c  = pouch window colour, c2 = grain/speck colour
   ========================================================= */
window.STORE = {
  brand: "Ermunai",
  phone: "+91 00000 00000",          // TODO: real number
  whatsapp: "910000000000",          // TODO: real WhatsApp number (no +)
  email: "hello@ermunaiorganicfarmfoods.com", // TODO: confirm
  address: "Chennai, Tamil Nadu, India",
  freeShipAt: 999,
  currency: "₹"
};

window.CATEGORIES = [
  { id:"ready-to-cook", name:"Ready-to-Cook Mixes", short:"Ready-to-Cook", desc:"Adai, dosa & more with native millets and pulses", icon:"pot", color:"#4f7d3a" },
  { id:"idli-podi",     name:"Idli Podis",           short:"Idli Podis",    desc:"Stone-ground podis for idli, dosa & rice",       icon:"bowl", color:"#b4472b" },
  { id:"soup",          name:"Instant Soup Mixes",   short:"Soup Mixes",    desc:"Warm, herb-rich bowls for busy evenings",          icon:"soup", color:"#c8862a" },
  { id:"instant",       name:"Instant Products",     short:"Instant",       desc:"Kanji, health mix & quick breakfast staples",     icon:"bolt", color:"#6b5b2a" },
  { id:"ready-to-serve",name:"Ready to Serve",       short:"Ready to Serve",desc:"Open, heat and enjoy traditional favourites",      icon:"plate", color:"#24503a" },
  { id:"herbal",        name:"Herbal Products",      short:"Herbal",        desc:"Traditional herbs & wellness powders",            icon:"leaf", color:"#3f6b45" },
  { id:"combo",         name:"Combo Offers",         short:"Combos",        desc:"Curated packs at better value",                    icon:"gift", color:"#e0a43a" }
];

window.PRODUCTS = [
  { id:"multi-millet-adai", name:"Multi Millet Adai Mix", ta:"சிறுதானிய அடை மாவு", cat:"ready-to-cook", price:149, mrp:175, size:"500 g", sizes:{"250 g":85,"500 g":149,"1 kg":279}, c:"#6f8f3a", c2:"#e6c36a", tag:"Bestseller", feat:true,
    desc:"A protein-rich blend of foxtail, little and kodo millets with four native pulses, red chillies and curry leaves. Just add water, rest 10 minutes and pour crisp, golden adais.",
    ing:["Foxtail millet","Little millet","Kodo millet","Toor dal","Chana dal","Urad dal","Red chilli","Curry leaves","Rock salt"],
    how:"Mix 1 cup with 1¼ cups water. Rest 10 minutes. Spread on a hot tawa, drizzle oil and cook both sides till crisp." },
  { id:"ragi-dosa", name:"Ragi Instant Dosa Mix", ta:"கேழ்வரகு தோசை மாவு", cat:"ready-to-cook", price:129, mrp:150, size:"500 g", sizes:{"500 g":129,"1 kg":239}, c:"#7a4a32", c2:"#c99a6b", feat:true,
    desc:"Finger millet dosa mix with urad dal and a hint of cumin — calcium-rich, crisp and ready in minutes.",
    ing:["Ragi (finger millet)","Urad dal","Rice flour","Cumin","Rock salt"], how:"Whisk 1 cup with 1 cup water and ¼ cup curd. Rest 15 minutes and make thin dosas." },
  { id:"kambu-koozh", name:"Kambu Koozh Mix", ta:"கம்பு கூழ் மாவு", cat:"instant", price:119, mrp:135, size:"400 g", sizes:{"400 g":119,"800 g":225}, c:"#9a8a55", c2:"#efe2b0", tag:"New",
    desc:"Pearl millet porridge mix in the traditional village style — cooling, filling and perfect for summer mornings.",
    ing:["Kambu (pearl millet)","Broken rice","Rock salt"], how:"Cook 3 tbsp in 2 cups water for 8 minutes. Cool, add buttermilk, shallots and enjoy." },
  { id:"karuppu-kavuni-puttu", name:"Karuppu Kavuni Puttu Mix", ta:"கருப்பு கவுனி புட்டு மாவு", cat:"ready-to-cook", price:189, mrp:220, size:"500 g", sizes:{"500 g":189}, c:"#3a2238", c2:"#8b5a85", feat:true,
    desc:"Heritage black rice, roasted and ground for soft, aromatic puttu. Naturally rich in antioxidants.",
    ing:["Karuppu kavuni rice","Rock salt"], how:"Sprinkle water to a crumbly texture, layer with coconut and steam 8–10 minutes." },
  { id:"paruppu-podi", name:"Paruppu Podi", ta:"பருப்பு பொடி", cat:"idli-podi", price:99, mrp:115, size:"200 g", sizes:{"100 g":55,"200 g":99}, c:"#d39b3c", c2:"#f7dc93", tag:"Bestseller", feat:true,
    desc:"Roasted toor and gram dal podi with garlic and pepper — mix with hot rice and ghee for an instant comfort meal.",
    ing:["Toor dal","Roasted gram","Pepper","Garlic","Cumin","Rock salt"], how:"Mix 2 tbsp with hot rice and a spoon of ghee or gingelly oil." },
  { id:"karuveppilai-podi", name:"Karuveppilai Idli Podi", ta:"கறிவேப்பிலை பொடி", cat:"idli-podi", price:95, mrp:110, size:"200 g", sizes:{"100 g":52,"200 g":95}, c:"#2f5a2c", c2:"#8fb36b", feat:true,
    desc:"Curry leaf podi slow-roasted with urad dal and red chillies. Iron-rich, aromatic and made for idli & dosa.",
    ing:["Curry leaves","Urad dal","Chana dal","Red chilli","Tamarind","Rock salt"], how:"Mix with gingelly oil and serve with idli or dosa." },
  { id:"ellu-podi", name:"Ellu (Sesame) Idli Podi", ta:"எள்ளு பொடி", cat:"idli-podi", price:110, mrp:125, size:"200 g", sizes:{"200 g":110}, c:"#3a3530", c2:"#d9d1c2", tag:"New",
    desc:"Black sesame and urad dal podi — nutty, warm and a traditional calcium booster.",
    ing:["Black sesame","Urad dal","Red chilli","Asafoetida","Rock salt"], how:"Serve with ghee on idli, dosa or hot rice." },
  { id:"murungai-soup", name:"Murungai Keerai Soup Mix", ta:"முருங்கை கீரை சூப்", cat:"soup", price:120, mrp:140, size:"100 g", sizes:{"100 g":120}, c:"#4d7a2e", c2:"#b7d38a", feat:true,
    desc:"Drumstick leaf soup mix with pepper, cumin and garlic — a nourishing bowl in 5 minutes.",
    ing:["Moringa leaves","Moong dal","Pepper","Cumin","Garlic","Rock salt"], how:"Whisk 2 tbsp in 1½ cups water and simmer 5 minutes." },
  { id:"mudakathan-soup", name:"Mudakathan Soup Mix", ta:"முடக்கத்தான் சூப்", cat:"soup", price:130, mrp:150, size:"100 g", sizes:{"100 g":130}, c:"#5d7a3a", c2:"#cfe0a0",
    desc:"Balloon vine herbal soup traditionally enjoyed for joint comfort, blended with pepper and shallots.",
    ing:["Mudakathan leaves","Pepper","Cumin","Shallot powder","Rock salt"], how:"Simmer 2 tbsp in 1½ cups water for 5 minutes." },
  { id:"thoothuvalai-soup", name:"Thoothuvalai Soup Mix", ta:"தூதுவளை சூப்", cat:"soup", price:130, mrp:150, size:"100 g", sizes:{"100 g":130}, c:"#3d6a50", c2:"#a9d0b4", tag:"New",
    desc:"A warming herbal soup with thoothuvalai, pepper and dry ginger — perfect for rainy evenings.",
    ing:["Thoothuvalai leaves","Dry ginger","Pepper","Cumin","Rock salt"], how:"Simmer 2 tbsp in 1½ cups water for 5 minutes." },
  { id:"sathu-maavu", name:"Sprouted Sathu Maavu", ta:"சத்து மாவு", cat:"instant", price:220, mrp:260, size:"500 g", sizes:{"500 g":220,"1 kg":420}, c:"#a5703c", c2:"#f0cf9c", tag:"Bestseller", feat:true,
    desc:"Sprouted health mix of 12 millets, pulses and nuts — a wholesome drink for kids and elders alike.",
    ing:["Ragi","Kambu","Cholam","Wheat","Green gram","Almonds","Cashew","Cardamom"], how:"Cook 2 tbsp in 1 cup milk or water for 5 minutes. Sweeten with jaggery." },
  { id:"millet-kanji", name:"Millet Kanji Mix", ta:"சிறுதானிய கஞ்சி", cat:"instant", price:135, mrp:150, size:"300 g", sizes:{"300 g":135}, c:"#8c7a4b", c2:"#e8dcae",
    desc:"Light, easy-to-digest kanji mix of little millet and moong — ready in 7 minutes.",
    ing:["Little millet","Moong dal","Fenugreek","Cumin","Rock salt"], how:"Cook 3 tbsp in 2 cups water. Add buttermilk or coconut milk." },
  { id:"puliyodharai", name:"Puliyodharai Paste", ta:"புளியோதரை", cat:"ready-to-serve", price:149, mrp:170, size:"200 g", sizes:{"200 g":149}, c:"#5a2e1e", c2:"#c47a4a", feat:true,
    desc:"Temple-style tamarind rice paste in gingelly oil. Mix with hot rice and serve.",
    ing:["Tamarind","Gingelly oil","Groundnut","Chana dal","Red chilli","Curry leaves","Jaggery"], how:"Mix 2 tbsp with 1 cup cooked rice." },
  { id:"vathakuzhambu", name:"Vathal Kuzhambu Paste", ta:"வத்தல் குழம்பு", cat:"ready-to-serve", price:159, mrp:180, size:"200 g", sizes:{"200 g":159}, c:"#6b2a1c", c2:"#d07a55",
    desc:"Tangy Chettinad-style kuzhambu with sundakkai vathal — dilute, boil and serve.",
    ing:["Tamarind","Sundakkai","Gingelly oil","Spices","Rock salt"], how:"Mix 3 tbsp with 1 cup water and boil for 3 minutes." },
  { id:"avarampoo", name:"Avarampoo Herbal Powder", ta:"ஆவாரம்பூ பொடி", cat:"herbal", price:110, mrp:130, size:"100 g", sizes:{"100 g":110}, c:"#c79a1e", c2:"#f5de7a",
    desc:"Sun-dried avaram flowers ground fine for a traditional herbal tea.",
    ing:["Avaram flower"], how:"Boil 1 tsp in 1 cup water for 3 minutes. Strain and sip." },
  { id:"nilavembu", name:"Nilavembu Kudineer", ta:"நிலவேம்பு குடிநீர்", cat:"herbal", price:90, mrp:100, size:"100 g", sizes:{"100 g":90}, c:"#3f5a2a", c2:"#9db86a",
    desc:"Classic Siddha blend of nine herbs, traditionally brewed as a decoction.",
    ing:["Nilavembu","Vettiver","Sandalwood","Dry ginger","Pepper","and more"], how:"Boil 1 tsp in 2 cups water till reduced to 1 cup." },
  { id:"breakfast-combo", name:"Heritage Breakfast Combo", ta:"காலை உணவு காம்போ", cat:"combo", price:449, mrp:540, size:"4 packs", sizes:{"4 packs":449}, c:"#1d3a2a", c2:"#e0a43a", tag:"Combo", feat:true,
    desc:"Adai mix, Ragi dosa mix, Paruppu podi and Karuveppilai podi — a week of wholesome breakfasts.",
    ing:["Multi Millet Adai Mix 500 g","Ragi Dosa Mix 500 g","Paruppu Podi 200 g","Karuveppilai Podi 200 g"], how:"See individual pack instructions." },
  { id:"soup-combo", name:"Herbal Soup Trio", ta:"சூப் காம்போ", cat:"combo", price:339, mrp:400, size:"3 × 100 g", sizes:{"3 × 100 g":339}, c:"#24503a", c2:"#a9bf8e", tag:"Combo",
    desc:"Murungai, Mudakathan and Thoothuvalai soup mixes — three evenings of warmth.",
    ing:["Murungai Keerai Soup 100 g","Mudakathan Soup 100 g","Thoothuvalai Soup 100 g"], how:"See individual pack instructions." }
];

/* =========================================================
   IMAGES — real photography (Unsplash License: free for
   commercial use). Swap any id/URL for your own product shots.
   To use a local file instead: IMG.key = "images/my-photo.jpg"
   ========================================================= */
window.IMG = {
  heroSpread:"1787024231387-edccb8c44700", dosaLeaf:"1694849789325-914b71ab4075", dosaTray:"1743517894265-c86ab035adef",
  dosa3:"1751560455942-f859f1215826", idliPodi:"1788621879512-0aefb7a774ff", idliLeaf:"1741376509047-66dae5df90f9",
  idliCoffee:"1741376509187-0b683c764294", soupGreen:"1626200419199-391ae4be7a41", soupGreen2:"1579812594878-7359f3ce543d",
  turmeric:"1768729340164-7d83fe18384d", spiceSpoons:"1641296834707-bbe46429d945", chili:"1547332226-395d746d139a",
  grains:"1574484272652-79d73e4a3992", porridgeBrown:"1574484292000-0dde0fb1b228", porridgePurple:"1543363364-98d2b51b47fb",
  oatmeal:"1702648982253-8b851013e81f", riceField:"1709412443558-2a83ec415748", farmerTN:"1695566371418-fd617877ab3a",
  farmerHarvest:"1530507629858-e4977d30e9e0", thali:"1742281257707-0c7f7e5ca9c6", curdRice:"1633383718081-22ac93e3db65",
  lemonRice:"1612183078948-11291ada6356", chamomile:"1636406519300-e37e44598da8", jars:"1509043183980-23be96ae4109",
  sesame:"1705026042359-2d5b761845f3"
};
/* Build an image URL from a key (Unsplash id) or a direct path/URL */
window.imgUrl = function(key, w){
  const v = IMG[key] || key;
  if(/^(https?:|\/|\.|images\/)/.test(v)) return v;
  return `https://images.unsplash.com/photo-${v}?auto=format&fit=crop&w=${w||800}&q=75`;
};

/* Product → photo (and optional crop focus) */
const PIMG = {
  "multi-millet-adai":["dosaTray","50% 50%"], "ragi-dosa":["dosa3"], "kambu-koozh":["porridgeBrown"],
  "karuppu-kavuni-puttu":["porridgePurple"], "paruppu-podi":["turmeric"], "karuveppilai-podi":["idliPodi"],
  "ellu-podi":["sesame"], "murungai-soup":["soupGreen"], "mudakathan-soup":["soupGreen2"],
  "thoothuvalai-soup":["soupGreen","30% 70%"], "sathu-maavu":["oatmeal"], "millet-kanji":["grains"],
  "puliyodharai":["lemonRice"], "vathakuzhambu":["thali","70% 50%"], "avarampoo":["chamomile"],
  "nilavembu":["spiceSpoons"], "breakfast-combo":["idliLeaf"], "soup-combo":["jars"]
};
PRODUCTS.forEach(p=>{ const m=PIMG[p.id]||["grains"]; p.img=m[0]; p.pos=m[1]||"50% 50%"; });

/* Category → photo */
const CIMG = { "ready-to-cook":"dosaLeaf", "idli-podi":"idliPodi", "soup":"soupGreen", "instant":"oatmeal",
  "ready-to-serve":"thali", "herbal":"chamomile", "combo":"jars" };
CATEGORIES.forEach(c=>c.img=CIMG[c.id]);
