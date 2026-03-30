// === Game Balance Constants ===
let MAX_PARTY_SIZE = 5;
let DEFAULT_GOLD = 100;
let BASE_AC = 10;
let XP_PER_LEVEL = 10;
let SELL_PRICE_RATIO = 0.5;
let POISON_DC = 12;
let UNARMED_DAMAGE = "1d2";
let POTION_HEAL_DICE = "1d6";
let POTION_HEAL_BONUS = 2;
let POTION_USE_THRESHOLD = 0.5;
let REST_HEAL = 1;
let REST_COST_PER_CHAR = 1;
let MSG_TIMEOUT = 2000;
let STAMINA_CON_MULTIPLIER = 3;
let STAMINA_BASE_DRAIN = 2;
let ENCUMBRANCE_CON_MULTIPLIER = 1;
let ENCUMBRANCE_MIN = 1;
let ENCUMBRANCE_MAX = 10;
let STAMINA_DAMAGE_RATIO = 2;
let STAMINA_ABSORB_PERCENT = 0.5;
let STAMINA_REST_RATE = 10;
let USE_MAP = false;

// === Adventure Generation Constants ===
let BOSS_CHANCE = 0.25;
let MINIBOSS_CHANCE = 0.35;

// === Character Generation Constants ===
let MIN_STAT_TOTAL = 70;
let MIN_HP = 4;
let FEMALE_STR_PENALTY = 2;
let MALE_CHANCE = 0.9;
let MIN_AGE = 16;
let AGE_RANGE = 30;
let HIRE_COST_MIN = 10;
let HIRE_COST_MAX = 100;
let HIRE_COST_QUALITY_SCALE = 2;
let HIRE_COST_HP_WEIGHT = 3;

// === Default Values ===
const GAME_DEFAULTS = {
  MAX_PARTY_SIZE: 5,
  DEFAULT_GOLD: 100,
  BASE_AC: 10,
  XP_PER_LEVEL: 10,
  SELL_PRICE_RATIO: 0.5,
  POISON_DC: 12,
  UNARMED_DAMAGE: "1d2",
  POTION_HEAL_DICE: "1d6",
  POTION_HEAL_BONUS: 2,
  POTION_USE_THRESHOLD: 0.5,
  REST_HEAL: 1,
  REST_COST_PER_CHAR: 1,
  MSG_TIMEOUT: 2000,
  STAMINA_CON_MULTIPLIER: 3,
  STAMINA_BASE_DRAIN: 2,
  ENCUMBRANCE_CON_MULTIPLIER: 1,
  ENCUMBRANCE_MIN: 1,
  ENCUMBRANCE_MAX: 10,
  STAMINA_DAMAGE_RATIO: 2,
  STAMINA_ABSORB_PERCENT: 0.5,
  STAMINA_REST_RATE: 10,
  USE_MAP: false,
  MIN_STAT_TOTAL: 70,
  MIN_HP: 4,
  FEMALE_STR_PENALTY: 2,
  MALE_CHANCE: 0.9,
  MIN_AGE: 16,
  AGE_RANGE: 30,
  HIRE_COST_MIN: 10,
  HIRE_COST_MAX: 100,
  HIRE_COST_QUALITY_SCALE: 2,
  HIRE_COST_HP_WEIGHT: 3,
  BOSS_CHANCE: 0.25,
  MINIBOSS_CHANCE: 0.35
};

