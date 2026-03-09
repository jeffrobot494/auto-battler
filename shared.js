// === Shared Utility Functions ===

function loadJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch(e) { return fallback; }
}

function saveJSON(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function backfillCharacters(characters) {
  characters.forEach(function(c) {
    if (!c.maxHp) c.maxHp = c.hp;
    if (c.xp === undefined) c.xp = 0;
    if (c.level === undefined) c.level = 1;
    if (c.attributePoints === undefined) c.attributePoints = 0;
    if (c.maxStamina === undefined) c.maxStamina = c.stats[2] * STAMINA_CON_MULTIPLIER;
    if (c.stamina === undefined) c.stamina = c.maxStamina;
  });
}

function calcAC(char, equipEntry, itemsObj) {
  var ac = BASE_AC + mod(char.stats[1]);
  if (equipEntry && equipEntry.armor && itemsObj[equipEntry.armor]) {
    ac += itemsObj[equipEntry.armor].ac;
  }
  return ac;
}

function showMsg(text, type, timeoutMs) {
  var el = document.getElementById("msg");
  el.textContent = text;
  el.className = "msg " + type;
  setTimeout(function() { el.className = "msg"; }, timeoutMs || MSG_TIMEOUT);
}

function renderStatsGrid(containerId, c) {
  var grid = document.getElementById(containerId);
  grid.innerHTML = "";
  for (var i = 0; i < 6; i++) {
    var div = document.createElement("div");
    div.className = "stat-box";
    var m = mod(c.stats[i]);
    div.innerHTML =
      '<div class="label">' + ATTR_FULL[i] + '</div>' +
      '<div class="value">' + c.stats[i] + '</div>' +
      '<div class="mod">(' + modStr(m) + ')</div>';
    grid.appendChild(div);
  }
}

function renderCombatStats(containerId, entries) {
  var combat = document.getElementById(containerId);
  combat.innerHTML = "";
  entries.forEach(function(entry) {
    var div = document.createElement("div");
    div.className = "combat-stat";
    div.innerHTML =
      '<div class="label">' + entry[0] + '</div>' +
      '<div class="value">' + entry[1] + '</div>';
    combat.appendChild(div);
  });
}
