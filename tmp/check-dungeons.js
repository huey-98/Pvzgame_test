"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var texts = [];
var reports = [];

function stubCtx() {
  var ctx = {
    canvas: null,
    fillStyle: "",
    strokeStyle: "",
    font: "",
    textAlign: "left",
    shadowColor: "",
    shadowBlur: 0,
    shadowOffsetY: 0,
    globalAlpha: 1,
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    fillText: function (value) { texts.push(String(value)); },
    strokeText: function () {},
    measureText: function () { return { width: 8 }; },
    beginPath: function () {},
    closePath: function () {},
    moveTo: function () {},
    lineTo: function () {},
    arc: function () {},
    rect: function () {},
    roundRect: function () {},
    fill: function () {},
    stroke: function () {},
    fillRect: function () {},
    strokeRect: function () {},
    clearRect: function () {},
    save: function () {},
    restore: function () {},
    clip: function () {},
    translate: function () {},
    rotate: function () {},
    scale: function () {},
    setTransform: function () {},
    setLineDash: function () {},
    drawImage: function () {},
    createLinearGradient: function () {
      return { addColorStop: function () {} };
    },
    createRadialGradient: function () {
      return { addColorStop: function () {} };
    }
  };
  return ctx;
}

var canvasCtx = stubCtx();
var canvas = {
  width: 360,
  height: 640,
  style: {},
  getContext: function () { return canvasCtx; },
  getBoundingClientRect: function () {
    return { width: 360, height: 640, top: 0, left: 0, right: 360, bottom: 640 };
  }
};
canvasCtx.canvas = canvas;

var hint = { style: { display: "block" } };
var documentStub = {
  getElementById: function (id) {
    if (id === "game") return canvas;
    if (id === "start-hint") return hint;
    return { style: {}, addEventListener: function () {}, classList: { add: function () {}, remove: function () {}, contains: function () { return false; } } };
  },
  addEventListener: function () {},
  body: { appendChild: function () {} },
  createElement: function (tag) {
    if (tag === "canvas") {
      var off = stubCtx();
      var node = {
        width: 360,
        height: 640,
        style: {},
        getContext: function () { return off; }
      };
      off.canvas = node;
      return node;
    }
    return { style: {}, appendChild: function () {} };
  }
};

function FakeImage() {
  this.naturalWidth = 0;
  this.onload = null;
  this.onerror = null;
}
Object.defineProperty(FakeImage.prototype, "src", {
  set: function () {
    var self = this;
    if (self.onerror) self.onerror();
  }
});

var sandbox = {
  window: null,
  document: documentStub,
  Image: FakeImage,
  console: console,
  Math: Math,
  Date: Date,
  parseInt: parseInt,
  parseFloat: parseFloat,
  isNaN: isNaN,
  Infinity: Infinity,
  NaN: NaN,
  JSON: JSON,
  Array: Array,
  Object: Object,
  String: String,
  Number: Number,
  Boolean: Boolean,
  RegExp: RegExp,
  Error: Error,
  TypeError: TypeError,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  setInterval: setInterval,
  clearInterval: clearInterval,
  requestAnimationFrame: function (fn) { return setTimeout(function () { fn(0); }, 16); },
  cancelAnimationFrame: function (id) { clearTimeout(id); },
  fetch: function () { return Promise.resolve({ ok: false, status: 0, json: function () { return Promise.resolve({}); } }); },
  localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} },
  location: { protocol: "http:", href: "http://127.0.0.1/" },
  navigator: { userAgent: "node" },
  devicePixelRatio: 1,
  addEventListener: function () {},
  removeEventListener: function () {},
  innerWidth: 360,
  innerHeight: 640
};
sandbox.window = sandbox;
sandbox.global = sandbox;
sandbox.self = sandbox;

vm.createContext(sandbox);

[
  "src/config.js",
  "src/attributes.js",
  "src/equipment.js",
  "src/wall.js",
  "src/gems.js",
  "src/skills.js",
  "src/rifle.js",
  "src/accounts.js",
  "src/utils.js",
  "src/state.js",
  "src/combat.js",
  "src/update.js",
  "src/sprites.js",
  "src/render.js"
].forEach(function (file) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
});

var Game = sandbox.window.Game;
var C = Game.config;
var failures = [];
var passes = 0;

function fail(message) { failures.push(message); }
function pass() { passes += 1; }
function assert(cond, message) {
  if (cond) pass();
  else fail(message);
}

function wrapReports() {
  var orig = Game.accounts.reportRun;
  Game.accounts.reportRun = function (levelId, stats) {
    reports.push({ levelId: levelId, win: !!(stats && stats.win) });
    return orig.apply(this, arguments);
  };
}

function freezeCombat() {
  var s = Game.state;
  var session = s.session;
  var plan = session.waves[session.wave - 1];
  if (plan) session.spawnCount = plan.total;
  session.spawnTimer = 9999;
  session.eliteSpawned = true;
  session.bossSpawned = true;
  s.player.rifleEnabled = false;
  s.player.fireTimer = 99;
  s.wall.hp = s.wall.maxHp;
}