// === Hydrate from localStorage ===
(function() {
  try {
    var saved = JSON.parse(localStorage.getItem("gameSettings"));
    if (saved) {
      if (saved.MAX_PARTY_SIZE !== undefined) MAX_PARTY_SIZE = saved.MAX_PARTY_SIZE;
      if (saved.DEFAULT_GOLD !== undefined) DEFAULT_GOLD = saved.DEFAULT_GOLD;
      if (saved.BASE_AC !== undefined) BASE_AC = saved.BASE_AC;
      if (saved.XP_PER_LEVEL !== undefined) XP_PER_LEVEL = saved.XP_PER_LEVEL;
      if (saved.SELL_PRICE_RATIO !== undefined) SELL_PRICE_RATIO = saved.SELL_PRICE_RATIO;
      if (saved.POISON_DC !== undefined) POISON_DC = saved.POISON_DC;
      if (saved.UNARMED_DAMAGE !== undefined) UNARMED_DAMAGE = saved.UNARMED_DAMAGE;
      if (saved.POTION_HEAL_DICE !== undefined) POTION_HEAL_DICE = saved.POTION_HEAL_DICE;
      if (saved.POTION_HEAL_BONUS !== undefined) POTION_HEAL_BONUS = saved.POTION_HEAL_BONUS;
      if (saved.POTION_USE_THRESHOLD !== undefined) POTION_USE_THRESHOLD = saved.POTION_USE_THRESHOLD;
      if (saved.REST_HEAL !== undefined) REST_HEAL = saved.REST_HEAL;
      if (saved.REST_COST_PER_CHAR !== undefined) REST_COST_PER_CHAR = saved.REST_COST_PER_CHAR;
      if (saved.MSG_TIMEOUT !== undefined) MSG_TIMEOUT = saved.MSG_TIMEOUT;
      if (saved.STAMINA_CON_MULTIPLIER !== undefined) STAMINA_CON_MULTIPLIER = saved.STAMINA_CON_MULTIPLIER;
      if (saved.STAMINA_BASE_DRAIN !== undefined) STAMINA_BASE_DRAIN = saved.STAMINA_BASE_DRAIN;
      if (saved.ENCUMBRANCE_CON_MULTIPLIER !== undefined) ENCUMBRANCE_CON_MULTIPLIER = saved.ENCUMBRANCE_CON_MULTIPLIER;
      if (saved.ENCUMBRANCE_MIN !== undefined) ENCUMBRANCE_MIN = saved.ENCUMBRANCE_MIN;
      if (saved.ENCUMBRANCE_MAX !== undefined) ENCUMBRANCE_MAX = saved.ENCUMBRANCE_MAX;
      if (saved.STAMINA_DAMAGE_RATIO !== undefined) STAMINA_DAMAGE_RATIO = saved.STAMINA_DAMAGE_RATIO;
      if (saved.STAMINA_ABSORB_PERCENT !== undefined) STAMINA_ABSORB_PERCENT = saved.STAMINA_ABSORB_PERCENT;
      if (saved.STAMINA_REST_RATE !== undefined) STAMINA_REST_RATE = saved.STAMINA_REST_RATE;
      if (saved.USE_MAP !== undefined) USE_MAP = saved.USE_MAP;
      if (saved.MIN_STAT_TOTAL !== undefined) MIN_STAT_TOTAL = saved.MIN_STAT_TOTAL;
      if (saved.MIN_HP !== undefined) MIN_HP = saved.MIN_HP;
      if (saved.FEMALE_STR_PENALTY !== undefined) FEMALE_STR_PENALTY = saved.FEMALE_STR_PENALTY;
      if (saved.MALE_CHANCE !== undefined) MALE_CHANCE = saved.MALE_CHANCE;
      if (saved.MIN_AGE !== undefined) MIN_AGE = saved.MIN_AGE;
      if (saved.AGE_RANGE !== undefined) AGE_RANGE = saved.AGE_RANGE;
      if (saved.HIRE_COST_MIN !== undefined) HIRE_COST_MIN = saved.HIRE_COST_MIN;
      if (saved.HIRE_COST_MAX !== undefined) HIRE_COST_MAX = saved.HIRE_COST_MAX;
      if (saved.HIRE_COST_QUALITY_SCALE !== undefined) HIRE_COST_QUALITY_SCALE = saved.HIRE_COST_QUALITY_SCALE;
      if (saved.HIRE_COST_HP_WEIGHT !== undefined) HIRE_COST_HP_WEIGHT = saved.HIRE_COST_HP_WEIGHT;
      if (saved.BOSS_CHANCE !== undefined) BOSS_CHANCE = saved.BOSS_CHANCE;
      if (saved.MINIBOSS_CHANCE !== undefined) MINIBOSS_CHANCE = saved.MINIBOSS_CHANCE;
    }
  } catch(e) {}
})();

