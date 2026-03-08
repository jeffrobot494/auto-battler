# Plan: Settings Page — Editable Game Constants

## Context

The auto-battler game has ~20 hardcoded gameplay constants (party size, XP formula, poison DC, rest cost, etc.) and 9 hardcoded item definitions (duplicated across 3 files). This plan creates a Settings page to make all of these editable, plus a shared `settings.js` loader so every page reads from the same source.

---

## New Files

### `settings.js` — Shared loader (like nav.js)

IIFE exposing a global `GameSettings` object. Single source of truth for defaults.

```
window.GameSettings = {
  load()          → returns merged { ...DEFAULT_SETTINGS, ...localStorage["settings"] }
  save(obj)       → writes to localStorage["settings"]
  loadItems()     → returns localStorage["items"] or DEFAULT_ITEMS
  saveItems(obj)  → writes to localStorage["items"]
  defaults()      → returns copy of DEFAULT_SETTINGS
  defaultItems()  → returns copy of DEFAULT_ITEMS
}
```

Also exposes a shared `rollDiceExpression(str)` that handles `"NdS+M"` format (currently each page has its own `rollDice` that only handles `"NdS"`).

**DEFAULT_SETTINGS:**

| Key | Default | Used In |
|-----|---------|---------|
| `genderMaleChance` | 0.9 | character-builder |
| `ageMin` | 16 | character-builder |
| `ageMax` | 45 | character-builder |
| `statDiceCount` | 3 | character-builder |
| `statDiceSides` | 6 | character-builder |
| `femaleStrPenalty` | -2 | character-builder |
| `wisdomPerDecade` | 1 | character-builder |
| `hpDiceCount` | 1 | character-builder |
| `hpDiceSides` | 8 | character-builder |
| `baseAC` | 10 | character-builder, equipment, adventure, level-up |
| `maxPartySize` | 5 | character-builder |
| `potionDrinkThreshold` | 0.5 | adventure |
| `potionHealDice` | "1d6+2" | adventure |
| `unarmedDamageDice` | "1d2" | adventure |
| `poisonSaveDC` | 12 | adventure |
| `initiativeChance` | 0.5 | adventure |
| `xpPerLevelMultiplier` | 10 | adventure, level-up |
| `levelUpMaxHpBonus` | 1 | adventure |
| `levelUpAttributePoints` | 1 | adventure |
| `merchantStartingGold` | 100 | merchant |
| `sellPriceRatio` | 0.5 | merchant |
| `restCostPerCharacter` | 1 | resting |
| `restHpRecovery` | 1 | resting |

**DEFAULT_ITEMS:** The full 9-item catalog (health_potion, leather_armor, chainmail_armor, platemail_armor, dagger, sword, spear, bow, arrow) with name, price, type, ac/damage, desc, ascii art — copied from current merchant.html.

### `settings.html` — Settings editor page

Single scrollable page with grouped sections, matching existing dark theme. Sections:

1. **Character Generation** — gender chance, age min/max, stat dice, STR penalty, WIS bonus, HP dice, base AC, max party size
2. **Combat** — potion threshold, potion heal dice, unarmed damage, poison DC, initiative chance
3. **XP / Leveling** — XP multiplier, HP bonus per level, attribute points per level
4. **Economy** — starting gold, sell ratio, rest cost, rest HP recovery
5. **Items** — table of 9 items with editable name, price, and type-specific fields (ac for armor, damage for weapons). Item keys are fixed (not renamable). Description and ASCII art are editable via expandable fields.

Auto-save on input change. Reset button restores all defaults.

---

## Nav Update (`nav.js`)

Add `{ name: "Settings", file: "settings.html" }` at the end of the pages array.

---

## Modifications to Existing Pages

Every page gets `<script src="settings.js"></script>` added before its inline `<script>`.

### `character-builder.html`
- Add `const settings = GameSettings.load();` at top
- `generateCharacter()`: replace `0.9` → `settings.genderMaleChance`, `16 + random*30` → `settings.ageMin + random*(ageMax-ageMin+1)`, `roll3d6()` → loop `statDiceCount` × `statDiceSides`, `-2` → `settings.femaleStrPenalty`, `floor(age/10)` → `floor(age/10) * settings.wisdomPerDecade`, `roll(8)` → roll `hpDiceCount`d`hpDiceSides`, `10` → `settings.baseAC`
- `rerollStats()`: same constant replacements
- Party size checks: `5` → `settings.maxPartySize` (3 occurrences: addToParty disabled check, addToParty guard, party count display)