function lastWaveReady() {
  var session = Game.state.session;
  session.wave = session.waves.length;
  freezeCombat();
}

function dummyEnemy() {
  Game.spawnEnemy("normal", { x: 180, y: 200, silent: true });
}

function resultTexts() {
  texts.length = 0;
  Game.drawResult();
  return texts.slice();
}

function resultJoined() {
  return resultTexts().join(" | ");
}

wrapReports();
Game.reset();

var dungeonIds = (C.dungeons || []).map(function (item) { return item.id; });
assert(dungeonIds.length === 4, "副本数量应为 4，实际 " + dungeonIds.length);
assert(dungeonIds.join(",") === "51,52,53,54", "试炼大厅应只列 51–54，实际 " + dungeonIds.join(","));
C.levels.forEach(function (level) {
  assert(level.id < 51, "主线关卡不应包含副本 id " + level.id);
});
Game.openDungeonSelect();
var listed = Game.getSelectMissions().map(function (item) { return item.id; });
assert(listed.join(",") === "51,52,53,54", "getSelectMissions 在试炼大厅应只返回 51–54，实际 " + listed.join(","));
Game.openLevelSelect();
var campaignIds = Game.getSelectMissions().map(function (item) { return item.id; });
assert(campaignIds.indexOf(51) < 0 && campaignIds.indexOf(52) < 0 && campaignIds.indexOf(53) < 0 && campaignIds.indexOf(54) < 0, "关卡列表不应出现副本");
assert(Game.getContinueLevel() === C.levels[0].id, "零进度 getContinueLevel 应为主线第一关，实际 " + Game.getContinueLevel());
assert(Game.getContinueLevel() !== 51, "开始战斗目标不得是副本 51");

reports.length = 0;
Game.start(51);
assert(Game.state.session.dungeon === true, "51 应为副本局");
assert(Game.state.session.winMode === "survive", "51 应为 survive");
assert(Game.state.session.holdDuration === 90, "51 应守 90 秒");
freezeCombat();
dummyEnemy();
Game.state.session.elapsed = 89.5;
Game.update(0.2);
assert(Game.state.screen !== "victory", "未满 90 秒不应胜利");
Game.state.screen = "playing";
dummyEnemy();
Game.state.session.elapsed = 90;
Game.update(0.05);
assert(Game.state.screen === "victory", "survive 到 90 秒应胜利，实际 " + Game.state.screen);
assert(Game.state.enemies.length > 0, "survive 胜利不必清场");
assert(reports.length && reports[reports.length - 1].levelId === 51, "51 胜利应按副本 id 上报");
assert(Game.accounts.getCompletedCount() === 0, "completedCount 不应计入副本，实际 " + Game.accounts.getCompletedCount());
assert(Game.getContinueLevel() === C.levels[0].id, "通关副本后 getContinueLevel 仍应看主线");
var surviveCopy = resultJoined();
assert(surviveCopy.indexOf("尸潮已被肃清") < 0, "副本胜利不得写「尸潮已被肃清」：" + surviveCopy);
assert(surviveCopy.indexOf("已通关全部开放关卡") < 0, "副本胜利不得写「已通关全部开放关卡」：" + surviveCopy);

reports.length = 0;
Game.start(52);
assert(Game.state.session.winMode === "clear", "52 应为 clear");
lastWaveReady();
dummyEnemy();
Game.update(0.05);
assert(Game.state.screen !== "victory", "场上还有怪时 clear 不应胜利");
Game.state.enemies = [];
Game.state.pendingSpawns = [];
Game.update(0.05);
assert(Game.state.screen === "victory", "清场后 clear 应胜利，实际 " + Game.state.screen);
assert(reports.length && reports[reports.length - 1].levelId === 52, "52 胜利应按副本 id 上报");
var clearCopy = resultJoined();
assert(clearCopy.indexOf("尸潮已被肃清") < 0, "52 胜利不得写「尸潮已被肃清」");
assert(clearCopy.indexOf("已通关全部开放关卡") < 0, "52 胜利不得写「已通关全部开放关卡」");

reports.length = 0;
Game.start(53);
assert(Game.state.session.winMode === "quota", "53 应为 quota");
assert(Game.state.session.killTarget === 50, "53 击杀目标应为 50");
freezeCombat();
dummyEnemy();
Game.state.session.kills = 49;
Game.update(0.05);
assert(Game.state.screen !== "victory", "击杀未满 50 不应胜利");
Game.state.screen = "playing";
dummyEnemy();
Game.state.session.kills = 50;
Game.update(0.05);
assert(Game.state.screen === "victory", "击杀满 50 应胜利，实际 " + Game.state.screen);
assert(Game.state.enemies.length > 0, "quota 胜利不必清场");
assert(reports.length && reports[reports.length - 1].levelId === 53, "53 胜利应按副本 id 上报");
var quotaCopy = resultJoined();
assert(quotaCopy.indexOf("尸潮已被肃清") < 0, "53 胜利不得写「尸潮已被肃清」");
assert(quotaCopy.indexOf("已通关全部开放关卡") < 0, "53 胜利不得写「已通关全部开放关卡」");