// === Settings Accessor ===
function getGameSetting(key) {
  switch(key) {
    case "MAX_PARTY_SIZE": return MAX_PARTY_SIZE;
    case "DEFAULT_GOLD": return DEFAULT_GOLD;
    case "BASE_AC": return BASE_AC;
    case "XP_PER_LEVEL": return XP_PER_LEVEL;
    case "SELL_PRICE_RATIO": return SELL_PRICE_RATIO;
    case "POISON_DC": return POISON_DC;
    case "UNARMED_DAMAGE": return UNARMED_DAMAGE;
    case "POTION_HEAL_DICE": return POTION_HEAL_DICE;
    case "POTION_HEAL_BONUS": return POTION_HEAL_BONUS;
    case "POTION_USE_THRESHOLD": return POTION_USE_THRESHOLD;
    case "REST_HEAL": return REST_HEAL;
    case "REST_COST_PER_CHAR": return REST_COST_PER_CHAR;
    case "MSG_TIMEOUT": return MSG_TIMEOUT;
    case "STAMINA_CON_MULTIPLIER": return STAMINA_CON_MULTIPLIER;
    case "STAMINA_BASE_DRAIN": return STAMINA_BASE_DRAIN;
    case "ENCUMBRANCE_CON_MULTIPLIER": return ENCUMBRANCE_CON_MULTIPLIER;
    case "ENCUMBRANCE_MIN": return ENCUMBRANCE_MIN;
    case "ENCUMBRANCE_MAX": return ENCUMBRANCE_MAX;
    case "STAMINA_DAMAGE_RATIO": return STAMINA_DAMAGE_RATIO;
    case "STAMINA_ABSORB_PERCENT": return STAMINA_ABSORB_PERCENT;
    case "STAMINA_REST_RATE": return STAMINA_REST_RATE;
    case "USE_MAP": return USE_MAP;
    case "MIN_STAT_TOTAL": return MIN_STAT_TOTAL;
    case "MIN_HP": return MIN_HP;
    case "FEMALE_STR_PENALTY": return FEMALE_STR_PENALTY;
    case "MALE_CHANCE": return MALE_CHANCE;
    case "MIN_AGE": return MIN_AGE;
    case "AGE_RANGE": return AGE_RANGE;
    case "HIRE_COST_MIN": return HIRE_COST_MIN;
    case "HIRE_COST_MAX": return HIRE_COST_MAX;
    case "HIRE_COST_QUALITY_SCALE": return HIRE_COST_QUALITY_SCALE;
    case "HIRE_COST_HP_WEIGHT": return HIRE_COST_HP_WEIGHT;
    case "BOSS_CHANCE": return BOSS_CHANCE;
    case "MINIBOSS_CHANCE": return MINIBOSS_CHANCE;
    default: return undefined;
  }
}

// === Shared Utility Functions ===
function mod(score) { return Math.floor((score - 10) / 2); }
function modStr(m) { return m >= 0 ? "+" + m : "" + m; }
function roll(sides) { return Math.floor(Math.random() * sides) + 1; }
function rollDice(str) {
  var match = str.match(/(\d+)d(\d+)/);
  if (!match) return 0;
  var total = 0;
  for (var i = 0; i < parseInt(match[1]); i++) total += roll(parseInt(match[2]));
  return total;
}

function calcEncumbrance(equip, itemsObj) {
  var total = 0;
  if (!equip) return total;
  if (equip.weapon && itemsObj[equip.weapon]) total += (itemsObj[equip.weapon].encumbrance || 0);
  if (equip.armor && itemsObj[equip.armor]) total += (itemsObj[equip.armor].encumbrance || 0);
  if (equip.items) {
    equip.items.forEach(function(entry) {
      if (itemsObj[entry.key]) total += (itemsObj[entry.key].encumbrance || 0) * entry.qty;
    });
  }
  return total;
}

function calcEncumbranceModifier(encumbranceScore, conScore) {
  var maxEnc = conScore * ENCUMBRANCE_CON_MULTIPLIER;
  var raw = (encumbranceScore / maxEnc) * ENCUMBRANCE_MAX;
  return Math.max(ENCUMBRANCE_MIN, Math.min(ENCUMBRANCE_MAX, raw));
}

function calcMaxStamina(conScore) {
  return conScore * STAMINA_CON_MULTIPLIER;
}

// === Shared Data ===
const ATTR_NAMES = ["STR","DEX","CON","INT","WIS","CHA"];
const ATTR_FULL = ["Strength","Dexterity","Constitution","Intelligence","Wisdom","Charisma"];

