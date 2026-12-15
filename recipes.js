// FrischFach — Kuratierte Rezeptdatenbank (24 abwechslungsreiche Alltagsrezepte)
window.FRISCHFACH_DATA = window.FRISCHFACH_DATA || {};

window.FRISCHFACH_DATA.RECIPES = [
  {
    id: 'shakshuka',
    title: 'Würzige Shakshuka',
    subtitle: 'Eier pochiert in aromatischer Tomaten-Paprika-Soße',
    emoji: '🍳',
    gradient: 'linear-gradient(135deg, #F4A261 0%, #E76F51 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Vegetarisch', 'One-Pot', 'Schnell'],
    ingredients: [
      { key: 'eier', name: 'Eier', qty: 4, unit: 'Stk' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 2, unit: 'EL', staple: true },
      { key: 'feta', name: 'Feta', qty: 100, unit: 'g' }
    ],
    steps: [
      'Zwiebel, Knoblauch und Paprika fein würfeln.',
      'Olivenöl in einer großen Pfanne erhitzen und Zwiebeln sowie Paprika 5 Minuten glasig anbraten.',
      'Knoblauch kurz mitrösten, dann die gehackten Tomaten dazugeben. Mit Salz, Pfeffer, Paprikapulver und Kreuzkümmel abschmecken und 8 Minuten einkochen lassen.',
      'Vier kleine Mulden in die Soße drücken, jeweils ein Ei hineinschlagen und Feta darüber bröseln.',
      'Deckel auflegen und 5–7 Minuten stocken lassen, bis das Eiweiß fest und das Eigelb noch leicht weich ist. Mit frischem Brot servieren.'
    ]
  },
  {
    id: 'pasta-pomodoro',
    title: 'Cremige Tomaten-Knoblauch-Pasta',
    subtitle: 'Klassisch italienisch mit frischem Basilikum & Parmesan',
    emoji: '🍝',
    gradient: 'linear-gradient(135deg, #E63946 0%, #F4A261 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'tomaten', name: 'Tomaten', qty: 4, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 2, unit: 'EL', staple: true },
      { key: 'parmesan', name: 'Parmesan', qty: 50, unit: 'g' },
      { key: 'basilikum', name: 'Basilikum', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Nudeln in reichlich Salzwasser al dente kochen; vor dem Abgießen eine halbe Tasse Nudelwasser auffangen.',
      'Zwiebel und Knoblauch fein hacken, Tomaten würfeln.',
      'Zwiebeln in Olivenöl anschwitzen, Knoblauch und Tomaten hinzufügen und 8 Minuten sanft schmoren lassen.',
      'Nudeln samt etwas Nudelwasser in die Pfanne geben, geriebenen Parmesan unterheben und kräftig schwenken, bis eine seidige Soße entsteht.',
      'Mit gezupftem Basilikum, Salz und frisch gemahlenem Pfeffer servieren.'
    ]
  },
  {
    id: 'gemuese-omelett',
    title: 'Fluffiges Käse-Gemüse-Omelett',
    subtitle: 'Blitzschnell aus der Pfanne — perfekt für Resteverwertung',
    emoji: '🧀',
    gradient: 'linear-gradient(135deg, #F6BD60 0%, #F28482 100%)',
    timeMin: 12,
    servings: 1,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Frühstück', 'Low-Carb'],
    ingredients: [
      { key: 'eier', name: 'Eier', qty: 3, unit: 'Stk' },
      { key: 'milch', name: 'Milch', qty: 30, unit: 'ml' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 50, unit: 'g' },
      { key: 'tomaten', name: 'Tomaten', qty: 1, unit: 'Stk' },
      { key: 'butter', name: 'Butter', qty: 15, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Eier mit Milch, Salz und Pfeffer in einer Schüssel schaumig verquirlen.',
      'Zwiebel und Tomate klein würfeln.',
      'Butter in einer beschichteten Pfanne schmelzen, Zwiebeln kurz anbraten und die Eiermasse darüber gießen.',
      'Bei mittlerer Hitze stocken lassen, Tomatenwürfel und geriebenen Käse auf eine Hälfte streuen.',
      'Sobald der Käse schmilzt, das Omelett zusammenklappen und sofort genießen.'
    ]
  },
  {
    id: 'kichererbsen-curry',
    title: 'Cremiges Kichererbsen-Spinat-Curry',
    subtitle: 'Duftendes Kokos-Curry in 25 Minuten auf dem Tisch',
    emoji: '🍛',
    gradient: 'linear-gradient(135deg, #E9C46A 0%, #2A9D8F 100%)',
    timeMin: 25,
    servings: 3,
    difficulty: 'Einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell', 'One-Pot'],
    ingredients: [
      { key: 'kichererbsen', name: 'Kichererbsen', qty: 1, unit: 'Dose' },
      { key: 'kokosmilch', name: 'Kokosmilch', qty: 1, unit: 'Dose' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'spinat', name: 'Spinat', qty: 150, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'currypulver', name: 'Currypulver / Paste', qty: 2, unit: 'EL' },
      { key: 'reis', name: 'Reis', qty: 200, unit: 'g' }
    ],
    steps: [
      'Reis nach Packungsanweisung in leicht gesalzenem Wasser kochen.',
      'Zwiebel und Knoblauch würfeln und in etwas Öl in einem Topf glasig dünsten. Currypulver kurz mitrösten.',
      'Abgetropfte Kichererbsen, gehackte Tomaten und Kokosmilch hinzufügen und 12 Minuten sanft köcheln lassen.',
      'Frischen Spinat unterheben und zusammenfallen lassen. Mit Salz, Pfeffer und optional einem Spritzer Zitrone abschmecken.',
      'Zusammen mit dem dampfenden Reis servieren.'
    ]
  },
  {
    id: 'caprese-toast',
    title: 'Knuspriger Caprese-Ofentoast',
    subtitle: 'Goldbraunes Brot mit geschmolzenem Mozzarella & Tomate',
    emoji: '🥖',
    gradient: 'linear-gradient(135deg, #52B788 0%, #E76F51 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'brot', name: 'Brot / Toast', qty: 4, unit: 'Scheiben' },
      { key: 'mozzarella', name: 'Mozzarella', qty: 1, unit: 'Packung' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'pesto', name: 'Pesto', qty: 2, unit: 'EL' },
      { key: 'basilikum', name: 'Basilikum', qty: 0.5, unit: 'Bund' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 1, unit: 'EL', staple: true }
    ],
    steps: [
      'Backofen auf 200 °C Ober-/Unterhitze vorheizen.',
      'Brotscheiben dünn mit Pesto bestreichen.',
      'Tomaten und Mozzarella in Scheiben schneiden und dachziegelartig auf dem Brot verteilen.',
      'Im Ofen 8–10 Minuten backen, bis der Mozzarella goldgelb blubbert.',
      'Mit frischem Basilikum, Pfeffer und ein paar Tropfen Olivenöl vollenden.'
    ]
  },
  {
    id: 'bratkartoffel-pfanne',
    title: 'Rustikale Bauernpfanne mit Spiegelei',
    subtitle: 'Knusprige Kartoffeln, Zwiebeln & würziger Speck',
    emoji: '🥔',
    gradient: 'linear-gradient(135deg, #DDA15E 0%, #BC6C25 100%)',
    timeMin: 30,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'One-Pot'],
    ingredients: [
      { key: 'kartoffeln', name: 'Kartoffeln', qty: 500, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'speck', name: 'Speck / Schinken', qty: 120, unit: 'g' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'butter', name: 'Butter', qty: 20, unit: 'g' },
      { key: 'petersilie', name: 'Petersilie', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Kartoffeln schälen (oder gründlich waschen) und in dünne Scheiben schneiden.',
      'In einer großen Pfanne mit Butter bei mittlerer Hitze ca. 15 Minuten goldbraun braten, erst wenden wenn sich eine Kruste bildet.',
      'Zwiebel in Ringe schneiden und zusammen mit den Speckwürfeln die letzten 6 Minuten knusprig mitbraten.',
      'Kräftig mit Salz, Pfeffer und Majoran würzen. Parallel zwei Spiegeleier braten.',
      'Kartoffelpfanne mit frischer Petersilie bestreuen und mit den Spiegeleiern anrichten.'
    ]
  },
  {
    id: 'asia-gemuese-reis',
    title: 'Schneller Gebratener Gemüse-Reis',
    subtitle: 'Knackiges Gemüse, Rührei und würzige Sojasoße',
    emoji: '🍚',
    gradient: 'linear-gradient(135deg, #2A9D8F 0%, #E9C46A 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Vegetarisch', 'Schnell', 'One-Pot'],
    ingredients: [
      { key: 'reis', name: 'Reis', qty: 200, unit: 'g' },
      { key: 'karotten', name: 'Karotten', qty: 2, unit: 'Stk' },
      { key: 'erbsen', name: 'TK-Erbsen', qty: 120, unit: 'g' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'fruehlingszwiebeln', name: 'Frühlingszwiebeln', qty: 0.5, unit: 'Bund' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'sojasosse', name: 'Sojasoße', qty: 3, unit: 'EL' }
    ],
    steps: [
      'Reis kochen (oder idealerweise gekochten Reis vom Vortag verwenden).',
      'Karotten in feine Würfel und Frühlingszwiebeln in Ringe schneiden.',
      'In einem Wok oder einer großen Pfanne Karotten, Knoblauch und TK-Erbsen 4 Minuten scharf anbraten.',
      'Gemüse an den Rand schieben, verquirlte Eier in die Mitte geben und stocken lassen.',
      'Reis und Sojasoße untermischen, alles 3 Minuten kräftig durchschwenken und mit Frühlingszwiebeln toppen.'
    ]
  },
  {
    id: 'haehnchen-sahne-pasta',
    title: 'Hähnchen-Champignon-Rahmpasta',
    subtitle: 'Zartes Hähnchen in samtiger Pilz-Sahne-Soße',
    emoji: '🍗',
    gradient: 'linear-gradient(135deg, #D4A373 0%, #A98467 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'Schnell', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'haehnchen', name: 'Hähnchenbrust', qty: 300, unit: 'g' },
      { key: 'champignons', name: 'Champignons', qty: 200, unit: 'g' },
      { key: 'sahne', name: 'Sahne', qty: 200, unit: 'ml' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'parmesan', name: 'Parmesan', qty: 40, unit: 'g' }
    ],
    steps: [
      'Nudeln in Salzwasser bissfest garen.',
      'Hähnchenbrust in mundgerechte Streifen schneiden, Champignons in Scheiben und Zwiebel würfeln.',
      'Hähnchen kräftig anbraten, mit Salz und Pfeffer würzen und kurz herausnehmen.',
      'Im selben Bratensatz Zwiebeln, Knoblauch und Champignons goldbraun braten. Mit Sahne ablöschen und 5 Minuten einkochen.',
      'Hähnchen, Parmesan und Nudeln in der Soße schwenken und heiß servieren.'
    ]
  },
  {
    id: 'griechischer-salat',
    title: 'Knackiger Griechischer Bauernsalat',
    subtitle: 'Frisch, mediterran und in 10 Minuten angerichtet',
    emoji: '🥗',
    gradient: 'linear-gradient(135deg, #40916C 0%, #74C69D 100%)',
    timeMin: 10,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Low-Carb'],
    ingredients: [
      { key: 'gurke', name: 'Gurke', qty: 1, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 3, unit: 'Stk' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'feta', name: 'Feta', qty: 150, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 0.5, unit: 'Stk' },
      { key: 'oliven', name: 'Oliven', qty: 80, unit: 'g' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true },
      { key: 'essig', name: 'Balsamico / Essig', qty: 1, unit: 'EL', staple: true }
    ],
    steps: [
      'Gurke, Tomaten und Paprika in grobe, mundgerechte Stücke schneiden.',
      'Zwiebel in sehr feine Halbringe hobeln.',
      'Alles zusammen mit den Oliven in eine große Schüssel geben.',
      'Aus Olivenöl, Essig, Oregano, Salz und Pfeffer ein schnelles Dressing verrühren und unterheben.',
      'Feta in Würfeln oder als Block obenauf legen und nochmals mit etwas Olivenöl beträufeln.'
    ]
  },
  {
    id: 'pfannkuchen',
    title: 'Goldbraune Klassische Pfannkuchen',
    subtitle: 'Luftig-dünn mit nur 5 Grundzutaten',
    emoji: '🥞',
    gradient: 'linear-gradient(135deg, #F6BD60 0%, #E07A5F 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Frühstück', 'Süß'],
    ingredients: [
      { key: 'mehl', name: 'Mehl', qty: 150, unit: 'g' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'milch', name: 'Milch', qty: 250, unit: 'ml' },
      { key: 'butter', name: 'Butter', qty: 20, unit: 'g' },
      { key: 'zucker', name: 'Zucker', qty: 1, unit: 'EL', staple: true }
    ],
    steps: [
      'Mehl, Eier, Milch, eine Prise Salz und nach Belieben 1 EL Zucker mit dem Schneebesen klümpchenfrei verrühren.',
      'Den Teig 5 Minuten quellen lassen.',
      'Etwas Butter in einer Pfanne schmelzen und eine Kelle Teig dünn darin verteilen.',
      'Bei mittlerer Hitze 1–2 Minuten goldgelb backen, wenden und von der zweiten Seite fertig backen.',
      'Mit Apfelmus, Beeren, Honig oder herzhaft mit Käse genießen.'
    ]
  },
  {
    id: 'rote-linsen-suppe',
    title: 'Samtige Rote-Linsen-Suppe',
    subtitle: 'Wärmend, eiweißreich und herrlich zitronig',
    emoji: '🍲',
    gradient: 'linear-gradient(135deg, #E76F51 0%, #F4A261 100%)',
    timeMin: 25,
    servings: 3,
    difficulty: 'Einfach',
    tags: ['Vegan', 'Vegetarisch', 'One-Pot', 'Schnell'],
    ingredients: [
      { key: 'linsen', name: 'Rote Linsen', qty: 200, unit: 'g' },
      { key: 'karotten', name: 'Karotten', qty: 2, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'tomatenmark', name: 'Tomatenmark', qty: 2, unit: 'EL' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 1, unit: 'L' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Zwiebel, Knoblauch und Karotten grob würfeln; rote Linsen gründlich abspülen.',
      'Zwiebeln und Karotten in etwas Öl anschwitzen, Knoblauch und Tomatenmark kurz mitrösten.',
      'Linsen und heiße Gemüsebrühe zugeben und 15 Minuten köcheln lassen, bis alles weich ist.',
      'Suppe cremig pürieren und mit frischem Zitronensaft, Salz, Pfeffer und etwas Kreuzkümmel abschmecken.'
    ]
  },
  {
    id: 'lachs-brokkoli-blech',
    title: 'Ofen-Lachs mit Zitronen-Brokkoli & Kartoffeln',
    subtitle: 'Gesundes Feierabendgericht komplett von einem Blech',
    emoji: '🐟',
    gradient: 'linear-gradient(135deg, #2A9D8F 0%, #457B9D 100%)',
    timeMin: 30,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'One-Pot'],
    ingredients: [
      { key: 'lachs', name: 'Lachsfilet', qty: 300, unit: 'g' },
      { key: 'brokkoli', name: 'Brokkoli', qty: 1, unit: 'Stk' },
      { key: 'kartoffeln', name: 'Kartoffeln', qty: 400, unit: 'g' },
      { key: 'zitrone', name: 'Zitrone', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true }
    ],
    steps: [
      'Backofen auf 200 °C Umluft vorheizen.',
      'Kartoffeln in Spalten schneiden, mit Olivenöl, Salz und Pfeffer mischen und 15 Minuten vorbacken.',
      'Brokkoli in Röschen teilen, mit gehacktem Knoblauch und etwas Öl vermengen.',
      'Brokkoli und Lachsfilets zu den Kartoffeln aufs Blech legen, Zitronenscheiben auf den Lachs legen.',
      'Weitere 12–15 Minuten garen, bis der Lachs saftig-zart und der Brokkoli leicht geröstet ist.'
    ]
  },
  {
    id: 'gnocchi-pfanne',
    title: 'Knusprige Gnocchi-Zucchini-Pfanne',
    subtitle: 'Außen kross, innen weich — mit Pesto & Mozzarella',
    emoji: '🥟',
    gradient: 'linear-gradient(135deg, #52B788 0%, #40916C 100%)',
    timeMin: 18,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'One-Pot'],
    ingredients: [
      { key: 'gnocchi', name: 'Gnocchi', qty: 400, unit: 'g' },
      { key: 'zucchini', name: 'Zucchini', qty: 1, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'pesto', name: 'Pesto', qty: 3, unit: 'EL' },
      { key: 'mozzarella', name: 'Mozzarella', qty: 1, unit: 'Packung' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 2, unit: 'EL', staple: true }
    ],
    steps: [
      'Gnocchi ohne Vorkochen in heißem Olivenöl ca. 6 Minuten rundum goldbraun anbraten.',
      'Zucchini in Halbmonde schneiden und 4 Minuten mitbraten.',
      'Gewürfelte Tomaten und Pesto unterheben, kurz erwärmen.',
      'Gezupften Mozzarella darüber verteilen, 2 Minuten schmelzen lassen und sofort servieren.'
    ]
  },
  {
    id: 'chili-con-carne',
    title: 'Feuriges Chili con Carne',
    subtitle: 'Herzhafter Klassiker mit Kidneybohnen und Mais',
    emoji: '🌶️',
    gradient: 'linear-gradient(135deg, #BC4749 0%, #E07A5F 100%)',
    timeMin: 35,
    servings: 4,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'One-Pot'],
    ingredients: [
      { key: 'hackfleisch', name: 'Hackfleisch', qty: 400, unit: 'g' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 2, unit: 'Dose' },
      { key: 'kidneybohnen', name: 'Kidneybohnen', qty: 1, unit: 'Dose' },
      { key: 'mais', name: 'Mais (Dose)', qty: 1, unit: 'Dose' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'tomatenmark', name: 'Tomatenmark', qty: 2, unit: 'EL' }
    ],
    steps: [
      'Zwiebel, Knoblauch und Paprika fein würfeln.',
      'Hackfleisch in einem großen Topf krümelig anbraten, dann Zwiebeln, Knoblauch und Tomatenmark mitrösten.',
      'Mit den gehackten Tomaten ablöschen, Paprika zugeben und 15 Minuten köcheln lassen.',
      'Abgespülte Kidneybohnen und Mais einrühren, weitere 8 Minuten ziehen lassen.',
      'Mit Chili, Kreuzkümmel, Salz und einer Prise Kakao abschmecken. Mit Reis oder Brot servieren.'
    ]
  },
  {
    id: 'avocado-ei-toast',
    title: 'Smashed Avocado & Ei auf Röstbrot',
    subtitle: 'Frisches Power-Frühstück in 8 Minuten',
    emoji: '🥑',
    gradient: 'linear-gradient(135deg, #74C69D 0%, #2D6A4F 100%)',
    timeMin: 8,
    servings: 1,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Frühstück'],
    ingredients: [
      { key: 'brot', name: 'Brot / Toast', qty: 2, unit: 'Scheiben' },
      { key: 'avocado', name: 'Avocado', qty: 1, unit: 'Stk' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.25, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 1, unit: 'Stk' }
    ],
    steps: [
      'Brotscheiben goldbraun toasten.',
      'Avocado halbieren, Fruchtfleisch mit einer Gabel zerdrücken und mit Zitronensaft, Salz und Pfeffer würzen.',
      'Eier nach Wunsch als Spiegelei oder weichgekocht zubereiten.',
      'Avocadocreme dick auf den Toast streichen, Eier und kleine Tomatenwürfel darauf anrichten.'
    ]
  },
  {
    id: 'beeren-porridge',
    title: 'Warmes Bananen-Beeren-Porridge',
    subtitle: 'Cremige Haferflocken mit karamellisierter Banane',
    emoji: '🥣',
    gradient: 'linear-gradient(135deg, #9D4EDD 0%, #F28482 100%)',
    timeMin: 10,
    servings: 1,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Frühstück', 'Süß'],
    ingredients: [
      { key: 'haferflocken', name: 'Haferflocken', qty: 60, unit: 'g' },
      { key: 'milch', name: 'Milch', qty: 250, unit: 'ml' },
      { key: 'bananen', name: 'Bananen', qty: 1, unit: 'Stk' },
      { key: 'beeren', name: 'Beeren', qty: 80, unit: 'g' },
      { key: 'honig', name: 'Honig / Ahornsirup', qty: 1, unit: 'EL' },
      { key: 'nuesse', name: 'Nüsse / Kerne', qty: 20, unit: 'g' }
    ],
    steps: [
      'Haferflocken mit Milch und einer Prise Zimt in einem kleinen Topf aufkochen.',
      'Bei kleiner Hitze 4–5 Minuten unter Rühren cremig eindicken lassen.',
      'Banane in Scheiben schneiden und die Hälfte direkt unter den warmen Brei rühren.',
      'In eine Schüssel füllen und mit den restlichen Bananen, Beeren, Nüssen und etwas Honig toppen.'
    ]
  },
  {
    id: 'tofu-brokkoli-pfanne',
    title: 'Knuspriger Teriyaki-Tofu mit Brokkoli',
    subtitle: 'Würzige Asia-Pfanne mit Ingwer und Reis',
    emoji: '🥢',
    gradient: 'linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'tofu', name: 'Tofu', qty: 200, unit: 'g' },
      { key: 'brokkoli', name: 'Brokkoli', qty: 1, unit: 'Stk' },
      { key: 'reis', name: 'Reis', qty: 180, unit: 'g' },
      { key: 'sojasosse', name: 'Sojasoße', qty: 4, unit: 'EL' },
      { key: 'ingwer', name: 'Ingwer', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'honig', name: 'Honig / Ahornsirup', qty: 1, unit: 'EL' }
    ],
    steps: [
      'Reis nach Packungsangabe kochen.',
      'Tofu trocken tupfen, in Würfel schneiden und in etwas Öl rundum kross braten.',
      'Brokkoliröschen dazugeben, mit 3 EL Wasser kurz zugedeckt 4 Minuten bissfest dämpfen.',
      'Sojasoße, geriebenen Ingwer, Knoblauch und Ahornsirup verrühren, über Tofu und Brokkoli gießen und kurz karamellisieren lassen.',
      'Über dem warmen Reis anrichten.'
    ]
  },
  {
    id: 'wrap-haehnchen',
    title: 'Frische Hähnchen-Joghurt-Wraps',
    subtitle: 'Knackiger Salat, saftiges Hähnchen & Zitronen-Dip',
    emoji: '🌯',
    gradient: 'linear-gradient(135deg, #52B788 0%, #E9C46A 100%)',
    timeMin: 18,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Schnell', 'Herzhaft'],
    ingredients: [
      { key: 'wraps', name: 'Wraps / Tortillas', qty: 4, unit: 'Stk' },
      { key: 'haehnchen', name: 'Hähnchenbrust', qty: 250, unit: 'g' },
      { key: 'salat', name: 'Blattsalat', qty: 0.5, unit: 'Stk' },
      { key: 'gurke', name: 'Gurke', qty: 0.5, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'joghurt', name: 'Joghurt', qty: 150, unit: 'g' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Hähnchen in Streifen schneiden, mit Paprikapulver, Salz und Pfeffer würzen und 6 Minuten goldbraun braten.',
      'Joghurt mit Zitronensaft, Salz und Pfeffer zu einer frischen Soße verrühren.',
      'Salat waschen, Gurke und Tomaten in Streifen bzw. Würfel schneiden.',
      'Wraps kurz anwärmen, mit Joghurtsoße bestreichen, belegen und fest aufrollen.'
    ]
  },
  {
    id: 'kaese-spinat-pasta',
    title: 'One-Pot Spinat-Frischkäse-Nudeln',
    subtitle: 'Ultracreemig in nur 15 Minuten und kaum Abwasch',
    emoji: '🥬',
    gradient: 'linear-gradient(135deg, #40916C 0%, #95D5B2 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Pasta', 'One-Pot'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'spinat', name: 'Spinat', qty: 200, unit: 'g' },
      { key: 'frischkaese', name: 'Frischkäse', qty: 150, unit: 'g' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Nudeln in Salzwasser kochen und vor dem Abgießen eine Tasse Kochwasser aufbewahren.',
      'Zwiebel und Knoblauch in einer Pfanne glasig dünsten, Spinat dazugeben und zusammenfallen lassen.',
      'Frischkäse und einen Schuss Nudelwasser einrühren, bis eine cremige Soße entsteht.',
      'Nudeln unterheben, mit Zitronenabrieb, Salz, Pfeffer und etwas Muskat abschmecken.'
    ]
  },
  {
    id: 'thunfisch-pasta',
    title: 'Mediterrane Thunfisch-Tomaten-Pasta',
    subtitle: 'Perfektes Vorratskammer-Rezept für spontanen Hunger',
    emoji: '🐟',
    gradient: 'linear-gradient(135deg, #457B9D 0%, #E63946 100%)',
    timeMin: 18,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Schnell', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'thunfisch', name: 'Thunfisch (Dose)', qty: 1, unit: 'Dose' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'oliven', name: 'Oliven', qty: 60, unit: 'g' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 2, unit: 'EL', staple: true }
    ],
    steps: [
      'Nudeln al dente kochen.',
      'Zwiebel und Knoblauch fein hacken und in Olivenöl anschwitzen.',
      'Gehackte Tomaten und Oliven dazugeben und 8 Minuten einkochen.',
      'Abgetropften Thunfisch vorsichtig unterheben, mit Salz, Pfeffer und Chili abschmecken und mit der Pasta mischen.'
    ]
  },
  {
    id: 'couscous-bowl',
    title: 'Bunte Couscous-Feta-Bowl',
    subtitle: 'Quillt in 5 Minuten — ideal fürs Homeoffice oder Meal-Prep',
    emoji: '🥙',
    gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4A261 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'couscous', name: 'Couscous', qty: 150, unit: 'g' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 250, unit: 'ml' },
      { key: 'gurke', name: 'Gurke', qty: 0.5, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'feta', name: 'Feta', qty: 120, unit: 'g' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.5, unit: 'Stk' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 2, unit: 'EL', staple: true }
    ],
    steps: [
      'Couscous mit heißer Gemüsebrühe übergießen, abdecken und 5 Minuten quellen lassen. Mit einer Gabel auflockern.',
      'Gurke, Tomaten und Paprika fein würfeln.',
      'Gemüse, zerbröckelten Feta, Zitronensaft und Olivenöl unter den warmen oder lauwarmen Couscous heben.',
      'Nach Wunsch mit frischer Petersilie oder Minze verfeinern.'
    ]
  },
  {
    id: 'kartoffel-kaese-auflauf',
    title: 'Goldener Kartoffel-Brokkoli-Auflauf',
    subtitle: 'Seelenfutter mit knuspriger Käsekruste aus dem Ofen',
    emoji: '🥘',
    gradient: 'linear-gradient(135deg, #F4A261 0%, #52B788 100%)',
    timeMin: 40,
    servings: 3,
    difficulty: 'Einfach',
    tags: ['Vegetarisch', 'Herzhaft'],
    ingredients: [
      { key: 'kartoffeln', name: 'Kartoffeln', qty: 600, unit: 'g' },
      { key: 'brokkoli', name: 'Brokkoli', qty: 1, unit: 'Stk' },
      { key: 'sahne', name: 'Sahne', qty: 200, unit: 'ml' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 150, unit: 'g' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 150, unit: 'ml' }
    ],
    steps: [
      'Backofen auf 190 °C Umluft vorheizen.',
      'Kartoffeln in dünne Scheiben schneiden und 8 Minuten in Salzwasser vorkochen; Brokkoliröschen die letzten 3 Minuten mitgaren.',
      'Alles abgießen und in eine Auflaufform schichten.',
      'Sahne, Gemüsebrühe, gepressten Knoblauch, Salz, Pfeffer und Muskat verrühren und darüber gießen.',
      'Dick mit Käse bestreuen und 20–25 Minuten goldbraun überbacken.'
    ]
  },
  {
    id: 'apfel-crumble-pfanne',
    title: 'Schneller Apfel-Hafer-Crumble',
    subtitle: 'Warmes Dessert aus der Pfanne oder dem Ofen',
    emoji: '🍎',
    gradient: 'linear-gradient(135deg, #E07A5F 0%, #DDA15E 100%)',
    timeMin: 22,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Süß'],
    ingredients: [
      { key: 'aepfel', name: 'Äpfel', qty: 3, unit: 'Stk' },
      { key: 'haferflocken', name: 'Haferflocken', qty: 80, unit: 'g' },
      { key: 'butter', name: 'Butter', qty: 50, unit: 'g' },
      { key: 'mehl', name: 'Mehl', qty: 40, unit: 'g' },
      { key: 'zucker', name: 'Zucker', qty: 40, unit: 'g' },
      { key: 'nuesse', name: 'Nüsse / Kerne', qty: 30, unit: 'g' }
    ],
    steps: [
      'Ofen auf 190 °C vorheizen. Äpfel entkernen, würfeln und mit etwas Zimt in eine kleine Auflaufform geben.',
      'Haferflocken, Mehl, Zucker, gehackte Nüsse und kalte Butterstückchen mit den Fingern zu groben Streuseln kneten.',
      'Streusel über den Äpfeln verteilen und 18–20 Minuten goldbraun backen.',
      'Warm genießen — optional mit einem Klecks Joghurt!'
    ]
  },
  {
    id: 'zucchini-pasta-carbonara',
    title: 'Schnelle Schinken-Erbsen-Pasta',
    subtitle: 'Cremige Familienpasta in 15 Minuten',
    emoji: '🥓',
    gradient: 'linear-gradient(135deg, #E76F51 0%, #74C69D 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Schnell', 'Pasta', 'Herzhaft'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'speck', name: 'Speck / Schinken', qty: 120, unit: 'g' },
      { key: 'erbsen', name: 'TK-Erbsen', qty: 150, unit: 'g' },
      { key: 'sahne', name: 'Sahne', qty: 150, unit: 'ml' },
      { key: 'parmesan', name: 'Parmesan', qty: 50, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Nudeln in Salzwasser kochen; TK-Erbsen die letzten 3 Minuten direkt im Nudelwasser mitgaren.',
      'Zwiebel fein würfeln und zusammen mit dem Schinken/Speck in einer Pfanne anbraten.',
      'Sahne angießen, 3 Minuten einkochen und geriebenen Parmesan unterrühren.',
      'Nudeln und Erbsen abgießen, in der cremigen Soße schwenken und kräftig pfeffern.'
    ]
  }
];