### `merchant.html`
- Replace inline `ITEMS` const with `const ITEMS = GameSettings.loadItems();`
- `gold = 100` → `gold = settings.merchantStartingGold` (initial load + reset handler)
- `Math.floor(item.price / 2)` → `Math.floor(item.price * settings.sellPriceRatio)` (sell display + sell handler)

### `equipment.html`
- Replace inline `ITEMS` const with `const ITEMS = GameSettings.loadItems();`
- `10 + mod(...)` → `settings.baseAC + mod(...)` in `calcAC()`

### `adventure.html`
- Replace inline `ITEMS` const with `const ITEMS = GameSettings.loadItems();`
- `10 + mod(...)` → `settings.baseAC + mod(...)` in `calcAC()`
- Potion threshold: `0.5` → `settings.potionDrinkThreshold`
- Potion heal: `rollDice("1d6") + 2` → `rollDiceExpression(settings.potionHealDice)`
- Unarmed damage: `"1d2"` → `settings.unarmedDamageDice` (2 occurrences)
- Poison DC: `12` → `settings.poisonSaveDC` (2 occurrences + display string)
- Initiative: `0.5` → `settings.initiativeChance`
- XP needed: `p.level * 10` → `p.level * settings.xpPerLevelMultiplier`
- Level-up rewards: `p.maxHp++` → `+= settings.levelUpMaxHpBonus`, `p.attributePoints++` → `+= settings.levelUpAttributePoints`
- XP display in `renderCharDetail()`: `p.level * 10` → `p.level * settings.xpPerLevelMultiplier`

### `level-up.html`
- XP display: `(c.level || 1) * 10` → `* settings.xpPerLevelMultiplier` (2 occurrences)
- AC recalc: `10 + mod(...)` → `settings.baseAC + mod(...)`

### `resting.html`
- Cost calculation: `restingIds.length` → `restingIds.length * settings.restCostPerCharacter`
- Cost display: show `settings.restCostPerCharacter` per character
- HP recovery: `hp + 1` → `hp + settings.restHpRecovery`
- Success message: `"+1 HP"` → `"+" + settings.restHpRecovery + " HP"`

### `monster-editor.html`, `adventure-editor.html`, `map.html`
- Add `<script src="settings.js"></script>` for consistency only (no constant replacements needed)

---

## Key Design Decisions

1. **Items are NOT full CRUD** — item keys are fixed because game logic references them by key (`"bow"`, `"health_potion"`, `"arrow"`). Only properties (name, price, damage, ac) are editable.
2. **Separate localStorage keys** — `"settings"` for numeric/string constants, `"items"` for item definitions. Keeps data structures clean.
3. **Forward-compatible merge** — `Object.assign({}, DEFAULT_SETTINGS, saved)` ensures new settings added later get their defaults automatically.
4. **No mid-game issues** — combat runs to completion within adventure.html, so changing settings between pages is safe.

---

## Implementation Order

1. Create `settings.js` (shared loader + defaults + rollDiceExpression)
2. Create `settings.html` (full editor UI)
3. Update `nav.js` (add Settings link)
4. Update `merchant.html` (items centralization + economy settings)
5. Update `equipment.html` (items centralization + baseAC)
6. Update `adventure.html` (items + all combat/XP settings — largest change)
7. Update `character-builder.html` (char generation settings)
8. Update `level-up.html` (XP/AC settings)
9. Update `resting.html` (economy settings)
10. Add `settings.js` script tag to remaining pages

---

## Verification

1. **Fresh start**: Clear localStorage, visit each page — all defaults work, no errors
2. **Settings change**: Change XP multiplier to 5, run an adventure, verify level-up triggers at 5 XP
3. **Item edit**: Change sword price to 200g, verify merchant shows 200g buy / 100g sell
4. **Party size**: Change max party to 3, verify can't add 4th member
5. **Reset**: Click reset on settings page, verify all values revert to defaults
6. **Backward compat**: Existing saved games (characters, merchant gold, equipment) unaffected by adding settings.js