// === Default Items (restore point for Reset) ===
const DEFAULT_ITEMS = {
  health_potion: {
    name: "Health Potion",
    price: 25,
    encumbrance: 1,
    type: "consumable",
    consumable: true,
    effect: "Restore 1d6 + 2 HP",
    desc: "A small glass vial filled with a swirling red liquid. Heals wounds upon consumption.",
    ascii: [
      "     ___     ",
      "    |   |    ",
      "    |   |    ",
      "   _|   |_   ",
      "  |  ~~~  |  ",
      "  |  ~~~  |  ",
      "  |  ~~~  |  ",
      "  |_______|  ",
    ].join("\n"),
  },
  leather_armor: {
    name: "Leather Armor",
    price: 50,
    encumbrance: 3,
    type: "armor",
    ac: 2,
    desc: "Tough but flexible armor made from boiled leather. Offers basic protection without hindering movement.",
    ascii: [
      "   _______   ",
      "  /       \\  ",
      " |  /   \\  | ",
      " | |     | | ",
      " | |     | | ",
      " |  \\   /  | ",
      "  \\___|___/  ",
      "    |   |    ",
    ].join("\n"),
  },
  chainmail_armor: {
    name: "Chainmail Armor",
    price: 150,
    encumbrance: 5,
    type: "armor",
    ac: 4,
    desc: "Interlocking metal rings woven into a sturdy shirt. Good protection for the battlefield.",
    ascii: [
      "   _______   ",
      "  /ooooooo\\  ",
      " |ooooooooo| ",
      " |ooooooooo| ",
      " |ooooooooo| ",
      " |ooooooooo| ",
      "  \\_______/  ",
      "    |ooo|    ",
    ].join("\n"),
  },
  platemail_armor: {
    name: "Platemail Armor",
    price: 500,
    encumbrance: 8,
    type: "armor",
    ac: 6,
    desc: "Heavy plates of forged steel riveted together. The finest protection gold can buy.",
    ascii: [
      "   _======_  ",
      "  /|[][][][\\  ",
      " |=|[][][][|=|",
      " |=|[][][][|=|",
      " |=|[][][][|=|",
      " |=|[][][][|=|",
      "  \\|_[][][_|/ ",
      "    |=[]=|   ",
    ].join("\n"),
  },
  dagger: {
    name: "Dagger",
    price: 25,
    encumbrance: 1,
    type: "weapon",
    damage: "1d4",
    desc: "A short, sharp blade easily concealed. Quick to draw and deadly up close.",
    ascii: [
      "        /|   ",
      "       / |   ",
      "      /  |   ",
      "     /   |   ",
      "    /   /    ",
      "   /   /     ",
      "  |___|      ",
      "    |        ",
    ].join("\n"),
  },
  sword: {
    name: "Sword",
    price: 75,
    encumbrance: 3,
    type: "weapon",
    damage: "1d8",
    desc: "A well-balanced longsword with a keen edge. The standard weapon of any respectable fighter.",
    ascii: [
      "        /|   ",
      "       / |   ",
      "      /  |   ",
      "     /   |   ",
      "    /   /    ",
      "   /   /     ",
      " _/___/___   ",
      "  |_____|    ",
      "    | |      ",
      "    |_|      ",
    ].join("\n"),
  },
  spear: {
    name: "Spear",
    price: 35,
    encumbrance: 2,
    type: "weapon",
    damage: "1d6",
    desc: "A long wooden shaft tipped with a sharpened iron point. Keeps enemies at a distance.",
    ascii: [
      "     /\\      ",
      "    /  \\     ",
      "   / /\\ \\    ",
      "    |  |     ",
      "    |  |     ",
      "    |  |     ",
      "    |  |     ",
      "    |  |     ",
      "    |  |     ",
      "    |__|     ",
    ].join("\n"),
  },
  bow: {
    name: "Bow",
    price: 50,
    encumbrance: 2,
    type: "weapon",
    damage: "1d6",
    desc: "A sturdy shortbow carved from yew. Requires arrows to use.",
    ascii: [
      "      )      ",
      "     /|      ",
      "    / |      ",
      "   (  |      ",
      "    \\ |      ",
      "     \\|      ",
      "      )      ",
    ].join("\n"),
  },
  arrow: {
    name: "Arrow",
    price: 1,
    encumbrance: 0,
    type: "ammo",
    consumable: true,
    desc: "A simple wooden arrow with an iron tip and feathered fletching. Ammunition for bows.",
    ascii: [
      "             ",
      "        -->  ",
      "             ",
    ].join("\n"),
  },
};

