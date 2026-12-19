// Validiert Zutatenkatalog, Rezeptdatenbank und Schlüssel-Referenzen
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.createContext(sandbox);

for (const file of ['ingredients.js', 'recipes.js']) {
  const code = fs.readFileSync(path.join(root, file), 'utf8');
  vm.runInContext(code, sandbox, { filename: file });
}

const data = sandbox.window.FRISCHFACH_DATA;
if (!data || !Array.isArray(data.CATALOG) || !Array.isArray(data.RECIPES)) {
  throw new Error('FRISCHFACH_DATA.CATALOG oder RECIPES fehlt!');
}

const catalogKeys = new Set();
const validLocations = new Set(Object.keys(data.LOCATIONS));
const validCategories = new Set(Object.keys(data.CATEGORIES));
const validUnits = new Set(data.UNITS);

for (const item of data.CATALOG) {
  if (!item.key || !item.name) throw new Error(`Ungültiger Katalogeintrag: ${JSON.stringify(item)}`);
  if (catalogKeys.has(item.key)) throw new Error(`Doppelter Zutaten-Key: ${item.key}`);
  if (!validLocations.has(item.location)) throw new Error(`Ungültiger Lagerort bei ${item.key}: ${item.location}`);
  if (!validCategories.has(item.category)) throw new Error(`Ungültige Kategorie bei ${item.key}: ${item.category}`);
  if (!validUnits.has(item.unit)) throw new Error(`Ungültige Einheit bei ${item.key}: ${item.unit}`);
  catalogKeys.add(item.key);
}

const recipeIds = new Set();
for (const recipe of data.RECIPES) {
  if (!recipe.id || !recipe.title) throw new Error(`Ungültiges Rezept: ${JSON.stringify(recipe)}`);
  if (recipeIds.has(recipe.id)) throw new Error(`Doppelte Rezept-ID: ${recipe.id}`);
  recipeIds.add(recipe.id);

  if (!Array.isArray(recipe.ingredients) || recipe.ingredients.length === 0) {
    throw new Error(`Rezept ohne Zutaten: ${recipe.id}`);
  }
  if (!Array.isArray(recipe.steps) || recipe.steps.length === 0) {
    throw new Error(`Rezept ohne Schritte: ${recipe.id}`);
  }

  for (const ing of recipe.ingredients) {
    if (!catalogKeys.has(ing.key)) {
      throw new Error(`Unbekannter Zutaten-Key "${ing.key}" im Rezept "${recipe.id}"`);
    }
    if (!validUnits.has(ing.unit)) {
      throw new Error(`Ungültige Einheit "${ing.unit}" bei "${ing.key}" im Rezept "${recipe.id}"`);
    }
  }
}

// Prüfe auch app.js auf gültige JS-Syntax und unveränderten STORAGE_KEY (Update-Sicherheit)
const appCode = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
new vm.Script(appCode, { filename: 'app.js' });
if (!appCode.includes("const STORAGE_KEY = 'frischfach_state_v1'")) {
  throw new Error('STORAGE_KEY in app.js darf für Update-Sicherheit nicht geändert werden!');
}

console.log(`OK: ${data.CATALOG.length} Zutaten und ${data.RECIPES.length} Rezepte erfolgreich validiert.`);
