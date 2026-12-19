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

window.FRISCHFACH_DATA.UNITS = ['Stk', 'g', 'kg', 'ml', 'L', 'Packung', 'Dose', 'Glas', 'Bund', 'EL', 'TL', 'Zehen', 'Scheiben'];

// Kuratierter Katalog mit Standard-Lagerort, Kategorie, Einheit & Such-Aliasen
window.FRISCHFACH_DATA.CATALOG = [
  // =========================================================================
  // Milchprodukte & Eier
  // =========================================================================
  { key: 'eier', name: 'Eier', icon: '🥚', location: 'kuehlschrank', category: 'milch', defaultQty: 6, unit: 'Stk', aliases: ['ei', 'eier', 'bio-eier', 'hühnereier'] },
  { key: 'milch', name: 'Milch', icon: '🥛', location: 'kuehlschrank', category: 'milch', defaultQty: 1, unit: 'L', aliases: ['milch', 'vollmilch', 'hafermilch', 'mandelmilch', 'sojamilch', 'pflanzenmilch', 'h-milch'] },
  { key: 'butter', name: 'Butter', icon: '🧈', location: 'kuehlschrank', category: 'milch', defaultQty: 250, unit: 'g', aliases: ['butter', 'margarine', 'streichfett', 'süßrahmbutter'] },
  { key: 'kraeuterbutter', name: 'Kräuterbutter', icon: '🧈', location: 'kuehlschrank', category: 'milch', defaultQty: 125, unit: 'g', aliases: ['kräuterbutter', 'kraeuterbutter', 'knoblauchbutter'] },
  { key: 'kaese', name: 'Käse (gerieben)', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['käse', 'kaese', 'gouda', 'emmentaler', 'cheddar', 'reibekäse', 'geriebener käse', 'bergkäse', 'edamer', 'tilsiter', 'scheibenkäse'] },
  { key: 'parmesan', name: 'Parmesan', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 150, unit: 'g', aliases: ['parmesan', 'grana padano', 'hartkäse', 'pecorino'] },
  { key: 'mozzarella', name: 'Mozzarella', icon: '⚪', location: 'kuehlschrank', category: 'milch', defaultQty: 1, unit: 'Packung', aliases: ['mozzarella', 'büffelmozzarella', 'mini-mozzarella', 'burrata'] },
  { key: 'feta', name: 'Feta', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['feta', 'hirtenkäse', 'schafskäse'] },
  { key: 'halloumi', name: 'Halloumi / Grillkäse', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['halloumi', 'grillkäse', 'grillkaese'] },
  { key: 'camembert', name: 'Camembert / Brie', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['camembert', 'brie', 'weichkäse'] },
  { key: 'ziegenkaese', name: 'Ziegenkäse', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 150, unit: 'g', aliases: ['ziegenkäse', 'ziegenkaese', 'ziegenfrischkäse', 'ziegenrolle'] },
  { key: 'sahne', name: 'Sahne', icon: '🥛', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'ml', aliases: ['sahne', 'schlagsahne', 'kochsahne', 'hafersahne', 'sojasahne'] },
  { key: 'schmand', name: 'Schmand / Crème fraîche', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['schmand', 'crème fraîche', 'creme fraiche', 'saure sahne', 'sauerrahm'] },
  { key: 'frischkaese', name: 'Frischkäse', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['frischkäse', 'frischkaese', 'schmelzkäse', 'kräuterfrischkäse'] },
  { key: 'ricotta', name: 'Ricotta', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 250, unit: 'g', aliases: ['ricotta'] },
  { key: 'mascarpone', name: 'Mascarpone', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 250, unit: 'g', aliases: ['mascarpone'] },
  { key: 'joghurt', name: 'Joghurt', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 500, unit: 'g', aliases: ['joghurt', 'naturjoghurt', 'griechischer joghurt', 'sojajoghurt', 'kokosjoghurt'] },
  { key: 'quark', name: 'Quark / Skyr', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 250, unit: 'g', aliases: ['quark', 'magerquark', 'speisequark', 'skyr', 'topfen'] },
  { key: 'buttermilch', name: 'Buttermilch / Kefir', icon: '🥛', location: 'kuehlschrank', category: 'milch', defaultQty: 500, unit: 'ml', aliases: ['buttermilch', 'kefir', 'ayran'] },
  { key: 'hefe', name: 'Hefe (frisch / trocken)', icon: '🍞', location: 'kuehlschrank', category: 'milch', defaultQty: 1, unit: 'Packung', aliases: ['hefe', 'frische hefe', 'trockenhefe', 'hefewürfel'] },
  { key: 'koerniger_frischkaese', name: 'Körniger Frischkäse', icon: '🥣', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['körniger frischkäse', 'koerniger frischkaese', 'hüttenkäse', 'huettenkaese', 'cottage cheese'] },
  { key: 'gorgonzola', name: 'Gorgonzola / Blauschimmelkäse', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 150, unit: 'g', aliases: ['gorgonzola', 'blauschimmelkäse', 'roquefort', 'danablu'] },
  { key: 'raclettekaese', name: 'Raclettekäse / Gruyère', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['raclettekäse', 'raclettekaese', 'gruyère', 'gruyere', 'appenzeller', 'fonduekäse'] },
  { key: 'paneer', name: 'Paneer (indischer Käse)', icon: '🧀', location: 'kuehlschrank', category: 'milch', defaultQty: 200, unit: 'g', aliases: ['paneer', 'panir'] },
  { key: 'kondensmilch', name: 'Kondensmilch', icon: '🥫', location: 'vorratskammer', category: 'milch', defaultQty: 1, unit: 'Dose', aliases: ['kondensmilch', 'gezuckerte kondensmilch', 'kaffeesahne'] },
  { key: 'ghee', name: 'Ghee / Butterschmalz', icon: '🧈', location: 'kuehlschrank', category: 'milch', defaultQty: 250, unit: 'g', aliases: ['ghee', 'butterschmalz', 'geklärte butter'] },

  // =========================================================================
  // Gemüse
  // =========================================================================
  { key: 'tomaten', name: 'Tomaten', icon: '🍅', location: 'kuehlschrank', category: 'gemuese', defaultQty: 4, unit: 'Stk', aliases: ['tomate', 'tomaten', 'cherrytomaten', 'kirschtomaten', 'strauchtomaten', 'rispentomaten', 'cocktailtomaten'] },
  { key: 'zwiebeln', name: 'Zwiebeln', icon: '🧅', location: 'vorratskammer', category: 'gemuese', defaultQty: 3, unit: 'Stk', aliases: ['zwiebel', 'zwiebeln', 'rote zwiebel', 'rote zwiebeln', 'schalotten', 'gemüsezwiebel'] },
  { key: 'knoblauch', name: 'Knoblauch', icon: '🧄', location: 'vorratskammer', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['knoblauch', 'knoblauchzehe', 'knoblauchzehen'] },
  { key: 'paprika', name: 'Paprika', icon: '🫑', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['paprika', 'paprikaschote', 'rote paprika', 'gelbe paprika', 'grüne paprika', 'spitzpaprika'] },
  { key: 'karotten', name: 'Karotten', icon: '🥕', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['karotte', 'karotten', 'möhre', 'möhren', 'mohrrüben', 'wurzel'] },
  { key: 'kartoffeln', name: 'Kartoffeln', icon: '🥔', location: 'vorratskammer', category: 'gemuese', defaultQty: 1, unit: 'kg', aliases: ['kartoffel', 'kartoffeln', 'drillinge', 'festkochende kartoffeln', 'mehligkochende kartoffeln'] },
  { key: 'suesskartoffeln', name: 'Süßkartoffeln', icon: '🍠', location: 'vorratskammer', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['süßkartoffel', 'süßkartoffeln', 'suesskartoffel', 'suesskartoffeln'] },
  { key: 'zucchini', name: 'Zucchini', icon: '🥒', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['zucchini', 'zucchinis'] },
  { key: 'aubergine', name: 'Aubergine', icon: '🍆', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['aubergine', 'auberginen', 'melanzani'] },
  { key: 'gurke', name: 'Gurke', icon: '🥒', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['gurke', 'salatgurke', 'schlangengurke', 'minigurken'] },
  { key: 'spinat', name: 'Spinat', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 250, unit: 'g', aliases: ['spinat', 'babyspinat', 'blattspinat', 'tk-spinat', 'rahmspinat'] },
  { key: 'brokkoli', name: 'Brokkoli', icon: '🥦', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['brokkoli', 'broccoli'] },
  { key: 'blumenkohl', name: 'Blumenkohl', icon: '🥦', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['blumenkohl', 'karfiol'] },
  { key: 'champignons', name: 'Champignons / Pilze', icon: '🍄', location: 'kuehlschrank', category: 'gemuese', defaultQty: 250, unit: 'g', aliases: ['champignon', 'champignons', 'pilze', 'braune champignons', 'kräuterseitlinge', 'pfifferlinge', 'shiitake', 'austernpilze'] },
  { key: 'fruehlingszwiebeln', name: 'Frühlingszwiebeln', icon: '🌱', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Bund', aliases: ['frühlingszwiebel', 'frühlingszwiebeln', 'lauchzwiebeln', 'lauchzwiebel'] },
  { key: 'lauch', name: 'Lauch / Porree', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['lauch', 'porree', 'stangenlauch'] },
  { key: 'sellerie', name: 'Sellerie', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['sellerie', 'staudensellerie', 'stangensellerie', 'knollensellerie', 'suppengrün', 'suppengruen'] },
  { key: 'kuerbis', name: 'Kürbis (Hokkaido)', icon: '🎃', location: 'vorratskammer', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['kürbis', 'kuerbis', 'hokkaido', 'butternut', 'hokkaidokürbis'] },
  { key: 'salat', name: 'Blattsalat', icon: '🥗', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['salat', 'blattsalat', 'feldsalat', 'kopfsalat', 'eisbergsalat', 'romanasalat', 'lollo rosso', 'chicorée'] },
  { key: 'rucola', name: 'Rucola', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 125, unit: 'g', aliases: ['rucola', 'rauke'] },
  { key: 'weisskohl', name: 'Weißkohl / Spitzkohl', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['weißkohl', 'weisskohl', 'spitzkohl', 'kraut', 'chinakohl'] },
  { key: 'rotkohl', name: 'Rotkohl / Blaukraut', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['rotkohl', 'rotkraut', 'blaukraut'] },
  { key: 'wirsing', name: 'Wirsing', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['wirsing', 'wirsingkohl'] },
  { key: 'rosenkohl', name: 'Rosenkohl', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['rosenkohl', 'kohlsprossen'] },
  { key: 'spargel', name: 'Spargel', icon: '🌿', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['spargel', 'grüner spargel', 'weißer spargel'] },
  { key: 'kohlrabi', name: 'Kohlrabi', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['kohlrabi'] },
  { key: 'radieschen', name: 'Radieschen', icon: '🔴', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Bund', aliases: ['radieschen', 'rettich'] },
  { key: 'rote_bete', name: 'Rote Bete', icon: '🟣', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['rote bete', 'rote beete', 'randen'] },
  { key: 'fenchel', name: 'Fenchel', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['fenchel', 'fenchelknolle'] },
  { key: 'gruene_bohnen', name: 'Grüne Bohnen', icon: '🫛', location: 'kuehlschrank', category: 'gemuese', defaultQty: 300, unit: 'g', aliases: ['grüne bohnen', 'gruene bohnen', 'buschbohnen', 'prinzessbohnen', 'brechbohnen'] },
  { key: 'edamame', name: 'Edamame', icon: '🫛', location: 'gefrierfach', category: 'gemuese', defaultQty: 300, unit: 'g', aliases: ['edamame', 'sojabohnen'] },
  { key: 'erbsen', name: 'TK-Erbsen', icon: '🟢', location: 'gefrierfach', category: 'gemuese', defaultQty: 400, unit: 'g', aliases: ['erbsen', 'tk-erbsen', 'tiefkühlerbsen', 'zuckerschoten'] },
  { key: 'tk_gemuese', name: 'TK-Gemüsemischung', icon: '❄️', location: 'gefrierfach', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['tk-gemüse', 'tk gemüse', 'gemüsemischung', 'pfannengemüse', 'kaisergemüse'] },
  { key: 'chili', name: 'Chili (frisch)', icon: '🌶️', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['chili', 'chilischote', 'chilischoten', 'peperoni', 'jalapeno', 'jalapenos'] },
  { key: 'ingwer', name: 'Ingwer', icon: '🫚', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['ingwer', 'ingwerknolle'] },
  { key: 'avocado', name: 'Avocado', icon: '🥑', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['avocado', 'avocados'] },
  { key: 'pak_choi', name: 'Pak Choi', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['pak choi', 'pakchoi', 'bok choy'] },
  { key: 'mangold', name: 'Mangold', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 300, unit: 'g', aliases: ['mangold', 'stielmangold', 'blattmangold'] },
  { key: 'gruenkohl', name: 'Grünkohl', icon: '🥬', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['grünkohl', 'gruenkohl', 'braunkohl', 'kale'] },
  { key: 'pastinake', name: 'Pastinake / Petersilienwurzel', icon: '🥕', location: 'kuehlschrank', category: 'gemuese', defaultQty: 400, unit: 'g', aliases: ['pastinake', 'pastinaken', 'petersilienwurzel', 'wurzelgemüse'] },
  { key: 'sprossen', name: 'Mungobohnensprossen', icon: '🌱', location: 'kuehlschrank', category: 'gemuese', defaultQty: 150, unit: 'g', aliases: ['sprossen', 'mungobohnensprossen', 'sojasprossen', 'keimlinge'] },
  { key: 'kresse', name: 'Gartenkresse', icon: '🌱', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Packung', aliases: ['kresse', 'gartenkresse', 'brunnenkresse'] },
  { key: 'mais_kolben', name: 'Maiskolben', icon: '🌽', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['maiskolben', 'mais kolben', 'grillmais'] },
  { key: 'topinambur', name: 'Topinambur', icon: '🥔', location: 'kuehlschrank', category: 'gemuese', defaultQty: 400, unit: 'g', aliases: ['topinambur', 'erdbirne'] },
  { key: 'steinpilze', name: 'Getrocknete Steinpilze', icon: '🍄', location: 'vorratskammer', category: 'gemuese', defaultQty: 50, unit: 'g', aliases: ['steinpilze', 'getrocknete pilze', 'getrocknete steinpilze', 'morcheln'] },
  { key: 'roestzwiebeln', name: 'Röstzwiebeln', icon: '🧅', location: 'vorratskammer', category: 'sonstiges', defaultQty: 150, unit: 'g', aliases: ['röstzwiebeln', 'roestzwiebeln'] },

  // =========================================================================
  // Obst
  // =========================================================================
  { key: 'zitrone', name: 'Zitrone', icon: '🍋', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['zitrone', 'zitronen', 'zitronensaft', 'bio-zitrone'] },
  { key: 'limette', name: 'Limette', icon: '🍋‍🟩', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['limette', 'limetten', 'limettensaft'] },
  { key: 'orange', name: 'Orangen', icon: '🍊', location: 'vorratskammer', category: 'gemuese', defaultQty: 4, unit: 'Stk', aliases: ['orange', 'orangen', 'mandarinen', 'clementinen', 'orangensaft'] },
  { key: 'bananen', name: 'Bananen', icon: '🍌', location: 'vorratskammer', category: 'gemuese', defaultQty: 3, unit: 'Stk', aliases: ['banane', 'bananen'] },
  { key: 'aepfel', name: 'Äpfel', icon: '🍎', location: 'kuehlschrank', category: 'gemuese', defaultQty: 4, unit: 'Stk', aliases: ['apfel', 'äpfel', 'aepfel'] },
  { key: 'birnen', name: 'Birnen', icon: '🍐', location: 'kuehlschrank', category: 'gemuese', defaultQty: 3, unit: 'Stk', aliases: ['birne', 'birnen'] },
  { key: 'beeren', name: 'Beeren', icon: '🫐', location: 'gefrierfach', category: 'gemuese', defaultQty: 250, unit: 'g', aliases: ['beeren', 'blaubeeren', 'heidelbeeren', 'himbeeren', 'erdbeeren', 'brombeeren', 'tk-beeren', 'beerenmix'] },
  { key: 'weintrauben', name: 'Weintrauben', icon: '🍇', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['weintrauben', 'trauben'] },
  { key: 'mango', name: 'Mango', icon: '🥭', location: 'vorratskammer', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['mango', 'mangos', 'tk-mango'] },
  { key: 'ananas', name: 'Ananas', icon: '🍍', location: 'vorratskammer', category: 'gemuese', defaultQty: 1, unit: 'Dose', aliases: ['ananas', 'ananasstücke', 'dosenananas'] },
  { key: 'pfirsich', name: 'Pfirsiche / Nektarinen', icon: '🍑', location: 'kuehlschrank', category: 'gemuese', defaultQty: 3, unit: 'Stk', aliases: ['pfirsich', 'pfirsiche', 'nektarine', 'nektarinen', 'aprikosen'] },
  { key: 'kiwi', name: 'Kiwi', icon: '🥝', location: 'kuehlschrank', category: 'gemuese', defaultQty: 3, unit: 'Stk', aliases: ['kiwi', 'kiwis'] },
  { key: 'granatapfel', name: 'Granatapfel', icon: '🍎', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['granatapfel', 'granatapfelkerne'] },
  { key: 'rosinen', name: 'Rosinen / Trockenfrüchte', icon: '🍇', location: 'vorratskammer', category: 'gemuese', defaultQty: 200, unit: 'g', aliases: ['rosinen', 'sultaninen', 'cranberries', 'datteln', 'trockenfrüchte'] },
  { key: 'wassermelone', name: 'Wassermelone', icon: '🍉', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['wassermelone', 'wassermelonen'] },
  { key: 'honigmelone', name: 'Honigmelone / Cantaloupe', icon: '🍈', location: 'kuehlschrank', category: 'gemuese', defaultQty: 1, unit: 'Stk', aliases: ['honigmelone', 'cantaloupe', 'galiamelone', 'zuckermelone'] },
  { key: 'kirschen', name: 'Kirschen / Sauerkirschen', icon: '🍒', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['kirschen', 'sauerkirschen', 'süßkirschen', 'schattenmorellen'] },
  { key: 'pflaumen', name: 'Pflaumen / Zwetschgen', icon: '🫐', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['pflaumen', 'pflaume', 'zwetschgen', 'mirabellen'] },
  { key: 'rhabarber', name: 'Rhabarber', icon: '🌿', location: 'kuehlschrank', category: 'gemuese', defaultQty: 500, unit: 'g', aliases: ['rhabarber'] },
  { key: 'feigen', name: 'Feigen', icon: '🫐', location: 'kuehlschrank', category: 'gemuese', defaultQty: 4, unit: 'Stk', aliases: ['feigen', 'feige', 'frische feigen'] },
  { key: 'maracuja', name: 'Maracuja / Passionsfrucht', icon: '🥭', location: 'kuehlschrank', category: 'gemuese', defaultQty: 2, unit: 'Stk', aliases: ['maracuja', 'passionsfrucht', 'passionsfrüchte'] },

  // =========================================================================
  // Frische Kräuter
  // =========================================================================
  { key: 'basilikum', name: 'Basilikum', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['basilikum', 'frischer basilikum'] },
  { key: 'petersilie', name: 'Petersilie', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['petersilie', 'glatte petersilie', 'krause petersilie', 'frische kräuter'] },
  { key: 'schnittlauch', name: 'Schnittlauch', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['schnittlauch'] },
  { key: 'koriander', name: 'Koriander', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['koriander', 'frischer koriander'] },
  { key: 'dill', name: 'Dill', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['dill', 'frischer dill'] },
  { key: 'minze', name: 'Minze', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['minze', 'pfefferminze', 'frische minze'] },
  { key: 'rosmarin', name: 'Rosmarin', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['rosmarin', 'rosmarinzweig'] },
  { key: 'thymian', name: 'Thymian', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['thymian', 'frischer thymian'] },
  { key: 'salbei', name: 'Salbei', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['salbei', 'salbeiblätter'] },
  { key: 'estragon', name: 'Estragon', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Bund', aliases: ['estragon', 'kerbel'] },
  { key: 'zitronengras', name: 'Zitronengras', icon: '🌿', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 2, unit: 'Stk', aliases: ['zitronengras', 'lemongras'] },
  { key: 'tk_kraeuter', name: 'TK-Kräutermischung', icon: '❄️', location: 'gefrierfach', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['tk-kräuter', 'tk kraeuter', '8-kräuter', 'kräutermischung'] },

  // =========================================================================
  // Fleisch, Fisch & Pflanzliche Proteine
  // =========================================================================
  { key: 'haehnchen', name: 'Hähnchenbrust', icon: '🍗', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['hähnchen', 'haehnchen', 'hähnchenbrust', 'hühnchen', 'hühnerbrust', 'hähnchenkeule', 'geflügel', 'pute', 'putenbrust', 'geschnetzeltes'] },
  { key: 'hackfleisch', name: 'Hackfleisch', icon: '🥩', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['hackfleisch', 'rinderhack', 'hack', 'veggie-hack', 'gemischtes hack', 'schweinehack', 'sojahack'] },
  { key: 'rindfleisch', name: 'Rindfleisch (Steak / Gulasch)', icon: '🥩', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['rindfleisch', 'rindersteak', 'steak', 'gulasch', 'rindergulasch', 'roastbeef', 'rinderfilet'] },
  { key: 'schweinefleisch', name: 'Schweinefleisch / Schnitzel', icon: '🥩', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['schweinefleisch', 'schnitzel', 'schweineschnitzel', 'schweinefilet', 'kotelett', 'nackensteak'] },
  { key: 'speck', name: 'Speck / Schinken', icon: '🥓', location: 'kuehlschrank', category: 'protein', defaultQty: 150, unit: 'g', aliases: ['speck', 'bacon', 'schinken', 'kochschinken', 'schinkenwürfel', 'pancetta', 'parmaschinken', 'serrano', 'kasseler'] },
  { key: 'salami', name: 'Salami / Chorizo', icon: '🍕', location: 'kuehlschrank', category: 'protein', defaultQty: 120, unit: 'g', aliases: ['salami', 'chorizo', 'peperonisalami', 'aufschnitt'] },
  { key: 'bratwurst', name: 'Bratwurst', icon: '🌭', location: 'kuehlschrank', category: 'protein', defaultQty: 4, unit: 'Stk', aliases: ['bratwurst', 'bratwürste', 'rostbratwurst', 'nürnberger', 'currywurst'] },
  { key: 'wiener', name: 'Wiener / Bockwurst', icon: '🌭', location: 'kuehlschrank', category: 'protein', defaultQty: 4, unit: 'Stk', aliases: ['wiener', 'wiener würstchen', 'würstchen', 'wuerstchen', 'bockwurst', 'frankfurter', 'mettwurst', 'cabanossi'] },
  { key: 'leberkaese', name: 'Leberkäse / Fleischkäse', icon: '🥩', location: 'kuehlschrank', category: 'protein', defaultQty: 300, unit: 'g', aliases: ['leberkäse', 'leberkaese', 'fleischkäse'] },
  { key: 'lachs', name: 'Lachsfilet', icon: '🐟', location: 'kuehlschrank', category: 'protein', defaultQty: 300, unit: 'g', aliases: ['lachs', 'lachsfilet', 'räucherlachs', 'tk-lachs'] },
  { key: 'fischfilet', name: 'Weißfisch / Kabeljau', icon: '🐟', location: 'gefrierfach', category: 'protein', defaultQty: 300, unit: 'g', aliases: ['fisch', 'fischfilet', 'kabeljau', 'seelachs', 'pangasius', 'dorade', 'forelle', 'zander'] },
  { key: 'fischstaebchen', name: 'Fischstäbchen', icon: '🐟', location: 'gefrierfach', category: 'protein', defaultQty: 1, unit: 'Packung', aliases: ['fischstäbchen', 'fischstaebchen'] },
  { key: 'garnelen', name: 'Garnelen / Scampi', icon: '🦐', location: 'gefrierfach', category: 'protein', defaultQty: 250, unit: 'g', aliases: ['garnelen', 'scampi', 'shrimps', 'riesengarnelen', 'meeresfrüchte'] },
  { key: 'thunfisch', name: 'Thunfisch (Dose)', icon: '🐟', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['thunfisch', 'thunfischdose'] },
  { key: 'tofu', name: 'Tofu', icon: '🧊', location: 'kuehlschrank', category: 'protein', defaultQty: 200, unit: 'g', aliases: ['tofu', 'räuchertofu', 'naturtofu', 'seidentofu', 'tempeh'] },
  { key: 'falafel', name: 'Falafel', icon: '🧆', location: 'kuehlschrank', category: 'protein', defaultQty: 200, unit: 'g', aliases: ['falafel', 'falafelbällchen'] },
  { key: 'ente', name: 'Entenbrust / Ente', icon: '🍗', location: 'kuehlschrank', category: 'protein', defaultQty: 350, unit: 'g', aliases: ['ente', 'entenbrust', 'entenkeule'] },
  { key: 'lamm', name: 'Lammfleisch', icon: '🥩', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['lamm', 'lammfleisch', 'lammfilet', 'lammkeule', 'lammhack'] },
  { key: 'kalb', name: 'Kalbfleisch', icon: '🥩', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['kalb', 'kalbfleisch', 'kalbsschnitzel', 'kalbsgeschnetzeltes'] },
  { key: 'gyros', name: 'Gyros (gewürzt)', icon: '🍖', location: 'kuehlschrank', category: 'protein', defaultQty: 400, unit: 'g', aliases: ['gyros', 'schweinegyros', 'hähnchengyros'] },
  { key: 'fleischwurst', name: 'Fleischwurst / Lyoner', icon: '🌭', location: 'kuehlschrank', category: 'protein', defaultQty: 300, unit: 'g', aliases: ['fleischwurst', 'lyoner', 'mortadella', 'jagdwurst'] },
  { key: 'weisswurst', name: 'Weißwurst', icon: '🌭', location: 'kuehlschrank', category: 'protein', defaultQty: 4, unit: 'Stk', aliases: ['weißwurst', 'weisswurst', 'weißwürste'] },
  { key: 'hering', name: 'Matjes / Hering', icon: '🐟', location: 'kuehlschrank', category: 'protein', defaultQty: 250, unit: 'g', aliases: ['matjes', 'hering', 'heringsfilet', 'makrele'] },
  { key: 'sardellen', name: 'Sardellen / Anchovis', icon: '🐟', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['sardellen', 'anchovis', 'sardellenfilets', 'sardinen'] },
  { key: 'muscheln', name: 'Miesmuscheln / Vongole', icon: '🦪', location: 'gefrierfach', category: 'protein', defaultQty: 500, unit: 'g', aliases: ['muscheln', 'miesmuscheln', 'vongole', 'venusmuscheln'] },
  { key: 'calamari', name: 'Tintenfisch / Calamari', icon: '🦑', location: 'gefrierfach', category: 'protein', defaultQty: 300, unit: 'g', aliases: ['calamari', 'tintenfisch', 'tintenfischringe', 'oktopus'] },
  { key: 'seitan', name: 'Seitan', icon: '🧊', location: 'kuehlschrank', category: 'protein', defaultQty: 200, unit: 'g', aliases: ['seitan', 'seitan-steak'] },
  { key: 'sojaschnetzel', name: 'Sojageschnetzeltes / Granulat', icon: '🌾', location: 'vorratskammer', category: 'protein', defaultQty: 200, unit: 'g', aliases: ['sojaschnetzel', 'sojageschnetzeltes', 'sojagranulat', 'erbsenprotein', 'jackfruit'] },

  // =========================================================================
  // Pasta, Reis, Getreide & Backwaren
  // =========================================================================
  { key: 'nudeln', name: 'Nudeln / Pasta', icon: '🍝', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['nudeln', 'pasta', 'spaghetti', 'penne', 'fusilli', 'tagliatelle', 'rigatoni', 'farfalle', 'makkaroni', 'linguine', 'bandnudeln'] },
  { key: 'lasagneplatten', name: 'Lasagneplatten', icon: '🍝', location: 'vorratskammer', category: 'vorrat', defaultQty: 250, unit: 'g', aliases: ['lasagneplatten', 'lasagneblätter', 'lasagnenudeln'] },
  { key: 'tortellini', name: 'Tortellini / Ravioli', icon: '🥟', location: 'kuehlschrank', category: 'vorrat', defaultQty: 250, unit: 'g', aliases: ['tortellini', 'ravioli', 'maultaschen'] },
  { key: 'spaetzle', name: 'Spätzle', icon: '🍝', location: 'kuehlschrank', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['spätzle', 'spaetzle', 'knöpfle', 'eierspätzle'] },
  { key: 'gnocchi', name: 'Gnocchi', icon: '🥟', location: 'kuehlschrank', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['gnocchi'] },
  { key: 'schupfnudeln', name: 'Schupfnudeln', icon: '🥟', location: 'kuehlschrank', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['schupfnudeln', 'bubenspitzle'] },
  { key: 'ramen', name: 'Asia-Nudeln / Ramen', icon: '🍜', location: 'vorratskammer', category: 'vorrat', defaultQty: 250, unit: 'g', aliases: ['ramen', 'mie-nudeln', 'mienudeln', 'asia-nudeln', 'asianudeln', 'udon', 'reisnudeln', 'sobanudeln'] },
  { key: 'glasnudeln', name: 'Glasnudeln', icon: '🍜', location: 'vorratskammer', category: 'vorrat', defaultQty: 200, unit: 'g', aliases: ['glasnudeln'] },
  { key: 'reis', name: 'Reis', icon: '🍚', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['reis', 'basmatireis', 'jasminreis', 'risottoreis', 'langkornreis', 'milchreis', 'sushireis', 'vollkornreis'] },
  { key: 'couscous', name: 'Couscous', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['couscous', 'kuskus'] },
  { key: 'bulgur', name: 'Bulgur', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['bulgur'] },
  { key: 'quinoa', name: 'Quinoa', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['quinoa', 'hirse'] },
  { key: 'polenta', name: 'Polenta / Maisgrieß', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['polenta', 'maisgrieß', 'grieß', 'weichweizengrieß'] },
  { key: 'linsen', name: 'Rote Linsen', icon: '🫘', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['linsen', 'rote linsen', 'berglinsen', 'berg-linsen', 'tellerlinsen', 'belugalinsen'] },
  { key: 'brot', name: 'Brot / Toast', icon: '🍞', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['brot', 'toast', 'toastbrot', 'sauerteigbrot', 'baguette', 'ciabatta', 'brötchen', 'vollkornbrot', 'mischbrot'] },
  { key: 'burgerbroetchen', name: 'Burgerbrötchen / Buns', icon: '🍔', location: 'vorratskammer', category: 'vorrat', defaultQty: 4, unit: 'Stk', aliases: ['burgerbrötchen', 'burgerbroetchen', 'burger buns', 'buns', 'brioche buns', 'hotdogbrötchen'] },
  { key: 'wraps', name: 'Wraps / Tortillas', icon: '🫓', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['wraps', 'wrap', 'tortilla', 'tortillas', 'fladenbrot', 'pita', 'naan'] },
  { key: 'pizzateig', name: 'Pizzateig (fertig)', icon: '🍕', location: 'kuehlschrank', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['pizzateig', 'pinsa'] },
  { key: 'flammkuchenteig', name: 'Flammkuchenteig', icon: '🫓', location: 'kuehlschrank', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['flammkuchenteig'] },
  { key: 'blaetterteig', name: 'Blätterteig', icon: '🥐', location: 'kuehlschrank', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['blätterteig', 'blaetterteig', 'filoteig', 'strudelteig'] },
  { key: 'haferflocken', name: 'Haferflocken', icon: '🥣', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['haferflocken', 'zarte haferflocken', 'kernige haferflocken', 'müsli', 'granola'] },
  { key: 'mehl', name: 'Mehl', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'kg', aliases: ['mehl', 'weizenmehl', 'dinkelmehl', 'vollkornmehl', 'pizzamehl'] },
  { key: 'semmelbroesel', name: 'Semmelbrösel / Paniermehl', icon: '🍞', location: 'vorratskammer', category: 'vorrat', defaultQty: 250, unit: 'g', aliases: ['semmelbrösel', 'semmelbroesel', 'paniermehl', 'panko'] },
  { key: 'speisestaerke', name: 'Speisestärke', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 250, unit: 'g', aliases: ['speisestärke', 'speisestaerke', 'maisstärke', 'kartoffelstärke', 'mondamin'] },
  { key: 'pommes', name: 'TK-Pommes / Wedges', icon: '🍟', location: 'gefrierfach', category: 'vorrat', defaultQty: 750, unit: 'g', aliases: ['pommes', 'tk-pommes', 'pommes frites', 'wedges', 'kroketten'] },
  { key: 'kloesse', name: 'Kartoffelklöße', icon: '🥔', location: 'kuehlschrank', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['klöße', 'kloesse', 'kartoffelklöße', 'knödel', 'semmelknödel'] },
  { key: 'tortillachips', name: 'Tortillachips / Nachos', icon: '🌮', location: 'vorratskammer', category: 'sonstiges', defaultQty: 200, unit: 'g', aliases: ['tortillachips', 'nachos', 'tacos'] },
  { key: 'buchweizen', name: 'Buchweizen', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['buchweizen', 'buchweizengrütze', 'kasha'] },
  { key: 'graupen', name: 'Graupen / Perlgraupen', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['graupen', 'perlgraupen', 'rollgerste'] },
  { key: 'amaranth', name: 'Amaranth / Dinkelkörner', icon: '🌾', location: 'vorratskammer', category: 'vorrat', defaultQty: 500, unit: 'g', aliases: ['amaranth', 'dinkelkörner', 'grünkern', 'gerste'] },
  { key: 'brezel', name: 'Laugenbrezel / Laugenstange', icon: '🥨', location: 'vorratskammer', category: 'vorrat', defaultQty: 2, unit: 'Stk', aliases: ['brezel', 'laugenbrezel', 'laugenstange', 'laugenbrötchen', 'laugengebäck'] },
  { key: 'bagel', name: 'Bagels', icon: '🥯', location: 'vorratskammer', category: 'vorrat', defaultQty: 4, unit: 'Stk', aliases: ['bagel', 'bagels'] },
  { key: 'croissant', name: 'Croissants', icon: '🥐', location: 'vorratskammer', category: 'vorrat', defaultQty: 2, unit: 'Stk', aliases: ['croissant', 'croissants', 'buttercroissant'] },
  { key: 'focaccia', name: 'Focaccia', icon: '🥖', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['focaccia'] },
  { key: 'knaeckebrot', name: 'Knäckebrot / Zwieback', icon: '🍞', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['knäckebrot', 'knaeckebrot', 'zwieback', 'reiswaffeln'] },
  { key: 'reispapier', name: 'Reispapier', icon: '🫓', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['reispapier', 'sommerrollenblätter'] },
  { key: 'gyoza', name: 'Gyoza / Dumplings (TK)', icon: '🥟', location: 'gefrierfach', category: 'vorrat', defaultQty: 300, unit: 'g', aliases: ['gyoza', 'dumplings', 'teigtaschen', 'dim sum', 'wantan'] },
  { key: 'hefeteig', name: 'Frischer Hefeteig / Mürbeteig', icon: '🥧', location: 'kuehlschrank', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['hefeteig', 'mürbeteig', 'muerbeteig', 'quicheteig'] },
  { key: 'loeffelbiskuit', name: 'Löffelbiskuit / Butterkekse', icon: '🍪', location: 'vorratskammer', category: 'vorrat', defaultQty: 200, unit: 'g', aliases: ['löffelbiskuit', 'loeffelbiskuit', 'butterkekse', 'spekulatius', 'kekse'] },

  // =========================================================================
  // Konserven, Gläser & Soßen
  // =========================================================================
  { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', icon: '🥫', location: 'vorratskammer', category: 'konserven', defaultQty: 2, unit: 'Dose', aliases: ['dosentomaten', 'gehackte tomaten', 'passierte tomaten', 'tomatenstücke', 'tomatensoße', 'passata', 'polpa'] },
  { key: 'tomatenmark', name: 'Tomatenmark', icon: '🍅', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Packung', aliases: ['tomatenmark'] },
  { key: 'getrocknete_tomaten', name: 'Getrocknete Tomaten', icon: '🍅', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['getrocknete tomaten', 'tomaten in öl', 'sonnengetrocknete tomaten'] },
  { key: 'kokosmilch', name: 'Kokosmilch', icon: '🥥', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['kokosmilch', 'kokoscreme'] },
  { key: 'kichererbsen', name: 'Kichererbsen', icon: '🫘', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['kichererbsen', 'kichererbse'] },
  { key: 'kidneybohnen', name: 'Kidneybohnen', icon: '🫘', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['kidneybohnen', 'schwarze bohnen', 'bohnen', 'weiße bohnen', 'baked beans'] },
  { key: 'mais', name: 'Mais (Dose)', icon: '🌽', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['mais', 'zuckermais', 'dosenmais'] },
  { key: 'sauerkraut', name: 'Sauerkraut', icon: '🥫', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Dose', aliases: ['sauerkraut', 'weinsauerkraut'] },
  { key: 'gewuerzgurken', name: 'Gewürzgurken / Cornichons', icon: '🥒', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['gewürzgurken', 'gewuerzgurken', 'essiggurken', 'cornichons', 'saure gurken'] },
  { key: 'kapern', name: 'Kapern', icon: '🟢', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['kapern'] },
  { key: 'oliven', name: 'Oliven', icon: '🫒', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['oliven', 'schwarze oliven', 'grüne oliven', 'kalamata'] },
  { key: 'pesto', name: 'Pesto', icon: '🫙', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['pesto', 'basilikumpesto', 'pesto genovese', 'pesto rosso', 'rotes pesto'] },
  { key: 'hummus', name: 'Hummus', icon: '🥣', location: 'kuehlschrank', category: 'konserven', defaultQty: 200, unit: 'g', aliases: ['hummus', 'humus'] },
  { key: 'ajvar', name: 'Ajvar', icon: '🫙', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['ajvar', 'paprikapaste'] },
  { key: 'tahini', name: 'Tahini (Sesampaste)', icon: '🫙', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['tahini', 'tahina', 'sesampaste', 'sesammus'] },
  { key: 'erdnussbutter', name: 'Erdnussbutter / Erdnussmus', icon: '🥜', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['erdnussbutter', 'erdnussmus', 'mandelmus', 'cashewmus'] },
  { key: 'apfelmus', name: 'Apfelmus / Apfelmark', icon: '🍎', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['apfelmus', 'apfelmark', 'apfelkompott'] },
  { key: 'marmelade', name: 'Marmelade / Konfitüre', icon: '🍓', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['marmelade', 'konfitüre', 'fruchtaufstrich', 'preiselbeeren'] },
  { key: 'ketchup', name: 'Ketchup', icon: '🍅', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Packung', aliases: ['ketchup', 'tomatenketchup', 'curry-ketchup'] },
  { key: 'mayonnaise', name: 'Mayonnaise', icon: '🥣', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['mayonnaise', 'mayo', 'remoulade', 'aioli'] },
  { key: 'bbq_sosse', name: 'BBQ-Soße', icon: '🍖', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Packung', aliases: ['bbq', 'bbq-soße', 'barbecue-soße', 'grillsauce'] },
  { key: 'sriracha', name: 'Chilisoße / Sriracha', icon: '🌶️', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Packung', aliases: ['sriracha', 'chilisoße', 'chilisauce', 'sweet chili', 'sambal oelek', 'tabasco'] },
  { key: 'sojasosse', name: 'Sojasoße', icon: '🥢', location: 'gewuerze', category: 'gewuerze', defaultQty: 250, unit: 'ml', aliases: ['sojasoße', 'sojasosse', 'sojasauce', 'tamari', 'teriyaki', 'teriyakisoße'] },
  { key: 'gemuesebruehe', name: 'Gemüsebrühe', icon: '🍲', location: 'gewuerze', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['gemüsebrühe', 'gemuesebruehe', 'brühe', 'bouillon', 'hühnerbrühe', 'rinderbrühe', 'fond'] },
  { key: 'bambussprossen', name: 'Bambussprossen', icon: '🎍', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['bambussprossen', 'bambus'] },
  { key: 'artischocken', name: 'Artischockenherzen', icon: '🫙', location: 'vorratskammer', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['artischocken', 'artischockenherzen'] },
  { key: 'meerrettich', name: 'Meerrettich', icon: '🫙', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['meerrettich', 'sahnemeerrettich', 'kren'] },
  { key: 'peperoni_glas', name: 'Peperoni (eingelegt)', icon: '🌶️', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['eingelegte peperoni', 'peperoni im glas', 'pepperoncini'] },
  { key: 'fischsosse', name: 'Fischsoße', icon: '🥢', location: 'gewuerze', category: 'gewuerze', defaultQty: 200, unit: 'ml', aliases: ['fischsoße', 'fischsosse', 'fischsauce', 'nam pla'] },
  { key: 'austernsosse', name: 'Austernsauce / Hoisin', icon: '🥢', location: 'kuehlschrank', category: 'konserven', defaultQty: 200, unit: 'ml', aliases: ['austernsauce', 'austernsoße', 'hoisin', 'hoisinsoße'] },
  { key: 'worcestersosse', name: 'Worcestersoße', icon: '🍾', location: 'gewuerze', category: 'gewuerze', defaultQty: 150, unit: 'ml', aliases: ['worcestersoße', 'worcestersosse', 'worcestershire'] },
  { key: 'miso', name: 'Misopaste', icon: '🥣', location: 'kuehlschrank', category: 'konserven', defaultQty: 200, unit: 'g', aliases: ['miso', 'misopaste', 'shiro miso'] },
  { key: 'gochujang', name: 'Gochujang (Chilipaste)', icon: '🌶️', location: 'kuehlschrank', category: 'konserven', defaultQty: 200, unit: 'g', aliases: ['gochujang', 'koreanische chilipaste'] },
  { key: 'harissa', name: 'Harissa', icon: '🌶️', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['harissa', 'harissapaste'] },
  { key: 'salsa', name: 'Salsa / Taco-Soße', icon: '🍅', location: 'kuehlschrank', category: 'konserven', defaultQty: 1, unit: 'Glas', aliases: ['salsa', 'taco-soße', 'tomatensalsa', 'enchiladasoße'] },
  { key: 'tzatziki', name: 'Tzatziki', icon: '🥣', location: 'kuehlschrank', category: 'konserven', defaultQty: 200, unit: 'g', aliases: ['tzatziki', 'zaziki', 'tsatsiki'] },
  { key: 'hollandaise', name: 'Sauce Hollandaise', icon: '🥣', location: 'vorratskammer', category: 'konserven', defaultQty: 250, unit: 'ml', aliases: ['hollandaise', 'sauce hollandaise', 'béarnaise'] },
  { key: 'weisswein', name: 'Weißwein (zum Kochen)', icon: '🍷', location: 'vorratskammer', category: 'konserven', defaultQty: 250, unit: 'ml', aliases: ['weißwein', 'weisswein', 'kochwein'] },
  { key: 'rotwein', name: 'Rotwein (zum Kochen)', icon: '🍷', location: 'vorratskammer', category: 'konserven', defaultQty: 250, unit: 'ml', aliases: ['rotwein', 'portwein'] },

  // =========================================================================
  // Gewürze, Öle, Backzutaten, Nüsse & Süßes
  // =========================================================================
  { key: 'olivenoel', name: 'Olivenöl', icon: '🫒', location: 'gewuerze', category: 'gewuerze', defaultQty: 500, unit: 'ml', aliases: ['olivenöl', 'olivenoel', 'öl', 'speiseöl', 'rapsöl', 'sonnenblumenöl', 'bratöl'] },
  { key: 'sesamoel', name: 'Sesamöl', icon: '🫙', location: 'gewuerze', category: 'gewuerze', defaultQty: 250, unit: 'ml', aliases: ['sesamöl', 'sesamoel', 'kokosöl'] },
  { key: 'essig', name: 'Balsamico / Essig', icon: '🍾', location: 'gewuerze', category: 'gewuerze', defaultQty: 250, unit: 'ml', aliases: ['essig', 'balsamico', 'apfelessig', 'weißweinessig', 'rotweinessig', 'reisessig'] },
  { key: 'currypulver', name: 'Currypulver / Paste', icon: '🍛', location: 'gewuerze', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['curry', 'currypulver', 'currypaste', 'rote currypaste', 'grüne currypaste', 'garam masala'] },
  { key: 'honig', name: 'Honig / Ahornsirup', icon: '🍯', location: 'vorratskammer', category: 'gewuerze', defaultQty: 1, unit: 'Glas', aliases: ['honig', 'ahornsirup', 'agavendicksaft', 'reissirup'] },
  { key: 'senf', name: 'Senf', icon: '🟡', location: 'kuehlschrank', category: 'gewuerze', defaultQty: 1, unit: 'Glas', aliases: ['senf', 'dijonsenf', 'mittelscharfer senf', 'süßer senf'] },
  { key: 'salz', name: 'Salz', icon: '🧂', location: 'gewuerze', category: 'gewuerze', defaultQty: 500, unit: 'g', aliases: ['salz', 'meersalz', 'jodsalz', 'speisesalz'] },
  { key: 'pfeffer', name: 'Pfeffer', icon: '🧂', location: 'gewuerze', category: 'gewuerze', defaultQty: 50, unit: 'g', aliases: ['pfeffer', 'schwarzer pfeffer', 'pfefferkörner'] },
  { key: 'paprikapulver', name: 'Paprikapulver', icon: '🌶️', location: 'gewuerze', category: 'gewuerze', defaultQty: 50, unit: 'g', aliases: ['paprikapulver', 'paprika edelsüß', 'paprika rosenscharf', 'geräuchertes paprikapulver'] },
  { key: 'kreuzkuemmel', name: 'Kreuzkümmel (Cumin)', icon: '🧂', location: 'gewuerze', category: 'gewuerze', defaultQty: 50, unit: 'g', aliases: ['kreuzkümmel', 'kreuzkuemmel', 'cumin', 'kümmel'] },
  { key: 'italienische_kraeuter', name: 'Italienische Kräuter / Oregano', icon: '🌿', location: 'gewuerze', category: 'gewuerze', defaultQty: 30, unit: 'g', aliases: ['oregano', 'italienische kräuter', 'kräuter der provence', 'majoran'] },
  { key: 'zimt', name: 'Zimt', icon: '🤎', location: 'gewuerze', category: 'gewuerze', defaultQty: 50, unit: 'g', aliases: ['zimt', 'ceylon zimt', 'zimtstange'] },
  { key: 'kurkuma', name: 'Kurkuma', icon: '🟡', location: 'gewuerze', category: 'gewuerze', defaultQty: 50, unit: 'g', aliases: ['kurkuma', 'gelbwurz'] },
  { key: 'muskat', name: 'Muskatnuss', icon: '🤎', location: 'gewuerze', category: 'gewuerze', defaultQty: 30, unit: 'g', aliases: ['muskat', 'muskatnuss'] },
  { key: 'zucker', name: 'Zucker', icon: '🍬', location: 'gewuerze', category: 'gewuerze', defaultQty: 500, unit: 'g', aliases: ['zucker', 'brauner zucker', 'rohrzucker', 'vanillezucker'] },
  { key: 'puderzucker', name: 'Puderzucker', icon: '🍬', location: 'gewuerze', category: 'gewuerze', defaultQty: 250, unit: 'g', aliases: ['puderzucker', 'staubzucker'] },
  { key: 'backpulver', name: 'Backpulver', icon: '🧁', location: 'gewuerze', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['backpulver', 'natron'] },
  { key: 'kakaopulver', name: 'Backkakao', icon: '🍫', location: 'vorratskammer', category: 'gewuerze', defaultQty: 250, unit: 'g', aliases: ['kakao', 'backkakao', 'kakaopulver'] },
  { key: 'schokolade', name: 'Schokolade', icon: '🍫', location: 'vorratskammer', category: 'sonstiges', defaultQty: 100, unit: 'g', aliases: ['schokolade', 'zartbitterschokolade', 'vollmilchschokolade', 'schokodrops', 'kuvertüre', 'nutella', 'schokocreme'] },
  { key: 'nuesse', name: 'Nüsse / Kerne', icon: '🥜', location: 'vorratskammer', category: 'sonstiges', defaultQty: 150, unit: 'g', aliases: ['nüsse', 'nuesse', 'walnüsse', 'cashews', 'mandeln', 'pinienkerne', 'erdnüsse', 'haselnüsse', 'sonnenblumenkerne', 'kürbiskerne'] },
  { key: 'sesam', name: 'Sesam', icon: '🌾', location: 'gewuerze', category: 'gewuerze', defaultQty: 100, unit: 'g', aliases: ['sesam', 'sesamsamen', 'schwarzer sesam'] },
  { key: 'chiasamen', name: 'Chia- / Leinsamen', icon: '🌾', location: 'vorratskammer', category: 'sonstiges', defaultQty: 200, unit: 'g', aliases: ['chiasamen', 'chia', 'leinsamen', 'flohsamenschalen', 'kokosraspeln'] },
  { key: 'chiliflocken', name: 'Chiliflocken / Cayenne', icon: '🌶️', location: 'gewuerze', category: 'gewuerze', defaultQty: 40, unit: 'g', aliases: ['chiliflocken', 'cayennepfeffer', 'cayenne', 'pul biber'] },
  { key: 'lorbeer', name: 'Lorbeerblätter', icon: '🌿', location: 'gewuerze', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['lorbeer', 'lorbeerblatt', 'lorbeerblätter', 'wacholderbeeren'] },
  { key: 'kardamom', name: 'Kardamom / Nelken', icon: '🤎', location: 'gewuerze', category: 'gewuerze', defaultQty: 30, unit: 'g', aliases: ['kardamom', 'nelken', 'sternanis', 'piment', 'lebkuchengewürz'] },
  { key: 'ras_el_hanout', name: 'Ras el Hanout / Za\'atar', icon: '🧂', location: 'gewuerze', category: 'gewuerze', defaultQty: 50, unit: 'g', aliases: ['ras el hanout', 'zaatar', 'sumach', 'baharat', 'fünf-gewürze'] },
  { key: 'vanille', name: 'Vanilleextrakt / Schote', icon: '🌼', location: 'gewuerze', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['vanille', 'vanilleextrakt', 'vanilleschote', 'vanillepaste'] },
  { key: 'puddingpulver', name: 'Puddingpulver', icon: '🍮', location: 'vorratskammer', category: 'vorrat', defaultQty: 1, unit: 'Packung', aliases: ['puddingpulver', 'vanillepuddingpulver', 'schokopuddingpulver'] },
  { key: 'gelatine', name: 'Gelatine / Agar-Agar', icon: '✨', location: 'vorratskammer', category: 'gewuerze', defaultQty: 1, unit: 'Packung', aliases: ['gelatine', 'blattgelatine', 'agar-agar', 'agar agar'] },
  { key: 'mohn', name: 'Mohn', icon: '⚫', location: 'vorratskammer', category: 'sonstiges', defaultQty: 200, unit: 'g', aliases: ['mohn', 'mohnback', 'blaumohn'] },
  { key: 'pistazien', name: 'Pistazien', icon: '🥜', location: 'vorratskammer', category: 'sonstiges', defaultQty: 100, unit: 'g', aliases: ['pistazien', 'pekannüsse', 'macadamia'] },
  { key: 'kuerbiskernoel', name: 'Kürbiskernöl / Walnussöl', icon: '🫒', location: 'gewuerze', category: 'gewuerze', defaultQty: 250, unit: 'ml', aliases: ['kürbiskernöl', 'kuerbiskernoel', 'walnussöl', 'leinöl', 'trüffelöl'] },
  { key: 'hefeflocken', name: 'Hefeflocken', icon: '🟡', location: 'vorratskammer', category: 'gewuerze', defaultQty: 150, unit: 'g', aliases: ['hefeflocken', 'edelhefeflocken'] },
  { key: 'espresso', name: 'Espresso / Kaffee', icon: '☕', location: 'vorratskammer', category: 'sonstiges', defaultQty: 250, unit: 'g', aliases: ['espresso', 'kaffee', 'kaffeepulver', 'instantkaffee'] },
  { key: 'vanilleeis', name: 'Vanilleeis', icon: '🍨', location: 'gefrierfach', category: 'sonstiges', defaultQty: 500, unit: 'ml', aliases: ['vanilleeis', 'speiseeis', 'eiscreme', 'schokoladeneis'] }
];

// Schnell-Chips für 1-Klick-Start
window.FRISCHFACH_DATA.QUICK_STAPLES = [
  'eier', 'milch', 'butter', 'tomaten', 'zwiebeln', 'knoblauch',
  'nudeln', 'reis', 'kaese', 'olivenoel', 'paprika', 'kartoffeln',
  'karotten', 'brot', 'joghurt', 'dosentomaten'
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