// === Items (full merchant version — superset used by all pages) ===
const ITEMS = {
  health_potion: {
    name: "Health Potion",
    price: 25,
    encumbrance: 1,
    type: "consumable",
    consumable: true,
    effect: "Restore 1d6 + 2 HP",
    desc: "A small glass vial filled with a swirling red liquid. Heals wounds upon consumption.",
    ascii: [
      "     ___     ",
      "    |   |    ",
      "    |   |    ",
      "   _|   |_   ",
      "  |  ~~~  |  ",
      "  |  ~~~  |  ",
      "  |  ~~~  |  ",
      "  |_______|  ",
    ].join("\n"),
  },
  leather_armor: {
    name: "Leather Armor",
    price: 50,
    encumbrance: 3,
    type: "armor",
    ac: 2,
    desc: "Tough but flexible armor made from boiled leather. Offers basic protection without hindering movement.",
    ascii: [
      "   _______   ",
      "  /       \\  ",
      " |  /   \\  | ",
      " | |     | | ",
      " | |     | | ",
      " |  \\   /  | ",
      "  \\___|___/  ",
      "    |   |    ",
    ].join("\n"),
  },
  chainmail_armor: {
    name: "Chainmail Armor",
    price: 150,
    encumbrance: 5,
    type: "armor",
    ac: 4,
    desc: "Interlocking metal rings woven into a sturdy shirt. Good protection for the battlefield.",
    ascii: [
      "   _______   ",
      "  /ooooooo\\  ",
      " |ooooooooo| ",
      " |ooooooooo| ",
      " |ooooooooo| ",
      " |ooooooooo| ",
      "  \\_______/  ",
      "    |ooo|    ",
    ].join("\n"),
  },
  platemail_armor: {
    name: "Platemail Armor",
    price: 500,
    encumbrance: 8,
    type: "armor",
    ac: 6,
    desc: "Heavy plates of forged steel riveted together. The finest protection gold can buy.",
    ascii: [
      "   _======_  ",
      "  /|[][][][\\  ",
      " |=|[][][][|=|",
      " |=|[][][][|=|",
      " |=|[][][][|=|",
      " |=|[][][][|=|",
      "  \\|_[][][_|/ ",
      "    |=[]=|   ",
    ].join("\n"),
  },
  dagger: {
    name: "Dagger",
    price: 25,
    encumbrance: 1,
    type: "weapon",
    damage: "1d4",
    desc: "A short, sharp blade easily concealed. Quick to draw and deadly up close.",
    ascii: [
      "        /|   ",
      "       / |   ",
      "      /  |   ",
      "     /   |   ",
      "    /   /    ",
      "   /   /     ",
      "  |___|      ",
      "    |        ",
    ].join("\n"),
  },
  sword: {
    name: "Sword",
    price: 75,
    encumbrance: 3,
    type: "weapon",
    damage: "1d8",
    desc: "A well-balanced longsword with a keen edge. The standard weapon of any respectable fighter.",
    ascii: [
      "        /|   ",
      "       / |   ",
      "      /  |   ",
      "     /   |   ",
      "    /   /    ",
      "   /   /     ",
      " _/___/___   ",
      "  |_____|    ",
      "    | |      ",
      "    |_|      ",
    ].join("\n"),
  },
  spear: {
    name: "Spear",
    price: 35,
    encumbrance: 2,
    type: "weapon",
    damage: "1d6",
    desc: "A long wooden shaft tipped with a sharpened iron point. Keeps enemies at a distance.",
    ascii: [
      "     /\\      ",
      "    /  \\     ",
      "   / /\\ \\    ",
      "    |  |     ",
      "    |  |     ",
      "    |  |     ",
      "    |  |     ",
      "    |  |     ",
      "    |  |     ",
      "    |__|     ",
    ].join("\n"),
  },
  bow: {
    name: "Bow",
    price: 50,
    encumbrance: 2,
    type: "weapon",
    damage: "1d6",
    desc: "A sturdy shortbow carved from yew. Requires arrows to use.",
    ascii: [
      "      )      ",
      "     /|      ",
      "    / |      ",
      "   (  |      ",
      "    \\ |      ",
      "     \\|      ",
      "      )      ",
    ].join("\n"),
  },
  arrow: {
    name: "Arrow",
    price: 1,
    encumbrance: 0,
    type: "ammo",
    consumable: true,
    desc: "A simple wooden arrow with an iron tip and feathered fletching. Ammunition for bows.",
    ascii: [
      "             ",
      "        -->  ",
      "             ",
    ].join("\n"),
  },
};

