/* 静态数据层：新增敌人、词条或波次时优先修改这里。 */
(function (Game) {
  "use strict";
  var levelOneWaves = [
    { total: 12, interval: .72, mix: ["normal"] },
    { total: 18, interval: .65, mix: ["normal", "runner", "normal"] },
    { total: 20, interval: .62, mix: ["normal", "runner", "splitter"] },
    { total: 26, interval: .54, mix: ["normal", "runner", "splitter", "runner"], elitePool: ["normalElite", "runnerElite", "splitterElite"] },
    { total: 28, interval: .5, mix: ["normal", "runner", "normal", "runner"], boss: true }
  ];
  var levelTwoWaves = [
    { total: 8, interval: 1.2, mix: ["normal"] },
    { total: 11, interval: 1.1, mix: ["normal", "runner"] },
    { total: 15, interval: 1, mix: ["normal", "runner", "splitter"] },
    { total: 19, interval: .6, mix: ["normal", "runner", "splitter"], elite: "runnerElite" },
    { total: 22, interval: .58, mix: ["splitter", "runner"] },
    { total: 32, interval: .56, mix: ["normal", "splitter", "runner"] },
    { total: 34, interval: .54, mix: ["runner", "splitter"], boss: true },
    { total: 36, interval: .52, mix: ["normal", "runner", "splitter"] },
    { total: 38, interval: .5, mix: ["runner", "splitter", "runner"] },
    { total: 43, interval: .48, mix: ["normal", "runner", "splitter"] }
  ];
  var levelThreeWaves = [
    { total: 10, interval: 1.6, mix: ["normal"] },
    { total: 14, interval: 1.45, mix: ["normal", "runner"] },
    { total: 19, interval: 1.3, mix: ["normal", "runner", "splitter"] },
    { total: 23, interval: .55, mix: ["normal", "runner", "splitter"], elite: "splitterElite" },
    { total: 27, interval: .52, mix: ["splitter", "runner"] },
    { total: 44, interval: .5, mix: ["normal", "splitter", "runner"] },
    { total: 48, interval: .48, mix: ["runner", "splitter"], boss: true },
    { total: 53, interval: .46, mix: ["normal", "runner", "splitter"] },
    { total: 58, interval: .45, mix: ["runner", "splitter", "runner"] },
    { total: 62, interval: .42, mix: ["normal", "runner", "splitter"] }
  ];
  var levelFourWaves = [
    { total: 10, interval: 1.6, mix: ["normal"] },
    { total: 14, interval: 1.45, mix: ["normal", "runner"] },
    { total: 19, interval: 1.3, mix: ["normal", "runner", "splitter"] },
    { total: 23, interval: .55, mix: ["normal", "runner", "splitter"], elite: "splitterElite" },
    { total: 27, interval: .52, mix: ["splitter", "runner"] },
    { total: 52, interval: .46, mix: ["normal", "splitter", "runner"], hpScale: 1.15 },
    { total: 58, interval: .44, mix: ["runner", "splitter"], boss: true, hpScale: 1.25 },
    { total: 66, interval: .42, mix: ["normal", "runner", "splitter"], hpScale: 1.4 },
    { total: 74, interval: .4, mix: ["runner", "splitter", "runner"], hpScale: 1.5 },
    { total: 84, interval: .38, mix: ["normal", "runner", "splitter"], hpScale: 1.6 }
  ];
  var levelFiveWaves = [
    { total: 12, interval: 1.5, mix: ["normal"] },
    { total: 16, interval: 1.35, mix: ["normal", "runner"] },
    { total: 21, interval: 1.2, mix: ["normal", "basketball", "runner"] },
    { total: 26, interval: .55, mix: ["normal", "runner", "basketball", "splitter"], elite: "basketballElite" },
    { total: 30, interval: .5, mix: ["basketball", "runner", "splitter", "normal"] },
    { total: 56, interval: .44, mix: ["normal", "basketball", "runner", "splitter"], hpScale: 1.2 },
    { total: 62, interval: .42, mix: ["runner", "basketball", "splitter", "normal"], boss: true, hpScale: 1.3 },
    { total: 70, interval: .4, mix: ["normal", "basketball", "runner", "splitter"], hpScale: 1.45 },
    { total: 78, interval: .38, mix: ["basketball", "runner", "splitter", "normal"], hpScale: 1.55 },
    { total: 88, interval: .36, mix: ["normal", "basketball", "runner", "splitter"], hpScale: 1.7 }
  ];
  var levelSixWaves = [
    { total: 10, interval: 1.5, mix: ["basketball"] },
    { total: 13, interval: 1.35, mix: ["basketball", "splitter"] },
    { total: 17, interval: 1.2, mix: ["basketball", "splitter", "basketball", "armored"] },
    { total: 22, interval: .55, mix: ["splitter", "basketball", "armored", "splitter"], elite: "basketballElite" },
    { total: 27, interval: .5, mix: ["basketball", "splitter", "basketball", "armored"] },
    { total: 36, interval: .46, mix: ["basketball", "armored", "splitter", "splitter", "basketball"], hpScale: 1.2 },
    { total: 41, interval: .44, mix: ["splitter", "basketball", "armored", "basketball", "splitter"], boss: true, hpScale: 1.35 },
    { total: 45, interval: .42, mix: ["basketball", "armored", "splitter", "basketball", "splitter"], hpScale: 1.5 },
    { total: 50, interval: .4, mix: ["basketball", "splitter", "armored", "basketball", "splitter"], hpScale: 1.6 },
    { total: 56, interval: .38, mix: ["basketball", "armored", "splitter", "basketball", "splitter"], hpScale: 1.75 },
    { total: 63, interval: .36, mix: ["splitter", "basketball", "armored", "basketball", "splitter"], hpScale: 1.9 }
  ];
  var levelSevenWaves = [
    { total: 10, interval: 1.5, mix: ["normal"] },
    { total: 13, interval: 1.35, mix: ["normal", "splitter"] },
    { total: 17, interval: 1.2, mix: ["normal", "armored", "splitter"] },
    { total: 22, interval: .55, mix: ["splitter", "armored", "normal", "splitter"], elite: "armoredElite" },
    { total: 26, interval: .5, mix: ["normal", "armored", "splitter", "normal"] },
    { total: 38, interval: .46, mix: ["armored", "normal", "splitter", "splitter"], hpScale: 1.2 },
    { total: 42, interval: .44, mix: ["normal", "splitter", "armored", "normal"], boss: true, hpScale: 1.35 },
    { total: 47, interval: .42, mix: ["splitter", "armored", "normal", "splitter"], hpScale: 1.5 },
    { total: 52, interval: .4, mix: ["normal", "armored", "splitter", "normal"], hpScale: 1.65 },
    { total: 57, interval: .38, mix: ["armored", "splitter", "normal", "splitter"], hpScale: 1.8 },
    { total: 63, interval: .36, mix: ["normal", "armored", "splitter", "normal"], hpScale: 1.95 },
    { total: 69, interval: .34, mix: ["splitter", "normal", "armored", "splitter"], hpScale: 2.1 }
  ];
  var levelEightWaves = [
    { total: 12, interval: 1.5, mix: ["runner"] },
    { total: 16, interval: 1.35, mix: ["runner", "basketball"] },
    { total: 22, interval: 1.2, mix: ["basketball", "runner", "bird"] },
    { total: 32, interval: .5, mix: ["bird", "runner", "basketball", "bird"], elite: "birdElite" },
    { total: 40, interval: .46, mix: ["runner", "bird", "basketball", "runner"] },
    { total: 62, interval: .42, mix: ["bird", "basketball", "runner", "bird"], hpScale: 1.2 },
    { total: 74, interval: .4, mix: ["runner", "bird", "basketball", "bird"], boss: true, hpScale: 1.35 },
    { total: 92, interval: .38, mix: ["basketball", "runner", "bird", "runner"], hpScale: 1.5 },
    { total: 108, interval: .36, mix: ["bird", "runner", "basketball", "bird"], hpScale: 1.65 },
    { total: 126, interval: .34, mix: ["runner", "basketball", "bird", "runner"], hpScale: 1.8 },
    { total: 146, interval: .32, mix: ["bird", "basketball", "runner", "bird"], hpScale: 1.95 },
    { total: 168, interval: .3, mix: ["runner", "bird", "basketball", "runner"], hpScale: 2.1 }
  ];
  var levelNineWaves = [
    { total: 10, interval: 1.65, mix: ["runner"] },
    { total: 14, interval: 1.55, mix: ["runner", "armored"] },
    { total: 20, interval: 1.45, mix: ["runner", "armored", "flame"] },
    { total: 26, interval: 1.3, mix: ["runner", "armored", "flame", "runner"], elite: "flameElite" },
    { total: 40, interval: .9, mix: ["runner", "flame", "armored", "runner"] },
    { total: 64, interval: .62, mix: ["runner", "armored", "flame", "runner"], hpScale: 1.2 },
    { total: 80, interval: .44, mix: ["armored", "runner", "flame", "runner"], boss: true, hpScale: 1.35 },
    { total: 98, interval: .4, mix: ["runner", "flame", "armored", "flame", "runner"], hpScale: 1.5 },
    { total: 118, interval: .36, mix: ["armored", "runner", "flame", "runner", "flame"], hpScale: 1.65 },
    { total: 138, interval: .33, mix: ["runner", "flame", "armored", "runner", "flame"], hpScale: 1.8 },
    { total: 168, interval: .3, mix: ["armored", "flame", "runner", "flame", "runner"], hpScale: 1.95 }
  ];
  var levelTenWaves = [
    { total: 10, interval: 1.5, mix: ["normal"] },
    { total: 14, interval: 1.35, mix: ["normal", "flame"] },
    { total: 20, interval: 1.2, mix: ["normal", "flame", "snowman"] },
    { total: 28, interval: .55, mix: ["normal", "flame", "snowman", "normal"], elite: "snowmanElite" },
    { total: 38, interval: .5, mix: ["flame", "normal", "snowman", "normal"] },
    { total: 56, interval: .45, mix: ["normal", "snowman", "flame", "normal"], hpScale: 1.2 },
    { total: 72, interval: .42, mix: ["flame", "snowman", "normal", "normal"], boss: true, hpScale: 1.35 },
    { total: 92, interval: .4, mix: ["normal", "flame", "snowman", "normal", "flame"], hpScale: 1.5 },
    { total: 114, interval: .36, mix: ["snowman", "normal", "flame", "normal", "snowman"], hpScale: 1.65 },
    { total: 138, interval: .33, mix: ["normal", "flame", "snowman", "normal", "flame"], hpScale: 1.8 },
    { total: 162, interval: .3, mix: ["flame", "snowman", "normal", "flame", "snowman"], hpScale: 1.95 }
  ];
  var levelElevenWaves = [
    { total: 12, interval: 1.5, mix: ["flame"] },
    { total: 14, interval: 1.35, mix: ["flame", "snowman"] },
    { total: 18, interval: 1.2, mix: ["flame", "snowman", "thunder"] },
    { total: 24, interval: .55, mix: ["flame", "snowman", "thunder", "flame"], elite: "thunderElite" },
    { total: 30, interval: .5, mix: ["snowman", "flame", "thunder", "flame"] },
    { total: 42, interval: .45, mix: ["flame", "thunder", "snowman", "flame"], hpScale: 1.2 },
    { total: 54, interval: .42, mix: ["thunder", "snowman", "flame", "thunder"], boss: true, hpScale: 1.35 },
    { total: 66, interval: .4, mix: ["flame", "snowman", "thunder", "flame", "snowman"], hpScale: 1.5 },
    { total: 82, interval: .38, mix: ["snowman", "thunder", "flame", "snowman", "thunder"], hpScale: 1.65 },
    { total: 98, interval: .36, mix: ["flame", "snowman", "thunder", "flame", "snowman"], hpScale: 1.8 },
    { total: 114, interval: .33, mix: ["thunder", "flame", "snowman", "thunder", "flame"], hpScale: 1.95 },
    { total: 132, interval: .3, mix: ["snowman", "thunder", "flame", "snowman", "thunder"], hpScale: 2.1 }
  ];
  var levelTwelveWaves = [
    { total: 12, interval: 1.55, mix: ["armored"] },
    { total: 14, interval: 1.4, mix: ["armored", "flame"] },
    { total: 18, interval: 1.25, mix: ["armored", "flame", "wheelchair"] },
    { total: 22, interval: .55, mix: ["armored", "flame", "wheelchair", "armored"], elite: "wheelchairElite" },
    { total: 28, interval: .5, mix: ["flame", "wheelchair", "armored", "flame"] },
    { total: 40, interval: .45, mix: ["wheelchair", "armored", "flame", "wheelchair"], hpScale: 1.2 },
    { total: 50, interval: .42, mix: ["armored", "wheelchair", "flame", "armored"], boss: true, hpScale: 1.35 },
    { total: 60, interval: .4, mix: ["wheelchair", "flame", "armored", "wheelchair", "flame"], hpScale: 1.5 },
    { total: 72, interval: .36, mix: ["armored", "wheelchair", "flame", "armored", "wheelchair"], hpScale: 1.65 },
    { total: 86, interval: .33, mix: ["flame", "armored", "wheelchair", "flame", "armored"], hpScale: 1.8 },
    { total: 100, interval: .3, mix: ["wheelchair", "flame", "armored", "wheelchair", "flame"], hpScale: 1.95 },
    { total: 116, interval: .28, mix: ["armored", "wheelchair", "flame", "armored", "wheelchair"], hpScale: 2.1 }
  ];
  var levelThirteenWaves = [
    { total: 12, interval: 1.55, mix: ["bird"] },
    { total: 16, interval: 1.4, mix: ["bird", "armored"] },
    { total: 20, interval: 1.25, mix: ["bird", "armored", "wasp"] },
    { total: 26, interval: .55, mix: ["armored", "bird", "wasp", "bird"], elite: "waspElite" },
    { total: 34, interval: .5, mix: ["wasp", "armored", "bird", "wasp"] },
    { total: 46, interval: .45, mix: ["bird", "wasp", "armored", "bird"], hpScale: 1.25 },
    { total: 58, interval: .42, mix: ["armored", "wasp", "bird", "armored"], boss: true, hpScale: 1.45 },
    { total: 72, interval: .4, mix: ["wasp", "bird", "armored", "wasp", "bird"], hpScale: 1.65 },
    { total: 88, interval: .38, mix: ["bird", "armored", "wasp", "armored", "bird"], hpScale: 1.85 },
    { total: 106, interval: .36, mix: ["wasp", "bird", "armored", "wasp", "bird"], hpScale: 2.05 },
    { total: 126, interval: .33, mix: ["armored", "wasp", "bird", "armored", "bird"], hpScale: 2.25 },
    { total: 148, interval: .3, mix: ["bird", "wasp", "armored", "bird", "wasp"], hpScale: 2.45 },
    { total: 172, interval: .28, mix: ["armored", "bird", "wasp", "armored", "bird"], hpScale: 2.65 }
  ];
  var levelFourteenWaves = [
    { total: 10, interval: 1.6, mix: ["normal"] },
    { total: 14, interval: 1.45, mix: ["normal", "splitter"] },
    { total: 18, interval: 1.3, mix: ["normal", "splitter", "frostBeast"] },
    { total: 22, interval: .6, mix: ["normal", "splitter", "frostBeast"], elite: "frostBeastElite" },
    { total: 28, interval: .55, mix: ["frostBeast", "splitter", "normal", "frostBeast"] },
    { total: 36, interval: .5, mix: ["normal", "frostBeast", "splitter", "frostBeast"], hpScale: 1.25 },
    { total: 44, interval: .46, mix: ["splitter", "frostBeast", "normal", "frostBeast"], boss: true, hpScale: 1.45 },
    { total: 54, interval: .43, mix: ["frostBeast", "normal", "splitter", "frostBeast", "splitter"], hpScale: 1.65 },
    { total: 66, interval: .4, mix: ["splitter", "frostBeast", "normal", "frostBeast", "normal"], hpScale: 1.85 },
    { total: 78, interval: .37, mix: ["frostBeast", "splitter", "normal", "frostBeast", "splitter"], hpScale: 2.05 },
    { total: 92, interval: .34, mix: ["normal", "frostBeast", "splitter", "frostBeast", "normal"], hpScale: 2.25 },
    { total: 108, interval: .31, mix: ["splitter", "frostBeast", "normal", "frostBeast", "splitter"], hpScale: 2.45 },
    { total: 126, interval: .29, mix: ["frostBeast", "normal", "splitter", "frostBeast", "normal"], hpScale: 2.65 },
    { total: 146, interval: .27, mix: ["splitter", "frostBeast", "normal", "frostBeast", "splitter"], hpScale: 2.75 }
  ];
  var levelFifteenWaves = [
    { total: 12, interval: 1.55, mix: ["wasp"] },
    { total: 16, interval: 1.4, mix: ["wasp", "flame"] },
    { total: 20, interval: 1.25, mix: ["wasp", "flame", "lizard"] },
    { total: 26, interval: .55, mix: ["lizard", "wasp", "flame", "lizard"], elite: "lizardElite" },
    { total: 34, interval: .5, mix: ["wasp", "lizard", "flame", "wasp"] },
    { total: 46, interval: .45, mix: ["flame", "wasp", "lizard", "wasp"], hpScale: 1.25 },
    { total: 58, interval: .42, mix: ["lizard", "flame", "wasp", "lizard"], boss: true, hpScale: 1.45 },
    { total: 72, interval: .4, mix: ["wasp", "lizard", "flame", "wasp", "lizard"], hpScale: 1.65 },
    { total: 88, interval: .38, mix: ["flame", "wasp", "lizard", "flame", "wasp"], hpScale: 1.85 },
    { total: 106, interval: .36, mix: ["lizard", "wasp", "flame", "lizard", "wasp"], hpScale: 2.05 },
    { total: 126, interval: .33, mix: ["wasp", "flame", "lizard", "wasp", "flame"], hpScale: 2.25 },
    { total: 148, interval: .3, mix: ["lizard", "wasp", "flame", "lizard", "wasp"], hpScale: 2.45 },
    { total: 172, interval: .28, mix: ["wasp", "lizard", "flame", "wasp", "lizard"], hpScale: 2.65 },
    { total: 198, interval: .26, mix: ["flame", "lizard", "wasp", "lizard", "wasp"], hpScale: 2.85 },
    { total: 226, interval: .24, mix: ["wasp", "lizard", "flame", "wasp", "lizard"], hpScale: 3.05 }
  ];
  var levelSixteenWaves = [
    { total: 12, interval: 1.55, mix: ["lizard"] },
    { total: 16, interval: 1.4, mix: ["lizard", "bird"] },
    { total: 20, interval: 1.25, mix: ["lizard", "bird", "puppet"] },
    { total: 26, interval: .55, mix: ["puppet", "bird", "lizard", "puppet"], elite: "puppetElite" },
    { total: 34, interval: .5, mix: ["bird", "puppet", "lizard", "bird"] },
    { total: 46, interval: .45, mix: ["lizard", "bird", "puppet", "lizard"], hpScale: 1.25 },
    { total: 58, interval: .42, mix: ["puppet", "lizard", "bird", "puppet"], boss: true, hpScale: 1.45 },
    { total: 72, interval: .4, mix: ["bird", "lizard", "puppet", "bird", "lizard"], hpScale: 1.65 },
    { total: 88, interval: .38, mix: ["puppet", "bird", "lizard", "puppet", "bird"], hpScale: 1.85 },
    { total: 106, interval: .36, mix: ["lizard", "puppet", "bird", "lizard", "puppet"], hpScale: 2.05 },
    { total: 126, interval: .33, mix: ["bird", "lizard", "puppet", "bird", "lizard"], hpScale: 2.25 },
    { total: 148, interval: .3, mix: ["puppet", "bird", "lizard", "puppet", "bird"], hpScale: 2.45 },
    { total: 172, interval: .28, mix: ["lizard", "puppet", "bird", "lizard", "puppet"], hpScale: 2.65 },
    { total: 198, interval: .26, mix: ["bird", "puppet", "lizard", "bird", "puppet"], hpScale: 2.85 },
    { total: 226, interval: .24, mix: ["puppet", "lizard", "bird", "puppet", "lizard"], hpScale: 3.05 }
  ];
  var levelSeventeenWaves = [
    { total: 12, interval: 1.55, mix: ["lizard"] },
    { total: 16, interval: 1.4, mix: ["lizard", "wasp"] },
    { total: 20, interval: 1.25, mix: ["lizard", "wasp", "frostBeast"] },
    { total: 26, interval: .55, mix: ["wasp", "frostBeast", "lizard", "wasp"], elite: "waspElite" },
    { total: 34, interval: .5, mix: ["frostBeast", "wasp", "lizard", "frostBeast"] },
    { total: 46, interval: .45, mix: ["lizard", "frostBeast", "wasp", "lizard"], hpScale: 1.25 },
    { total: 58, interval: .42, mix: ["wasp", "lizard", "frostBeast", "wasp"], boss: true, hpScale: 1.45 },
    { total: 72, interval: .4, mix: ["frostBeast", "lizard", "wasp", "frostBeast", "lizard"], hpScale: 1.65 },
    { total: 88, interval: .38, mix: ["wasp", "frostBeast", "lizard", "wasp", "frostBeast"], hpScale: 1.85 },
    { total: 106, interval: .36, mix: ["lizard", "wasp", "frostBeast", "lizard", "wasp"], hpScale: 2.05 },
    { total: 126, interval: .33, mix: ["frostBeast", "lizard", "wasp", "frostBeast", "lizard"], hpScale: 2.25 },
    { total: 148, interval: .3, mix: ["wasp", "frostBeast", "lizard", "wasp", "frostBeast"], hpScale: 2.45 },
    { total: 172, interval: .28, mix: ["lizard", "wasp", "frostBeast", "lizard", "wasp"], hpScale: 2.65 },
    { total: 198, interval: .26, mix: ["frostBeast", "wasp", "lizard", "frostBeast", "wasp"], hpScale: 2.85 },
    { total: 226, interval: .24, mix: ["wasp", "lizard", "frostBeast", "wasp", "lizard"], hpScale: 3.05 }
  ];
  var levelEighteenWaves = levelSeventeenWaves.slice();
  levelEighteenWaves[3] = { total: 26, interval: .55, mix: ["wasp", "frostBeast", "lizard", "wasp"], elite: "frostBeastElite" };
  var levelNineteenWaves = [
    { total: 12, interval: 1.55, mix: ["snowman"] },
    { total: 16, interval: 1.4, mix: ["snowman", "lizard"] },
    { total: 20, interval: 1.25, mix: ["snowman", "lizard", "puppet"] },
    { total: 26, interval: .55, mix: ["puppet", "lizard", "snowman", "puppet"], elite: "puppetElite" },
    { total: 34, interval: .5, mix: ["lizard", "puppet", "snowman", "lizard"] },
    { total: 46, interval: .45, mix: ["snowman", "lizard", "puppet", "snowman"], hpScale: 1.25 },
    { total: 58, interval: .42, mix: ["puppet", "snowman", "lizard", "puppet"], boss: true, hpScale: 1.45 },
    { total: 72, interval: .4, mix: ["lizard", "snowman", "puppet", "lizard", "snowman"], hpScale: 1.65 },
    { total: 88, interval: .38, mix: ["puppet", "lizard", "snowman", "puppet", "lizard"], hpScale: 1.85 },
    { total: 106, interval: .36, mix: ["snowman", "puppet", "lizard", "snowman", "puppet"], hpScale: 2.05 },
    { total: 126, interval: .33, mix: ["lizard", "snowman", "puppet", "lizard", "snowman"], hpScale: 2.25 },
    { total: 148, interval: .3, mix: ["puppet", "lizard", "snowman", "puppet", "lizard"], hpScale: 2.45 },
    { total: 172, interval: .28, mix: ["snowman", "puppet", "lizard", "snowman", "puppet"], hpScale: 2.65 },
    { total: 198, interval: .26, mix: ["lizard", "puppet", "snowman", "lizard", "puppet"], hpScale: 2.85 },
    { total: 226, interval: .24, mix: ["puppet", "snowman", "lizard", "puppet", "snowman"], hpScale: 3.05 }
  ];
  var levelTwentyWaves = [
    { total: 12, interval: 1.55, mix: ["basketball"] },
    { total: 16, interval: 1.4, mix: ["basketball", "puppet"] },
    { total: 20, interval: 1.25, mix: ["basketball", "puppet", "wasp"] },
    { total: 26, interval: .55, mix: ["wasp", "puppet", "basketball", "wasp"], elite: "waspElite" },
    { total: 34, interval: .5, mix: ["puppet", "wasp", "basketball", "puppet"] },
    { total: 46, interval: .45, mix: ["basketball", "puppet", "wasp", "basketball"], hpScale: 1.25 },
    { total: 58, interval: .42, mix: ["wasp", "basketball", "puppet", "wasp"], boss: true, hpScale: 1.45 },
    { total: 72, interval: .4, mix: ["puppet", "basketball", "wasp", "puppet", "basketball"], hpScale: 1.65 },
    { total: 88, interval: .38, mix: ["wasp", "puppet", "basketball", "wasp", "puppet"], hpScale: 1.85 },
    { total: 106, interval: .36, mix: ["basketball", "wasp", "puppet", "basketball", "wasp"], hpScale: 2.05 },
    { total: 126, interval: .33, mix: ["puppet", "basketball", "wasp", "puppet", "basketball"], hpScale: 2.25 },
    { total: 148, interval: .3, mix: ["wasp", "puppet", "basketball", "wasp", "puppet"], hpScale: 2.45 },
    { total: 172, interval: .28, mix: ["basketball", "wasp", "puppet", "basketball", "wasp"], hpScale: 2.65 },
    { total: 198, interval: .26, mix: ["puppet", "wasp", "basketball", "puppet", "wasp"], hpScale: 2.85 },
    { total: 226, interval: .24, mix: ["wasp", "basketball", "puppet", "wasp", "basketball"], hpScale: 3.05 }
  ];
  var levelTwentyOneMixMap = { basketball: "normal", puppet: "runner", wasp: "flame" };
  var levelTwentyOneWaves = levelTwentyWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentyOneMixMap[type]; })
    };
    if (wave.elite) copy.elite = "flameElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "devourer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  levelTwentyOneWaves = levelTwentyOneWaves.concat([
    { total: 256, interval: .22, mix: ["flame", "runner", "normal", "flame", "runner"], hpScale: 3.25 },
    { total: 290, interval: .2, mix: ["runner", "flame", "normal", "runner", "flame"], hpScale: 3.45 },
    { total: 326, interval: .18, mix: ["normal", "flame", "runner", "normal", "flame"], hpScale: 3.65 },
    { total: 364, interval: .17, mix: ["flame", "normal", "runner", "flame", "normal"], hpScale: 3.85 },
    { total: 404, interval: .16, mix: ["runner", "flame", "normal", "runner", "normal"], hpScale: 4.05 }
  ]);
  var levelTwentyTwoMixMap = { normal: "shield", runner: "bomber", flame: "lizard" };
  var levelTwentyTwoWaves = levelTwentyOneWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentyTwoMixMap[type]; })
    };
    if (wave.elite) copy.elite = "shieldElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "deepSeaBeast"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelTwentyThreeMixMap = { shield: "chainsaw", bomber: "shield", lizard: "armored" };
  var levelTwentyThreeWaves = levelTwentyTwoWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentyThreeMixMap[type]; })
    };
    if (wave.elite) copy.elite = "chainsawElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "warden"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelTwentyFourMixMap = { chainsaw: "bird", shield: "wasp", armored: "thunder" };
  var levelTwentyFourWaves = levelTwentyThreeWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentyFourMixMap[type]; })
    };
    if (wave.elite) copy.elite = "thunderElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "boss"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelTwentyFiveMixMap = { bird: "flame", wasp: "snowman", thunder: "puppet" };
  var levelTwentyFiveWaves = levelTwentyFourWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentyFiveMixMap[type]; })
    };
    if (wave.elite) copy.elite = "puppetElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "devourer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelTwentySixMixMap = { flame: "thunder", snowman: "wasp", puppet: "bomber" };
  var levelTwentySixWaves = levelTwentyFiveWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentySixMixMap[type]; })
    };
    if (wave.elite) copy.elite = "thunderElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "stormVanguard"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelTwentySevenMixMap = { thunder: "flame", wasp: "chainsaw", bomber: "shield" };
  var levelTwentySevenWaves = levelTwentySixWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentySevenMixMap[type]; })
    };
    if (wave.elite) copy.elite = "flameElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "flameMaster"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelTwentyEightMixMap = { flame: "frostBeast", chainsaw: "snowman", shield: "wheelchair" };
  var levelTwentyEightWaves = levelTwentySevenWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentyEightMixMap[type]; })
    };
    if (wave.elite) copy.elite = "frostBeastElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "warden"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelTwentyNineMixMap = { frostBeast: "puppet", snowman: "basketball", wheelchair: "splitter" };
  var levelTwentyNineWaves = levelTwentyEightWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelTwentyNineMixMap[type]; })
    };
    if (wave.elite) copy.elite = "puppetElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "devourer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtyMixMap = { puppet: "armored", basketball: "chainsaw", splitter: "bomber" };
  var levelThirtyWaves = levelTwentyNineWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtyMixMap[type]; })
    };
    if (wave.elite) copy.elite = "armoredElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "mechanicalPioneer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtyOneMixMap = { armored: "bird", chainsaw: "runner", bomber: "lizard" };
  var levelThirtyOneWaves = levelThirtyWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtyOneMixMap[type]; })
    };
    if (wave.elite) copy.elite = "birdElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "deepSeaBeast"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtyTwoMixMap = { bird: "shield", runner: "wheelchair", lizard: "thunder" };
  var levelThirtyTwoWaves = levelThirtyOneWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtyTwoMixMap[type]; })
    };
    if (wave.elite) copy.elite = "shieldElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "stormVanguard"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtyThreeMixMap = { shield: "frostBeast", wheelchair: "snowman", thunder: "wasp" };
  var levelThirtyThreeWaves = levelThirtyTwoWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtyThreeMixMap[type]; })
    };
    if (wave.elite) copy.elite = "frostBeastElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "devourer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtyFourMixMap = { frostBeast: "flame", snowman: "chainsaw", wasp: "bomber" };
  var levelThirtyFourWaves = levelThirtyThreeWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtyFourMixMap[type]; })
    };
    if (wave.elite) copy.elite = "flameElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "flameMaster"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtyFiveMixMap = { flame: "armored", chainsaw: "splitter", bomber: "puppet" };
  var levelThirtyFiveWaves = levelThirtyFourWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtyFiveMixMap[type]; })
    };
    if (wave.elite) copy.elite = "armoredElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "warden"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtySixMixMap = { armored: "basketball", splitter: "frostBeast", puppet: "chainsaw" };
  var levelThirtySixWaves = levelThirtyFiveWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtySixMixMap[type]; })
    };
    if (wave.elite) copy.elite = "basketballElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "mechanicalPioneer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtySevenMixMap = { basketball: "shield", frostBeast: "thunder", chainsaw: "snowman" };
  var levelThirtySevenWaves = levelThirtySixWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtySevenMixMap[type]; })
    };
    if (wave.elite) copy.elite = "shieldElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "deepSeaBeast"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtyEightMixMap = { shield: "armored", thunder: "wasp", snowman: "wheelchair" };
  var levelThirtyEightWaves = levelThirtySevenWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtyEightMixMap[type]; })
    };
    if (wave.elite) copy.elite = "waspElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "stormVanguard"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelThirtyNineMixMap = { armored: "normal", wasp: "armored", wheelchair: "bomber" };
  var levelThirtyNineWaves = levelThirtyEightWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelThirtyNineMixMap[type]; })
    };
    if (wave.elite) copy.elite = "armoredElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "devourer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortyMixMap = { normal: "bird", armored: "splitter", bomber: "frostBeast" };
  var levelFortyWaves = levelThirtyNineWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortyMixMap[type]; })
    };
    if (wave.elite) copy.elite = "birdElite";
    if (wave.boss) copy.boss = true;
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortyOneMixMap = { bird: "flame", splitter: "puppet", frostBeast: "thunder" };
  var levelFortyOneWaves = levelFortyWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortyOneMixMap[type]; })
    };
    if (wave.elite) copy.elite = "flameElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "flameMaster"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortyTwoMixMap = { flame: "shield", puppet: "snowman", thunder: "bomber" };
  var levelFortyTwoWaves = levelFortyOneWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortyTwoMixMap[type]; })
    };
    if (wave.elite) copy.elite = "shieldElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "warden"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortyThreeMixMap = { shield: "chainsaw", snowman: "basketball", bomber: "lizard" };
  var levelFortyThreeWaves = levelFortyTwoWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortyThreeMixMap[type]; })
    };
    if (wave.elite) copy.elite = "chainsawElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "mechanicalPioneer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortyFourMixMap = { chainsaw: "normal", basketball: "wasp", lizard: "frostBeast" };
  var levelFortyFourWaves = levelFortyThreeWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortyFourMixMap[type]; })
    };
    if (wave.elite) copy.elite = "normalElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "deepSeaBeast"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortyFiveMixMap = { normal: "wheelchair", wasp: "runner", frostBeast: "thunder" };
  var levelFortyFiveWaves = levelFortyFourWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortyFiveMixMap[type]; })
    };
    if (wave.elite) copy.elite = "wheelchairElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "stormVanguard"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortySixMixMap = { wheelchair: "bird", runner: "bomber", thunder: "armored" };
  var levelFortySixWaves = levelFortyFiveWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortySixMixMap[type]; })
    };
    if (wave.elite) copy.elite = "bomberElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "mechanicalPioneer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortySevenMixMap = { bird: "flame", bomber: "shield", armored: "basketball" };
  var levelFortySevenWaves = levelFortySixWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortySevenMixMap[type]; })
    };
    if (wave.elite) copy.elite = "flameElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "flameMaster"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortyEightMixMap = { flame: "lizard", shield: "puppet", basketball: "snowman" };
  var levelFortyEightWaves = levelFortySevenWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortyEightMixMap[type]; })
    };
    if (wave.elite) copy.elite = "lizardElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "deepSeaBeast"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFortyNineMixMap = { lizard: "wasp", puppet: "chainsaw", snowman: "frostBeast" };
  var levelFortyNineWaves = levelFortyEightWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFortyNineMixMap[type]; })
    };
    if (wave.elite) copy.elite = "frostBeastElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "warden"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var levelFiftyMixMap = { wasp: "splitter", chainsaw: "thunder", frostBeast: "wheelchair" };
  var levelFiftyWaves = levelFortyNineWaves.map(function (wave) {
    var copy = {
      total: wave.total,
      interval: wave.interval,
      mix: wave.mix.map(function (type) { return levelFiftyMixMap[type]; })
    };
    if (wave.elite) copy.elite = "splitterElite";
    if (wave.boss) { copy.boss = true; copy.bossType = "devourer"; }
    if (wave.hpScale) copy.hpScale = wave.hpScale;
    return copy;
  });
  var dungeonNightWaves = [
    { total: 16, interval: .5, mix: ["normal", "runner"] },
    { total: 18, interval: .45, mix: ["normal", "runner", "splitter"] },
    { total: 20, interval: .4, mix: ["runner", "splitter", "armored"] },
    { total: 22, interval: .38, mix: ["runner", "armored", "flame"], elite: "runnerElite" },
    { total: 24, interval: .36, mix: ["splitter", "flame", "bird"] },
    { total: 26, interval: .34, mix: ["armored", "flame", "bird"] }
  ];
  var dungeonEliteWaves = [
    { total: 8, interval: .7, mix: ["normalElite", "runnerElite"] },
    { total: 10, interval: .62, mix: ["splitterElite", "armoredElite"] },
    { total: 10, interval: .58, mix: ["flameElite", "thunderElite"] },
    { total: 12, interval: .52, mix: ["frostBeastElite", "lizardElite"], elite: "waspElite" },
    { total: 14, interval: .48, mix: ["puppetElite", "wheelchairElite"], boss: true }
  ];
  var dungeonHuntWaves = [
    { total: 14, interval: .48, mix: ["normal", "basketball"] },
    { total: 16, interval: .44, mix: ["runner", "wasp"] },
    { total: 18, interval: .4, mix: ["splitter", "wheelchair"] },
    { total: 16, interval: .42, mix: ["lizard", "thunder"], elite: "basketballElite" },
    { total: 20, interval: .36, mix: ["snowman", "puppet"] }
  ];
  var dungeonCrisisWaves = [
    { total: 0, interval: 9, mix: [] }
  ];
  Game.config = {
    width: 360, height: 640, maxLevel: 20, maxSkillSlots: 4, superTraitChance: .2, wallMaxHp: 1000, armorBlockWindow: .12, xpBase: 15, xpMultiplier: 1.13, xpBonus: 6, rifleSideOffset: -6, muzzleDistance: 34, magazineCapacity: 35, reloadDuration: 2, spreadAngle: .12, flyingHover: 16, bossModelScale: 1.5,
    sprites: {
      playerBody: { src: ["assets/player-man.png", "assets/player-body.png", "assets/man.png"], width: 74, height: 131, anchorX: 37, anchorY: 78 },
      playerRifle: { src: "assets/player-rifle.png", width: 18, height: 46, anchorX: 9, anchorY: 38, mountX: -6, mountY: -40 }
    },
    skillRing: { offsetX: 64, offsetY: -100 },
    skillSlots: { offsetX: -54, y: 46, width: 48, height: 18, gap: 3 },
    levelSelect: { panelX: 16, panelY: 42, panelWidth: 328, panelHeight: 578, listX: 30, listY: 144, listWidth: 300, listHeight: 394, rowHeight: 54, scrollbarWidth: 4, scrollbarGap: 5, scrollWheelStep: 48, dragThreshold: 5, backY: 566, backHeight: 40, infoX: 154, infoSize: 20, briefX: 22, briefY: 72, briefWidth: 316, briefTop: 190, briefHeadingStep: 20, briefRowStep: 22, briefGroupGap: 6, briefBottom: 20, briefMinHeight: 340, briefCloseSize: 28 },
    menu: {
      panelX: 28, panelY: 80, panelWidth: 304, panelHeight: 474,
      bannerY: 14, bannerHeight: 22, bannerLeft: 80,
      accountCircle: { x: 44, y: 42, r: 22 },
      buttons: {
        start: { x: 98, y: 244, w: 164, h: 42 },
        levelSelect: { x: 98, y: 290, w: 164, h: 38 },
        dungeonSelect: { x: 98, y: 332, w: 164, h: 38 },
        testArena: { x: 98, y: 374, w: 164, h: 38 },
        character: { x: 34, y: 480, w: 92, h: 44 },
        skillCodex: { x: 132, y: 480, w: 92, h: 44 },
        zombieCodex: { x: 230, y: 480, w: 92, h: 44 }
      }
    },
    skillCodexUI: {
      cards: { columns: [26, 186], rows: [155, 315], width: 148, height: 148, perPage: 4 },
      icon: { centerX: 74, centerY: 74, size: 58 },
      nameY: 126,
      subY: 145,
      pager: {
        prev: { x: 94, y: 521, w: 54, h: 31 },
        next: { x: 212, y: 521, w: 54, h: 31 }
      },
      progress: {
        panel: { x: 24, y: 244, w: 312, h: 98 },
        levelY: 264,
        bonusY: 282,
        nodeY: 300,
        costY: 318,
        action: { x: 236, y: 252, w: 84, h: 28 },
        nodesAction: { x: 232, y: 306, w: 90, h: 24 }
      },
      traitCards: {
        x: 26,
        width: 308,
        height: 68,
        gap: 8,
        withProgressY: 372,
        withoutProgressY: 282
      },
      levelPanel: {
        panel: { x: 14, y: 48, w: 332, h: 544 },
        close: { x: 296, y: 60, w: 32, h: 26 },
        titleY: 82,
        subtitleY: 104,
        skillNameY: 128,
        stats: { x: 34, y: 142, w: 292, h: 88, columns: 2, rows: 2, gapX: 8, gapY: 6 },
        sectionY: 252,
        list: { x: 26, y: 264, w: 308, rowHeight: 43, gap: 4 },
        footer: { x: 98, y: 547, w: 164, h: 34 }
      },
      requirementPanel: {
        panel: { x: 18, y: 88, w: 324, h: 464 },
        close: { x: 294, y: 100, w: 34, h: 26 },
        titleY: 126,
        subtitleY: 148,
        list: { x: 30, y: 190, w: 300, height: 94, gap: 8 },
        footer: { x: 98, y: 506, w: 164, h: 34 }
      },
      back: { x: 98, y: 561, w: 164, h: 36 }
    },
    accountUI: {
      panelX: 22, panelY: 56, panelWidth: 316, panelHeight: 512, back: { x: 98, y: 514, w: 164, h: 36 },
      login: {
        userName: { x: 44, y: 196, w: 272, h: 40 },
        password: { x: 44, y: 272, w: 272, h: 40 },
        submit: { x: 44, y: 348, w: 272, h: 44 },
        switchMode: { x: 44, y: 404, w: 272, h: 34 }
      },
      account: {
        cardY: 126, cardHeight: 80, resourceY: 220, resourceHeight: 80,
        resourcePager: { prev: { x: 218, y: 208, w: 28, h: 20 }, next: { x: 286, y: 208, w: 28, h: 20 } },
        recordY: 330, recordStep: 20,
        importButton: { x: 44, y: 424, w: 128, h: 34 },
        logoutButton: { x: 188, y: 424, w: 128, h: 34 },
        deleteButton: { x: 44, y: 466, w: 272, h: 34 }
      }
    },
    attributesUI: {
      panelX: 22, panelY: 56, panelWidth: 316, panelHeight: 512,
      titleY: 118, subtitleY: 144,
      statX: [44, 188], statY: [192, 236, 280],
      elementTitleY: 326,
      elementX: [56, 160, 264], elementY: [360, 392], elementOrder: ["physical", "fire", "ice", "electric", "wind", "energy"],
      gemTraitY: 428, gemTraitNoteY: 452,
      noteY: 468,
      back: { x: 98, y: 514, w: 164, h: 36 }
    },
    characterUI: {
      panelX: 22, panelY: 56, panelWidth: 316, panelHeight: 512,
      back: { x: 28, y: 64, w: 56, h: 26 },
      badge: { x: 104, y: 68, w: 152, h: 20 },
      attributes: { x: 268, y: 64, w: 62, h: 26 },
      titleY: 112, subtitleY: 136,
      slotGrid: { x: [45, 187], y: [150, 216, 282], size: 62, infoWidth: 62 },
      actionSkill: { x: 28, y: 346, w: 94, h: 34 },
      actionEquip: { x: 133, y: 346, w: 94, h: 34 },
      actionWall: { x: 238, y: 346, w: 94, h: 34 },
      bagTitleY: 396,
      gemCells: { x: 34, y: 404, size: 44, gap: 4, columns: 6, rows: 2 },
      equipCells: { x: 34, y: 404, size: 44, gap: 4, columns: 6, rows: 2 },
      resourceCells: { x: 40, y: 406, size: 44, gap: 4, columns: 6, rows: 2 },
      resourcePager: { prev: { x: 190, y: 380, w: 20, h: 20 }, next: { x: 236, y: 380, w: 20, h: 20 } },
      bagPager: { prev: { x: 190, y: 380, w: 20, h: 20 }, next: { x: 236, y: 380, w: 20, h: 20 } },
      bagLock: { offsetX: 30, offsetY: 0, w: 14, h: 14 },
      bagAction: { x: 262, y: 380, w: 62, h: 20 },
      statusY: 508,
      tabs: { x: 36, y: 514, w: 92, h: 36, gap: 6 },
      gemPanel: { x: 30, y: 96, w: 300, h: 432 },
      gemPanelTitleY: 152, gemPanelSubtitleY: 172,
      gemRows: { x: 40, y: 184, w: 280, height: 44, rows: 6 },
      gemUnsocket: { offsetX: 212, offsetY: 10, w: 62, h: 24 },
      gemPanelNoteY: 462,
      gemPanelClose: { x: 118, y: 474, w: 132, h: 34 },
      gemDetail: {
        panel: { x: 44, y: 176, w: 272, h: 256 },
        titleY: 236, iconY: 274, lineY: [312, 332], hintY: 356,
        socket: { x: 58, y: 376, w: 118, h: 34 },
        close: { x: 184, y: 376, w: 118, h: 34 }
      },
      equipDetail: {
        panel: { x: 44, y: 176, w: 272, h: 256 },
        titleY: 236, iconY: 274, lineY: [312, 332], hintY: 356,
        replace: { x: 58, y: 376, w: 118, h: 34 },
        close: { x: 184, y: 376, w: 118, h: 34 }
      },
      equipPager: { prev: { x: 190, y: 380, w: 20, h: 20 }, next: { x: 236, y: 380, w: 20, h: 20 } }
    },
    equipmentUI: {
      panelX: 22, panelY: 56, panelWidth: 316, panelHeight: 512,
      titleY: 112, subtitleY: 136, resourceY: 153,
      cardX: [36, 184], cardY: [164, 276, 388], cardWidth: 140, cardHeight: 106,
      noteY: 506,
      bag: { x: 36, y: 514, w: 134, h: 36 },
      back: { x: 190, y: 514, w: 134, h: 36 }
    },
    equipmentBagUI: {
      panelX: 22, panelY: 56, panelWidth: 316, panelHeight: 512,
      titleY: 112, subtitleY: 136,
      partTabs: { x: 32, y: 152, w: 46, h: 28, gap: 4 },
      summaryY: 200,
      listX: 34, listY: 210, listWidth: 292, rowHeight: 38,
      noteY: 476,
      equip: { offsetX: 196, offsetY: 4, w: 88, h: 26 },
      back: { x: 98, y: 514, w: 164, h: 36 }
    },
    wallUI: {
      panelX: 22, panelY: 56, panelWidth: 316, panelHeight: 512,
      titleY: 112, subtitleY: 136, resourceY: 156,
      mainCard: { x: 36, y: 172, w: 288, h: 108 },
      actionCard: { x: 36, y: 294, w: 288, h: 166 },
      actionButton: { x: 54, y: 410, w: 252, h: 34 },
      noteY: 482,
      back: { x: 98, y: 514, w: 164, h: 36 }
    },
    gemSynthesisUI: {
      panelX: 28, panelY: 92, panelWidth: 304, panelHeight: 420,
      titleY: 148, subtitleY: 168,
      listX: 40, listY: 178, listWidth: 280, rowHeight: 56, rows: 4,
      gemsX: 50, gemsY: 13, gemSize: 18, gemGap: 21,
      pagerPrev: { x: 210, y: 402, w: 26, h: 22 },
      pagerNext: { x: 242, y: 402, w: 26, h: 22 },
      detailY: 434, detailSubY: 450,
      confirm: { x: 178, y: 470, w: 70, h: 30 },
      cancel: { x: 256, y: 470, w: 70, h: 30 }
    },
    resourceDetailUI: {
      panel: { x: 44, y: 134, w: 272, h: 374 },
      titleY: 190,
      iconX: 82, iconY: 230, iconSize: 34,
      infoX: 112, nameY: 222, amountY: 244,
      dividerY: 266,
      sectionLabelY: [286, 342, 400],
      sectionTextY: [304, 360, 418],
      close: { x: 118, y: 464, w: 124, h: 34 }
    },
    accounts: { apiBase: "", healthPath: "/api/health", timeoutMs: 4000, usernameMin: 2, usernameMax: 16, passwordMin: 6, passwordMax: 64, legacyKey: "blockline.progress", maxRecords: 5, maxStatusNote: 26 },
    resources: [
      { id: "coin", name: "金币", color: "#ffd166", description: "尸潮防线通用的基础货币，记录账户长期积累的养成资源。", usage: "强化装备时消耗，装备等级越高，所需金币越多。", source: "关卡结算奖励。" },
      { id: "gem", name: "钻石", color: "#68d8ff", description: "稀有的蓝色晶体，与装备系统中的宝石相互独立。", usage: "当前作为账户资源储备，暂无正式消耗途径。", source: "账户资源与后续活动奖励。" },
      { id: "tech", name: "零件", color: "#63e6a0", description: "用于记录机械制造材料的账户资源。", usage: "当前作为账户资源储备，暂无正式消耗途径。", source: "后续玩法与账户资源接口。" },
      { id: "blueprintArm", name: "手臂图纸", color: "#68d8ff", description: "记录手臂装备结构的专用强化图纸。", usage: "强化手臂装备时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "blueprintClothes", name: "衣服图纸", color: "#63e6a0", description: "记录衣服装备结构的专用强化图纸。", usage: "强化衣服装备时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "blueprintHelmet", name: "头盔图纸", color: "#ffd166", description: "记录头盔装备结构的专用强化图纸。", usage: "强化头盔装备时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "blueprintPants", name: "裤子图纸", color: "#9ab0bc", description: "记录裤子装备结构的专用强化图纸。", usage: "强化裤子装备时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "blueprintShoes", name: "鞋子图纸", color: "#c9a1ff", description: "记录鞋子装备结构的专用强化图纸。", usage: "强化鞋子装备时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "blueprintGloves", name: "手套图纸", color: "#ff9b52", description: "记录手套装备结构的专用强化图纸。", usage: "强化手套装备时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "rifleBlueprint", name: "步枪图纸", color: "#9fe6ff", description: "记录步枪枪膛、弹头与击发结构的专属强化图纸。", usage: "强化步枪等级时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "steel", name: "钢材", color: "#c8d6dd", description: "经过粗炼的防线钢板，是城墙普通强化的主要材料。", usage: "城墙升级时消耗 20 × 当前等级钢材。", source: "关卡奖励随机掉落。" },
      { id: "rareEarth", name: "稀土", color: "#f2c14e", description: "用于突破城墙等级瓶颈的稀有金属材料。", usage: "每 10 级城墙节点突破时消耗，需求逐次增加。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintBombardment", name: "空投轰炸图纸", color: "#ffd166", description: "记录空投轰炸战术结构的专属技能图纸。", usage: "强化空投轰炸时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintThermobaric", name: "温压弹图纸", color: "#ff9b52", description: "记录温压弹装药与引信结构的专属技能图纸。", usage: "强化温压弹时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintDryIce", name: "干冰弹图纸", color: "#58aaff", description: "记录干冰弹冷凝与分裂结构的专属技能图纸。", usage: "强化干冰弹时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintArmoredCar", name: "装甲车图纸", color: "#63e6a0", description: "记录装甲车底盘与冲撞结构的专属技能图纸。", usage: "强化装甲车时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintElectromagnetic", name: "电磁穿刺图纸", color: "#68d8ff", description: "记录电磁穿刺放电结构的专属技能图纸。", usage: "强化电磁穿刺时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintHighEnergyBeam", name: "高能射线图纸", color: "#51cfff", description: "记录高能射线聚焦结构的专属技能图纸。", usage: "强化高能射线时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintWhirlwindCannon", name: "旋风加农图纸", color: "#9fe6ff", description: "记录旋风加农风道结构的专属技能图纸。", usage: "强化旋风加农时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintHailGenerator", name: "冰雹发生器图纸", color: "#8ce9ff", description: "记录冰雹发生器制冷结构的专属技能图纸。", usage: "强化冰雹发生器时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintFuelBomb", name: "燃油弹图纸", color: "#ff7043", description: "记录燃油弹燃烧结构的专属技能图纸。", usage: "强化燃油弹时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintAirBlade", name: "压缩气刃图纸", color: "#5ef2a0", description: "记录压缩气刃风压结构的专属技能图纸。", usage: "强化压缩气刃时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintDrone", name: "无人机图纸", color: "#a6c8ff", description: "记录无人机飞行与撞击结构的专属技能图纸。", usage: "强化无人机时与金币一同消耗。", source: "关卡奖励随机掉落。" },
      { id: "skillBlueprintChainLightning", name: "跃迁电子图纸", color: "#b98cff", description: "记录跃迁电子弹射结构的专属技能图纸。", usage: "强化跃迁电子时与金币一同消耗。", source: "关卡奖励随机掉落。" }
    ],
    skillProgress: {
      order: ["bombardment", "thermobaric", "dryIce", "armoredCar", "electromagnetic", "highEnergyBeam", "whirlwindCannon", "hailGenerator", "fuelBomb", "airBlade", "drone", "chainLightning"],
      maxLevel: 31,
      critPerLevel: .005,
      damagePerLevel: .08,
      cooldownPerLevel: .015,
      milestones: [2, 7, 12, 18, 22, 26],
      coinBase: 150,
      coinPerLevel: 50,
      blueprintPerLevel: 10,
      blueprints: {
        bombardment: "skillBlueprintBombardment",
        thermobaric: "skillBlueprintThermobaric",
        dryIce: "skillBlueprintDryIce",
        armoredCar: "skillBlueprintArmoredCar",
        electromagnetic: "skillBlueprintElectromagnetic",
        highEnergyBeam: "skillBlueprintHighEnergyBeam",
        whirlwindCannon: "skillBlueprintWhirlwindCannon",
        hailGenerator: "skillBlueprintHailGenerator",
        fuelBomb: "skillBlueprintFuelBomb",
        airBlade: "skillBlueprintAirBlade",
        drone: "skillBlueprintDrone",
        chainLightning: "skillBlueprintChainLightning"
      }
    },
    rifleProgress: {
      order: ["rifle"],
      baseLevel: 1,
      baseDamage: 28,
      damagePerLevel: 5,
      coinBase: 200,
      coinPerLevel: 60,
      blueprintPerLevel: 10,
      blueprintId: "rifleBlueprint",
      milestones: [4, 14, 24, 36, 44, 52],
      reloadScale: 0.94,
      fireRateScale: 0.96,
      bonusPierce: 1,
      subDamageScale: 0.45,
      subSpread: 0.34
    },
    rifleProgressTraits: {
      4: { name: "分裂子弹", detail: "解锁“分裂子弹”词条；达到 Lv.4 后才可能在局内三选一出现，不会直接获得效果。" },
      14: { name: "快速换弹", detail: "换弹时间 ×0.94。", stat: "reloadScale" },
      24: { name: "射速解锁", detail: "解锁局内射速词条。" },
      36: { name: "火力同步", detail: "射击间隔额外 ×0.96。", stat: "fireRateScale" },
      44: { name: "子弹弹射", detail: "解锁“子弹弹射”词条；达到 Lv.44 后才可能在局内三选一出现，不会直接获得效果。" },
      52: { name: "战术穿透", detail: "步枪子弹初始穿透 +1。", stat: "bonusPierce" }
    },
    skillProgressTraits: {
      bombardment: {
        2: { name: "增援投弹", detail: "每次空投额外投掷 1 枚炸弹。" },
        7: { name: "震荡轰炸", detail: "炸弹爆炸使敌人眩晕 0.8 秒。" },
        12: { name: "广域轰炸", detail: "爆炸半径扩大 30%。" },
        18: { name: "燃烧弹头", detail: "炸弹命中附加 2 秒燃烧，每秒造成爆炸伤害的 12%。" },
        22: { name: "精准打击", detail: "中心伤害倍率额外 +0.8。" },
        26: { name: "延时余爆", detail: "炸弹落地 0.8 秒后再爆一次，伤害 40%，半径 60%。" }
      },
      thermobaric: {
        2: { name: "温压扩爆", detail: "爆炸半径 +15%。" },
        7: { name: "延烧", detail: "燃烧时间 +1 秒。" },
        12: { name: "冲击增强", detail: "直击与爆炸击退距离各 +20%。" },
        18: { name: "贯穿燃烧", detail: "穿透 +1，穿透路径上的冲击也会施加燃烧。" },
        22: { name: "二次爆轰", detail: "主爆炸 0.6 秒后追加伤害 45%、半径 70% 的爆炸。" },
        26: { name: "强制引燃", detail: "温压弹的燃烧可以穿透燃烧免疫。" }
      },
      dryIce: {
        2: { name: "寒气附着", detail: "命中施加 0.8 秒、50% 减速。" },
        7: { name: "深层冻结", detail: "已获得冰冻词条时，冻结时间额外 +0.5 秒。" },
        12: { name: "冰晶贯穿", detail: "穿透 +1，分裂小冰弹继承当前减速与冻结。" },
        18: { name: "冻伤延长", detail: "干冰弹冻伤持续时间 ×1.25。" },
        22: { name: "冰片增生", detail: "首次命中额外生成 2 枚分裂小冰弹。" },
        26: { name: "极寒叠层", detail: "干冰弹冻伤层数上限 +20。" }
      },
      armoredCar: {
        2: { name: "双车出动", detail: "每次派遣额外增加 1 辆装甲车。" },
        7: { name: "碾压迟滞", detail: "减速时间 +0.6 秒。" },
        12: { name: "撞击震荡", detail: "眩晕概率 +15%，眩晕至少持续 0.5 秒。" },
        18: { name: "重装车体", detail: "车身尺寸额外 ×1.25。" },
        22: { name: "持续压制", detail: "眩晕概率再 +10%，减速时间再 +1 秒。" },
        26: { name: "行驶震波", detail: "每辆车每秒在当前位置造成一次范围伤害。" }
      },
      electromagnetic: {
        2: { name: "多目标放电", detail: "额外目标 +1。" },
        7: { name: "麻痹延长", detail: "麻痹时间 +0.8 秒。" },
        12: { name: "电弧弹射", detail: "命中后释放弹射 2 次的电磁电链。" },
        18: { name: "链式扩散", detail: "电磁电链弹射次数提升到 4。" },
        22: { name: "冻结裂片", detail: "命中冻结目标时发射 4 颗小冰弹。" },
        26: { name: "燃烧导电", detail: "命中燃烧目标时生成持续 1 秒的电磁灼烧区。" }
      },
      highEnergyBeam: {
        2: { name: "脉冲增幅", detail: "射线伤害次数 +5。" },
        7: { name: "射线减速", detail: "命中施加 0.8 秒、30% 减速。" },
        12: { name: "灼蚀标记", detail: "命中后 4 秒内受到伤害 +15%。" },
        18: { name: "边界折返", detail: "射线抵达战场边界后折返一次。" },
        22: { name: "宽幅聚焦", detail: "射线宽度 ×1.25。" },
        26: { name: "双线扫射", detail: "朝另一方向追加第二道射线，持续时间 ×0.6。" }
      },
      whirlwindCannon: {
        2: { name: "风暴延续", detail: "龙卷风持续时间 +2 秒。" },
        7: { name: "强效牵引", detail: "牵引速度 ×1.25。" },
        12: { name: "双重风暴", detail: "额外生成 1 个龙卷风。" },
        18: { name: "扩张风眼", detail: "龙卷风半径 ×1.2。" },
        22: { name: "风刃迸发", detail: "每次命中追加一道纯伤害气刃。" },
        26: { name: "残留风场", detail: "龙卷风结束时留下 1.5 秒的大龙卷风。" }
      },
      hailGenerator: {
        2: { name: "冰雹冻结", detail: "冻结时间 +0.25 秒。" },
        7: { name: "覆盖扩张", detail: "冰雹半径 ×1.25。" },
        12: { name: "降雹延长", detail: "持续时间 +0.75 秒。" },
        18: { name: "冰雹冻伤", detail: "每次砸击叠加 1 层冰雹冻伤。" },
        22: { name: "极寒叠层", detail: "冰雹冻伤层数上限提升到 15。" },
        26: { name: "暴雪核心", detail: "半径再 ×1.2，冻结时间再 +0.25 秒。" }
      },
      fuelBomb: {
        2: { name: "燃油扩散", detail: "火场半径 ×1.2。" },
        7: { name: "燃烧延续", detail: "火场持续时间 +0.5 秒。" },
        12: { name: "黏稠燃油", detail: "火场施加 1 秒、65% 减速。" },
        18: { name: "火线扩张", detail: "火场半径再 ×1.1。" },
        22: { name: "终末爆燃", detail: "结束爆炸伤害提升到单次灼烧伤害的 1.8 倍。" },
        26: { name: "烈焰定身", detail: "火场内的敌人眩晕 1 秒，重复命中刷新。" }
      },
      airBlade: {
        2: { name: "气刃穿透", detail: "穿透 +1。" },
        7: { name: "高压气流", detail: "击退距离 ×1.25。" },
        12: { name: "多层风刃", detail: "穿透再 +3。" },
        18: { name: "宽幅风压", detail: "气刃判定半径 ×1.3。" },
        22: { name: "扇形切割", detail: "齐射数量 +1。" },
        26: { name: "深层割裂", detail: "命中后额外施加 1 秒 90% 治疗压制。" }
      },
      drone: {
        2: { name: "续航增强", detail: "无人机持续时间 +1.5 秒。" },
        7: { name: "大型机架", detail: "无人机尺寸额外 ×1.15。" },
        12: { name: "破甲标记", detail: "命中后 5 秒内受到伤害 +30%。" },
        18: { name: "高速巡航", detail: "飞行速度 ×1.15。" },
        22: { name: "僚机编队", detail: "额外生成 1 架伤害 70% 的无人机。" },
        26: { name: "撞击震荡", detail: "撞击使敌人眩晕 0.6 秒。" }
      },
      chainLightning: {
        2: { name: "多重跃迁", detail: "弹射次数 +2。" },
        7: { name: "电流麻痹", detail: "麻痹时间 +0.4 秒。" },
        12: { name: "燃烧导电", detail: "目标燃烧时本次电链伤害 ×1.35。" },
        18: { name: "冻结超导", detail: "目标冻结时本次电链伤害 ×1.35。" },
        22: { name: "并联电弧", detail: "额外释放 1 条伤害 70% 的电链。" },
        26: { name: "自由电子", detail: "每次命中 20% 概率释放一条无强化五段电链。" }
      }
    },
    skillProgressUI: {
      panelX: 22, panelY: 56, panelWidth: 316, panelHeight: 512,
      back: { x: 28, y: 64, w: 56, h: 26 },
      titleY: 112, subtitleY: 136,
      cardX: [34, 188], cardY: [154, 292], cardWidth: 138, cardHeight: 124,
      button: { offsetX: 12, offsetY: 82, w: 114, h: 28 },
      pagerPrev: { x: 198, y: 514, w: 28, h: 30 },
      pagerNext: { x: 234, y: 514, w: 28, h: 30 },
      noteY: 530
    },
    rewardTiers: [
      { id: 0, name: "参与奖励" },
      { id: 1, name: "升级奖励" },
      { id: 2, name: "5 级奖励" },
      { id: 3, name: "通关奖励" }
    ],
    resultUI: {
      panelX: 24, panelY: 80, panelWidth: 312, panelHeight: 404,
      titleY: 124, subtitleY: 152, statsY: 178,
      rewardTitleY: 206, rewardRowY: 228, rewardRowStep: 18,
      nextLevelY: 334, progressHintY: 356, rewardHintY: 378,
      restart: { x: 42, y: 420, w: 130, h: 44 },
      back: { x: 188, y: 420, w: 130, h: 44 }
    },
    equipment: {
      maxLevel: 100,
      slots: [
        { id: "arm", name: "手臂", short: "臂", color: "#68d8ff", blueprintId: "blueprintArm" },
        { id: "clothes", name: "衣服", short: "衣", color: "#63e6a0", blueprintId: "blueprintClothes" },
        { id: "helmet", name: "头盔", short: "盔", color: "#ffd166", blueprintId: "blueprintHelmet" },
        { id: "pants", name: "裤子", short: "裤", color: "#9ab0bc", blueprintId: "blueprintPants" },
        { id: "shoes", name: "鞋子", short: "鞋", color: "#c9a1ff", blueprintId: "blueprintShoes" },
        { id: "gloves", name: "手套", short: "手", color: "#ff9b52", blueprintId: "blueprintGloves" }
      ]
    },
    wall: { maxLevel: 200, hpPerLevel: 200, breakthroughStep: 10, rareEarthBase: 2 },
    gems: {
      maxQuality: 4, socketsPerPart: 6, synthesisCost: 5,
      lowWallHpThreshold: .35,
      qualities: [
        { id: 0, name: "灰色", short: "灰", color: "#9aa8b2" },
        { id: 1, name: "绿色", short: "绿", color: "#63e6a0" },
        { id: 2, name: "蓝色", short: "蓝", color: "#68d8ff" },
        { id: 3, name: "紫色", short: "紫", color: "#c9a1ff" },
        { id: 4, name: "红色", short: "红", color: "#ff6b6b" }
      ]
    },
    bossHealth: { bars: 5, eliteBars: 1, width: 108, barHeight: 9, offsetY: 12, headExtent: 1.78, track: "rgba(255, 107, 107, .42)" },
    performance: { maxPixelRatio: 2, maxParticles: 140, maxTexts: 56, cullMargin: 32, crowdCount: 24, cellSize: 72, spriteCache: true, spriteScale: 2, burstCrowdScale: .28 },
    ranges: { far: 480, mid: 320, near: 125 },
    rifleRange: "far",
    rifleFreezeDuration: .35,
    skillRangeHoldMs: 350,
    colors: { bg: "#0b202c", text: "#f4f8fb", muted: "#9ab0bc", green: "#63e6a0", yellow: "#ffd166", red: "#ff6b6b", cyan: "#68d8ff", ice: "#58aaff", fire: "#ff9b52", purple: "#c9a1ff" },
    elements: {
      physical: { name: "物理", color: "#d6e6f2", detail: "常规动能伤害，不附带元素效果。" },
      energy: { name: "能量", color: "#68d8ff", detail: "高能光束伤害。" },
      electric: { name: "电", color: "#c9a1ff", detail: "电击与闪电伤害。" },
      ice: { name: "冰", color: "#58aaff", detail: "低温与冻结伤害。" },
      fire: { name: "火", color: "#ff9b52", detail: "高温与燃烧伤害。" },
      wind: { name: "风", color: "#63e6a0", detail: "气流与切割伤害。" }
    },
    attributes: {
      base: {
        attack: 100,
        elementAttack: { physical: 100, energy: 100, electric: 100, ice: 100, fire: 100, wind: 100 },
        cooldownReduction: 0,
        wallHpBonus: 0,
        critRate: .08,
        critDamage: 1.5,
        statusDurationMultiplier: 1
      },
      caps: { cooldownReduction: .5, critRate: .95, critDamage: 5, statusDurationMultiplier: 2 }
    },
    statusCategories: {
      damage: { name: "伤害", detail: "持续掉血的负面状态，不限制行动。" },
      soft: { name: "软控", detail: "限制移动但不打断攻击：减速、击退与牵引。" },
      hard: { name: "硬控", detail: "被控期间完全无法移动与攻击。" },
      debuff: { name: "削弱", detail: "不限制行动，只削弱敌人能力。" }
    },
    statusEffects: {
      burn: { name: "燃烧", category: "damage", color: "#ff9b52", label: "燃" },
      frostbite: { name: "冻伤", category: "damage", color: "#58aaff", label: "霜" },
      slow: { name: "减速", category: "soft", color: "#8fb4c4" },
      knockback: { name: "击退", category: "soft", color: "#d8b06a", scaleLabel: "击退距离" },
      pull: { name: "牵引", category: "soft", color: "#9fe6ff", scaleLabel: "牵引速度" },
      stun: { name: "眩晕", category: "hard", color: "#ffd166", label: "晕" },
      freeze: { name: "冻结", category: "hard", color: "#8ce9ff", label: "冻" },
      paralysis: { name: "麻痹", category: "hard", color: "#c9a1ff", label: "麻" },
      wound: { name: "重伤", category: "debuff", color: "#5ef2a0" }
    },
    enemies: {
      normal: { name: "普通僵尸", codexCategory: "minion", description: "尸潮中的基础单位，生命与速度均衡，会持续向防线推进。", tactics: "优先利用自动锁定快速清理；单体威胁低，数量增加后会给城墙造成压力。", hp: 28, speed: 20, radius: 14, damage: 10, xp: 8, color: "#6eaa7b", accent: "#b1e4a0" },
      runner: { name: "快跑僵尸", codexCategory: "minion", description: "体型轻巧、生命较低，但移动速度明显快于普通僵尸。", tactics: "尽早击杀以免快速逼近城墙；齐射、连发和冰冻效果都能有效应对。", hp: 16, speed: 42, radius: 11, damage: 7, xp: 7, color: "#e5a052", accent: "#ffe0a7" },
      splitter: { name: "分裂僵尸", codexCategory: "minion", description: "两个头共用一个身体的变异僵尸，被击杀后会分裂成两个更小的分裂幼体。", tactics: "分裂会立刻补充敌人数量，建议用穿透、齐射或范围技能一次清理本体与幼体，尽量在它们靠近城墙前解决。", hp: 60, speed: 22, radius: 16, damage: 10, xp: 12, color: "#6f6398", accent: "#c9b6ff", splitInto: "splitterChild", splitCount: 2 },
      splitterChild: { name: "分裂僵尸幼体", codexCategory: "minion", codexHidden: true, description: "分裂僵尸死亡后产生的单头幼体，体型和生命较低，但移动更快。", tactics: "数量较多，注意不要让它们同时抵达防线；范围伤害能高效清除。", hp: 18, speed: 30, radius: 9, damage: 5, xp: 3, color: "#8478ad", accent: "#d8ccff" },
      armored: { name: "护甲僵尸", codexCategory: "minion", description: "身上焊着废旧装甲板的僵尸，装甲能替他挡下伤害，也能挡下燃烧、冰冻、减速、眩晕、麻痹和击退等负面状态。", tactics: "装甲次数有限，用高射速武器或范围技能先削掉装甲层数，再集中输出；装甲还在时控制类词条基本无效，别指望减速拖住它。它对物理伤害减免 50%，改用非物理技能。", hp: 55, speed: 18, radius: 16, damage: 12, xp: 16, color: "#79899a", accent: "#d6e6f2", armorCharges: 6, damageTakenByElement: { physical: .5 } },
      basketball: { name: "篮球僵尸", codexCategory: "minion", description: "抱着篮球的僵尸，会在离防线一段距离处停下，不断把篮球砸向城墙。", tactics: "它不会贴到城墙，靠城墙前的减速和近战拦不住；应在它进入投掷距离前用中远距离技能或步枪提前点掉。它怕电（+50%），电磁穿刺与跃迁电子能更快点掉它。", hp: 40, speed: 26, radius: 14, damage: 10, xp: 12, color: "#c9762a", accent: "#ffd08a", ranged: { standoff: 85, interval: 2.4, projectileSpeed: 210, projectileRadius: 9, damage: 12 }, damageTakenByElement: { electric: 1.5 } },
      normalElite: { name: "普通僵尸精英", codexCategory: "elite", description: "普通僵尸的精英强化形态，体型更大，生命、移速和攻击力全面提升，仍以稳定推进为主要特性。", tactics: "精英单位更耐打且对城墙威胁更高，应集中火力尽早消灭。", hp: 420, speed: 26, radius: 22, damage: 20, xp: 35, color: "#647847", accent: "#ffd166" },
      runnerElite: { name: "快跑僵尸精英", codexCategory: "elite", description: "快跑僵尸的精英强化形态，保留高速冲锋特性，并拥有更大的体型、更高的生命和更强的攻击。", tactics: "速度与耐久兼备，出现后应优先集火；冰冻效果可以压制其推进速度。", hp: 300, speed: 54, radius: 19, damage: 16, xp: 30, color: "#a86735", accent: "#ffe08a" },
      splitterElite: { name: "分裂僵尸精英", codexCategory: "elite", description: "分裂僵尸的精英形态，体型更大并持续回复生命；死亡后分裂出两个同样会自愈的精英幼体。", tactics: "自愈会拉长战斗时间，需要集中持续输出；击杀本体后立即处理两个精英幼体，避免它们回满生命。它与幼体都怕火（+50%）。", hp: 620, speed: 27, radius: 25, damage: 22, xp: 55, color: "#5d4f8a", accent: "#ffd166", splitInto: "splitterEliteChild", splitCount: 2, regenPerSecond: 8, damageTakenByElement: { fire: 1.5 } },
      splitterEliteChild: { name: "分裂僵尸精英幼体", codexCategory: "elite", codexHidden: true, description: "分裂僵尸精英死亡后产生的精英幼体，体型较小但保留精英特征并会持续回复生命。", tactics: "尽快击杀防止回血堆积，冰冻、眩晕和爆发伤害都很有效；它同样怕火（+50%）。", hp: 100, speed: 34, radius: 12, damage: 10, xp: 10, color: "#7767a5", accent: "#ffe08a", regenPerSecond: 3, damageTakenByElement: { fire: 1.5 } },
      armoredElite: { name: "护甲僵尸精英", codexCategory: "elite", description: "护甲僵尸的精英形态，体型更大，装甲板层数翻倍，推进速度与撞击力度同步提升。", tactics: "装甲层数更多，高射速武器与范围技能剥甲更快；破甲前不要指望燃烧、冰冻、眩晕或击退能拖住它。它同样减免 50% 物理伤害。", hp: 420, speed: 22, radius: 22, damage: 20, xp: 35, color: "#5f7080", accent: "#ffd166", armorCharges: 12, damageTakenByElement: { physical: .5 } },
      basketballElite: { name: "篮球僵尸精英", codexCategory: "elite", description: "篮球僵尸的精英形态，站得更远、抛得更快、砸得更重，同样不会靠近城墙。", tactics: "它停在更远的位置，靠防线前的减速与近战完全拦不住；应当用中远距离技能或提前集火在它出手前解决。它同样怕电（+50%），用电系技能收益最高。", hp: 320, speed: 30, radius: 19, damage: 16, xp: 30, color: "#a85f1f", accent: "#ffd166", ranged: { standoff: 113, interval: 1.9, projectileSpeed: 230, projectileRadius: 12, damage: 22 }, damageTakenByElement: { electric: 1.5 } },
      bird: { name: "飞鸟僵尸", codexCategory: "minion", description: "被尸群驱赶着飞行的黑色怪鸟，一路飞到城墙前才开始啄击防线；它全程停在半空，贴地推进的装甲车与燃油弹都碰不到它，但龙卷风照样能把它卷进去。", tactics: "装甲车与燃油弹对它无效，但旋风加农的龙卷风能卷住它；步枪、干冰弹、温压弹、冰雹、气刃、无人机、电链、空袭与射线也打得到，趁早击落。", hp: 24, speed: 36, radius: 12, damage: 9, xp: 10, color: "#12171c", accent: "#9fb2bd", flying: true, attackInterval: .7 },
      birdElite: { name: "飞鸟僵尸精英", codexCategory: "elite", description: "飞鸟僵尸的精英形态，翼展更大、俯冲更快，撞击防线的力度也更高，同样免疫一切贴地推进的伤害。", tactics: "它同样无视装甲车与燃油弹，龙卷风仍能卷住它；需要集中步枪火力或用空中技能处理，撞击伤害高于小怪，别让它反复啄击城墙。", hp: 300, speed: 46, radius: 17, damage: 16, xp: 30, color: "#0b0f14", accent: "#ffd166", flying: true, attackInterval: .6 },
      flame: { name: "火焰僵尸", codexCategory: "minion", description: "周身燃着不灭火焰的僵尸，高温让皮肉焦硬：火系伤害减半，燃烧与冻结完全无效，只有冰系能重创它。", tactics: "火系技能对它几乎无效：减伤 50% 且无法点燃、冻不住；改用干冰弹、冰雹发生器等冰系技能，伤害 ×1.5，也更容易在它贴脸前解决。", hp: 46, speed: 24, radius: 15, damage: 11, xp: 13, color: "#c2451f", accent: "#ffb347", damageTakenByElement: { fire: .5, ice: 1.5 }, statusImmune: { burn: true, freeze: true } },
      snowman: { name: "雪人僵尸", codexCategory: "minion", description: "由积雪堆成的僵尸，寒气护体：冰系伤害减半、冻结时间减半，但冰雪之躯遇火会被打出 1.5 倍伤害。", tactics: "用火系对付它：温压弹、燃油弹与火场伤害 ×1.5，还能正常点燃；冰系技能伤害减半且只能冻住一半时间，别用它扛线。", hp: 52, speed: 17, radius: 16, damage: 12, xp: 14, color: "#bcd9e4", accent: "#9fe8ff", damageTakenByElement: { ice: .5, fire: 1.5 }, statusDurationScale: { freeze: .5 } },
      flameElite: { name: "火焰僵尸精英", codexCategory: "elite", description: "火焰僵尸的精英形态，体型更大、火焰更旺：同样免疫燃烧与冻结、火系伤害减半，冰系伤害则额外 ×1.5。", tactics: "它比小怪更耐打，火系与冻结依然对它无效；冰雹发生器虽然冻不住它，但每次砸击都按冰系 ×1.5 结算伤害。", hp: 380, speed: 30, radius: 21, damage: 18, xp: 33, color: "#a13616", accent: "#ffd166", damageTakenByElement: { fire: .5, ice: 1.5 }, statusImmune: { burn: true, freeze: true } },
      snowmanElite: { name: "雪人僵尸精英", codexCategory: "elite", description: "雪人僵尸的精英形态，冰雪外壳更厚：冰系伤害减半、冻结时间减半，火系伤害则额外 ×1.5。", tactics: "火系依然是最优解，温压弹与燃油弹的持续灼烧能最快融掉它；冰系技能在这里收益最差，冻结时间还要再打对折。", hp: 430, speed: 22, radius: 22, damage: 19, xp: 34, color: "#9fc4d4", accent: "#ffd166", damageTakenByElement: { ice: .5, fire: 1.5 }, statusDurationScale: { freeze: .5 } },
      thunder: { name: "雷电僵尸", codexCategory: "minion", description: "体内积蓄着高压电流的僵尸，周身不断迸出电火花：电系伤害减半，被电击后麻痹时间也只有一半。", tactics: "电系技能对它收益最低：电磁穿刺与跃迁电子伤害减半、麻痹只持续一半时间；改用物理、冰系或火系技能，它没有别的抗性。", hp: 48, speed: 22, radius: 15, damage: 12, xp: 15, color: "#6b5bb5", accent: "#d8c6ff", damageTakenByElement: { electric: .5 }, statusDurationScale: { paralysis: .5 } },
      thunderElite: { name: "雷电僵尸精英", codexCategory: "elite", description: "雷电僵尸的精英形态，体型更大、周身电流更加暴烈：完全免疫电系伤害，也完全免疫麻痹。", tactics: "电系对它完全无效：伤害归零、也麻痹不了它；改用物理、冰系或火系技能处理，它除此之外没有任何抗性。", hp: 410, speed: 28, radius: 21, damage: 19, xp: 33, color: "#4c3f8f", accent: "#ffd166", damageTakenByElement: { electric: 0 }, statusImmune: { paralysis: true } },
      wasp: { name: "毒蜂", codexCategory: "minion", description: "被尸群惊起的巨型毒蜂，全程悬在半空向防线射出毒刺：额外承受 50% 风系伤害，能量伤害则减半。", tactics: "它是飞行单位，装甲车与燃油弹都碰不到，但龙卷风能卷住并把它拖进风眼；风系气刃伤害 ×1.5，高能射线的能量伤害要减半，用步枪或冰 / 火技能更稳。", hp: 30, speed: 32, radius: 13, damage: 9, xp: 14, color: "#1d2126", accent: "#a8e05f", flying: true, ranged: { standoff: 85, interval: 2.2, projectileSpeed: 240, projectileRadius: 8, damage: 13, shot: "stinger", action: "针刺" }, damageTakenByElement: { wind: 1.5, energy: .5 } },
      waspElite: { name: "毒蜂精英", codexCategory: "elite", description: "毒蜂的精英形态，体型与翼展更大，停在更远处以更快的节奏射出更重的毒刺，抗性不变。", tactics: "它停在距防线 113 像素处，靠防线前的减速与近战拦不住；装甲车与燃油弹打不到，龙卷风能卷住它。风系 ×1.5、能量 ×0.5，用气刃或物理技能点掉。", hp: 260, speed: 36, radius: 18, damage: 14, xp: 32, color: "#141821", accent: "#ffd166", flying: true, ranged: { standoff: 113, interval: 1.8, projectileSpeed: 260, projectileRadius: 10, damage: 18, shot: "stinger", action: "针刺" }, damageTakenByElement: { wind: 1.5, energy: .5 } },
      wheelchair: { name: "轮椅僵尸", codexCategory: "minion", description: "坐在轮椅上的僵尸，靠着轮椅缓慢挪向防线，生命掉到一半以下时车上的输液装置会持续为他回血：额外承受 50% 火系伤害。", tactics: "它推进得很慢，可以用中远距离技能提前消耗；火系伤害 ×1.5，而且重伤能把回血压到一半、「禁疗」期间几乎回不动，别让它一直挂在半血。", hp: 90, speed: 14, radius: 17, damage: 14, xp: 18, color: "#5b6a7a", accent: "#7ef0a8", damageTakenByElement: { fire: 1.5 }, regenPerSecond: 6, regenBelowHpRatio: .5 },
      wheelchairElite: { name: "轮椅僵尸精英", codexCategory: "elite", description: "轮椅僵尸的精英形态，轮椅更厚重、输液更急：生命低于一半后每秒回复的生命是小怪的两倍多，火系弱点不变。", tactics: "血厚且回血更快，必须一口气打穿半血以下的回复段；温压弹与燃油弹的持续火伤 ×1.5，压缩气刃的重伤能让它的回复直接减半。", hp: 520, speed: 17, radius: 22, damage: 22, xp: 38, color: "#414c5c", accent: "#ffd166", damageTakenByElement: { fire: 1.5 }, regenPerSecond: 14, regenBelowHpRatio: .5 },
      frostBeast: { name: "寒霜兽", codexCategory: "minion", description: "披着冰壳的巨型乌龟，挪动得极慢，也推不动、拉不走；它还能阻挡穿透弹道，步枪、干冰弹、温压弹与压缩气刃无法穿过它。", tactics: "冰冻、燃烧、麻痹、冻伤、击退与牵引全都无效，穿透弹道也只能打中它本身，只有眩晕还能控住它；温压弹与燃油弹的直伤 ×3 最快。", hp: 200, speed: 12, radius: 22, damage: 18, xp: 26, color: "#87b6c9", accent: "#a9e8ff", damageTakenByElement: { fire: 3 }, statusImmune: { burn: true, freeze: true, paralysis: true, frostbite: true, knockback: true, pull: true }, blocksProjectiles: true },
      frostBeastElite: { name: "寒霜兽精英", codexCategory: "elite", description: "寒霜兽的精英形态，冰壳更厚、体型更大；同样免疫冻结、麻痹、燃烧、冻伤、击退与牵引，并能阻挡步枪、干冰弹、温压弹与压缩气刃的穿透弹道。", tactics: "它更耐打但一样慢，冰冻、燃烧、麻痹、冻伤、击退与牵引依旧无效，穿透弹道也不能打到它身后，只有眩晕能短暂控住它；温压弹直伤 ×3 最快。", hp: 760, speed: 15, radius: 27, damage: 26, xp: 52, color: "#5f8ba1", accent: "#ffd166", damageTakenByElement: { fire: 3 }, statusImmune: { burn: true, freeze: true, paralysis: true, frostbite: true, knockback: true, pull: true }, blocksProjectiles: true },
      puppet: { name: "傀儡僵尸", codexCategory: "minion", description: "身上缠满提线的僵尸，靠木制操控架牵着自己行动：能量伤害减半、额外承受 50% 物理伤害，生命跌破一半与四分之一时各脱手放出一只傀儡。", tactics: "它停在中距离抛掷傀儡、不会贴墙，物理伤害 ×1.5 是主攻方向；两只傀儡与普通僵尸同级。", hp: 120, speed: 18, radius: 17, damage: 13, xp: 22, color: "#5b4a6e", accent: "#c8a8ff", ranged: { standoff: 100, interval: 2.6, projectileSpeed: 200, projectileRadius: 8, damage: 13, shot: "doll", action: "抛掷" }, damageTakenByElement: { energy: .5, physical: 1.5 }, summonHpRatios: [.5, .25], summonType: "puppetDoll" },
      puppetElite: { name: "傀儡僵尸精英", codexCategory: "elite", description: "傀儡僵尸的精英形态，操控架更粗、抛出的傀儡更重：完全免疫能量伤害，物理伤害额外 ×1.5，但不再放出傀儡。", tactics: "能量系对它完全无效，改用物理或冰火技能；它射得更远更重，但不会放傀儡，可以安心集火。", hp: 620, speed: 22, radius: 22, damage: 20, xp: 44, color: "#42335a", accent: "#ffd166", ranged: { standoff: 130, interval: 2.1, projectileSpeed: 220, projectileRadius: 11, damage: 20, shot: "doll", action: "抛掷" }, damageTakenByElement: { energy: 0, physical: 1.5 } },
      puppetDoll: { name: "傀儡", codexCategory: "minion", codexHidden: true, description: "傀儡僵尸脱手掉落的木偶，行动与普通僵尸完全一致，只是换了一副木头身体。", tactics: "生命与威胁都等同普通僵尸，顺手清掉即可，别让它们跟着本体一起到墙下。", hp: 28, speed: 20, radius: 14, damage: 10, xp: 8, color: "#8a6a45", accent: "#e6c08a" },
      lizard: { name: "蜥蜴僵尸", codexCategory: "minion", description: "披着绝缘鳞甲的四足蜥蜴，贴地快速爬向防线：电系伤害减半，但冷血之躯额外承受 50% 冰系伤害。", tactics: "它爬得不慢，又几乎不吃电系伤害；改用干冰弹、冰雹发生器这类冰系技能，伤害 +50% 还能冻住它。", hp: 60, speed: 32, radius: 16, damage: 12, xp: 16, color: "#5f8148", accent: "#d8f27a", damageTakenByElement: { ice: 1.5, electric: .5 } },
      lizardElite: { name: "蜥蜴僵尸精英", codexCategory: "elite", description: "蜥蜴僵尸的精英形态，鳞甲更厚、体型更大、爬得更快，抗性完全不变：电系伤害减半，冰系伤害额外 +50%。", tactics: "抗性没变：冰系依旧 +50% 还能冻住它，电系收益最差，用冰系或物理爆发尽早拦下。", hp: 400, speed: 38, radius: 21, damage: 19, xp: 34, color: "#45663a", accent: "#ffd166", damageTakenByElement: { ice: 1.5, electric: .5 } },
      shield: { name: "盾牌僵尸", codexCategory: "minion", description: "举着厚重盾牌缓慢推进的僵尸，盾牌能大幅削弱步枪与弹道技能的直接伤害；它免疫眩晕与燃烧，但更怕电击。", tactics: "步枪、干冰弹、温压弹与压缩气刃的弹道伤害只剩 10%，不要把主要火力浪费在盾面上；用电系技能打出 1.5 倍伤害，再用麻痹控制它。冻结仍然有效但持续时间减半。", hp: 82, speed: 15, radius: 18, damage: 13, xp: 19, color: "#526776", accent: "#9fe6ff", damageTakenByElement: { electric: 1.5 }, damageTakenBySource: { rifle: .1, dryIce: .1, thermobaric: .1, airBlade: .1 }, statusImmune: { stun: true, burn: true }, statusDurationScale: { paralysis: 1.5, freeze: .5 } },
      shieldElite: { name: "盾牌僵尸精英", codexCategory: "elite", description: "盾牌僵尸的精英形态，举着更大的合金盾牌缓慢推进；盾牌减伤、眩晕与燃烧免疫，以及电系弱点都保持不变。", tactics: "它比普通盾牌僵尸更耐打，但弹道伤害同样只有 10%；优先用电系伤害处理，再用延长后的麻痹控住它，冻结只能维持一半时间。", hp: 560, speed: 20, radius: 24, damage: 21, xp: 42, color: "#3f5362", accent: "#ffd166", damageTakenByElement: { electric: 1.5 }, damageTakenBySource: { rifle: .1, dryIce: .1, thermobaric: .1, airBlade: .1 }, statusImmune: { stun: true, burn: true }, statusDurationScale: { paralysis: 1.5, freeze: .5 } },
      chainsaw: { name: "电锯僵尸", codexCategory: "minion", description: "手持轰鸣电锯的僵尸，生命濒危时会进入狂暴冲锋；冲锋期间不会攻击，且完全免疫伤害与负面效果。", tactics: "它免疫眩晕与麻痹，生命低于 20% 后会狂暴冲锋 5 秒并将移速翻倍；冲锋结束后会停顿 1 秒，抓住这段时间集火。", hp: 105, speed: 18, radius: 17, damage: 15, xp: 21, color: "#53615d", accent: "#ff9b52", statusImmune: { stun: true, paralysis: true }, rageHpRatio: .2, rageDuration: 5, rageSpeedMultiplier: 2, rageRecoveryDuration: 1 },
      chainsawElite: { name: "电锯僵尸精英", codexCategory: "elite", description: "电锯僵尸的精英形态，体型更大、冲锋更凶；生命低于一半时会狂暴冲锋，期间同样不会攻击且免疫一切伤害与负面效果。", tactics: "它免疫眩晕与麻痹，生命低于 50% 后狂暴冲锋 5 秒、移速翻倍；冲锋结束后停顿 2 秒，优先在冲锋前压低血量并准备爆发。", hp: 680, speed: 23, radius: 23, damage: 23, xp: 48, color: "#3d4a46", accent: "#ffd166", statusImmune: { stun: true, paralysis: true }, rageHpRatio: .5, rageDuration: 5, rageSpeedMultiplier: 2, rageRecoveryDuration: 2 },
      bomber: { name: "炸弹僵尸", codexCategory: "minion", description: "头上举着点燃炸弹的僵尸，免疫眩晕；撞上防线会先引爆一次，再继续啃咬城墙。", tactics: "它怕火（+50%），半血以下会加速冲到墙边；优先在爆炸前击倒，或预留城墙耐久。", hp: 110, speed: 24, radius: 17, damage: 11, xp: 20, color: "#6b4a3b", accent: "#ff9d4d", damageTakenByElement: { fire: 1.5 }, statusImmune: { stun: true }, speedBoostBelowHpRatio: .5, speedBoostMultiplier: 1.5, wallExplosionDamage: 55, wallExplosionRadius: 42, vitalReach: 2.38 },
      bomberElite: { name: "炸弹僵尸精英", codexCategory: "elite", description: "炸弹僵尸的精英形态，爆炸更狠、半血冲锋更快，同样免疫眩晕并额外承受 50% 火系伤害。", tactics: "火系直伤 ×1.5，但要在它撞墙前处理；眩晕无效，可用冰冻、麻痹或减速拖住它的冲锋。", hp: 600, speed: 28, radius: 22, damage: 20, xp: 42, color: "#4c3028", accent: "#ffd166", damageTakenByElement: { fire: 1.5 }, statusImmune: { stun: true }, speedBoostBelowHpRatio: .5, speedBoostMultiplier: 1.5, wallExplosionDamage: 110, wallExplosionRadius: 52, vitalReach: 2.38 },
      boss: { name: "尸潮领主", codexCategory: "boss", description: "关卡首领，体型巨大、生命值极高；沉重身躯无法被击退。", tactics: "持续输出并留意其接近城墙；它无法被击退，燃烧、暴击与高伤害构筑有助于缩短战斗时间。", hp: 3000, speed: 10, radius: 34, damage: 24, xp: 100, color: "#9d5264", accent: "#ffb0bc", statusImmune: { knockback: true } },
      devourer: { name: "暴食者", codexCategory: "boss", description: "披着鲜绿色毛皮的巨大毛毛虫首领，元素抗性与状态抗性都很特别。", tactics: "能量系伤害对它提高 50%，风系伤害则减半；它无法被击退，所有负面状态的持续时间也只有一半。", hp: 3600, speed: 9, radius: 34, damage: 26, xp: 120, color: "#4f9d54", accent: "#b7f36b", damageTakenByElement: { energy: 1.5, wind: .5 }, statusImmune: { knockback: true }, statusDurationScale: { burn: .5, frostbite: .5, slow: .5, knockback: .5, pull: .5, stun: .5, freeze: .5, paralysis: .5, wound: .5 } },
      warden: { name: "看守者", codexCategory: "boss", description: "披着重甲、举着巨型盾牌的装甲武士首领，盾牌几乎能挡住所有弹道。", tactics: "步枪、干冰弹、温压弹与压缩气刃的弹道伤害只剩 1%，但冰系伤害提高 50%；它无法被击退，也不会受到眩晕与麻痹。", hp: 4200, speed: 8, radius: 36, damage: 30, xp: 135, color: "#53606e", accent: "#c7e8ff", damageTakenByElement: { ice: 1.5 }, damageTakenBySource: { rifle: .01, dryIce: .01, thermobaric: .01, airBlade: .01 }, statusImmune: { knockback: true, stun: true, paralysis: true } },
      deepSeaBeast: { name: "深海巨兽", codexCategory: "boss", description: "披着深蓝色皮肤的巨大章鱼首领，在远处连续喷出三道高压水柱，冻结时反而会吸收寒气恢复生命。", tactics: "燃烧无效，冰系减半、电系 +50%。它会在中距离连续喷射三道水柱，每道单独伤害城墙；冻结时每秒回血 45 点，优先用电系压制。", hp: 4500, speed: 8, radius: 35, damage: 28, xp: 145, color: "#245d91", accent: "#76d7ff", damageTakenByElement: { ice: .5, electric: 1.5 }, statusImmune: { burn: true }, ranged: { standoff: 170, interval: 2.8, projectileSpeed: 220, projectileRadius: 12, damage: 28, shot: "waterColumn", action: "喷射", salvo: 3, salvoInterval: .18, spread: 24 }, freezeHealPerSecond: 45 },
      flameMaster: { name: "烈焰掌控者", codexCategory: "boss", description: "披着焦黑重甲的烈焰首领，熔火核心会将冰霜与火焰一并吞没：冰系、火系伤害完全无效，燃烧、冻结与冻伤也无法附着。", tactics: "不要投入冰系或火系输出；改用物理、能量、电系与风系技能，并利用减速、眩晕、麻痹、击退和重伤压制。", hp: 4800, speed: 9, radius: 36, damage: 30, xp: 155, color: "#7d261a", accent: "#ffb347", damageTakenByElement: { ice: 0, fire: 0 }, statusImmune: { burn: true, freeze: true, frostbite: true } },
      stormVanguard: { name: "风暴先锋", codexCategory: "boss", description: "身披风暴动力甲的先锋首领，磁场护盾会吞没电系与能量伤害，并让麻痹、眩晕和击退完全失效。", tactics: "电系与能量系输出完全无效，控制和击退也打不动它；改用物理、冰系、火系与风系伤害，并用减速、冻结和重伤限制推进。", hp: 5000, speed: 11, radius: 35, damage: 32, xp: 160, color: "#28536f", accent: "#8ff4ff", damageTakenByElement: { electric: 0, energy: 0 }, statusImmune: { paralysis: true, stun: true, knockback: true } },
      mechanicalPioneer: { name: "机械垦荒者", codexCategory: "boss", description: "一名小僵尸驾驶着重型金属机甲，钻头发射器会在远处朝防线齐射两枚白色金属钻头。机体免疫物理伤害，并完全免疫燃烧、麻痹、眩晕与击退。", tactics: "物理攻击无效，能量伤害减半，风系可打出 1.5 倍伤害；减速、冻结、牵引与重伤仍有效。它停在 170 像素外连续发射两枚钻头，优先在出手前压低血量。", hp: 4800, speed: 10, radius: 36, damage: 30, xp: 150, color: "#59656f", accent: "#f4f7fa", damageTakenByElement: { physical: 0, energy: .5, wind: 1.5 }, statusImmune: { burn: true, paralysis: true, stun: true, knockback: true }, ranged: { standoff: 170, interval: 2.6, projectileSpeed: 250, projectileRadius: 11, damage: 28, shot: "metalDrill", action: "钻头齐射", salvo: 2, salvoInterval: .16, spread: 22 } }
    },
    skillDefaults: {
      thermobaric: { unlocked: false, level: 0, fireInterval: 5, projectileSpeed: 250, projectileRadius: 8, impactDamage: 32, impactKnockback: 24, explosionDamage: 58, explosionRadius: 68, explosionKnockback: 42, burnDps: 10, burnDuration: 2.5, pierce: 0, burst: 0, sacrificeEnabled: false },
      dryIce: { unlocked: false, level: 0, fireInterval: 3.5, projectileSpeed: 300, projectileRadius: 7, damage: 28, knockback: 12, pierce: 3, slowDuration: 0, slowFactor: .58, freezeDuration: 0, splitCount: 0, spread: 0, burst: 0, frostbiteEnabled: false, frostbiteDps: 1.5, frostbiteDuration: 5, frostbiteMaxStacks: 10, bigIceEnabled: false },
      armoredCar: { unlocked: false, level: 0, fireInterval: 6.3, speed: 100, carWidth: 42, carLength: 80, damage: 4, hitInterval: .12, slowFactor: .55, slowDuration: 1.2, stunChance: 0, stunDuration: .6, extraCars: 0, sizeLevel: 0, groundOnly: true, steelSurgeEnabled: false },
      bombardment: { unlocked: false, level: 0, fireInterval: 11, bombSpeed: 560, damage: 180, blastRadius: 45, centerRadius: 17, knockback: 105, extraBombs: 0, stunDuration: 0, centerDamageMultiplier: 1, thermonuclear: false, heatDuration: 4, heatDps: 25, heatSlowFactor: .5, bombDropDelay: .42, bombMinSeparationRatio: .9, bombAltScoreRatio: .45, clusterEnabled: false },
      electromagnetic: { unlocked: false, level: 0, fireInterval: 3, damage: 72, stunDuration: 2.5, extraTargets: 0, explosion: false, explosionDamage: 44, explosionRadius: 54, matrix: false, matrixDuration: 4, matrixDps: 12, matrixRadius: 38, matrixSlowFactor: .5, nuclearEnabled: false },
      highEnergyBeam: { unlocked: false, level: 0, fireInterval: 3, damage: 6, baseDamageHits: 20, bonusDamageHits: 0, damageHits: 20, beamWidth: 16, duration: 4, slowEnabled: false, slowFactor: .1, slowDuration: 1, crippleEnabled: false, damageTakenMultiplier: 1.25, damageTakenDuration: 5, overcharged: false, scorchEnabled: false },
      whirlwindCannon: { unlocked: false, level: 0, fireInterval: 12, duration: 10, speed: 72, radius: 40, damage: 20, hitInterval: .35, pullSpeed: 18, clusterRadius: 58, clusterWeight: 130, threatWeight: 60, clusterJitter: .55, extraTornadoes: 0, stormGather: false, stormDuration: 2, stormRadiusScale: 1.7, stormDamageScale: 1, stormPullScale: 1.2, stormEyeEnabled: false },
      hailGenerator: { unlocked: false, level: 0, fireInterval: 6, duration: 1.5, radius: 46, damage: 16, hitInterval: .25, slowFactor: .35, slowDuration: 1.1, freezeDuration: .6, extraHails: 0, explodeOnEnd: false, explosionRadius: 62, explosionFreezeDuration: 1.5, frostbiteEnabled: false, frostbiteDps: 1.2, frostbiteDuration: 5, frostbiteMaxStacks: 10, glacierEnabled: false },
      fuelBomb: { unlocked: false, level: 0, fireInterval: 5, flightTime: .5, arcHeight: 22, radius: 52, duration: 1, damage: 13, hitInterval: .25, burnDps: 7, burnDuration: 3, slowFactor: 1, slowDuration: 0, extraShells: 0, extraDamageScale: .7, explodeOnEnd: false, explosionDamageScale: 2.6, explosionRadiusScale: 1.35, groundOnly: true, napalmEnabled: false },
      airBlade: { unlocked: false, level: 0, fireInterval: 4.5, projectileSpeed: 400, projectileRadius: 9, damage: 34, knockback: 26, pierce: 3, spread: 0, burst: 0, woundDuration: 5, woundFactor: .5, woundExtraDuration: 0, woundExtraFactor: 0, chaosBladeEnabled: false },
      drone: { unlocked: false, level: 0, fireInterval: 9, duration: 6, speed: 96, radius: 20, damage: 18, hitInterval: .35, clusterRadius: 52, clusterWeight: 110, threatWeight: 55, clusterJitter: .6, sizeLevel: 0, stunDuration: 0, bladeEnabled: false, swarmEnabled: false },
      chainLightning: { unlocked: false, level: 0, fireInterval: 7, damage: 26, bounces: 5, stunDuration: 1.2, jumpDelay: .08, extraChains: 0, burnEnabled: false, burnDps: 10, burnDuration: 3, tempestEnabled: false }
    },
    traits: [
      { id: "damage", name: "增伤", rarity: "普通", max: 5, icon: "✦", desc: "子弹伤害 +25%", detail: "每级使所有步枪子弹伤害提高 25%，最高 5 级。稳定提升清理普通敌人和攻击首领的效率。", apply: function (p) { p.damage *= 1.25; } },
      { id: "burst", name: "连发", rarity: "普通", max: 3, icon: "➤", desc: "每次沿同一弹道连续发射 1 枚子弹", detail: "每级令每次攻击沿同一条弹道追加 1 颗子弹，最高 3 级；额外子弹不改变方向，连发整轮只消耗 1 发弹药。", apply: function (p) { p.burst += 1; } },
      { id: "firerate", name: "射速", requiresRifleLevel: 24, rarity: "普通", max: 5, icon: "⚡", desc: "射击间隔 -15%", detail: "每级将步枪射击间隔缩短 15%，最高 5 级。提高持续输出频率，但弹匣耗尽时仍需完成换弹。", apply: function (p) { p.fireInterval *= .85; } },
      { id: "spread", name: "齐射", rarity: "稀有", max: 3, icon: "✣", desc: "每级增加 1 条分角弹道", detail: "每级增加 1 条同时发射的分角弹道，最高 3 级；相邻弹道角度间隔为 0.12 弧度，形成扇形覆盖。齐射整轮只消耗 1 发弹药。", apply: function (p) { p.spread += 1; } },
      { id: "pierce", name: "穿透", rarity: "稀有", max: 4, icon: "↠", desc: "子弹额外穿透 1 个敌人", detail: "每级令子弹额外穿过 1 个敌人，最高 4 级。适合沿同一方向聚集的尸潮。", apply: function (p) { p.pierce += 1; } },
      { id: "caliber", name: "大口径", rarity: "稀有", max: 3, icon: "●", desc: "子弹更大，伤害 +15%", detail: "每级令子弹半径增加 2，并使伤害提高 15%，最高 3 级；更容易命中，也能提升单发伤害。", apply: function (p) { p.bulletRadius += 2; p.damage *= 1.15; } },
      { id: "crit", name: "暴击", rarity: "普通", max: 5, icon: "♦", desc: "暴击率 +12%", detail: "每级增加 12% 暴击率，最高 5 级。暴击子弹造成基础伤害的 1.5 倍；可与弱点打击叠加。", apply: function (p) { p.crit += .12; } },
      { id: "weakpoint", name: "弱点打击", rarity: "稀有", max: 3, icon: "☄", desc: "暴击伤害 +50%", detail: "每级使暴击伤害倍率增加 0.5，最高 3 级。与暴击率配合时收益更高。", apply: function (p) { p.critDamage += .5; } },
      { id: "burn", name: "燃烧弹", rarity: "稀有", max: 3, icon: "♨", desc: "命中后附加持续伤害", detail: "将子弹切换为火焰属性，命中后施加持续燃烧；燃烧伤害和持续时间随等级提升，最高 3 级。", apply: function (p) { p.burn += 1; p.bulletType = "fire"; } },
      { id: "freeze", name: "冰冻弹", rarity: "稀有", max: 3, icon: "❄", desc: "命中后冻结并减速", detail: "将子弹切换为冰冻属性，命中后短暂冻结敌人（0.35 秒）并减缓其移动；减速持续时间随等级提升，最高 3 级。", apply: function (p) { p.freeze += .12; p.bulletType = "ice"; } },
      { id: "rifleSplit", name: "分裂子弹", requiresRifleLevel: 4, rarity: "稀有", max: 1, icon: "✹", desc: "子弹命中后分裂 2 枚次级子弹", detail: "步枪子弹命中后向不同方向分裂出 2 枚次级子弹；需要步枪等级达到 Lv.4 后才有概率在局内三选一出现，获得后本局生效。", apply: function (p) { p.rifleSplit = true; } },
      { id: "rifleRicochet", name: "子弹弹射", requiresRifleLevel: 44, rarity: "稀有", max: 1, icon: "↻", desc: "子弹触及战场边缘后弹射一次", detail: "步枪子弹触及战场边缘后反射一次；需要步枪等级达到 Lv.44 后才有概率在局内三选一出现，获得后本局生效。", apply: function (p) { p.rifleRicochet = true; } }
    ],
    skillTraits: [
      { id: "unlockThermobaric", skillId: "thermobaric", unlocksSkill: true, name: "温压弹", rarity: "稀有", max: 1, icon: "♨", desc: "解锁温压弹技能", detail: "首次获取后解锁温压弹，技能槽显示 Lv1；之后可获取温压弹专属词条继续升级。", apply: function () {} },
      { id: "thermoBlast", skillId: "thermobaric", name: "爆炸增伤", rarity: "稀有", max: 5, icon: "✹", desc: "温压弹爆炸伤害 +25%", detail: "每级提升温压弹爆炸伤害 25%，最高 5 级；不影响命中时的冲击伤害。", apply: function (p) { p.skills.thermobaric.explosionDamage *= 1.25; } },
      { id: "thermoPierce", skillId: "thermobaric", name: "温压弹穿透", rarity: "稀有", max: 3, icon: "↠", desc: "温压弹穿透 +1", detail: "每级增加 1 次穿透；温压弹先对沿途目标造成冲击，穿透耗尽后再爆炸。", apply: function (p) { p.skills.thermobaric.pierce += 1; } },
      { id: "thermoBurst", skillId: "thermobaric", name: "温压弹连发", rarity: "稀有", max: 3, icon: "➤", desc: "每轮额外发射 1 颗温压弹", detail: "每级在一次温压弹攻击周期中追加 1 颗炮弹；每发重新索敌，并优先选择与本轮已发炮弹方向差异较大的目标，最高 3 级。", apply: function (p) { p.skills.thermobaric.burst += 1; } },
      { id: "thermoRadius", skillId: "thermobaric", name: "爆炸范围增大", rarity: "稀有", max: 3, icon: "◉", desc: "温压弹爆炸范围 +20%", detail: "每级扩大温压弹爆炸半径 20%，最高 3 级，可覆盖更密集的敌群。", apply: function (p) { p.skills.thermobaric.explosionRadius *= 1.2; } },
      { id: "thermoKnockback", skillId: "thermobaric", name: "击退强化", rarity: "稀有", max: 3, icon: "⇢", desc: "温压弹击退距离 +25%", detail: "每级强化温压弹命中冲击和爆炸冲击的击退距离 25%，最高 3 级。", apply: function (p) { p.skills.thermobaric.impactKnockback *= 1.25; p.skills.thermobaric.explosionKnockback *= 1.25; } },
      { id: "thermoImpact", skillId: "thermobaric", name: "冲击伤害增加", rarity: "稀有", max: 5, icon: "✦", desc: "温压弹冲击伤害 +25%", detail: "每级提升温压弹炮弹直接命中的冲击伤害 25%，最高 5 级；爆炸伤害由爆炸增伤强化。", apply: function (p) { p.skills.thermobaric.impactDamage *= 1.25; } },
      { id: "unlockDryIce", skillId: "dryIce", unlocksSkill: true, name: "干冰弹", rarity: "稀有", max: 1, icon: "❄", desc: "解锁干冰弹技能", detail: "首次获取后解锁干冰弹，技能槽显示 Lv1；之后可获取干冰弹专属词条继续升级。", apply: function () {} },
      { id: "iceFreeze", skillId: "dryIce", name: "冰冻", rarity: "稀有", max: 4, icon: "❄", desc: "干冰弹命中后冻结并减速", detail: "命中后冻结敌人 0.5 秒并大幅减速，每级增加冻结与减速的持续时间，并增强减速效果，最高 4 级。", apply: function (p) { var skill = p.skills.dryIce; skill.slowDuration += .55; skill.freezeDuration += .5; skill.slowFactor = Math.max(.25, skill.slowFactor - .06); } },
      { id: "iceFrostbite", skillId: "dryIce", name: "干冰冻伤", rarity: "稀有", max: 1, icon: "❉", desc: "命中叠加冻伤，最多 10 层", detail: "干冰弹命中的每个目标叠加 1 层冻伤：每层每秒造成 1.5 点伤害、持续 5 秒，最多叠加 10 层，冻伤每秒的总伤害 = 单层伤害 × 当前层数。叠满后再命中会把剩余时间最短的一层刷新为满时长。该冻伤与冰雹发生器的冻伤分别记层、互不干扰，也不走属性倍率。", apply: function (p) { p.skills.dryIce.frostbiteEnabled = true; } },
      { id: "iceDamage", skillId: "dryIce", name: "干冰弹增伤", rarity: "稀有", max: 5, icon: "✦", desc: "干冰弹伤害 +25%", detail: "每级提升干冰弹及其分裂冰弹的命中伤害 25%，最高 5 级。", apply: function (p) { p.skills.dryIce.damage *= 1.25; } },
      { id: "icePierce", skillId: "dryIce", name: "干冰弹穿透", rarity: "稀有", max: 4, icon: "↠", desc: "干冰弹穿透 +1", detail: "每级增加 1 次额外穿透；基础干冰弹已可穿透 3 次。", apply: function (p) { p.skills.dryIce.pierce += 1; } },
      { id: "iceSplit", skillId: "dryIce", name: "分裂小冰弹", rarity: "稀有", max: 3, icon: "❄", desc: "干冰弹命中后分裂", detail: "干冰弹首次命中后分裂出 2 枚小冰弹，每级再增加 2 枚，最高 3 级；小冰弹造成部分伤害。", apply: function (p) { p.skills.dryIce.splitCount += 2; } },
      { id: "iceSpread", skillId: "dryIce", name: "干冰弹齐射", rarity: "稀有", max: 3, icon: "✣", desc: "每级增加 1 枚分角干冰弹", detail: "每级增加 1 枚同时发射的干冰弹，角度分开形成扇形覆盖，最高 3 级。", apply: function (p) { p.skills.dryIce.spread += 1; } },
      { id: "iceBurst", skillId: "dryIce", name: "干冰弹连发", rarity: "稀有", max: 3, icon: "➤", desc: "每轮额外发射 1 枚干冰弹", detail: "每级在一次干冰弹攻击周期中追加 1 轮发射；每轮重新索敌，并优先选择与本轮已发弹丸方向差异较大的目标，最高 3 级。", apply: function (p) { p.skills.dryIce.burst += 1; } },
      { id: "unlockArmoredCar", skillId: "armoredCar", unlocksSkill: true, name: "装甲车支援", rarity: "稀有", max: 1, icon: "▰", desc: "解锁装甲车支援", detail: "首次获取后解锁装甲车，技能槽显示 Lv1；之后可获取装甲车专属词条继续升级。", apply: function () {} },
      { id: "armoredCarDamage", skillId: "armoredCar", name: "装甲车增伤", rarity: "稀有", max: 5, icon: "✦", desc: "装甲车碾压伤害 +20%", detail: "每级提升装甲车每次碾压伤害 20%，保留多段命中机制，最高 5 级。", apply: function (p) { p.skills.armoredCar.damage *= 1.2; } },
      { id: "armoredCarReinforcement", skillId: "armoredCar", name: "车辆增援", rarity: "稀有", max: 2, icon: "▰", desc: "每轮多派遣 1 辆装甲车", detail: "每级使每轮派遣的装甲车数量增加 1 辆，多车会分散在不同车道，最高 2 级。", apply: function (p) { p.skills.armoredCar.extraCars++; } },
      { id: "armoredCarSlow", skillId: "armoredCar", name: "减速延长", rarity: "稀有", max: 4, icon: "❄", desc: "碾压减速时间 +0.4 秒", detail: "每级延长装甲车碾压附加的减速时间 0.4 秒，重复命中会刷新减速，最高 4 级。", apply: function (p) { p.skills.armoredCar.slowDuration += .4; } },
      { id: "armoredCarStun", skillId: "armoredCar", name: "眩晕冲撞", rarity: "稀有", max: 3, icon: "✹", desc: "碾压眩晕概率 +10%", detail: "每级使装甲车首次接触敌人时有额外 10% 概率将其眩晕 0.6 秒；同一辆车不会对同一目标重复判定，最高 3 级。", apply: function (p) { p.skills.armoredCar.stunChance += .1; } },
      { id: "armoredCarChassis", skillId: "armoredCar", name: "重型底盘", rarity: "稀有", max: 3, icon: "⬟", desc: "装甲车体型 +15%", detail: "每级同步增大装甲车车身与碾压范围 15%，最高 3 级。", apply: function (p) { p.skills.armoredCar.sizeLevel++; } },
      { id: "unlockBombardment", skillId: "bombardment", unlocksSkill: true, name: "空投轰炸", rarity: "稀有", max: 1, icon: "✹", desc: "解锁空投轰炸", detail: "首次获取后解锁空投轰炸，技能槽显示 Lv.1；技能就绪后自动索敌并轰炸敌群。", apply: function () {} },
      { id: "bombardmentDamage", skillId: "bombardment", name: "轰炸增伤", rarity: "稀有", max: 3, icon: "✦", desc: "轰炸伤害 +60%", detail: "每级使空投轰炸伤害提高 60%，最高 3 级。", apply: function (p) { p.skills.bombardment.damage *= 1.6; } },
      { id: "bombardmentExtra", skillId: "bombardment", name: "连续轰炸", rarity: "稀有", max: 2, icon: "✹", desc: "额外投下一枚炸弹", detail: "每级使一次空投轰炸额外投下一枚炸弹，依次轰击自动选定的敌群区域，最高 2 级。", apply: function (p) { p.skills.bombardment.extraBombs++; } },
      { id: "bombardmentRadius", skillId: "bombardment", name: "轰炸扩张", rarity: "稀有", max: 1, icon: "◉", desc: "爆炸范围 +105%", detail: "空投轰炸爆炸半径扩大 105%。", apply: function (p) { p.skills.bombardment.blastRadius *= 2.05; } },
      { id: "bombardmentStun", skillId: "bombardment", name: "轰炸震荡", rarity: "稀有", max: 1, icon: "⚡", desc: "爆炸造成眩晕", detail: "空投轰炸命中范围内的敌人时使其眩晕 1.5 秒。", apply: function (p) { p.skills.bombardment.stunDuration = 1.5; } },
      { id: "bombardmentPrecision", skillId: "bombardment", name: "精准打击", rarity: "稀有", max: 1, icon: "◎", desc: "轰炸中心伤害 +200%", detail: "轰炸中心 17 像素范围内的敌人受到 3 倍伤害。", apply: function (p) { p.skills.bombardment.centerDamageMultiplier = 3; } },
      { id: "bombardmentThermonuclear", skillId: "bombardment", name: "热核轰炸", rarity: "稀有", max: 1, icon: "♨", desc: "留下灼烧减速区域", detail: "爆炸后留下持续 4 秒的热核区域，每秒造成 25 点伤害并将敌人移速降低 50%。", apply: function (p) { p.skills.bombardment.thermonuclear = true; } },
      { id: "unlockElectromagnetic", skillId: "electromagnetic", unlocksSkill: true, name: "电磁穿刺", rarity: "稀有", max: 1, icon: "ϟ", desc: "解锁电磁穿刺技能", detail: "首次获取后解锁电磁穿刺，技能槽显示 Lv.1；技能就绪后自动召唤闪电劈击敌人并施加麻痹。", apply: function () {} },
      { id: "electromagneticDamage", skillId: "electromagnetic", name: "电磁增伤", rarity: "稀有", max: 1, icon: "✦", desc: "电磁穿刺伤害 +80%", detail: "每级使电磁穿刺的闪电伤害提高 80%。", apply: function (p) { p.skills.electromagnetic.damage *= 1.8; } },
      { id: "electromagneticSplit", skillId: "electromagnetic", name: "电磁分流", rarity: "稀有", max: 4, icon: "ϟ", desc: "额外选定 1 个目标释放闪电", detail: "每级使电磁穿刺额外选择 1 个目标劈下闪电，最高 4 级。", apply: function (p) { p.skills.electromagnetic.extraTargets++; } },
      { id: "electromagneticExplosion", skillId: "electromagnetic", name: "电磁爆炸", rarity: "稀有", max: 1, icon: "✹", desc: "命中后发生爆炸", detail: "闪电命中目标后发生爆炸，对小范围内的敌人造成额外伤害。", apply: function (p) { p.skills.electromagnetic.explosion = true; } },
      { id: "electromagneticStun", skillId: "electromagnetic", name: "麻痹增伤", rarity: "稀有", max: 1, icon: "⚡", desc: "伤害 +30%，麻痹时间 +1.5 秒", detail: "电磁穿刺伤害提高 30%，并使命中目标的麻痹时间延长 1.5 秒。", apply: function (p) { p.skills.electromagnetic.damage *= 1.3; p.skills.electromagnetic.stunDuration += 1.5; } },
      { id: "electromagneticMatrix", skillId: "electromagnetic", name: "电磁矩阵", rarity: "稀有", max: 1, icon: "▦", desc: "命中后形成持续 4 秒的电磁矩阵", detail: "闪电命中目标后在其脚下形成小范围电磁矩阵，持续造成低伤害并减速敌人 4 秒。", apply: function (p) { p.skills.electromagnetic.matrix = true; } },
      { id: "unlockHighEnergyBeam", skillId: "highEnergyBeam", unlocksSkill: true, name: "高能射线", rarity: "稀有", max: 1, icon: "ϟ", desc: "解锁高能射线技能", detail: "首次获取后解锁高能射线，技能槽显示 Lv.1；幻形会自动发射贯穿全场的蓝色射线。", apply: function () {} },
      { id: "highEnergyBeamDamage", skillId: "highEnergyBeam", name: "射线增伤", rarity: "稀有", max: 1, icon: "✦", desc: "高能射线伤害 +60%", detail: "高能射线每次脉冲造成的伤害提高 60%。", apply: function (p) { p.skills.highEnergyBeam.damage *= 1.6; } },
      { id: "highEnergyBeamSlow", skillId: "highEnergyBeam", name: "减速射线", rarity: "稀有", max: 1, icon: "❄", desc: "命中目标减速 90%，持续 1 秒", detail: "高能射线命中目标后使其移动速度降低 90%，持续 1 秒。", apply: function (p) { p.skills.highEnergyBeam.slowEnabled = true; p.skills.highEnergyBeam.slowFactor = .1; p.skills.highEnergyBeam.slowDuration = 1; } },
      { id: "highEnergyBeamCripple", skillId: "highEnergyBeam", name: "致残射线", rarity: "稀有", max: 1, icon: "ϟ", desc: "命中目标受到的伤害 +25%，持续 5 秒", detail: "高能射线命中目标后，使其受到的所有伤害提高 25%，持续 5 秒。", apply: function (p) { p.skills.highEnergyBeam.crippleEnabled = true; p.skills.highEnergyBeam.damageTakenMultiplier = 1.25; p.skills.highEnergyBeam.damageTakenDuration = 5; } },
      { id: "highEnergyBeamCharge", skillId: "highEnergyBeam", name: "充能", rarity: "稀有", max: 1, icon: "＋", desc: "射线伤害次数 +5", detail: "高能射线持续时间内造成的伤害次数增加 5 次。", apply: function (p) { var skill = p.skills.highEnergyBeam; skill.bonusDamageHits += 5; skill.damageHits = (skill.baseDamageHits + skill.bonusDamageHits) * (skill.overcharged ? 2 : 1); } },
      { id: "highEnergyBeamOverload", skillId: "highEnergyBeam", name: "超能过载", rarity: "稀有", max: 1, icon: "ϟ", desc: "射线伤害次数翻倍，冷却 +50%", detail: "高能射线伤害次数翻倍，技能冷却时间增加 50%。", apply: function (p) { var skill = p.skills.highEnergyBeam; skill.overcharged = true; skill.damageHits = (skill.baseDamageHits + skill.bonusDamageHits) * 2; skill.fireInterval *= 1.5; } },
      { id: "unlockWhirlwindCannon", skillId: "whirlwindCannon", unlocksSkill: true, name: "旋风加农", rarity: "稀有", max: 1, icon: "☈", desc: "解锁旋风加农技能", detail: "首次获取后解锁旋风加农，技能槽显示 Lv.1；幻形会召唤龙卷风主动扑向敌人密集处，持续 10 秒后消失并进入冷却。", apply: function () {} },
      { id: "whirlwindDamage", skillId: "whirlwindCannon", name: "旋风增伤", rarity: "稀有", max: 3, icon: "✦", desc: "龙卷风伤害 +60%", detail: "每级使龙卷风每次命中的伤害提高 60%，最高 3 级。", apply: function (p) { p.skills.whirlwindCannon.damage *= 1.6; } },
      { id: "whirlwindPull", skillId: "whirlwindCannon", name: "风力加强", rarity: "稀有", max: 3, icon: "≋", desc: "龙卷风牵引速度 +50%", detail: "每级使龙卷风把命中目标拉向风眼的速度提高 50%，最高 3 级；牵引不会打断敌人自身的推进。", apply: function (p) { p.skills.whirlwindCannon.pullSpeed *= 1.5; } },
      { id: "whirlwindTurbo", skillId: "whirlwindCannon", name: "涡轮增压", rarity: "稀有", max: 3, icon: "⚡", desc: "持续时间 +40%，伤害 +20%", detail: "每级使龙卷风持续时间延长 40%，同时使每次命中的伤害提高 20%，最高 3 级。", apply: function (p) { var skill = p.skills.whirlwindCannon; skill.duration *= 1.4; skill.damage *= 1.2; } },
      { id: "whirlwindTwin", skillId: "whirlwindCannon", name: "双重旋风", rarity: "稀有", max: 1, icon: "✣", desc: "同时召唤两个龙卷风，持续时间 -50%", detail: "额外召唤一个龙卷风，两个龙卷风在战场不同区域各自游走；持续时间缩短 50%。", apply: function (p) { var skill = p.skills.whirlwindCannon; skill.extraTornadoes += 1; skill.duration *= .5; } },
      { id: "whirlwindStorm", skillId: "whirlwindCannon", name: "风暴聚集", rarity: "稀有", max: 1, icon: "◉", desc: "消失位置留下 2 秒大龙卷风", detail: "龙卷风持续时间结束并进入冷却时，会在消失位置释放一个体型更大、牵引更强的静止龙卷风，持续 2 秒；双重旋风下每个龙卷风各自留下一个。", apply: function (p) { p.skills.whirlwindCannon.stormGather = true; } },
      { id: "unlockHailGenerator", skillId: "hailGenerator", unlocksSkill: true, name: "冰雹发生器", rarity: "稀有", max: 1, icon: "❆", desc: "解锁冰雹发生器技能", detail: "首次获取后解锁冰雹发生器，技能槽显示 Lv.1；技能就绪后自动在敌人最密集处释放冰雹，持续砸击并冻结范围内的敌人。", apply: function () {} },
      { id: "hailDamage", skillId: "hailGenerator", name: "冰雹增伤", rarity: "稀有", max: 3, icon: "✦", desc: "冰雹伤害 +60%", detail: "每级使冰雹发生器每次砸击的伤害提高 60%，最高 3 级；不改变砸击频率与持续时间。", apply: function (p) { p.skills.hailGenerator.damage *= 1.6; } },
      { id: "hailExtra", skillId: "hailGenerator", name: "连环冰雹", rarity: "稀有", max: 2, icon: "✣", desc: "每轮额外释放 1 个冰雹", detail: "每级在一次冰雹发生器释放中额外生成 1 团冰雹，最高 2 级；多余的冰雹会自动落在另一个敌群，只有单团敌人时则偏开一点落点。", apply: function (p) { p.skills.hailGenerator.extraHails += 1; } },
      { id: "hailDuration", skillId: "hailGenerator", name: "冰雹延续", rarity: "稀有", max: 2, icon: "↻", desc: "持续时间 +2 秒", detail: "每级使每团冰雹的持续时间延长 2 秒，最高 2 级；砸击间隔不变，因此总伤害随持续时间线性提高。", apply: function (p) { p.skills.hailGenerator.duration += 2; } },
      { id: "hailRadius", skillId: "hailGenerator", name: "冰雹扩张", rarity: "稀有", max: 1, icon: "◉", desc: "冰雹范围 +100%", detail: "冰雹发生器的覆盖半径扩大 100%（46 → 92 像素），伤害判定、冰雾特效与冰霜爆炸的范围一起放大。", apply: function (p) { p.skills.hailGenerator.radius *= 2; } },
      { id: "hailFrost", skillId: "hailGenerator", name: "冰霜爆炸", rarity: "稀有", max: 1, icon: "❄", desc: "冰雹结束后炸开冰霜并冻结", detail: "每团冰雹消失时在原地炸开一圈冰霜，把范围内的敌人冻结 1.5 秒；这部分只控制、不造成伤害。", apply: function (p) { p.skills.hailGenerator.explodeOnEnd = true; } },
      { id: "hailFrostbite", skillId: "hailGenerator", name: "冰雹冻伤", rarity: "稀有", max: 1, icon: "❉", desc: "每次砸击叠加冻伤，最多 10 层", detail: "冰雹发生器每次砸击（每 0.25 秒一次）都会为范围内的每个敌人叠加 1 层冻伤：每层每秒造成 1.2 点伤害、持续 5 秒，最多叠加 10 层，冻伤每秒的总伤害 = 单层伤害 × 当前层数。冰雹的冻伤与干冰弹的冻伤分别记层、各自计时，互不干扰。", apply: function (p) { p.skills.hailGenerator.frostbiteEnabled = true; } },
      { id: "unlockFuelBomb", skillId: "fuelBomb", unlocksSkill: true, name: "燃油弹", rarity: "稀有", max: 1, icon: "⛽", desc: "解锁燃油弹技能", detail: "首次获取后解锁燃油弹，技能槽显示 Lv.1；技能就绪后自动向敌人最密集处投出一枚燃油弹，落地炸开一片持续灼烧的圆形火场。", apply: function () {} },
      { id: "fuelDamage", skillId: "fuelBomb", name: "燃油增伤", rarity: "稀有", max: 3, icon: "✦", desc: "灼烧伤害 +60%", detail: "每级使火场每次灼烧的伤害与附加点燃的每秒伤害都提高 60%，最高 3 级；结束爆炸的伤害按灼烧伤害换算，因此同步提高。", apply: function (p) { p.skills.fuelBomb.damage *= 1.6; p.skills.fuelBomb.burnDps *= 1.6; } },
      { id: "fuelExtra", skillId: "fuelBomb", name: "燃油+1", rarity: "稀有", max: 2, icon: "✣", desc: "额外投出 1 枚无距离限制的燃油弹", detail: "每级在每次释放中额外投出 1 枚燃油弹，最高 2 级；额外燃油弹不受近距离触发限制，会飞向场上任意位置的敌群，但灼烧、点燃与结束爆炸的伤害都降低 30%。", apply: function (p) { p.skills.fuelBomb.extraShells += 1; } },
      { id: "fuelRadius", skillId: "fuelBomb", name: "燃油扩张", rarity: "稀有", max: 2, icon: "◉", desc: "灼烧范围 +50%", detail: "每级使火场半径扩大 50%，最高 2 级；伤害判定、火焰特效与结束爆炸的范围一起放大。", apply: function (p) { p.skills.fuelBomb.radius *= 1.5; } },
      { id: "fuelSlow", skillId: "fuelBomb", name: "燃油凝滞", rarity: "稀有", max: 1, icon: "❄", desc: "灼烧区域附带 50% 减速", detail: "火场内的敌人移速降低 50%，每次灼烧都会刷新，离开火场后仍持续 1.5 秒。", apply: function (p) { p.skills.fuelBomb.slowFactor = .5; p.skills.fuelBomb.slowDuration = 1.5; } },
      { id: "fuelBlast", skillId: "fuelBomb", name: "燃油爆炸", rarity: "稀有", max: 1, icon: "✹", desc: "灼烧结束后发生爆炸", detail: "火场消失时在原地炸开，对更大范围内的敌人造成一次爆炸伤害并再次点燃它们。", apply: function (p) { p.skills.fuelBomb.explodeOnEnd = true; } },
      { id: "fuelDuration", skillId: "fuelBomb", name: "燃油延续", rarity: "稀有", max: 2, icon: "↻", desc: "持续时间 +1 秒", detail: "每级使火场持续时间延长 1 秒，最高 2 级；灼烧间隔不变，因此总伤害随持续时间线性提高。", apply: function (p) { p.skills.fuelBomb.duration += 1; } },
      { id: "unlockAirBlade", skillId: "airBlade", unlocksSkill: true, name: "压缩气刃", rarity: "稀有", max: 1, icon: "☾", desc: "解锁压缩气刃技能", detail: "首次获取后解锁压缩气刃，技能槽显示 Lv.1；幻形会朝中距离的敌人甩出绿色月牙气刃，穿透多个目标并留下重伤。", apply: function () {} },
      { id: "airBladeDamage", skillId: "airBlade", name: "气刃增伤", rarity: "稀有", max: 3, icon: "✦", desc: "气刃伤害 +60%", detail: "每级使压缩气刃每次命中的伤害提高 60%，最高 3 级；不改变击退与重伤效果。", apply: function (p) { p.skills.airBlade.damage *= 1.6; } },
      { id: "airBladeVolley", skillId: "airBlade", name: "气刃齐射", rarity: "稀有", max: 2, icon: "✣", desc: "每轮多甩出 2 道气刃", detail: "每级在一次压缩气刃释放中额外甩出 2 道气刃，形成扇形覆盖，最高 2 级；同轮气刃共用一次冷却。", apply: function (p) { p.skills.airBlade.spread += 2; } },
      { id: "airBladeBurst", skillId: "airBlade", name: "气刃连发", rarity: "稀有", max: 2, icon: "➤", desc: "额外释放一次压缩气刃", detail: "每级在一次压缩气刃攻击周期中追加 1 轮释放，最高 2 级；每轮重新索敌，并优先选择与本轮已发气刃方向差异较大的目标。", apply: function (p) { p.skills.airBlade.burst += 1; } },
      { id: "airBladePierce", skillId: "airBlade", name: "气刃穿透", rarity: "稀有", max: 2, icon: "↠", desc: "气刃穿透 +3", detail: "每级使每道气刃额外穿透 3 个目标，最高 2 级；基础气刃已可穿透 3 个目标。", apply: function (p) { p.skills.airBlade.pierce += 3; } },
      { id: "airBladeKnockback", skillId: "airBlade", name: "气刃重击", rarity: "稀有", max: 2, icon: "⇢", desc: "气刃击退距离 +50%", detail: "每级使压缩气刃命中时的击退距离提高 50%，最高 2 级。", apply: function (p) { p.skills.airBlade.knockback *= 1.5; } },
      { id: "airBladeWound", skillId: "airBlade", name: "禁疗", rarity: "稀有", max: 1, icon: "✖", desc: "命中后额外 40% 重伤，持续 1 秒", detail: "气刃命中时在原有的 50% 重伤之上再叠加 40% 的重伤效果，持续 1 秒；这 1 秒内目标的回血被压制 90%，之后回到 50%。", apply: function (p) { p.skills.airBlade.woundExtraDuration = 1; p.skills.airBlade.woundExtraFactor = .4; } },
      { id: "unlockDrone", skillId: "drone", unlocksSkill: true, name: "无人机", rarity: "稀有", max: 1, icon: "◎", desc: "解锁无人机技能", detail: "首次获取后解锁无人机，技能槽显示 Lv.1；幻形会放出一架圆形飞行器，在战场上飞向敌人最密集处，撞到僵尸就持续造成伤害。", apply: function () {} },
      { id: "droneDamage", skillId: "drone", name: "无人机增伤", rarity: "稀有", max: 3, icon: "✦", desc: "无人机伤害 +60%", detail: "每级使无人机每次撞击的伤害提高 60%，最高 3 级；不影响撞击频率与持续时间。", apply: function (p) { p.skills.drone.damage *= 1.6; } },
      { id: "droneSpeed", skillId: "drone", name: "高速飞行", rarity: "稀有", max: 2, icon: "⚡", desc: "飞行速度 +35%，伤害 +20%", detail: "每级使无人机的飞行速度提高 35%、撞击伤害提高 20%，最高 2 级；飞得更快意味着同一段时间内能撞到更多敌人。", apply: function (p) { p.skills.drone.speed *= 1.35; p.skills.drone.damage *= 1.2; } },
      { id: "droneBlade", skillId: "drone", name: "无人机气刃", rarity: "稀有", max: 1, icon: "☾", desc: "命中后甩出一道无穿透的纯伤害气刃", detail: "无人机每次撞到目标时，都会从机身朝该目标甩出一道不穿透的气刃（穿透为 0，只打 1 个目标）。这道气刃只有伤害：不施加任何状态、也不击退目标，伤害值沿用压缩气刃当前的伤害（压缩气刃的增伤词条会同步提高它）。", apply: function (p) { p.skills.drone.bladeEnabled = true; } },
      { id: "droneDuration", skillId: "drone", name: "持续飞行", rarity: "稀有", max: 2, icon: "↻", desc: "持续时间 +50%", detail: "每级使无人机的持续时间延长 50%，最高 2 级；撞击频率不变，因此总伤害随持续时间线性提高。", apply: function (p) { p.skills.drone.duration *= 1.5; } },
      { id: "droneStun", skillId: "drone", name: "无人机震荡", rarity: "稀有", max: 1, icon: "⚡", desc: "命中后眩晕 1 秒", detail: "无人机撞到目标时使其眩晕 1 秒；无人机悬停在敌群里会不断刷新眩晕，把整团敌人按在原地。", apply: function (p) { p.skills.drone.stunDuration = 1; } },
      { id: "droneSize", skillId: "drone", name: "大型无人机", rarity: "稀有", max: 2, icon: "◍", desc: "无人机体型 +30%", detail: "每级同步增大无人机机身与撞击判定范围 30%，最高 2 级；体型更大的无人机一次能同时撞到更多敌人。", apply: function (p) { p.skills.drone.sizeLevel += 1; } },
      { id: "unlockChainLightning", skillId: "chainLightning", unlocksSkill: true, name: "跃迁电子", rarity: "稀有", max: 1, icon: "☇", desc: "解锁跃迁电子技能", detail: "首次获取后解锁跃迁电子，技能槽显示 Lv.1；幻形会朝中距离的敌人射出一条紫色电链，命中后依次弹射到最近的未命中目标，每个被电链打到的目标都会受到伤害并被麻痹。", apply: function () {} },
      { id: "chainDamage", skillId: "chainLightning", name: "跃迁增伤", rarity: "稀有", max: 3, icon: "✦", desc: "电链伤害 +60%", detail: "每级使跃迁电子每次命中（含全部弹射）的伤害提高 60%，最高 3 级；不改变麻痹时长与弹射次数。", apply: function (p) { p.skills.chainLightning.damage *= 1.6; } },
      { id: "chainStun", skillId: "chainLightning", name: "麻痹增伤", rarity: "稀有", max: 2, icon: "⚡", desc: "麻痹时间 +1 秒，伤害 +30%", detail: "每级使命中目标的麻痹时间延长 1 秒、电链伤害提高 30%，最高 2 级；麻痹期间敌人既不移动也不攻击城墙。", apply: function (p) { p.skills.chainLightning.stunDuration += 1; p.skills.chainLightning.damage *= 1.3; } },
      { id: "chainBounce", skillId: "chainLightning", name: "多重越导", rarity: "稀有", max: 2, icon: "↻", desc: "弹射次数 +2", detail: "每级使电链的弹射次数增加 2 次，最高 2 级；基础 5 次弹射最多命中 6 个目标，满级 9 次弹射最多命中 10 个目标。", apply: function (p) { p.skills.chainLightning.bounces += 2; } },
      { id: "chainExtra", skillId: "chainLightning", name: "复合电子", rarity: "稀有", max: 1, icon: "✣", desc: "额外释放一条跃迁电子", detail: "每次释放时额外射出一条电链，两条电链会优先落在不同的目标上，并按顺序各自弹射；它们共用一次冷却。", apply: function (p) { p.skills.chainLightning.extraChains += 1; } },
      { id: "chainBurn", skillId: "chainLightning", name: "跃迁燃烧", rarity: "稀有", max: 1, icon: "♨", desc: "命中后附加燃烧", detail: "电链命中的每个目标都会被点燃，每秒受到 10 点燃烧伤害、持续 3 秒；燃烧与麻痹一样会先被护甲僵尸的装甲格挡。", apply: function (p) { p.skills.chainLightning.burnEnabled = true; } },
      { id: "superThermo", skillId: "thermobaric", super: true, max: 1, name: "殉爆", rarity: "超级", icon: "✷", desc: "命中首个目标时弹射一颗强化温压弹", detail: "温压弹命中首个目标时，向最近的另一名敌人弹射 1 颗强化温压弹：冲击与爆炸伤害 ×1.3、爆炸半径 ×1.2、穿透 1、保留燃烧与击退。弹射出的炮弹不再触发殉爆，场上没有其它目标时不弹射。前置：爆炸增伤、爆炸范围增大、击退强化。", requires: ["thermoBlast", "thermoRadius", "thermoKnockback"], apply: function (p) { p.skills.thermobaric.sacrificeEnabled = true; } },
      { id: "superDryIce", skillId: "dryIce", super: true, max: 1, name: "极寒大冰弹", rarity: "超级", icon: "✷", desc: "干冰弹更强，每次命中射出三枚冰弹", detail: "干冰弹本体半径 ×1.8、伤害 ×1.5。每次命中向周围均匀射出 3 枚强化干冰弹：彼此间隔 120°，伤害为当前弹体伤害的 45%、穿透 1，并继承本体的减速、冻结与冻伤。分裂弹不再触发极寒大冰弹，与分裂小冰弹并存。前置：干冰弹增伤、冰冻、分裂小冰弹。", requires: ["iceDamage", "iceFreeze", "iceSplit"], apply: function (p) { p.skills.dryIce.bigIceEnabled = true; } },
      { id: "superArmoredCar", skillId: "armoredCar", super: true, max: 1, name: "钢铁洪流", rarity: "超级", icon: "✷", desc: "每轮一排装甲车铺满全宽", detail: "每轮派遣改为按战场宽度均匀排布 12 辆装甲车同时出发，取消车道随机；车辆数值沿用当前配置。车辆增援每级再增加 1 辆，间距自动收紧，重型底盘照常放大车身。前置：装甲车增伤、重型底盘、车辆增援。", requires: ["armoredCarDamage", "armoredCarChassis", "armoredCarReinforcement"], apply: function (p) { p.skills.armoredCar.steelSurgeEnabled = true; } },
      { id: "superBombardment", skillId: "bombardment", super: true, max: 1, name: "集束炸弹", rarity: "超级", icon: "✷", desc: "炸弹落地分裂三枚子弹药", detail: "每枚炸弹落地时分裂 3 枚子弹药，均匀落在 60% 爆炸半径的圆周上。子弹药各造成 35% 爆炸伤害，没有击退、中心加成，也不会继续分裂；热核轰炸对子弹药不生效。前置：连续轰炸、轰炸扩张、精准打击。", requires: ["bombardmentExtra", "bombardmentRadius", "bombardmentPrecision"], apply: function (p) { p.skills.bombardment.clusterEnabled = true; } },
      { id: "superElectromagnetic", skillId: "electromagnetic", super: true, max: 1, name: "核能电磁", rarity: "超级", icon: "✷", desc: "闪电伤害 ×3，击杀后追加穿刺", detail: "电磁穿刺闪电伤害 ×3。闪电直接击杀目标时，在该位置再释放一次同规格电磁穿刺，同样享受分流、麻痹、电磁爆炸 / 矩阵与 ×3；连锁最多 6 段，段间不叠乘。前置：电磁分流、电磁增伤、电磁爆炸。", requires: ["electromagneticSplit", "electromagneticDamage", "electromagneticExplosion"], apply: function (p) { p.skills.electromagnetic.nuclearEnabled = true; } },
      { id: "superHighEnergyBeam", skillId: "highEnergyBeam", super: true, max: 1, name: "灼蚀聚焦", rarity: "超级", icon: "✷", desc: "射线持续叠加灼蚀增伤", detail: "射线每 0.5 秒给命中目标叠 1 层灼蚀：每层受到伤害 +5%，持续 5 秒、最多 5 层。与致残射线共用受击增伤计时并取更强者，不叠加倍率。前置：射线增伤、致残射线、充能。", requires: ["highEnergyBeamDamage", "highEnergyBeamCripple", "highEnergyBeamCharge"], apply: function (p) { p.skills.highEnergyBeam.scorchEnabled = true; } },
      { id: "superWhirlwind", skillId: "whirlwindCannon", super: true, max: 1, name: "风暴之眼", rarity: "超级", icon: "✷", desc: "每个龙卷风附带四个小旋风", detail: "每个龙卷风四周附带 4 个小旋风，绕主风眼公转。小旋风半径为主风眼的 35%、伤害 40%、牵引 0.6，命中节奏与主风眼一致；非贴地，飞行单位照常被卷入。主龙卷消失时小旋风一并消失。前置：旋风增伤、风力加强、涡轮增压。", requires: ["whirlwindDamage", "whirlwindPull", "whirlwindTurbo"], apply: function (p) { p.skills.whirlwindCannon.stormEyeEnabled = true; } },
      { id: "superHail", skillId: "hailGenerator", super: true, max: 1, name: "冰川领域", rarity: "超级", icon: "✷", desc: "冰雹消失后留下冰面", detail: "冰雹消失时在原地留下持续 3 秒的冰面，半径等于该冰雹当前半径。冰面内敌人每 0.5 秒受到 30% 单次砸击伤害，并被减速 40%。多个冰面可重叠、各自计时，冰面非贴地。前置：冰雹冻伤、冰雹扩张、冰雹延续。", requires: ["hailFrostbite", "hailRadius", "hailDuration"], apply: function (p) { p.skills.hailGenerator.glacierEnabled = true; } },
      { id: "superFuel", skillId: "fuelBomb", super: true, max: 1, name: "凝固汽油", rarity: "超级", icon: "✷", desc: "被火场灼烧的敌人死亡时留下小火场", detail: "被燃油火场灼烧过的敌人会获得 4 秒凝固汽油标记。标记期间死亡时在原地生成半径 30、持续 1 秒的小火场，每 0.25 秒造成 60% 单次灼烧伤害；小火场不再打标记，且为贴地伤害。前置：燃油扩张、燃油凝滞、燃油爆炸。", requires: ["fuelRadius", "fuelSlow", "fuelBlast"], apply: function (p) { p.skills.fuelBomb.napalmEnabled = true; } },
      { id: "superAirBlade", skillId: "airBlade", super: true, max: 1, name: "乱刃流", rarity: "超级", icon: "✷", desc: "齐射与连发增加，气刃全向散射", detail: "齐射 +2、连发 +2，与现有词条叠加。释放时每道气刃围绕幻形 360° 随机均匀散布，连发每轮重新随机方向；仍需进入射程才会释放。前置：气刃齐射、气刃增伤、气刃连发。", requires: ["airBladeVolley", "airBladeDamage", "airBladeBurst"], apply: function (p) { p.skills.airBlade.spread += 2; p.skills.airBlade.burst += 2; p.skills.airBlade.chaosBladeEnabled = true; } },
      { id: "superDrone", skillId: "drone", super: true, max: 1, name: "蜂群协议", rarity: "超级", icon: "✷", desc: "撞击时概率投放追踪弹", detail: "无人机每次撞击敌人有 30% 概率在撞点投放 1 枚追踪弹：飞向最近的敌人，造成半径 26 的小爆炸，伤害为本次撞击伤害的 150%。追踪弹不再触发蜂群协议。前置：无人机增伤、大型无人机、无人机气刃。", requires: ["droneDamage", "droneSize", "droneBlade"], apply: function (p) { p.skills.drone.swarmEnabled = true; } },
      { id: "superChain", skillId: "chainLightning", super: true, max: 1, name: "永动电子", rarity: "超级", icon: "✷", desc: "每轮三条电链，弹射次数增加", detail: "额外释放 2 条电链，每轮共 3 条，并优先把目标分摊给不同电链；弹射次数 +3。其余结算与复合电子、跃迁燃烧等词条一致。前置：多重越导、跃迁燃烧、复合电子。", requires: ["chainBounce", "chainBurn", "chainExtra"], apply: function (p) { p.skills.chainLightning.tempestEnabled = true; } }
    ],
    coreSkills: [
      { id: "bombardment", name: "空投轰炸", icon: "✹", color: "#ffd166", range: "far", element: "physical", status: "已实装", detail: "冷却就绪后自动索敌，优先轰炸预计爆炸时敌人更密集的区域；炸弹落地造成高额范围伤害与击退，并可强化伤害、连续投弹、爆炸范围、眩晕、中心伤害及热核灼烧减速区域。" },
      { id: "thermobaric", name: "温压弹", icon: "♨", color: "#ff9b52", range: "mid", element: "fire", status: "已实装", detail: "幻形自动发射红色炮弹。命中后造成冲击伤害与击退，穿透耗尽后发生范围爆炸，对范围内敌人造成爆炸伤害并施加燃烧。" },
      { id: "dryIce", name: "干冰弹", icon: "❄", color: "#58aaff", range: "mid", element: "ice", status: "已实装", detail: "幻形自动发射蓝色圆锥弹，初始可额外穿透 3 个目标。命中造成伤害与微弱击退，可通过冰冻、冻伤、分裂、齐射和连发词条强化。" },
      { id: "armoredCar", name: "装甲车", icon: "▰", color: "#63e6a0", range: "far", element: "physical", status: "已实装", detail: "自动从城墙前方派遣装甲车驶向尸潮，沿途多段碾压并减速敌人；可强化伤害、派遣数量、减速、眩晕与车身尺寸。" },
      { id: "electromagnetic", name: "电磁穿刺", icon: "ϟ", color: "#68d8ff", range: "mid", element: "electric", status: "已实装", detail: "自动从天而降闪电劈向敌人，造成伤害并施加麻痹；可通过分流、爆炸、麻痹增伤和电磁矩阵词条强化。" },
      { id: "highEnergyBeam", name: "高能射线", icon: "ϟ", color: "#51cfff", range: "far", element: "energy", status: "已实装", detail: "幻形自动朝覆盖敌人最多的方向发射蓝色宽光束，贯穿全场并持续 4 秒、造成 20 次低额伤害；可强化伤害、减速与致残效果，也可增加脉冲次数或过载翻倍。" },
      { id: "whirlwindCannon", name: "旋风加农", icon: "☈", color: "#9fe6ff", range: "mid", element: "wind", status: "已实装", detail: "幻形召唤龙卷风主动扑向敌人最密集的位置，并优先照顾靠近城墙的敌群；持续 10 秒，沿途对接触到的敌人持续造成伤害并施加轻微牵引，持续时间结束后龙卷风消失并进入冷却。龙卷风不是贴地技能，飞鸟僵尸与毒蜂这类飞行单位同样会被卷入、掉血并被牵引。可强化伤害、牵引、持续时间与数量，也可在消失位置留下大龙卷风。" },
      { id: "hailGenerator", name: "冰雹发生器", icon: "❆", color: "#8ce9ff", range: "mid", element: "ice", status: "已实装", detail: "在敌人最密集处释放一团持续 1.5 秒的冰雹，反复砸击范围内敌人并冻结、减速它们；可强化伤害、数量、持续时间与覆盖范围，也可在冰雹消失时炸开一圈只冻结不伤害的冰霜，或让每次砸击叠加冻伤。" },
      { id: "fuelBomb", name: "燃油弹", icon: "⛽", color: "#ff7043", range: "near", element: "fire", status: "已实装", detail: "向防线前方投出一枚燃油弹，落地炸开一片持续 1 秒的圆形火场，反复灼烧范围内敌人并附加点燃；可强化灼烧伤害、额外投弹、覆盖范围、减速、结束爆炸与持续时间。贴地技能，打不到飞鸟僵尸。" },
      { id: "airBlade", name: "压缩气刃", icon: "☾", color: "#5ef2a0", range: "mid", element: "wind", status: "已实装", detail: "幻形甩出绿色月牙形气刃，沿直线穿透 3 个目标，造成伤害与轻微击退，并让命中目标在 5 秒内只回复一半生命；可强化伤害、齐射数量、连发轮次、穿透层数、击退距离与重伤强度。" },
      { id: "drone", name: "无人机", icon: "◎", color: "#a6c8ff", range: "mid", element: "physical", status: "已实装", detail: "放出一架圆形飞行器在战场上巡航，主动飞向敌人最密集、最靠近防线的位置，撞到僵尸就持续造成伤害；可强化伤害、飞行速度、持续时间与机身尺寸，也能在撞击时甩出一道只有伤害的无穿透气刃或震晕目标。它是飞行单位，能撞到飞鸟僵尸。" },
      { id: "chainLightning", name: "跃迁电子", icon: "☇", color: "#b98cff", range: "mid", element: "electric", status: "已实装", detail: "幻形朝中距离的敌人射出一条紫色电链，命中后依次弹射到最近的未命中目标，基础弹射 5 次、最多命中 6 个目标；每个被电链打到的目标都受到伤害并被麻痹，只从电链路径上经过、没有被选中的僵尸不会受伤。可强化伤害、麻痹时长与弹射次数，也能额外释放一条电链或让命中目标燃烧。" }
    ],
    levels: [
      { id: 1, name: "街区警戒线", subtitle: "基础尸潮防守", brief: "基础教学关：普通、快跑与分裂僵尸轮番上场，第 4 波随机出现一只精英。", unlocked: true, hpScale: 1, xpScale: 1.76, waves: levelOneWaves },
      { id: 2, name: "地铁入口", subtitle: "分裂僵尸与更密集的波次", brief: "分裂僵尸首次成规模登场，被击杀后会分裂出两只幼体，需要及时清场。", unlocked: true, hpScale: 1, xpScale: .63, waves: levelTwoWaves },
      { id: 3, name: "封锁工厂", subtitle: "更密集的尸潮与分裂精英", brief: "尸潮密度与个体生命同步上调，第 4 波固定登场分裂僵尸精英。", unlocked: true, hpScale: 1.35, xpScale: .43, waves: levelThreeWaves },
      { id: 4, name: "熔炉核心", subtitle: "后期尸潮成倍压上，个体更硬", brief: "前五波与第 3 关一致，后五波投放量与生命值同时加码，考验持续输出。", unlocked: true, hpScale: 1.35, xpScale: .34, waves: levelFourWaves },
      { id: 5, name: "废弃球馆", subtitle: "篮球僵尸远程砸墙，尸潮更密更硬", brief: "篮球僵尸会停在远处把篮球砸向城墙，必须在它进入投掷距离前点掉。", unlocked: true, hpScale: 1.6, xpScale: .32, waves: levelFiveWaves },
      { id: 6, name: "隔离区", subtitle: "护甲、分裂与远程混编，尸潮更长", brief: "护甲僵尸加入混编：装甲会吃掉伤害与负面状态，先剥甲再输出。", unlocked: true, hpScale: 1.68, xpScale: .29, waves: levelSixWaves },
      { id: 7, name: "装甲坟场", subtitle: "护甲僵尸成群推进，装甲精英坐镇", brief: "不投放快跑与远程单位，压力全部来自推进缓慢但极难啃的护甲群体。", unlocked: true, hpScale: 1.75, xpScale: .26, waves: levelSevenWaves },
      { id: 8, name: "环城高架", subtitle: "飞鸟与快跑压境，贴地技能失效", brief: "飞鸟全程停在半空，装甲车与燃油弹打不到，旋风加农能把它们卷进风眼。", unlocked: true, hpScale: 2, xpScale: .165, waves: levelEightWaves },
      { id: 9, name: "焦土防线", subtitle: "护甲与烈焰混编，后期节奏收紧", brief: "火焰僵尸免疫燃烧与冻结、火系伤害减半，前期放慢、后期明显加快。", unlocked: true, hpScale: 2.1, xpScale: .21, waves: levelNineWaves },
      { id: 10, name: "冰火交界", subtitle: "元素互克，控制手段大打折扣", brief: "火焰与雪人的抗性互补，只堆单一元素或只堆冰冻控制都会被卡住一半。", unlocked: true, hpScale: 2.2, xpScale: .22, waves: levelTenWaves },
      { id: 11, name: "高压电厂", subtitle: "电系受制，冰火再度交锋", brief: "雷电僵尸让电系技能减半、精英完全免疫，冰火互克仍需两手准备。", unlocked: true, hpScale: 2.35, xpScale: .2, waves: levelElevenWaves },
      { id: 12, name: "旧城疗养院", subtitle: "护甲挡伤，轮椅半血回血", brief: "护甲挡伤、轮椅半血后持续回血、火焰免疫燃烧与冻结，三种机制同时压上。", unlocked: true, hpScale: 2.5, xpScale: .19, waves: levelTwelveWaves },
      { id: 13, name: "蜂巢天台", subtitle: "飞鸟毒蜂压境，贴地技能失效", brief: "飞鸟与毒蜂全程悬空，装甲车与燃油弹失效，龙卷风仍能卷住它们；先剥甲再输出。", unlocked: true, hpScale: 2.75, xpScale: .16, waves: levelThirteenWaves },
      { id: 14, name: "冻土前线", subtitle: "寒霜兽重甲推进，火系破局", brief: "寒霜兽免疫六种状态、推拉不动，但会承受三倍火系伤害；第 4 波寒霜兽精英压阵。", unlocked: true, hpScale: 2.9, xpScale: .14, waves: levelFourteenWaves },
      { id: 15, name: "熔毒荒原", subtitle: "毒蜂、火焰与蜥蜴混编", brief: "毒蜂远程飞行、火焰僵尸免疫燃烧与冻结、蜥蜴弱冰抗电；第 4 波蜥蜴精英登场。", unlocked: true, hpScale: 3, xpScale: .12, waves: levelFifteenWaves },
      { id: 16, name: "断线鸟巢", subtitle: "飞鸟掩护下的傀儡推进", brief: "蜥蜴弱冰抗电、飞鸟空中突袭，傀儡半血与四分之一血召唤木偶；第 4 波傀儡精英登场。", unlocked: true, hpScale: 3.1, xpScale: .1, waves: levelSixteenWaves },
      { id: 17, name: "寒蜂裂谷", subtitle: "毒蜂穿梭霜兽与蜥蜴之间", brief: "蜥蜴弱冰抗电，毒蜂远程飞行且弱风抗能量，寒霜兽免疫六种状态但承受三倍火伤；第 4 波毒蜂精英登场。", unlocked: true, hpScale: 3.2, xpScale: .1, waves: levelSeventeenWaves },
      { id: 18, name: "霜影裂谷", subtitle: "寒霜兽精英领队推进", brief: "阵容沿用第 17 关的蜥蜴、毒蜂与寒霜兽；第 4 波由寒霜兽精英领队，第 7 波尸潮领主与小怪同场。", unlocked: true, hpScale: 3.2, xpScale: .1, waves: levelEighteenWaves },
      { id: 19, name: "傀儡雪原", subtitle: "冰雪掩护下的傀儡攻势", brief: "雪人、蜥蜴与傀儡依次登场，第 4 波傀儡精英领队。", unlocked: true, hpScale: 3.3, xpScale: .09, waves: levelNineteenWaves },
      { id: 20, name: "蜂球傀儡馆", subtitle: "篮球、傀儡与毒蜂混编", brief: "篮球僵尸远程投掷，傀儡会分批召唤木偶，毒蜂从空中针刺；第 4 波毒蜂精英登场。", unlocked: true, hpScale: 3.4, xpScale: .08, waves: levelTwentyWaves },
      { id: 21, name: "焦土盛宴", subtitle: "烈焰尸潮与暴食者压境", brief: "20 波烈焰尸潮持续冲线，第 4 波火焰精英登场，第 7 波暴食者现身。", unlocked: true, hpScale: 3.15, xpScale: .12, waves: levelTwentyOneWaves },
      { id: 22, name: "沉没码头", subtitle: "盾牌、炸弹与蜥蜴混编", brief: "盾牌、炸弹与蜥蜴僵尸混编，第 4 波盾牌精英领队，第 7 波深海巨兽破水而出。", unlocked: true, hpScale: 1.3, xpScale: .06, waves: levelTwentyTwoWaves },
      { id: 23, name: "断罪工坊", subtitle: "重甲尸群与看守者堵截", brief: "电锯、盾牌与护甲僵尸依次压上，第 4 波电锯精英领队，第 7 波看守者镇守。", unlocked: true, hpScale: 1.52, xpScale: .06, waves: levelTwentyThreeWaves },
      { id: 24, name: "雷暴空港", subtitle: "飞鸟、毒蜂与雷电混编", brief: "飞鸟与毒蜂从空中压上，雷电僵尸抗电；第 4 波雷电精英领队，第 7 波尸潮领主现身。", unlocked: true, hpScale: 4.02, xpScale: .085, waves: levelTwentyFourWaves },
      { id: 25, name: "腐殖温室", subtitle: "火焰、雪人与傀儡混编", brief: "火焰与雪人僵尸元素互克，傀儡在半血与四分之一血召唤木偶；第 4 波傀儡精英领队，第 7 波暴食者现身。", unlocked: true, hpScale: 2.12, xpScale: .07, waves: levelTwentyFiveWaves },
      { id: 26, name: "风暴禁区", subtitle: "雷电、毒蜂与炸弹混编", brief: "雷电与毒蜂从空中压上，炸弹僵尸撞线引爆；第 4 波雷电精英领队，第 7 波风暴先锋现身。", unlocked: true, hpScale: 2.7, xpScale: .07, waves: levelTwentySixWaves },
      { id: 27, name: "熔火王座", subtitle: "烈焰、电锯与盾牌混编", brief: "火焰、电锯与盾牌僵尸依次压上，烈焰掌控者封锁冰火直伤；第 4 波火焰精英，第 7 波烈焰掌控者现身。", unlocked: true, hpScale: 2.7, xpScale: .065, waves: levelTwentySevenWaves },
      { id: 28, name: "霜狱回廊", subtitle: "寒霜兽、雪人与轮椅混编", brief: "寒霜兽阻挡弹道，雪人抗冰、轮椅半血回血；第 4 波寒霜兽精英，第 7 波看守者镇守。", unlocked: true, hpScale: 2.2, xpScale: .059, waves: levelTwentyEightWaves },
      { id: 29, name: "废墟工坊", subtitle: "傀儡、篮球与分裂混编", brief: "傀儡远程抛掷并召唤分身，篮球僵尸砸墙，分裂僵尸一分为二；第 4 波傀儡精英，第 7 波暴食者现身。", unlocked: true, hpScale: 3.4, xpScale: .059, waves: levelTwentyNineWaves },
      { id: 30, name: "钢铁荒原", subtitle: "护甲、电锯与炸弹混编", brief: "护甲先硬吃伤害，电锯低血狂暴冲锋，炸弹撞线引爆；第 4 波护甲精英，第 7 波机械垦荒者现身。", unlocked: true, hpScale: 4.2, xpScale: .059, waves: levelThirtyWaves },
      { id: 31, name: "极夜霜原", subtitle: "飞鸟、快跑与蜥蜴混编", brief: "飞鸟全程悬空、快跑高速冲线、蜥蜴爬行夹击；第 4 波飞鸟精英，第 7 波深海巨兽现身。", unlocked: true, hpScale: 12.8, xpScale: .059, waves: levelThirtyOneWaves },
      { id: 32, name: "锈蚀码头", subtitle: "盾牌、轮椅与雷电混编", brief: "盾牌削减弹道、轮椅半血回血、雷电抗电；第 4 波盾牌精英，第 7 波风暴先锋现身。", unlocked: true, hpScale: 7, xpScale: .059, waves: levelThirtyTwoWaves },
      { id: 33, name: "霜噬地窟", subtitle: "寒霜兽、雪人与毒蜂混编", brief: "寒霜兽阻挡弹道、雪人抗冰、毒蜂远程飞行；第 4 波寒霜兽精英，第 7 波暴食者现身。", unlocked: true, hpScale: 6.3, xpScale: .059, waves: levelThirtyThreeWaves },
      { id: 34, name: "熔渣熔炉", subtitle: "火焰、电锯与炸弹混编", brief: "火焰免疫燃烧冻结、电锯低血狂暴、炸弹撞线引爆；第 4 波火焰精英，第 7 波烈焰掌控者现身。", unlocked: true, hpScale: 7.9, xpScale: .059, waves: levelThirtyFourWaves },
      { id: 35, name: "终焉工事", subtitle: "护甲、分裂与傀儡混编", brief: "护甲硬吃伤害、分裂一分为二、傀儡召唤木偶；第 4 波护甲精英，第 7 波看守者现身。", unlocked: true, hpScale: 8.8, xpScale: .059, waves: levelThirtyFiveWaves },
      { id: 36, name: "冰封球场", subtitle: "篮球、寒霜兽与电锯混编", brief: "篮球远程砸墙、寒霜兽阻挡弹道、电锯低血狂暴；第 4 波篮球精英，第 7 波机械垦荒者现身。", unlocked: true, hpScale: 8.2, xpScale: .055, waves: levelThirtySixWaves },
      { id: 37, name: "冻湖栈道", subtitle: "盾牌、雷电与雪人混编", brief: "盾牌削减弹道、雷电抗电、雪人抗冰；第 4 波盾牌精英，第 7 波深海巨兽破冰而出。", unlocked: true, hpScale: 17.6, xpScale: .067, waves: levelThirtySevenWaves },
      { id: 38, name: "断翼病院", subtitle: "护甲、毒蜂与轮椅混编", brief: "护甲硬吃伤害、毒蜂悬空针刺、轮椅半血回血；第 4 波毒蜂精英，第 7 波风暴先锋现身。", unlocked: true, hpScale: 20.8, xpScale: .067, waves: levelThirtyEightWaves },
      { id: 39, name: "残垣闹市", subtitle: "普通、护甲与炸弹混编", brief: "普通僵尸成群涌来、护甲硬吃伤害、炸弹撞线引爆；第 4 波护甲精英，第 7 波暴食者现身。", unlocked: true, hpScale: 22, xpScale: .073, waves: levelThirtyNineWaves },
      { id: 40, name: "裂翼长桥", subtitle: "飞鸟、分裂与寒霜兽混编", brief: "飞鸟全程悬空、分裂一分为二、寒霜兽阻挡弹道；第 4 波飞鸟精英，第 7 波尸潮领主现身。", unlocked: true, hpScale: 15.4, xpScale: .059, waves: levelFortyWaves },
      { id: 41, name: "焦骸剧场", subtitle: "火焰、傀儡与雷电混编", brief: "火焰免疫燃烧冻结、傀儡半血召唤木偶、雷电抗电；第 4 波火焰精英，第 7 波烈焰掌控者现身。", unlocked: true, hpScale: 27.8, xpScale: .065, waves: levelFortyOneWaves },
      { id: 42, name: "雪盾堡垒", subtitle: "盾牌、雪人与炸弹混编", brief: "盾牌削减弹道、雪人抗冰、炸弹撞线引爆；第 4 波盾牌精英，第 7 波看守者现身。", unlocked: true, hpScale: 27.2, xpScale: .061, waves: levelFortyTwoWaves },
      { id: 43, name: "锈铁车场", subtitle: "电锯、篮球与蜥蜴混编", brief: "电锯低血狂暴冲锋、篮球远程砸墙、蜥蜴抗电快爬；第 4 波电锯精英，第 7 波机械垦荒者现身。", unlocked: true, hpScale: 37.8, xpScale: .066, waves: levelFortyThreeWaves },
      { id: 44, name: "蜂霜哨站", subtitle: "普通、毒蜂与寒霜兽混编", brief: "普通僵尸成群涌来、毒蜂悬空针刺、寒霜兽阻挡弹道；第 4 波普通精英，第 7 波深海巨兽破冰而出。", unlocked: true, hpScale: 33.7, xpScale: .066, waves: levelFortyFourWaves },
      { id: 45, name: "疾影病房", subtitle: "轮椅、快跑与雷电混编", brief: "轮椅半血回血、快跑高速冲线、雷电抗电；第 4 波轮椅精英，第 7 波风暴先锋现身。", unlocked: true, hpScale: 67.1, xpScale: .08, waves: levelFortyFiveWaves },
      { id: 46, name: "爆裂天桥", subtitle: "飞鸟、炸弹与护甲混编", brief: "飞鸟全程悬空、炸弹撞线引爆、护甲硬吃伤害；第 4 波炸弹精英，第 7 波机械垦荒者现身。", unlocked: true, hpScale: 65.8, xpScale: .07, waves: levelFortySixWaves },
      { id: 47, name: "熔盾球馆", subtitle: "火焰、盾牌与篮球混编", brief: "火焰抗火免冻、盾牌削弹道、篮球远程砸墙；第 4 波火焰精英，第 7 波烈焰掌控者现身。", unlocked: true, hpScale: 85.5, xpScale: .074, waves: levelFortySevenWaves },
      { id: 48, name: "霜傀裂谷", subtitle: "蜥蜴、傀儡与雪人混编", brief: "蜥蜴抗电弱冰、傀儡半血召唤、雪人抗冰；第 4 波蜥蜴精英，第 7 波深海巨兽现身。", unlocked: true, hpScale: 72, xpScale: .063, waves: levelFortyEightWaves },
      { id: 49, name: "寒锯蜂巢", subtitle: "毒蜂、电锯与寒霜兽混编", brief: "毒蜂悬空针刺、电锯低血狂暴、寒霜兽挡弹道；第 4 波寒霜兽精英，第 7 波看守者现身。", unlocked: true, hpScale: 55.8, xpScale: .053, waves: levelFortyNineWaves },
      { id: 50, name: "裂电终夜", subtitle: "分裂、雷电与轮椅混编", brief: "分裂一分为二、雷电抗电、轮椅半血回血；第 4 波分裂精英，第 7 波暴食者现身。", unlocked: true, hpScale: 109.8, xpScale: .071, waves: levelFiftyWaves }
    ],
    dungeons: [
      { id: 51, name: "限时守夜", subtitle: "倒计时内守住城墙", brief: "90 秒内守住防线即可通关，不必清场；波次循环且生命随圈略增，没有首领。", unlocked: true, hpScale: 1.45, xpScale: .42, winMode: "survive", holdDuration: 90, waves: dungeonNightWaves },
      { id: 52, name: "精英突围", subtitle: "短线精英波与首领", brief: "五波精英混编压线，末波尸潮领主登场；清场即胜，不占用主线关卡进度。", unlocked: true, hpScale: 1.8, xpScale: .55, winMode: "clear", waves: dungeonEliteWaves },
      { id: 53, name: "猎杀配额", subtitle: "打满击杀数即可通关", brief: "击杀满 50 即胜，不必清场也没有倒计时；篮球、毒蜂、轮椅等压线，波次循环加血，没有首领。", unlocked: true, hpScale: 1.55, xpScale: .48, winMode: "quota", killTarget: 50, waves: dungeonHuntWaves },
      { id: 54, name: "终末危机", subtitle: "不死首领积分试炼", brief: "先选 10 次词条再开战；随机一只不会死亡的首领，积分即累计伤害，3 分钟到点或城墙失守结束，不必清场。", unlocked: true, hpScale: 1, xpScale: .4, winMode: "crisis", holdDuration: 180, prepPicks: 10, waves: dungeonCrisisWaves }
    ],
    waves: levelOneWaves
  };
})(window.Game = window.Game || {});
