// FrischFach — Hauptlogik (Vorrat, Rezepte-Matching, Einkaufsliste mit Auto-Einräumen)
(function () {
  'use strict';

  const DATA = window.FRISCHFACH_DATA;
  const STORAGE_KEY = 'frischfach_state_v1';

  // =========================================================================
  // Hilfsfunktionen
  // =========================================================================
  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatQty(num) {
    const n = Number(num);
    if (!Number.isFinite(n)) return '1';
    if (Math.abs(n - Math.round(n)) < 0.01) return String(Math.round(n));
    return n.toFixed(1).replace('.', ',');
  }

  function daysFromToday(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00');
    if (Number.isNaN(target.getTime())) return null;
    return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  }

  function offsetDateISO(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function getExpiryInfo(dateStr) {
    const diff = daysFromToday(dateStr);
    if (diff === null) return null;
    if (diff < 0) return { status: 'expired', label: `Abgelaufen (${Math.abs(diff)} T.)`, days: diff };
    if (diff === 0) return { status: 'soon', label: 'Läuft heute ab!', days: 0 };
    if (diff === 1) return { status: 'soon', label: 'Läuft morgen ab', days: 1 };
    if (diff <= 3) return { status: 'soon', label: `Noch ${diff} Tage`, days: diff };
    const formatted = dateStr.split('-').reverse().join('.');
    return { status: 'ok', label: `MHD ${formatted}`, days: diff };
  }

  // =========================================================================
  // Beispieldaten (Demo-Startzustand)
  // =========================================================================
  function createDemoState() {
    const makePantry = (catalogKey, qty, unitOverride, locationOverride, expiryDays) => {
      const cat = DATA.CATALOG.find((c) => c.key === catalogKey);
      return {
        id: uid('p'),
        key: cat.key,
        name: cat.name,
        icon: cat.icon,
        qty: qty ?? cat.defaultQty,
        unit: unitOverride ?? cat.unit,
        location: locationOverride ?? cat.location,
        category: cat.category,
        expiry: expiryDays !== undefined ? offsetDateISO(expiryDays) : '',
        addedAt: Date.now()
      };
    };

    const makeShop = (catalogKey, qty, unitOverride, recipeHint) => {
      const cat = DATA.CATALOG.find((c) => c.key === catalogKey);
      return {
        id: uid('s'),
        key: cat.key,
        name: cat.name,
        icon: cat.icon,
        qty: qty ?? cat.defaultQty,
        unit: unitOverride ?? cat.unit,
        location: cat.location,
        category: cat.category,
        recipeHint: recipeHint || '',
        checked: false,
        movedToPantryId: null,
        movedQtyAdded: 0,
        movedWasCreated: false,
        movedLocation: null,
        createdAt: Date.now()
      };
    };

    return {
      pantry: [
        makePantry('eier', 6, 'Stk', 'kuehlschrank', 9),
        makePantry('milch', 1, 'L', 'kuehlschrank', 2),
        makePantry('butter', 200, 'g', 'kuehlschrank', 14),
        makePantry('kaese', 150, 'g', 'kuehlschrank', 6),
        makePantry('tomaten', 4, 'Stk', 'kuehlschrank', 2),
        makePantry('paprika', 2, 'Stk', 'kuehlschrank', 4),
        makePantry('zwiebeln', 3, 'Stk', 'vorratskammer'),
        makePantry('knoblauch', 1, 'Stk', 'vorratskammer'),
        makePantry('nudeln', 500, 'g', 'vorratskammer'),
        makePantry('dosentomaten', 2, 'Dose', 'vorratskammer'),
        makePantry('kartoffeln', 1, 'kg', 'vorratskammer'),
        makePantry('mehl', 500, 'g', 'vorratskammer'),
        makePantry('erbsen', 400, 'g', 'gefrierfach'),
        makePantry('olivenoel', 500, 'ml', 'gewuerze'),
        makePantry('zucker', 500, 'g', 'gewuerze')
      ],
      shopping: [
        makeShop('feta', 200, 'g', 'Würzige Shakshuka'),
        makeShop('parmesan', 150, 'g', 'Cremige Tomaten-Knoblauch-Pasta'),
        makeShop('basilikum', 1, 'Bund', 'Cremige Tomaten-Knoblauch-Pasta'),
        makeShop('mozzarella', 1, 'Packung', 'Knuspriger Caprese-Ofentoast')
      ],
      customRecipes: [],
      settings: {
        autoTransfer: true,
        expiringFirst: true
      }
    };
  }

  // =========================================================================
  // Zustand & Persistenz
  // =========================================================================
  let state = loadState();
  let ui = {
    activeTab: 'pantry',
    pantryLocationFilter: 'all',
    pantrySearch: '',
    recipeFilter: 'all',
    recipeSearch: '',
    activeRecipeId: null,
    activeRecipeServings: 2,
    checkedRecipeSteps: new Set(),
    highlightedPantryIds: new Set()
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.pantry) && Array.isArray(parsed.shopping)) {
          return {
            pantry: parsed.pantry,
            shopping: parsed.shopping,
            customRecipes: Array.isArray(parsed.customRecipes) ? parsed.customRecipes : [],
            settings: {
              autoTransfer: parsed.settings?.autoTransfer !== false,
              expiringFirst: parsed.settings?.expiringFirst !== false
            }
          };
        }
      }
    } catch (err) {
      console.warn('Konnte gespeicherten Zustand nicht laden:', err);
    }
    const demo = createDemoState();
    saveState(demo);
    return demo;
  }

  function saveState(nextState = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (err) {
      console.warn('Speichern fehlgeschlagen:', err);
    }
  }

  function getAllRecipes() {
    return [...state.customRecipes, ...DATA.RECIPES];
  }

  // =========================================================================
  // Toast Benachrichtigungen (mit Rückgängig-Option)
  // =========================================================================
  function showToast(message, undoFn) {
    const stack = document.getElementById('toast-stack');
    const toast = document.createElement('div');
    toast.className = 'toast';

    const span = document.createElement('span');
    span.innerHTML = message;
    toast.appendChild(span);

    let timer = null;
    const dismiss = () => {
      if (timer) clearTimeout(timer);
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 180);
    };

    if (typeof undoFn === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-undo-btn';
      btn.textContent = 'Rückgängig';
      btn.addEventListener('click', () => {
        undoFn();
        dismiss();
      });
      toast.appendChild(btn);
    }

    stack.appendChild(toast);
    timer = setTimeout(dismiss, undoFn ? 6000 : 3400);
  }

  // =========================================================================
  // Rezept-Matching-Engine
  // =========================================================================
  function buildPantryLookup() {
    const map = new Map();
    for (const item of state.pantry) {
      const key = DATA.getCanonicalKey(item.name, item.key);
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(item);

      // Zusätzlich normalisierten Namen eintragen für eigene Freitext-Zutaten
      const normName = DATA.normalizeText(item.name);
      if (normName && !map.has(normName)) map.set(normName, []);
      if (normName && !map.get(normName).includes(item)) map.get(normName).push(item);
    }
    return map;
  }

  function buildOpenShoppingKeySet() {
    const set = new Set();
    for (const s of state.shopping) {
      if (!s.checked) {
        set.add(DATA.getCanonicalKey(s.name, s.key));
        set.add(DATA.normalizeText(s.name));
      }
    }
    return set;
  }

  function evaluateRecipe(recipe, pantryMap, openShopKeys) {
    const have = [];
    const missing = [];
    const usesExpiringSoon = [];

    for (const ing of recipe.ingredients) {
      const key = DATA.getCanonicalKey(ing.name, ing.key);
      const norm = DATA.normalizeText(ing.name);
      const matchedItems = pantryMap.get(key) || pantryMap.get(norm) || null;

      if (matchedItems && matchedItems.length > 0) {
        const expiringMatch = matchedItems.find((p) => {
          const info = getExpiryInfo(p.expiry);
          return info && (info.status === 'soon' || info.status === 'expired');
        });
        if (expiringMatch) {
          usesExpiringSoon.push(expiringMatch.name);
        }
        have.push({ ...ing, matchedItems, isExpiring: Boolean(expiringMatch) });
      } else {
        const inCart = openShopKeys.has(key) || openShopKeys.has(norm);
        missing.push({ ...ing, key, inCart });
      }
    }

    const total = recipe.ingredients.length || 1;
    const ratio = have.length / total;
    const percent = Math.round(ratio * 100);

    return {
      recipe,
      have,
      missing,
      total,
      percent,
      isReady: missing.length === 0,
      isAlmost: missing.length > 0 && missing.length <= 2,
      usesExpiringSoon: [...new Set(usesExpiringSoon)]
    };
  }

  function getEvaluatedRecipes() {
    const pantryMap = buildPantryLookup();
    const openShopKeys = buildOpenShoppingKeySet();
    const list = getAllRecipes().map((r) => evaluateRecipe(r, pantryMap, openShopKeys));

    list.sort((a, b) => {
      // Optional: Rezepte mit bald ablaufenden Zutaten leicht bevorzugen innerhalb ähnlicher Verfügbarkeit
      if (state.settings.expiringFirst) {
        const aReadyOrAlmost = a.missing.length <= 2 ? 1 : 0;
        const bReadyOrAlmost = b.missing.length <= 2 ? 1 : 0;
        if (aReadyOrAlmost && bReadyOrAlmost) {
          if (a.isReady !== b.isReady) return a.isReady ? -1 : 1;
          if ((a.usesExpiringSoon.length > 0) !== (b.usesExpiringSoon.length > 0)) {
            return a.usesExpiringSoon.length > 0 ? -1 : 1;
          }
        }
      }
      if (a.missing.length !== b.missing.length) return a.missing.length - b.missing.length;
      if (b.percent !== a.percent) return b.percent - a.percent;
      return a.recipe.timeMin - b.recipe.timeMin;
    });

    return list;
  }

  // =========================================================================
  // Vorrat (Pantry) Aktionen
  // =========================================================================
  function addOrMergePantryItem({ name, qty, unit, location, category, expiry, key, icon }) {
    const cleanName = String(name || '').trim();
    if (!cleanName) return null;

    const catalog = DATA.resolveCatalogItem(key || cleanName);
    const resolvedKey = DATA.getCanonicalKey(cleanName, key || catalog?.key);
    const resolvedLocation = location || catalog?.location || 'kuehlschrank';
    const resolvedCategory = category || catalog?.category || 'sonstiges';
    const resolvedUnit = unit || catalog?.unit || 'Stk';
    const resolvedIcon = icon || catalog?.icon || '🥗';
    const numericQty = Math.max(0.1, Number(qty) || 1);

    // Prüfen, ob gleiches Produkt am selben Lagerort mit gleicher Einheit existiert
    const existing = state.pantry.find(
      (p) =>
        DATA.getCanonicalKey(p.name, p.key) === resolvedKey &&
        p.location === resolvedLocation &&
        p.unit === resolvedUnit
    );

    if (existing) {
      existing.qty = Math.round((Number(existing.qty) + numericQty) * 100) / 100;
      if (expiry && (!existing.expiry || expiry < existing.expiry)) {
        existing.expiry = expiry;
      }
      ui.highlightedPantryIds.add(existing.id);
      setTimeout(() => ui.highlightedPantryIds.delete(existing.id), 1800);
      saveState();
      return { item: existing, created: false, addedQty: numericQty };
    }

    const newItem = {
      id: uid('p'),
      key: resolvedKey,
      name: cleanName,
      icon: resolvedIcon,
      qty: numericQty,
      unit: resolvedUnit,
      location: resolvedLocation,
      category: resolvedCategory,
      expiry: expiry || '',
      addedAt: Date.now()
    };

    state.pantry.unshift(newItem);
    ui.highlightedPantryIds.add(newItem.id);
    setTimeout(() => ui.highlightedPantryIds.delete(newItem.id), 1800);
    saveState();
    return { item: newItem, created: true, addedQty: numericQty };
  }

  function stepPantryQty(id, delta) {
    const item = state.pantry.find((p) => p.id === id);
    if (!item) return;

    const step = ['g', 'ml'].includes(item.unit) ? 50 : 1;
    const nextQty = Math.round((Number(item.qty) + delta * step) * 100) / 100;

    if (nextQty <= 0) {
      removePantryItem(id);
      return;
    }

    item.qty = nextQty;
    saveState();
    renderAll();
  }

  function removePantryItem(id) {
    const idx = state.pantry.findIndex((p) => p.id === id);
    if (idx === -1) return;
    const [removed] = state.pantry.splice(idx, 1);
    saveState();
    renderAll();

    showToast(`<strong>${escapeHtml(removed.name)}</strong> aus dem Vorrat entfernt.`, () => {
      state.pantry.splice(idx, 0, removed);
      saveState();
      renderAll();
    });
  }

  function movePantryItemToShopping(id) {
    const item = state.pantry.find((p) => p.id === id);
    if (!item) return;
    const added = addShoppingItem({
      name: item.name,
      qty: item.qty,
      unit: item.unit,
      location: item.location,
      category: item.category,
      key: item.key,
      icon: item.icon,
      recipeHint: 'Nachkaufen'
    });
    if (added) {
      showToast(`🛒 <strong>${escapeHtml(item.name)}</strong> auf die Einkaufsliste gesetzt.`);
    }
  }

  // =========================================================================
  // Einkaufsliste & AUTO-TRANSFER IN DEN KÜHLSCHRANK
  // =========================================================================
  function addShoppingItem({ name, qty, unit, location, category, key, icon, recipeHint }) {
    const cleanName = String(name || '').trim();
    if (!cleanName) return null;

    const catalog = DATA.resolveCatalogItem(key || cleanName);
    const resolvedKey = DATA.getCanonicalKey(cleanName, key || catalog?.key);
    const resolvedLocation = location || catalog?.location || 'kuehlschrank';
    const resolvedCategory = category || catalog?.category || 'sonstiges';
    const resolvedUnit = unit || catalog?.unit || 'Stk';
    const resolvedIcon = icon || catalog?.icon || '🛒';
    const numericQty = Math.max(0.1, Number(qty) || 1);

    // Offenes Duplikat auf Einkaufsliste zusammenführen
    const existing = state.shopping.find(
      (s) => !s.checked && DATA.getCanonicalKey(s.name, s.key) === resolvedKey
    );

    if (existing) {
      if (existing.unit === resolvedUnit) {
        existing.qty = Math.round((Number(existing.qty) + numericQty) * 100) / 100;
      }
      if (recipeHint && existing.recipeHint && !existing.recipeHint.includes(recipeHint)) {
        existing.recipeHint = `${existing.recipeHint}, ${recipeHint}`;
      } else if (recipeHint && !existing.recipeHint) {
        existing.recipeHint = recipeHint;
      }
      saveState();
      renderAll();
      return { item: existing, merged: true };
    }

    const newItem = {
      id: uid('s'),
      key: resolvedKey,
      name: cleanName,
      icon: resolvedIcon,
      qty: numericQty,
      unit: resolvedUnit,
      location: resolvedLocation,
      category: resolvedCategory,
      recipeHint: recipeHint || '',
      checked: false,
      movedToPantryId: null,
      movedQtyAdded: 0,
      movedWasCreated: false,
      movedLocation: null,
      createdAt: Date.now()
    };

    state.shopping.unshift(newItem);
    saveState();
    renderAll();
    return { item: newItem, merged: false };
  }

  function addMissingRecipeIngredientsToShopping(recipeId, specificKey) {
    const evaluated = getEvaluatedRecipes().find((e) => e.recipe.id === recipeId);
    if (!evaluated) return;

    const targets = specificKey
      ? evaluated.missing.filter((m) => m.key === specificKey)
      : evaluated.missing;

    if (targets.length === 0) return;

    let addedCount = 0;
    const scale =
      ui.activeRecipeId === recipeId && evaluated.recipe.servings > 0
        ? ui.activeRecipeServings / evaluated.recipe.servings
        : 1;

    for (const ing of targets) {
      const catalog = DATA.resolveCatalogItem(ing.key || ing.name);
      const scaledQty = Math.max(0.1, Math.round(ing.qty * scale * 10) / 10);
      addShoppingItem({
        name: ing.name,
        qty: scaledQty,
        unit: ing.unit,
        location: catalog?.location || 'kuehlschrank',
        category: catalog?.category || 'sonstiges',
        key: ing.key,
        icon: catalog?.icon || '🛒',
        recipeHint: evaluated.recipe.title
      });
      addedCount++;
    }

    const label =
      addedCount === 1
        ? `<strong>${escapeHtml(targets[0].name)}</strong>`
        : `<strong>${addedCount} fehlende Zutaten</strong>`;

    showToast(`🛒 ${label} auf die Einkaufsliste gesetzt!`);
  }

  function revertShoppingMove(shopItem) {
    if (!shopItem.movedToPantryId) return;
    const pantryIdx = state.pantry.findIndex((p) => p.id === shopItem.movedToPantryId);
    if (pantryIdx !== -1) {
      if (shopItem.movedWasCreated) {
        state.pantry.splice(pantryIdx, 1);
      } else {
        const nextQty = Math.round((Number(state.pantry[pantryIdx].qty) - Number(shopItem.movedQtyAdded || 0)) * 100) / 100;
        if (nextQty <= 0.01) {
          state.pantry.splice(pantryIdx, 1);
        } else {
          state.pantry[pantryIdx].qty = nextQty;
        }
      }
    }
    shopItem.movedToPantryId = null;
    shopItem.movedQtyAdded = 0;
    shopItem.movedWasCreated = false;
    shopItem.movedLocation = null;
  }

  function toggleShoppingItem(id, silentToast) {
    const item = state.shopping.find((s) => s.id === id);
    if (!item) return;

    if (!item.checked) {
      // ABHAKEN -> AUTOMATISCH IN DEN VORRAT / KÜHLSCHRANK!
      item.checked = true;
      item.checkedAt = Date.now();

      if (state.settings.autoTransfer) {
        const result = addOrMergePantryItem({
          name: item.name,
          qty: item.qty,
          unit: item.unit,
          location: item.location || 'kuehlschrank',
          category: item.category,
          key: item.key,
          icon: item.icon
        });

        if (result) {
          item.movedToPantryId = result.item.id;
          item.movedQtyAdded = result.addedQty;
          item.movedWasCreated = result.created;
          item.movedLocation = result.item.location;
        }

        saveState();
        renderAll();

        if (!silentToast) {
          const loc = DATA.LOCATIONS[item.movedLocation || item.location] || DATA.LOCATIONS.kuehlschrank;
          showToast(
            `${loc.icon} <strong>${escapeHtml(item.name)}</strong> (${formatQty(item.qty)} ${escapeHtml(item.unit)}) landet automatisch im <strong>${escapeHtml(loc.label)}</strong>!`,
            () => {
              toggleShoppingItem(id, true);
            }
          );
        }
      } else {
        saveState();
        renderAll();
      }
    } else {
      // WIEDER ÖFFNEN -> RÜCKGÄNGIG MACHEN
      item.checked = false;
      const wasMoved = Boolean(item.movedToPantryId);
      revertShoppingMove(item);
      saveState();
      renderAll();

      if (!silentToast && wasMoved) {
        showToast(`↩️ <strong>${escapeHtml(item.name)}</strong> wieder auf die Einkaufsliste gelegt.`);
      }
    }
  }

  function checkAllOpenShoppingItems() {
    const open = state.shopping.filter((s) => !s.checked);
    if (open.length === 0) return;

    const ids = open.map((s) => s.id);
    for (const id of ids) {
      toggleShoppingItem(id, true);
    }

    const msg = state.settings.autoTransfer
      ? `✅ <strong>${ids.length} Produkte</strong> abgehakt & automatisch eingeräumt!`
      : `✅ <strong>${ids.length} Produkte</strong> als erledigt markiert.`;

    showToast(msg, () => {
      for (const id of ids) {
        const it = state.shopping.find((s) => s.id === id);
        if (it && it.checked) toggleShoppingItem(id, true);
      }
    });
  }

  function removeShoppingItem(id) {
    const idx = state.shopping.findIndex((s) => s.id === id);
    if (idx === -1) return;
    const [removed] = state.shopping.splice(idx, 1);
    saveState();
    renderAll();

    showToast(`<strong>${escapeHtml(removed.name)}</strong> von der Liste entfernt.`, () => {
      state.shopping.splice(idx, 0, removed);
      saveState();
      renderAll();
    });
  }

  function clearCompletedShoppingItems() {
    const doneCount = state.shopping.filter((s) => s.checked).length;
    if (doneCount === 0) return;
    const backup = [...state.shopping];
    state.shopping = state.shopping.filter((s) => !s.checked);
    saveState();
    renderAll();

    showToast(`🧹 ${doneCount} erledigte Einträge ausgeblendet (dein Vorrat bleibt erhalten).`, () => {
      state.shopping = backup;
      saveState();
      renderAll();
    });
  }

  // =========================================================================
  // Rezept als gekocht markieren (Zutaten optional abziehen)
  // =========================================================================
  function markRecipeCooked(recipeId) {
    const evaluated = getEvaluatedRecipes().find((e) => e.recipe.id === recipeId);
    if (!evaluated) return;

    const scale =
      evaluated.recipe.servings > 0 ? ui.activeRecipeServings / evaluated.recipe.servings : 1;

    const snapshot = JSON.parse(JSON.stringify(state.pantry));
    let adjustedCount = 0;

    for (const ing of evaluated.have) {
      if (ing.staple) continue; // Basics wie Öl/Zucker nicht blind löschen
      const target = state.pantry.find((p) => p.id === ing.matchedItems[0].id);
      if (!target) continue;

      if (target.unit === ing.unit) {
        const usedQty = Math.round(ing.qty * scale * 100) / 100;
        const remaining = Math.round((Number(target.qty) - usedQty) * 100) / 100;
        if (remaining <= 0.01) {
          state.pantry = state.pantry.filter((p) => p.id !== target.id);
        } else {
          target.qty = remaining;
        }
        adjustedCount++;
      }
    }

    saveState();
    closeRecipeModal();
    renderAll();

    showToast(
      `🍽️ Guten Appetit! <strong>${escapeHtml(evaluated.recipe.title)}</strong> gekocht` +
        (adjustedCount > 0 ? ` (${adjustedCount} Zutaten im Vorrat angepasst).` : '.'),
      () => {
        state.pantry = snapshot;
        saveState();
        renderAll();
      }
    );
  }

  // =========================================================================
  // Rendering: Navigation & Badges
  // =========================================================================
  function renderBadges() {
    const pantryCount = state.pantry.length;
    const evaluated = getEvaluatedRecipes();
    const readyCount = evaluated.filter((e) => e.isReady).length;
    const openShopCount = state.shopping.filter((s) => !s.checked).length;

    document.getElementById('badge-pantry').textContent = pantryCount;
    document.getElementById('badge-recipes').textContent = readyCount;
    document.getElementById('badge-shopping').textContent = openShopCount;

    const mobileDot = document.getElementById('mobile-shopping-dot');
    mobileDot.classList.toggle('hidden', openShopCount === 0);
  }

  // =========================================================================
  // Rendering: TAB 1 — Mein Vorrat
  // =========================================================================
  function renderPantry() {
    // Hero Stats
    const statsEl = document.getElementById('pantry-stats');
    const expiringCount = state.pantry.filter((p) => {
      const info = getExpiryInfo(p.expiry);
      return info && (info.status === 'soon' || info.status === 'expired');
    }).length;
    const readyRecipes = getEvaluatedRecipes().filter((e) => e.isReady).length;

    statsEl.innerHTML = `
      <div class="stat-chip">📦 <strong>${state.pantry.length}</strong> Produkte</div>
      <div class="stat-chip">✅ <strong>${readyRecipes}</strong> sofort kochbar</div>
      ${
        expiringCount > 0
          ? `<div class="stat-chip stat-chip-warn">⏰ <strong>${expiringCount}</strong> bald ablaufend</div>`
          : ''
      }
    `;

    // Quick Staples Chips
    const pantryKeys = new Set(state.pantry.map((p) => DATA.getCanonicalKey(p.name, p.key)));
    const chipsWrap = document.getElementById('quick-staples-chips');
    chipsWrap.innerHTML = DATA.QUICK_STAPLES.map((key) => {
      const item = DATA.CATALOG.find((c) => c.key === key);
      if (!item) return '';
      const inStock = pantryKeys.has(key);
      return `
        <button
          type="button"
          class="staple-chip ${inStock ? 'in-stock' : ''}"
          data-staple-key="${item.key}"
          title="${inStock ? 'Bereits im Vorrat — klicken zum Aufstocken' : 'Schnell hinzufügen'}"
        >
          <span>${item.icon}</span>
          <span>${escapeHtml(item.name)}</span>
          <span>${inStock ? '✓' : '+'}</span>
        </button>
      `;
    }).join('');

    // Filter & Search
    const searchNorm = DATA.normalizeText(ui.pantrySearch);
    const filtered = state.pantry.filter((item) => {
      if (ui.pantryLocationFilter !== 'all' && item.location !== ui.pantryLocationFilter) {
        return false;
      }
      if (searchNorm) {
        const hay = DATA.normalizeText(`${item.name} ${DATA.CATEGORIES[item.category]?.label || ''}`);
        if (!hay.includes(searchNorm)) return false;
      }
      return true;
    });

    const container = document.getElementById('pantry-list-container');

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🧊</div>
          <h3>${state.pantry.length === 0 ? 'Dein Vorrat ist noch leer' : 'Keine passenden Produkte gefunden'}</h3>
          <p>${
            state.pantry.length === 0
              ? 'Füge oben deine ersten Zutaten ein oder klicke auf die Schnell-Basics, um sofort passende Rezepte zu entdecken.'
              : 'Probiere einen anderen Filter oder Suchbegriff.'
          }</p>
        </div>
      `;
      return;
    }

    // Gruppierung nach Lagerort
    const locationOrder = ['kuehlschrank', 'gefrierfach', 'vorratskammer', 'gewuerze'];
    const htmlGroups = [];

    for (const locId of locationOrder) {
      const items = filtered.filter((p) => p.location === locId);
      if (items.length === 0) continue;

      // Sortiere bald ablaufende nach vorne
      items.sort((a, b) => {
        const da = daysFromToday(a.expiry);
        const db = daysFromToday(b.expiry);
        if (da !== null && db !== null && da !== db) return da - db;
        if (da !== null && db === null) return -1;
        if (da === null && db !== null) return 1;
        return a.name.localeCompare(b.name, 'de');
      });

      const loc = DATA.LOCATIONS[locId];
      htmlGroups.push(`
        <div class="pantry-group">
          <div class="pantry-group-header">
            <div class="pantry-group-title">
              <span>${loc.icon}</span>
              <span>${escapeHtml(loc.label)}</span>
              <span class="group-count">${items.length}</span>
            </div>
          </div>
          <div class="pantry-grid">
            ${items.map(renderPantryItemCard).join('')}
          </div>
        </div>
      `);
    }

    container.innerHTML = htmlGroups.join('');
  }

  function renderPantryItemCard(item) {
    const expiryInfo = getExpiryInfo(item.expiry);
    const cat = DATA.CATEGORIES[item.category] || DATA.CATEGORIES.sonstiges;
    const classes = ['pantry-item-card'];
    if (expiryInfo?.status === 'soon') classes.push('expiring-soon');
    if (expiryInfo?.status === 'expired') classes.push('expired');
    if (ui.highlightedPantryIds.has(item.id)) classes.push('just-added');

    return `
      <article class="${classes.join(' ')}" data-pantry-id="${item.id}">
        <div class="pantry-item-top">
          <div class="pantry-item-ident">
            <div class="item-emoji" aria-hidden="true">${escapeHtml(item.icon || '🥗')}</div>
            <div style="min-width:0">
              <div class="pantry-item-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</div>
              <div class="pantry-item-meta">
                <span class="meta-tag">${escapeHtml(cat.label)}</span>
                ${
                  expiryInfo
                    ? `<span class="expiry-badge ${
                        expiryInfo.status === 'expired'
                          ? 'danger'
                          : expiryInfo.status === 'soon'
                          ? 'warn'
                          : ''
                      }">⏰ ${escapeHtml(expiryInfo.label)}</span>`
                    : ''
                }
              </div>
            </div>
          </div>
        </div>
        <div class="pantry-item-bottom">
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-action="dec-pantry" data-id="${item.id}" aria-label="Menge verringern">−</button>
            <span class="qty-value">${formatQty(item.qty)} ${escapeHtml(item.unit)}</span>
            <button type="button" class="qty-btn" data-action="inc-pantry" data-id="${item.id}" aria-label="Menge erhöhen">+</button>
          </div>
          <div class="card-mini-actions">
            <button type="button" class="mini-btn" data-action="shop-pantry" data-id="${item.id}" title="Auf Einkaufsliste setzen (Nachkaufen)">🛒</button>
            <button type="button" class="mini-btn" data-action="edit-pantry" data-id="${item.id}" title="Bearbeiten">✏️</button>
            <button type="button" class="mini-btn danger" data-action="del-pantry" data-id="${item.id}" title="Entfernen">🗑️</button>
          </div>
        </div>
      </article>
    `;
  }

  // =========================================================================
  // Rendering: TAB 2 — Rezepte
  // =========================================================================
  function renderRecipes() {
    const evaluated = getEvaluatedRecipes();
    const searchNorm = DATA.normalizeText(ui.recipeSearch);

    const filtered = evaluated.filter((ev) => {
      const r = ev.recipe;
      if (ui.recipeFilter === 'ready' && !ev.isReady) return false;
      if (ui.recipeFilter === 'almost' && ev.missing.length > 2) return false;
      if (ui.recipeFilter === 'vegetarisch' && !r.tags.includes('Vegetarisch') && !r.tags.includes('Vegan')) return false;
      if (ui.recipeFilter === 'vegan' && !r.tags.includes('Vegan')) return false;
      if (ui.recipeFilter === 'schnell' && r.timeMin > 20) return false;

      if (searchNorm) {
        const hay = DATA.normalizeText(
          `${r.title} ${r.subtitle} ${r.tags.join(' ')} ${r.ingredients.map((i) => i.name).join(' ')}`
        );
        if (!hay.includes(searchNorm)) return false;
      }
      return true;
    });

    const container = document.getElementById('recipes-container');

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🍳</div>
          <h3>Keine passenden Rezepte für diesen Filter</h3>
          <p>Füge weitere Zutaten zu deinem Vorrat hinzu oder wähle „Alle Rezepte“, um Inspiration zu bekommen.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-recipe-filter">Filter zurücksetzen</button>
        </div>
      `;
      const resetBtn = document.getElementById('btn-reset-recipe-filter');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          ui.recipeFilter = 'all';
          ui.recipeSearch = '';
          document.getElementById('recipe-search').value = '';
          document.querySelectorAll('#recipe-filters .pill').forEach((p) => {
            p.classList.toggle('active', p.dataset.filter === 'all');
          });
          renderRecipes();
        });
      }
      return;
    }

    // In sinnvolle Gruppen gliedern
    const buckets = [
      {
        title: '✅ Sofort kochbar — alle Zutaten da!',
        items: filtered.filter((e) => e.isReady)
      },
      {
        title: '⚡ Fast komplett — es fehlen nur 1–2 Zutaten',
        items: filtered.filter((e) => e.isAlmost)
      },
      {
        title: '💡 Weitere Rezeptideen',
        items: filtered.filter((e) => !e.isReady && !e.isAlmost)
      }
    ];

    container.innerHTML = buckets
      .filter((b) => b.items.length > 0)
      .map(
        (b) => `
          <section class="recipe-bucket">
            <div class="recipe-bucket-header">
              <div class="recipe-bucket-title">
                <span>${b.title}</span>
                <span class="group-count">${b.items.length}</span>
              </div>
            </div>
            <div class="recipe-grid">
              ${b.items.map(renderRecipeCard).join('')}
            </div>
          </section>
        `
      )
      .join('');
  }

  function renderRecipeCard(ev) {
    const r = ev.recipe;
    const matchText = ev.isReady
      ? '✓ Alle Zutaten da'
      : ev.missing.length === 1
      ? '1 Zutat fehlt'
      : `${ev.missing.length} Zutaten fehlen`;

    const badgeClass = ev.isReady ? 'ready' : ev.isAlmost ? 'almost' : '';

    const notInCartMissing = ev.missing.filter((m) => !m.inCart);

    return `
      <article class="recipe-card" data-recipe-id="${r.id}">
        <div class="recipe-card-banner" style="background: ${escapeHtml(r.gradient)}" data-action="open-recipe" data-id="${r.id}">
          <div class="recipe-banner-top">
            <span class="recipe-banner-emoji" aria-hidden="true">${escapeHtml(r.emoji)}</span>
            <span class="match-badge ${badgeClass}">${matchText} · ${ev.percent}%</span>
          </div>
          <div class="recipe-banner-bottom">
            <h3 class="recipe-card-title">${escapeHtml(r.title)}</h3>
            <p class="recipe-card-sub">${escapeHtml(r.subtitle)}</p>
          </div>
        </div>

        <div class="recipe-card-body">
          <div class="recipe-card-meta">
            <span>⏱️ ${r.timeMin} Min.</span>
            <span>🍽️ ${r.servings} Port.</span>
            <span>${escapeHtml(r.tags.slice(0, 2).join(' · '))}</span>
            ${
              ev.usesExpiringSoon.length > 0
                ? `<span class="expiring-boost-tag" title="Verbraucht bald ablaufend: ${escapeHtml(ev.usesExpiringSoon.join(', '))}">⏰ Rettet ${escapeHtml(ev.usesExpiringSoon[0])}</span>`
                : ''
            }
          </div>

          <div class="ingredient-pills-block">
            ${
              ev.have.length > 0
                ? `
                  <div class="ing-row-label">Vorhanden (${ev.have.length}/${ev.total})</div>
                  <div class="ing-pills">
                    ${ev.have
                      .map(
                        (i) =>
                          `<span class="ing-pill have">✓ ${escapeHtml(i.name)}</span>`
                      )
                      .join('')}
                  </div>
                `
                : ''
            }

            ${
              ev.missing.length > 0
                ? `
                  <div class="ing-row-label" style="margin-top:4px">Fehlt noch (${ev.missing.length})</div>
                  <div class="ing-pills">
                    ${ev.missing
                      .map((i) =>
                        i.inCart
                          ? `<span class="ing-pill in-cart" title="Steht schon auf deiner Einkaufsliste">🛒 ${escapeHtml(i.name)}</span>`
                          : `<span class="ing-pill missing">+ ${escapeHtml(i.name)}</span>`
                      )
                      .join('')}
                  </div>
                `
                : ''
            }
          </div>

          <div class="recipe-card-footer">
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-recipe" data-id="${r.id}">
              Rezept öffnen
            </button>
            ${
              ev.missing.length > 0
                ? notInCartMissing.length > 0
                  ? `<button type="button" class="btn btn-soft-accent btn-sm" data-action="add-missing" data-id="${r.id}">
                      🛒 ${notInCartMissing.length === 1 ? 'Zutat' : `${notInCartMissing.length} fehlende`} merken
                    </button>`
                  : `<button type="button" class="btn btn-soft-green btn-sm" data-action="go-shopping">
                      ✓ Alle auf Einkaufsliste
                    </button>`
                : `<button type="button" class="btn btn-soft-green btn-sm" data-action="open-recipe" data-id="${r.id}">
                    🍳 Jetzt kochen
                  </button>`
            }
          </div>
        </div>
      </article>
    `;
  }

  // =========================================================================
  // Rendering: TAB 3 — Einkaufsliste
  // =========================================================================
  function renderShopping() {
    const openItems = state.shopping.filter((s) => !s.checked);
    const doneItems = state.shopping.filter((s) => s.checked);

    // Banner state
    const banner = document.getElementById('auto-transfer-indicator');
    const toggle = document.getElementById('toggle-auto-transfer');
    toggle.checked = state.settings.autoTransfer;
    banner.classList.toggle('disabled', !state.settings.autoTransfer);

    // Summary & Actions
    const summaryEl = document.getElementById('shopping-summary');
    summaryEl.innerHTML =
      openItems.length === 0
        ? 'Alles erledigt — deine Einkaufsliste ist leer!'
        : `<strong>${openItems.length}</strong> ${openItems.length === 1 ? 'Produkt' : 'Produkte'} noch einzukaufen`;

    document.getElementById('btn-check-all').classList.toggle('hidden', openItems.length === 0);
    document.getElementById('btn-clear-completed').classList.toggle('hidden', doneItems.length === 0);

    // Open items grouped by supermarket category
    const openContainer = document.getElementById('shopping-open-container');
    if (openItems.length === 0) {
      openContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🛍️</div>
          <h3>Keine offenen Produkte auf deiner Einkaufsliste</h3>
          <p>Füge oben Produkte hinzu oder übernimm fehlende Zutaten direkt aus einem Rezeptvorschlag.</p>
          <button type="button" class="btn btn-soft-green btn-sm" id="btn-shopping-to-recipes">🍳 Zu den Rezepten</button>
        </div>
      `;
      const btn = document.getElementById('btn-shopping-to-recipes');
      if (btn) btn.addEventListener('click', () => switchTab('recipes'));
    } else {
      const catOrder = ['gemuese', 'milch', 'protein', 'vorrat', 'konserven', 'gewuerze', 'sonstiges'];
      const groups = [];
      for (const catId of catOrder) {
        const items = openItems.filter((s) => (s.category || 'sonstiges') === catId);
        if (items.length === 0) continue;
        const cat = DATA.CATEGORIES[catId] || DATA.CATEGORIES.sonstiges;
        groups.push(`
          <div class="shopping-category-card">
            <div class="shopping-category-head">
              <span>${cat.icon} ${escapeHtml(cat.label)}</span>
              <span class="group-count">${items.length}</span>
            </div>
            <div>
              ${items.map(renderOpenShoppingRow).join('')}
            </div>
          </div>
        `);
      }
      openContainer.innerHTML = groups.join('');
    }

    // Completed / Auto-Moved Items
    const doneContainer = document.getElementById('shopping-done-container');
    if (doneItems.length === 0) {
      doneContainer.innerHTML = '';
    } else {
      doneContainer.innerHTML = `
        <div class="done-section-card">
          <div class="done-header">
            <span>✅ Eingekauft & eingeräumt (${doneItems.length})</span>
            <span style="font-weight:500;font-size:0.78rem">Klicke den Haken, um es rückgängig zu machen</span>
          </div>
          <div>
            ${doneItems.map(renderDoneShoppingRow).join('')}
          </div>
        </div>
      `;
    }
  }

  function renderOpenShoppingRow(item) {
    const locOptions = Object.values(DATA.LOCATIONS)
      .map(
        (loc) =>
          `<option value="${loc.id}" ${item.location === loc.id ? 'selected' : ''}>→ ${loc.icon} ${escapeHtml(loc.short)}</option>`
      )
      .join('');

    return `
      <div class="shopping-item-row" data-shop-id="${item.id}">
        <div class="shopping-item-left">
          <button
            type="button"
            class="check-circle"
            data-action="toggle-shop"
            data-id="${item.id}"
            title="Abhaken & in den Vorrat übernehmen"
            aria-label="${escapeHtml(item.name)} abhaken"
          >✓</button>
          <div class="shopping-item-info">
            <div class="shopping-item-title-line">
              <span>${escapeHtml(item.icon || '🛒')}</span>
              <span class="shopping-item-name">${escapeHtml(item.name)}</span>
              <span class="shopping-item-qty">${formatQty(item.qty)} ${escapeHtml(item.unit)}</span>
            </div>
            ${
              item.recipeHint
                ? `<div class="shopping-item-sub"><span class="recipe-origin-tag">Für: ${escapeHtml(item.recipeHint)}</span></div>`
                : ''
            }
          </div>
        </div>
        <div class="shopping-item-right">
          <select
            class="location-select-inline"
            data-action="change-shop-loc"
            data-id="${item.id}"
            title="Ziel-Lagerort beim Abhaken"
            aria-label="Ziel-Lagerort für ${escapeHtml(item.name)}"
          >
            ${locOptions}
          </select>
          <button type="button" class="mini-btn danger" data-action="del-shop" data-id="${item.id}" title="Entfernen">🗑️</button>
        </div>
      </div>
    `;
  }

  function renderDoneShoppingRow(item) {
    const loc = DATA.LOCATIONS[item.movedLocation || item.location] || DATA.LOCATIONS.kuehlschrank;
    return `
      <div class="shopping-item-row is-done" data-shop-id="${item.id}">
        <div class="shopping-item-left">
          <button
            type="button"
            class="check-circle checked"
            data-action="toggle-shop"
            data-id="${item.id}"
            title="Abhaken rückgängig machen"
            aria-label="${escapeHtml(item.name)} wieder auf die Einkaufsliste"
          >✓</button>
          <div class="shopping-item-info">
            <div class="shopping-item-title-line">
              <span>${escapeHtml(item.icon || '🛒')}</span>
              <span class="shopping-item-name">${escapeHtml(item.name)}</span>
              <span class="shopping-item-qty">${formatQty(item.qty)} ${escapeHtml(item.unit)}</span>
            </div>
          </div>
        </div>
        <div class="shopping-item-right">
          ${
            item.movedToPantryId
              ? `<span class="moved-pill">${loc.icon} Im ${escapeHtml(loc.short)}</span>`
              : `<span class="meta-tag">Erledigt</span>`
          }
          <button type="button" class="mini-btn danger" data-action="del-shop" data-id="${item.id}" title="Aus Verlauf entfernen">✕</button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // Rendering: Rezept-Detail-Modal
  // =========================================================================
  function openRecipeModal(recipeId) {
    const ev = getEvaluatedRecipes().find((e) => e.recipe.id === recipeId);
    if (!ev) return;

    ui.activeRecipeId = recipeId;
    ui.activeRecipeServings = ev.recipe.servings;
    ui.checkedRecipeSteps = new Set();
    renderRecipeModal();
    document.getElementById('recipe-modal').classList.remove('hidden');
  }

  function closeRecipeModal() {
    document.getElementById('recipe-modal').classList.add('hidden');
    ui.activeRecipeId = null;
  }

  function renderRecipeModal() {
    if (!ui.activeRecipeId) return;
    const ev = getEvaluatedRecipes().find((e) => e.recipe.id === ui.activeRecipeId);
    if (!ev) return;

    const r = ev.recipe;
    const scale = r.servings > 0 ? ui.activeRecipeServings / r.servings : 1;

    document.getElementById('recipe-modal-hero').style.background = r.gradient;
    document.getElementById('recipe-modal-emoji').textContent = r.emoji;
    document.getElementById('recipe-modal-title').textContent = r.title;
    document.getElementById('recipe-modal-subtitle').textContent = r.subtitle || '';
    document.getElementById('recipe-modal-time').textContent = `${r.timeMin} Min.`;
    document.getElementById('recipe-modal-difficulty').textContent = r.difficulty || 'Einfach';
    document.getElementById('recipe-modal-servings').textContent = ui.activeRecipeServings;

    document.getElementById('recipe-modal-tags').innerHTML = r.tags
      .map((t) => `<span class="hero-tag">${escapeHtml(t)}</span>`)
      .join('');

    const matchEl = document.getElementById('recipe-modal-match');
    matchEl.textContent = ev.isReady
      ? '✓ Alles da (100%)'
      : `${ev.have.length}/${ev.total} vorhanden`;
    matchEl.className = `match-pill ${ev.isReady ? '' : 'missing'}`;

    const haveKeys = new Set(ev.have.map((h) => DATA.getCanonicalKey(h.name, h.key)));
    const missingMap = new Map(ev.missing.map((m) => [m.key, m]));

    const ingList = document.getElementById('recipe-modal-ingredients');
    ingList.innerHTML = r.ingredients
      .map((ing) => {
        const key = DATA.getCanonicalKey(ing.name, ing.key);
        const isHave = haveKeys.has(key);
        const missingInfo = missingMap.get(key);
        const scaledQty = Math.round(ing.qty * scale * 10) / 10;

        return `
          <li class="recipe-ing-row ${isHave ? 'have' : 'missing'}">
            <div class="recipe-ing-left">
              <span>${isHave ? '✅' : missingInfo?.inCart ? '🛒' : '⚠️'}</span>
              <span>${escapeHtml(ing.name)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span class="recipe-ing-qty">${formatQty(scaledQty)} ${escapeHtml(ing.unit)}</span>
              ${
                !isHave && !missingInfo?.inCart
                  ? `<button type="button" class="mini-btn" data-action="modal-add-one" data-key="${escapeHtml(key)}" title="Auf Einkaufsliste setzen" style="background:#fff;border:1px solid var(--accent-border)">+🛒</button>`
                  : ''
              }
            </div>
          </li>
        `;
      })
      .join('');

    const missingActionWrap = document.getElementById('recipe-modal-missing-action');
    const notInCart = ev.missing.filter((m) => !m.inCart);
    if (notInCart.length > 0) {
      missingActionWrap.innerHTML = `
        <button type="button" class="btn btn-accent btn-full" id="btn-modal-add-all-missing">
          🛒 Alle ${notInCart.length} fehlenden Zutaten auf die Einkaufsliste
        </button>
      `;
      document.getElementById('btn-modal-add-all-missing').addEventListener('click', () => {
        addMissingRecipeIngredientsToShopping(r.id);
        renderRecipeModal();
      });
    } else if (ev.missing.length > 0) {
      missingActionWrap.innerHTML = `
        <button type="button" class="btn btn-soft-green btn-full" id="btn-modal-go-shopping">
          ✓ Alle fehlenden Zutaten stehen bereits auf deiner Einkaufsliste → Öffnen
        </button>
      `;
      document.getElementById('btn-modal-go-shopping').addEventListener('click', () => {
        closeRecipeModal();
        switchTab('shopping');
      });
    } else {
      missingActionWrap.innerHTML = '';
    }

    // Steps
    const stepsList = document.getElementById('recipe-modal-steps');
    stepsList.innerHTML = r.steps
      .map((step, idx) => {
        const isDone = ui.checkedRecipeSteps.has(idx);
        return `
          <li class="recipe-step-item ${isDone ? 'done' : ''}" data-step-idx="${idx}">
            <span class="step-num">${isDone ? '✓' : idx + 1}</span>
            <span class="step-text">${escapeHtml(step)}</span>
          </li>
        `;
      })
      .join('');

    // Delete button for custom recipes
    const isCustom = state.customRecipes.some((cr) => cr.id === r.id);
    const delBtn = document.getElementById('btn-delete-custom-recipe');
    delBtn.style.display = isCustom ? 'inline-flex' : 'none';
  }

  // =========================================================================
  // Autocomplete Einrichtung (für Vorrat & Einkaufsliste)
  // =========================================================================
  function setupAutocomplete({ inputId, listId, qtyId, unitId, locationId }) {
    const input = document.getElementById(inputId);
    const list = document.getElementById(listId);
    let activeIdx = -1;
    let currentMatches = [];

    function hide() {
      list.classList.add('hidden');
      activeIdx = -1;
    }

    function selectCatalogItem(cat) {
      input.value = cat.name;
      input.dataset.selectedKey = cat.key;
      const qtyEl = document.getElementById(qtyId);
      const unitEl = document.getElementById(unitId);
      const locEl = document.getElementById(locationId);
      if (qtyEl) qtyEl.value = cat.defaultQty;
      if (unitEl) unitEl.value = cat.unit;
      if (locEl) locEl.value = cat.location;
      hide();
    }

    function renderMatches(query) {
      const q = DATA.normalizeText(query);
      if (!q) {
        hide();
        return;
      }

      currentMatches = DATA.CATALOG.filter((item) => {
        const nameNorm = DATA.normalizeText(item.name);
        if (nameNorm.includes(q)) return true;
        return item.aliases.some((a) => DATA.normalizeText(a).includes(q));
      }).slice(0, 7);

      if (currentMatches.length === 0) {
        hide();
        return;
      }

      list.innerHTML = currentMatches
        .map((cat, idx) => {
          const loc = DATA.LOCATIONS[cat.location];
          return `
            <button type="button" class="autocomplete-item ${idx === activeIdx ? 'focused' : ''}" data-idx="${idx}">
              <span class="autocomplete-item-main">
                <span>${cat.icon}</span>
                <span>${escapeHtml(cat.name)}</span>
              </span>
              <span class="autocomplete-item-meta">${loc.icon} ${escapeHtml(loc.short)} · ${cat.defaultQty} ${escapeHtml(cat.unit)}</span>
            </button>
          `;
        })
        .join('');
      list.classList.remove('hidden');
    }

    input.addEventListener('input', () => {
      delete input.dataset.selectedKey;
      activeIdx = -1;
      renderMatches(input.value);

      // Intelligente Vorbelegung des Lagerorts während des Tippens
      const resolved = DATA.resolveCatalogItem(input.value);
      if (resolved) {
        document.getElementById(locationId).value = resolved.location;
        document.getElementById(unitId).value = resolved.unit;
      }
    });

    input.addEventListener('keydown', (e) => {
      if (list.classList.contains('hidden')) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIdx = Math.min(activeIdx + 1, currentMatches.length - 1);
        renderMatches(input.value);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIdx = Math.max(activeIdx - 1, 0);
        renderMatches(input.value);
      } else if (e.key === 'Enter' && activeIdx >= 0 && currentMatches[activeIdx]) {
        e.preventDefault();
        selectCatalogItem(currentMatches[activeIdx]);
      } else if (e.key === 'Escape') {
        hide();
      }
    });

    list.addEventListener('mousedown', (e) => {
      const btn = e.target.closest('.autocomplete-item');
      if (!btn) return;
      e.preventDefault();
      const idx = Number(btn.dataset.idx);
      if (currentMatches[idx]) selectCatalogItem(currentMatches[idx]);
    });

    input.addEventListener('blur', () => setTimeout(hide, 120));
  }

  // =========================================================================
  // Tab-Wechsel & Komplett-Render
  // =========================================================================
  function switchTab(tabName) {
    ui.activeTab = tabName;

    document.querySelectorAll('.nav-tab, .mobile-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${tabName}`);
    });

    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderAll() {
    renderBadges();
    renderPantry();
    renderRecipes();
    renderShopping();
    if (ui.activeRecipeId) {
      renderRecipeModal();
    }
  }

  // =========================================================================
  // Dropdown-Optionen initialisieren
  // =========================================================================
  function populateSelects() {
    const unitHtml = DATA.UNITS.map((u) => `<option value="${u}">${u}</option>`).join('');
    ['pantry-unit', 'shopping-unit', 'edit-pantry-unit'].forEach((id) => {
      document.getElementById(id).innerHTML = unitHtml;
    });

    const locHtml = Object.values(DATA.LOCATIONS)
      .map((l) => `<option value="${l.id}">${l.icon} ${l.label}</option>`)
      .join('');
    ['pantry-location', 'shopping-location', 'edit-pantry-location'].forEach((id) => {
      document.getElementById(id).innerHTML = locHtml;
    });

    const catHtml = Object.values(DATA.CATEGORIES)
      .map((c) => `<option value="${c.id}">${c.icon} ${c.label}</option>`)
      .join('');
    document.getElementById('edit-pantry-category').innerHTML = catHtml;
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
  function bindEvents() {
    // Tab Navigation (Desktop & Mobile)
    document.querySelectorAll('.nav-tab, .mobile-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Pantry Add Form
    document.getElementById('pantry-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('pantry-name');
      const qtyInput = document.getElementById('pantry-qty');
      const unitInput = document.getElementById('pantry-unit');
      const locInput = document.getElementById('pantry-location');
      const expInput = document.getElementById('pantry-expiry');

      const result = addOrMergePantryItem({
        name: nameInput.value,
        qty: qtyInput.value,
        unit: unitInput.value,
        location: locInput.value,
        expiry: expInput.value,
        key: nameInput.dataset.selectedKey
      });

      if (result) {
        const loc = DATA.LOCATIONS[result.item.location];
        showToast(
          `${loc.icon} <strong>${escapeHtml(result.item.name)}</strong> (${formatQty(result.addedQty)} ${escapeHtml(result.item.unit)}) ${
            result.created ? 'eingeräumt' : 'aufgestockt'
          }.`
        );
        nameInput.value = '';
        delete nameInput.dataset.selectedKey;
        qtyInput.value = '1';
        expInput.value = '';
        nameInput.focus();
        renderAll();
      }
    });

    // Quick Staples Chips
    document.getElementById('quick-staples-chips').addEventListener('click', (e) => {
      const chip = e.target.closest('.staple-chip');
      if (!chip) return;
      const cat = DATA.CATALOG.find((c) => c.key === chip.dataset.stapleKey);
      if (!cat) return;
      const res = addOrMergePantryItem({
        name: cat.name,
        qty: cat.defaultQty,
        unit: cat.unit,
        location: cat.location,
        category: cat.category,
        key: cat.key,
        icon: cat.icon
      });
      if (res) {
        renderAll();
        showToast(`${cat.icon} <strong>${escapeHtml(cat.name)}</strong> zum Vorrat hinzugefügt!`);
      }
    });

    // Pantry Filters & Search
    document.getElementById('pantry-location-filters').addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      ui.pantryLocationFilter = pill.dataset.location;
      document.querySelectorAll('#pantry-location-filters .pill').forEach((p) => {
        p.classList.toggle('active', p === pill);
      });
      renderPantry();
    });

    document.getElementById('pantry-search').addEventListener('input', (e) => {
      ui.pantrySearch = e.target.value;
      renderPantry();
    });

    // Pantry Card Actions (Delegation)
    document.getElementById('pantry-list-container').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'inc-pantry') stepPantryQty(id, 1);
      else if (action === 'dec-pantry') stepPantryQty(id, -1);
      else if (action === 'del-pantry') removePantryItem(id);
      else if (action === 'shop-pantry') movePantryItemToShopping(id);
      else if (action === 'edit-pantry') openEditPantryModal(id);
    });

    // Edit Pantry Modal
    function openEditPantryModal(id) {
      const item = state.pantry.find((p) => p.id === id);
      if (!item) return;
      document.getElementById('edit-pantry-id').value = item.id;
      document.getElementById('edit-pantry-name').value = item.name;
      document.getElementById('edit-pantry-qty').value = item.qty;
      document.getElementById('edit-pantry-unit').value = item.unit;
      document.getElementById('edit-pantry-location').value = item.location;
      document.getElementById('edit-pantry-category').value = item.category || 'sonstiges';
      document.getElementById('edit-pantry-expiry').value = item.expiry || '';
      document.getElementById('edit-pantry-modal').classList.remove('hidden');
    }

    function closeEditPantryModal() {
      document.getElementById('edit-pantry-modal').classList.add('hidden');
    }

    document.getElementById('btn-close-edit-pantry').addEventListener('click', closeEditPantryModal);
    document.getElementById('btn-cancel-edit-pantry').addEventListener('click', closeEditPantryModal);

    document.getElementById('edit-pantry-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('edit-pantry-id').value;
      const item = state.pantry.find((p) => p.id === id);
      if (!item) return;

      const newName = document.getElementById('edit-pantry-name').value.trim();
      const cat = DATA.resolveCatalogItem(newName);
      item.name = newName;
      item.key = DATA.getCanonicalKey(newName, cat?.key);
      if (cat) item.icon = cat.icon;
      item.qty = Math.max(0.1, Number(document.getElementById('edit-pantry-qty').value) || 1);
      item.unit = document.getElementById('edit-pantry-unit').value;
      item.location = document.getElementById('edit-pantry-location').value;
      item.category = document.getElementById('edit-pantry-category').value;
      item.expiry = document.getElementById('edit-pantry-expiry').value;

      saveState();
      closeEditPantryModal();
      renderAll();
      showToast(`✏️ <strong>${escapeHtml(item.name)}</strong> aktualisiert.`);
    });

    // Recipes Filters & Search
    document.getElementById('recipe-filters').addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      ui.recipeFilter = pill.dataset.filter;
      document.querySelectorAll('#recipe-filters .pill').forEach((p) => {
        p.classList.toggle('active', p === pill);
      });
      renderRecipes();
    });

    document.getElementById('recipe-search').addEventListener('input', (e) => {
      ui.recipeSearch = e.target.value;
      renderRecipes();
    });

    const expFirstCheckbox = document.getElementById('toggle-expiring-first');
    expFirstCheckbox.checked = state.settings.expiringFirst;
    expFirstCheckbox.addEventListener('change', (e) => {
      state.settings.expiringFirst = e.target.checked;
      saveState();
      renderRecipes();
    });

    // Recipe Card Actions
    document.getElementById('recipes-container').addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const { action, id } = target.dataset;
      if (action === 'open-recipe') openRecipeModal(id);
      else if (action === 'add-missing') addMissingRecipeIngredientsToShopping(id);
      else if (action === 'go-shopping') switchTab('shopping');
    });

    // Recipe Modal Controls
    document.getElementById('btn-close-recipe-modal').addEventListener('click', closeRecipeModal);
    document.getElementById('btn-close-recipe-footer').addEventListener('click', closeRecipeModal);
    document.getElementById('btn-servings-minus').addEventListener('click', () => {
      ui.activeRecipeServings = Math.max(1, ui.activeRecipeServings - 1);
      renderRecipeModal();
    });
    document.getElementById('btn-servings-plus').addEventListener('click', () => {
      ui.activeRecipeServings = Math.min(16, ui.activeRecipeServings + 1);
      renderRecipeModal();
    });
    document.getElementById('recipe-modal-steps').addEventListener('click', (e) => {
      const li = e.target.closest('.recipe-step-item');
      if (!li) return;
      const idx = Number(li.dataset.stepIdx);
      if (ui.checkedRecipeSteps.has(idx)) ui.checkedRecipeSteps.delete(idx);
      else ui.checkedRecipeSteps.add(idx);
      renderRecipeModal();
    });
    document.getElementById('recipe-modal-ingredients').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="modal-add-one"]');
      if (!btn || !ui.activeRecipeId) return;
      addMissingRecipeIngredientsToShopping(ui.activeRecipeId, btn.dataset.key);
      renderRecipeModal();
    });
    document.getElementById('btn-mark-cooked').addEventListener('click', () => {
      if (ui.activeRecipeId) markRecipeCooked(ui.activeRecipeId);
    });
    document.getElementById('btn-delete-custom-recipe').addEventListener('click', () => {
      if (!ui.activeRecipeId) return;
      const idx = state.customRecipes.findIndex((r) => r.id === ui.activeRecipeId);
      if (idx === -1) return;
      const [removed] = state.customRecipes.splice(idx, 1);
      saveState();
      closeRecipeModal();
      renderAll();
      showToast(`🗑️ Eigenes Rezept <strong>${escapeHtml(removed.title)}</strong> gelöscht.`);
    });

    // New Custom Recipe Modal
    const newRecipeModal = document.getElementById('new-recipe-modal');
    const closeNewRecipe = () => newRecipeModal.classList.add('hidden');
    document.getElementById('btn-new-recipe').addEventListener('click', () => {
      newRecipeModal.classList.remove('hidden');
      document.getElementById('nr-title').focus();
    });
    document.getElementById('btn-close-new-recipe').addEventListener('click', closeNewRecipe);
    document.getElementById('btn-cancel-new-recipe').addEventListener('click', closeNewRecipe);

    document.getElementById('new-recipe-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('nr-title').value.trim();
      const emoji = document.getElementById('nr-emoji').value.trim() || '🍲';
      const subtitle = document.getElementById('nr-subtitle').value.trim() || 'Mein eigenes Lieblingsrezept';
      const timeMin = Math.max(1, Number(document.getElementById('nr-time').value) || 25);
      const servings = Math.max(1, Number(document.getElementById('nr-servings').value) || 2);
      const tag = document.getElementById('nr-tag').value;

      const rawIngredients = document.getElementById('nr-ingredients').value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const parsedIngredients = rawIngredients.map((line) => {
        // Versuche Muster "500 g Kartoffeln" oder "2 Stk Eier" oder "2 Eier" zu erkennen
        const m = line.match(/^(\d+(?:[.,]\d+)?)\s*([a-zA-ZäöüÄÖÜ]+)?\s+(.+)$/);
        let qty = 1;
        let unit = 'Stk';
        let name = line;

        if (m) {
          qty = Number(m[1].replace(',', '.')) || 1;
          const maybeUnit = m[2] || '';
          const matchedUnit = DATA.UNITS.find((u) => u.toLowerCase() === maybeUnit.toLowerCase());
          if (matchedUnit) {
            unit = matchedUnit;
            name = m[3].trim();
          } else {
            name = `${maybeUnit} ${m[3]}`.trim();
          }
        }
        const cat = DATA.resolveCatalogItem(name);
        return {
          key: DATA.getCanonicalKey(name, cat?.key),
          name,
          qty,
          unit: unit || cat?.unit || 'Stk'
        };
      });

      const steps = document.getElementById('nr-steps').value
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      if (!title || parsedIngredients.length === 0) return;

      const gradients = [
        'linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)',
        'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
        'linear-gradient(135deg, #457B9D 0%, #2A9D8F 100%)'
      ];

      const recipe = {
        id: uid('custom_r'),
        title,
        subtitle,
        emoji,
        gradient: gradients[state.customRecipes.length % gradients.length],
        timeMin,
        servings,
        difficulty: 'Eigenes Rezept',
        tags: [tag, ...(timeMin <= 20 ? ['Schnell'] : [])],
        ingredients: parsedIngredients,
        steps: steps.length > 0 ? steps : ['Alle Zutaten nach Geschmack zubereiten.']
      };

      state.customRecipes.unshift(recipe);
      saveState();
      e.target.reset();
      document.getElementById('nr-emoji').value = '🍲';
      closeNewRecipe();
      renderAll();
      showToast(`✨ Eigenes Rezept <strong>${escapeHtml(title)}</strong> gespeichert!`);
    });

    // Shopping Add Form
    document.getElementById('shopping-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('shopping-name');
      const qtyInput = document.getElementById('shopping-qty');
      const unitInput = document.getElementById('shopping-unit');
      const locInput = document.getElementById('shopping-location');

      const res = addShoppingItem({
        name: nameInput.value,
        qty: qtyInput.value,
        unit: unitInput.value,
        location: locInput.value,
        key: nameInput.dataset.selectedKey
      });

      if (res) {
        showToast(`🛒 <strong>${escapeHtml(res.item.name)}</strong> auf die Einkaufsliste gesetzt.`);
        nameInput.value = '';
        delete nameInput.dataset.selectedKey;
        qtyInput.value = '1';
        nameInput.focus();
      }
    });

    // Auto-Transfer Toggle
    document.getElementById('toggle-auto-transfer').addEventListener('change', (e) => {
      state.settings.autoTransfer = e.target.checked;
      saveState();
      renderShopping();
      showToast(
        state.settings.autoTransfer
          ? '✅ Auto-Einräumen aktiviert: Abgehakte Produkte landen direkt im Vorrat.'
          : '⏸️ Auto-Einräumen pausiert: Produkte werden nur abgehakt.'
      );
    });

    // Shopping Actions
    document.getElementById('btn-check-all').addEventListener('click', checkAllOpenShoppingItems);
    document.getElementById('btn-clear-completed').addEventListener('click', clearCompletedShoppingItems);

    const handleShoppingClick = (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'toggle-shop') toggleShoppingItem(id);
      else if (action === 'del-shop') removeShoppingItem(id);
    };

    document.getElementById('shopping-open-container').addEventListener('click', handleShoppingClick);
    document.getElementById('shopping-done-container').addEventListener('click', handleShoppingClick);

    document.getElementById('shopping-open-container').addEventListener('change', (e) => {
      const sel = e.target.closest('[data-action="change-shop-loc"]');
      if (!sel) return;
      const item = state.shopping.find((s) => s.id === sel.dataset.id);
      if (!item) return;
      item.location = sel.value;
      saveState();
    });

    // Settings Modal
    const settingsModal = document.getElementById('settings-modal');
    const closeSettings = () => settingsModal.classList.add('hidden');
    document.getElementById('btn-open-settings').addEventListener('click', () => {
      settingsModal.classList.remove('hidden');
    });
    document.getElementById('btn-close-settings').addEventListener('click', closeSettings);

    document.getElementById('btn-export-data').addEventListener('click', () => {
      const jsonStr = JSON.stringify(state, null, 2);
      const filename = `frischfach-backup-${offsetDateISO(0)}.json`;
      if (window.FrischFachAndroid && typeof window.FrischFachAndroid.exportJson === 'function') {
        window.FrischFachAndroid.exportJson(filename, jsonStr);
        return;
      }
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      showToast('💾 Backup als JSON heruntergeladen.');
    });

    document.getElementById('input-import-data').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!Array.isArray(parsed.pantry) || !Array.isArray(parsed.shopping)) {
            throw new Error('Ungültiges Format');
          }
          state = {
            pantry: parsed.pantry,
            shopping: parsed.shopping,
            customRecipes: Array.isArray(parsed.customRecipes) ? parsed.customRecipes : [],
            settings: {
              autoTransfer: parsed.settings?.autoTransfer !== false,
              expiringFirst: parsed.settings?.expiringFirst !== false
            }
          };
          saveState();
          closeSettings();
          renderAll();
          showToast('📂 Backup erfolgreich wiederhergestellt!');
        } catch {
          showToast('⚠️ Die ausgewählte JSON-Datei konnte nicht geladen werden.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btn-load-demo').addEventListener('click', () => {
      state = createDemoState();
      saveState();
      closeSettings();
      renderAll();
      showToast('✨ Beispieldaten wurden geladen.');
    });

    document.getElementById('btn-clear-all').addEventListener('click', () => {
      const backup = JSON.parse(JSON.stringify(state));
      state.pantry = [];
      state.shopping = [];
      saveState();
      closeSettings();
      renderAll();
      showToast('🗑️ Vorrat und Einkaufsliste geleert.', () => {
        state = backup;
        saveState();
        renderAll();
      });
    });

    // Modal Backdrop Klick & Escape schließt offene Modals
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.classList.add('hidden');
          if (backdrop.id === 'recipe-modal') ui.activeRecipeId = null;
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
        ui.activeRecipeId = null;
      }
    });

    // Android-Zurück-Button-Integration (schließt zuerst offene Modals, wechselt sonst zum Haupttab)
    window.FRISCHFACH_HANDLE_BACK = function () {
      const openModals = Array.from(document.querySelectorAll('.modal-backdrop:not(.hidden)'));
      if (openModals.length > 0) {
        openModals.forEach((m) => m.classList.add('hidden'));
        ui.activeRecipeId = null;
        return true;
      }
      if (ui.activeTab !== 'pantry') {
        switchTab('pantry');
        return true;
      }
      return false;
    };
  }

  // =========================================================================
  // Start
  // =========================================================================
  populateSelects();
  setupAutocomplete({
    inputId: 'pantry-name',
    listId: 'pantry-autocomplete',
    qtyId: 'pantry-qty',
    unitId: 'pantry-unit',
    locationId: 'pantry-location'
  });
  setupAutocomplete({
    inputId: 'shopping-name',
    listId: 'shopping-autocomplete',
    qtyId: 'shopping-qty',
    unitId: 'shopping-unit',
    locationId: 'shopping-location'
  });
  bindEvents();
  renderAll();
})();