// === Default Environments ===
const DEFAULT_ENVIRONMENTS = {
  cave: {
    name: "Cave",
    descriptions: [
      "A dark cavern system beneath the island's hills.",
      "Damp tunnels echo with dripping water and scuttling creatures.",
      "Stalactites hang from the low ceiling like stone fangs."
    ],
    encounterDescriptions: [
      "Something stirs in the darkness ahead.",
      "Glowing eyes appear from a side tunnel.",
      "A guttural growl reverberates off the stone walls."
    ]
  },
  forest: {
    name: "Forest",
    descriptions: [
      "Ancient trees tower overhead, their canopy blocking most sunlight.",
      "A dense woodland where strange creatures lurk between the trunks.",
      "Twisted roots and thick undergrowth make every step treacherous."
    ],
    encounterDescriptions: [
      "Branches snap nearby as something approaches.",
      "A shadow darts between the trees ahead.",
      "The forest goes silent — something is watching."
    ]
  },
  swamp: {
    name: "Swamp",
    descriptions: [
      "Murky water and rotting vegetation stretch in every direction.",
      "Thick fog hangs over the fetid marshland.",
      "Bubbles rise from the dark water as unseen things move below."
    ],
    encounterDescriptions: [
      "The murky water ripples as something surfaces.",
      "A shape rises from the fog ahead.",
      "Squelching footsteps approach from the reeds."
    ]
  },
  ruins: {
    name: "Ruins",
    descriptions: [
      "Crumbling stone walls mark what was once a great settlement.",
      "Overgrown ruins hide dark passages and forgotten chambers.",
      "Ancient carvings on broken pillars hint at a lost civilization."
    ],
    encounterDescriptions: [
      "Something scurries behind a collapsed wall.",
      "A rattling sound echoes from a dark doorway.",
      "Dust falls from the ceiling as something moves above."
    ]
  },
  shore: {
    name: "Shore",
    descriptions: [
      "Rocky tidal pools and driftwood line the island's edge.",
      "Waves crash against jagged rocks along the coast.",
      "Salt spray and the cries of gulls fill the air."
    ],
    encounterDescriptions: [
      "Something crawls from the surf onto the rocks.",
      "A creature emerges from behind a large boulder.",
      "The tide reveals something lurking in a shallow pool."
    ]
  }
};

// === Environments (loaded from localStorage or defaults) ===
var ENVIRONMENTS = {};
(function() {
  try {
    var saved = JSON.parse(localStorage.getItem("environments"));
    if (saved && Object.keys(saved).length > 0) {
      ENVIRONMENTS = saved;
    } else {
      ENVIRONMENTS = JSON.parse(JSON.stringify(DEFAULT_ENVIRONMENTS));
    }
  } catch(e) {
    ENVIRONMENTS = JSON.parse(JSON.stringify(DEFAULT_ENVIRONMENTS));
  }
})();

// === Dice Utility Functions ===
function averageDice(str) {
  var match = str.match(/(\d+)d(\d+)/);
  if (!match) return 0;
  var count = parseInt(match[1]);
  var sides = parseInt(match[2]);
  return count * (sides + 1) / 2;
}

function calcMonsterStrength(monster) {
  var avgHp = averageDice(monster.hp);
  var avgDmg;
  if (monster.usesWeapon && monster.weapons) {
    var wepDmgs = Object.values(monster.weapons).map(function(d) { return averageDice(d); });
    avgDmg = wepDmgs.length > 0 ? wepDmgs.reduce(function(a, b) { return a + b; }, 0) / wepDmgs.length : 0;
  } else {
    avgDmg = averageDice(monster.dmg);
  }
  var atkBonus = monster.atk || 0;
  var hitChance = Math.min(0.95, Math.max(0.05, (21 - (12 - atkBonus)) / 20));
  var effectiveDmg = avgDmg * hitChance;
  var incomingHitChance = Math.min(0.95, Math.max(0.05, (21 - monster.ac) / 20));
  var survivalRounds = avgHp / (4 * incomingHitChance);
  var strength = effectiveDmg * survivalRounds * (monster.poison ? 1.8 : 1.0);
  return Math.round(strength * 100) / 100;
}

// === Hydrate ITEMS from localStorage (custom items) ===
(function() {
  try {
    var saved = JSON.parse(localStorage.getItem("customItems"));
    if (saved) {
      Object.keys(ITEMS).forEach(function(k) { delete ITEMS[k]; });
      Object.keys(saved).forEach(function(k) { ITEMS[k] = saved[k]; });
    }
  } catch(e) {}
})();
