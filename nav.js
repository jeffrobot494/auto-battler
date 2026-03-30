(function() {
  const pages = [
    { name: "Party Manager", file: "character-builder.html" },
    { name: "Level Up", file: "level-up.html" },
    { name: "Merchant", file: "merchant.html" },
    { name: "Equipment", file: "equipment.html" },
    { name: "Adventure", file: "adventure.html" },
    { name: "Resting", file: "resting.html" },
    { name: "Calendar", file: "calendar.html" },
    { name: "Map", file: "map.html" },
    { name: "Monster Editor", file: "monster-editor.html" },
    { name: "Item Editor", file: "item-editor.html" },
    { name: "Adventure Editor", file: "adventure-editor.html" },
    { name: "Environments", file: "environment-editor.html" },
    { name: "Adventure Gen", file: "adventure-generator.html" },
    { name: "Settings", file: "settings.html" },
  ];

  const current = location.pathname.split("/").pop();

  const nav = document.createElement("nav");
  nav.id = "game-nav";
  nav.innerHTML = pages.map(p =>
    p.file === current
      ? '<span class="nav-link active">' + p.name + '</span>'
      : '<a class="nav-link" href="' + p.file + '">' + p.name + '</a>'
  ).join("");

  const style = document.createElement("style");
  style.textContent = `
    #game-nav {
      display: flex;
      justify-content: center;
      gap: 8px;
      padding: 10px;
      margin-bottom: 16px;
      border-bottom: 2px solid #0f3460;
    }
    #game-nav .nav-link {
      font-family: 'Courier New', monospace;
      color: #e0e0e0;
      text-decoration: none;
      padding: 6px 16px;
      border: 1px solid #0f3460;
      border-radius: 4px;
      font-size: 14px;
    }
    #game-nav .nav-link:hover { background: #1a1a4e; color: #c4a747; }
    #game-nav .nav-link.active {
      background: #0f3460;
      color: #c4a747;
      cursor: default;
    }
  `;

  document.head.appendChild(style);
  document.body.insertBefore(nav, document.body.firstChild);
})();