reports.length = 0;
Game.start(54);
assert(Game.state.session.winMode === "crisis", "54 应为 crisis");
assert(Game.state.session.prepPicks === 10, "开局应有 10 次选词条");
assert(Game.state.session.combatStarted === false, "选完前不应开战");
assert(Game.state.screen === "upgrade", "选词条时应在升级界面，实际 " + Game.state.screen);
var elapsedBefore = Game.state.session.elapsed;
Game.update(1);
assert(Game.state.session.elapsed === elapsedBefore, "选完前不计时");
assert(Game.state.enemies.length === 0, "选完前不刷首领");
var picks = 0;
while (Game.state.session && !Game.state.session.combatStarted && Game.state.screen === "upgrade" && Game.state.upgradeCards.length && picks < 20) {
  Game.chooseTrait(0);
  picks += 1;
}
assert(picks === 10, "应先选 10 次词条再开战，实际 " + picks);
assert(Game.state.session.combatStarted === true, "选完后应开战");
assert(Game.state.screen === "playing", "选完后应进入战斗");
assert(Game.state.session.elapsed === 0, "开战时应重置计时");
var boss = Game.state.enemies[0];
assert(boss && boss.immortal === true, "选完后首领应为 immortal");
var hpBefore = boss.hp;
var scoreBefore = Game.state.session.score || 0;
Game.hurtEnemy(boss, 40);
assert(Game.state.session.score === scoreBefore + 40, "伤害应进积分");
assert(boss.hp === Math.max(1, hpBefore - 40), "immortal 首领仍扣血但不低于公式值");
boss.hp = 1;
Game.hurtEnemy(boss, 999);
assert(boss.hp >= 1, "hp 不得低于 1");
assert(Game.state.enemies.indexOf(boss) >= 0, "伤害不得走击杀移除");
Game.killEnemy(0);
assert(Game.state.enemies.length > 0 && Game.state.enemies[0].immortal, "killEnemy 不得移除 immortal 首领");
freezeCombat();
Game.state.session.elapsed = 179;
Game.update(0.05);
assert(Game.state.screen !== "victory", "未满 180 秒不应结束");
Game.state.screen = "playing";
Game.state.session.elapsed = 180;
Game.update(0.05);
assert(Game.state.screen === "victory", "180 秒应胜利，实际 " + Game.state.screen);
assert(reports.length && reports[reports.length - 1].levelId === 54 && reports[reports.length - 1].win === true, "54 到点应按副本 id 上报胜利");
var crisisCopy = resultJoined();
assert(crisisCopy.indexOf("尸潮已被肃清") < 0, "54 胜利不得写「尸潮已被肃清」");
assert(crisisCopy.indexOf("已通关全部开放关卡") < 0, "54 胜利不得写「已通关全部开放关卡」");

reports.length = 0;
Game.start(54);
while (Game.state.session && !Game.state.session.combatStarted && Game.state.screen === "upgrade" && Game.state.upgradeCards.length) {
  Game.chooseTrait(0);
}
freezeCombat();
Game.damageWall(Game.state.wall.hp + 10, 180, Game.state.wall.y);
assert(Game.state.screen === "defeat", "城墙破应失败，实际 " + Game.state.screen);
assert(reports.length && reports[reports.length - 1].levelId === 54 && reports[reports.length - 1].win === false, "54 失败也应按副本 id 上报");

assert(Game.accounts.getCompletedCount() === 0, "全部副本通关后 completedCount 仍应为 0");
Game.accounts.reportRun(1, { time: 1, kills: 1, win: true });
assert(Game.accounts.getCompletedCount() === 1, "主线通关才计入 completedCount");
assert(Game.getContinueLevel() !== 51 && Game.getContinueLevel() !== 52 && Game.getContinueLevel() !== 53 && Game.getContinueLevel() !== 54, "getContinueLevel 不得回落到副本");

Game.start(1);
lastWaveReady();
Game.state.enemies = [];
Game.state.pendingSpawns = [];
Game.state.player.level = C.maxLevel;
Game.state.player.xp = Game.state.player.nextXp;
Game.update(0.05);
assert(Game.state.screen === "victory", "主线胜利对照应成功");
var campaignCopy = resultJoined();
assert(campaignCopy.indexOf("尸潮已被肃清") >= 0, "主线胜利仍应使用原副标题");

if (failures.length) {
  console.log("FAIL " + failures.length + " / pass " + passes);
  failures.forEach(function (item) { console.log(" - " + item); });
  process.exit(1);
}
console.log("OK " + passes + " assertions");
