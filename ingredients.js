// FrischFach — Zutatenkatalog, Synonyme & Normalisierung
window.FRISCHFACH_DATA = window.FRISCHFACH_DATA || {};

window.FRISCHFACH_DATA.LOCATIONS = {
  kuehlschrank: { id: 'kuehlschrank', label: 'Kühlschrank', icon: '🧊', short: 'Kühlschrank' },
  gefrierfach: { id: 'gefrierfach', label: 'Gefrierfach', icon: '❄️', short: 'Gefrierfach' },
  vorratskammer: { id: 'vorratskammer', label: 'Vorratskammer', icon: '🥫', short: 'Vorrat' },
  gewuerze: { id: 'gewuerze', label: 'Gewürze & Basics', icon: '🌿', short: 'Basics' }
};

window.FRISCHFACH_DATA.CATEGORIES = {
  gemuese: { id: 'gemuese', label: 'Gemüse & Obst', icon: '🥦' },
  milch: { id: 'milch', label: 'Milchprodukte & Eier', icon: '🧀' },
  protein: { id: 'protein', label: 'Fleisch, Fisch & Tofu', icon: '🍗' },
  vorrat: { id: 'vorrat', label: 'Pasta, Reis & Backwaren', icon: '🍝' },
  konserven: { id: 'konserven', label: 'Konserven & Soßen', icon: '🥫' },
  gewuerze: { id: 'gewuerze', label: 'Öle, Kräuter & Gewürze', icon: '🧂' },
  sonstiges: { id: 'sonstiges', label: 'Sonstiges', icon: '🛒' }
};

window.FRISCHFACH_DATA.UNITS = ['Stk', 'g', 'kg', 'ml', 'L', 'Packung', 'Dose', 'Bund', 'EL', 'TL', 'Zehen', 'Scheiben'];

