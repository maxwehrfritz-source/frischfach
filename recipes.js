// FrischFach — Kuratierte Rezeptdatenbank (78 abwechslungsreiche Alltagsrezepte)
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
  },

  // =========================================================================
  // Pasta & Italienische Klassiker
  // =========================================================================
  {
    id: 'spaghetti-bolognese',
    title: 'Klassische Spaghetti Bolognese',
    subtitle: 'Herzhafte italienische Hackfleischsoße mit Gemüsebasis',
    emoji: '🍝',
    gradient: 'linear-gradient(135deg, #BC4749 0%, #E76F51 100%)',
    timeMin: 35,
    servings: 4,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 400, unit: 'g' },
      { key: 'hackfleisch', name: 'Hackfleisch', qty: 400, unit: 'g' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 2, unit: 'Dose' },
      { key: 'tomatenmark', name: 'Tomatenmark', qty: 2, unit: 'EL' },
      { key: 'karotten', name: 'Karotten', qty: 2, unit: 'Stk' },
      { key: 'sellerie', name: 'Sellerie', qty: 1, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'parmesan', name: 'Parmesan', qty: 60, unit: 'g' }
    ],
    steps: [
      'Zwiebel, Knoblauch, Karotten und Sellerie sehr fein würfeln.',
      'Hackfleisch in einem großen Topf kräftig krümelig anbraten, dann das Gemüse und Tomatenmark 4 Minuten mitrösten.',
      'Gehackte Tomaten und einen Schuss Wasser angießen, mit Salz, Pfeffer und italienischen Kräutern würzen und 20 Minuten sanft köcheln lassen.',
      'Nudeln in Salzwasser al dente kochen, abgießen und mit der Bolognese sowie frisch geriebenem Parmesan servieren.'
    ]
  },
  {
    id: 'spaghetti-aglio-olio',
    title: 'Spaghetti Aglio e Olio',
    subtitle: 'Minimalistischer Klassiker mit Knoblauch, Chili & Petersilie',
    emoji: '🧄',
    gradient: 'linear-gradient(135deg, #E9C46A 0%, #52B788 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 4, unit: 'Zehen' },
      { key: 'chili', name: 'Chili (frisch)', qty: 1, unit: 'Stk' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 5, unit: 'EL', staple: true },
      { key: 'petersilie', name: 'Petersilie', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Spaghetti in gut gesalzenem Wasser al dente kochen und eine halbe Tasse Nudelwasser aufbewahren.',
      'Knoblauch in hauchdünne Scheiben schneiden, Chili und Petersilie fein hacken.',
      'Olivenöl in einer großen Pfanne bei milder Hitze erwärmen, Knoblauch und Chili darin sanft aromatisieren (nicht bräunen).',
      'Nudeln mit etwas Nudelwasser in die Pfanne geben, kräftig schwenken und die Petersilie unterheben.'
    ]
  },
  {
    id: 'pasta-carbonara',
    title: 'Original Pasta Carbonara',
    subtitle: 'Seidig-cremig ganz ohne Sahne — nur mit Ei, Speck & Parmesan',
    emoji: '🥓',
    gradient: 'linear-gradient(135deg, #F4A261 0%, #DDA15E 100%)',
    timeMin: 18,
    servings: 2,
    difficulty: 'Mittel',
    tags: ['Herzhaft', 'Schnell', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'speck', name: 'Speck / Schinken', qty: 150, unit: 'g' },
      { key: 'eier', name: 'Eier', qty: 3, unit: 'Stk' },
      { key: 'parmesan', name: 'Parmesan', qty: 70, unit: 'g' }
    ],
    steps: [
      'Nudeln in Salzwasser al dente kochen und eine Tasse Nudelwasser auffangen.',
      'Speck in einer Pfanne ohne zusätzliches Fett goldbraun und knusprig auslassen, Pfanne vom Herd nehmen.',
      'Eier mit fein geriebenem Parmesan und reichlich frisch gemahlenem schwarzen Pfeffer verquirlen.',
      'Heiße Nudeln zum Speck geben, Ei-Käse-Mischung samt etwas Nudelwasser zügig unterrühren, bis eine glänzende Creme entsteht (nicht mehr kochen!).'
    ]
  },
  {
    id: 'lasagne-klassisch',
    title: 'Klassische Ofen-Lasagne',
    subtitle: 'Schicht für Schicht Bolognese, Béchamel & goldbrauner Käse',
    emoji: '🥘',
    gradient: 'linear-gradient(135deg, #BC4749 0%, #F4A261 100%)',
    timeMin: 55,
    servings: 4,
    difficulty: 'Mittel',
    tags: ['Herzhaft', 'Pasta'],
    ingredients: [
      { key: 'lasagneplatten', name: 'Lasagneplatten', qty: 250, unit: 'g' },
      { key: 'hackfleisch', name: 'Hackfleisch', qty: 450, unit: 'g' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 2, unit: 'Dose' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'butter', name: 'Butter', qty: 40, unit: 'g' },
      { key: 'mehl', name: 'Mehl', qty: 40, unit: 'g' },
      { key: 'milch', name: 'Milch', qty: 500, unit: 'ml' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 180, unit: 'g' }
    ],
    steps: [
      'Zwiebel und Knoblauch würfeln, mit Hackfleisch anbraten, gehackte Tomaten zugeben und 15 Minuten würzig einkochen.',
      'Für die Béchamel Butter schmelzen, Mehl kurz anschwitzen und unter ständigem Rühren nach und nach Milch angießen. Mit Salz, Pfeffer und Muskat abschmecken.',
      'Backofen auf 190 °C Ober-/Unterhitze vorheizen. In einer Auflaufform abwechselnd Hacksoße, Lasagneplatten und Béchamel schichten.',
      'Mit Béchamel und geriebenem Käse abschließen und ca. 30–35 Minuten goldbraun backen.'
    ]
  },
  {
    id: 'tortellini-alla-panna',
    title: 'Cremige Tortellini alla Panna',
    subtitle: 'In 15 Minuten fertig — der Liebling für schnelle Abende',
    emoji: '🥟',
    gradient: 'linear-gradient(135deg, #E9C46A 0%, #E76F51 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Herzhaft', 'Schnell', 'Pasta'],
    ingredients: [
      { key: 'tortellini', name: 'Tortellini / Ravioli', qty: 400, unit: 'g' },
      { key: 'speck', name: 'Speck / Schinken', qty: 100, unit: 'g' },
      { key: 'sahne', name: 'Sahne', qty: 200, unit: 'ml' },
      { key: 'erbsen', name: 'TK-Erbsen', qty: 100, unit: 'g' },
      { key: 'parmesan', name: 'Parmesan', qty: 50, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Tortellini nach Packungsanweisung in leicht gesalzenem Wasser garen.',
      'Zwiebel fein würfeln und mit dem Schinken in etwas Butter oder Öl 3 Minuten anbraten.',
      'Sahne und TK-Erbsen angießen, 4 Minuten sanft köcheln lassen und Parmesan unterrühren.',
      'Tortellini abgießen, in der Soße schwenken und mit Muskat, Salz und Pfeffer abschmecken.'
    ]
  },
  {
    id: 'pesto-rucola-pasta',
    title: 'Blitz-Pesto-Pasta mit Tomaten & Rucola',
    subtitle: 'Aromatisch, frisch und in 12 Minuten auf dem Teller',
    emoji: '🌿',
    gradient: 'linear-gradient(135deg, #2D6A4F 0%, #74C69D 100%)',
    timeMin: 12,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'pesto', name: 'Pesto', qty: 4, unit: 'EL' },
      { key: 'tomaten', name: 'Tomaten', qty: 3, unit: 'Stk' },
      { key: 'rucola', name: 'Rucola', qty: 60, unit: 'g' },
      { key: 'parmesan', name: 'Parmesan', qty: 40, unit: 'g' },
      { key: 'nuesse', name: 'Nüsse / Kerne', qty: 25, unit: 'g' }
    ],
    steps: [
      'Nudeln in Salzwasser al dente kochen und etwas Kochwasser aufbewahren.',
      'Nüsse oder Pinienkerne in einer trockenen Pfanne kurz goldbraun rösten, Tomaten halbieren oder würfeln.',
      'Heiße Nudeln mit Pesto und 2–3 EL Nudelwasser vermengen, Tomaten und Rucola locker unterheben.',
      'Mit Parmesan und den gerösteten Kernen bestreuen.'
    ]
  },
  {
    id: 'zitronen-lachs-pasta',
    title: 'Cremige Zitronen-Lachs-Pasta',
    subtitle: 'Zarter Lachs trifft auf frische Zitrone, Spinat & Dill',
    emoji: '🍋',
    gradient: 'linear-gradient(135deg, #457B9D 0%, #E9C46A 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Schnell', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'lachs', name: 'Lachsfilet', qty: 250, unit: 'g' },
      { key: 'sahne', name: 'Sahne', qty: 200, unit: 'ml' },
      { key: 'spinat', name: 'Spinat', qty: 100, unit: 'g' },
      { key: 'zitrone', name: 'Zitrone', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'dill', name: 'Dill', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Pasta al dente kochen. Lachs in mundgerechte Würfel schneiden.',
      'Lachs in etwas Öl rundum 2–3 Minuten sanft anbraten, Knoblauch kurz dazugeben.',
      'Mit Sahne und etwas Zitronensaft ablöschen, Spinat unterheben und 3 Minuten köcheln lassen.',
      'Nudeln, Zitronenabrieb und fein gehackten Dill unterheben, mit Salz und Pfeffer abschmecken.'
    ]
  },
  {
    id: 'champignon-risotto',
    title: 'Cremiges Champignon-Risotto',
    subtitle: 'Schlotzig gerührt mit Parmesan, Butter & gerösteten Pilzen',
    emoji: '🍄',
    gradient: 'linear-gradient(135deg, #A98467 0%, #D4A373 100%)',
    timeMin: 30,
    servings: 2,
    difficulty: 'Mittel',
    tags: ['Vegetarisch', 'One-Pot'],
    ingredients: [
      { key: 'reis', name: 'Reis', qty: 200, unit: 'g' },
      { key: 'champignons', name: 'Champignons / Pilze', qty: 250, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 750, unit: 'ml' },
      { key: 'parmesan', name: 'Parmesan', qty: 60, unit: 'g' },
      { key: 'butter', name: 'Butter', qty: 30, unit: 'g' }
    ],
    steps: [
      'Champignons in Scheiben schneiden und in etwas Butter kräftig goldbraun braten; beiseitestellen.',
      'Zwiebel und Knoblauch fein würfeln, im Topf glasig dünsten und den Reis 2 Minuten mit anschwitzen.',
      'Nach und nach heiße Gemüsebrühe schöpfkellenweise angießen und unter regelmäßigem Rühren ca. 18 Minuten cremig garen.',
      'Gebratene Pilze, kalte Butter und geriebenen Parmesan unterheben, 2 Minuten ruhen lassen und servieren.'
    ]
  },
  {
    id: 'penne-arrabbiata',
    title: 'Feurige Penne all’Arrabbiata',
    subtitle: 'Würzige italienische Tomaten-Chili-Pasta',
    emoji: '🌶️',
    gradient: 'linear-gradient(135deg, #E63946 0%, #BC4749 100%)',
    timeMin: 18,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell', 'Pasta'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 3, unit: 'Zehen' },
      { key: 'chili', name: 'Chili (frisch)', qty: 1, unit: 'Stk' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true },
      { key: 'basilikum', name: 'Basilikum', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Penne in Salzwasser al dente kochen.',
      'Knoblauch und Chili fein hacken und in Olivenöl 2 Minuten sanft anbraten.',
      'Gehackte Tomaten dazugeben, mit Salz und einer Prise Zucker abschmecken und 10 Minuten dicklich einkochen.',
      'Nudeln mit der scharfen Soße mischen und mit frischem Basilikum anrichten.'
    ]
  },
  {
    id: 'ofen-feta-pasta',
    title: 'Ofen-Feta-Tomaten-Pasta',
    subtitle: 'Geschmolzener Feta und geröstete Tomaten direkt aus dem Ofen',
    emoji: '🧀',
    gradient: 'linear-gradient(135deg, #E76F51 0%, #F4A261 100%)',
    timeMin: 30,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Pasta', 'One-Pot'],
    ingredients: [
      { key: 'nudeln', name: 'Nudeln / Pasta', qty: 250, unit: 'g' },
      { key: 'feta', name: 'Feta', qty: 200, unit: 'g' },
      { key: 'tomaten', name: 'Tomaten', qty: 400, unit: 'g' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 3, unit: 'Zehen' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 4, unit: 'EL', staple: true },
      { key: 'basilikum', name: 'Basilikum', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Backofen auf 200 °C Ober-/Unterhitze vorheizen. Feta im Ganzen in die Mitte einer Auflaufform legen.',
      'Tomaten und Knoblauchzehen rundherum verteilen, alles mit Olivenöl beträufeln und mit Salz, Pfeffer und Oregano würzen.',
      '22–25 Minuten backen, bis die Tomaten aufplatzen und der Feta goldbraun und weich ist. Währenddessen Pasta kochen.',
      'Feta und Tomaten mit einer Gabel zu einer cremigen Soße zerdrücken, gekochte Nudeln und Basilikum unterheben.'
    ]
  },

  // =========================================================================
  // Deutsche Hausmannskost & Herzhaftes
  // =========================================================================
  {
    id: 'kaesespaetzle',
    title: 'Allgäuer Käsespätzle mit Röstzwiebeln',
    subtitle: 'Herzhaft, fädenziehend und goldbraun getoppt',
    emoji: '🧀',
    gradient: 'linear-gradient(135deg, #DDA15E 0%, #F6BD60 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Herzhaft'],
    ingredients: [
      { key: 'spaetzle', name: 'Spätzle', qty: 400, unit: 'g' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 180, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 2, unit: 'Stk' },
      { key: 'butter', name: 'Butter', qty: 30, unit: 'g' },
      { key: 'schnittlauch', name: 'Schnittlauch', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Zwiebeln in feine Ringe schneiden und in etwas Butter bei mittlerer Hitze 8–10 Minuten goldbraun und knusprig braten; herausnehmen.',
      'Spätzle in der Pfanne mit der restlichen Butter und 3 EL Wasser kurz heiß schwenken.',
      'Geriebenen Käse portionsweise unterheben, bis er cremig geschmolzen ist. Mit Pfeffer und Muskat würzen.',
      'Mit den knusprigen Röstzwiebeln und frischem Schnittlauch bestreuen.'
    ]
  },
  {
    id: 'krautschupfnudeln',
    title: 'Deftige Sauerkraut-Schupfnudel-Pfanne',
    subtitle: 'Krosse Schupfnudeln mit würzigem Kraut & Speck',
    emoji: '🥘',
    gradient: 'linear-gradient(135deg, #BC6C25 0%, #DDA15E 100%)',
    timeMin: 18,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Herzhaft', 'Schnell', 'One-Pot'],
    ingredients: [
      { key: 'schupfnudeln', name: 'Schupfnudeln', qty: 500, unit: 'g' },
      { key: 'sauerkraut', name: 'Sauerkraut', qty: 300, unit: 'g' },
      { key: 'speck', name: 'Speck / Schinken', qty: 120, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'butter', name: 'Butter', qty: 20, unit: 'g' }
    ],
    steps: [
      'Speckwürfel und gewürfelte Zwiebel in einer großen Pfanne kross anbraten.',
      'Butter und Schupfnudeln dazugeben und 6 Minuten rundum goldbraun braten.',
      'Abgetropftes Sauerkraut unterheben, mit Pfeffer, Paprikapulver und optional etwas Kümmel würzen und 5 Minuten mitbraten.'
    ]
  },
  {
    id: 'flammkuchen-klassisch',
    title: 'Knuspriger Elsässer Flammkuchen',
    subtitle: 'Hauchdünner Boden mit Schmand, Speck & Zwiebelringen',
    emoji: '🫓',
    gradient: 'linear-gradient(135deg, #E07A5F 0%, #F2CC8F 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Herzhaft', 'Schnell'],
    ingredients: [
      { key: 'flammkuchenteig', name: 'Flammkuchenteig', qty: 1, unit: 'Packung' },
      { key: 'schmand', name: 'Schmand / Crème fraîche', qty: 180, unit: 'g' },
      { key: 'speck', name: 'Speck / Schinken', qty: 120, unit: 'g' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'schnittlauch', name: 'Schnittlauch', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Backofen auf 220 °C Ober-/Unterhitze (oder 200 °C Umluft) kräftig vorheizen.',
      'Flammkuchenteig auf einem Blech ausrollen. Schmand mit Salz, Pfeffer und etwas Muskat verrühren und gleichmäßig aufstreichen.',
      'Zwiebel in sehr feine Ringe hobeln und zusammen mit dem Speck darauf verteilen.',
      '12–15 Minuten kross backen, bis die Ränder leicht bräunen. Mit Schnittlauch bestreuen.'
    ]
  },
  {
    id: 'pellkartoffeln-kraeuterquark',
    title: 'Pellkartoffeln mit frischem Kräuterquark',
    subtitle: 'Einfach, gesund und herrlich cremig',
    emoji: '🥔',
    gradient: 'linear-gradient(135deg, #52B788 0%, #D4A373 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'kartoffeln', name: 'Kartoffeln', qty: 600, unit: 'g' },
      { key: 'quark', name: 'Quark / Skyr', qty: 250, unit: 'g' },
      { key: 'joghurt', name: 'Joghurt', qty: 100, unit: 'g' },
      { key: 'schnittlauch', name: 'Schnittlauch', qty: 0.5, unit: 'Bund' },
      { key: 'petersilie', name: 'Petersilie', qty: 0.5, unit: 'Bund' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 0.5, unit: 'Stk' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.25, unit: 'Stk' }
    ],
    steps: [
      'Kartoffeln gründlich waschen und in Salzwasser ca. 20 Minuten gar kochen.',
      'Quark mit Joghurt und einem Spritzer Zitronensaft glattrühren.',
      'Schnittlauch, Petersilie und die halbe Zwiebel sehr fein hacken, unterheben und kräftig mit Salz und Pfeffer abschmecken.',
      'Heiße Kartoffeln mit dem Kräuterquark (und nach Wunsch etwas Leinöl oder Butter) servieren.'
    ]
  },
  {
    id: 'frikadellen-klassisch',
    title: 'Saftige Hausgemachte Frikadellen',
    subtitle: 'Außen kross, innen locker — warm oder kalt ein Hit',
    emoji: '🥩',
    gradient: 'linear-gradient(135deg, #9C6644 0%, #BC4749 100%)',
    timeMin: 25,
    servings: 3,
    difficulty: 'Einfach',
    tags: ['Herzhaft'],
    ingredients: [
      { key: 'hackfleisch', name: 'Hackfleisch', qty: 500, unit: 'g' },
      { key: 'brot', name: 'Brot / Toast', qty: 2, unit: 'Scheiben' },
      { key: 'eier', name: 'Eier', qty: 1, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'senf', name: 'Senf', qty: 1, unit: 'EL' },
      { key: 'petersilie', name: 'Petersilie', qty: 0.5, unit: 'Bund' },
      { key: 'milch', name: 'Milch', qty: 60, unit: 'ml' }
    ],
    steps: [
      'Brot kurz in der Milch einweichen und anschließend gut ausdrücken.',
      'Zwiebel fein würfeln (optional kurz glasig dünsten), Petersilie hacken.',
      'Alle Zutaten mit Hackfleisch, Ei, Senf, Salz, Pfeffer und Paprikapulver gut verkneten und 6–8 flache Frikadellen formen.',
      'In einer Pfanne mit etwas Öl bei mittlerer Hitze je Seite ca. 5–6 Minuten goldbraun braten.'
    ]
  },
  {
    id: 'currywurst-pommes',
    title: 'Hausgemachte Currywurst mit Pommes',
    subtitle: 'Mit fruchtig-würziger selbstgekochter Currysoße',
    emoji: '🍟',
    gradient: 'linear-gradient(135deg, #E76F51 0%, #E9C46A 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Herzhaft'],
    ingredients: [
      { key: 'bratwurst', name: 'Bratwurst', qty: 4, unit: 'Stk' },
      { key: 'pommes', name: 'TK-Pommes / Wedges', qty: 400, unit: 'g' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'tomatenmark', name: 'Tomatenmark', qty: 1, unit: 'EL' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'currypulver', name: 'Currypulver / Paste', qty: 2, unit: 'EL' },
      { key: 'honig', name: 'Honig / Ahornsirup', qty: 1, unit: 'EL' }
    ],
    steps: [
      'Pommes im Backofen oder in der Heißluftfritteuse knusprig backen.',
      'Zwiebel fein würfeln, in etwas Öl anschwitzen, Tomatenmark und Currypulver kurz mitrösten.',
      'Gehackte Tomaten, Honig und einen Spritzer Essig zugeben, 10 Minuten köcheln lassen und fein pürieren.',
      'Bratwürste goldbraun braten, in Scheiben schneiden, mit heißer Currysoße übergießen und mit extra Currypulver bestäuben.'
    ]
  },
  {
    id: 'kaese-lauch-suppe',
    title: 'Herzhafte Käse-Lauch-Suppe mit Hack',
    subtitle: 'Der cremige Party- und Feierabend-Klassiker',
    emoji: '🍲',
    gradient: 'linear-gradient(135deg, #74C69D 0%, #E9C46A 100%)',
    timeMin: 25,
    servings: 4,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'One-Pot'],
    ingredients: [
      { key: 'lauch', name: 'Lauch / Porree', qty: 2, unit: 'Stk' },
      { key: 'hackfleisch', name: 'Hackfleisch', qty: 400, unit: 'g' },
      { key: 'frischkaese', name: 'Frischkäse', qty: 200, unit: 'g' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 1, unit: 'L' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' }
    ],
    steps: [
      'Lauch gründlich waschen und in feine Ringe schneiden; Zwiebel und Knoblauch würfeln.',
      'Hackfleisch im großen Topf krümelig anbraten, Zwiebeln, Knoblauch und Lauch 4 Minuten mitdünsten.',
      'Mit heißer Gemüsebrühe ablöschen und 10 Minuten köcheln lassen.',
      'Frischkäse (oder Schmelzkäse) einrühren, bis die Suppe samtig ist. Mit Salz, Pfeffer und Muskat abschmecken.'
    ]
  },
  {
    id: 'kartoffelsuppe-wuerstchen',
    title: 'Omas Cremige Kartoffelsuppe',
    subtitle: 'Wärmender Eintopf mit Wurzelgemüse & Wiener Würstchen',
    emoji: '🥔',
    gradient: 'linear-gradient(135deg, #DDA15E 0%, #52B788 100%)',
    timeMin: 30,
    servings: 4,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'One-Pot'],
    ingredients: [
      { key: 'kartoffeln', name: 'Kartoffeln', qty: 700, unit: 'g' },
      { key: 'karotten', name: 'Karotten', qty: 2, unit: 'Stk' },
      { key: 'lauch', name: 'Lauch / Porree', qty: 1, unit: 'Stk' },
      { key: 'sellerie', name: 'Sellerie', qty: 1, unit: 'Stk' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 1, unit: 'L' },
      { key: 'sahne', name: 'Sahne', qty: 100, unit: 'ml' },
      { key: 'wiener', name: 'Wiener / Bockwurst', qty: 4, unit: 'Stk' },
      { key: 'petersilie', name: 'Petersilie', qty: 0.5, unit: 'Bund' }
    ],
    steps: [
      'Kartoffeln, Karotten, Sellerie und Lauch schälen bzw. putzen und grob würfeln.',
      'Gemüse in etwas Butter kurz anschwitzen, mit Gemüsebrühe aufgießen und 18–20 Minuten weich kochen.',
      'Suppe grob oder fein pürieren, Sahne unterrühren und mit Majoran, Muskat, Salz und Pfeffer abschmecken.',
      'Wiener in Scheiben schneiden, in der heißen Suppe 3 Minuten ziehen lassen und mit Petersilie servieren.'
    ]
  },
  {
    id: 'senfeier-kartoffeln',
    title: 'Klassische Eier in Senfsoße',
    subtitle: 'Cremige Senfsoße mit wachsweichen Eiern & Kartoffeln',
    emoji: '🥚',
    gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4A261 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Vegetarisch', 'Herzhaft'],
    ingredients: [
      { key: 'eier', name: 'Eier', qty: 4, unit: 'Stk' },
      { key: 'kartoffeln', name: 'Kartoffeln', qty: 500, unit: 'g' },
      { key: 'butter', name: 'Butter', qty: 30, unit: 'g' },
      { key: 'mehl', name: 'Mehl', qty: 30, unit: 'g' },
      { key: 'milch', name: 'Milch', qty: 200, unit: 'ml' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 250, unit: 'ml' },
      { key: 'senf', name: 'Senf', qty: 2, unit: 'EL' }
    ],
    steps: [
      'Kartoffeln schälen und in Salzwasser ca. 20 Minuten gar kochen. Eier 7–8 Minuten kochen, abschrecken und pellen.',
      'Butter in einem Topf schmelzen, Mehl einrühren und kurz anschwitzen.',
      'Gemüsebrühe und Milch unter ständigem Rühren angießen und 5 Minuten sämig köcheln.',
      'Senf einrühren (nicht mehr stark kochen), mit Salz, Pfeffer und einer Prise Zucker abschmecken und die halbierten Eier hineinlegen.'
    ]
  },
  {
    id: 'pfannenschnitzel',
    title: 'Knuspriges Pfannenschnitzel',
    subtitle: 'Goldgelb paniert mit frischer Zitrone',
    emoji: '🍋',
    gradient: 'linear-gradient(135deg, #DDA15E 0%, #E76F51 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'Schnell'],
    ingredients: [
      { key: 'schweinefleisch', name: 'Schweinefleisch / Schnitzel', qty: 350, unit: 'g' },
      { key: 'mehl', name: 'Mehl', qty: 60, unit: 'g' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'semmelbroesel', name: 'Semmelbrösel / Paniermehl', qty: 100, unit: 'g' },
      { key: 'zitrone', name: 'Zitrone', qty: 1, unit: 'Stk' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 4, unit: 'EL', staple: true }
    ],
    steps: [
      'Schnitzel flach klopfen, salzen und pfeffern.',
      'Drei tiefe Teller vorbereiten: Mehl, verquirlte Eier und Semmelbrösel.',
      'Schnitzel nacheinander in Mehl wenden, durchs Ei ziehen und locker in den Semmelbröseln panieren.',
      'In reichlich heißem Öl (oder Butterschmalz) je Seite 3–4 Minuten goldbraun und knusprig ausbacken. Mit Zitronenspalten servieren.'
    ]
  },

  // =========================================================================
  // Asiatisch, Currys & Bowls
  // =========================================================================
  {
    id: 'thai-gemuese-curry',
    title: 'Aromatisches Thai-Gemüse-Curry',
    subtitle: 'Knackiges Gemüse in duftender Kokos-Curry-Soße mit Reis',
    emoji: '🍛',
    gradient: 'linear-gradient(135deg, #E76F51 0%, #2A9D8F 100%)',
    timeMin: 25,
    servings: 3,
    difficulty: 'Einfach',
    tags: ['Vegan', 'Vegetarisch', 'One-Pot'],
    ingredients: [
      { key: 'kokosmilch', name: 'Kokosmilch', qty: 1, unit: 'Dose' },
      { key: 'currypulver', name: 'Currypulver / Paste', qty: 2, unit: 'EL' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'zucchini', name: 'Zucchini', qty: 1, unit: 'Stk' },
      { key: 'karotten', name: 'Karotten', qty: 2, unit: 'Stk' },
      { key: 'brokkoli', name: 'Brokkoli', qty: 0.5, unit: 'Stk' },
      { key: 'ingwer', name: 'Ingwer', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'reis', name: 'Reis', qty: 220, unit: 'g' },
      { key: 'limette', name: 'Limette', qty: 1, unit: 'Stk' }
    ],
    steps: [
      'Reis nach Packungsangabe kochen. Gemüse in mundgerechte Stücke schneiden, Ingwer und Knoblauch fein hacken.',
      'Currypaste oder -pulver mit Ingwer und Knoblauch in 1 EL Öl 1 Minute duftend anrösten.',
      'Gemüse dazugeben, kurz durchschwenken und mit Kokosmilch sowie 100 ml Wasser ablöschen.',
      '10–12 Minuten bissfest köcheln, mit Sojasoße/Salz und frischem Limettensaft abschmecken und zum Reis servieren.'
    ]
  },
  {
    id: 'erdnuss-asia-nudeln',
    title: 'Cremige Erdnuss-Asia-Nudeln',
    subtitle: 'Nussig-würzige Blitz-Pfanne in 18 Minuten',
    emoji: '🍜',
    gradient: 'linear-gradient(135deg, #DDA15E 0%, #E76F51 100%)',
    timeMin: 18,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'ramen', name: 'Asia-Nudeln / Ramen', qty: 200, unit: 'g' },
      { key: 'erdnussbutter', name: 'Erdnussbutter / Erdnussmus', qty: 3, unit: 'EL' },
      { key: 'sojasosse', name: 'Sojasoße', qty: 3, unit: 'EL' },
      { key: 'karotten', name: 'Karotten', qty: 2, unit: 'Stk' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'fruehlingszwiebeln', name: 'Frühlingszwiebeln', qty: 0.5, unit: 'Bund' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'limette', name: 'Limette', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Asia-Nudeln nach Packungsanleitung garen und eine halbe Tasse Kochwasser auffangen.',
      'Erdnussbutter, Sojasoße, Limettensaft, gehackten Knoblauch und 4 EL warmes Nudelwasser zu einer glatten Soße verrühren.',
      'Karotten und Paprika in feine Streifen schneiden und 4 Minuten heiß anbraten.',
      'Nudeln und Erdnusssoße in die Pfanne geben, cremig durchschwenken und mit Frühlingszwiebeln (und optional Chilisoße) toppen.'
    ]
  },
  {
    id: 'feierabend-ramen',
    title: 'Schnelle Feierabend-Ramen mit Ei',
    subtitle: 'Aromatische Brühe mit Pilzen, Spinat & weichem Ei',
    emoji: '🍜',
    gradient: 'linear-gradient(135deg, #BC4749 0%, #2A9D8F 100%)',
    timeMin: 18,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Vegetarisch', 'Schnell', 'One-Pot'],
    ingredients: [
      { key: 'ramen', name: 'Asia-Nudeln / Ramen', qty: 200, unit: 'g' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 900, unit: 'ml' },
      { key: 'sojasosse', name: 'Sojasoße', qty: 3, unit: 'EL' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'champignons', name: 'Champignons / Pilze', qty: 150, unit: 'g' },
      { key: 'spinat', name: 'Spinat', qty: 100, unit: 'g' },
      { key: 'fruehlingszwiebeln', name: 'Frühlingszwiebeln', qty: 0.5, unit: 'Bund' },
      { key: 'ingwer', name: 'Ingwer', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' }
    ],
    steps: [
      'Eier 6,5 Minuten wachsweich kochen, abschrecken, pellen und halbieren.',
      'Ingwer, Knoblauch und Pilze in etwas Sesam- oder Speiseöl 3 Minuten anbraten.',
      'Mit Gemüsebrühe und Sojasoße aufgießen und 6 Minuten kräftig ziehen lassen.',
      'Ramen-Nudeln und Spinat direkt in der Brühe 3 Minuten gar ziehen lassen. In Schalen anrichten und mit Ei und Frühlingszwiebeln toppen.'
    ]
  },
  {
    id: 'lachs-poke-bowl',
    title: 'Frische Lachs-Avocado-Poke-Bowl',
    subtitle: 'Bunte Bowl mit Reis, Edamame, Gurke & Sesam',
    emoji: '🥗',
    gradient: 'linear-gradient(135deg, #2A9D8F 0%, #F4A261 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Herzhaft'],
    ingredients: [
      { key: 'reis', name: 'Reis', qty: 180, unit: 'g' },
      { key: 'lachs', name: 'Lachsfilet', qty: 250, unit: 'g' },
      { key: 'avocado', name: 'Avocado', qty: 1, unit: 'Stk' },
      { key: 'gurke', name: 'Gurke', qty: 0.5, unit: 'Stk' },
      { key: 'edamame', name: 'Edamame', qty: 120, unit: 'g' },
      { key: 'karotten', name: 'Karotten', qty: 1, unit: 'Stk' },
      { key: 'sojasosse', name: 'Sojasoße', qty: 3, unit: 'EL' },
      { key: 'limette', name: 'Limette', qty: 0.5, unit: 'Stk' },
      { key: 'sesam', name: 'Sesam', qty: 1, unit: 'EL' }
    ],
    steps: [
      'Reis kochen und leicht abkühlen lassen; Edamame 4 Minuten in kochendem Wasser garen.',
      'Lachs würfeln und wahlweise kurz in der Pfanne mit Sojasoße glasieren (oder in Sushi-Qualität roh marinieren).',
      'Gurke, Avocado und Karotte in Scheiben bzw. feine Streifen schneiden.',
      'Reis in Schalen füllen, alle Toppings fächerförmig darauf anrichten und mit Sojasoße, Limettensaft und Sesam vollenden.'
    ]
  },
  {
    id: 'asiatischer-glasnudelsalat',
    title: 'Knackiger Asiatischer Glasnudelsalat',
    subtitle: 'Erfrischend mit Limette, Koriander & gerösteten Nüssen',
    emoji: '🥢',
    gradient: 'linear-gradient(135deg, #52B788 0%, #457B9D 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'glasnudeln', name: 'Glasnudeln', qty: 150, unit: 'g' },
      { key: 'gurke', name: 'Gurke', qty: 0.5, unit: 'Stk' },
      { key: 'karotten', name: 'Karotten', qty: 2, unit: 'Stk' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'fruehlingszwiebeln', name: 'Frühlingszwiebeln', qty: 0.5, unit: 'Bund' },
      { key: 'koriander', name: 'Koriander', qty: 0.5, unit: 'Bund' },
      { key: 'sojasosse', name: 'Sojasoße', qty: 3, unit: 'EL' },
      { key: 'limette', name: 'Limette', qty: 1, unit: 'Stk' },
      { key: 'nuesse', name: 'Nüsse / Kerne', qty: 40, unit: 'g' }
    ],
    steps: [
      'Glasnudeln mit kochendem Wasser übergießen, 4 Minuten ziehen lassen, kalt abschrecken und mit einer Schere grob kürzen.',
      'Gurke, Karotten und Paprika in sehr feine Streifen schneiden; Frühlingszwiebeln und Koriander hacken.',
      'Aus Sojasoße, Limettensaft, 1 TL Honig/Zucker und etwas Sesamöl ein würziges Dressing rühren.',
      'Alle Zutaten vermengen und mit grob gehackten Erdnüssen oder Cashews bestreuen.'
    ]
  },
  {
    id: 'haehnchen-suess-sauer',
    title: 'Hähnchen Süß-Sauer mit Ananas & Reis',
    subtitle: 'Fruchtig-würzig wie vom Lieblings-Asiaten',
    emoji: '🍍',
    gradient: 'linear-gradient(135deg, #F4A261 0%, #E63946 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Herzhaft'],
    ingredients: [
      { key: 'haehnchen', name: 'Hähnchenbrust', qty: 300, unit: 'g' },
      { key: 'reis', name: 'Reis', qty: 180, unit: 'g' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'ananas', name: 'Ananas', qty: 1, unit: 'Dose' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'tomatenmark', name: 'Tomatenmark', qty: 2, unit: 'EL' },
      { key: 'essig', name: 'Balsamico / Essig', qty: 2, unit: 'EL', staple: true },
      { key: 'honig', name: 'Honig / Ahornsirup', qty: 2, unit: 'EL' },
      { key: 'sojasosse', name: 'Sojasoße', qty: 2, unit: 'EL' }
    ],
    steps: [
      'Reis kochen. Hähnchen würfeln, Paprika und Zwiebel in grobe Stücke schneiden; Ananassaft auffangen.',
      'Hähnchen kräftig goldbraun braten, dann Zwiebeln und Paprika 3 Minuten mitbraten.',
      'Tomatenmark, Sojasoße, Essig, Honig und 150 ml Ananassaft (optional mit 1 TL Speisestärke verrührt) angießen.',
      'Ananasstücke zugeben, 5 Minuten glänzend einkochen und zum Reis servieren.'
    ]
  },
  {
    id: 'indisches-linsen-dal',
    title: 'Cremiges Indisches Linsen-Dal',
    subtitle: 'Würziges Wohlfühlessen mit Ingwer, Kokos & Reis',
    emoji: '🍛',
    gradient: 'linear-gradient(135deg, #E9C46A 0%, #E76F51 100%)',
    timeMin: 25,
    servings: 3,
    difficulty: 'Einfach',
    tags: ['Vegan', 'Vegetarisch', 'One-Pot'],
    ingredients: [
      { key: 'linsen', name: 'Rote Linsen', qty: 220, unit: 'g' },
      { key: 'kokosmilch', name: 'Kokosmilch', qty: 1, unit: 'Dose' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'ingwer', name: 'Ingwer', qty: 1, unit: 'Stk' },
      { key: 'currypulver', name: 'Currypulver / Paste', qty: 2, unit: 'EL' },
      { key: 'reis', name: 'Reis', qty: 200, unit: 'g' }
    ],
    steps: [
      'Reis kochen und rote Linsen in einem Sieb gründlich abspülen.',
      'Zwiebel, Knoblauch und Ingwer fein hacken, in Öl anschwitzen und Currypulver kurz mitrösten.',
      'Linsen, gehackte Tomaten, Kokosmilch und 200 ml Wasser dazugeben.',
      '15–18 Minuten unter gelegentlichem Rühren cremig einkochen, mit Salz, Pfeffer und Zitrone/Limette abschmecken.'
    ]
  },
  {
    id: 'knoblauch-garnelen-pfanne',
    title: 'Zitronen-Knoblauch-Garnelen mit Baguette',
    subtitle: 'Mediterrane Tapas-Pfanne in 15 Minuten',
    emoji: '🦐',
    gradient: 'linear-gradient(135deg, #E76F51 0%, #457B9D 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Schnell', 'Herzhaft'],
    ingredients: [
      { key: 'garnelen', name: 'Garnelen / Scampi', qty: 250, unit: 'g' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 3, unit: 'Zehen' },
      { key: 'chili', name: 'Chili (frisch)', qty: 0.5, unit: 'Stk' },
      { key: 'zitrone', name: 'Zitrone', qty: 1, unit: 'Stk' },
      { key: 'petersilie', name: 'Petersilie', qty: 0.5, unit: 'Bund' },
      { key: 'butter', name: 'Butter', qty: 20, unit: 'g' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true },
      { key: 'brot', name: 'Brot / Toast', qty: 4, unit: 'Scheiben' }
    ],
    steps: [
      'Aufgetaute Garnelen trocken tupfen. Knoblauch, Chili und Petersilie fein hacken.',
      'Olivenöl und Butter in einer Pfanne erhitzen, Garnelen 2–3 Minuten von beiden Seiten rosa braten.',
      'Knoblauch und Chili in der letzten Minute kurz mitschwenken, mit Zitronensaft ablöschen und Petersilie unterheben.',
      'Sofort mit knusprigem Baguette oder Röstbrot zum Eintunken servieren.'
    ]
  },

  // =========================================================================
  // Suppen, Eintöpfe & Ofengerichte
  // =========================================================================
  {
    id: 'hokkaido-kuerbissuppe',
    title: 'Samtige Hokkaido-Kürbissuppe',
    subtitle: 'Herbstlich-cremig mit frischem Ingwer & Kokosmilch',
    emoji: '🎃',
    gradient: 'linear-gradient(135deg, #F4A261 0%, #BC6C25 100%)',
    timeMin: 30,
    servings: 4,
    difficulty: 'Sehr einfach',
    tags: ['Vegan', 'Vegetarisch', 'One-Pot'],
    ingredients: [
      { key: 'kuerbis', name: 'Kürbis (Hokkaido)', qty: 1, unit: 'Stk' },
      { key: 'karotten', name: 'Karotten', qty: 2, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'ingwer', name: 'Ingwer', qty: 1, unit: 'Stk' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 800, unit: 'ml' },
      { key: 'kokosmilch', name: 'Kokosmilch', qty: 200, unit: 'ml' }
    ],
    steps: [
      'Hokkaido waschen, entkernen und samt Schale grob würfeln. Karotten, Zwiebel, Knoblauch und Ingwer zerkleinern.',
      'Alles in etwas Öl 4 Minuten anschwitzen, mit Gemüsebrühe ablöschen und 18 Minuten weich kochen.',
      'Kokosmilch angießen, alles sehr fein pürieren und mit Salz, Pfeffer, Muskat und einem Spritzer Zitrone/Orange abschmecken.'
    ]
  },
  {
    id: 'cremige-tomatensuppe',
    title: 'Geröstete Tomatensuppe mit Basilikum',
    subtitle: 'Intensiv-aromatisch durch im Ofen geröstete Tomaten',
    emoji: '🍅',
    gradient: 'linear-gradient(135deg, #E63946 0%, #E07A5F 100%)',
    timeMin: 25,
    servings: 3,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'One-Pot'],
    ingredients: [
      { key: 'tomaten', name: 'Tomaten', qty: 5, unit: 'Stk' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'gemuesebruehe', name: 'Gemüsebrühe', qty: 500, unit: 'ml' },
      { key: 'sahne', name: 'Sahne', qty: 100, unit: 'ml' },
      { key: 'basilikum', name: 'Basilikum', qty: 0.5, unit: 'Bund' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 2, unit: 'EL', staple: true }
    ],
    steps: [
      'Tomaten, Zwiebel und Knoblauch grob würfeln und in Olivenöl 5 Minuten kräftig anrösten.',
      'Dosentomaten und Gemüsebrühe angießen, mit Salz, Pfeffer und einer Prise Zucker würzen und 15 Minuten köcheln lassen.',
      'Suppe mit frischem Basilikum fein pürieren, Sahne unterrühren und heiß mit Röstbrot servieren.'
    ]
  },
  {
    id: 'chili-sin-carne',
    title: 'Herzhaftes Veganes Chili sin Carne',
    subtitle: 'Vollmundiger Eintopf mit roten Linsen, Bohnen & Mais',
    emoji: '🌶️',
    gradient: 'linear-gradient(135deg, #BC4749 0%, #DDA15E 100%)',
    timeMin: 30,
    servings: 4,
    difficulty: 'Einfach',
    tags: ['Vegan', 'Vegetarisch', 'One-Pot'],
    ingredients: [
      { key: 'linsen', name: 'Rote Linsen', qty: 150, unit: 'g' },
      { key: 'kidneybohnen', name: 'Kidneybohnen', qty: 1, unit: 'Dose' },
      { key: 'mais', name: 'Mais (Dose)', qty: 1, unit: 'Dose' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 2, unit: 'Dose' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'tomatenmark', name: 'Tomatenmark', qty: 2, unit: 'EL' }
    ],
    steps: [
      'Zwiebel, Knoblauch und Paprika würfeln und in etwas Öl anbraten; Tomatenmark kurz mitrösten.',
      'Abgespülte rote Linsen, gehackte Tomaten und 250 ml Wasser zugeben und 15 Minuten köcheln lassen.',
      'Kidneybohnen und Mais einrühren, weitere 8 Minuten ziehen lassen und kräftig mit Chili, Kreuzkümmel und Paprikapulver abschmecken.'
    ]
  },
  {
    id: 'suesskartoffel-kichererbsen-blech',
    title: 'Ofen-Süßkartoffeln mit Kichererbsen & Feta',
    subtitle: 'Knusprig geröstetes Ofenblech mit frischem Zitronen-Joghurt',
    emoji: '🍠',
    gradient: 'linear-gradient(135deg, #E76F51 0%, #F4A261 100%)',
    timeMin: 35,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'One-Pot'],
    ingredients: [
      { key: 'suesskartoffeln', name: 'Süßkartoffeln', qty: 500, unit: 'g' },
      { key: 'kichererbsen', name: 'Kichererbsen', qty: 1, unit: 'Dose' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'feta', name: 'Feta', qty: 120, unit: 'g' },
      { key: 'joghurt', name: 'Joghurt', qty: 150, unit: 'g' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.5, unit: 'Stk' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true }
    ],
    steps: [
      'Backofen auf 200 °C Umluft vorheizen. Süßkartoffeln würfeln, Paprika und Zwiebel grob schneiden, Kichererbsen abtropfen.',
      'Alles auf einem Blech mit Olivenöl, Paprikapulver, Kreuzkümmel, Salz und Pfeffer mischen und 25–28 Minuten rösten.',
      'Währenddessen Joghurt mit Zitronensaft, Salz und Pfeffer als Dip verrühren.',
      'Feta über das heiße Blech bröseln und mit dem Zitronen-Joghurt servieren.'
    ]
  },
  {
    id: 'ratatouille-pfanne',
    title: 'Provenzalisches Ratatouille',
    subtitle: 'Mediterraner Gemüseschmortopf mit Aubergine, Zucchini & Kräutern',
    emoji: '🍆',
    gradient: 'linear-gradient(135deg, #9D4EDD 0%, #E76F51 100%)',
    timeMin: 35,
    servings: 3,
    difficulty: 'Einfach',
    tags: ['Vegan', 'Vegetarisch', 'Low-Carb', 'One-Pot'],
    ingredients: [
      { key: 'aubergine', name: 'Aubergine', qty: 1, unit: 'Stk' },
      { key: 'zucchini', name: 'Zucchini', qty: 1, unit: 'Stk' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 3, unit: 'Stk' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'thymian', name: 'Thymian', qty: 0.5, unit: 'Bund' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true }
    ],
    steps: [
      'Aubergine, Zucchini, Paprika und Tomaten in gleichmäßige Würfel schneiden; Zwiebel und Knoblauch hacken.',
      'Gemüse in Olivenöl in einem weiten Topf oder einer tiefen Pfanne 6 Minuten kräftig anbraten.',
      'Gehackte Tomaten und Thymian hinzufügen, mit Salz und Pfeffer würzen und zugedeckt 20 Minuten sanft schmoren.',
      'Pur genießen oder mit knusprigem Baguette bzw. Reis servieren.'
    ]
  },
  {
    id: 'gefuellte-paprika',
    title: 'Gefüllte Paprika mit Reis & Hack',
    subtitle: 'Im Ofen geschmort in würziger Tomatensoße mit Käsehaube',
    emoji: '🫑',
    gradient: 'linear-gradient(135deg, #E63946 0%, #52B788 100%)',
    timeMin: 45,
    servings: 3,
    difficulty: 'Mittel',
    tags: ['Herzhaft'],
    ingredients: [
      { key: 'paprika', name: 'Paprika', qty: 4, unit: 'Stk' },
      { key: 'hackfleisch', name: 'Hackfleisch', qty: 400, unit: 'g' },
      { key: 'reis', name: 'Reis', qty: 120, unit: 'g' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 1, unit: 'Dose' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 1, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 100, unit: 'g' }
    ],
    steps: [
      'Backofen auf 190 °C Ober-/Unterhitze vorheizen. Reis ca. 10 Minuten vorkochen.',
      'Paprika halbieren oder Deckel abschneiden und entkernen. Zwiebel und Knoblauch hacken.',
      'Hackfleisch kurz anbraten, mit vorgekochtem Reis, Zwiebeln, Knoblauch, 3 EL Dosentomaten, Salz, Pfeffer und Paprikapulver mischen.',
      'Restliche Dosentomaten in eine Auflaufform geben, gefüllte Paprika hineinsetzen, mit Käse bestreuen und 25–30 Minuten backen.'
    ]
  },
  {
    id: 'blumenkohl-schinken-auflauf',
    title: 'Cremiger Blumenkohl-Schinken-Auflauf',
    subtitle: 'Mit samtiger Käse-Sahne-Soße goldbraun überbacken',
    emoji: '🥦',
    gradient: 'linear-gradient(135deg, #74C69D 0%, #F4A261 100%)',
    timeMin: 35,
    servings: 3,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'Low-Carb'],
    ingredients: [
      { key: 'blumenkohl', name: 'Blumenkohl', qty: 1, unit: 'Stk' },
      { key: 'speck', name: 'Speck / Schinken', qty: 150, unit: 'g' },
      { key: 'sahne', name: 'Sahne', qty: 200, unit: 'ml' },
      { key: 'milch', name: 'Milch', qty: 150, unit: 'ml' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 150, unit: 'g' },
      { key: 'butter', name: 'Butter', qty: 20, unit: 'g' },
      { key: 'mehl', name: 'Mehl', qty: 20, unit: 'g' }
    ],
    steps: [
      'Backofen auf 190 °C Umluft vorheizen. Blumenkohl in Röschen teilen und 6 Minuten in Salzwasser vorkochen.',
      'Butter schmelzen, Mehl anschwitzen, Milch und Sahne einrühren und 3 Minuten sämig kochen. Mit Muskat, Salz und Pfeffer abschmecken.',
      'Blumenkohl und Schinkenwürfel in eine Auflaufform geben, Soße darübergießen und dick mit Käse bestreuen.',
      '20 Minuten goldbraun überbacken.'
    ]
  },
  {
    id: 'blechpizza-margherita-salami',
    title: 'Knusprige Blechpizza Margherita & Salami',
    subtitle: 'Schnelle Feierabend-Pizza mit Mozzarella & Basilikum',
    emoji: '🍕',
    gradient: 'linear-gradient(135deg, #E63946 0%, #F4A261 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Herzhaft'],
    ingredients: [
      { key: 'pizzateig', name: 'Pizzateig (fertig)', qty: 1, unit: 'Packung' },
      { key: 'dosentomaten', name: 'Gehackte Tomaten (Dose)', qty: 0.5, unit: 'Dose' },
      { key: 'mozzarella', name: 'Mozzarella', qty: 1, unit: 'Packung' },
      { key: 'salami', name: 'Salami / Chorizo', qty: 80, unit: 'g' },
      { key: 'basilikum', name: 'Basilikum', qty: 0.5, unit: 'Bund' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 1, unit: 'EL', staple: true }
    ],
    steps: [
      'Backofen auf 220 °C Ober-/Unterhitze vorheizen.',
      'Pizzateig auf dem Blech ausrollen. Dosentomaten mit Oregano, Salz, Pfeffer und etwas Olivenöl verrühren und dünn aufstreichen.',
      'Gezupften Mozzarella und Salamischeiben darauf verteilen.',
      '14–16 Minuten knusprig backen und frisch aus dem Ofen mit Basilikum belegen.'
    ]
  },

  // =========================================================================
  // Wraps, Burger, Sandwiches & Snacks
  // =========================================================================
  {
    id: 'hausgemachter-cheeseburger',
    title: 'Saftiger Hausgemachter Cheeseburger',
    subtitle: 'Mit geschmolzenem Käse, knackigem Salat & Burger-Soße',
    emoji: '🍔',
    gradient: 'linear-gradient(135deg, #BC4749 0%, #DDA15E 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'Schnell'],
    ingredients: [
      { key: 'burgerbroetchen', name: 'Burgerbrötchen / Buns', qty: 2, unit: 'Stk' },
      { key: 'hackfleisch', name: 'Hackfleisch', qty: 300, unit: 'g' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 60, unit: 'g' },
      { key: 'salat', name: 'Blattsalat', qty: 0.25, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 1, unit: 'Stk' },
      { key: 'gewuerzgurken', name: 'Gewürzgurken / Cornichons', qty: 4, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 0.5, unit: 'Stk' },
      { key: 'ketchup', name: 'Ketchup', qty: 2, unit: 'EL' },
      { key: 'mayonnaise', name: 'Mayonnaise', qty: 2, unit: 'EL' }
    ],
    steps: [
      'Hackfleisch mit Salz und Pfeffer locker zu zwei flachen Patties formen.',
      'Ketchup, Mayonnaise und optional etwas Senf zu einer schnellen Burgersoße verrühren; Tomate, Zwiebel und Gewürzgurken in Scheiben schneiden.',
      'Patties in einer heißen Pfanne je Seite 3 Minuten scharf anbraten, Käse auflegen und kurz schmelzen lassen.',
      'Aufgeschnittene Buns kurz anrösten, mit Soße bestreichen und mit Salat, Patty, Tomate, Gurken und Zwiebeln stapeln.'
    ]
  },
  {
    id: 'kaese-bohnen-quesadillas',
    title: 'Knusprige Käse-Bohnen-Quesadillas',
    subtitle: 'Tex-Mex-Pfannenklassiker in 15 Minuten',
    emoji: '🌮',
    gradient: 'linear-gradient(135deg, #F4A261 0%, #2A9D8F 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'wraps', name: 'Wraps / Tortillas', qty: 4, unit: 'Stk' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 150, unit: 'g' },
      { key: 'kidneybohnen', name: 'Kidneybohnen', qty: 0.5, unit: 'Dose' },
      { key: 'mais', name: 'Mais (Dose)', qty: 0.5, unit: 'Dose' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'fruehlingszwiebeln', name: 'Frühlingszwiebeln', qty: 0.5, unit: 'Bund' },
      { key: 'avocado', name: 'Avocado', qty: 1, unit: 'Stk' }
    ],
    steps: [
      'Paprika fein würfeln, Frühlingszwiebeln in Ringe schneiden, Bohnen und Mais abtropfen lassen.',
      'Eine Hälfte jedes Wraps mit Käse, Bohnen, Mais, Paprika und Frühlingszwiebeln belegen, mit Paprikapulver würzen und zuklappen.',
      'In einer trockenen Pfanne bei mittlerer Hitze je Seite 2–3 Minuten knusprig braten, bis der Käse schmilzt.',
      'In Dreiecke schneiden und mit Avocado (oder Joghurt/Salsa) servieren.'
    ]
  },
  {
    id: 'falafel-hummus-wrap',
    title: 'Orientalischer Falafel-Hummus-Wrap',
    subtitle: 'Knackiges Gemüse, cremiger Hummus & knusprige Falafel',
    emoji: '🌯',
    gradient: 'linear-gradient(135deg, #52B788 0%, #DDA15E 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'wraps', name: 'Wraps / Tortillas', qty: 4, unit: 'Stk' },
      { key: 'falafel', name: 'Falafel', qty: 200, unit: 'g' },
      { key: 'hummus', name: 'Hummus', qty: 120, unit: 'g' },
      { key: 'salat', name: 'Blattsalat', qty: 0.5, unit: 'Stk' },
      { key: 'gurke', name: 'Gurke', qty: 0.5, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'joghurt', name: 'Joghurt', qty: 100, unit: 'g' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Falafel in der Pfanne oder im Ofen knusprig erwärmen.',
      'Joghurt mit Zitronensaft, Salz und Pfeffer verrühren; Gurke und Tomaten würfeln.',
      'Wraps großzügig mit Hummus bestreichen, mit Salat, Gemüse, halbierten Falafeln und Joghurtsoße belegen.',
      'Straff aufrollen und halbieren.'
    ]
  },
  {
    id: 'guacamole-ofen-nachos',
    title: 'Frische Guacamole mit Käse-Nachos',
    subtitle: 'Perfekter Filmabend-Snack in 12 Minuten',
    emoji: '🥑',
    gradient: 'linear-gradient(135deg, #40916C 0%, #E9C46A 100%)',
    timeMin: 12,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'avocado', name: 'Avocado', qty: 2, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 0.5, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'limette', name: 'Limette', qty: 1, unit: 'Stk' },
      { key: 'tortillachips', name: 'Tortillachips / Nachos', qty: 200, unit: 'g' },
      { key: 'kaese', name: 'Käse (gerieben)', qty: 100, unit: 'g' }
    ],
    steps: [
      'Tortillachips in eine Auflaufform geben, mit geriebenem Käse bestreuen und bei 200 °C ca. 6 Minuten überbacken.',
      'Avocados mit einer Gabel zerdrücken und sofort mit Limettensaft mischen.',
      'Fein gewürfelte Tomate, Zwiebel und gehackten Knoblauch unterheben, mit Salz und Pfeffer abschmecken.',
      'Heiße Käse-Nachos direkt mit der frischen Guacamole dippen.'
    ]
  },
  {
    id: 'italienische-bruschetta',
    title: 'Knusprige Italienische Bruschetta',
    subtitle: 'Geröstetes Brot mit marinierten Knoblauch-Tomaten & Basilikum',
    emoji: '🍅',
    gradient: 'linear-gradient(135deg, #E63946 0%, #52B788 100%)',
    timeMin: 12,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'brot', name: 'Brot / Toast', qty: 6, unit: 'Scheiben' },
      { key: 'tomaten', name: 'Tomaten', qty: 4, unit: 'Stk' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 2, unit: 'Zehen' },
      { key: 'basilikum', name: 'Basilikum', qty: 0.5, unit: 'Bund' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true },
      { key: 'essig', name: 'Balsamico / Essig', qty: 1, unit: 'EL', staple: true }
    ],
    steps: [
      'Tomaten fein würfeln (Kerne nach Wunsch entfernen) und mit fein gehacktem Basilikum, 1 gehackten Knoblauchzehe, Olivenöl, Balsamico, Salz und Pfeffer mischen.',
      'Brotscheiben im Ofen oder Toaster goldbraun rösten.',
      'Die warmen Scheiben mit der zweiten, halbierten Knoblauchzehe abreiben und den Tomaten-Mix großzügig darauf verteilen.'
    ]
  },
  {
    id: 'spinat-feta-blaetterteig',
    title: 'Knusprige Spinat-Feta-Blätterteigtaschen',
    subtitle: 'Goldgelb gebackener Snack oder leichtes Abendessen',
    emoji: '🥐',
    gradient: 'linear-gradient(135deg, #40916C 0%, #DDA15E 100%)',
    timeMin: 25,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch'],
    ingredients: [
      { key: 'blaetterteig', name: 'Blätterteig', qty: 1, unit: 'Packung' },
      { key: 'spinat', name: 'Spinat', qty: 200, unit: 'g' },
      { key: 'feta', name: 'Feta', qty: 150, unit: 'g' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'eier', name: 'Eier', qty: 1, unit: 'Stk' }
    ],
    steps: [
      'Backofen auf 200 °C Ober-/Unterhitze vorheizen. Spinat mit gehacktem Knoblauch kurz zusammenfallen lassen und gut ausdrücken.',
      'Spinat mit zerbröckeltem Feta, Pfeffer und Muskat mischen.',
      'Blätterteig in 4–6 Quadrate schneiden, Füllung mittig platzieren, zu Dreiecken klappen und Ränder mit einer Gabel andrücken.',
      'Mit verquirltem Ei bestreichen (optional Sesam darauf streuen) und 16–18 Minuten goldbraun backen.'
    ]
  },

  // =========================================================================
  // Salate & Leichte Küche
  // =========================================================================
  {
    id: 'halloumi-honig-senf-salat',
    title: 'Gebratener Halloumi-Salat',
    subtitle: 'Goldbrauner Grillkäse auf buntem Salat mit Honig-Senf-Dressing',
    emoji: '🥗',
    gradient: 'linear-gradient(135deg, #52B788 0%, #F4A261 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Low-Carb'],
    ingredients: [
      { key: 'halloumi', name: 'Halloumi / Grillkäse', qty: 200, unit: 'g' },
      { key: 'salat', name: 'Blattsalat', qty: 1, unit: 'Stk' },
      { key: 'gurke', name: 'Gurke', qty: 0.5, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'paprika', name: 'Paprika', qty: 1, unit: 'Stk' },
      { key: 'honig', name: 'Honig / Ahornsirup', qty: 1, unit: 'EL' },
      { key: 'senf', name: 'Senf', qty: 1, unit: 'TL' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true },
      { key: 'essig', name: 'Balsamico / Essig', qty: 2, unit: 'EL', staple: true }
    ],
    steps: [
      'Salat waschen, Gurke, Tomaten und Paprika mundgerecht schneiden.',
      'Olivenöl, Essig, Senf, Honig, Salz und Pfeffer zu einem cremigen Dressing verquirlen.',
      'Halloumi in Scheiben schneiden und in einer beschichteten Pfanne je Seite 2–3 Minuten goldbraun braten.',
      'Salat mit dem Dressing anrichten und den warmen Halloumi direkt darauf servieren.'
    ]
  },
  {
    id: 'quinoa-avocado-salat',
    title: 'Power-Quinoa-Salat mit Avocado',
    subtitle: 'Eiweißreich, frisch und perfekt zum Mitnehmen',
    emoji: '🌾',
    gradient: 'linear-gradient(135deg, #2D6A4F 0%, #74C69D 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell'],
    ingredients: [
      { key: 'quinoa', name: 'Quinoa', qty: 150, unit: 'g' },
      { key: 'kichererbsen', name: 'Kichererbsen', qty: 0.5, unit: 'Dose' },
      { key: 'avocado', name: 'Avocado', qty: 1, unit: 'Stk' },
      { key: 'gurke', name: 'Gurke', qty: 0.5, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'zitrone', name: 'Zitrone', qty: 1, unit: 'Stk' },
      { key: 'petersilie', name: 'Petersilie', qty: 0.5, unit: 'Bund' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true }
    ],
    steps: [
      'Quinoa heiß abspülen und in der doppelten Menge Salzwasser ca. 12–15 Minuten gar kochen, danach etwas abkühlen lassen.',
      'Gurke, Tomaten und Avocado würfeln, Petersilie hacken, Kichererbsen abspülen.',
      'Alles mit Quinoa, Olivenöl, Zitronensaft, Salz und Pfeffer locker vermengen.'
    ]
  },
  {
    id: 'chicken-caesar-salad',
    title: 'Klassischer Chicken Caesar Salad',
    subtitle: 'Knackiger Salat mit saftigem Hähnchen, Croutons & Parmesan',
    emoji: '🥗',
    gradient: 'linear-gradient(135deg, #74C69D 0%, #DDA15E 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Herzhaft', 'Schnell'],
    ingredients: [
      { key: 'salat', name: 'Blattsalat', qty: 1, unit: 'Stk' },
      { key: 'haehnchen', name: 'Hähnchenbrust', qty: 250, unit: 'g' },
      { key: 'parmesan', name: 'Parmesan', qty: 50, unit: 'g' },
      { key: 'brot', name: 'Brot / Toast', qty: 2, unit: 'Scheiben' },
      { key: 'joghurt', name: 'Joghurt', qty: 120, unit: 'g' },
      { key: 'mayonnaise', name: 'Mayonnaise', qty: 2, unit: 'EL' },
      { key: 'knoblauch', name: 'Knoblauch', qty: 1, unit: 'Zehen' },
      { key: 'zitrone', name: 'Zitrone', qty: 0.5, unit: 'Stk' }
    ],
    steps: [
      'Hähnchenbrust würzen, 8 Minuten goldbraun braten und in Scheiben schneiden. Brotwürfel in derselben Pfanne zu krossen Croutons rösten.',
      'Joghurt, Mayonnaise, gepressten Knoblauch, Zitronensaft, die Hälfte des Parmesans, Salz und Pfeffer zum Dressing verrühren.',
      'Salat in mundgerechte Stücke zupfen, mit Dressing mischen und mit Hähnchen, Croutons und gehobeltem Parmesan toppen.'
    ]
  },
  {
    id: 'thunfisch-mais-salat',
    title: 'Proteinreicher Thunfisch-Ei-Salat',
    subtitle: 'Blitzschnell zusammengemixt ohne Kochen',
    emoji: '🐟',
    gradient: 'linear-gradient(135deg, #457B9D 0%, #52B788 100%)',
    timeMin: 12,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Schnell', 'Low-Carb'],
    ingredients: [
      { key: 'thunfisch', name: 'Thunfisch (Dose)', qty: 1, unit: 'Dose' },
      { key: 'salat', name: 'Blattsalat', qty: 1, unit: 'Stk' },
      { key: 'mais', name: 'Mais (Dose)', qty: 0.5, unit: 'Dose' },
      { key: 'gurke', name: 'Gurke', qty: 0.5, unit: 'Stk' },
      { key: 'tomaten', name: 'Tomaten', qty: 2, unit: 'Stk' },
      { key: 'zwiebeln', name: 'Zwiebeln', qty: 0.5, unit: 'Stk' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 2, unit: 'EL', staple: true },
      { key: 'essig', name: 'Balsamico / Essig', qty: 1, unit: 'EL', staple: true }
    ],
    steps: [
      'Eier ca. 8 Minuten kochen, abschrecken und vierteln.',
      'Salat, Gurke, Tomaten und feine Zwiebelringe in einer Schüssel anrichten.',
      'Abgetropften Thunfisch und Mais darüber verteilen, mit Olivenöl, Essig, Salz und Pfeffer anmachen und mit den Eiern toppen.'
    ]
  },
  {
    id: 'rote-bete-feta-salat',
    title: 'Rote-Bete-Feta-Salat mit Walnüssen',
    subtitle: 'Süß-salziger Power-Salat mit Rucola & Honig-Balsamico',
    emoji: '🟣',
    gradient: 'linear-gradient(135deg, #9D4EDD 0%, #BC4749 100%)',
    timeMin: 15,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Low-Carb'],
    ingredients: [
      { key: 'rote_bete', name: 'Rote Bete', qty: 300, unit: 'g' },
      { key: 'feta', name: 'Feta', qty: 150, unit: 'g' },
      { key: 'rucola', name: 'Rucola', qty: 80, unit: 'g' },
      { key: 'nuesse', name: 'Nüsse / Kerne', qty: 40, unit: 'g' },
      { key: 'honig', name: 'Honig / Ahornsirup', qty: 1, unit: 'EL' },
      { key: 'essig', name: 'Balsamico / Essig', qty: 2, unit: 'EL', staple: true },
      { key: 'olivenoel', name: 'Olivenöl', qty: 3, unit: 'EL', staple: true }
    ],
    steps: [
      'Vorgegarte Rote Bete in Spalten oder Würfel schneiden; Nüsse in einer trockenen Pfanne kurz rösten.',
      'Aus Olivenöl, Balsamico, Honig, Salz und Pfeffer ein Dressing rühren.',
      'Rucola auf Tellern verteilen, Rote Bete, zerbröckelten Feta und geröstete Nüsse darauf anrichten und mit dem Dressing beträufeln.'
    ]
  },

  // =========================================================================
  // Frühstück, Süßes & Backen
  // =========================================================================
  {
    id: 'kaiserschmarrn',
    title: 'Luftiger Kaiserschmarrn mit Apfelmus',
    subtitle: 'Karamellisiert aus der Pfanne — wie auf der Almhütte',
    emoji: '🥞',
    gradient: 'linear-gradient(135deg, #F6BD60 0%, #BC6C25 100%)',
    timeMin: 20,
    servings: 2,
    difficulty: 'Einfach',
    tags: ['Vegetarisch', 'Schnell', 'Süß'],
    ingredients: [
      { key: 'eier', name: 'Eier', qty: 3, unit: 'Stk' },
      { key: 'mehl', name: 'Mehl', qty: 120, unit: 'g' },
      { key: 'milch', name: 'Milch', qty: 200, unit: 'ml' },
      { key: 'butter', name: 'Butter', qty: 30, unit: 'g' },
      { key: 'zucker', name: 'Zucker', qty: 2, unit: 'EL', staple: true },
      { key: 'puderzucker', name: 'Puderzucker', qty: 2, unit: 'EL' },
      { key: 'apfelmus', name: 'Apfelmus / Apfelmark', qty: 150, unit: 'g' }
    ],
    steps: [
      'Eier trennen. Eigelbe mit Milch, Mehl, 1 EL Zucker und einer Prise Salz glattrühren.',
      'Eiweiß steif schlagen und vorsichtig unter den Teig heben.',
      'Butter in einer großen Pfanne schmelzen, Teig eingießen und bei mittlerer Hitze 3–4 Minuten goldbraun backen (nach Wunsch Rosinen aufstreuen).',
      'Wenden, mit zwei Pfannenwendern in Stücke zupfen, mit 1 EL Zucker kurz karamellisieren und mit Puderzucker sowie Apfelmus servieren.'
    ]
  },
  {
    id: 'bananen-hafer-pancakes',
    title: 'Fluffige Bananen-Hafer-Pancakes',
    subtitle: 'Ohne raffinierten Zucker — in 12 Minuten gebacken',
    emoji: '🍌',
    gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4A261 100%)',
    timeMin: 12,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Frühstück', 'Süß'],
    ingredients: [
      { key: 'bananen', name: 'Bananen', qty: 2, unit: 'Stk' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'haferflocken', name: 'Haferflocken', qty: 80, unit: 'g' },
      { key: 'backpulver', name: 'Backpulver', qty: 1, unit: 'TL' },
      { key: 'beeren', name: 'Beeren', qty: 100, unit: 'g' },
      { key: 'honig', name: 'Honig / Ahornsirup', qty: 1, unit: 'EL' }
    ],
    steps: [
      'Reife Bananen mit einer Gabel sehr fein zerdrücken (oder alle Teigzutaten kurz pürieren).',
      'Eier, Haferflocken, Backpulver und eine Prise Zimt unterrühren und 3 Minuten quellen lassen.',
      'Kleine Pancakes in etwas Butter oder Öl bei mittlerer Hitze je Seite 2 Minuten goldbraun backen.',
      'Mit Beeren und Honig oder Ahornsirup servieren.'
    ]
  },
  {
    id: 'french-toast-beeren',
    title: 'Goldener Armer Ritter (French Toast)',
    subtitle: 'Perfekte Verwertung für älteres Brot oder Toast',
    emoji: '🍞',
    gradient: 'linear-gradient(135deg, #F4A261 0%, #F28482 100%)',
    timeMin: 12,
    servings: 2,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Frühstück', 'Süß'],
    ingredients: [
      { key: 'brot', name: 'Brot / Toast', qty: 4, unit: 'Scheiben' },
      { key: 'eier', name: 'Eier', qty: 2, unit: 'Stk' },
      { key: 'milch', name: 'Milch', qty: 120, unit: 'ml' },
      { key: 'butter', name: 'Butter', qty: 20, unit: 'g' },
      { key: 'zimt', name: 'Zimt', qty: 1, unit: 'TL' },
      { key: 'zucker', name: 'Zucker', qty: 1, unit: 'EL', staple: true },
      { key: 'beeren', name: 'Beeren', qty: 100, unit: 'g' }
    ],
    steps: [
      'Eier, Milch, Zimt und Zucker in einem tiefen Teller verquirlen.',
      'Brotscheiben von beiden Seiten kurz in der Eiermilch tränken.',
      'In geschmolzener Butter bei mittlerer Hitze je Seite 2–3 Minuten goldbraun ausbacken.',
      'Mit frischen oder warmen Beeren und nach Wunsch etwas Ahornsirup servieren.'
    ]
  },
  {
    id: 'omas-milchreis',
    title: 'Cremiger Milchreis mit Zimt & Apfelmus',
    subtitle: 'Warmes Kindheits-Wohlfühlessen aus einem Topf',
    emoji: '🍚',
    gradient: 'linear-gradient(135deg, #DDA15E 0%, #E07A5F 100%)',
    timeMin: 30,
    servings: 3,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Süß', 'One-Pot'],
    ingredients: [
      { key: 'reis', name: 'Reis', qty: 200, unit: 'g' },
      { key: 'milch', name: 'Milch', qty: 800, unit: 'ml' },
      { key: 'zucker', name: 'Zucker', qty: 3, unit: 'EL', staple: true },
      { key: 'butter', name: 'Butter', qty: 15, unit: 'g' },
      { key: 'zimt', name: 'Zimt', qty: 1, unit: 'TL' },
      { key: 'apfelmus', name: 'Apfelmus / Apfelmark', qty: 200, unit: 'g' }
    ],
    steps: [
      'Milch mit Butter, 2 EL Zucker und einer Prise Salz in einem Topf aufkochen.',
      'Reis einrühren, Hitze auf sehr klein stellen und mit halb aufgelegtem Deckel ca. 25 Minuten unter regelmäßigem Rühren cremig quellen lassen.',
      'Mit Zimt-Zucker und warmem oder kaltem Apfelmus servieren.'
    ]
  },
  {
    id: 'beeren-chia-overnight-oats',
    title: 'Cremige Beeren-Chia-Overnight-Oats',
    subtitle: 'Abends in 5 Minuten angerührt — morgens sofort startklar',
    emoji: '🥣',
    gradient: 'linear-gradient(135deg, #9D4EDD 0%, #74C69D 100%)',
    timeMin: 10,
    servings: 1,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Frühstück', 'Süß'],
    ingredients: [
      { key: 'haferflocken', name: 'Haferflocken', qty: 60, unit: 'g' },
      { key: 'milch', name: 'Milch', qty: 150, unit: 'ml' },
      { key: 'joghurt', name: 'Joghurt', qty: 80, unit: 'g' },
      { key: 'chiasamen', name: 'Chia- / Leinsamen', qty: 1, unit: 'EL' },
      { key: 'beeren', name: 'Beeren', qty: 80, unit: 'g' },
      { key: 'honig', name: 'Honig / Ahornsirup', qty: 1, unit: 'EL' },
      { key: 'nuesse', name: 'Nüsse / Kerne', qty: 15, unit: 'g' }
    ],
    steps: [
      'Haferflocken, Chiasamen, Milch, Joghurt und Honig in einem Glas gründlich verrühren.',
      'Abgedeckt mindestens 4 Stunden (am besten über Nacht) im Kühlschrank quellen lassen.',
      'Vor dem Essen mit Beeren und gehackten Nüssen toppen.'
    ]
  },
  {
    id: 'schoko-tassenkuchen',
    title: '5-Minuten Schoko-Tassenkuchen',
    subtitle: 'Saftiger Blitz-Kuchen direkt aus der Tasse',
    emoji: '🍫',
    gradient: 'linear-gradient(135deg, #6C584C 0%, #BC6C25 100%)',
    timeMin: 5,
    servings: 1,
    difficulty: 'Sehr einfach',
    tags: ['Vegan', 'Vegetarisch', 'Schnell', 'Süß'],
    ingredients: [
      { key: 'mehl', name: 'Mehl', qty: 4, unit: 'EL' },
      { key: 'zucker', name: 'Zucker', qty: 2, unit: 'EL', staple: true },
      { key: 'kakaopulver', name: 'Backkakao', qty: 2, unit: 'EL' },
      { key: 'backpulver', name: 'Backpulver', qty: 0.5, unit: 'TL' },
      { key: 'milch', name: 'Milch', qty: 5, unit: 'EL' },
      { key: 'olivenoel', name: 'Olivenöl', qty: 2, unit: 'EL', staple: true },
      { key: 'schokolade', name: 'Schokolade', qty: 20, unit: 'g' }
    ],
    steps: [
      'Mehl, Zucker, Backkakao, Backpulver und eine winzige Prise Salz direkt in einer großen mikrowellengeeigneten Tasse mischen.',
      'Milch und Öl glatt unterrühren, bis ein cremiger Teig entsteht. Ein Stück Schokolade in die Mitte drücken.',
      'Bei 800 Watt ca. 60–80 Sekunden in der Mikrowelle backen (oder 15 Minuten bei 180 °C im Ofen) und warm löffeln.'
    ]
  },
  {
    id: 'klassische-waffeln',
    title: 'Knusprige Klassische Waffeln',
    subtitle: 'Außen kross, innen fluffig — perfekt zum Sonntagskaffee',
    emoji: '🧇',
    gradient: 'linear-gradient(135deg, #F6BD60 0%, #DDA15E 100%)',
    timeMin: 20,
    servings: 4,
    difficulty: 'Sehr einfach',
    tags: ['Vegetarisch', 'Schnell', 'Frühstück', 'Süß'],
    ingredients: [
      { key: 'mehl', name: 'Mehl', qty: 250, unit: 'g' },
      { key: 'eier', name: 'Eier', qty: 3, unit: 'Stk' },
      { key: 'milch', name: 'Milch', qty: 250, unit: 'ml' },
      { key: 'butter', name: 'Butter', qty: 100, unit: 'g' },
      { key: 'zucker', name: 'Zucker', qty: 80, unit: 'g' },
      { key: 'backpulver', name: 'Backpulver', qty: 1, unit: 'TL' },
      { key: 'puderzucker', name: 'Puderzucker', qty: 2, unit: 'EL' }
    ],
    steps: [
      'Weiche Butter mit Zucker schaumig rühren, Eier nacheinander unterrühren.',
      'Mehl, Backpulver und eine Prise Salz abwechselnd mit der Milch zu einem glatten Teig verrühren.',
      'Waffeleisen vorheizen, leicht einfetten und portionsweise goldbraune Waffeln ausbacken.',
      'Mit Puderzucker bestäuben und nach Wunsch mit Beeren, Apfelmus oder Sahne genießen.'
    ]
  }
];
