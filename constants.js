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

// === Character Generation Constants ===
let MIN_STAT_TOTAL = 70;
let MIN_HP = 4;
let FEMALE_STR_PENALTY = 2;
let MALE_CHANCE = 0.9;
let MIN_AGE = 16;
let AGE_RANGE = 30;
let HIRE_COST_MIN = 10;
let HIRE_COST_MAX = 100;
let HIRE_COST_QUALITY_DIVISOR = 30;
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
  MIN_STAT_TOTAL: 70,
  MIN_HP: 4,
  FEMALE_STR_PENALTY: 2,
  MALE_CHANCE: 0.9,
  MIN_AGE: 16,
  AGE_RANGE: 30,
  HIRE_COST_MIN: 10,
  HIRE_COST_MAX: 100,
  HIRE_COST_QUALITY_DIVISOR: 30,
  HIRE_COST_HP_WEIGHT: 3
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
      if (saved.MIN_STAT_TOTAL !== undefined) MIN_STAT_TOTAL = saved.MIN_STAT_TOTAL;
      if (saved.MIN_HP !== undefined) MIN_HP = saved.MIN_HP;
      if (saved.FEMALE_STR_PENALTY !== undefined) FEMALE_STR_PENALTY = saved.FEMALE_STR_PENALTY;
      if (saved.MALE_CHANCE !== undefined) MALE_CHANCE = saved.MALE_CHANCE;
      if (saved.MIN_AGE !== undefined) MIN_AGE = saved.MIN_AGE;
      if (saved.AGE_RANGE !== undefined) AGE_RANGE = saved.AGE_RANGE;
      if (saved.HIRE_COST_MIN !== undefined) HIRE_COST_MIN = saved.HIRE_COST_MIN;
      if (saved.HIRE_COST_MAX !== undefined) HIRE_COST_MAX = saved.HIRE_COST_MAX;
      if (saved.HIRE_COST_QUALITY_DIVISOR !== undefined) HIRE_COST_QUALITY_DIVISOR = saved.HIRE_COST_QUALITY_DIVISOR;
      if (saved.HIRE_COST_HP_WEIGHT !== undefined) HIRE_COST_HP_WEIGHT = saved.HIRE_COST_HP_WEIGHT;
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
    case "MIN_STAT_TOTAL": return MIN_STAT_TOTAL;
    case "MIN_HP": return MIN_HP;
    case "FEMALE_STR_PENALTY": return FEMALE_STR_PENALTY;
    case "MALE_CHANCE": return MALE_CHANCE;
    case "MIN_AGE": return MIN_AGE;
    case "AGE_RANGE": return AGE_RANGE;
    case "HIRE_COST_MIN": return HIRE_COST_MIN;
    case "HIRE_COST_MAX": return HIRE_COST_MAX;
    case "HIRE_COST_QUALITY_DIVISOR": return HIRE_COST_QUALITY_DIVISOR;
    case "HIRE_COST_HP_WEIGHT": return HIRE_COST_HP_WEIGHT;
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

// === Shared Data ===
const ATTR_NAMES = ["STR","DEX","CON","INT","WIS","CHA"];
const ATTR_FULL = ["Strength","Dexterity","Constitution","Intelligence","Wisdom","Charisma"];

// === Default Items (restore point for Reset) ===
const DEFAULT_ITEMS = {
  health_potion: {
    name: "Health Potion",
    price: 25,
    type: "consumable",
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
    type: "ammo",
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
    type: "consumable",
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
    type: "ammo",
    desc: "A simple wooden arrow with an iron tip and feathered fletching. Ammunition for bows.",
    ascii: [
      "             ",
      "        -->  ",
      "             ",
    ].join("\n"),
  },
};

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