// Kuratierter Katalog mit Standard-Lagerort, Kategorie, Einheit & Such-Aliasen
window.FRISCHFACH_DATA.CATALOG = [
  // Milchprodukte & Eier
  { key: 'eier', name: 'Eier', icon: '🥚', location: 'kuehlschrank', category: 'milch', defaultQty: 6, unit: 'Stk', aliases: ['ei', 'eier', 'bio-eier', 'hühnereier'] },
  { key: 'milch', name: 'Milch', icon: '🥛', location: 'kuehlschrank', category: 'milch', defaultQty: 1, unit: 'L', aliases: ['milch', 'vollmilch', 'hafermilch', 'pflanzenmilch', 'h-milch'] },
  { key: 'butter', name: 'Butter', icon: '🧈', location: 'kuehlschrank', category: 'milch', defaultQty: 250, unit: 'g', aliases: ['butter', 'margarine', 'streichfett'] },
  { key: 'kaese', name: 'Käse (gerieben)', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['käse', 'kaese', 'gouda', 'emmentaler', 'cheddar', 'reibekäse', 'geriebener käse', 'bergkäse'] },
  { key: 'parmesan', name: 'Parmesan', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 150, unit: 'g', aliases: ['parmesan', 'grana padano', 'hartkäse', 'pecorino'] },
  { key: 'mozzarella', name: 'Mozzarella', icon: '⚪', location: 'kuehlschrank', category: 'milch', defaultQty: 1, unit: 'Packung', aliases: ['mozzarella', 'büffelmozzarella', 'mini-mozzarella'] },
  { key: 'feta', name: 'Feta', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['feta', 'hirtenkäse', 'schafskäse'] },
  { key: 'sahne', name: 'Sahne', icon: '🥛', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'ml', aliases: ['sahne', 'schlagsahne', 'kochsahne', 'hafersahne', 'crème fraîche', 'creme fraiche'] },
  { key: 'frischkaese', name: 'Frischkäse', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['frischkäse', 'frischkaese', 'ricotta', 'mascarpone'] },
  { key: 'joghurt', name: 'Joghurt', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 500, unit: 'g', aliases: ['joghurt', 'naturjoghurt', 'griechischer joghurt', 'quark', 'skyr'] },

  // Gemüse & Obst
  { key: 'tomaten', name: 'Tomaten', icon: '🍅', location: 'kuehlschrank', category: 'gemuese', defaultQty: 4, unit: 'Stk', aliases: ['tomate', 'tomaten', 'cherrytomaten', 'kirschtomaten', 'strauchtomaten', 'rispentomaten'] },
  { key: 'zwiebeln', name: 'Zwiebeln', icon: '🧅', location: 'vorratskammer', category: 'gemuese', defaultQty: 3, unit: 'Stk', aliases: ['zwiebel', 'zwiebeln', 'rote zwiebel', 'rote zwiebeln', 'schalotten', 'gemüsezwiebel'] },
  { key: 'knoblauch', name: 'Knoblauch', icon: '🧄', location: 'vorratskammer', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['knoblauch', 'knoblauchzehe', 'knoblauchzehen'] },
  { key: 'paprika', name: 'Paprika', icon: '🫑', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['paprika', 'paprikaschote', 'rote paprika', 'gelbe paprika', 'spitzpaprika'] },
  { key: 'karotten', name: 'Karotten', icon: '🥕', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['karotte', 'karotten', 'möhre', 'möhren', 'mohrrüben', 'wurzel'] },
  { key: 'kartoffeln', name: 'Kartoffeln', icon: '🥔', location: 'vorratskammer', category: 'gemuese', defaultQty: 1, unit: 'kg', aliases: ['kartoffel', 'kartoffeln', 'drillinge', 'süßkartoffeln'] },
  { key: 'zucchini', name: 'Zucchini', icon: '🥒', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['zucchini', 'zucchinis'] },
  { key: 'gurke', name: 'Gurke', icon: '🥒', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['gurke', 'salatgurke', 'schlangengurke', 'minigurken'] },
  { key: 'spinat', name: 'Spinat', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 250, unit: 'g', aliases: ['spinat', 'babyspinat', 'blattspinat', 'tk-spinat'] },
  { key: 'brokkoli', name: 'Brokkoli', icon: '🥦', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['brokkoli', 'broccoli'] },
  { key: 'champignons', name: 'Champignons', icon: '🍄', location: 'kuehlschrank', category: 'gemuese', defaultQty: 250, unit: 'g', aliases: ['champignon', 'champignons', 'pilze', 'braune champignons', 'kräuterseitlinge'] },
  { key: 'fruehlingszwiebeln', name: 'Frühlingszwiebeln', icon: '🌱', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Bund', aliases: ['frühlingszwiebel', 'frühlingszwiebeln', 'lauchzwiebeln', 'lauchzwiebel'] },
  { key: 'salat', name: 'Blattsalat', icon: '🥗', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['salat', 'blattsalat', 'rucola', 'feldsalat', 'kopfsalat', 'eisbergsalat', 'romanasalat'] },
  { key: 'avocado', name: 'Avocado', icon: '🥑', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['avocado', 'avocados'] },
  { key: 'zitrone', name: 'Zitrone', icon: '🍋', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['zitrone', 'zitronen', 'zitronensaft', 'limette', 'limetten'] },
  { key: 'ingwer', name: 'Ingwer', icon: '🫚', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['ingwer', 'ingwerknolle'] },
  { key: 'bananen', name: 'Bananen', icon: '🍌', location: 'vorratskammer', category: 'gemuese', defaultQty: 3, unit: 'Stk', aliases: ['banane', 'bananen'] },
  { key: 'aepfel', name: 'Äpfel', icon: '🍎', location: 'kuehlschrank', category: 'gemuese', defaultQty: 4, unit: 'Stk', aliases: ['apfel', 'äpfel', 'aepfel'] },
  { key: 'beeren', name: 'Beeren', icon: '🫐', location: 'gefrierfach', category: 'gemuese', defaultQty: 250, unit: 'g', aliases: ['beeren', 'blaubeeren', 'heidelbeeren', 'himbeeren', 'erdbeeren', 'tk-beeren'] },
  { key: 'erbsen', name: 'TK-Erbsen', icon: '🟢', location: 'gefrierfach', category: 'gemuese', defaultQty: 400, unit: 'g', aliases: ['erbsen', 'tk-erbsen', 'tiefkühlerbsen'] },
  { key: 'basilikum', name: 'Basilikum', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['basilikum', 'frischer basilikum'] },
  { key: 'petersilie', name: 'Petersilie', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['petersilie', 'schnittlauch', 'kräuter', 'frische kräuter'] },

  // Fleisch, Fisch & Tofu
  { key: 'haehnchen', name: 'Hähnchenbrust', icon: '🍗', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['hähnchen', 'haehnchen', 'hähnchenbrust', 'hühnchen', 'hühnerbrust', 'geflügel', 'pute', 'putenbrust'] },
  { key: 'hackfleisch', name: 'Hackfleisch', icon: '🥩', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['hackfleisch', 'rinderhack', 'hack', 'veggie-hack', 'gemischtes hack'] },
  { key: 'speck', name: 'Speck / Schinken', icon: '🥓', location: 'kuehlschrank', category: 'protein', defaultQty: 150, unit: 'g', aliases: ['speck', 'bacon', 'schinken', 'kochschinken', 'schinkenwürfel', 'pancetta'] },
  { key: 'lachs', name: 'Lachsfilet', icon: '🐟', location: 'kuehlschrank', category: 'protein', defaultQty: 300, unit: 'g', aliases: ['lachs', 'lachsfilet', 'räucherlachs', 'tk-lachs'] },
  { key: 'thunfisch', name: 'Thunfisch (Dose)', icon: '🐟', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['thunfisch', 'thunfischdose'] },
  { key: 'tofu', name: 'Tofu', icon: '🧊', location: 'kuehlschrank', category: 'protein', defaultQty: 200, unit: 'g', aliases: ['tofu', 'räuchertofu', 'naturtofu'] },

  // Pasta, Reis & Backwaren
  { key: 'nudeln', name: 'Nudeln / Pasta', icon: '🍝', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['nudeln', 'pasta', 'spaghetti', 'penne', 'fusilli', 'tagliatelle', 'rigatoni', 'farfalle', 'makkaroni'] },
  { key: 'reis', name: 'Reis', icon: '🍚', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['reis', 'basmatireis', 'jasminreis', 'risottoreis', 'langkornreis'] },
  { key: 'brot', name: 'Brot / Toast', icon: '🍞', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['brot', 'toast', 'toastbrot', 'sauerteigbrot', 'baguette', 'ciabatta', 'brötchen'] },
  { key: 'wraps', name: 'Wraps / Tortillas', icon: '🫓', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['wraps', 'wrap', 'tortilla', 'tortillas'] },
  { key: 'haferflocken', name: 'Haferflocken', icon: '🥣', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['haferflocken', 'zarte haferflocken', 'kernige haferflocken'] },
  { key: 'mehl', name: 'Mehl', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'kg', aliases: ['mehl', 'weizenmehl', 'dinkelmehl'] },
  { key: 'couscous', name: 'Couscous', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['couscous', 'bulgur', 'quinoa'] },
  { key: 'linsen', name: 'Rote Linsen', icon: '🫘', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['linsen', 'rote linsen', 'berg-linsen', 'tellerlinsen'] },
  { key: 'gnocchi', name: 'Gnocchi', icon: '🥟', location: 'kuehlschrank', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['gnocchi', 'schupfnudeln'] },

  // Konserven & Soßen
  { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', icon: '🥫', location: 'vorratskammer', category: 'konserven', defaultQty: 2, unit: 'Dose', aliases: ['dosentomaten', 'gehackte tomaten', 'passierte tomaten', 'tomatenstücke', 'tomatensoße', 'passata'] },
  { key: 'tomatenmark', name: 'Tomatenmark', icon: '🍅', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Packung', aliases: ['tomatenmark'] },
  { key: 'kokosmilch', name: 'Kokosmilch', icon: '🥥', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['kokosmilch', 'kokoscreme'] },
  { key: 'kichererbsen', name: 'Kichererbsen', icon: '🫘', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['kichererbsen', 'kichererbse'] },
  { key: 'kidneybohnen', name: 'Kidneybohnen', icon: '🫘', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['kidneybohnen', 'schwarze bohnen', 'bohnen'] },
  { key: 'mais', name: 'Mais (Dose)', icon: '🌽', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['mais', 'zuckermais', 'dosenmais'] },
  { key: 'pesto', name: 'Pesto', icon: '🫙', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Packung', aliases: ['pesto', 'basilikumpesto', 'pesto genovese', 'pesto rosso'] },
  { key: 'sojasosse', name: 'Sojasoße', icon: '🥢', location: 'gewuerze', category: 'gewuerze', defaultQty: 250, unit: 'ml', aliases: ['sojasoße', 'sojasosse', 'sojasauce', 'tamari'] },
  { key: 'gemuesebruehe', name: 'Gemüsebrühe', icon: '🍲', location: 'gewuerze', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['gemüsebrühe', 'gemuesebruehe', 'brühe', 'bouillon', 'hühnerbrühe'] },
  { key: 'oliven', name: 'Oliven', icon: '🫒', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Packung', aliases: ['oliven', 'schwarze oliven', 'grüne oliven'] },

  // Gewürze, Öle & Süßes
  { key: 'olivenoel', name: 'Olivenöl', icon: '🫒', location: 'gewuerze', category: 'gewuerze', defaultQty: 500, unit: 'ml', aliases: ['olivenöl', 'olivenoel', 'öl', 'speiseöl', 'rapsöl', 'sonnenblumenöl'] },
  { key: 'essig', name: 'Balsamico / Essig', icon: '🍾', location: 'gewuerze', category: 'gewuerze', defaultQty: 250, unit: 'ml', aliases: ['essig', 'balsamico', 'apfelessig', 'weißweinessig'] },
  { key: 'currypulver', name: 'Currypulver / Paste', icon: '🍛', location: 'gewuerze', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['curry', 'currypulver', 'currypaste', 'rote currypaste', 'garam masala'] },
  { key: 'honig', name: 'Honig / Ahornsirup', icon: '🍯', location: 'vorratskammer', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['honig', 'ahornsirup', 'agavendicksaft'] },
  { key: 'senf', name: 'Senf', icon: '🟡', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['senf', 'dijonsenf'] },
  { key: 'nuesse', name: 'Nüsse / Kerne', icon: '🥜', location: 'vorratskammer', category: 'sonstiges', defaultQty: 150, unit: 'g', aliases: ['nüsse', 'walnüsse', 'cashews', 'mandeln', 'pinienkerne', 'erdnüsse', 'sonnenblumenkerne'] },
  { key: 'zucker', name: 'Zucker', icon: '🍬', location: 'gewuerze', category: 'gewuerze', defaultQty: 500, unit: 'g', aliases: ['zucker', 'brauner zucker', 'vanillezucker'] },
  { key: 'backpulver', name: 'Backpulver', icon: '🧁', location: 'gewuerze', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['backpulver', 'natron'] }
];

// Schnell-Chips für 1-Klick-Start
window.FRISCHFACH_DATA.QUICK_STAPLES = [
  'eier', 'milch', 'butter', 'tomaten', 'zwiebeln', 'knoblauch',
  'nudeln', 'reis', 'kaese', 'olivenoel', 'paprika', 'kartoffeln'
];

// Hilfsfunktion zur Normalisierung von Zutatennamen für intelligentes Matching
window.FRISCHFACH_DATA.normalizeText = function (str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

// Sucht einen passenden Katalog-Eintrag anhand von Key oder freiem Namen
window.FRISCHFACH_DATA.resolveCatalogItem = function (inputNameOrKey) {
  const norm = window.FRISCHFACH_DATA.normalizeText(inputNameOrKey);
  if (!norm) return null;

  for (const item of window.FRISCHFACH_DATA.CATALOG) {
    if (item.key === norm) return item;
    if (window.FRISCHFACH_DATA.normalizeText(item.name) === norm) return item;
    for (const alias of item.aliases) {
      if (window.FRISCHFACH_DATA.normalizeText(alias) === norm) return item;
    }
  }

  // Teilstring-Abgleich für z. B. "Bio Vollmilch" oder "rote Paprika"
  for (const item of window.FRISCHFACH_DATA.CATALOG) {
    for (const alias of item.aliases) {
      const a = window.FRISCHFACH_DATA.normalizeText(alias);
      if (a.length >= 3 && (norm.includes(a) || a.includes(norm))) {
        return item;
      }
    }
  }
  return null;
};

// Ermittelt kanonischen Schlüssel für Zutat (für Abgleich zwischen Vorrat, Rezept & Einkaufsliste)
window.FRISCHFACH_DATA.getCanonicalKey = function (name, explicitKey) {
  if (explicitKey) return explicitKey;
  const found = window.FRISCHFACH_DATA.resolveCatalogItem(name);
  if (found) return found.key;
  return window.FRISCHFACH_DATA.normalizeText(name);
};
