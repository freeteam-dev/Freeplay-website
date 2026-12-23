// Easy-to-edit Freeplay Sandbox Wiki Data

const WIKI_CATEGORIES = [
  {
    "id": "history",
    "title": "History",
    "icon": "src/book_open.png"
  },
  {
    "id": "unreleased",
    "title": "Unreleased Versions",
    "icon": "src/application_view_tile.png"
  },
  {
    "id": "documentary",
    "title": "Documentary",
    "icon": "src/film.png"
  },
  {
    "id": "devlog",
    "title": "Devlog",
    "icon": "src/bell.png"
  },
  {
    "id": "features",
    "title": "Added Features",
    "icon": "src/new.png"
  }
];

const WIKI_ARTICLES = [
  {
    "id": "why-is-there-wierd-shape-models-in-accessories",
    "title": "Why is there Wierd Shape Models in accessories?",
    "category": "documentary",
    "icon": "src/note.png",
    "image": "screenshots/n4.PNG",
    "updated": "2026-12-21",
    "author": "Local Draft",
    "summary": "Frps - Wierd accessories",
    "body": "<h1>Why is there Wierd Shape Models in accessories?</h1><p>well, this Freeplay Sandbox it was called My sandbox build test (not part 1) i just add some test dummy like you see in the photo, a character i use it to test accessories to get system find head,hands..etc. i know this is wierd but i replace some high-poly characters and i forgot to replace glb models to a high-poly models like new characters i added to game. its kinda looks like roblox combined with minecraft but soon i will add new  accessories instead of blocky accessories</p>"
  },
  {
    "id": "history-of-freeplay",
    "image": "screenshots/d1.PNG",
    "title": "History of Freeplay Sandbox",
    "category": "history",
    "icon": "src/book_open.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "How the game went from an idea to the 1.0 beta 1 demo.",
    "body": "\n      <h2>The idea</h2>\n      <p>Freeplay Sandbox started as one big idea: a 3D physics sandbox where you build, explore, spawn things and cause chaos. It was planned in parts: menus, in-game tools, a building tool, multiplayer and a spawn menu.</p>\n      <h2>Development</h2>\n      <p>The game is made in Godot. Early work went into the main menu, the account screen with skins and accessories, and the first weapons and tools.</p>\n      <h2>1.0 beta 1</h2>\n      <p>December 2026: the first public build, released as a demo. It has known bugs such as the ragdoll glitch.</p>\n      <h2>What is next</h2>\n      <p>Version 1.2 is planned to bring more features. The Workshop is planned for 1.5.</p>\n    "
  },
  {
    "id": "unreleased-1-2",
    "title": "Version 1.2 (unreleased)",
    "category": "unreleased",
	"image": "https://www.techadvisor.com/wp-content/uploads/2023/04/Learn_to_code.jpg?quality=50&strip=all&w=1024",
    "icon": "src/application_view_tile.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "More features and bug fixes planned after 1.0 beta 1.",
    "body": "\n      <h2>Planned</h2>\n      <ul>\n        <li>More features on top of 1.0 beta 1.</li>\n        <li>Fixes for known bugs, including the ragdoll glitch.</li>\n      </ul>\n      <p>Unreleased content can change or be cut before release.</p>\n    "
  },
  {
    "id": "unreleased-1-5",
    "title": "Version 1.5 and the Workshop (unreleased)",
    "category": "unreleased",
	"image": "https://www.techadvisor.com/wp-content/uploads/2023/04/Learn_to_code.jpg?quality=50&strip=all&w=1024",
    "icon": "src/bricks.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "The Workshop is under construction and launches with update 1.5.",
    "body": "\n      <h2>Workshop</h2>\n      <p>The Workshop is currently under construction and will launch with update 1.5.</p>\n      <h2>Other platforms</h2>\n      <p>Android and iOS editions are marked as coming soon.</p>\n    "
  },
  {
    "id": "documentary-story",
    "image": "screenshots/h1.PNG",
    "title": "The Story Behind the Game",
    "category": "documentary",
    "icon": "src/film.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "Why Freeplay Sandbox exists and how it is made.",
    "body": "\n      <h2>Why make it</h2>\n      <p>A sandbox where you can build a house, then destroy it with a disaster. Everything in the game grew from that wish.</p>\n      <h2>How it is made</h2>\n      <p>The game is built one part at a time: first the interface, then the in-game tools, then building, multiplayer and the spawn menu.</p>\n      <h2>Its own game</h2>\n      <p>Freeplay Sandbox is its own game with its own tools, and Community-made models</p>\n    "
  },
  {
    "id": "devlog-dec-2026",
    "title": "Devlog: December 2026",
	"image": "https://www.techadvisor.com/wp-content/uploads/2023/04/Learn_to_code.jpg?quality=50&strip=all&w=1024",
    "category": "devlog",
    "icon": "src/newspaper.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "1.0 beta 1 released and the Workshop moved to 1.5.",
    "body": "\n      <h2>1.0 beta 1</h2>\n      <p>First public demo released. Known issue: ragdoll glitch.</p>\n      <h2>Workshop</h2>\n      <p>The Workshop needs a lot of work, so it moves to update 1.5.</p>\n    "
  },
  {
    "id": "feature-weapons",
    "image": "screenshots/s2.PNG",
    "title": "Weapons",
    "category": "features",
    "icon": "src/bomb.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "Weapons with first-person viewmodels.",
    "body": "<h2>Weapons</h2><p>Added in 1.0 beta 1.</p>"
  },
  {
    "id": "feature-building-tool",
    "image": "screenshots/s1.PNG",
    "title": "Building Tool",
    "category": "features",
    "icon": "src/house.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "Spawn props, grab them and build your own house.",
    "body": "<h2>Building Tool</h2><p>Added in 1.0 beta 1.</p>"
  },
  {
    "id": "feature-disasters",
    "title": "Disasters",
	"image": "screenshots/s5.PNG",
    "category": "features",
    "icon": "src/disasters.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "Events that destroy what you built.",
    "body": "<h2>Disasters</h2><p>Added in 1.0 beta 1.</p>"
  },
  {
    "id": "feature-playermodels",
    "image": "screenshots/n2.PNG",
    "title": "Playermodels",
    "category": "features",
    "icon": "src/user.png",
    "updated": "2026-12-20",
    "author": "Farid",
    "summary": "Customize your character with skins and models.",
    "body": "<h2>Playermodels</h2><p>Added in 1.0 beta 1.</p>"
  }
];
