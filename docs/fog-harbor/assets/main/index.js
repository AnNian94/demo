System.register("chunks:///_virtual/FogHarbor.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './HarborData.ts', './HarborBattle.ts', './HarborProgression.ts', './HarborView.ts'], function (exports) {
  var _inheritsLoose, _createForOfIteratorHelperLoose, _extends, _construct, _createClass, _asyncToGenerator, _regeneratorRuntime, cclegacy, _decorator, KeyCode, Color, profiler, Node, input, Input, sys, tween, Vec3, Graphics, Sprite, UITransform, Tween, UIOpacity, BlockInputEvents, Label, Button, Component, offset, TOMB_CELLS, HARBOR_RIDGE, VOCATIONS, isChest, ZONES, TOMB_LORE, isTombCourt, CAVE_BOSS_REWARD, onLand, foot, HARBOR_ROUTES, DIRECTIONS, distance, buildingsAt, buildingDoor, walkPath, doorDestination, REGIONAL_SCENERY, isRoom, isResident, ROUTE_CELLS, isSupply, SUPPLIES, GEAR, VITAL_NAMES, gearStats, GEAR_IDS, GEAR_SLOTS, canEquipGear, BATTLE_SKILLS, MONSTERS, isBattleSkill, rollMonsterLoot, TILE, RESIDENTS, CHESTS, partyMember, vitalMaximum, revivalHp, HarborBattle, levelFor, skillTree, knowsSkill, jobName, jobChoices, JOB_LEVEL, MASTERY_LEVEL, JOBS, healingAmount, MAX_LEVEL, experienceForLevel, experienceForEnemy, experienceEarned, COLOR, HarborView, WIDTH, HEIGHT, BATTLE_STATUS_SIZE;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _extends = module.extends;
      _construct = module.construct;
      _createClass = module.createClass;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      KeyCode = module.KeyCode;
      Color = module.Color;
      profiler = module.profiler;
      Node = module.Node;
      input = module.input;
      Input = module.Input;
      sys = module.sys;
      tween = module.tween;
      Vec3 = module.Vec3;
      Graphics = module.Graphics;
      Sprite = module.Sprite;
      UITransform = module.UITransform;
      Tween = module.Tween;
      UIOpacity = module.UIOpacity;
      BlockInputEvents = module.BlockInputEvents;
      Label = module.Label;
      Button = module.Button;
      Component = module.Component;
    }, function (module) {
      offset = module.offset;
      TOMB_CELLS = module.TOMB_CELLS;
      HARBOR_RIDGE = module.HARBOR_RIDGE;
      VOCATIONS = module.VOCATIONS;
      isChest = module.isChest;
      ZONES = module.ZONES;
      TOMB_LORE = module.TOMB_LORE;
      isTombCourt = module.isTombCourt;
      CAVE_BOSS_REWARD = module.CAVE_BOSS_REWARD;
      onLand = module.onLand;
      foot = module.foot;
      HARBOR_ROUTES = module.HARBOR_ROUTES;
      DIRECTIONS = module.DIRECTIONS;
      distance = module.distance;
      buildingsAt = module.buildingsAt;
      buildingDoor = module.buildingDoor;
      walkPath = module.walkPath;
      doorDestination = module.doorDestination;
      REGIONAL_SCENERY = module.REGIONAL_SCENERY;
      isRoom = module.isRoom;
      isResident = module.isResident;
      ROUTE_CELLS = module.ROUTE_CELLS;
      isSupply = module.isSupply;
      SUPPLIES = module.SUPPLIES;
      GEAR = module.GEAR;
      VITAL_NAMES = module.VITAL_NAMES;
      gearStats = module.gearStats;
      GEAR_IDS = module.GEAR_IDS;
      GEAR_SLOTS = module.GEAR_SLOTS;
      canEquipGear = module.canEquipGear;
      BATTLE_SKILLS = module.BATTLE_SKILLS;
      MONSTERS = module.MONSTERS;
      isBattleSkill = module.isBattleSkill;
      rollMonsterLoot = module.rollMonsterLoot;
      TILE = module.TILE;
      RESIDENTS = module.RESIDENTS;
      CHESTS = module.CHESTS;
    }, function (module) {
      partyMember = module.partyMember;
      vitalMaximum = module.vitalMaximum;
      revivalHp = module.revivalHp;
      HarborBattle = module.HarborBattle;
    }, function (module) {
      levelFor = module.levelFor;
      skillTree = module.skillTree;
      knowsSkill = module.knowsSkill;
      jobName = module.jobName;
      jobChoices = module.jobChoices;
      JOB_LEVEL = module.JOB_LEVEL;
      MASTERY_LEVEL = module.MASTERY_LEVEL;
      JOBS = module.JOBS;
      healingAmount = module.healingAmount;
      MAX_LEVEL = module.MAX_LEVEL;
      experienceForLevel = module.experienceForLevel;
      experienceForEnemy = module.experienceForEnemy;
      experienceEarned = module.experienceEarned;
    }, function (module) {
      COLOR = module.COLOR;
      HarborView = module.HarborView;
      WIDTH = module.WIDTH;
      HEIGHT = module.HEIGHT;
      BATTLE_STATUS_SIZE = module.BATTLE_STATUS_SIZE;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "40e58yd+ytKw5gJj1NpLJLH", "FogHarbor", undefined);
      var ccclass = _decorator.ccclass;
      var SAVE = 'fog-harbor-opening-v1';
      var MANUAL_SLOTS = [1, 2, 3];
      var manualKey = function manualKey(slot) {
        return SAVE + "-manual-" + slot;
      };
      var COURT_VERSION = 2;
      var STEP_TIME = .158;
      var RESIDENT_STEP_TIME = .30;
      var NAVIGATION = new Map([[KeyCode.KEY_W, [0, -1]], [KeyCode.KEY_S, [0, 1]], [KeyCode.KEY_A, [-1, 0]], [KeyCode.KEY_D, [1, 0]], [KeyCode.ARROW_UP, [0, -1]], [KeyCode.ARROW_DOWN, [0, 1]], [KeyCode.ARROW_LEFT, [-1, 0]], [KeyCode.ARROW_RIGHT, [1, 0]]]);
      var FIRST_SEA_STEPS = 4;
      var DUSK_AMBUSH_STEPS = 30;
      var STORY = ['ask', 'meet', 'launch', 'sail', 'wreck', 'cave', 'family', 'return', 'home', 'road', 'escort', 'town', 'nightfall', 'dawn', 'gate-cleared', 'arrived', 'reported', 'breach', 'evacuated', 'cellar-dawn', 'dawn-streets', 'find-fireworks', 'lure-beast', 'beast-lured', 'drain-opened', 'drain-run', 'drain-clear', 'waters-rising', 'mountain-detour', 'serpent-sighted', 'tomb-maze', 'tomb-estate', 'tomb-key', 'tomb-revelation', 'ridge-homeward', 'harbor-returned'];
      var HOME_PASSAGES = {
        'maze-stair': {
          zone: 'serpent-ridge',
          spawn: offset(TOMB_CELLS.ridgeStair, [0, 1]),
          locked: '石栓堵住了门。先查清府邸来历，再回来找开门的法子。'
        },
        'ridge-stair': {
          zone: 'tomb-maze',
          spawn: offset(TOMB_CELLS.mazeStair, [0, 1]),
          locked: '石栓从里面扣住了门。先沿山脊走，看看巨蟒守着什么。'
        },
        'ridge-home': {
          zone: 'harbor',
          spawn: offset(HARBOR_RIDGE, [1, 0]),
          locked: '碎石会惊动巨蟒。先查清裂坟来历，再找背风的路。'
        },
        'harbor-ridge': {
          zone: 'serpent-ridge',
          spawn: offset(TOMB_CELLS.ridgeHome, [0, -1]),
          locked: '西坡石阶湿滑。眼下先办手头的事。'
        }
      };
      var INQUIRIES = ['aunt', 'fisher', 'innkeeper'];
      var INQUIRY_NAMES = {
        aunt: '柳婶',
        fisher: '杜叔',
        innkeeper: '段掌柜'
      };
      var VEIL_SKILL = {
        kind: 'veil',
        name: '隐息诀',
        description: '在野外施放，接下来八步避开随机遇敌。',
        cost: 3,
        fieldUse: 'veil'
      };
      var OPTIONS_PER_PAGE = 3;
      var BATTLE_PARTY_TOP = 420;
      var BATTLE_PARTY_HEIGHT = 94;
      var ACTION_TRACK = {
        start: 72,
        end: 1155,
        y: 49,
        spacing: 45
      };
      var STATUS_APPEARANCE = {
        guard: {
          icon: 'shield',
          color: COLOR.mint
        },
        mark: {
          icon: 'target',
          color: new Color(255, 151, 139)
        },
        stagger: {
          icon: 'stagger',
          color: COLOR.gold
        }
      };
      var BATTLE_MANA_COLOR = new Color(169, 193, 242);
      var CRITICAL_HP_COLOR = new Color(255, 97, 97);
      var HIT_AT = .27;
      var CHARACTER_STATS = [['power', '攻击'], ['armor', '护甲'], ['speed', '速度']];
      var LEVEL_STATS = [['maxHp', '气血上限'], ['maxMp', '气力上限']].concat(CHARACTER_STATS);
      var healthColor = function healthColor(current, maximum) {
        return current <= maximum * .25 ? CRITICAL_HP_COLOR : current <= maximum * .50 ? COLOR.gold : COLOR.mint;
      };
      var SUPPLY_IDS = Object.keys(SUPPLIES);
      var STORES = {
        'harbor-forge': {
          name: '徐家铁铺',
          slot: 'weapon',
          goods: ['wood-knife', 'fish-spear']
        },
        'harbor-tailor': {
          name: '埠口布铺',
          slot: 'armor',
          goods: ['cloth', 'padded-cloth']
        },
        'harbor-jeweler': {
          name: '贝骨首饰铺',
          slot: 'accessory',
          goods: ['bone-pendant', 'shell-cord']
        },
        'town-forge': {
          name: '镇北铁匠铺',
          slot: 'weapon',
          goods: ['iron-blade', 'dagger', 'long-sword']
        },
        'town-tailor': {
          name: '瑞锦成衣铺',
          slot: 'armor',
          goods: ['cotton-coat', 'silk-coat']
        },
        'town-jeweler': {
          name: '同福首饰铺',
          slot: 'accessory',
          goods: ['silver-pendant', 'gold-bangle']
        },
        clinic: {
          name: '医馆药柜',
          slot: null,
          goods: ['herbs', 'dew', 'salve']
        }
      };
      var SUPPLY_PRICES = {
        herbs: 5,
        dew: 8,
        salve: 12
      };
      var STORY_EXPERIENCE = {
        'sea-first': 22,
        'cave-guard': 60,
        'road-rescue': 43,
        'dusk-ambush': 38,
        'town-defense': 60,
        'tomb-steward': 104
      };
      var TOMB_WILDS = {
        'serpent-ridge': 'ridge-wild',
        'tomb-maze': 'maze-paper',
        'tomb-court': 'estate-paper',
        'tomb-hall': 'estate-paper'
      };
      var BOSS_PROFILES = {
        king: {
          title: '守潮洞的铜壳',
          glow: [113, 199, 196]
        },
        'siege-beast': {
          title: '南门崩裂',
          glow: [239, 148, 104]
        },
        'cloud-python': {
          title: '云崖行雨',
          glow: [115, 191, 171]
        },
        'paper-steward': {
          title: '点尽府中活人',
          glow: [229, 181, 112]
        }
      };
      var BOSS_ENCOUNTERS = {
        'cave-guard': 'king',
        'town-breach': 'siege-beast',
        'cloud-python': 'cloud-python',
        'tomb-steward': 'paper-steward'
      };
      var LORE_NAMES = {
        'tomb-portrait': '前堂画像',
        'tomb-manuscript': '西厢手稿',
        'tomb-furnace': '东厢丹炉'
      };
      var PATROL_STEP_TIME = .27;
      var PATROLS = {
        harbor: {
          encounter: 'village',
          art: 'fieldrat',
          cells: [[19, 10], [20, 10], [20, 11], [20, 12], [19, 12], [18, 12], [18, 11], [18, 10]],
          retreat: [15, 10],
          interval: .62,
          reach: 2,
          height: 52
        },
        cave: {
          encounter: 'cave-guard',
          art: 'king',
          cells: [ROUTE_CELLS.caveGuard, [23, 7]],
          retreat: [20, 11],
          interval: .84,
          reach: 2,
          height: 67
        },
        road: {
          encounter: 'road-rescue',
          art: 'reedcrawler',
          cells: [[15, 16], [15, 15], [16, 15], [17, 15], [17, 16], [17, 17], [16, 17], [15, 17]],
          retreat: [16, 21],
          interval: .56,
          reach: 4,
          height: 58
        },
        gate: {
          encounter: 'town-defense',
          art: 'reedcrawler',
          company: 'fieldrat',
          cells: [[51, 9], [50, 9], [50, 8], [51, 8]],
          retreat: [45, 10],
          interval: .57,
          reach: 5,
          height: 66
        },
        breach: {
          encounter: 'town-breach',
          art: 'siege-beast',
          cells: [ROUTE_CELLS.townBreach, [19, 24], [19, 25], [18, 25]],
          interval: .81,
          reach: 3,
          height: 117
        },
        ruin: {
          encounter: 'ruin-watch',
          art: 'fieldrat',
          cells: [[25, 16], [26, 16], [26, 15], [25, 15], [24, 15], [24, 16]],
          retreat: [28, 14],
          interval: .62,
          reach: 3,
          height: 58
        },
        chase: {
          encounter: 'town-breach',
          art: 'siege-beast',
          cells: [[34, 13], [30, 11], [24, 11], [18, 11], [18, 17], [13, 19], [10, 22], [12, 25], [23, 19]],
          retreat: TOMB_CELLS.ruinCover,
          interval: .47,
          reach: 8,
          height: 163,
          pursuit: true
        },
        canal: {
          encounter: 'drain-ambush',
          art: 'reedcrawler',
          cells: [TOMB_CELLS.canalWatch, [23, 12], [23, 11], [22, 11]],
          retreat: [16, 18],
          interval: .55,
          reach: 4,
          height: 68
        },
        steward: {
          encounter: 'tomb-steward',
          art: 'paper-steward',
          cells: [TOMB_CELLS.steward, [16, 12], [16, 13], [17, 13], [18, 13], [18, 12]],
          retreat: [15, 16],
          interval: .78,
          reach: 3,
          height: 78
        }
      };
      var newJourney = function newJourney() {
        return {
          party: ['ferryman'],
          zone: 'harbor',
          story: 'ask',
          inquiries: [],
          tide: false,
          villageCleared: false,
          caveRewardClaimed: false,
          coins: 18,
          herbs: 2,
          opened: [],
          dew: 1,
          salve: 0,
          equipment: {},
          stock: {},
          experienceByRole: {},
          vitals: {},
          jobs: {},
          veil: 0,
          courtVersion: COURT_VERSION,
          lore: [],
          seenBosses: [],
          ruinWatchCleared: false
        };
      };
      var newGait = function newGait(heading) {
        if (heading === void 0) {
          heading = [0, 1];
        }
        return {
          heading: heading,
          stride: 1,
          remaining: 0,
          duration: 0
        };
      };
      var newResidents = function newResidents() {
        return HARBOR_ROUTES.map(function (_ref, i) {
          var place = _ref.place,
            cells = _ref.cells,
            interval = _ref.interval;
          return {
            cells: cells,
            interval: interval,
            next: 1,
            wait: .4 + i * .2,
            place: _extends({}, place, {
              point: cells[0]
            }),
            gait: newGait()
          };
        });
      };
      var FogHarbor = exports('FogHarbor', (_dec = ccclass('FogHarbor'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FogHarbor, _Component);
        function FogHarbor() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.view = void 0;
          _this.journey = newJourney();
          _this.point = ZONES.harbor.spawn;
          _this.route = [];
          _this.destination = void 0;
          _this.walkers = [];
          _this.residents = newResidents();
          _this.patrol = void 0;
          _this.lastSpeech = new Map();
          _this.unitNodes = new Map();
          _this.keys = new Set();
          _this.queuedDirection = void 0;
          _this.direction = [0, 1];
          _this.trail = [];
          _this.wait = 0;
          _this.stepArrived = false;
          _this.encounterSteps = 0;
          _this.fieldNoticeNode = void 0;
          _this.title = true;
          _this.modal = false;
          _this.battle = null;
          _this.approachingBattle = void 0;
          _this.initiativeNodes = new Map();
          _this.pending = null;
          _this.battleMenu = null;
          _this.statusPane = void 0;
          _this.afterStatusPane = void 0;
          _this.playing = false;
          _this.battleLine = '';
          _this.sceneFocus = void 0;
          _this.typeLine = void 0;
          return _this;
        }
        var _proto = FogHarbor.prototype;
        _proto.onLoad = function onLoad() {
          var _this2 = this;
          profiler == null || profiler.hideStats();
          this.view = new HarborView(this.node, function () {
            return _this2.stopWalking();
          });
          this.createExplorationControls();
          this.view.text(this.view.overlay, '雾港来信', 360, 317, 560, 86, 60, COLOR.gold, true);
          this.view.hit.on(Node.EventType.TOUCH_END, this.tapGround, this);
          input.on(Input.EventType.KEY_DOWN, this.keyDown, this);
          input.on(Input.EventType.KEY_UP, this.keyUp, this);
          void this.view.load().then(function () {
            if (_this2.isValid) _this2.showTitle();
          })["catch"](function (error) {
            console.error('雾港美术载入失败', error);
            if (_this2.isValid) _this2.view.text(_this2.view.overlay, '场景载入失败，请重新开启。', 320, 410, 640, 48, 24, COLOR.paper, true);
          });
        };
        _proto.onDestroy = function onDestroy() {
          var _this$view;
          input.off(Input.EventType.KEY_DOWN, this.keyDown, this);
          input.off(Input.EventType.KEY_UP, this.keyUp, this);
          this.closeBattleStatus();
          (_this$view = this.view) == null || _this$view.dispose();
        };
        _proto.keyDown = function keyDown(event) {
          if (this.title || this.modal || this.battle || this.approachingBattle || this.view.needsLandscape) return;
          if (NAVIGATION.has(event.keyCode)) {
            this.route = [];
            this.destination = undefined;
            this.queuedDirection = undefined;
            this.keys.add(event.keyCode);
          } else if (event.keyCode === KeyCode.SPACE || event.keyCode === KeyCode.ENTER) this.interactNear();
        };
        _proto.keyUp = function keyUp(event) {
          this.keys["delete"](event.keyCode);
        };
        _proto.readSave = function readSave() {
          try {
            var _sys$localStorage$get;
            return this.restoreJourney(JSON.parse((_sys$localStorage$get = sys.localStorage.getItem(SAVE)) != null ? _sys$localStorage$get : 'null'));
          } catch (_unused) {
            return null;
          }
        };
        _proto.restoreJourney = function restoreJourney(saved) {
          var _saved$experienceByRo, _saved$coins, _saved$herbs, _saved$dew, _saved$salve, _restored$jobs;
          if (!saved || !Array.isArray(saved.party) || saved.party[0] !== 'ferryman' || saved.party.length > 4 || !saved.party.every(function (role) {
            return VOCATIONS[role];
          })) return null;
          var opened = Array.isArray(saved.opened) ? Array.from(new Set(saved.opened.filter(isChest))) : [];
          var experience = saved.experience,
            oakOar = saved.oakOar;
          var experienceByRole = (_saved$experienceByRo = saved.experienceByRole) != null ? _saved$experienceByRo : {};
          if (!saved.experienceByRole && experience) {
            for (var _iterator = _createForOfIteratorHelperLoose(saved.party), _step; !(_step = _iterator()).done;) {
              var _role = _step.value;
              experienceByRole[_role] = experience;
            }
          }
          var inventory = {
            coins: (_saved$coins = saved.coins) != null ? _saved$coins : 18,
            herbs: (_saved$herbs = saved.herbs) != null ? _saved$herbs : 2,
            dew: (_saved$dew = saved.dew) != null ? _saved$dew : 1,
            salve: (_saved$salve = saved.salve) != null ? _saved$salve : 0,
            opened: opened,
            experienceByRole: experienceByRole
          };
          if (STORY.indexOf(saved.story) < 0) {
            var _saved$stock, _saved$equipment, _oldGear$ferryman, _oldGear$ferryman2;
            var oldStock = (_saved$stock = saved.stock) != null ? _saved$stock : {};
            var oldGear = (_saved$equipment = saved.equipment) != null ? _saved$equipment : {};
            var stock = {};
            var oldWeapons = saved.party.reduce(function (sum, role) {
              var _oldStock$role, _oldGear$role;
              return sum + ((_oldStock$role = oldStock[role]) != null ? _oldStock$role : Number(!!((_oldGear$role = oldGear[role]) != null && _oldGear$role.alternateWeapon) || role === 'ferryman' && oakOar));
            }, 0);
            if (oldWeapons) stock['old-oar'] = oldWeapons;
            if (oldStock.coat) stock['padded-cloth'] = oldStock.coat;
            var main = {};
            if (oldWeapons && (oakOar || (_oldGear$ferryman = oldGear.ferryman) != null && _oldGear$ferryman.alternateWeapon)) main.weapon = 'old-oar';
            if (stock['padded-cloth'] && (_oldGear$ferryman2 = oldGear.ferryman) != null && _oldGear$ferryman2.paddedCoat) main.armor = 'padded-cloth';
            return _extends({}, newJourney(), inventory, {
              stock: stock,
              equipment: {
                ferryman: main
              }
            });
          }
          var restored = _extends({}, newJourney(), saved, inventory, {
            zone: ZONES[saved.zone] ? saved.zone : 'harbor'
          });
          restored.jobs = (_restored$jobs = restored.jobs) != null ? _restored$jobs : {};
          restored.lore = Array.isArray(saved.lore) ? TOMB_LORE.filter(function (id) {
            return saved.lore.indexOf(id) >= 0;
          }) : restored.story === 'tomb-revelation' ? [].concat(TOMB_LORE) : [];
          restored.seenBosses = Array.isArray(saved.seenBosses) ? saved.seenBosses.filter(function (id) {
            return Object.prototype.hasOwnProperty.call(BOSS_PROFILES, id);
          }) : [];
          if (saved.courtVersion !== COURT_VERSION && isTombCourt(restored.zone)) restored.checkpoint = undefined;
          if (!saved.courtVersion && restored.zone === 'flood-road') restored.checkpoint = undefined;
          if (!saved.courtVersion && restored.zone === 'tomb-rear' && restored.story === 'tomb-revelation') restored.zone = 'tomb-tower';
          restored.courtVersion = COURT_VERSION;
          if (STORY.indexOf(restored.story) >= STORY.indexOf('family') && !restored.caveRewardClaimed) {
            var _restored$stock$CAVE_, _restored$stock, _extends2;
            restored.caveRewardClaimed = true;
            restored.stock = _extends({}, restored.stock, (_extends2 = {}, _extends2[CAVE_BOSS_REWARD] = Math.max(1, (_restored$stock$CAVE_ = (_restored$stock = restored.stock) == null ? void 0 : _restored$stock[CAVE_BOSS_REWARD]) != null ? _restored$stock$CAVE_ : 0), _extends2));
          }
          return restored;
        };
        _proto.save = function save() {
          if (this.atLeast('cellar-dawn')) this.journey.checkpoint = this.point;
          try {
            sys.localStorage.setItem(SAVE, JSON.stringify(this.journey));
          } catch (_unused2) {/* Session play remains available. */}
        };
        _proto.readManualSlot = function readManualSlot(slot) {
          try {
            var _sys$localStorage$get2, _saved$journey;
            var saved = JSON.parse((_sys$localStorage$get2 = sys.localStorage.getItem(manualKey(slot))) != null ? _sys$localStorage$get2 : 'null');
            var journey = this.restoreJourney((_saved$journey = saved == null ? void 0 : saved.journey) != null ? _saved$journey : null);
            if (journey && saved && Number.isFinite(saved.savedAt)) return {
              journey: journey,
              savedAt: saved.savedAt
            };
          } catch (_unused3) {/* Unavailable or unreadable slots stay empty. */}
        };
        _proto.resumeJourney = function resumeJourney(saved) {
          if (this.saveLocked) return;
          var spawn = saved.checkpoint && onLand(saved.checkpoint, ZONES[saved.zone].floor) ? saved.checkpoint : undefined;
          this.journey = _extends({}, saved, {
            checkpoint: undefined
          });
          this.title = false;
          this.encounterSteps = 0;
          if (saved.story === 'evacuated') this.enter('town-cellar');else this.enter(saved.zone, spawn);
        };
        _proto.showTitle = function showTitle() {
          var _this3 = this;
          this.title = true;
          this.modal = false;
          this.view.scene('harbor', false);
          this.view.frameMap(foot(ZONES.harbor.spawn));
          var v = this.view;
          var layer = v.shade();
          v.box(layer, '题签', 39, 128, 516, 459, COLOR.panel, COLOR.edge);
          v.box(layer, '金边', 73, 173, 5, 89, COLOR.gold, undefined, 2);
          v.text(layer, '雾港来信', 100, 164, 426, 91, 78, COLOR.paper).isBold = true;
          v.text(layer, '渔船都靠岸了。\n阿澈还在等父亲的渡船。', 102, 279, 409, 105, 25, COLOR.muted, false, true);
          var saved = this.readSave();
          v.button(layer, saved ? '续行旧路' : '启程', 102, 441, 352, 64, function () {
            if (saved) _this3.resumeJourney(saved);else _this3.begin();
          }, true, true, 29);
          v.button(layer, '读取存档', 102, 517, saved ? 169 : 352, 48, function () {
            return _this3.saveSlots('load');
          });
          if (saved) v.button(layer, '重新启程', 285, 517, 169, 48, function () {
            return _this3.askNew();
          });
          v.figure(layer, 'ferryman', [1105, 465], 160);
        };
        _proto.askNew = function askNew() {
          var _this4 = this;
          this.dialogue([{
            speaker: '重新启程',
            text: '重新启程会替换现有行记。'
          }], function () {
            return _this4.begin();
          }, '重新启程', function () {
            return _this4.showTitle();
          });
        };
        _proto.begin = function begin() {
          this.journey = newJourney();
          this.residents = newResidents();
          this.lastSpeech.clear();
          this.title = false;
          this.enter('harbor');
          this.dialogue([{
            speaker: '渔灯埠 · 清晨',
            text: '昨夜风急。天亮后，渔船一条条靠岸，摆渡的那条船一直没回来。阿澈站在埠头，等到换网的人都回了家。'
          }, {
            speaker: '阿澈',
            art: 'ferryman',
            text: '再等也没有用。先问问柳婶、杜叔和客舍的段掌柜，说不定有人知道爹往哪儿去了。'
          }]);
        };
        _proto.atLeast = function atLeast(story) {
          return STORY.indexOf(this.journey.story) >= STORY.indexOf(story);
        };
        _proto.setStory = function setStory(story) {
          this.journey.story = story;
          this.save();
        };
        _proto.enter = function enter(zone, spawn) {
          var _this5 = this;
          if (spawn === void 0) {
            spawn = ZONES[zone].spawn;
          }
          this.clearFieldNotice();
          var tombEncounter = this.tombEncounter(zone);
          var keepEncounterSteps = this.atLeast('tomb-key') && tombEncounter && this.tombEncounter(this.journey.zone) && this.encounterSteps > 0;
          if (zone !== 'reef' && zone !== 'sea' && zone !== 'road' && !tombEncounter) this.journey.veil = 0;
          this.journey.zone = zone;
          this.patrol = undefined;
          if (!keepEncounterSteps) {
            this.encounterSteps = 0;
            if (zone === 'reef' || zone === 'sea' || zone === 'road' || tombEncounter) this.rollEncounter();
          }
          this.point = spawn;
          this.direction = zone === 'sea' ? [1, 0] : [0, 1];
          this.trail = [];
          var blocked = this.blockers;
          var cell = this.point;
          for (var i = 0; i < 4; i++) {
            var nextCell = [DIRECTIONS[1], DIRECTIONS[0], DIRECTIONS[3], DIRECTIONS[2]].map(function (dir) {
              return offset(cell, dir);
            }).find(function (next) {
              return onLand(next, _this5.zone.floor) && distance(next, _this5.point) > 0 && !blocked.some(function (other) {
                return distance(other, next) === 0;
              }) && !_this5.trail.some(function (previous) {
                return distance(previous, next) === 0;
              });
            });
            if (!nextCell) break;
            cell = nextCell;
            this.trail.push(cell);
          }
          this.wait = 0;
          this.stepArrived = false;
          this.close();
          this.save();
          this.renderMap();
          if (zone === 'clinic-room' && this.journey.story === 'escort') this.doctorAtHome();else if (zone === 'town-cellar' && this.journey.story === 'evacuated') this.wakeInCellar();else if ((zone === 'clinic-room' || zone === 'town-clinic') && this.fallenParty.length === this.journey.party.length) this.clinic();
        };
        _proto.close = function close() {
          this.modal = false;
          this.sceneFocus = undefined;
          if (this.typeLine) this.unschedule(this.typeLine);
          this.typeLine = undefined;
          this.stopWalking();
          this.view.clear(this.view.overlay);
        };
        _proto.stopWalking = function stopWalking() {
          this.route = [];
          this.destination = undefined;
          this.queuedDirection = undefined;
          this.keys.clear();
        };
        _proto.caveRoute = function caveRoute() {
          if (this.journey.zone === 'reef') return '顺着渡船的缆绳走，去北礁潮洞找人。';
          if (this.journey.zone === 'sea') return '在北礁靠船，再去潮洞寻人。';
          return '从码头出海，回北礁潮洞去。';
        };
        _proto.isVisible = function isVisible(place) {
          var story = this.journey.story;
          switch (place.id) {
            case 'shi-liu':
              return story === 'ask' || story === 'meet';
            case 'wreck':
              return story === 'wreck';
            case 'cave-guard':
              return story === 'cave';
            case 'found':
            case 'brother':
              return story === 'cave' || story === 'family';
            case 'family-home':
              return this.atLeast('home');
            case 'doctor-road':
            case 'doctor':
              return story === 'road';
            case 'shrine-rest':
              return story === 'nightfall';
            case 'town-road':
              return story !== 'arrived' && story !== 'reported';
            case 'report':
              return story === 'arrived';
            case 'town-council':
              return story === 'reported';
            case 'town-defender':
            case 'town-helper':
              return this.atLeast('arrived') && !this.atLeast('breach');
            case 'town-breach':
              return story === 'breach';
            case 'beast-lookout':
              return story === 'dawn-streets';
            case 'sleeping-beast':
              return !this.atLeast('beast-lured');
            case 'fireworks-stock':
              return !this.atLeast('lure-beast');
            case 'fireworks-lure':
              return story === 'lure-beast';
            case 'canal-guard':
              return story === 'drain-run';
            case 'flood-bank':
              return story === 'waters-rising';
            case 'serpent-lookout':
              return story === 'mountain-detour';
            case 'paper-steward-watch':
              return story === 'tomb-estate';
            case 'kite-boy':
              return !this.atLeast('home');
            default:
              return true;
          }
        };
        _proto.showPatrol = function showPatrol() {
          var _this$patrol;
          var route = this.patrolRoute;
          if (!route) {
            this.patrol = undefined;
            return;
          }
          if (((_this$patrol = this.patrol) == null ? void 0 : _this$patrol.route) !== route) this.patrol = {
            route: route,
            cell: route.cells[0],
            next: 1,
            wait: .45
          };
          var patrol = this.patrol;
          var v = this.view;
          var sprite = v.figure(v.mapActors, route.art, foot(patrol.cell), route.height);
          if (route.company) v.figure(sprite, route.company, [WIDTH / 2 + 31, HEIGHT / 2 - 8], 46);
          patrol.sprite = sprite;
          v.trackMapActor(sprite, sprite, true);
        };
        _proto.patrolBattle = function patrolBattle(patrol) {
          if (distance(this.point, patrol.cell) !== 0) return false;
          if (patrol.route.pursuit) this.caughtByBeast();else this.startBattle(patrol.route.encounter, patrol);
          return true;
        };
        _proto.walkPatrol = function walkPatrol(dt) {
          var _patrol$sprite, _ref2;
          var patrol = this.patrol;
          if (!(patrol != null && (_patrol$sprite = patrol.sprite) != null && _patrol$sprite.isValid)) return false;
          patrol.wait -= dt;
          if (patrol.wait > 0 || distance(this.point, patrol.cell) === 0) return false;
          var route = patrol.route,
            cell = patrol.cell,
            sprite = patrol.sprite;
          var anchor = route.cells[0];
          patrol.wait = route.interval;
          var waypoints = ['cave-guard', 'doctor-road', 'town-breach', 'paper-steward-watch', 'canal-guard'];
          if (route.encounter === 'town-defense') waypoints.push('town-gate');
          var blocked = this.places.filter(function (place) {
            return waypoints.indexOf(place.id) < 0;
          }).map(function (place) {
            return place.point;
          });
          blocked.push.apply(blocked, buildingsAt(this.journey.zone).map(function (house) {
            return buildingDoor(house.room);
          }));
          var huntingPath = (route.pursuit || distance(this.point, anchor) <= route.reach + 1) && distance(this.point, cell) <= route.reach ? walkPath(cell, this.point, this.zone.floor, blocked) : [];
          var waypoint = route.cells[patrol.next];
          var next = (_ref2 = huntingPath.length <= route.reach + 1 ? huntingPath[0] : undefined) != null ? _ref2 : walkPath(cell, waypoint, this.zone.floor, blocked)[0];
          if (!next) return false;
          if (distance(next, waypoint) === 0) patrol.next = (patrol.next + 1) % route.cells.length;
          patrol.cell = next;
          if (this.patrolBattle(patrol)) return true;
          var direction = next[0] - cell[0];
          if (direction) sprite.setScale(direction < 0 ? -1 : 1, 1, 1);
          var _foot = foot(next),
            x = _foot[0],
            y = _foot[1];
          tween(sprite).to(PATROL_STEP_TIME, {
            position: new Vec3(x - WIDTH / 2, HEIGHT / 2 - y, 0)
          }, {
            easing: 'sineInOut'
          }).start();
          return false;
        };
        _proto.interactNear = function interactNear() {
          var place = this.nearby;
          if (place) this.approach(place);
        };
        _proto.restLivingParty = function restLivingParty() {
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.journey.party), _step2; !(_step2 = _iterator2()).done;) {
            var _this$journey$vitals$;
            var _role2 = _step2.value;
            if (((_this$journey$vitals$ = this.journey.vitals[_role2]) == null ? void 0 : _this$journey$vitals$.hp) !== 0) delete this.journey.vitals[_role2];
          }
        };
        _proto.renderMap = function renderMap() {
          var _this6 = this;
          var v = this.view;
          var _this$journey = this.journey,
            zone = _this$journey.zone,
            story = _this$journey.story;
          var ending = story === 'evacuated';
          var broken = zone === 'town' && this.atLeast('breach');
          var mood = broken ? 'breach' : zone === 'town-ruins' ? 'ash-dawn' : zone === 'town-cellar' ? 'cellar' : zone === 'serpent-ridge' || zone === 'flood-road' ? 'storm' : isTombCourt(zone) ? 'manor' : zone === 'town-drain' || zone === 'tomb-maze' ? 'buried' : zone === 'hill-shrine' && story === 'nightfall' ? 'night' : zone === 'road' && story === 'nightfall' ? 'dusk' : 'day';
          v.scene(zone, !ending, mood);
          v.frameMap(foot(this.point));
          v.clear(v.world);
          v.clearMapActors();
          v.clear(v.hud);
          var places = this.places;
          if (zone === 'town-ruins') {
            var _foot2 = foot(TOMB_CELLS.drain),
              x = _foot2[0],
              y = _foot2[1];
            v.figure(v.mapActors, 'sluice-grate', [x, y - (this.atLeast('drain-opened') ? 56 : 0)], 79);
          }
          if (!this.atLeast('tomb-revelation')) {
            var stair = places.find(function (place) {
              return place.id === 'maze-stair' || place.id === 'ridge-stair';
            });
            if (stair) v.figure(v.mapActors, 'street-rubble', foot(stair.point), 43);
          }
          var _loop = function _loop() {
            var place = _step3.value;
            if (!place.sprite) return 1; // continue
            var art = isChest(place.id) && _this6.journey.opened.indexOf(place.id) >= 0 ? 'chest-open' : place.sprite;
            var sprite = v.figure(v.mapActors, art, foot(place.point), _this6.landmarkHeight(place));
            v.trackMapActor(sprite, sprite, place.sprite !== 'chest');
            if (place.id === 'cloud-python' || place.id === 'sleeping-beast') {
              var base = sprite.position.clone();
              if (place.id === 'sleeping-beast') sprite.angle = -21;
              if (place.id === 'cloud-python') sprite.setPosition(base.x, base.y + 72);
              var rest = sprite.position.clone();
              var rise = new Vec3(rest.x, rest.y + (place.id === 'cloud-python' ? 16 : 4), rest.z);
              tween(sprite).to(1.9, {
                position: rise
              }, {
                easing: 'sineInOut'
              }).to(1.9, {
                position: rest
              }, {
                easing: 'sineInOut'
              }).union().repeatForever().start();
            }
            var resident = _this6.residents.find(function (walker) {
              return walker.place === place;
            });
            if (resident) {
              resident.sprite = sprite;
              resident.gait.remaining = 0;
              _this6.drawGait(resident.place.sprite, sprite, resident.gait);
            }
          };
          for (var _iterator3 = _createForOfIteratorHelperLoose(places), _step3; !(_step3 = _iterator3()).done;) {
            if (_loop()) continue;
          }
          this.showPatrol();
          var party = this.journey.party.filter(function (role) {
            var _this6$journey$vitals;
            return ((_this6$journey$vitals = _this6.journey.vitals[role]) == null ? void 0 : _this6$journey$vitals.hp) !== 0 && !(ending && role === 'ferryman');
          });
          if (ending && zone === 'town') {
            var _foot3 = foot(this.point),
              _x = _foot3[0],
              _y = _foot3[1];
            var injured = v.figure(v.mapActors, 'ferryman', [_x - 15, _y - 15], 53);
            injured.name = '昏迷的阿澈';
            injured.angle = -84;
          }
          var family = this.journey.story === 'return' ? ['boatfather', 'brother'] : [];
          var travelers = [].concat(party, family);
          var actors = this.journey.zone === 'sea' && party.length ? ['boat'] : party.length ? travelers : [];
          this.walkers = actors.map(function (role, index) {
            var _foot4 = foot(_this6.point),
              x = _foot4[0],
              y = _foot4[1];
            var base = v.node(v.mapActors, role, x, y);
            var shadow = base.addComponent(Graphics);
            shadow.fillColor = new Color(29, 34, 40, 99);
            shadow.ellipse(0, 0, role === 'guard' ? 17 : 13, 5);
            shadow.fill();
            if (index === 0) {
              shadow.strokeColor = new Color(255, 220, 156, 210);
              shadow.lineWidth = 1.5;
              shadow.ellipse(0, 0, 13, 5);
              shadow.stroke();
            }
            var sprite = role === 'boat' ? v.image(base, 'boat-north', WIDTH / 2, HEIGHT / 2, 45, 72) : v.figure(base, role, [WIDTH / 2, HEIGHT / 2], 56);
            if (role === 'boat') {
              var crew = v.layer('船上乘员', base);
              travelers.forEach(function (passenger) {
                return v.figure(crew, passenger, [WIDTH / 2, HEIGHT / 2], 25);
              });
            }
            v.trackMapActor(base, sprite, true);
            return {
              role: role,
              base: base,
              sprite: sprite,
              cell: _this6.point,
              gait: newGait(_this6.direction)
            };
          });
          this.placeWalkers();
          v.updateMapActors(1);
        };
        _proto.createExplorationControls = function createExplorationControls() {
          var _this7 = this;
          var v = this.view;
          var style = {
            fill: new Color(22, 28, 37, 180),
            edge: new Color(252, 226, 173, 171),
            radius: 15
          };
          var bottom = HEIGHT - 24 - 86;
          var buttons = [['↑', 120, bottom - 184], ['←', 28, bottom - 92], ['→', 212, bottom - 92], ['↓', 120, bottom]];
          buttons.forEach(function (_ref3, index) {
            var label = _ref3[0],
              x = _ref3[1],
              y = _ref3[2];
            return v.button(v.movement, label, x, y, 86, 86, function () {
              _this7.stopWalking();
              _this7.queuedDirection = DIRECTIONS[index];
            }, false, true, 38, style);
          });
          v.button(v.actions, '菜单', 946, bottom, 134, 86, function () {
            return _this7.openMenu();
          }, false, true, 28, style);
          v.button(v.actions, '交互', 1094, bottom, 158, 86, function () {
            return _this7.interactNear();
          }, true, true, 30, {
            fill: new Color(255, 203, 123, 235),
            edge: new Color(255, 232, 174, 230),
            radius: 15
          });
        };
        _proto.tapGround = function tapGround(event) {
          var _patrol$sprite2,
            _this8 = this,
            _place$point;
          if (this.title || this.modal || this.battle || this.approachingBattle || this.view.needsLandscape) return;
          var tap = event.getUILocation();
          var screenY = HEIGHT - tap.y;
          var _this$view$mapPoint = this.view.mapPoint(tap.x, screenY),
            x = _this$view$mapPoint[0],
            y = _this$view$mapPoint[1];
          var patrol = this.patrol;
          if (patrol != null && (_patrol$sprite2 = patrol.sprite) != null && _patrol$sprite2.isValid) {
            var _patrol$sprite$positi = patrol.sprite.position,
              px = _patrol$sprite$positi.x,
              py = _patrol$sprite$positi.y;
            var lift = HEIGHT / 2 - py - y;
            if (Math.abs(px + WIDTH / 2 - x) <= 23 && lift >= 0 && lift <= patrol.route.height) {
              this.walkTo(patrol.cell);
              return;
            }
          }
          var point = this.tappedCell(x, y);
          var places = this.places;
          var place = places.find(function (place) {
            var _this8$residents$find;
            var moving = (_this8$residents$find = _this8.residents.find(function (resident) {
              return resident.place === place;
            })) == null ? void 0 : _this8$residents$find.sprite;
            var _ref4 = moving != null && moving.isValid ? [moving.position.x + WIDTH / 2, HEIGHT / 2 - moving.position.y] : foot(place.point),
              px = _ref4[0],
              py = _ref4[1];
            var frame = place.sprite ? _this8.view.frames.get(place.sprite) : undefined;
            var height = _this8.landmarkHeight(place);
            var width = frame ? Math.max(42, height * frame.rect.width / frame.rect.height) : 42;
            var figure = place.sprite && Math.abs(px - x) <= width / 2 && y >= py - height && y <= py;
            return distance(place.point, point) === 0 || figure;
          });
          if (place && !place.onStep) {
            this.approach(place);
            return;
          }
          this.walkTo((_place$point = place == null ? void 0 : place.point) != null ? _place$point : point);
        };
        _proto.walkTo = function walkTo(point) {
          this.stopWalking();
          this.route = this.pathTo(point);
          if (this.route.length) this.ping(foot(point));
        };
        _proto.pathTo = function pathTo(point) {
          var blockers = [].concat(this.blockers);
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.places), _step4; !(_step4 = _iterator4()).done;) {
            var _place$warning;
            var place = _step4.value;
            var radius = (_place$warning = place.warning) == null ? void 0 : _place$warning.radius;
            if (!radius || distance(place.point, point) <= radius) continue;
            var _place$point2 = place.point,
              x = _place$point2[0],
              y = _place$point2[1];
            for (var dy = -radius; dy <= radius; dy++) {
              var reach = radius - Math.abs(dy);
              for (var dx = -reach; dx <= reach; dx++) blockers.push([x + dx, y + dy]);
            }
          }
          var crossings = this.places.filter(function (place) {
            return place.onStep;
          }).map(function (place) {
            return place.point;
          });
          crossings.push.apply(crossings, buildingsAt(this.journey.zone).map(function (house) {
            return buildingDoor(house.room);
          }));
          var detours = crossings.filter(function (crossing) {
            return distance(crossing, point) !== 0;
          });
          var route = walkPath(this.point, point, this.zone.floor, [].concat(blockers, detours));
          return route.length ? route : walkPath(this.point, point, this.zone.floor, blockers);
        };
        _proto.tappedCell = function tappedCell(x, y) {
          var _ref6, _this$zone$courtDecor, _gate$at;
          var tile = [Math.floor(x / TILE), Math.floor(y / TILE)];
          var zone = this.journey.zone;
          if (doorDestination(zone, tile)) return tile;
          var house = buildingsAt(zone).find(function (_ref5) {
            var room = _ref5.room,
              _ref5$opening = _ref5.opening,
              halfWidth = _ref5$opening[0],
              height = _ref5$opening[1];
            var _foot5 = foot(buildingDoor(room)),
              px = _foot5[0],
              py = _foot5[1];
            return Math.abs(px - x) <= halfWidth && y >= py - height && y <= py + 4;
          });
          if (house) return buildingDoor(house.room);
          var gate = ((_ref6 = (_this$zone$courtDecor = this.zone.courtDecor) != null ? _this$zone$courtDecor : REGIONAL_SCENERY[zone]) != null ? _ref6 : []).find(function (art) {
            if (art.art !== 'manor-portal' && art.art !== 'manor-gatehouse' && art.art !== 'cave-mouth') return false;
            var _foot6 = foot(art.at),
              px = _foot6[0],
              py = _foot6[1];
            return Math.abs(px - x) <= 32 && y >= py - art.height + 10 && y <= py + 4;
          });
          return (_gate$at = gate == null ? void 0 : gate.at) != null ? _gate$at : tile;
        };
        _proto.ping = function ping(point) {
          var node = this.view.node(this.view.mapEffects, '落脚点', point[0], point[1]);
          var g = node.addComponent(Graphics);
          g.strokeColor = COLOR.paper;
          g.lineWidth = 2.5;
          g.rect(-13, 1, 26, 26);
          g.stroke();
          tween(node).to(.22, {
            scale: new Vec3(.55, .55, 1)
          }).call(function () {
            return node.destroy();
          }).start();
        };
        _proto.landmarkHeight = function landmarkHeight(place) {
          if (place.id === 'cave-guard') return 67;
          if (place.id === 'cloud-python') return 248;
          if (place.id === 'sleeping-beast') return 155;
          if (place.id === 'grave-record') return 89;
          if (place.id === 'tomb-portrait') return 113;
          if (place.id === 'tomb-manuscript') return 75;
          if (place.id === 'tomb-furnace') return 106;
          if (place.id === 'drain-winch' || place.id === 'maze-inscription') return 69;
          if (place.sprite === 'chest') return isChest(place.id) && this.journey.opened.indexOf(place.id) >= 0 ? 49 : 39;
          return place.id === 'kite-boy' ? 46 : 54;
        };
        _proto.approach = function approach(place) {
          var _this9 = this,
            _routes$;
          this.queuedDirection = undefined;
          this.keys.clear();
          if (distance(this.point, place.point) <= 1) {
            this.route = [];
            this.destination = place.id;
            if (this.wait <= 0) this.arrive();
            return;
          }
          var routes = DIRECTIONS.map(function (dir) {
            return _this9.pathTo(offset(place.point, dir));
          }).filter(function (path) {
            return path.length > 0;
          }).sort(function (a, b) {
            return a.length - b.length;
          });
          this.route = (_routes$ = routes[0]) != null ? _routes$ : [];
          this.destination = place.id;
          if (!this.route.length) this.destination = undefined;
        };
        _proto.arrive = function arrive() {
          var place = this.destination;
          this.destination = undefined;
          if (place) this.interact(place);
        };
        _proto.storyRadius = function storyRadius(place) {
          var _this$journey2 = this.journey,
            story = _this$journey2.story,
            lore = _this$journey2.lore;
          if (place.onStep && place.approachRadius) return place.approachRadius;
          switch (place.id) {
            case 'dock-home':
              return story === 'return' ? 1 : 0;
            case 'town-gate':
              return story === 'gate-cleared' ? 2 : 0;
            case 'fireworks-stock':
              return story === 'find-fireworks' ? 1 : 0;
            case 'drain-winch':
              return story === 'beast-lured' ? 1 : 0;
            case 'canal-exit':
              return story === 'drain-clear' ? 1 : 0;
            case 'estate-entry':
              return story === 'tomb-maze' ? 1 : 0;
            case 'grave-drop':
              return story === 'mountain-detour' || story === 'serpent-sighted' ? 2 : 0;
            case 'maze-stair':
            case 'ridge-stair':
            case 'ridge-home':
            case 'harbor-ridge':
              {
                var last = this.trail[0];
                return !this.atLeast('tomb-revelation') && last && distance(last, place.point) > 2 ? 2 : 0;
              }
            case 'grave-record':
              return story === 'tomb-key' && TOMB_LORE.every(function (id) {
                return lore.indexOf(id) >= 0;
              }) ? 1 : 0;
            default:
              return 0;
          }
        };
        _proto.retreatFromThreat = function retreatFromThreat(places) {
          var _this10 = this,
            _threat$warning$text,
            _threat$warning;
          var previous = this.trail[0];
          if (!previous) return false;
          var approached = function approached(point, radius) {
            var range = distance(_this10.point, point);
            return range <= radius && range < distance(previous, point);
          };
          var threat = places.find(function (place) {
            return place.warning && approached(place.point, place.warning.radius);
          });
          var patrol = this.patrol;
          var warning = (_threat$warning$text = threat == null || (_threat$warning = threat.warning) == null ? void 0 : _threat$warning.text) != null ? _threat$warning$text : patrol != null && patrol.route.pursuit && approached(patrol.cell, 2) ? '裂城兽追过来了。退一步，别惊动它，绕去另一条巷子。' : undefined;
          if (!warning) return false;
          this.stopWalking();
          this.point = previous;
          this.trail = this.trail.slice(1);
          this.wait = STEP_TIME;
          this.placeWalkers(true);
          this.save();
          this.fieldNotice(warning);
          return true;
        };
        _proto.activateStep = function activateStep() {
          var _places$find,
            _this11 = this;
          if (!this.stepArrived) return false;
          this.stepArrived = false;
          var zone = this.journey.zone;
          var places = this.places;
          if (this.retreatFromThreat(places)) return true;
          if (this.patrol && this.patrolBattle(this.patrol)) return true;
          var through = doorDestination(zone, this.point);
          if (through) {
            if (through === 'hill-shrine' && this.journey.story === 'town') {
              this.startBattle('dusk-ambush');
              return true;
            }
            var doorstep = isRoom(zone) ? offset(buildingDoor(zone), [0, 1]) : undefined;
            this.enter(through, doorstep);
            return true;
          }
          var place = (_places$find = places.find(function (item) {
            return item.entrance && distance(item.point, _this11.point) === 0;
          })) != null ? _places$find : places.find(function (item) {
            var radius = _this11.storyRadius(item);
            return radius > 0 && distance(item.point, _this11.point) <= radius;
          });
          if (place) {
            this.stopWalking();
            this.interact(place.id);
            return true;
          }
          if (zone === 'sea' && this.journey.story === 'sail') {
            if (--this.encounterSteps > 0) return false;
            this.startBattle('sea-first');
            return true;
          }
          if (zone === 'road' && this.journey.story === 'town') {
            if (--this.encounterSteps > 0) return false;
            this.startBattle('dusk-ambush');
            return true;
          }
          var encounter = this.wildEncounter;
          if (encounter) {
            if (this.journey.veil > 0) {
              this.journey.veil--;
              this.save();
            } else if (--this.encounterSteps <= 0) {
              this.startBattle(encounter);
              return true;
            }
          }
          return false;
        };
        _proto.rollEncounter = function rollEncounter() {
          var _this$journey3 = this.journey,
            zone = _this$journey3.zone,
            story = _this$journey3.story;
          if (zone === 'sea' && story === 'sail') {
            this.encounterSteps = FIRST_SEA_STEPS;
            return;
          }
          if (zone === 'road' && story === 'town') {
            this.encounterSteps = DUSK_AMBUSH_STEPS;
            return;
          }
          var spacing = this.atLeast('tomb-key') && this.tombEncounter(zone) ? zone === 'serpent-ridge' ? 27 : this.atLeast('tomb-revelation') ? 44 : 30 : zone === 'sea' ? story === 'return' ? 38 : 29 : zone === 'road' ? 28 : zone === 'tomb-maze' ? 40 : zone === 'serpent-ridge' ? 33 : isTombCourt(zone) ? 36 : 23;
          this.encounterSteps = spacing + Math.floor(Math.random() * 8);
        };
        _proto.tombEncounter = function tombEncounter(zone) {
          var _TOMB_WILDS$zone;
          return (_TOMB_WILDS$zone = TOMB_WILDS[zone]) != null ? _TOMB_WILDS$zone : this.atLeast('tomb-key') && isTombCourt(zone) ? 'estate-paper' : undefined;
        };
        _proto.update = function update(dt) {
          var _this12 = this;
          if (this.battle) {
            this.updateBattle(dt);
            return;
          }
          if (this.title || this.approachingBattle || !this.walkers.length) return;
          if (this.journey.zone === 'harbor') this.walkResidents(dt);
          if (this.modal) return;
          var patrol = this.patrol;
          var boss = patrol && !patrol.route.pursuit ? BOSS_ENCOUNTERS[patrol.route.encounter] : undefined;
          if (boss && this.journey.seenBosses.indexOf(boss) < 0 && distance(this.point, patrol.cell) <= 5) {
            this.introBoss(boss);
            return;
          }
          this.wait = Math.max(0, this.wait - dt);
          if (this.walkPatrol(dt)) return;
          if (this.wait > 0) return;
          if (this.activateStep()) return;
          var target = this.route[0];
          if (target) {
            if (this.advance([target[0] - this.point[0], target[1] - this.point[1]])) {
              this.route.shift();
            } else {
              var place = this.places.find(function (item) {
                return item.id === _this12.destination;
              });
              if (place) this.approach(place);else this.route = this.pathTo(this.route[this.route.length - 1]);
            }
          } else {
            var _this$queuedDirection;
            if (this.destination) {
              this.arrive();
              return;
            }
            var pressed = Array.from(this.keys).pop();
            var direction = (_this$queuedDirection = this.queuedDirection) != null ? _this$queuedDirection : pressed === undefined ? undefined : NAVIGATION.get(pressed);
            this.queuedDirection = undefined;
            if (direction) this.advance(direction);
          }
        };
        _proto.lateUpdate = function lateUpdate(dt) {
          if (this.title || this.battle) return;
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.walkers), _step5; !(_step5 = _iterator5()).done;) {
            var walker = _step5.value;
            if (walker.base.active) this.tickGait(walker.role, walker.sprite, walker.gait, dt);
          }
          if (this.journey.zone === 'harbor') {
            for (var _iterator6 = _createForOfIteratorHelperLoose(this.residents), _step6; !(_step6 = _iterator6()).done;) {
              var _resident$sprite;
              var resident = _step6.value;
              if ((_resident$sprite = resident.sprite) != null && _resident$sprite.isValid) this.tickGait(resident.place.sprite, resident.sprite, resident.gait, dt);
            }
          }
          if (this.walkers.length) {
            var _this$sceneFocus;
            var _this$walkers$0$base$ = this.walkers[0].base.position,
              x = _this$walkers$0$base$.x,
              y = _this$walkers$0$base$.y;
            this.view.follow((_this$sceneFocus = this.sceneFocus) != null ? _this$sceneFocus : [x + WIDTH / 2, HEIGHT / 2 - y], Math.min(1, dt * 15));
          }
          this.view.updateMapActors(dt);
        };
        _proto.advance = function advance(direction) {
          if (Math.abs(direction[0]) + Math.abs(direction[1]) !== 1) return false;
          var next = offset(this.point, direction);
          this.direction = direction;
          this.wait = STEP_TIME;
          var moved = onLand(next, this.zone.floor) && !this.blockers.some(function (cell) {
            return distance(cell, next) === 0;
          });
          if (moved) {
            this.trail = [this.point].concat(this.trail).slice(0, 4);
            this.point = next;
            this.stepArrived = true;
          }
          this.placeWalkers(moved);
          return moved;
        };
        _proto.startStride = function startStride(gait, duration) {
          gait.stride = 1 - gait.stride;
          gait.remaining = gait.duration = duration;
        };
        _proto.tickGait = function tickGait(art, sprite, gait, dt) {
          if (!gait.remaining) return;
          gait.remaining = Math.max(0, gait.remaining - dt);
          this.drawGait(art, sprite, gait);
        };
        _proto.drawGait = function drawGait(art, sprite, gait) {
          var _gait$heading = gait.heading,
            dx = _gait$heading[0],
            dy = _gait$heading[1];
          if (art === 'boat') {
            this.drawBoat(sprite, gait.heading);
            return;
          }
          sprite.setScale(dx < 0 ? -1 : 1, 1, 1);
          var direction = dy < 0 ? 'n' : dy > 0 ? 's' : 'e';
          var standing = direction === 's' ? art : art + '.' + direction;
          if (!gait.remaining) {
            this.view.frame(sprite, this.view.frames.has(standing) ? standing : art);
            return;
          }
          var frame = gait.stride * 2 + Number(gait.remaining < gait.duration / 2);
          var walking = art + ".walk." + direction + "." + frame;
          var forward = art + ".walk.s." + frame;
          if (this.view.frames.has(walking)) this.view.frame(sprite, walking);else if (direction === 'e' && this.view.frames.has(forward)) this.view.frame(sprite, forward);else this.view.frame(sprite, this.view.frames.has(standing) ? standing : art);
        };
        _proto.drawBoat = function drawBoat(sprite, _ref7) {
          var _this13 = this;
          var dx = _ref7[0],
            dy = _ref7[1];
          var art = dy < 0 ? 'boat-north' : dy > 0 ? 'boat-south' : 'boat';
          var frame = this.view.frames.get(art);
          var scaleX = dx < 0 ? -1 : 1;
          if (sprite.getComponent(Sprite).spriteFrame === frame && sprite.scale.x === scaleX) return;
          this.view.frame(sprite, art);
          sprite.setScale(scaleX, 1, 1);
          var _frame$rect = frame.rect,
            width = _frame$rect.width,
            height = _frame$rect.height;
          var scale = (dy ? 75 : 90) / Math.max(width, height);
          sprite.getComponent(UITransform).setContentSize(width * scale, height * scale);
          var crew = sprite.parent.getChildByName('船上乘员').children;
          crew.forEach(function (member, index) {
            var place = index - (crew.length - 1) / 2;
            var suffix = dy < 0 ? '.n' : dy > 0 ? '' : '.e';
            _this13.view.frame(member, _this13.view.frames.has(member.name + suffix) ? member.name + suffix : member.name);
            member.setScale(scaleX, 1, 1);
            _this13.view.move(member, dy ? [WIDTH / 2 + (index % 2 === 0 ? -5 : 5), HEIGHT / 2 + place * 9 + (dy < 0 ? 7 : 3)] : [WIDTH / 2 + place * 13 * scaleX, HEIGHT / 2 + 4]);
          });
        };
        _proto.walkResidents = function walkResidents(dt) {
          var _this14 = this;
          var reserved = [this.point].concat(this.trail.slice(0, this.walkers.length - 1), this.route.slice(0, 2), buildingsAt(this.journey.zone).map(function (house) {
            return buildingDoor(house.room);
          }));
          if (this.patrol) reserved.push(this.patrol.cell);
          var _loop2 = function _loop2() {
              var resident = _step7.value;
              var place = resident.place;
              if (!_this14.isVisible(place) || _this14.destination === place.id || _this14.modal && distance(_this14.point, place.point) <= 1) return 0; // continue
              resident.wait -= dt;
              if (resident.wait > 0) return 0; // continue
              resident.wait = resident.interval;
              var from = resident.place.point;
              if (distance(from, resident.cells[resident.next]) === 0) resident.next = (resident.next + 1) % resident.cells.length;
              var blocked = [].concat(reserved, _this14.places.filter(function (place) {
                return place !== resident.place;
              }).map(function (place) {
                return place.point;
              }));
              var next = walkPath(from, resident.cells[resident.next], _this14.zone.floor, blocked)[0];
              if (!next) return 0; // continue
              resident.place.point = next;
              var sprite = resident.sprite;
              if (sprite != null && sprite.isValid) {
                resident.gait.heading = [next[0] - from[0], next[1] - from[1]];
                _this14.startStride(resident.gait, RESIDENT_STEP_TIME);
                _this14.drawGait(place.sprite, sprite, resident.gait);
                var _foot7 = foot(next),
                  x = _foot7[0],
                  y = _foot7[1];
                var resting = new Vec3(x - WIDTH / 2, HEIGHT / 2 - y, 0);
                Tween.stopAllByTarget(sprite);
                if (place.id === 'aunt') {
                  var lifted = Vec3.lerp(new Vec3(), sprite.position, resting, .45);
                  lifted.y += 2.8;
                  tween(sprite).to(RESIDENT_STEP_TIME * .45, {
                    position: lifted
                  }).to(RESIDENT_STEP_TIME * .55, {
                    position: resting
                  }).start();
                } else tween(sprite).to(RESIDENT_STEP_TIME, {
                  position: resting
                }).start();
              }
            },
            _ret;
          for (var _iterator7 = _createForOfIteratorHelperLoose(this.residents), _step7; !(_step7 = _iterator7()).done;) {
            _ret = _loop2();
            if (_ret === 0) continue;
          }
        };
        _proto.placeWalkers = function placeWalkers(moved) {
          var _this15 = this;
          if (moved === void 0) {
            moved = false;
          }
          this.walkers.forEach(function (walker, index) {
            var base = walker.base,
              sprite = walker.sprite,
              gait = walker.gait;
            var cell = index === 0 ? _this15.point : _this15.trail[index - 1];
            var wasVisible = base.active;
            base.active = !!cell;
            if (!cell) return;
            var changed = distance(walker.cell, cell) > 0;
            if (index === 0) gait.heading = _this15.direction;else if (moved && changed) {
              gait.heading = [cell[0] - walker.cell[0], cell[1] - walker.cell[1]];
            }
            walker.cell = cell;
            var _foot8 = foot(cell),
              x = _foot8[0],
              y = _foot8[1];
            if (moved && wasVisible && changed) _this15.startStride(gait, STEP_TIME);
            _this15.drawGait(walker.role, sprite, gait);
            var position = new Vec3(x - WIDTH / 2, HEIGHT / 2 - y, 0);
            if (!moved || !wasVisible) {
              Tween.stopAllByTarget(base);
              base.setPosition(position);
              return;
            }
            if (base.position.equals(position)) return;
            Tween.stopAllByTarget(base);
            tween(base).to(STEP_TIME, {
              position: position
            }).start();
          });
        };
        _proto.dialogue = function dialogue(lines, after, end, cancel) {
          var _this16 = this;
          if (end === void 0) {
            end = '继续';
          }
          var index = 0;
          var draw = function draw() {
            _this16.modal = true;
            _this16.keys.clear();
            if (_this16.typeLine) _this16.unschedule(_this16.typeLine);
            var v = _this16.view;
            var layer = v.shade('bottom');
            var line = lines[index];
            if (line.mood) v.setFieldMood(line.mood);
            if (line.focus) _this16.sceneFocus = line.focus;
            v.box(layer, '对话', 52, 482, 1176, 201, COLOR.panel, COLOR.edge, 18);
            var x = line.art ? 238 : 87;
            if (line.art) v.figure(layer, line.art, [149, 645], 150);
            v.text(layer, line.speaker, x, 506, 798 - x, 46, 32, COLOR.gold).isBold = true;
            var glyphs = Array.from(line.text);
            var length = 0;
            var words = v.text(layer, '', x, 548, 960 - x, 115, 25, COLOR.paper, false, true);
            words.verticalAlign = Label.VerticalAlign.TOP;
            var next = index === lines.length - 1 ? end : '继续';
            var complete = function complete() {
              length = glyphs.length;
              words.string = line.text;
              action.string = next;
              _this16.unschedule(advance);
              _this16.typeLine = undefined;
            };
            var advance = function advance() {
              if (!words.isValid) {
                _this16.unschedule(advance);
                _this16.typeLine = undefined;
                return;
              }
              if (++length >= glyphs.length) complete();else words.string = glyphs.slice(0, length).join('');
            };
            var action = v.button(layer, '显示全文', 982, 604, 208, 55, function () {
              if (length < glyphs.length) {
                complete();
                return;
              }
              if (++index < lines.length) {
                draw();
                return;
              }
              _this16.close();
              after == null || after();
            }, true);
            _this16.typeLine = advance;
            _this16.schedule(advance, .030);
            if (cancel) v.button(layer, '返回', 982, 535, 208, 49, function () {
              _this16.close();
              cancel();
            });
          };
          draw();
        };
        _proto.interact = function interact(place) {
          var _this17 = this;
          var j = this.journey;
          if (isChest(place)) {
            this.openChest(place);
            return;
          }
          var target = this.zone.places.find(function (item) {
            return item.id === place;
          });
          if (target != null && target.warning) {
            this.fieldNotice(target.warning.text);
            return;
          }
          var link = target == null ? void 0 : target.transfer;
          if (link) {
            if (place === 'rear-gate' && !this.atLeast('tomb-key')) {
              this.fieldNotice('后院上了铜锁。钥匙在后寝的管家身上。');
            } else this.enter(link.zone, link.spawn);
            return;
          }
          var inquiry = INQUIRIES.find(function (id) {
            return id === place;
          });
          if (inquiry && j.story === 'ask' && j.inquiries.indexOf(inquiry) < 0) {
            this.askAboutFerry(inquiry);
            return;
          }
          switch (place) {
            case 'aunt':
              this.notice('柳婶', this.atLeast('home') ? '村道也不太平。你爹既然回来了，先让他好好歇着。' : '等小船顺了潮再走，记得照看同船的人。');
              break;
            case 'shi-liu':
              if (j.story === 'ask') {
                this.dialogue([{
                  speaker: '石榴',
                  art: 'guard',
                  text: '我哥也还没回来，我正挨家问呢。你要是打听到了渡船的消息，再来找我。'
                }]);
                break;
              }
              this.dialogue([{
                speaker: '石榴',
                art: 'guard',
                text: '我哥昨夜搭了你爹的船，这会儿也没回来。问遍码头，都说没见到。'
              }, {
                speaker: '阿澈',
                art: 'ferryman',
                text: '我打算自己划小船去找。你若也去，咱们一起。见到礁石，你替我喊一声。'
              }, {
                speaker: '石榴',
                art: 'guard',
                text: '好。小船在栈桥尽头，我跟着你。'
              }], function () {
                return _this17.join('guard', 'launch');
              }, '和石榴同行');
              break;
            case 'depart':
              if (!this.atLeast('launch')) {
                this.fieldNotice(this.objective);
                break;
              }
              if (j.story === 'launch') this.setStory('sail');
              this.enter('sea');
              break;
            case 'reef-shore':
              if (j.story === 'sail') {
                this.startBattle('sea-first');
                break;
              }
              j.tide = true;
              this.enter('reef');
              break;
            case 'dock-home':
              var shore = offset(ROUTE_CELLS.harborDock, [-1, 0]);
              if (j.story !== 'return') {
                this.enter('harbor', shore);
                break;
              }
              this.setStory('home');
              this.enter('harbor', shore);
              this.dialogue([{
                speaker: '渔灯埠 · 码头',
                text: '石榴扶着哥哥下船时，村道那头突然传来一声惊叫。田鼠大的身影从门槛上一蹿而过，后面还有一条贴地疾爬的怪虫。'
              }, {
                speaker: '荷嫂',
                art: 'basket-woman',
                text: '你们走后，怪物连田埂都占了。先抄近路回家，伤员我帮你们照看。'
              }], undefined, '回家安顿');
              break;
            case 'reef-exit':
              this.enter('sea', offset(ROUTE_CELLS.seaShore, [-1, 0]));
              break;
            case 'wreck':
              this.dialogue([{
                speaker: '阿澈',
                art: 'ferryman',
                text: '是我爹的船。这块船板前几天才补过，缆绳还牢牢拴在礁上。'
              }, {
                speaker: '石榴',
                art: 'guard',
                text: '船上没人。你看，绳子另一头伸进了那个洞，他们兴许在里头躲浪。'
              }], function () {
                _this17.setStory('cave');
                _this17.renderMap();
              }, '沿缆绳过去');
              break;
            case 'cave-mouth':
              if (this.atLeast('cave')) this.enter('cave');else this.fieldNotice('洞口有一截缆绳，先去看看浅湾里搁浅的渡船。');
              break;
            case 'cave-exit':
              this.enter('reef', offset(ROUTE_CELLS.reefCave, [0, 1]));
              break;
            case 'cave-guard':
              this.startBattle('cave-guard', this.patrol);
              break;
            case 'found':
            case 'brother':
              if (j.story === 'family') this.findFamily();else this.fieldNotice('蟹王挡住了窄口，得先打退它。');
              break;
            case 'family-home':
              if (j.story !== 'home') {
                this.notice('阿爹', '村里有人照看我。路上听见动静，记得先看看再走。');
                break;
              }
              this.dialogue([{
                speaker: '阿爹',
                art: 'boatfather',
                text: '我歇一歇就好。你们去看看还有谁伤着了，别让大家单独出门。'
              }, {
                speaker: '石榴',
                art: 'guard',
                text: '我哥也安顿好了。海上的、田里的，谁也说不清还有多少。镇上有衙门，咱们得去报官，请人来帮忙。'
              }], function () {
                _this17.setStory('road');
                _this17.renderMap();
              }, '出门报官');
              break;
            case 'village-exit':
              if (this.atLeast('road')) this.enter('road');else this.fieldNotice(this.objective);
              break;
            case 'road-home':
              this.enter('harbor', offset(ROUTE_CELLS.harborRoad, [0, -1]));
              break;
            case 'doctor':
              this.fieldNotice('陆郎中伤得很重。先引开桥边的怪物。');
              break;
            case 'shrine-rest':
              this.shrineRest();
              break;
            case 'town-gate':
              if (this.atLeast('arrived')) this.enter('town');else if (j.story === 'town') this.startBattle('dusk-ambush');else if (j.story !== 'gate-cleared') this.fieldNotice(this.objective);else this.dialogue([{
                speaker: '守门差役',
                art: 'yamen-runner',
                text: '快！门只开一道缝。方才在门外拦怪物的是你们？先进来，镇口的情形我慢慢说。'
              }], function () {
                _this17.journey.story = 'arrived';
                _this17.enter('town');
              }, '进镇');
              break;
            case 'town-road':
              if (this.atLeast('breach')) this.fieldNotice('南门的梁木塌了，正门已经走不通。');else this.enter('road', offset(ROUTE_CELLS.roadTown, [0, 1]));
              break;
            case 'report':
              this.reportToGuard();
              break;
            case 'town-council':
              this.townCouncil();
              break;
            case 'town-defender':
              this.notice('值守差役', '我们拿铺板堵着巷口，一听见锣就换防。再来一拨，恐怕得把守门的人也叫来。');
              break;
            case 'town-helper':
              this.notice('帮忙的镇民', '能走的去后巷，伤着的往药铺送。我把剩下的布都剪成绷带了。');
              break;
            case 'cellar-hatch':
              if (j.story === 'cellar-dawn') j.story = 'dawn-streets';
              this.enter('town-ruins');
              break;
            case 'cellar-return':
              this.enter('town-cellar', [12, 13]);
              break;
            case 'beast-lookout':
              this.surveyRuins();
              break;
            case 'fireworks-stock':
              this.takeFireworks();
              break;
            case 'fireworks-lure':
              this.lightFireworks();
              break;
            case 'drain-winch':
              this.raiseSluice();
              break;
            case 'drain-exit':
              if (j.story !== 'drain-opened') this.fieldNotice(j.story === 'beast-lured' ? '铁栅卡在槽里。去东边巷尾转动绞盘。' : '要摸到水洞，得先把街上的巨兽引开。');else {
                j.story = 'drain-run';
                this.enter('town-drain');
                this.notice('西墙泄水道', '栅栏在身后砸下。狭窄的石渠涨了水，前面的转角响起一阵抓石头的声音。');
              }
              break;
            case 'canal-guard':
              this.startBattle('drain-ambush', this.patrol);
              break;
            case 'canal-exit':
              if (j.story === 'drain-run') {
                this.startBattle('drain-ambush', this.patrol);
                break;
              }
              j.story = 'waters-rising';
              this.enter('flood-road');
              this.notice('镇外河滩', '几个人从出水口爬上岸，身后还响着裂城兽撞墙的声音。石榴摸清来路，领大家沿旧道往渔灯埠赶。');
              break;
            case 'flood-bank':
              this.floodCrossing();
              break;
            case 'ridge-entry':
              if (j.story === 'waters-rising') this.floodCrossing();else this.enter('serpent-ridge');
              break;
            case 'ridge-return':
              this.enter('flood-road', offset(TOMB_CELLS.ridgeEntry, [0, 1]));
              break;
            case 'serpent-lookout':
              this.watchSerpent();
              break;
            case 'maze-stair':
            case 'ridge-stair':
            case 'ridge-home':
            case 'harbor-ridge':
              this.takeHomePassage(place);
              break;
            case 'grave-drop':
              if (j.story === 'mountain-detour') this.watchSerpent();else if (this.atLeast('tomb-maze')) this.enter('tomb-maze');else this.dropIntoGrave();
              break;
            case 'estate-entry':
              {
                var first = j.story === 'tomb-maze';
                if (first) j.story = 'tomb-estate';
                this.enter('tomb-estate');
                if (first) this.dialogue([{
                  speaker: '墓下府门',
                  text: '石道尽头亮着两盏油灯。门后竟是一座齐整的宅院。檐下衣绳绷得笔直，一名小厮正扫着同一块地。它抬起头，脸上只有几道纸褶。'
                }, this.companionLine('healer', '那些脚步声也是它们的。留心两边厢房，我们从前堂进去看看。')], undefined, '进府查看');
                break;
              }
            case 'maze-return':
              this.enter('tomb-maze', offset(TOMB_CELLS.estateDoor, [-1, 0]));
              break;
            case 'maze-inscription':
              this.notice('石龛题诗', '青蟒盘山守碧川，吾将得道化真仙。');
              break;
            case 'paper-steward-watch':
              this.startBattle('tomb-steward', this.patrol);
              break;
            case 'tomb-portrait':
            case 'tomb-manuscript':
            case 'tomb-furnace':
              this.inspectTombClue(place);
              break;
            case 'grave-record':
              this.readTombRecord();
              break;
            case 'forge':
              this.shop(j.zone === 'town-forge' ? 'town-forge' : 'harbor-forge');
              break;
            case 'tailor':
              this.shop(j.zone === 'town-tailor' ? 'town-tailor' : 'harbor-tailor');
              break;
            case 'jeweler':
              this.shop(j.zone === 'town-jeweler' ? 'town-jeweler' : 'harbor-jeweler');
              break;
            case 'innkeeper':
              if (j.zone === 'inn' || j.zone === 'town-inn') this.lodging();else this.talkResident('innkeeper');
              break;
            case 'physician':
              this.clinic();
              break;
            default:
              if (isResident(place)) this.talkResident(place);
          }
        };
        _proto.askAboutFerry = function askAboutFerry(inquiry) {
          var _this18 = this;
          var answers = {
            aunt: {
              speaker: '柳婶',
              art: 'aunt',
              text: '我在埠头收了半夜网，一直没听见三声桨响。回来的是打鱼的船，没见着你爹。'
            },
            fisher: {
              speaker: '杜叔',
              art: 'fisher',
              text: '昨夜雾太重。我只记得你爹载了几个人出港，后头的事就说不准了。'
            },
            innkeeper: {
              speaker: '段掌柜',
              art: 'innkeeper',
              text: '客舍昨夜一直留着灯，我也没等到摆渡的人。石榴在村东挨家打听，她兴许跟你等的是同一条船。'
            }
          };
          var last = this.journey.inquiries.length + 1 === INQUIRIES.length;
          var lines = [answers[inquiry]];
          if (last) lines.push({
            speaker: '阿澈',
            art: 'ferryman',
            text: '四处都问过了。我打算自己出海找。先去村东问问石榴，看她那边有没有消息。'
          });
          this.dialogue(lines, function () {
            _this18.journey.inquiries.push(inquiry);
            if (last) _this18.setStory('meet');else _this18.save();
            _this18.renderMap();
          }, last ? '去找石榴' : '接着打听');
        };
        _proto.join = function join(role, story) {
          if (this.journey.party.indexOf(role) < 0) this.journey.party.push(role);
          this.setStory(story);
          this.renderMap();
        };
        _proto.findFamily = function findFamily() {
          var _this19 = this;
          this.dialogue([{
            speaker: '阿爹',
            art: 'boatfather',
            text: '阿澈？你怎么找来了！怪物撞坏了船，我们只好进洞躲。里面还有几位船客。'
          }, {
            speaker: '石榴哥哥',
            art: 'brother',
            text: '我的腿使不上劲。叔叔守着我们，一夜没合眼。石榴，你没事就好。'
          }, {
            speaker: '阿澈',
            art: 'ferryman',
            text: '趁潮还低，能走的扶着伤员沿岩脊下去。我和石榴用小船分批把大家接回村。'
          }], function () {
            _this19.setStory('return');
            _this19.renderMap();
          }, '护送家人');
        };
        _proto.doctorAtHome = function doctorAtHome() {
          var _this20 = this;
          this.dialogue([{
            speaker: '陆小满',
            art: 'healer',
            text: '把我爹放在榻上。我去拿药。阿澈，劳你帮我端一盆热水。'
          }, {
            speaker: '回春医馆 · 入夜',
            text: '小满忙了很久。屋里的水凉了又换，陆郎中始终没有醒来。临近天明，她把父亲的药箱擦净，扣好铜扣。'
          }, {
            speaker: '陆小满',
            art: 'healer',
            text: '谢谢你们把爹带回来。我想找出害死他的东西从哪儿来，也想替他报仇。你们不是要去镇上么？带我一道吧，路上谁受了伤，我也能照看。'
          }], function () {
            return _this20.join('healer', 'town');
          }, '和陆小满同行');
        };
        _proto.shrineRest = function shrineRest() {
          var _this21 = this;
          if (this.journey.story !== 'nightfall') return;
          this.dialogue([{
            speaker: '石榴',
            art: 'guard',
            text: '屋顶漏雨，神龛后头倒还干。小满，你先歇着，我守上半夜。'
          }, {
            speaker: '陆小满',
            art: 'healer',
            text: '我先给你们换药。火烧小些。外头一有响动，就把彼此叫醒。'
          }, {
            speaker: '北坡破庙 · 深夜',
            text: '众人靠着墙轮流合眼。风把破幡吹得啪啪响，林子里的叫声到后半夜才渐渐停了。'
          }], function () {
            _this21.restLivingParty();
            _this21.setStory('dawn');
            _this21.renderMap();
            _this21.notice('北坡破庙 · 天亮', '三人收拾行囊，循着官道赶路。临川就在坡下，镇门方向却传来了急锣。');
          }, '歇到天亮');
        };
        _proto.reportToGuard = function reportToGuard() {
          var _this22 = this;
          if (this.journey.story !== 'arrived') return;
          this.dialogue([{
            speaker: '阿澈',
            art: 'ferryman',
            text: '海上、石桥、渔灯埠，全都见着了怪物。我们是来报官的。能不能先派人往村里去？'
          }, {
            speaker: '镇口差役',
            art: 'yamen-runner',
            text: '天没亮，县老爷说要去府城上报。我亲眼看见第二辆车坐的是他一家，后头还捆着箱笼。北门一开，他们就走了。'
          }, {
            speaker: '镇口差役',
            art: 'yamen-runner',
            text: '衙门只剩我们几个本地差役。街坊搬柜子堵巷，药铺的人在裹伤。你们刚才拦住一拨，我们才腾出手把门闩抬起来。'
          }, {
            speaker: '陆小满',
            art: 'healer',
            text: '连镇里都这样……渔灯埠还不知道外头出了多少事。阿澈，我们得回去看看。'
          }], function () {
            _this22.setStory('reported');
            _this22.renderMap();
          });
        };
        _proto.townCouncil = function townCouncil() {
          var _this23 = this;
          if (this.journey.story !== 'reported') return;
          this.dialogue([{
            speaker: '石榴',
            art: 'guard',
            text: '回去吧。村里要是也守不住，至少我们认得哪条坡路能带人走。'
          }, {
            speaker: '长街周掌柜',
            art: 'innkeeper',
            text: '三位在南门和怪物拼命，镇上的人都看见了。衙门没人做主，我们凑了二百四十文，还能腾出几袋米。你们肯留一晚，帮我们护住街上的人吗？'
          }, {
            speaker: '阿澈',
            art: 'ferryman',
            text: '我也想帮。可我爹和渔灯埠的人还在等消息。要不先托人回村捎话，我们——'
          }, {
            speaker: '临川 · 南门',
            text: '城楼上的锣声猛地断了。地下一震，砖瓦从众人头顶落下来。差役在墙上大喊：退后，门楼要塌了！'
          }], function () {
            _this23.setStory('breach');
            _this23.renderMap();
            var v = _this23.view;
            var dust = v.cover(v.effects, '门楼扬尘', new Color(166, 103, 61, 106));
            tween(dust.addComponent(UIOpacity)).to(.62, {
              opacity: 0
            }).call(function () {
              return dust.destroy();
            }).start();
            _this23.fieldNotice('南门已破。去南街挡住巨兽！');
          }, '赶去南街');
        };
        _proto.companionLine = function companionLine(role, text) {
          var _this$journey$vitals$2;
          var speaker = this.journey.party.indexOf(role) >= 0 && ((_this$journey$vitals$2 = this.journey.vitals[role]) == null ? void 0 : _this$journey$vitals$2.hp) !== 0 ? role : 'ferryman';
          return {
            speaker: VOCATIONS[speaker].name,
            art: speaker,
            text: text
          };
        };
        _proto.wakeInCellar = function wakeInCellar() {
          var _vitals$healer,
            _this24 = this;
          var _this$journey4 = this.journey,
            party = _this$journey4.party,
            vitals = _this$journey4.vitals,
            equipment = _this$journey4.equipment,
            jobs = _this$journey4.jobs;
          for (var _iterator8 = _createForOfIteratorHelperLoose(party), _step8; !(_step8 = _iterator8()).done;) {
            var _role3 = _step8.value;
            var current = vitals[_role3];
            if (!current || current.hp === 0) continue;
            var _unit = partyMember(_role3, this.roleLevel(_role3), equipment[_role3], current, jobs[_role3]);
            vitals[_role3] = {
              hp: Math.max(_unit.hp, Math.ceil(_unit.maxHp * .7)),
              mp: Math.max(_unit.mp, Math.ceil(_unit.maxMp * .75))
            };
          }
          var healer = party.indexOf('healer') >= 0 && ((_vitals$healer = vitals.healer) == null ? void 0 : _vitals$healer.hp) !== 0;
          this.dialogue([{
            speaker: '临川地窖 · 午后',
            mood: 'cellar',
            text: '阿澈醒来时，头顶只透下一线日光。几个人挤在酒坛和柴垛之间。外头又有房梁倒了，灰从盖板边往下落。'
          }, healer ? {
            speaker: '陆小满',
            art: 'healer',
            text: '别一下坐起来。药铺后院有个地窖，大家把你拖下来的。喝口水，看看我伸了几根指头。'
          } : {
            speaker: '阿澈',
            art: 'ferryman',
            text: '头还是晕……多亏你们把我拖下来。外头这动静，咱们先等等。'
          }, {
            speaker: '临川地窖 · 入夜',
            mood: 'night',
            text: '盖板下的光没了。石阶上传来一阵沉重的脚步声，有人伸手捂住了嘴。再后来，连狗叫声也听不见了。'
          }, {
            speaker: '临川地窖 · 黎明',
            mood: 'ash-dawn',
            text: '又一线灰白映进来。外头没有喊声，只有断旗拍在墙上。阿澈扶着梯子站起来，轻轻抬起盖板。'
          }], function () {
            _this24.setStory('cellar-dawn');
            _this24.renderMap();
          }, '上梯看看');
        };
        _proto.surveyRuins = function surveyRuins() {
          var _this25 = this;
          this.dialogue([{
            speaker: '临川 · 黎明',
            focus: offset(foot(TOMB_CELLS.beast), [-85, 18]),
            text: '街面上横着几具尸身。小满认出了昨天替伤员剪布的那件外衣。更远处，裂城兽伏在塌了一半的门楼边，起伏的脊背比铺子的屋檐还高。'
          }, {
            speaker: '阿澈',
            art: 'ferryman',
            text: '南门堵死了。绕去西墙下，有个泄水洞，也许能钻出去。可它离那儿太近，一抬头就能瞧见咱们。'
          }, this.companionLine('guard', '东街有家陈记烟花铺。拿些干烟花把它引过去，咱们趁机往西。水洞上有铁栅，我在西墙巷尾见过升栅的绞盘。')], function () {
            _this25.setStory('find-fireworks');
            _this25.renderMap();
          }, '去烟花铺');
        };
        _proto.takeFireworks = function takeFireworks() {
          var _this26 = this;
          if (this.journey.story !== 'find-fireworks') {
            this.fieldNotice('柜里束着成捆的纸筒。先去看看街上的动静。');
            return;
          }
          this.dialogue([{
            speaker: '陈记烟花铺',
            text: '柜台歪倒下来，底下压着一捆没拆封的烟花。借着窗光，阿澈看见封纸还是干的。'
          }, this.companionLine('guard', '就这捆。东街拐角有断墙，先在那里点。街上还有怪物在转，走的时候离废瓦堆远些。')], function () {
            _this26.setStory('lure-beast');
            _this26.renderMap();
          }, '带走烟花');
        };
        _proto.lightFireworks = function lightFireworks() {
          var _this27 = this;
          var beast = this.view.mapActors.getChildByName('siege-beast');
          this.dialogue([{
            speaker: '阿澈',
            art: 'ferryman',
            text: '我去点。你们先退到墙后，别踩地上的瓦片。'
          }], function () {
            _this27.modal = true;
            _this27.view.setExplorationInput(false);
            var v = _this27.view;
            var _foot9 = foot(TOMB_CELLS.lure),
              x = _foot9[0],
              y = _foot9[1];
            var launcher = v.figure(v.mapEffects, 'firework-rack', [x - 22, y], 44);
            var _loop3 = function _loop3(burst) {
              _this27.scheduleOnce(function () {
                var spark = v.node(v.mapEffects, '烟花', x + (burst % 2 ? -49 : 45), y - 80 - burst % 3 * 26);
                var g = spark.addComponent(Graphics);
                g.strokeColor = burst % 2 ? new Color(255, 171, 131) : new Color(255, 220, 127);
                g.lineWidth = 3;
                for (var ray = 0; ray < 13; ray++) {
                  var angle = ray * Math.PI * 2 / 13;
                  var r = 30 + ray % 3 * 9;
                  var dx = Math.cos(angle),
                    dy = Math.sin(angle);
                  g.moveTo(dx * 7, dy * 7);
                  g.lineTo(dx * r, dy * r);
                }
                g.stroke();
                spark.setScale(.18, .18);
                tween(spark).to(.56, {
                  scale: new Vec3(1.35, 1.35, 1)
                }, {
                  easing: 'quadOut'
                }).start();
                tween(spark.addComponent(UIOpacity)).delay(.12).to(.50, {
                  opacity: 0
                }).call(function () {
                  return spark.destroy();
                }).start();
              }, burst * .22);
            };
            for (var burst = 0; burst < 4; burst++) {
              _loop3(burst);
            }
            if (beast != null && beast.isValid) {
              Tween.stopAllByTarget(beast);
              var start = beast.position.clone();
              tween(beast).delay(.20).to(.25, {
                angle: 0,
                position: new Vec3(start.x, start.y + 14, start.z)
              }).to(.82, {
                position: new Vec3(start.x + 525, start.y + 105, start.z)
              }, {
                easing: 'quadIn'
              }).start();
            }
            _this27.scheduleOnce(function () {
              launcher.destroy();
              _this27.setStory('beast-lured');
              _this27.renderMap();
              _this27.notice('东街 · 连响', '裂城兽撞进东边的火光，立刻又掉过头来。往西，贴着断墙拐过去！被它追上就退回烟花铺外的掩体。');
            }, 1.45);
          }, '点燃烟花');
        };
        _proto.caughtByBeast = function caughtByBeast() {
          var injured = 0;
          for (var _iterator9 = _createForOfIteratorHelperLoose(this.journey.party), _step9; !(_step9 = _iterator9()).done;) {
            var _role4 = _step9.value;
            var _unit2 = this.member(_role4);
            if (_unit2.hp <= 1) continue;
            this.journey.vitals[_role4] = {
              hp: Math.max(1, _unit2.hp - Math.ceil(_unit2.maxHp * .12)),
              mp: _unit2.mp
            };
            injured++;
          }
          this.enter('town-ruins', TOMB_CELLS.ruinCover);
          this.notice('裂城兽截住了去路', injured ? '蹄子扫过断墙。几人被飞石打伤，退回了烟花铺外的掩体。等它经过路口，再从南边的小巷绕。' : '蹄子扫过断墙。几人扑回烟花铺外的掩体。等它经过路口，再从南边的小巷绕。');
        };
        _proto.raiseSluice = function raiseSluice() {
          var _this28 = this;
          if (this.atLeast('drain-opened')) {
            this.fieldNotice('绞索卡进了铁扣，西墙的栅门还开着。');
            return;
          }
          if (this.journey.story !== 'beast-lured') {
            this.fieldNotice('绞盘响一声就会惊醒巨兽。得先引开它。');
            return;
          }
          this.dialogue([{
            speaker: '西墙 · 绞盘',
            text: '铁链锈得发死。两个人合力往下压，栅栏才一截截抬起来。裂城兽听见铁链声，又朝这边转来。'
          }], function () {
            _this28.setStory('drain-opened');
            _this28.renderMap();
            _this28.fieldNotice('栅门已开，沿巷子往西钻进水道。');
          }, '卡住铁链');
        };
        _proto.floodCrossing = function floodCrossing() {
          var _this29 = this;
          this.dialogue([{
            speaker: '回村旧道',
            text: '水声越过林子一下压了过来。山洪卷着木头撞上旧桥，桥面转眼就被掀走。阿澈踩空，石榴扯住他的胳膊，把他拖上高岸。'
          }, this.companionLine('healer', '别再下去。就算等水退，桥也没了。我陪爹走过一截山里的采药路，沿这边往上，兴许能从岭另一头回村。')], function () {
            _this29.setStory('mountain-detour');
            _this29.renderMap();
          }, '绕山道');
        };
        _proto.watchSerpent = function watchSerpent() {
          var _this30 = this;
          this.introBoss('cloud-python', function () {
            return _this30.dialogue([{
              speaker: '回雁岭 · 云崖',
              focus: offset(foot(TOMB_CELLS.python), [-55, -101]),
              text: '一条巨蟒在云雾里翻转，盘起的身躯竟悬在岩壁上方。它每转一次头，风就把水汽推向山谷。洪水正从它身下那道沟里奔出去。'
            }, {
              speaker: '阿澈',
              art: 'ferryman',
              text: '这雾都往同一个地方卷。顺着背风的岩壁摸近一点，也许能看清它守着什么。'
            }], function () {
              _this30.setStory('serpent-sighted');
              _this30.renderMap();
            }, '靠近看看');
          });
        };
        _proto.dropIntoGrave = function dropIntoGrave() {
          var _this31 = this;
          this.dialogue([{
            speaker: '山脊深处',
            text: '风眼里只剩一座旧坟，碑倒在草里，石封从正中裂开。阿澈刚探头往里望，头顶的风忽然停了。巨蟒低下头，沿崖壁嗅过来。'
          }, {
            speaker: '阿澈',
            art: 'ferryman',
            text: '它觉出来了。后面的路太远，先跳进裂口！抓住我，下面有石阶。'
          }], function () {
            _this31.journey.story = 'tomb-maze';
            _this31.enter('tomb-maze');
            _this31.notice('坟下石道', '几人往下滑了好长一截才站稳。来时的裂口只剩一道细光。前面明明是石壁，隔着几重墙却传来了扫地声。');
          }, '跳入坟冢');
        };
        _proto.inspectTombClue = function inspectTombClue(id) {
          var _this32 = this;
          var lines = {
            'tomb-portrait': [{
              speaker: '前堂 · 旧像',
              text: '画上道人的袖口盘着一条青蟒。画轴背后题着「沈伏川，回雁岭治水人」。蟒的眉上有一道白纹，和云崖那只一模一样。'
            }, this.companionLine('guard', '连蛇都认得出来。这画至少画了好几代人那么久。岭上的蟒还活着，画主却没在这里。')],
            'tomb-manuscript': [{
              speaker: '西厢 · 手稿',
              text: '纸页写着哪年山洪从哪道沟泄走，也画了石迷宫和府门。越往后，看记水势的字越少，满页都是教青蟒聚云、守墓的口诀和批注。'
            }, this.companionLine('healer', '图上镇西的河道也在。他活着时让蟒分水，到末了只教它守住墓口。山下有没有人，它已经管不着了。')],
            'tomb-furnace': [{
              speaker: '东厢 · 丹炉',
              text: '火口用铜钉封住，炉边的竹签写着「归身第三炉」。落灰里有半截烧焦的纸手，像那些扫地、看门的纸仆。'
            }, this.companionLine('healer', '炉里的火早熄了。他拿纸人试过把气留在死物里。可炼出会走的纸仆，和把死去的人叫回来，是两回事。')]
          };
          this.dialogue(lines[id], function () {
            if (_this32.journey.lore.indexOf(id) < 0) _this32.journey.lore.push(id);
            _this32.save();
            _this32.renderMap();
          }, '记下线索');
        };
        _proto.readTombRecord = function readTombRecord() {
          var _this33 = this;
          if (this.atLeast('tomb-revelation')) {
            this.notice('后罩楼 · 手记', '末页在预定醒来的日期戛然而止。墨旁还压着一片干透的蟒鳞。');
            return;
          }
          var missing = TOMB_LORE.filter(function (id) {
            return _this33.journey.lore.indexOf(id) < 0;
          });
          if (missing.length) {
            this.notice('后罩楼 · 手记', "\u5C01\u76AE\u91CC\u5939\u7740\u4E00\u5F20\u5E9C\u90B8\u56FE\uFF0C\u5708\u8D77\u4E86" + missing.map(function (id) {
              return LORE_NAMES[id];
            }).join('、') + "\u3002\u5355\u9760\u8FD9\u672C\u6B8B\u5377\uFF0C\u8FD8\u62FC\u4E0D\u51FA\u5893\u4E3B\u4E3A\u4EC0\u4E48\u8981\u628A\u6574\u5EA7\u5E9C\u90B8\u7559\u5728\u5730\u4E0B\u3002");
            return;
          }
          this.dialogue([{
            speaker: '后罩楼',
            text: '罗帐里只余一副枯骨，膝上压着一本手记。前几页记着开山、筑墓和安置纸仆，连院里的水井、灶间和马棚都写得清清楚楚。'
          }, {
            speaker: '手记 · 末页',
            text: '「气散则身死。我已留一缕真气在脊骨中，待第七个甲子再归此身。蟒守山口，纸仆照旧洒扫。待我开眼，自可拔宅登仙。」'
          }, this.companionLine('healer', '沈伏川是个练气士。前堂挂他的像，手稿记着他教蟒守墓，丹炉留下了他试过的法子。现在只剩下这副骨头，原定醒来的那一页一字都没有。'), {
            speaker: '阿澈',
            art: 'ferryman',
            text: '怪物才出现在海里和田里，这些纸人却在山底走了不知多少年。世上也许还有别的练气士。把手记带上，回村再细看。'
          }, this.companionLine('guard', '夹页画着出山的路。迷宫西侧石阶旁有个暗闩，推开就能上到山脊。从那里往东，绕到巨蟒背风处，沿着旧石垒就能回渔灯埠。')], function () {
            _this33.setStory('tomb-revelation');
            _this33.renderMap();
          }, '收好手记');
        };
        _proto.takeHomePassage = function takeHomePassage(place) {
          var _HOME_PASSAGES$place = HOME_PASSAGES[place],
            zone = _HOME_PASSAGES$place.zone,
            spawn = _HOME_PASSAGES$place.spawn,
            locked = _HOME_PASSAGES$place.locked;
          if (!this.atLeast('tomb-revelation')) {
            this.fieldNotice(locked);
            return;
          }
          var leavingTomb = place === 'maze-stair' && this.journey.story === 'tomb-revelation';
          var returningHome = place === 'ridge-home' && !this.atLeast('harbor-returned');
          if (leavingTomb) this.journey.story = 'ridge-homeward';
          if (returningHome) this.journey.story = 'harbor-returned';
          this.enter(zone, spawn);
          if (leavingTomb) {
            this.dialogue([this.companionLine('guard', '暗闩推开了。山风从南面吹来，巨蟒还伏在坟边。咱们贴外侧岩壁往东走，到了石垒再下坡。')], undefined, '绕行下山');
          } else if (returningHome) {
            this.dialogue([{
              speaker: '渔灯埠 · 村西',
              text: '顺着石垒走出山林，阿澈先听到了熟悉的潮声。村西的巷口添了几盏灯，街坊正合力把晒网架搬到路边。'
            }, {
              speaker: '阿澈',
              art: 'ferryman',
              text: '总算回来了。先让家里知道我们平安，再把镇上和山里的事说给大家听。'
            }], undefined, '进村');
          }
        };
        _proto.notice = function notice(speaker, text) {
          this.dialogue([{
            speaker: speaker,
            text: text
          }]);
        };
        _proto.clearFieldNotice = function clearFieldNotice() {
          var _this$fieldNoticeNode;
          (_this$fieldNoticeNode = this.fieldNoticeNode) == null || _this$fieldNoticeNode.destroy();
          this.fieldNoticeNode = undefined;
        };
        _proto.fieldNotice = function fieldNotice(text) {
          var _this34 = this;
          this.clearFieldNotice();
          var v = this.view;
          var node = v.anchoredLayer('路况提示', 'top', v.effects);
          this.fieldNoticeNode = node;
          v.box(node, '提示底', 244, 24, 792, 70, COLOR.panel, COLOR.edge, 12);
          v.text(node, text, 260, 25, 760, 68, 22, COLOR.paper, true, true);
          this.scheduleOnce(function () {
            if (_this34.fieldNoticeNode === node) _this34.clearFieldNotice();
          }, 3);
        };
        _proto.lodging = function lodging(feedback) {
          var _this35 = this;
          if (feedback === void 0) {
            feedback = '';
          }
          this.modal = true;
          this.stopWalking();
          var j = this.journey;
          var fee = j.zone === 'town-inn' ? 13 : 7;
          var tired = j.party.some(function (role) {
            var unit = _this35.member(role);
            return unit.hp > 0 && (unit.hp < unit.maxHp || unit.mp < unit.maxMp);
          });
          var v = this.view;
          var layer = v.shade();
          v.box(layer, '住宿', 290, 143, 700, 434, COLOR.panel, COLOR.edge, 16);
          v.text(layer, this.zone.name, 329, 175, 420, 57, 39, COLOR.gold).isBold = true;
          v.text(layer, "\u94DC\u94B1 " + j.coins + " \u6587", 747, 180, 200, 52, 26, COLOR.mint, true);
          v.text(layer, '住一晚可回满存活队员的气血和气力。阵亡队员请送医馆。', 329, 258, 614, 80, 25, COLOR.paper, false, true);
          v.text(layer, feedback || (!tired ? '大家精力充足。' : j.coins < fee ? '铜钱不足。' : ''), 329, 351, 614, 49, 24, COLOR.mint);
          v.button(layer, "\u4F4F\u5BBF \xB7 " + fee + " \u6587", 330, 457, 273, 61, function () {
            j.coins -= fee;
            _this35.restLivingParty();
            _this35.save();
            _this35.lodging('住了一晚，大家恢复了精神。');
          }, true, tired && j.coins >= fee, 26);
          v.button(layer, '离开', 712, 457, 226, 61, function () {
            return _this35.close();
          });
        };
        _proto.clinic = function clinic(feedback) {
          var _this36 = this;
          if (feedback === void 0) {
            feedback = '';
          }
          this.modal = true;
          this.stopWalking();
          var v = this.view;
          var layer = v.shade();
          v.box(layer, this.zone.name, 286, 99, 708, 522, COLOR.panel, COLOR.edge, 18);
          v.text(layer, this.zone.name, 321, 125, 539, 59, 41, COLOR.gold).isBold = true;
          var fallen = [].concat(this.fallenParty);
          v.text(layer, fallen.length ? '医馆可复活阵亡队员，苏醒时恢复一半气血和气力。' : '同行的人都还平安，也可在药柜添些补给。', 321, 196, 638, 60, 23, COLOR.paper, false, true);
          fallen.forEach(function (role, index) {
            var unit = _this36.member(role);
            var y = 268 + index * 59;
            v.text(layer, unit.name + " \xB7 \u9635\u4EA1", 325, y, 330, 49, 25, COLOR.red);
            v.button(layer, '复活', 730, y, 193, 49, function () {
              unit.hp = Math.ceil(unit.maxHp / 2);
              unit.mp = Math.ceil(unit.maxMp / 2);
              _this36.storeVitals(unit);
              _this36.save();
              _this36.renderMap();
              _this36.clinic(unit.name + "\u5DF2\u7ECF\u82CF\u9192\u3002");
            }, true, true, 23);
          });
          if (feedback) v.text(layer, feedback, 322, 497, 420, 35, 22, COLOR.mint);
          v.button(layer, '买卖药品', 324, 535, 194, 50, function () {
            return _this36.shop('clinic');
          });
          v.button(layer, '离开诊席', 744, 535, 180, 50, function () {
            return _this36.close();
          }, false, fallen.length < this.journey.party.length);
        };
        _proto.talkResident = function talkResident(id, after, end) {
          if (end === void 0) {
            end = '继续';
          }
          var person = RESIDENTS[id];
          var last = this.lastSpeech.get(id);
          var n = person.lines.length;
          var index = last === undefined || n === 1 ? Math.floor(Math.random() * n) : (last + 1 + Math.floor(Math.random() * (n - 1))) % n;
          this.lastSpeech.set(id, index);
          this.dialogue([{
            speaker: person.name,
            art: id,
            text: person.lines[index]
          }], after, end);
        };
        _proto.openChest = function openChest(id) {
          var name = this.places.find(function (place) {
            return place.id === id;
          }).label;
          if (this.journey.opened.indexOf(id) >= 0) {
            this.notice(name, '木箱已经空了。');
            return;
          }
          var loot = CHESTS[id];
          this.journey.opened.push(id);
          var items = this.receiveLoot(loot);
          this.save();
          this.renderMap();
          var found = id === 'county-forgotten-cache' ? '箱盖还半敞着，应该是匆忙之间留下的。' : '';
          this.notice(name, "\u6253\u5F00\u6728\u7BB1\uFF0C\u627E\u5230\u4E86" + items.join('、') + "\u3002" + found);
        };
        _proto.receiveLoot = function receiveLoot(loot) {
          var _this37 = this;
          var items = Object.keys(loot).map(function (id) {
            var _this37$journey$stock;
            var count = loot[id];
            if (id === 'coins') {
              _this37.journey.coins += count;
              return "\u94DC\u94B1 " + count + " \u6587";
            }
            if (isSupply(id)) {
              _this37.journey[id] += count;
              return SUPPLIES[id].name + " \xD7" + count;
            }
            _this37.journey.stock[id] = ((_this37$journey$stock = _this37.journey.stock[id]) != null ? _this37$journey$stock : 0) + count;
            return GEAR[id].name + " \xD7" + count;
          });
          return items;
        };
        _proto.goodsDetail = function goodsDetail(id) {
          if (isSupply(id)) {
            var item = SUPPLIES[id];
            return [item.name, "\u63A2\u7D22\u548C\u6218\u6597\u4E2D\u5747\u53EF\u6062\u590D " + item.amount + " \u70B9" + VITAL_NAMES[item.vital] + "\u3002"];
          }
          return [GEAR[id].name, "\u88C5\u7B49 " + GEAR[id].rank + "\u3000" + gearStats(id)];
        };
        _proto.equippedCount = function equippedCount(id) {
          var _this38 = this;
          var slot = GEAR[id].slot;
          return this.journey.party.filter(function (role) {
            var _this38$journey$equip;
            return ((_this38$journey$equip = _this38.journey.equipment[role]) == null ? void 0 : _this38$journey$equip[slot]) === id;
          }).length;
        };
        _proto.shop = function shop(store, selling, page) {
          var _this39 = this;
          if (selling === void 0) {
            selling = false;
          }
          if (page === void 0) {
            page = 0;
          }
          this.modal = true;
          var j = this.journey;
          var v = this.view;
          var layer = v.shade();
          var catalog = STORES[store];
          var goods = selling && catalog.slot ? GEAR_IDS.filter(function (id) {
            var _j$stock$id;
            return GEAR[id].slot === catalog.slot && ((_j$stock$id = j.stock[id]) != null ? _j$stock$id : 0) > 0;
          }) : catalog.goods;
          var rows = 4;
          var pages = Math.max(1, Math.ceil(goods.length / rows));
          page = Math.min(page, pages - 1);
          v.box(layer, catalog.name, 220, 77, 840, 566, COLOR.panel, COLOR.edge, 18);
          v.text(layer, catalog.name, 257, 107, 435, 59, 42, COLOR.gold).isBold = true;
          v.text(layer, "\u94DC\u94B1 " + j.coins + " \u6587", 768, 109, 249, 54, 27, COLOR.mint, true);
          v.button(layer, '买入', 259, 180, 158, 53, function () {
            return _this39.shop(store);
          }, !selling);
          v.button(layer, '卖出', 432, 180, 158, 53, function () {
            return _this39.shop(store, true);
          }, selling);
          if (!goods.length) v.text(layer, '没有可交给这家店的装备。', 273, 275, 668, 49, 24, COLOR.muted);
          goods.slice(page * rows, (page + 1) * rows).forEach(function (id, index) {
            var _j$stock$id2;
            var _this39$goodsDetail = _this39.goodsDetail(id),
              name = _this39$goodsDetail[0],
              description = _this39$goodsDetail[1];
            var count = isSupply(id) ? j[id] : (_j$stock$id2 = j.stock[id]) != null ? _j$stock$id2 : 0;
            var equipped = isSupply(id) ? 0 : _this39.equippedCount(id);
            var rate = isSupply(id) ? SUPPLY_PRICES[id] : GEAR[id].price;
            var price = selling ? Math.floor(rate / 2) : rate;
            var available = selling ? count > equipped : j.coins >= price;
            var label = selling && count > 0 && count === equipped ? '先卸下' : price + " \u6587\u3000" + (selling ? '卖出' : '买入');
            var y = 245 + index * 78;
            v.box(layer, name, 255, y, 770, 69, COLOR.card, undefined, 8);
            v.text(layer, name + "\u3000\xD7" + count + (equipped ? "\u3000\u5DF2\u88C5\u5907 " + equipped : ''), 272, y + 3, 490, 31, 24, COLOR.gold).isBold = true;
            v.text(layer, description, 272, y + 36, 528, 27, 19, COLOR.paper);
            v.button(layer, label, 823, y + 10, 178, 49, function () {
              var change = selling ? -1 : 1;
              j.coins -= change * price;
              if (isSupply(id)) j[id] += change;else j.stock[id] = count + change;
              _this39.save();
              _this39.shop(store, selling, page);
            }, false, available, 21);
          });
          this.pageControls(layer, page, pages, 554, 572, function (next) {
            return _this39.shop(store, selling, next);
          });
          if (pages > 1) v.text(layer, page + 1 + " / " + pages, 568, 572, 110, 50, 20, COLOR.muted, true);
          v.button(layer, '离开', 838, 572, 175, 50, function () {
            if (store === 'clinic') _this39.clinic();else _this39.close();
          }, true, true, 22);
        };
        _proto.openMenu = function openMenu() {
          var _this40 = this;
          if (this.saveLocked || this.title) return;
          this.stopWalking();
          this.modal = true;
          var v = this.view;
          var layer = v.shade();
          v.box(layer, '菜单', 258, 120, 764, 433, COLOR.panel, COLOR.edge, 18);
          v.text(layer, '菜单', 296, 152, 460, 58, 44, COLOR.gold).isBold = true;
          v.text(layer, this.zone.name, 706, 165, 278, 48, 25, COLOR.mint, true);
          var options = [['道具', function () {
            return _this40.itemsMenu();
          }], ['装备', function () {
            return _this40.equipmentMenu();
          }], ['技能', function () {
            return _this40.skillsMenu();
          }], ['队伍', function () {
            return _this40.partyMenu();
          }], ['属性', function () {
            return _this40.attributesMenu();
          }], ['行记', function () {
            return _this40.journalMenu();
          }], ['存档', function () {
            return _this40.saveSlots('save');
          }], ['读档', function () {
            return _this40.saveSlots('load');
          }]];
          options.forEach(function (_ref8, index) {
            var label = _ref8[0],
              action = _ref8[1];
            return v.button(layer, label, 296 + 232 * (index % 3), 244 + 96 * Math.floor(index / 3), 222, 77, action, false, true, 29);
          });
          v.button(layer, '继续探索', 760, 436, 222, 77, function () {
            return _this40.close();
          }, true, true, 28);
        };
        _proto.menuPanel = function menuPanel(title, back, backLabel, height) {
          var _this41 = this;
          if (back === void 0) {
            back = function back() {
              return _this41.openMenu();
            };
          }
          if (backLabel === void 0) {
            backLabel = '返回菜单';
          }
          if (height === void 0) {
            height = 564;
          }
          var v = this.view;
          var layer = v.shade();
          v.box(layer, title, 226, 78, 828, height, COLOR.panel, COLOR.edge, 18);
          v.text(layer, title, 266, 103, 548, 57, 40, COLOR.gold).isBold = true;
          v.button(layer, backLabel, 848, 106, 166, 55, back);
          return layer;
        };
        _proto.saveSlots = function saveSlots(mode, feedback) {
          var _this42 = this;
          if (feedback === void 0) {
            feedback = '';
          }
          var writing = mode === 'save';
          if (this.saveLocked || writing && this.title) return;
          this.stopWalking();
          this.modal = true;
          var v = this.view;
          var layer = this.menuPanel(writing ? '手动存档' : '读取存档', function () {
            return _this42.title ? _this42.showTitle() : _this42.openMenu();
          }, this.title ? '返回标题' : '返回菜单');
          var _loop4 = function _loop4() {
            var _saved$journey$experi;
            var _step10$value = _step10.value,
              index = _step10$value[0],
              slot = _step10$value[1];
            var saved = _this42.readManualSlot(slot);
            var y = 186 + index * 113;
            v.box(layer, "\u5B58\u6863 " + slot, 266, y, 748, 100, COLOR.card, undefined, 10);
            v.text(layer, "\u5B58\u6863 " + slot, 286, y + 8, 500, 40, 25, COLOR.gold).isBold = true;
            var detail = saved ? ZONES[saved.journey.zone].name + "\u3000\u963F\u6F88 Lv." + levelFor((_saved$journey$experi = saved.journey.experienceByRole.ferryman) != null ? _saved$journey$experi : 0) + "\u3000" + new Date(saved.savedAt).toLocaleString('zh-CN', {
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              hour12: false
            }) : '空档';
            v.text(layer, detail, 286, y + 48, 540, 39, 22, COLOR.paper);
            v.button(layer, writing ? '保存' : '读取', 844, y + 22, 148, 55, function () {
              return _this42.useSaveSlot(mode, slot);
            }, true, writing || !!saved, 23);
          };
          for (var _iterator10 = _createForOfIteratorHelperLoose(MANUAL_SLOTS.entries()), _step10; !(_step10 = _iterator10()).done;) {
            _loop4();
          }
          if (feedback) v.text(layer, feedback, 274, 542, 727, 48, 23, COLOR.mint);
        };
        _proto.useSaveSlot = function useSaveSlot(mode, slot) {
          var _this43 = this;
          if (this.saveLocked || mode === 'save' && this.title) return;
          var saved = this.readManualSlot(slot);
          var back = function back() {
            return _this43.saveSlots(mode);
          };
          if (mode === 'load') {
            if (!saved) return;
            var load = function load() {
              return _this43.resumeJourney(saved.journey);
            };
            if (this.title) load();else this.dialogue([{
              speaker: "\u8BFB\u53D6\u5B58\u6863 " + slot,
              text: '读取后会回到这份存档里的地点和进度。'
            }], load, '读取', back);
            return;
          }
          var write = function write() {
            if (_this43.saveLocked) return;
            var record = {
              savedAt: Date.now(),
              journey: _extends({}, _this43.journey, {
                checkpoint: _this43.point
              })
            };
            try {
              sys.localStorage.setItem(manualKey(slot), JSON.stringify(record));
            } catch (_unused4) {
              _this43.saveSlots('save', '无法写入存档。请检查浏览器的存储设置。');
              return;
            }
            _this43.saveSlots('save', "\u5DF2\u4FDD\u5B58\u5230\u5B58\u6863 " + slot + "\u3002");
          };
          if (saved) this.dialogue([{
            speaker: "\u8986\u76D6\u5B58\u6863 " + slot,
            text: '保存会替换这个位置里的旧存档。'
          }], write, '覆盖', back);else write();
        };
        _proto.member = function member(role) {
          var j = this.journey;
          return partyMember(role, this.roleLevel(role), j.equipment[role], j.vitals[role], j.jobs[role]);
        };
        _proto.roleLevel = function roleLevel(role) {
          var _this$journey$experie;
          return levelFor((_this$journey$experie = this.journey.experienceByRole[role]) != null ? _this$journey$experie : 0);
        };
        _proto.storeVitals = function storeVitals(unit) {
          this.journey.vitals[unit.art] = {
            hp: unit.hp,
            mp: unit.mp
          };
        };
        _proto.memberTabs = function memberTabs(layer, role, select) {
          var _this44 = this;
          this.journey.party.forEach(function (member, index) {
            return _this44.view.button(layer, VOCATIONS[member].name, 266 + 188 * index, 178, 178, 55, function () {
              return select(member);
            }, member === role);
          });
        };
        _proto.recoveryTargets = function recoveryTargets(layer, vital, enabled, action) {
          var _this45 = this;
          var v = this.view;
          this.journey.party.forEach(function (role, index) {
            var unit = _this45.member(role);
            var max = vitalMaximum(unit, vital);
            var y = 327 + index * 55;
            v.text(layer, unit.name, 280, y, 210, 43, 24);
            v.text(layer, unit.hp <= 0 ? '阵亡' : VITAL_NAMES[vital] + " " + unit[vital] + " / " + max, 535, y, 220, 43, 22, unit.hp <= 0 ? COLOR.red : COLOR.muted);
            v.button(layer, '使用', 840, y, 153, 43, function () {
              return action(unit);
            }, false, enabled && unit.hp > 0 && unit[vital] < max, 21);
          });
        };
        _proto.itemsMenu = function itemsMenu(item, feedback) {
          var _this46 = this;
          if (item === void 0) {
            item = 'herbs';
          }
          if (feedback === void 0) {
            feedback = '';
          }
          var j = this.journey;
          var v = this.view;
          var layer = this.menuPanel("\u9053\u5177\u3000\u94DC\u94B1 " + j.coins + " \u6587");
          var supply = SUPPLIES[item];
          SUPPLY_IDS.forEach(function (key, index) {
            return v.button(layer, SUPPLIES[key].name + " \xD7" + j[key], 266 + index * 244, 181, 224, 61, function () {
              return _this46.itemsMenu(key);
            }, key === item);
          });
          v.text(layer, "\u4E3A\u4E00\u540D\u961F\u53CB\u6062\u590D " + supply.amount + " \u70B9" + VITAL_NAMES[supply.vital] + "\u3002", 274, 256, 730, 49, 25, COLOR.paper);
          this.recoveryTargets(layer, supply.vital, j[item] > 0, function (unit) {
            var restored = Math.min(vitalMaximum(unit, supply.vital) - unit[supply.vital], supply.amount);
            unit[supply.vital] += restored;
            j[item]--;
            _this46.storeVitals(unit);
            _this46.save();
            _this46.itemsMenu(item, unit.name + "\u6062\u590D\u4E86 " + restored + " \u70B9" + VITAL_NAMES[supply.vital] + "\u3002");
          });
          if (feedback) v.text(layer, feedback, 274, 565, 730, 47, 23, COLOR.mint);
        };
        _proto.equipmentMenu = function equipmentMenu(role, slot, page) {
          var _this47 = this,
            _j$equipment$role;
          if (role === void 0) {
            role = this.journey.party[0];
          }
          if (slot === void 0) {
            slot = 'weapon';
          }
          if (page === void 0) {
            page = 0;
          }
          var j = this.journey;
          var v = this.view;
          var layer = this.menuPanel('装备');
          this.memberTabs(layer, role, function (selected) {
            return _this47.equipmentMenu(selected, slot);
          });
          var unit = this.member(role);
          var gear = (_j$equipment$role = j.equipment[role]) != null ? _j$equipment$role : {};
          var current = gear[slot];
          Object.keys(GEAR_SLOTS).forEach(function (key, index) {
            return v.button(layer, GEAR_SLOTS[key], 266 + 138 * index, 241, 128, 42, function () {
              return _this47.equipmentMenu(role, key);
            }, key === slot);
          });
          var stats = "\u653B\u51FB " + unit.power + "\u3000\u62A4\u7532 " + unit.armor + "\u3000\u901F\u5EA6 " + unit.speed + "\u3000\u6C14\u8840 " + unit.maxHp + "\u3000\u6C14\u529B " + unit.maxMp;
          v.text(layer, stats, 272, 335, 713, 29, 22, COLOR.mint);
          var equipped = current ? GEAR[current].name : slot === 'weapon' ? VOCATIONS[role].weapon : slot === 'armor' ? '日常衣物' : '空';
          v.text(layer, "\u5F53\u524D" + GEAR_SLOTS[slot] + "\u3000" + equipped, 272, 292, 516, 35, 25, COLOR.gold);
          var change = function change(id) {
            var next = _extends({}, gear);
            if (id) next[slot] = id;else delete next[slot];
            j.equipment[role] = next;
            _this47.storeVitals(partyMember(role, unit.level, next, unit, j.jobs[role]));
            _this47.save();
            _this47.equipmentMenu(role, slot, page);
          };
          if (current) v.button(layer, '卸下', 861, 288, 134, 40, function () {
            return change();
          }, false, true, 20);
          var items = GEAR_IDS.filter(function (id) {
            var _j$stock$id3;
            return GEAR[id].slot === slot && ((_j$stock$id3 = j.stock[id]) != null ? _j$stock$id3 : 0) > 0;
          });
          var rows = 3;
          var pages = Math.max(1, Math.ceil(items.length / rows));
          if (!items.length) v.text(layer, '行囊里还没有这类装备。', 273, 389, 570, 49, 24, COLOR.muted);
          items.slice(page * rows, (page + 1) * rows).forEach(function (id, index) {
            var _j$stock$id4;
            var y = 374 + index * 65;
            var available = ((_j$stock$id4 = j.stock[id]) != null ? _j$stock$id4 : 0) - _this47.equippedCount(id);
            v.box(layer, GEAR[id].name, 266, y, 747, 59, COLOR.card, undefined, 7);
            var rank = GEAR[id].rank;
            var eligible = canEquipGear(id, unit.level);
            v.text(layer, GEAR[id].name + "\u3000\xD7" + j.stock[id] + "\u3000\u88C5\u7B49 " + rank, 280, y + 1, 534, 29, 21, COLOR.gold).isBold = true;
            v.text(layer, gearStats(id), 280, y + 29, 529, 25, 18, COLOR.paper);
            v.button(layer, id === current ? '已装备' : !eligible ? "\u9700 Lv." + rank : available > 0 ? '换上' : '队友在用', 854, y + 8, 142, 42, function () {
              return change(id);
            }, false, eligible && id !== current && available > 0, 20);
          });
          this.pageControls(layer, page, pages, 1014, 579, function (next) {
            return _this47.equipmentMenu(role, slot, next);
          });
        };
        _proto.battleSkills = function battleSkills(role, level) {
          var _this48 = this;
          if (level === void 0) {
            level = this.roleLevel(role);
          }
          var job = this.journey.jobs[role];
          return skillTree(role, job).filter(function (id) {
            return knowsSkill(role, level, id, _this48.atLeast('reported'), job);
          });
        };
        _proto.pageControls = function pageControls(layer, page, pages, right, y, select) {
          if (pages < 2) return;
          var v = this.view;
          v.button(layer, '上一页', right - 236, y, 112, 50, function () {
            return select(page - 1);
          }, false, page > 0, 21);
          v.button(layer, '下一页', right - 112, y, 112, 50, function () {
            return select(page + 1);
          }, false, page + 1 < pages, 21);
        };
        _proto.skillsMenu = function skillsMenu(role, page, feedback) {
          var _this49 = this;
          if (role === void 0) {
            role = this.journey.party[0];
          }
          if (page === void 0) {
            page = 0;
          }
          if (feedback === void 0) {
            feedback = '';
          }
          var j = this.journey;
          var v = this.view;
          var layer = this.menuPanel('技能', undefined, undefined, 600);
          this.memberTabs(layer, role, function (selected) {
            return _this49.skillsMenu(selected);
          });
          var caster = this.member(role);
          var skills = this.battleSkills(role).map(function (kind) {
            return _extends({
              kind: kind
            }, BATTLE_SKILLS[kind]);
          });
          if (role === 'mage') skills.push(VEIL_SKILL);
          var pages = Math.ceil(skills.length / OPTIONS_PER_PAGE);
          var status = caster.hp <= 0 ? '阵亡' : "\u5F53\u524D\u6C14\u529B " + caster.mp + "/" + caster.maxMp;
          v.text(layer, status, 275, 240, 650, 39, 23, COLOR.mint);
          if (pages > 1) v.text(layer, page + 1 + " / " + pages, 875, 240, 122, 39, 21, COLOR.muted, true);
          var y = 282;
          var _loop5 = function _loop5() {
            var skill = _step11.value;
            var description = skill.kind === 'veil' && j.veil ? "\u9690\u606F\u8BC0\u5269\u4F59 " + j.veil + " \u6B65\u3002" : skill.description;
            var body = v.wrappedText(layer, description, 283, y + 35, 550, 19);
            var height = Math.max(86, 47 + body.node.getComponent(UITransform).height);
            var card = v.box(layer, skill.name, 266, y, 748, height, COLOR.card, undefined, 8);
            body.node.setParent(card, true);
            v.text(layer, skill.name + "\u3000\u8017\u6C14 " + skill.cost, 283, y + 4, 535, 30, 23, COLOR.gold).isBold = true;
            var use = skill.fieldUse;
            var actionY = y + (height - 50) / 2;
            if (use) {
              var veilReady = !!_this49.wildEncounter && caster.mp >= skill.cost && !j.veil;
              v.button(layer, '施放', 855, actionY, 142, 50, function () {
                if (use === 'revive') _this49.revivalMenu(page);else if (use === 'heal') _this49.healingMenu(page);else {
                  caster.mp -= skill.cost;
                  _this49.storeVitals(caster);
                  j.veil = 8;
                  _this49.save();
                  _this49.skillsMenu(role, page, '已施放隐息诀。');
                }
              }, true, caster.hp > 0 && (use !== 'veil' || veilReady), 22);
            } else v.text(layer, '战斗中使用', 852, actionY, 146, 50, 19, COLOR.muted, true);
            y += height + 7;
          };
          for (var _iterator11 = _createForOfIteratorHelperLoose(skills.slice(page * OPTIONS_PER_PAGE, (page + 1) * OPTIONS_PER_PAGE)), _step11; !(_step11 = _iterator11()).done;) {
            _loop5();
          }
          var footerY = Math.max(579, y + 4);
          this.pageControls(layer, page, pages, 1014, footerY, function (next) {
            return _this49.skillsMenu(role, next);
          });
          var next = skillTree(role, j.jobs[role]).map(function (id) {
            return BATTLE_SKILLS[id];
          }).find(function (skill) {
            return skill.level > caster.level;
          });
          var hint = feedback || (next ? "Lv." + next.level + " \u4E60\u5F97 " + next.name : role === 'healer' && !this.atLeast('reported') ? '招魂在后续剧情中解锁。' : '');
          if (hint) v.text(layer, hint, 274, footerY, 470, 50, 20, COLOR.muted);
        };
        _proto.professionMenu = function professionMenu(role) {
          var _this50 = this;
          var v = this.view;
          var layer = this.menuPanel('转职', function () {
            return _this50.attributesMenu(role);
          }, '人物属性');
          this.memberTabs(layer, role, function (selected) {
            return _this50.professionMenu(selected);
          });
          var unit = this.member(role);
          var current = this.journey.jobs[role];
          v.text(layer, unit.name + " \xB7 Lv." + unit.level + "\u3000" + jobName(role, unit.level, current), 274, 240, 724, 38, 25, COLOR.gold);
          jobChoices(role).forEach(function (id, index) {
            var job = JOBS[id];
            var y = 292 + index * 126;
            v.box(layer, job.name, 266, y, 748, 113, COLOR.card, undefined, 8);
            var _job$skills$map = job.skills.map(function (skill) {
                return BATTLE_SKILLS[skill].name;
              }),
              first = _job$skills$map[0],
              advanced = _job$skills$map[1];
            v.text(layer, job.name, 283, y + 4, 548, 34, 25, COLOR.gold).isBold = true;
            v.text(layer, job.description, 283, y + 41, 580, 28, 21, COLOR.paper);
            v.text(layer, "Lv." + JOB_LEVEL + " " + first + "\u3000\xB7\u3000Lv." + MASTERY_LEVEL + " " + job.mastery + " / " + advanced, 283, y + 76, 701, 30, 20, COLOR.muted);
            var label = id === current ? '当前路线' : unit.level < JOB_LEVEL ? "Lv." + JOB_LEVEL + " \u5F00\u653E" : '选择路线';
            v.button(layer, label, 842, y + 19, 154, 45, function () {
              return _this50.chooseJob(role, id);
            }, false, unit.hp > 0 && unit.level >= JOB_LEVEL && id !== current, 21);
          });
          v.text(layer, "Lv." + JOB_LEVEL + " \u53EF\u8F6C\u804C\uFF0CLv." + MASTERY_LEVEL + " \u81EA\u52A8\u8FDB\u9636\u3002\u53EF\u5728\u63A2\u7D22\u65F6\u6362\u8DEF\u7EBF\u3002", 274, 559, 719, 39, 21, COLOR.muted);
        };
        _proto.chooseJob = function chooseJob(role, id) {
          var unit = this.member(role);
          if (unit.level < JOB_LEVEL || unit.hp <= 0 || JOBS[id].role !== role) return;
          var j = this.journey;
          j.jobs[role] = id;
          this.storeVitals(partyMember(role, unit.level, j.equipment[role], unit, id));
          this.save();
          this.professionMenu(role);
        };
        _proto.healingMenu = function healingMenu(page, feedback) {
          var _this51 = this;
          if (feedback === void 0) {
            feedback = '';
          }
          var v = this.view;
          var caster = this.member('healer');
          var spec = BATTLE_SKILLS['first-aid'];
          var layer = this.menuPanel(spec.name, function () {
            return _this51.skillsMenu('healer', page);
          }, '返回技能');
          v.text(layer, "\u8017\u6C14 " + spec.cost + "\u3000\u5F53\u524D\u6C14\u529B " + caster.mp + "/" + caster.maxMp, 274, 183, 720, 48, 25, COLOR.gold);
          v.text(layer, spec.description, 274, 238, 720, 55, 24, COLOR.paper);
          this.recoveryTargets(layer, 'hp', caster.hp > 0 && caster.mp >= spec.cost, function (unit) {
            var restored = Math.min(unit.maxHp - unit.hp, healingAmount(caster.level, unit.maxHp, spec.effect));
            unit.hp += restored;
            if (unit.id === caster.id) unit.mp -= spec.cost;else {
              caster.mp -= spec.cost;
              _this51.storeVitals(caster);
            }
            _this51.storeVitals(unit);
            _this51.save();
            _this51.healingMenu(page, unit.name + "\u6062\u590D\u4E86 " + restored + " \u70B9\u6C14\u8840\u3002");
          });
          if (feedback) v.text(layer, feedback, 274, 565, 730, 47, 23, COLOR.mint);
        };
        _proto.revivalMenu = function revivalMenu(page, feedback) {
          var _this52 = this;
          if (feedback === void 0) {
            feedback = '';
          }
          var v = this.view;
          var spec = BATTLE_SKILLS.revive;
          var layer = this.menuPanel(spec.name, function () {
            return _this52.skillsMenu('healer', page);
          }, '返回技能');
          var caster = this.member('healer');
          var fallen = this.fallenParty;
          v.text(layer, "\u8017\u6C14 " + spec.cost + "\u3000\u5F53\u524D\u6C14\u529B " + caster.mp + "/" + caster.maxMp, 274, 183, 720, 48, 25, COLOR.gold);
          v.text(layer, spec.description, 274, 238, 720, 55, 24, COLOR.paper);
          if (!fallen.length) v.text(layer, '当前队伍无人阵亡。', 275, 329, 716, 49, 22, COLOR.muted);
          fallen.forEach(function (role, index) {
            var unit = _this52.member(role);
            var y = 320 + index * 55;
            v.text(layer, unit.name + " \xB7 \u9635\u4EA1", 278, y, 527, 46, 23, COLOR.red);
            v.button(layer, '施放招魂', 809, y, 184, 46, function () {
              caster.mp -= spec.cost;
              unit.hp = revivalHp(unit);
              _this52.storeVitals(caster);
              _this52.storeVitals(unit);
              _this52.save();
              _this52.renderMap();
              _this52.revivalMenu(page, unit.name + "\u5DF2\u7ECF\u82CF\u9192\u3002");
            }, true, caster.hp > 0 && caster.mp >= spec.cost, 21);
          });
          if (feedback) v.text(layer, feedback, 274, 565, 730, 47, 23, COLOR.mint);
        };
        _proto.partyMenu = function partyMenu() {
          var _this53 = this;
          var j = this.journey;
          var v = this.view;
          var layer = this.menuPanel('队伍');
          j.party.forEach(function (role, index) {
            var spec = VOCATIONS[role];
            var unit = _this53.member(role);
            var level = _this53.roleLevel(role);
            var y = 178 + index * 87;
            v.text(layer, spec.name + " \xB7 " + jobName(role, level, j.jobs[role]) + "\u3000Lv." + level, 275, y, 348, 44, 24, COLOR.gold);
            v.text(layer, _this53.experienceLabel(role), 275, y + 37, 330, 36, 21, COLOR.mint);
            v.text(layer, unit.hp <= 0 ? '阵亡' : "\u6C14\u8840 " + unit.hp + "/" + unit.maxHp + "\u3000\u6C14\u529B " + unit.mp + "/" + unit.maxMp + "\u3000\u653B\u51FB " + unit.power + "\u3000\u62A4\u7532 " + unit.armor, 608, y, 405, 44, 17, unit.hp <= 0 ? COLOR.red : COLOR.paper);
          });
          if (j.zone === 'inn' || j.zone === 'town-inn') v.button(layer, '住宿', 275, 551, 232, 56, function () {
            return _this53.lodging();
          }, true);
          if (this.fallenParty.length) v.text(layer, '阵亡队员可在医馆复活。', 548, 551, 468, 56, 20, COLOR.muted);
        };
        _proto.experienceLabel = function experienceLabel(role) {
          var _this$journey$experie2;
          var level = this.roleLevel(role);
          var xp = (_this$journey$experie2 = this.journey.experienceByRole[role]) != null ? _this$journey$experie2 : 0;
          return level < MAX_LEVEL ? "\u5386\u7EC3 " + xp + " / " + experienceForLevel(level + 1) : "\u5DF2\u8FBE Lv." + MAX_LEVEL;
        };
        _proto.attributesMenu = function attributesMenu(role) {
          var _this54 = this;
          if (role === void 0) {
            role = this.journey.party[0];
          }
          var v = this.view;
          var layer = this.menuPanel('人物属性');
          this.memberTabs(layer, role, function (selected) {
            return _this54.attributesMenu(selected);
          });
          var unit = this.member(role);
          var level = this.roleLevel(role);
          v.box(layer, unit.name, 266, 254, 222, 320, COLOR.card, undefined, 9);
          v.figure(layer, unit.art, [377, 489], 220);
          v.text(layer, unit.name + " \xB7 Lv." + level, 277, 500, 200, 34, 25, COLOR.gold, true).isBold = true;
          v.text(layer, unit.hp <= 0 ? '阵亡' : this.experienceLabel(role), 272, 536, 210, 27, 16, unit.hp <= 0 ? COLOR.red : COLOR.muted, true);
          var bars = [['气血', unit.hp, unit.maxHp, healthColor(unit.hp, unit.maxHp)], ['气力', unit.mp, unit.maxMp, BATTLE_MANA_COLOR]];
          bars.forEach(function (_ref9, i) {
            var title = _ref9[0],
              value = _ref9[1],
              maximum = _ref9[2],
              color = _ref9[3];
            var y = 260 + i * 68;
            v.text(layer, title + "  " + value + " / " + maximum, 528, y, 463, 36, 25, color).isBold = true;
            v.box(layer, title + '条底', 528, y + 41, 452, 9, COLOR.ink, undefined, 3);
            if (value > 0) v.box(layer, title + '条', 528, y + 41, 452 * value / maximum, 9, color, undefined, 3);
          });
          CHARACTER_STATS.forEach(function (_ref10, i) {
            var key = _ref10[0],
              title = _ref10[1];
            var x = 528 + i * 154;
            v.box(layer, title, x, 416, 144, 114, COLOR.card, undefined, 7);
            v.text(layer, title, x, 426, 144, 31, 22, COLOR.muted, true);
            v.text(layer, String(unit[key]), x, 458, 144, 57, 39, COLOR.paper, true).isBold = true;
          });
          v.text(layer, jobName(role, level, this.journey.jobs[role]), 528, 540, 281, 47, 23, COLOR.gold).isBold = true;
          v.button(layer, '转职', 828, 540, 154, 47, function () {
            return _this54.professionMenu(role);
          }, false, true, 22);
        };
        _proto.journalMenu = function journalMenu() {
          var layer = this.menuPanel('行记');
          var v = this.view;
          v.text(layer, this.zone.name, 274, 179, 724, 50, 32, COLOR.gold).isBold = true;
          if (['harbor', 'sea', 'reef', 'cave'].indexOf(this.journey.zone) >= 0) {
            v.text(layer, this.journey.tide ? '退潮' : '晨潮', 274, 240, 724, 46, 24, COLOR.mint);
          }
          v.text(layer, this.objective, 274, 295, 719, 114, 30, COLOR.paper, false, true);
          if (this.journey.story === 'ask' && this.journey.inquiries.length) {
            v.text(layer, "\u5DF2\u7ECF\u95EE\u8FC7" + this.journey.inquiries.map(function (id) {
              return INQUIRY_NAMES[id];
            }).join('、') + "\u3002", 274, 419, 719, 66, 23, COLOR.muted, false, true);
          }
          if (this.fallenParty.length) v.text(layer, '阵亡队员可送到当地医馆复活。', 274, 496, 719, 74, 23, COLOR.mint, false, true);
        };
        _proto.startBattle = function startBattle(encounter, patrol) {
          if (this.title || this.modal || this.battle || this.approachingBattle) return;
          this.clearFieldNotice();
          this.stopWalking();
          this.stepArrived = false;
          var j = this.journey;
          if (this.atLeast('cellar-dawn')) this.save();
          var levels = {};
          for (var _iterator12 = _createForOfIteratorHelperLoose(j.party), _step12; !(_step12 = _iterator12()).done;) {
            var _role5 = _step12.value;
            levels[_role5] = this.roleLevel(_role5);
          }
          var battle = new HarborBattle(encounter, j.party, levels, j.equipment, j.vitals, this.atLeast('reported'), j.jobs);
          if (battle.outcome) {
            this.finishBattle(battle);
            return;
          }
          this.approachingBattle = battle;
          this.view.setExplorationInput(false);
          this.animateEncounter(battle, patrol);
        };
        _proto.introBoss = function introBoss(boss, next) {
          var _this55 = this;
          if (this.journey.seenBosses.indexOf(boss) >= 0) {
            next == null || next();
            return;
          }
          var v = this.view;
          this.modal = true;
          this.keys.clear();
          this.queuedDirection = undefined;
          v.setExplorationInput(false);
          var layer = v.shade('center', v.overlay, new Color(13, 18, 26));
          var profile = BOSS_PROFILES[boss];
          var accent = _construct(Color, profile.glow);
          var contents = v.layer('首领演出', layer);
          var sketch = v.node(contents, '山风', WIDTH, HEIGHT / 2).addComponent(Graphics);
          for (var i = 0; i < 22; i++) {
            sketch.strokeColor = new Color(accent.r, accent.g, accent.b, 26 + i * 4);
            sketch.lineWidth = i % 4 ? 1.5 : 3;
            var x = 260 + i * 55 % 680,
              y = -326 + i * 53 % 668;
            sketch.moveTo(x - WIDTH, y);
            sketch.lineTo(x - WIDTH + 270 + i % 4 * 54, y + 120);
            sketch.stroke();
          }
          v.box(contents, '金线', 77, 434, 500, 2, accent);
          v.text(contents, profile.title, 78, 246, 546, 48, 31, accent).isBold = true;
          v.text(contents, MONSTERS[boss].name, 76, 298, 624, 126, 84, COLOR.paper).isBold = true;
          var portrait = v.figure(contents, boss, [875, 623], boss === 'paper-steward' ? 517 : 486);
          var portraitEnd = portrait.position.clone();
          portrait.setPosition(portraitEnd.x + 120, portraitEnd.y, portraitEnd.z);
          tween(portrait).delay(.17).to(.39, {
            position: portraitEnd
          }, {
            easing: 'quadOut'
          }).start();
          var left = v.box(layer, '左屏', 0, 0, WIDTH * .55, HEIGHT, COLOR.ink);
          var right = v.box(layer, '右屏', WIDTH * .55, 0, WIDTH * .45, HEIGHT, COLOR.ink);
          var leftClosed = left.position.clone(),
            rightClosed = right.position.clone();
          tween(left).delay(.18).to(.27, {
            position: new Vec3(leftClosed.x - WIDTH * .56, leftClosed.y, 0)
          }, {
            easing: 'quadInOut'
          }).delay(1.15).to(.23, {
            position: leftClosed
          }, {
            easing: 'quadIn'
          }).start();
          tween(right).delay(.18).to(.27, {
            position: new Vec3(rightClosed.x + WIDTH * .46, rightClosed.y, 0)
          }, {
            easing: 'quadInOut'
          }).delay(1.15).to(.23, {
            position: rightClosed
          }, {
            easing: 'quadIn'
          }).start();
          this.scheduleOnce(function () {
            _this55.journey.seenBosses.push(boss);
            _this55.save();
            v.clear(v.overlay);
            _this55.modal = false;
            v.setExplorationInput(!_this55.approachingBattle);
            next == null || next();
          }, 1.87);
        };
        _proto.encounterOrigins = function encounterOrigins() {
          var _this56 = this;
          var _this$direction = this.direction,
            dx = _this$direction[0],
            dy = _this$direction[1];
          var directions = [[-dy, dx], [dy, -dx], [-dx, -dy], [dx, dy]];
          var occupied = [].concat(this.places.map(function (place) {
            return place.point;
          }), this.trail.slice(0, this.walkers.length - 1));
          var clear = function clear(cell) {
            return onLand(cell, _this56.zone.floor) && !doorDestination(_this56.journey.zone, cell) && !occupied.some(function (other) {
              return distance(other, cell) === 0;
            });
          };
          var origins = [];
          for (var _i = 0, _directions = directions; _i < _directions.length; _i++) {
            var direction = _directions[_i];
            var near = offset(this.point, direction);
            if (!clear(near)) continue;
            var far = offset(near, direction);
            origins.push(foot(clear(far) ? far : near));
          }
          var _foot10 = foot(this.point),
            x = _foot10[0],
            y = _foot10[1];
          return origins.length ? origins : directions.map(function (_ref11) {
            var xDir = _ref11[0],
              yDir = _ref11[1];
            return [x + xDir * 23, y + yDir * 23];
          });
        };
        _proto.animateEncounter = function animateEncounter(battle, patrol) {
          var _patrol$sprite3,
            _this57 = this;
          var v = this.view;
          var onWater = this.journey.zone === 'sea';
          var _foot11 = foot(this.point),
            x = _foot11[0],
            y = _foot11[1];
          var origins = battle.encounter === 'sea-first' && this.trail.length ? [foot(this.trail[0])] : this.encounterOrigins();
          var visible = new Map();
          if (patrol != null && (_patrol$sprite3 = patrol.sprite) != null && _patrol$sprite3.isValid) {
            var route = patrol.route,
              sprite = patrol.sprite;
            Tween.stopAllByTarget(sprite);
            if (route.company) {
              var companion = sprite.getChildByName(route.company);
              if (companion) {
                v.moveActorToEffects(companion);
                visible.set(route.company, companion);
              }
            }
            v.moveActorToEffects(sprite);
            visible.set(route.art, sprite);
          }
          var count = battle.enemies.length;
          battle.enemies.forEach(function (enemy, index) {
            var art = enemy.art;
            var large = Object.prototype.hasOwnProperty.call(BOSS_PROFILES, art);
            var height = art === 'siege-beast' || art === 'cloud-python' ? 117 : large ? 72 : 54;
            var existing = visible.get(art);
            visible["delete"](art);
            var _origins = origins[index % origins.length],
              fromX = _origins[0],
              fromY = _origins[1];
            var sprite = existing != null ? existing : v.figure(v.mapEffects, art, [fromX, fromY], height);
            var landing = [x + (index - (count - 1) / 2) * 27, y + 5];
            var target = new Vec3(landing[0] - WIDTH / 2, HEIGHT / 2 - landing[1], 0);
            var start = sprite.position.clone();
            var back = start.clone().subtract(target);
            var near = back.length() < 26;
            if (back.length() < 9) back.set(_this57.direction[0], -_this57.direction[1], 0);
            back.normalize();
            var ready = start.clone().add(back.multiplyScalar(near ? 22 : 6));
            var apex = Vec3.lerp(new Vec3(), ready, target, .58);
            apex.y += onWater ? 24 : large ? 7 : 14;
            if (Math.abs(target.x - ready.x) > 5) {
              var facesLeft = art !== 'crab' && art !== 'kelp';
              sprite.setScale(target.x < ready.x === facesLeft ? 1 : -1, 1, 1);
            }
            var delay = index * .055;
            if (!existing) {
              var alpha = sprite.addComponent(UIOpacity);
              alpha.opacity = 0;
              tween(alpha).delay(delay).to(.12, {
                opacity: 255
              }).start();
            }
            tween(sprite).delay(delay).to(.11, {
              position: ready
            }, {
              easing: 'quadOut'
            }).to(.16, {
              position: apex
            }, {
              easing: 'quadOut'
            }).to(.14, {
              position: target
            }, {
              easing: 'quadIn'
            }).call(function () {
              _this57.encounterImpact(landing, onWater, large);
              if (index === count - 1) _this57.scheduleOnce(function () {
                var boss = BOSS_ENCOUNTERS[battle.encounter];
                if (boss) _this57.introBoss(boss, function () {
                  return _this57.showBattle(battle);
                });else _this57.showBattle(battle);
              }, .18);
            }).start();
          });
        };
        _proto.encounterImpact = function encounterImpact(_ref12, onWater, large) {
          var x = _ref12[0],
            y = _ref12[1];
          var v = this.view;
          var effect = v.node(v.mapEffects, onWater ? '碰撞水花' : '扑撞扬尘', x, y);
          var g = effect.addComponent(Graphics);
          var radius = large ? 34 : 22;
          g.strokeColor = onWater ? new Color(185, 239, 255) : new Color(255, 218, 157);
          g.lineWidth = large ? 3 : 2;
          g.ellipse(0, 0, radius, 8);
          for (var _i2 = 0, _arr = [-1, 1]; _i2 < _arr.length; _i2++) {
            var direction = _arr[_i2];
            g.moveTo(direction * 12, 7);
            g.lineTo(direction * (radius - 1), onWater ? 22 : 15);
            g.moveTo(direction * 17, 4);
            g.lineTo(direction * (radius + 7), 9);
          }
          g.stroke();
          effect.setScale(.65, .65, 1);
          tween(effect).to(.18, {
            scale: new Vec3(1.45, 1.45, 1)
          }, {
            easing: 'quadOut'
          }).start();
          tween(effect.addComponent(UIOpacity)).delay(.06).to(.12, {
            opacity: 0
          }).start();
        };
        _proto.showBattle = function showBattle(battle) {
          if (this.approachingBattle !== battle) return;
          this.approachingBattle = undefined;
          this.battle = battle;
          this.wait = 0;
          this.view.clear(this.view.mapEffects);
          this.pending = null;
          this.battleMenu = null;
          var encounter = battle.encounter;
          this.battleLine = encounter === 'cave-guard' ? '铜壳蟹王堵住了岩缝。家人就在石壁后面。' : encounter === 'sea-first' ? '裂鳍鱼跃起拍中船沿。头像抵达行动点时，就轮到它出招。' : encounter === 'road-rescue' ? '怪物从石桥上扑了过来，陆郎中的药箱掉在桥边。先打退怪物，再救人。' : encounter === 'dusk-ambush' ? '天快黑了，两只怪物从路两旁钻出来，堵住了继续赶路的去处。' : encounter === 'town-defense' ? '墙脚的怪物一拥而上。差役还在门洞里，先把它们引离南门。' : encounter === 'town-breach' ? '撑住阵线，让镇民撤到后巷。' : encounter === 'tomb-steward' ? '纸人管家封住了门廊，铜钥匙还挂在它腰间。' : encounter === 'drain-ambush' ? '怪物蹲在露出积水的石梁上。打通窄口才能从西墙下面出去。' : '附近冒出了怪物。';
          this.view.scene(null);
          this.renderBattle();
        };
        _proto.updateBattle = function updateBattle(dt) {
          var battle = this.battle;
          if (this.playing || battle.readyActor || this.statusPane) return;
          var unit = battle.advanceTime(dt);
          this.positionInitiative(battle);
          if (!unit) return;
          if (battle.enemies.indexOf(unit) >= 0) void this.resolveTurn();else this.renderBattle();
        };
        _proto.openBattleMenu = function openBattleMenu(kind) {
          this.battleMenu = {
            kind: kind,
            page: 0
          };
          this.renderBattle();
        };
        _proto.choose = function choose(kind) {
          var actor = this.actor;
          var battle = this.battle;
          if (!actor || !battle || this.playing) return;
          var targets = battle.targets(actor, kind);
          if (!targets.length) return;
          if (targets.length === 1 || isBattleSkill(kind) && BATTLE_SKILLS[kind].area) {
            this.commitAction(actor, {
              kind: kind,
              target: targets[0].id
            });
          } else if (kind !== 'escape' && kind !== 'defend') {
            this.pending = kind;
            this.renderBattle();
          }
        };
        _proto.commitAction = function commitAction(actor, command) {
          var battle = this.battle;
          if (!battle || this.playing || this.statusPane || this.actor !== actor) return;
          if (isSupply(command.kind) && this.journey[command.kind] <= 0) return;
          if (command.kind === 'escape' && !battle.canEscape) return;
          if (isBattleSkill(command.kind) && actor.mp < BATTLE_SKILLS[command.kind].cost) return;
          if (!battle.targets(actor, command.kind).some(function (unit) {
            return unit.id === command.target;
          })) return;
          void this.resolveTurn(command);
        };
        _proto.backFromBattleSelection = function backFromBattleSelection() {
          if (!this.battle || this.playing) return;
          if (this.pending) this.pending = null;else this.battleMenu = null;
          this.renderBattle();
        };
        _proto.drawInitiative = function drawInitiative(battle) {
          var v = this.view;
          var start = ACTION_TRACK.start,
            end = ACTION_TRACK.end,
            y = ACTION_TRACK.y;
          var layer = v.anchoredLayer('行动上栏', 'top', v.hud);
          v.box(layer, '行动轨', 36, 15, 1208, 68, COLOR.panel, new Color(68, 76, 92), 12);
          v.box(layer, '轨道', start, y - 2, end - start, 4, new Color(97, 104, 128), undefined, 2);
          v.box(layer, '行动点', end - 1, 22, 2, 54, COLOR.gold, undefined, 1);
          v.text(layer, '行动', 1181, 29, 51, 40, 19, COLOR.gold, true).isBold = true;
          this.initiativeNodes.clear();
          for (var _iterator13 = _createForOfIteratorHelperLoose(battle.units), _step13; !(_step13 = _iterator13()).done;) {
            var _unit3 = _step13.value;
            if (_unit3.hp <= 0) continue;
            var ally = battle.allies.indexOf(_unit3) >= 0;
            var ready = battle.readyActor === _unit3;
            var edge = ready ? COLOR.gold : ally ? COLOR.mint : new Color(231, 138, 127);
            var token = v.box(layer, _unit3.id + " \u884C\u52A8\u5934\u50CF", start - 21, y - 21, 42, 42, ready ? COLOR.card : COLOR.ink, edge, 9);
            if (ally) v.image(token, _unit3.art + '.head', WIDTH / 2, HEIGHT / 2, 35, 35);else v.figure(token, _unit3.art, [WIDTH / 2, HEIGHT / 2 + 17], 34);
            this.initiativeNodes.set(_unit3.id, token);
          }
          this.positionInitiative(battle);
        };
        _proto.positionInitiative = function positionInitiative(battle) {
          var _this58 = this;
          var start = ACTION_TRACK.start,
            end = ACTION_TRACK.end,
            y = ACTION_TRACK.y,
            spacing = ACTION_TRACK.spacing;
          var units = battle.units.filter(function (unit) {
            return _this58.initiativeNodes.has(unit.id);
          }).sort(function (a, b) {
            return battle.progress(a) - battle.progress(b) || Number(a === battle.readyActor) - Number(b === battle.readyActor);
          });
          var left = start - spacing;
          var positions = units.map(function (unit) {
            left = Math.max(left + spacing, start + battle.progress(unit) * (end - start));
            return left;
          });
          var right = end + spacing;
          for (var i = units.length - 1; i >= 0; i--) {
            right = Math.min(right - spacing, positions[i]);
            this.view.move(this.initiativeNodes.get(units[i].id), [right, y]);
          }
        };
        _proto.beatTime = function beatTime(beat, target) {
          if (beat.kind === 'escape') return 1.0;
          if (beat.kind !== 'damage') return .72;
          return (target == null ? void 0 : target.hp) === 0 ? 1.60 : 1.28;
        };
        _proto.renderBattle = function renderBattle(beat) {
          var _battle$readyActor,
            _this59 = this;
          var battle = this.battle;
          if (!battle) return;
          var v = this.view;
          v.clear(v.world);
          v.clear(v.hud);
          v.clear(v.overlay);
          this.unitNodes.clear();
          var actor = this.actor;
          var highlighted = (_battle$readyActor = battle.readyActor) == null ? void 0 : _battle$readyActor.id;
          this.drawInitiative(battle);
          var enemyHUD = v.anchoredLayer('怪物状态栏', 'center', v.hud);
          var enemyCount = battle.enemies.length;
          battle.enemies.forEach(function (unit, index) {
            var hit = (beat == null ? void 0 : beat.kind) === 'damage' && beat.target === unit.id;
            var x = WIDTH / 2 + (index - (enemyCount - 1) / 2) * (enemyCount > 2 ? 356 : 490);
            if (unit.hp > 0 || hit) _this59.enemyFigure(enemyHUD, unit, [x, 308], hit ? beat : undefined);
          });
          var controls = v.anchoredLayer('战斗下栏', 'bottom', v.hud);
          var gap = 12;
          var partySize = battle.allies.length;
          var cardWidth = Math.floor(Math.min(293, (1208 - (partySize - 1) * gap) / partySize));
          var left = (WIDTH - partySize * cardWidth - (partySize - 1) * gap) / 2;
          battle.allies.forEach(function (unit, index) {
            return _this59.allyStatus(controls, unit, left + index * (cardWidth + gap), cardWidth, unit.id === highlighted && unit.hp > 0, (beat == null ? void 0 : beat.target) === unit.id ? beat : undefined);
          });
          v.box(controls, '出招栏', 36, 522, 1208, 174, COLOR.panel, COLOR.edge, 8);
          v.text(controls, this.battleLine, 60, 531, 1163, 36, 23, COLOR.paper, false, true);
          v.box(controls, '分隔', 59, 571, 1164, 2, COLOR.edge);
          if (this.playing) {
            v.text(controls, '交手中', 58, 590, 975, 81, 27, COLOR.gold, true);
            return;
          }
          if (!actor) {
            v.text(controls, '等待行动', 58, 590, 975, 81, 24, COLOR.muted, true);
            return;
          }
          if (this.pending) {
            this.targetPanel(controls, actor, this.pending);
            return;
          }
          if (this.battleMenu) {
            this.battleOptionsPanel(actor, this.battleMenu);
            return;
          }
          v.text(controls, "\u653B\u51FB\u529B " + actor.power, 59, 579, 1100, 36, 23, COLOR.gold).isBold = true;
          v.battleButton(controls, '攻击', 50, 615, 226, 62, function () {
            return _this59.choose('attack');
          }, 'sword');
          v.battleButton(controls, '技能', 288, 615, 226, 62, function () {
            return _this59.openBattleMenu('skills');
          }, 'spark', true);
          v.battleButton(controls, '防御 · 减半', 526, 615, 226, 62, function () {
            return _this59.choose('defend');
          }, 'shield');
          v.battleButton(controls, '道具', 764, 615, 226, 62, function () {
            return _this59.openBattleMenu('items');
          }, 'pouch');
          var escape = battle.canEscape ? "\u9003\u8DD1 " + battle.escapeChance(actor) + "%" : '退路被堵';
          v.battleButton(controls, escape, 1002, 615, 226, 62, function () {
            return _this59.choose('escape');
          }, 'escape', false, battle.canEscape, 22);
        };
        _proto.battleOptionsPanel = function battleOptionsPanel(actor, menu) {
          var _this60 = this;
          var v = this.view;
          var layer = v.shade();
          var kind = menu.kind,
            page = menu.page;
          var skills = kind === 'skills';
          var title = skills ? '战斗技能' : '战斗道具';
          var options = skills ? this.battleSkills(actor.art, actor.level).map(function (command) {
            var skill = BATTLE_SKILLS[command];
            var targets = _this60.battle.targets(actor, command).length;
            return {
              command: command,
              name: skill.name,
              title: skill.name + "\u3000\u8017\u6C14 " + skill.cost,
              description: skill.description,
              unavailable: actor.mp < skill.cost ? '气力不足' : !targets ? '暂无目标' : '',
              action: skill.area || targets === 1 ? '施放 ›' : '选择目标 ›'
            };
          }) : SUPPLY_IDS.map(function (item) {
            var _SUPPLIES$item = SUPPLIES[item],
              name = _SUPPLIES$item.name,
              vital = _SUPPLIES$item.vital,
              amount = _SUPPLIES$item.amount;
            var left = _this60.journey[item];
            var targets = _this60.battle.targets(actor, item).length;
            var unavailable = left <= 0 ? '已用完' : !targets ? "\u5168\u5458" + VITAL_NAMES[vital] + "\u5DF2\u6EE1" : '';
            return {
              command: item,
              name: name,
              title: name + "\u3000\xD7" + left,
              description: "\u4E3A\u4E00\u540D\u961F\u53CB\u6062\u590D " + amount + " \u70B9" + VITAL_NAMES[vital] + "\u3002",
              unavailable: unavailable,
              action: targets === 1 ? '使用 ›' : '选择目标 ›'
            };
          });
          var pages = Math.ceil(options.length / OPTIONS_PER_PAGE);
          var visible = options.slice(page * OPTIONS_PER_PAGE, (page + 1) * OPTIONS_PER_PAGE);
          var top = 94;
          v.text(layer, actor.name + " \xB7 " + title, 224, top + 13, 557, 52, 36, COLOR.gold).isBold = true;
          if (skills) v.text(layer, "\u6C14\u529B " + actor.mp + "/" + actor.maxMp, 815, top + 13, 226, 52, 27, BATTLE_MANA_COLOR, true);
          var y = top + 76;
          var _loop6 = function _loop6() {
            var option = _step14.value;
            var enabled = !option.unavailable;
            var body = v.wrappedText(layer, option.description, 248, y + 39, 602, 20);
            var height = Math.max(76, 51 + body.node.getComponent(UITransform).height);
            var card = v.box(layer, option.name, 224, y, 832, height, new Color(37, 44, 59), enabled ? new Color(110, 110, 117) : undefined, 12);
            body.node.setParent(card, true);
            var button = card.addComponent(Button);
            button.interactable = enabled;
            button.transition = Button.Transition.SCALE;
            button.zoomScale = .98;
            card.on(Button.EventType.CLICK, function () {
              return _this60.choose(option.command);
            });
            v.text(card, option.title, 248, (HEIGHT - height) / 2 + 3, 593, 33, 25, enabled ? COLOR.gold : COLOR.muted).isBold = true;
            v.text(card, option.unavailable || option.action, 868, (HEIGHT - 50) / 2, 165, 50, 23, enabled ? COLOR.mint : COLOR.muted, true);
            y += height + 7;
          };
          for (var _iterator14 = _createForOfIteratorHelperLoose(visible), _step14; !(_step14 = _iterator14()).done;) {
            _loop6();
          }
          var footerY = y + 1;
          v.box(layer, title, 184, top, 912, footerY + 62 - top, COLOR.panel, COLOR.edge, 18).setSiblingIndex(0);
          v.battleButton(layer, '返回指令', 225, footerY, 185, 45, function () {
            return _this60.backFromBattleSelection();
          }, 'back', false, true, 21);
          if (pages > 1) v.text(layer, page + 1 + " / " + pages, 706, footerY, 113, 50, 21, COLOR.muted, true);
          this.pageControls(layer, page, pages, 1056, footerY, function (next) {
            _this60.battleMenu = {
              kind: kind,
              page: next
            };
            _this60.renderBattle();
          });
        };
        _proto.allyStatus = function allyStatus(layer, unit, left, width, highlighted, beat) {
          var _beat$hpBefore;
          var v = this.view;
          var hpBefore = (_beat$hpBefore = beat == null ? void 0 : beat.hpBefore) != null ? _beat$hpBefore : unit.hp;
          var fallen = hpBefore <= 0;
          var card = v.box(layer, unit.name + " \u72B6\u6001", left, BATTLE_PARTY_TOP, width, BATTLE_PARTY_HEIGHT, highlighted ? COLOR.card : COLOR.panel, highlighted ? COLOR.gold : new Color(101, 98, 110), 8);
          var x = (WIDTH - width) / 2;
          var y = (HEIGHT - BATTLE_PARTY_HEIGHT) / 2;
          v.box(card, '头像框', x + 9, y + 9, 76, 76, COLOR.ink, highlighted ? COLOR.gold : undefined, 7);
          var head = v.image(card, unit.art + '.head', x + 47, y + 47, 71, 71);
          if (fallen) {
            head.addComponent(UIOpacity).opacity = 112;
            v.box(card, '阵亡标记', x + 11, y + 61, 72, 22, COLOR.ink, undefined, 4);
            v.text(card, '阵亡', x + 11, y + 61, 72, 22, 17, COLOR.red, true).isBold = true;
          }
          v.text(card, unit.name + " Lv." + unit.level, x + 96, y + 6, width - 107, 31, 24, highlighted ? COLOR.gold : COLOR.paper).isBold = true;
          var color = healthColor(hpBefore, unit.maxHp);
          var hpLabel = v.text(card, "\u6C14\u8840 " + hpBefore + "/" + unit.maxHp, x + 96, y + 36, 114, 26, 20, fallen ? COLOR.muted : color);
          var trackWidth = width - 221;
          v.box(card, '气血底', x + 210, y + 46, trackWidth, 6, COLOR.ink, undefined, 3);
          var changeBar = this.healthFill(card, unit, x + 210, y + 49, trackWidth, 6, hpBefore);
          v.text(card, "\u6C14\u529B " + unit.mp + "/" + unit.maxMp, x + 96, y + 60, 114, 26, 20, fallen ? COLOR.muted : BATTLE_MANA_COLOR);
          v.box(card, '气力底', x + 210, y + 70, trackWidth, 6, COLOR.ink, undefined, 3);
          if (unit.mp > 0) v.box(card, '气力条', x + 210, y + 70, trackWidth * unit.mp / unit.maxMp, 6, BATTLE_MANA_COLOR);
          var updateStatuses = this.battleStatusRow(card, unit, x + 47, y + 53, beat == null ? void 0 : beat.targetStatusesBefore);
          this.unitNodes.set(unit.id, {
            sprite: head,
            layer: layer,
            point: [left + 47, BATTLE_PARTY_TOP + 47],
            updateStatuses: updateStatuses,
            impactHealth: function impactHealth(duration) {
              hpLabel.string = "\u6C14\u8840 " + unit.hp + "/" + unit.maxHp;
              hpLabel.color = healthColor(unit.hp, unit.maxHp);
              changeBar(duration);
            }
          });
        };
        _proto.enemyFigure = function enemyFigure(layer, unit, point, beat) {
          var _beat$hpBefore2;
          var v = this.view;
          var x = point[0],
            y = point[1];
          var hpBefore = (_beat$hpBefore2 = beat == null ? void 0 : beat.hpBefore) != null ? _beat$hpBefore2 : unit.hp;
          var height = unit.art === 'siege-beast' ? 219 : unit.art === 'king' ? 210 : 180;
          var frame = v.figure(v.world, unit.art, point, height);
          v.text(layer, unit.name + " Lv." + unit.level, x - 140, y, 280, 35, 27, COLOR.paper, true).isBold = true;
          var left = x - 122;
          var largeHealth = unit.maxHp >= 1000;
          var barWidth = largeHealth ? 139 : 159;
          v.box(layer, unit.id + ' 血条底', left, y + 42, barWidth, 15, new Color(59, 45, 55), new Color(130, 104, 102));
          var changeBar = this.healthFill(layer, unit, left + 4, y + 49.5, barWidth - 8, 7, hpBefore);
          var hpLabel = v.text(layer, hpBefore + "/" + unit.maxHp, left + barWidth + 8, y + 33, largeHealth ? 104 : 84, 32, largeHealth ? 20 : 22, COLOR.paper, true);
          var updateStatuses = this.battleStatusRow(layer, unit, x, y + 63, beat == null ? void 0 : beat.targetStatusesBefore);
          this.unitNodes.set(unit.id, {
            sprite: frame,
            layer: layer,
            point: point,
            updateStatuses: updateStatuses,
            impactHealth: function impactHealth(duration) {
              hpLabel.string = unit.hp + "/" + unit.maxHp;
              changeBar(duration);
            }
          });
        };
        _proto.battleStatusRow = function battleStatusRow(parent, unit, centerX, y, before) {
          var _this61 = this;
          var v = this.view;
          var row = v.layer(unit.id + " \u72B6\u6001\u56FE\u6807", parent);
          var draw = function draw(statuses) {
            v.clear(row);
            var gap = 4;
            var spacing = BATTLE_STATUS_SIZE + gap;
            var left = centerX - (statuses.length * spacing - gap) / 2;
            statuses.forEach(function (status, index) {
              var _STATUS_APPEARANCE$st = STATUS_APPEARANCE[status.id],
                icon = _STATUS_APPEARANCE$st.icon,
                color = _STATUS_APPEARANCE$st.color;
              v.battleStatusBadge(row, unit.id + " " + status.name, left + index * spacing, y, status.turns, icon, color, function () {
                return _this61.openBattleStatus(unit, status);
              });
            });
          };
          draw(before != null ? before : this.battle.statuses(unit));
          return function () {
            return draw(_this61.battle.statuses(unit));
          };
        };
        _proto.openBattleStatus = function openBattleStatus(unit, status) {
          var _this62 = this;
          if (!this.battle || this.statusPane) return;
          var v = this.view;
          var pane = v.layer('战斗状态说明');
          this.statusPane = pane;
          var layer = v.shade('center', pane, new Color(13, 16, 24, 141));
          pane.getChildByName('遮罩').on(Node.EventType.TOUCH_END, function () {
            return _this62.closeBattleStatus();
          });
          var color = STATUS_APPEARANCE[status.id].color;
          var panel = v.box(layer, '状态说明', 316, 218, 648, 284, COLOR.panel, color, 16);
          panel.addComponent(BlockInputEvents);
          v.text(layer, unit.name + " \xB7 " + status.name, 350, 243, 458, 49, 32, color).isBold = true;
          v.box(layer, '剩余回合底', 778, 249, 151, 39, COLOR.ink, undefined, 8);
          v.text(layer, "\u5269\u4F59 " + status.turns + " \u56DE\u5408", 778, 249, 151, 39, 22, color, true).isBold = true;
          v.wrappedText(layer, status.description, 351, 316, 575, 25);
          v.battleButton(layer, '关闭', 774, 436, 155, 49, function () {
            return _this62.closeBattleStatus();
          }, 'back', false, true, 23);
        };
        _proto.closeBattleStatus = function closeBattleStatus() {
          var _this$statusPane;
          (_this$statusPane = this.statusPane) == null || _this$statusPane.destroy();
          this.statusPane = undefined;
          var resume = this.afterStatusPane;
          this.afterStatusPane = undefined;
          resume == null || resume();
        };
        _proto.healthFill = function healthFill(layer, unit, x, y, width, height, hpBefore) {
          var fill = this.view.node(layer, unit.id + ' 血条', x, y);
          var bar = fill.addComponent(Graphics);
          var paint = function paint(hp) {
            bar.clear();
            bar.fillColor = healthColor(hp, unit.maxHp);
            bar.rect(0, -height / 2, width, height);
            bar.fill();
          };
          paint(hpBefore);
          fill.setScale(hpBefore / unit.maxHp, 1, 1);
          return function (duration) {
            paint(unit.hp);
            tween(fill).to(duration, {
              scale: new Vec3(unit.hp / unit.maxHp, 1, 1)
            }, {
              easing: 'quadOut'
            }).start();
          };
        };
        _proto.targetPanel = function targetPanel(layer, actor, kind) {
          var _skill$cost,
            _this63 = this;
          var v = this.view;
          var skill = isBattleSkill(kind) ? BATTLE_SKILLS[kind] : undefined;
          var item = isSupply(kind) ? SUPPLIES[kind] : undefined;
          var info = skill ? skill.name + " \xB7 \u8017\u6C14 " + skill.cost + "\u3000" + skill.description : item ? item.name + " \xB7 \u6062\u590D " + item.amount + " \u70B9" + VITAL_NAMES[item.vital] + "\uFF0C\u8BF7\u9009\u62E9\u961F\u53CB\u3002" : "\u666E\u901A\u653B\u51FB \xB7 \u653B\u51FB " + actor.power + "\uFF0C\u4F24\u5BB3\u53D7\u76EE\u6807\u62A4\u7532\u3001\u9632\u5FA1\u548C\u6807\u8BB0\u5F71\u54CD\u3002";
          var body = v.wrappedText(layer, info, 59, 579, 1162, 21, COLOR.gold);
          var actionY = Math.max(615, 587 + body.node.getComponent(UITransform).height);
          var actionHeight = Math.min(62, 687 - actionY);
          var usable = actor.mp >= ((_skill$cost = skill == null ? void 0 : skill.cost) != null ? _skill$cost : 0);
          var targets = this.battle.targets(actor, kind);
          targets.forEach(function (unit, index) {
            var duplicate = targets.some(function (other) {
              return other !== unit && other.name === unit.name;
            });
            var enemies = _this63.battle.enemies;
            var side = (enemies.length === 3 ? ['左侧', '中间', '右侧'] : ['左侧', '右侧'])[enemies.indexOf(unit)];
            var label = item ? unit.name + " " + unit[item.vital] + "/" + vitalMaximum(unit, item.vital) : duplicate ? "" + side + unit.name : unit.name;
            v.battleButton(layer, label, 46 + 163 * index, actionY, 150, actionHeight, function () {
              if (_this63.pending === kind) _this63.commitAction(actor, {
                kind: kind,
                target: unit.id
              });
            }, undefined, false, usable, 21);
          });
          if (!targets.length) v.text(layer, kind === 'revive' ? '暂无阵亡队员' : '当前无可用目标', 58, actionY, 728, actionHeight, 22, COLOR.muted);else if (!usable) v.text(layer, '气力不足', 808, actionY, 228, actionHeight, 22, COLOR.red, true);
          var back = item ? '返回道具' : skill ? '返回技能' : '返回指令';
          v.battleButton(layer, back, 1052, actionY, 182, actionHeight, function () {
            return _this63.backFromBattleSelection();
          }, 'back', false, true, 21);
        };
        _proto.resolveTurn = /*#__PURE__*/function () {
          var _resolveTurn = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(command) {
            var _this64 = this;
            var battle, _loop7, _ret2, _iterator15, _step15;
            return _regeneratorRuntime().wrap(function _callee$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  battle = this.battle;
                  if (!(!(battle != null && battle.readyActor) || this.playing)) {
                    _context2.next = 3;
                    break;
                  }
                  return _context2.abrupt("return");
                case 3:
                  this.playing = true;
                  this.pending = null;
                  this.battleMenu = null;
                  _loop7 = /*#__PURE__*/_regeneratorRuntime().mark(function _loop7() {
                    var beat, target, duration;
                    return _regeneratorRuntime().wrap(function _loop7$(_context) {
                      while (1) switch (_context.prev = _context.next) {
                        case 0:
                          beat = _step15.value;
                          if (_this64.isValid) {
                            _context.next = 3;
                            break;
                          }
                          return _context.abrupt("return", {
                            v: void 0
                          });
                        case 3:
                          if (beat.consumedSupply) _this64.journey[beat.consumedSupply]--;
                          target = battle.units.find(function (unit) {
                            return unit.id === beat.target;
                          });
                          duration = _this64.beatTime(beat, target);
                          _this64.battleLine = beat.text;
                          _this64.renderBattle(beat);
                          _this64.animate(beat, duration, (target == null ? void 0 : target.hp) === 0);
                          _context.next = 11;
                          return new Promise(function (resolve) {
                            return _this64.scheduleOnce(resolve, duration);
                          });
                        case 11:
                          if (!_this64.statusPane) {
                            _context.next = 14;
                            break;
                          }
                          _context.next = 14;
                          return new Promise(function (resolve) {
                            _this64.afterStatusPane = resolve;
                          });
                        case 14:
                        case "end":
                          return _context.stop();
                      }
                    }, _loop7);
                  });
                  _iterator15 = _createForOfIteratorHelperLoose(battle.resolveTurn(command));
                case 8:
                  if ((_step15 = _iterator15()).done) {
                    _context2.next = 15;
                    break;
                  }
                  return _context2.delegateYield(_loop7(), "t0", 10);
                case 10:
                  _ret2 = _context2.t0;
                  if (!_ret2) {
                    _context2.next = 13;
                    break;
                  }
                  return _context2.abrupt("return", _ret2.v);
                case 13:
                  _context2.next = 8;
                  break;
                case 15:
                  if (this.isValid) {
                    _context2.next = 17;
                    break;
                  }
                  return _context2.abrupt("return");
                case 17:
                  this.playing = false;
                  if (!battle.outcome) {
                    _context2.next = 21;
                    break;
                  }
                  this.finishBattle(battle);
                  return _context2.abrupt("return");
                case 21:
                  this.renderBattle();
                case 22:
                case "end":
                  return _context2.stop();
              }
            }, _callee, this);
          }));
          function resolveTurn(_x2) {
            return _resolveTurn.apply(this, arguments);
          }
          return resolveTurn;
        }();
        _proto.animate = function animate(beat, duration, defeated) {
          var _this$unitNodes$get,
            _this65 = this;
          var actor = (_this$unitNodes$get = this.unitNodes.get(beat.actor)) == null ? void 0 : _this$unitNodes$get.sprite;
          var target = this.unitNodes.get(beat.target);
          var from = actor == null ? void 0 : actor.position.clone();
          var damage = beat.kind === 'damage';
          if (damage && actor && from) {
            var stride = beat.actor.startsWith('enemy-') ? -31 : 10;
            tween(actor).to(duration * .15, {
              position: new Vec3(from.x, from.y - stride * .36, from.z)
            }, {
              easing: 'quadOut'
            }).to(duration * (HIT_AT - .15), {
              position: new Vec3(from.x, from.y + stride, from.z)
            }, {
              easing: 'quadIn'
            }).to(duration * .25, {
              position: from
            }, {
              easing: 'quadOut'
            }).start();
          }
          if (!target || beat.amount === undefined) return;
          this.scheduleOnce(function () {
            if (!target.sprite.isValid) return;
            var enemy = beat.target.startsWith('enemy-');
            if (damage) {
              target.impactHealth(duration * .25);
              _this65.impact(target, enemy, defeated, duration);
              target.updateStatuses();
            }
            var _target$point = target.point,
              x = _target$point[0],
              y = _target$point[1];
            var sign = damage ? '−' : '+';
            var color = damage ? COLOR.red : beat.kind === 'mana' ? BATTLE_MANA_COLOR : COLOR.mint;
            var node = _this65.view.layer('技能数值反馈', target.layer);
            var top = y - (enemy ? 181 : 76);
            var amount = _this65.view.text(node, "" + sign + beat.amount, x - 61, top, 122, 52, 42, color, true);
            var move = beat.move === '普通攻击' ? undefined : beat.move;
            var caption = [move, beat.impactNote].filter(Boolean).join(' · ');
            var labels = [amount];
            if (caption) labels.push(_this65.view.text(node, caption, x - 126, top - 22, 252, 28, 20, COLOR.paper, true));
            for (var _i3 = 0, _labels = labels; _i3 < _labels.length; _i3++) {
              var label = _labels[_i3];
              label.isBold = true;
              label.enableOutline = true;
              label.outlineColor = COLOR.ink;
              label.outlineWidth = 3;
            }
            var destination = node.position.clone();
            destination.y += 26;
            tween(node).to(duration * .60, {
              position: destination
            }, {
              easing: 'quadOut'
            }).start();
            tween(node.addComponent(UIOpacity)).delay(duration * .43).to(duration * .20, {
              opacity: 0
            }).call(function () {
              return node.destroy();
            }).start();
          }, duration * (damage ? HIT_AT : .16));
        };
        _proto.impact = function impact(visual, enemy, defeated, duration) {
          var target = visual.sprite;
          var start = target.position.clone();
          var _visual$point = visual.point,
            x = _visual$point[0],
            y = _visual$point[1];
          var side = x < WIDTH / 2 ? -1 : 1;
          var sprite = target.getComponent(Sprite);
          var tint = sprite.color.clone();
          sprite.color = new Color(255, 126, 120);
          var recoil = tween(target).to(duration * .13, {
            position: new Vec3(start.x + side * (enemy ? 23 : 7), start.y + (enemy ? 9 : 3), start.z),
            angle: side * -8,
            scale: new Vec3(1.06, .96, 1)
          }, {
            easing: 'quadOut'
          }).call(function () {
            sprite.color = tint;
          });
          if (defeated && enemy) {
            recoil.delay(duration * .08).to(duration * .40, {
              position: new Vec3(start.x + side * 39, start.y - 20, start.z),
              angle: side * -19,
              scale: new Vec3(.88, .88, 1)
            });
            var opacity = target.addComponent(UIOpacity);
            tween(opacity).delay(duration * .21).to(duration * .40, {
              opacity: 0
            }).start();
          } else {
            recoil.to(duration * .30, {
              position: start,
              angle: 0,
              scale: new Vec3(1, 1, 1)
            }, {
              easing: 'quadOut'
            });
          }
          recoil.start();
          var spark = this.view.node(visual.layer, '命中火花', x, y - (enemy ? 89 : 9));
          if (!enemy) spark.setScale(.58, .58, 1);
          var stroke = spark.addComponent(Graphics);
          stroke.lineWidth = 5;
          stroke.strokeColor = new Color(255, 212, 140);
          stroke.moveTo(-46, -22);
          stroke.lineTo(-17, -9);
          stroke.moveTo(20, 14);
          stroke.lineTo(44, 29);
          stroke.moveTo(24, -10);
          stroke.lineTo(41, -19);
          stroke.moveTo(-16, 17);
          stroke.lineTo(-27, 35);
          stroke.stroke();
          stroke.lineWidth = 9;
          stroke.strokeColor = COLOR.paper;
          stroke.moveTo(-31, -20);
          stroke.quadraticCurveTo(7, -1, 29, 30);
          stroke.stroke();
          var scale = enemy ? 1.22 : .77;
          tween(spark).to(duration * .38, {
            scale: new Vec3(scale, scale, 1)
          }).start();
          tween(spark.addComponent(UIOpacity)).to(duration * .40, {
            opacity: 0
          }).call(function () {
            return spark.destroy();
          }).start();
        };
        _proto.finishBattle = function finishBattle(battle) {
          var _this66 = this,
            _STORY_EXPERIENCE$bat,
            _this$receiveLoot;
          this.closeBattleStatus();
          this.battle = null;
          this.initiativeNodes.clear();
          if (battle.encounter === 'town-breach') {
            this.finishBreach(battle);
            return;
          }
          if (battle.outcome === 'escaped') {
            this.finishEscape(battle);
            return;
          }
          if (battle.outcome === 'loss') {
            if (this.atLeast('cellar-dawn')) {
              var checkpoint = this.readSave();
              this.dialogue([{
                speaker: '队伍全灭',
                text: '这一程没能闯过去。可以从遇敌前的行记重新出发。'
              }], function () {
                if (checkpoint) _this66.journey = checkpoint;
                var saved = _this66.journey;
                _this66.enter(saved.zone, saved.checkpoint);
              }, '重试这一程');
              return;
            }
            this.recordBattleProgress(battle, 0);
            this.enter(this.journey.zone === 'town' ? 'town-clinic' : 'clinic-room');
            this.dialogue([{
              speaker: '姜婆婆',
              art: 'apothecary',
              text: '附近的人把你们送来了。先留下伤员让我救治，醒了再上路。'
            }], function () {
              return _this66.clinic();
            }, '救治队员');
            return;
          }
          var j = this.journey;
          var copper = {
            'sea-first': 9,
            'sea-wild': 6,
            shoal: 7,
            'cave-guard': 17,
            'road-rescue': 14,
            'road-wild': 11,
            village: 9,
            'dusk-ambush': 12,
            'town-defense': 19,
            'ridge-wild': 15,
            'maze-paper': 17,
            'estate-paper': 21,
            'tomb-steward': 37,
            'ruin-watch': 9,
            'drain-ambush': 18,
            'cloud-python': 64
          };
          var money = copper[battle.encounter];
          var naturalExperience = battle.enemies.reduce(function (sum, unit) {
            return sum + experienceForEnemy(unit.level);
          }, 0);
          var experience = Math.max(naturalExperience, (_STORY_EXPERIENCE$bat = STORY_EXPERIENCE[battle.encounter]) != null ? _STORY_EXPERIENCE$bat : 0);
          j.coins += money;
          var drop;
          if (battle.encounter === 'cave-guard') {
            drop = CAVE_BOSS_REWARD;
            j.caveRewardClaimed = true;
          } else if (battle.encounter === 'tomb-steward') {
            drop = 'paper-seal';
          } else {
            var monster = battle.enemies[Math.floor(Math.random() * battle.enemies.length)];
            drop = rollMonsterLoot(monster.art);
          }
          var loot = drop ? this.receiveLoot((_this$receiveLoot = {}, _this$receiveLoot[drop] = 1, _this$receiveLoot)) : [];
          var _this$recordBattlePro = this.recordBattleProgress(battle, experience),
            raised = _this$recordBattlePro.raised,
            gains = _this$recordBattlePro.gains;
          switch (battle.encounter) {
            case 'sea-first':
              this.setStory('wreck');
              break;
            case 'cave-guard':
              this.setStory('family');
              break;
            case 'road-rescue':
              this.setStory('escort');
              break;
            case 'village':
              j.villageCleared = true;
              break;
            case 'dusk-ambush':
              this.setStory('nightfall');
              break;
            case 'town-defense':
              this.setStory('gate-cleared');
              break;
            case 'ruin-watch':
              j.ruinWatchCleared = true;
              break;
            case 'drain-ambush':
              this.setStory('drain-clear');
              break;
            case 'tomb-steward':
              this.setStory('tomb-key');
              break;
          }
          this.rollEncounter();
          this.save();
          this.renderMap();
          var note = battle.encounter === 'sea-first' ? '怪鱼沉回水下。礁石那边有处浅湾，划过去看看。' : battle.encounter === 'cave-guard' ? '蟹王退进水里。潮洞深处有人在唤阿澈。' : battle.encounter === 'road-rescue' ? '陆郎中还活着。先掉头回渔灯埠，把人送回回春医馆。' : battle.encounter === 'town-defense' ? '门外的怪物散开了。守门差役让你们趁现在进去。' : battle.encounter === 'tomb-steward' ? '获得后院铜钥匙。廊下还有走动的纸人，留神去后院。' : battle.encounter === 'drain-ambush' ? '石梁露出来了。顺着泄水道去镇外。' : '';
          var casualties = this.fallenParty.length ? this.tombEncounter(j.zone) ? ' 有队员阵亡。' : ' 阵亡队员可送去医馆。' : '';
          var experienceNote = gains.length ? "\u5386\u7EC3 " + gains.join('、') + "\u3002" : '';
          var travel = battle.encounter === 'dusk-ambush' ? [{
            speaker: '阿澈',
            art: 'ferryman',
            text: '走了这么久，镇上的灯还看不见。再往前，连路都辨不清了。'
          }, {
            speaker: '陆小满',
            art: 'healer',
            text: '前头松林旁有座废庙，我跟爹出诊时避过雨。咱们在那里轮流守一夜，天一亮就赶路。'
          }] : [];
          this.dialogue([{
            speaker: '胜了',
            text: "\u83B7\u5F97 " + money + " \u6587\u94DC\u94B1\u3002" + experienceNote + (loot.length ? "\u6361\u5230" + loot[0] + "\u3002" : '') + note + casualties
          }].concat(raised, travel));
        };
        _proto.finishBreach = function finishBreach(battle) {
          var _this67 = this;
          var j = this.journey;
          var lastStanding = battle.allies.find(function (unit) {
            var _j$vitals;
            return ((_j$vitals = j.vitals[unit.art]) == null ? void 0 : _j$vitals.hp) !== 0;
          });
          var noSurvivors = battle.allies.every(function (unit) {
            return unit.hp === 0;
          });
          var guard = battle.allies.some(function (unit) {
            return unit.id === 'guard' && unit.hp > 0;
          });
          var healer = battle.allies.some(function (unit) {
            return unit.id === 'healer' && unit.hp > 0;
          });
          for (var _iterator16 = _createForOfIteratorHelperLoose(battle.allies), _step16; !(_step16 = _iterator16()).done;) {
            var _j$vitals$_role;
            var _unit4 = _step16.value;
            var _role6 = _unit4.art;
            var knockedOut = _role6 === 'ferryman' && ((_j$vitals$_role = j.vitals[_role6]) == null ? void 0 : _j$vitals$_role.hp) !== 0 || noSurvivors && _unit4 === lastStanding;
            j.vitals[_role6] = {
              hp: knockedOut ? 1 : _unit4.hp,
              mp: _unit4.hp > 0 || knockedOut ? _unit4.mp : 0
            };
          }
          this.setStory('evacuated');
          this.renderMap();
          this.dialogue([{
            speaker: '临川 · 南街',
            text: '巨兽撞开南门后又扫倒一排墙。阿澈倒在断梁旁，怎么喊也没有回应。余下的人避过巨兽的视线，回身去拉他。'
          }, guard ? {
            speaker: '石榴',
            art: 'guard',
            text: healer ? '小满，帮我托住阿澈的肩！那边药铺的后门通小巷，我们从那里出去。' : '阿澈，听得见吗？来个人帮我托住他的肩，先把大家带出这条街。'
          } : {
            speaker: '守门差役',
            art: 'yamen-runner',
            text: '当心断梁！我带人抬伤员，从药铺后巷出去。还能走的跟上。'
          }, {
            speaker: '临川 · 药铺后巷',
            text: '有人掀开药铺后院的地窖盖板。大家合力把阿澈放下去，跟着挤进木梯下的阴影里，慢慢合上盖板。'
          }], function () {
            return _this67.leaveBrokenTown();
          }, '躲进地窖');
        };
        _proto.leaveBrokenTown = function leaveBrokenTown() {
          var _this68 = this;
          var retreat = function retreat() {
            return _this68.enter('town-cellar');
          };
          var leader = this.walkers[0];
          var injured = this.view.mapActors.getChildByName('昏迷的阿澈');
          if (!leader || !injured) {
            retreat();
            return;
          }
          this.modal = true;
          injured.parent = leader.base;
          this.view.move(injured, [WIDTH / 2 - 17, HEIGHT / 2 - 18]);
          for (var _iterator17 = _createForOfIteratorHelperLoose(this.walkers.filter(function (walker) {
              return walker.base.active;
            })), _step17; !(_step17 = _iterator17()).done;) {
            var walker = _step17.value;
            walker.gait.heading = [-1, 0];
            this.startStride(walker.gait, .42);
            this.drawGait(walker.role, walker.sprite, walker.gait);
            var end = walker.base.position.clone();
            end.x -= TILE;
            tween(walker.base).to(.48, {
              position: end
            }).start();
          }
          this.scheduleOnce(retreat, .52);
        };
        _proto.finishEscape = function finishEscape(battle) {
          for (var _iterator18 = _createForOfIteratorHelperLoose(battle.allies), _step18; !(_step18 = _iterator18()).done;) {
            var _unit5 = _step18.value;
            this.journey.vitals[_unit5.art] = {
              hp: _unit5.hp,
              mp: _unit5.hp > 0 ? _unit5.mp : 0
            };
          }
          var patrol = this.patrolRoute;
          var retreat = battle.encounter === 'sea-first' ? ZONES.sea.spawn : (patrol == null ? void 0 : patrol.encounter) === battle.encounter ? patrol.retreat : undefined;
          if (retreat) this.enter(this.journey.zone, retreat);else {
            this.stepArrived = false;
            this.wait = 0;
            this.rollEncounter();
            this.save();
            this.renderMap();
          }
          this.fieldNotice('逃脱成功。');
        };
        _proto.recordBattleProgress = function recordBattleProgress(battle, experience) {
          var _this69 = this;
          var raised = [];
          var gains = [];
          var enemyLevel = Math.max.apply(Math, battle.enemies.map(function (unit) {
            return unit.level;
          }));
          var _loop8 = function _loop8() {
            var _j$experienceByRole$r;
            var unit = _step19.value;
            var role = unit.art;
            var j = _this69.journey;
            if (unit.hp <= 0) {
              j.vitals[role] = {
                hp: 0,
                mp: 0
              };
              return 1; // continue
            }

            var before = _this69.roleLevel(role);
            var xp = (_j$experienceByRole$r = j.experienceByRole[role]) != null ? _j$experienceByRole$r : 0;
            var gained = Math.min(experienceEarned(before, enemyLevel, experience), Math.max(0, experienceForLevel(MAX_LEVEL) - xp));
            if (gained > 0) {
              j.experienceByRole[role] = xp + gained;
              gains.push(unit.name + " +" + gained);
            }
            var level = _this69.roleLevel(role);
            var updated = level > before ? partyMember(role, level, j.equipment[role], undefined, j.jobs[role]) : unit;
            if (updated !== unit) {
              var changes = LEVEL_STATS.filter(function (_ref13) {
                var key = _ref13[0];
                return updated[key] > unit[key];
              }).map(function (_ref14) {
                var key = _ref14[0],
                  label = _ref14[1];
                return label + " +" + (updated[key] - unit[key]);
              });
              var learned = _this69.battleSkills(role, level).filter(function (id) {
                return BATTLE_SKILLS[id].level > before;
              });
              var note = learned.length ? " \u4E60\u5F97" + learned.map(function (id) {
                return BATTLE_SKILLS[id].name;
              }).join('、') + "\u3002" : '';
              var career = before < JOB_LEVEL && level >= JOB_LEVEL ? ' 可在人物属性里选择转职路线。' : before < MASTERY_LEVEL && level >= MASTERY_LEVEL && j.jobs[role] ? " \u5DF2\u8FDB\u9636\u4E3A" + jobName(role, level, j.jobs[role]) + "\u3002" : '';
              raised.push({
                speaker: unit.name + " \u5347\u5230 Lv." + level,
                art: role,
                text: changes.join('　') + '。' + note + career
              });
            }
            j.vitals[role] = {
              hp: unit.hp + updated.maxHp - unit.maxHp,
              mp: Math.min(unit.maxMp, unit.mp + 3 + Math.floor(Math.max(0, before - 5) / 10)) + updated.maxMp - unit.maxMp
            };
          };
          for (var _iterator19 = _createForOfIteratorHelperLoose(battle.allies), _step19; !(_step19 = _iterator19()).done;) {
            if (_loop8()) continue;
          }
          return {
            raised: raised,
            gains: gains
          };
        };
        _createClass(FogHarbor, [{
          key: "saveLocked",
          get: function get() {
            return !!(this.battle || this.approachingBattle);
          }
        }, {
          key: "zone",
          get: function get() {
            return ZONES[this.journey.zone];
          }
        }, {
          key: "objective",
          get: function get() {
            var j = this.journey;
            switch (j.story) {
              case 'ask':
                {
                  var _INQUIRIES$find;
                  var person = (_INQUIRIES$find = INQUIRIES.find(function (id) {
                    return j.inquiries.indexOf(id) < 0;
                  })) != null ? _INQUIRIES$find : 'aunt';
                  return "\u627E" + INQUIRY_NAMES[person] + "\u6253\u542C\u6628\u591C\u7684\u6E21\u8239\u3002";
                }
              case 'meet':
                return '去村东找石榴，问问她哥哥昨夜搭的是哪条船。';
              case 'launch':
                return '走到码头的小船泊位，和石榴一起出海。';
              case 'sail':
                return j.zone === 'sea' ? '驾船穿过礁间水道，驶向北礁泊船处。' : '回码头驾船，去北礁寻人。';
              case 'wreck':
                return j.zone === 'reef' ? '沿浅湾找搁浅的渡船。' : j.zone === 'sea' ? '驶向北礁，在浅湾靠船。' : '出海去北礁浅湾找渡船。';
              case 'cave':
                return j.zone === 'cave' ? '阿爹和石榴哥哥在窄口另一边。得先打退挡路的铜壳蟹王。' : this.caveRoute();
              case 'family':
                return j.zone === 'cave' ? '到潮洞深处看看避难的人。' : this.caveRoute();
              case 'return':
                if (j.zone === 'cave') return '带家人离开潮洞。';
                if (j.zone === 'reef') return '护送大家回到小船上。';
                return '驾船回渔灯埠，把家人送上岸。';
              case 'home':
                return j.zone === 'fisher-room' ? '先安顿好阿爹。' : '回渔家安顿伤员，留心村里的怪物。';
              case 'road':
                return j.zone === 'road' ? '沿官道去镇上报官。石桥附近有人呼救。' : '从村口沿官道往北，去镇上报官。';
              case 'escort':
                return j.zone === 'road' ? '陆郎中伤得很重，先送他回渔灯埠。' : '把陆郎中送回回春医馆，交给陆小满救治。';
              case 'town':
                return j.zone === 'road' ? '天快黑了。过石桥，沿官道往临川县城走。' : '带上陆小满，从村口出发去镇上。';
              case 'nightfall':
                return j.zone === 'hill-shrine' ? '走到火塘边，与同伴歇一晚。' : j.zone === 'road' ? '离镇子还有一段路。去北坡破庙等天亮。' : '回北坡官道，到破庙留宿。';
              case 'dawn':
                return j.zone === 'road' ? '天亮了。临川南门外聚着怪物，先打退它们。' : j.zone === 'hill-shrine' ? '天亮了。出门沿官道赶去临川县城。' : '沿官道去临川县城。';
              case 'gate-cleared':
                return j.zone === 'road' ? '南门的差役打开了门。进镇问问里面的情况。' : '去临川县城。';
              case 'arrived':
                return '去南门找差役，说说海上、村里和石桥发生的事。';
              case 'reported':
                return j.zone === 'town' ? '长街的掌柜在南门等你们。' : '回临川县城南门，和镇民商量。';
              case 'breach':
                return '南门塌了。去南街挡住巨兽，给街上的人争取撤离时间。';
              case 'evacuated':
                return '众人暂避在镇内地窖。';
              case 'cellar-dawn':
                return '天刚亮，沿木梯上去看看镇里是什么情形。';
              case 'dawn-streets':
                return j.zone === 'town-cellar' ? '从地窖出来，沿墙根去看看长街。' : '贴着墙根去长街口，留意巨兽的动静。';
              case 'find-fireworks':
                return j.zone === 'town-cellar' ? '出去找陈记烟花铺。' : j.zone === 'town-fireworks' ? '查看柜台旁封好的那捆烟花。' : '绕到东街的陈记烟花铺，看看还有没有干的烟花。';
              case 'lure-beast':
                return j.zone === 'town-cellar' ? '从地窖出去，准备引开巨兽。' : j.zone === 'town-fireworks' ? '把烟花带到东街拐角。' : '在东街拐角点起烟花，把巨兽从西墙一带引开。';
              case 'beast-lured':
              case 'drain-opened':
                if (j.zone === 'town-cellar') return '上去，从断墙间往西绕。';
                if (j.zone === 'town-fireworks') return '回街上，趁巨兽追来前往西绕。';
                return j.story === 'beast-lured' ? '躲开裂城兽，找到巷尾的绞盘，升起西墙铁栅。' : '铁栅升起来了，从墙下的洞口下去。';
              case 'drain-run':
                return '走泄水道出镇。前面的积水窄口有东西在动。';
              case 'drain-clear':
                return '绕过塌石，从北侧的出水口钻出去。';
              case 'waters-rising':
                return '沿旧道回渔灯埠，前面好像有水声。';
              case 'mountain-detour':
                return j.zone === 'flood-road' ? '旧路断了，顺着这侧河岸找上山的小道。' : '朝山脊那边走，看看雾里是什么在动。';
              case 'serpent-sighted':
                return j.zone === 'flood-road' ? '沿山道回到云崖。' : '伏低身子，靠近巨蟒盘踞的裂坟。';
              case 'tomb-maze':
                return '顺着石迷宫里的灯盏找出口。';
              case 'tomb-estate':
              case 'tomb-key':
                {
                  if (j.zone === 'tomb-maze') return '沿石迷宫回地下府门。';
                  var missing = TOMB_LORE.filter(function (id) {
                    return j.lore.indexOf(id) < 0;
                  });
                  if (missing.length) return "\u67E5\u770B" + missing.map(function (id) {
                    return LORE_NAMES[id];
                  }).join('、') + "\uFF0C\u5F04\u6E05\u5E9C\u90B8\u7684\u6765\u5386\u3002";
                  return j.story === 'tomb-estate' ? '穿过后寝，向守着钥匙的管家问路。' : '带着线索去后罩楼，看看墓主留下了什么。';
                }
              case 'tomb-revelation':
              case 'ridge-homeward':
                return j.zone === 'serpent-ridge' ? '沿山脊往东绕开巨蟒，顺着背风的石垒下山回渔灯埠。' : '原路返回石迷宫，从西侧透风的石阶出墓。';
              case 'harbor-returned':
                return '渔灯埠和回雁岭之间的山路已经通了。';
            }
          }
        }, {
          key: "places",
          get: function get() {
            var _this70 = this;
            var places = this.journey.zone === 'harbor' ? [].concat(this.zone.places, this.residents.map(function (resident) {
              return resident.place;
            })) : this.zone.places;
            return places.filter(function (place) {
              return _this70.isVisible(place);
            });
          }
        }, {
          key: "blockers",
          get: function get() {
            return this.places.filter(function (place) {
              return !place.onStep;
            }).map(function (place) {
              return place.point;
            });
          }
        }, {
          key: "patrolRoute",
          get: function get() {
            var _this$journey5 = this.journey,
              zone = _this$journey5.zone,
              story = _this$journey5.story,
              villageCleared = _this$journey5.villageCleared;
            if (zone === 'harbor' && this.atLeast('home') && !villageCleared) return PATROLS.harbor;
            if (zone === 'cave' && story === 'cave') return PATROLS.cave;
            if (zone === 'road' && story === 'road') return PATROLS.road;
            if (zone === 'road' && story === 'dawn') return PATROLS.gate;
            if (zone === 'town' && story === 'breach') return PATROLS.breach;
            if (zone === 'town-ruins') {
              if (story === 'beast-lured' || story === 'drain-opened') return PATROLS.chase;
              if ((story === 'find-fireworks' || story === 'lure-beast') && !this.journey.ruinWatchCleared) return PATROLS.ruin;
            }
            if (zone === 'town-drain' && story === 'drain-run') return PATROLS.canal;
            if (zone === 'tomb-quarters' && story === 'tomb-estate') return PATROLS.steward;
          }
        }, {
          key: "nearby",
          get: function get() {
            var _talkOrInspect$find,
              _this71 = this;
            var talkOrInspect = this.places.filter(function (place) {
              return !place.onStep;
            });
            return (_talkOrInspect$find = talkOrInspect.find(function (place) {
              return distance(place.point, offset(_this71.point, _this71.direction)) === 0;
            })) != null ? _talkOrInspect$find : talkOrInspect.find(function (place) {
              return distance(place.point, _this71.point) <= 1;
            });
          }
        }, {
          key: "fallenParty",
          get: function get() {
            var _this72 = this;
            return this.journey.party.filter(function (role) {
              var _this72$journey$vital;
              return ((_this72$journey$vital = _this72.journey.vitals[role]) == null ? void 0 : _this72$journey$vital.hp) === 0;
            });
          }
        }, {
          key: "wildEncounter",
          get: function get() {
            var _this$journey6 = this.journey,
              zone = _this$journey6.zone,
              story = _this$journey6.story;
            if (zone === 'sea' && this.atLeast('wreck')) return 'sea-wild';
            if (zone === 'reef' && this.atLeast('wreck') && story !== 'family' && story !== 'return') return 'shoal';
            if (zone === 'road' && this.atLeast('road') && story !== 'escort' && story !== 'town') return 'road-wild';
            return this.tombEncounter(zone);
          }
        }, {
          key: "actor",
          get: function get() {
            var battle = this.battle;
            var actor = battle == null ? void 0 : battle.readyActor;
            return actor && battle.allies.indexOf(actor) >= 0 ? actor : undefined;
          }
        }]);
        return FogHarbor;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/HarborBattle.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './HarborData.ts', './HarborProgression.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _regeneratorRuntime, _extends, _createClass, cclegacy, canEquipGear, isSupply, SUPPLIES, VITAL_NAMES, BATTLE_SKILLS, VOCATIONS, GEAR, MONSTERS, roleStats, knowsSkill, MAX_LEVEL, healingAmount, monsterGrowth;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _regeneratorRuntime = module.regeneratorRuntime;
      _extends = module.extends;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      canEquipGear = module.canEquipGear;
      isSupply = module.isSupply;
      SUPPLIES = module.SUPPLIES;
      VITAL_NAMES = module.VITAL_NAMES;
      BATTLE_SKILLS = module.BATTLE_SKILLS;
      VOCATIONS = module.VOCATIONS;
      GEAR = module.GEAR;
      MONSTERS = module.MONSTERS;
    }, function (module) {
      roleStats = module.roleStats;
      knowsSkill = module.knowsSkill;
      MAX_LEVEL = module.MAX_LEVEL;
      healingAmount = module.healingAmount;
      monsterGrowth = module.monsterGrowth;
    }],
    execute: function () {
      exports('partyMember', partyMember);
      cclegacy._RF.push({}, "17eeaQBeQlC15he5Zw8SYDV", "HarborBattle", undefined);
      var revivalHp = exports('revivalHp', function revivalHp(unit) {
        return Math.ceil(unit.maxHp * .30);
      });
      var vitalMaximum = exports('vitalMaximum', function vitalMaximum(unit, vital) {
        return vital === 'hp' ? unit.maxHp : unit.maxMp;
      });
      function partyMember(role, level, gear, vitals, job) {
        var _vitals$hp, _vitals$mp;
        if (gear === void 0) {
          gear = {};
        }
        var spec = VOCATIONS[role];
        var stats = roleStats(role, level, job);
        for (var _i = 0, _arr = Object.keys(gear); _i < _arr.length; _i++) {
          var slot = _arr[_i];
          var id = gear[slot];
          var item = GEAR[id];
          if (!item || !canEquipGear(id, level)) continue;
          for (var _i2 = 0, _arr2 = Object.keys(stats); _i2 < _arr2.length; _i2++) {
            var key = _arr2[_i2];
            stats[key] += key in item ? Number(item[key]) : 0;
          }
        }
        var maxHp = stats.hp,
          maxMp = stats.mp,
          armor = stats.armor,
          power = stats.power,
          speed = stats.speed;
        return {
          id: role,
          art: role,
          name: spec.name,
          level: level,
          job: job,
          maxHp: maxHp,
          maxMp: maxMp,
          hp: Math.min(maxHp, Math.max(0, (_vitals$hp = vitals == null ? void 0 : vitals.hp) != null ? _vitals$hp : maxHp)),
          mp: Math.min(maxMp, Math.max(0, (_vitals$mp = vitals == null ? void 0 : vitals.mp) != null ? _vitals$mp : maxMp)),
          power: power,
          armor: armor,
          speed: speed,
          guard: false,
          mark: 0
        };
      }
      var TIDE_GROUPS = [['crab'], ['kelp'], ['tidefish']];
      var ROAD_GROUPS = [['fieldrat', 'reedcrawler'], ['fieldrat', 'fieldrat'], ['reedcrawler']];
      var PAPER_GROUPS = [['paper-page', 'paper-cook'], ['paper-maid', 'paper-groom'], ['paper-page', 'paper-maid'], ['paper-cook', 'paper-groom']];
      var GUARD_INTENTS = ['伏壳防守', '蜷身护背', '举锅盖挡招'];
      var ENCOUNTER_LEVEL = {
        'sea-first': 1,
        'sea-wild': 2,
        shoal: 2,
        'cave-guard': 3,
        village: 3,
        'road-rescue': 3,
        'road-wild': 3,
        'dusk-ambush': 3,
        'town-defense': 4,
        'town-breach': 8,
        'ridge-wild': 6,
        'maze-paper': 7,
        'estate-paper': 8,
        'tomb-steward': 8,
        'ruin-watch': 5,
        'drain-ambush': 6,
        'cloud-python': 18
      };
      var ENCOUNTER_STATS = {
        'sea-first': [{
          hp: 25,
          power: 9,
          armor: 2
        }],
        village: [{
          hp: 41,
          power: 13
        }],
        'cave-guard': [{
          hp: 112,
          power: 16,
          armor: 7
        }],
        'road-rescue': [{
          hp: 34,
          power: 13
        }, {
          hp: 41,
          power: 15
        }],
        'dusk-ambush': [{
          hp: 36,
          power: 14
        }, {
          hp: 43,
          power: 15
        }],
        'town-defense': [{
          hp: 42,
          power: 15
        }, {
          hp: 50,
          power: 17
        }, {
          hp: 39,
          power: 15
        }],
        'tomb-steward': [{
          hp: 150,
          power: 21,
          armor: 8
        }, {
          hp: 44,
          power: 15
        }],
        'ruin-watch': [{
          hp: 39,
          power: 14
        }],
        'drain-ambush': [{
          hp: 53,
          power: 16
        }, {
          hp: 39,
          power: 14
        }]
      };
      var SOLO_STATS = {
        'cave-guard': {
          hp: 75,
          power: 13,
          armor: 5
        },
        'road-rescue': {
          hp: 34,
          power: 13
        },
        'tomb-steward': {
          hp: 100,
          power: 16,
          armor: 5
        }
      };
      var ARMOR_SCALE = 18;
      var markBonus = function markBonus(unit) {
        return 4 + Math.floor(Math.max(0, unit.level - 5) * .17);
      };
      function enemyCombatant(art, index, encounter, regionLevel, extra, solo) {
        var _ENCOUNTER_STATS$enco, _tuning$hp, _tuning$power, _tuning$armor;
        var spec = MONSTERS[art];
        var soloStats = solo ? SOLO_STATS[encounter] : undefined;
        var tuning = soloStats != null ? soloStats : (_ENCOUNTER_STATS$enco = ENCOUNTER_STATS[encounter]) == null ? void 0 : _ENCOUNTER_STATS$enco[index];
        var naturalLevel = Math.min(MAX_LEVEL, Math.max(spec.level, regionLevel));
        var growth = monsterGrowth(naturalLevel, art === 'king' || art === 'siege-beast' || art === 'cloud-python');
        var hp = ((_tuning$hp = tuning == null ? void 0 : tuning.hp) != null ? _tuning$hp : spec.hp) + growth.hp + extra * (art === 'king' || art === 'paper-steward' || art === 'cloud-python' ? 11 : 8);
        return _extends({}, spec, {
          id: "enemy-" + index,
          art: art,
          hp: hp,
          maxHp: hp,
          mp: 0,
          maxMp: 0,
          guard: false,
          mark: 0,
          level: Math.min(MAX_LEVEL, naturalLevel + extra),
          speed: spec.speed + growth.speed,
          power: ((_tuning$power = tuning == null ? void 0 : tuning.power) != null ? _tuning$power : spec.power) + growth.power + extra * 2,
          armor: ((_tuning$armor = tuning == null ? void 0 : tuning.armor) != null ? _tuning$armor : spec.armor) + growth.armor + extra
        });
      }
      var HarborBattle = exports('HarborBattle', /*#__PURE__*/function () {
        function HarborBattle(encounter, party, level, equipment, vitals, reported, jobs, regionLevel) {
          if (equipment === void 0) {
            equipment = {};
          }
          if (vitals === void 0) {
            vitals = {};
          }
          if (reported === void 0) {
            reported = false;
          }
          if (jobs === void 0) {
            jobs = {};
          }
          if (regionLevel === void 0) {
            regionLevel = ENCOUNTER_LEVEL[encounter];
          }
          this.allies = void 0;
          this.enemies = void 0;
          this.units = void 0;
          this.initiative = new Map();
          this.actions = new Map();
          this.attacked = new Set();
          this.ready = void 0;
          this.escaped = false;
          this.overrun = false;
          this.charging = false;
          this.staggered = void 0;
          this.interrupted = false;
          this.bossWounded = false;
          this.encounter = encounter;
          this.reported = reported;
          this.allies = party.map(function (role) {
            var _level$role;
            return partyMember(role, typeof level === 'number' ? level : (_level$role = level[role]) != null ? _level$role : 1, equipment[role], vitals[role], jobs[role]);
          });
          var active = this.allies.filter(function (unit) {
            return unit.hp > 0;
          });
          var living = active.length;
          var enemies;
          switch (encounter) {
            case 'sea-first':
              enemies = ['tidefish'];
              break;
            case 'sea-wild':
              enemies = [Math.random() < .64 ? 'tidefish' : 'crab'];
              break;
            case 'cave-guard':
              enemies = ['king'];
              break;
            case 'road-rescue':
              enemies = living === 1 ? ['reedcrawler'] : ['fieldrat', 'reedcrawler'];
              break;
            case 'road-wild':
              {
                var group = ROAD_GROUPS[Math.floor(Math.random() * ROAD_GROUPS.length)];
                enemies = living < 3 ? group.slice(0, 1) : group;
                break;
              }
            case 'village':
              enemies = ['fieldrat'];
              break;
            case 'dusk-ambush':
              enemies = ['fieldrat', 'reedcrawler'];
              break;
            case 'town-defense':
              enemies = ['fieldrat', 'reedcrawler', 'fieldrat'];
              break;
            case 'town-breach':
              enemies = ['siege-beast'];
              break;
            case 'ruin-watch':
              enemies = ['fieldrat'];
              break;
            case 'drain-ambush':
              enemies = living < 3 ? ['reedcrawler'] : ['reedcrawler', 'fieldrat'];
              break;
            case 'cloud-python':
              enemies = ['cloud-python'];
              break;
            case 'ridge-wild':
              enemies = living >= 3 && Math.random() < .50 ? ['fieldrat', 'reedcrawler'] : ['reedcrawler'];
              break;
            case 'maze-paper':
              enemies = living >= 3 && Math.random() < .45 ? ['paper-page', 'paper-maid'] : Math.random() < .5 ? ['paper-page'] : ['paper-maid'];
              break;
            case 'estate-paper':
              {
                var _group = PAPER_GROUPS[Math.floor(Math.random() * PAPER_GROUPS.length)];
                enemies = living < 3 ? _group.slice(0, 1) : _group;
                break;
              }
            case 'tomb-steward':
              enemies = living < 3 ? ['paper-steward'] : ['paper-steward', 'paper-page'];
              break;
            default:
              enemies = TIDE_GROUPS[Math.floor(Math.random() * TIDE_GROUPS.length)];
          }
          var average = living ? active.reduce(function (sum, unit) {
            return sum + unit.level;
          }, 0) / living : 1;
          var highest = Math.max.apply(Math, [1].concat(active.map(function (unit) {
            return unit.level;
          })));
          var rank = Math.round((average + highest) / 2);
          var boss = encounter === 'cave-guard' || encounter === 'tomb-steward' || encounter === 'cloud-python';
          var extra = encounter === 'sea-first' ? 0 : Math.max(0, Math.min(boss && living >= 2 ? 4 : 2, rank - regionLevel - Number(boss)));
          this.enemies = enemies.map(function (art, index) {
            return enemyCombatant(art, index, encounter, regionLevel, extra, living === 1);
          });
          this.units = [].concat(this.allies, this.enemies);
        }
        var _proto = HarborBattle.prototype;
        _proto.progress = function progress(unit) {
          var _this$initiative$get;
          return (_this$initiative$get = this.initiative.get(unit.id)) != null ? _this$initiative$get : 0;
        };
        _proto.statuses = function statuses(unit) {
          if (unit.hp <= 0) return [];
          var effects = [];
          if (unit.guard) effects.push({
            id: 'guard',
            name: '防御',
            turns: 1,
            description: '所受伤害减半，直到自己下次行动开始。具有穿透防御效果的招式可以绕过减伤。'
          });
          if (unit.mark > 0) effects.push({
            id: 'mark',
            name: '破绽',
            turns: unit.mark,
            description: "\u6BCF\u6B21\u53D7\u51FB\u90FD\u4F1A\u5728\u8BA1\u7B97\u62A4\u7532\u524D\u989D\u5916\u627F\u53D7 " + markBonus(unit) + " \u70B9\u4F24\u5BB3\u3002\u81EA\u5DF1\u5B8C\u6210\u4E00\u6B21\u884C\u52A8\u540E\uFF0C\u5269\u4F59\u56DE\u5408\u51CF 1\u3002"
          });
          if (this.staggered === unit.id) effects.push({
            id: 'stagger',
            name: '失衡',
            turns: 1,
            description: '蓄势已被打断，下一次行动会跳过。'
          });
          return effects;
        };
        _proto.advanceTime = function advanceTime(seconds) {
          if (this.ready || this.outcome) return this.ready;
          var living = this.units.filter(function (unit) {
            return unit.hp > 0;
          });
          var rate = function rate(unit) {
            return (6 + Math.max(1, unit.speed)) / 24;
          };
          var next;
          var untilReady = Infinity;
          for (var _iterator = _createForOfIteratorHelperLoose(living), _step; !(_step = _iterator()).done;) {
            var unit = _step.value;
            var time = (1 - this.progress(unit)) / rate(unit);
            if (time < untilReady) {
              next = unit;
              untilReady = time;
            }
          }
          var elapsed = Math.min(seconds, untilReady);
          for (var _iterator2 = _createForOfIteratorHelperLoose(living), _step2; !(_step2 = _iterator2()).done;) {
            var _unit = _step2.value;
            this.initiative.set(_unit.id, Math.min(1, this.progress(_unit) + elapsed * rate(_unit)));
          }
          if (next && seconds >= untilReady) {
            this.initiative.set(next.id, 1);
            this.ready = next;
          }
          return this.ready;
        };
        _proto.escapeChance = function escapeChance(actor) {
          var pursuit = function pursuit(unit) {
            return unit.level * 7 + unit.speed * 4;
          };
          var enemies = this.enemies.filter(function (unit) {
            return unit.hp > 0;
          });
          if (!this.canEscape || !enemies.length || actor.hp <= 0) return 0;
          var strongest = Math.max.apply(Math, enemies.map(pursuit));
          return Math.max(10, Math.min(90, 55 + pursuit(actor) - strongest));
        };
        _proto.intent = function intent(unit) {
          var _this$actions$get;
          var turn = ((_this$actions$get = this.actions.get(unit.id)) != null ? _this$actions$get : 0) + 1;
          if (unit.art === 'siege-beast') return turn === 1 ? '撞开南街' : turn === 2 ? '裂城践踏' : '镇街崩塌';
          if (unit.art === 'king') return this.charging ? '横扫全队' : turn % 3 === 2 ? '举钳蓄势' : '重钳夹击';
          if (unit.art === 'crab' && turn % 3 === 2) return '伏壳防守';
          if (unit.art === 'tidefish') return '跃浪甩尾';
          if (unit.art === 'fieldrat') return '伏地扑咬';
          if (unit.art === 'reedcrawler') {
            if (turn % 3 === 2) return '蜷身护背';
            return turn % 3 === 0 ? '甩尾重击' : '贴地扫尾';
          }
          if (unit.art === 'paper-page') return turn % 2 ? '横扫竹帚' : '劈竹柄';
          if (unit.art === 'paper-maid') return turn % 3 === 2 ? '纸钱遮眼' : '铜盆敲击';
          if (unit.art === 'paper-cook') return turn % 3 === 1 ? '举锅盖挡招' : '长勺拍击';
          if (unit.art === 'paper-groom') return turn % 3 === 0 ? '套索猛拽' : '甩马绳';
          if (unit.art === 'paper-steward') return this.charging ? this.bossWounded ? '断筹飞雨' : '算珠齐射' : turn % 3 === 1 || this.bossWounded && turn % 2 === 1 ? '拨动算盘蓄势' : '黑木尺重击';
          if (unit.art === 'cloud-python') return this.charging ? '压谷奔洪' : turn % 3 === 2 || this.bossWounded && turn % 2 === 0 ? '云涡积雨' : '卷尾击';
          return unit.art === 'kelp' ? '藻须缠击' : '钳击';
        };
        _proto.targets = function targets(actor, kind) {
          if (isSupply(kind)) {
            var vital = SUPPLIES[kind].vital;
            return this.allies.filter(function (unit) {
              return unit.hp > 0 && unit[vital] < vitalMaximum(unit, vital);
            });
          }
          if (kind === 'defend' || kind === 'escape') return actor.hp > 0 ? [actor] : [];
          if (kind === 'attack') return this.enemies.filter(function (unit) {
            return unit.hp > 0;
          });
          if (this.allies.indexOf(actor) < 0 || !knowsSkill(actor.art, actor.level, kind, this.reported, actor.job)) return [];
          var skill = BATTLE_SKILLS[kind];
          if (skill.target === 'fallen') return this.allies.filter(function (unit) {
            return unit.hp <= 0;
          });
          var units = skill.target === 'enemy' ? this.enemies : this.allies;
          var recoverOnly = skill.effect.kind === 'heal' && !skill.effect.guardTarget;
          return units.filter(function (unit) {
            return unit.hp > 0 && (!recoverOnly || unit.hp < unit.maxHp);
          });
        };
        _proto.hit = function hit(actor, target, bonus, move, effect) {
          var _effect$ignoreArmor;
          var exposed = target.mark ? markBonus(target) : 0;
          var armor = Math.max(0, target.armor - ((_effect$ignoreArmor = effect == null ? void 0 : effect.ignoreArmor) != null ? _effect$ignoreArmor : 0));
          var guard = target.guard && !(effect != null && effect.pierceGuard);
          var hpBefore = target.hp;
          var targetStatusesBefore = this.statuses(target);
          var raw = actor.power + bonus + exposed;
          var absorption = ARMOR_SCALE + Math.max(0, target.level - 5) * 1.2;
          var afterArmor = raw * absorption / (absorption + armor);
          var damage = Math.min(hpBefore, Math.max(1, Math.floor(afterArmor * (guard ? .5 : 1))));
          target.hp -= damage;
          var impactNote = [guard ? '格挡' : target.guard ? '穿透防御' : '', exposed ? '破绽' : ''].filter(Boolean).join(' · ');
          return {
            actor: actor.id,
            target: target.id,
            amount: damage,
            hpBefore: hpBefore,
            kind: 'damage',
            move: move,
            impactNote: impactNote,
            targetStatusesBefore: targetStatusesBefore,
            text: actor.name + "\u65BD\u5C55" + move + "\uFF0C" + target.name + "\u5931\u53BB " + damage + " \u70B9\u6C14\u8840\u3002" + (target.hp === 0 ? '倒下了。' : '')
          };
        };
        _proto.recover = function recover(actor, target, power, move, vital) {
          if (vital === void 0) {
            vital = 'hp';
          }
          var amount = Math.min(power, vitalMaximum(target, vital) - target[vital]);
          target[vital] += amount;
          return {
            actor: actor.id,
            target: target.id,
            amount: amount,
            kind: vital === 'hp' ? 'heal' : 'mana',
            move: move,
            text: actor.name + "\u4F7F\u7528" + move + "\uFF0C" + target.name + "\u6062\u590D " + amount + " \u70B9" + VITAL_NAMES[vital] + "\u3002"
          };
        };
        _proto.resolveTurn = /*#__PURE__*/_regeneratorRuntime().mark(function resolveTurn(command) {
          var _this$actions$get2;
          var actor, _iterator3, _step3, unit;
          return _regeneratorRuntime().wrap(function resolveTurn$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                actor = this.ready;
                if (!(!actor || this.outcome || !command && this.allies.indexOf(actor) >= 0)) {
                  _context.next = 3;
                  break;
                }
                return _context.abrupt("return");
              case 3:
                actor.guard = false;
                if (!command) {
                  _context.next = 8;
                  break;
                }
                return _context.delegateYield(this.useCommand(actor, command), "t0", 6);
              case 6:
                _context.next = 9;
                break;
              case 8:
                return _context.delegateYield(this.enemyMove(actor), "t1", 9);
              case 9:
                actor.mark = Math.max(0, actor.mark - 1);
                this.actions.set(actor.id, ((_this$actions$get2 = this.actions.get(actor.id)) != null ? _this$actions$get2 : 0) + 1);
                this.initiative.set(actor.id, 0);
                _iterator3 = _createForOfIteratorHelperLoose(this.units);
              case 13:
                if ((_step3 = _iterator3()).done) {
                  _context.next = 23;
                  break;
                }
                unit = _step3.value;
                if (!(unit.hp > 0)) {
                  _context.next = 17;
                  break;
                }
                return _context.abrupt("continue", 21);
              case 17:
                this.initiative["delete"](unit.id);
                unit.guard = false;
                unit.mark = 0;
                if (this.staggered === unit.id) this.staggered = undefined;
              case 21:
                _context.next = 13;
                break;
              case 23:
                this.bossWounded = this.enemies.some(function (unit) {
                  return unit.hp * 2 <= unit.maxHp && (unit.art === 'king' || unit.art === 'paper-steward' || unit.art === 'cloud-python');
                });
                this.ready = undefined;
              case 25:
              case "end":
                return _context.stop();
            }
          }, resolveTurn, this);
        });
        _proto.useCommand = /*#__PURE__*/_regeneratorRuntime().mark(function useCommand(actor, command) {
          var kind, chance, available, chosen, _SUPPLIES$kind, name, amount, vital, target, skill;
          return _regeneratorRuntime().wrap(function useCommand$(_context2) {
            while (1) switch (_context2.prev = _context2.next) {
              case 0:
                kind = command.kind;
                if (!(kind === 'escape')) {
                  _context2.next = 7;
                  break;
                }
                chance = this.escapeChance(actor);
                this.escaped = Math.random() * 100 < chance;
                _context2.next = 6;
                return {
                  actor: actor.id,
                  target: actor.id,
                  kind: 'escape',
                  text: this.escaped ? actor.name + "\u5E26\u7740\u961F\u4F0D\u6210\u529F\u9003\u8131\u4E86\uFF01" : actor.name + "\u8BD5\u7740\u7A81\u56F4\uFF08" + chance + "%\uFF09\uFF0C\u88AB\u602A\u7269\u62E6\u4E86\u56DE\u6765\u3002"
                };
              case 6:
                return _context2.abrupt("return");
              case 7:
                if (!(kind === 'defend')) {
                  _context2.next = 12;
                  break;
                }
                actor.guard = true;
                _context2.next = 11;
                return {
                  actor: actor.id,
                  target: actor.id,
                  kind: 'guard',
                  text: actor.name + "\u6536\u52BF\u9632\u5FA1\uFF0C\u4E0B\u6B21\u884C\u52A8\u524D\u6240\u53D7\u4F24\u5BB3\u51CF\u534A\u3002"
                };
              case 11:
                return _context2.abrupt("return");
              case 12:
                available = this.targets(actor, kind);
                chosen = available.find(function (unit) {
                  return unit.id === command.target;
                });
                if (!isSupply(kind)) {
                  _context2.next = 19;
                  break;
                }
                _SUPPLIES$kind = SUPPLIES[kind], name = _SUPPLIES$kind.name, amount = _SUPPLIES$kind.amount, vital = _SUPPLIES$kind.vital;
                _context2.next = 18;
                return chosen ? _extends({}, this.recover(actor, chosen, amount, name, vital), {
                  consumedSupply: kind
                }) : {
                  actor: actor.id,
                  target: command.target,
                  kind: 'prepare',
                  text: "\u76EE\u6807\u72B6\u6001\u5DF2\u53D8\uFF0C" + actor.name + "\u6536\u8D77\u4E86" + name + "\u3002"
                };
              case 18:
                return _context2.abrupt("return");
              case 19:
                target = chosen != null ? chosen : available[0];
                if (!(kind === 'attack')) {
                  _context2.next = 25;
                  break;
                }
                if (!target) {
                  _context2.next = 24;
                  break;
                }
                _context2.next = 24;
                return this.hit(actor, target, 0, '普通攻击');
              case 24:
                return _context2.abrupt("return");
              case 25:
                skill = BATTLE_SKILLS[kind];
                if (!(!target || actor.mp < skill.cost)) {
                  _context2.next = 30;
                  break;
                }
                _context2.next = 29;
                return {
                  actor: actor.id,
                  target: actor.id,
                  kind: 'prepare',
                  text: actor.name + "\u8FD9\u6B21\u6CA1\u80FD\u65BD\u5C55" + skill.name + "\u3002"
                };
              case 29:
                return _context2.abrupt("return");
              case 30:
                actor.mp -= skill.cost;
                return _context2.delegateYield(this.useSkill(actor, skill, skill.area ? available : [target]), "t0", 32);
              case 32:
              case "end":
                return _context2.stop();
            }
          }, useCommand, this);
        });
        _proto.useSkill = /*#__PURE__*/_regeneratorRuntime().mark(function useSkill(actor, skill, targets) {
          var name, effect, _iterator4, _step4, target, affected, _iterator5, _step5, _target, beat, _effect$attackRate, bonus, strike, _effect$hits, _beat;
          return _regeneratorRuntime().wrap(function useSkill$(_context3) {
            while (1) switch (_context3.prev = _context3.next) {
              case 0:
                name = skill.name, effect = skill.effect;
                if (!(effect.kind === 'guard' || effect.kind === 'mark')) {
                  _context3.next = 7;
                  break;
                }
                for (_iterator4 = _createForOfIteratorHelperLoose(targets); !(_step4 = _iterator4()).done;) {
                  target = _step4.value;
                  if (effect.kind === 'guard') target.guard = true;else target.mark = 2;
                }
                affected = skill.area ? effect.kind === 'guard' ? '全队' : '所有敌人' : targets[0].name;
                _context3.next = 6;
                return {
                  actor: actor.id,
                  target: targets[0].id,
                  kind: effect.kind === 'guard' ? 'guard' : 'prepare',
                  text: actor.name + "\u65BD\u5C55" + name + "\uFF0C" + (effect.kind === 'guard' ? '护住' : '标记') + "\u4E86" + affected + "\u3002"
                };
              case 6:
                return _context3.abrupt("return");
              case 7:
                _iterator5 = _createForOfIteratorHelperLoose(targets);
              case 8:
                if ((_step5 = _iterator5()).done) {
                  _context3.next = 39;
                  break;
                }
                _target = _step5.value;
                if (!(effect.kind === 'revive')) {
                  _context3.next = 16;
                  break;
                }
                _target.hp = revivalHp(_target);
                _context3.next = 14;
                return {
                  actor: actor.id,
                  target: _target.id,
                  amount: _target.hp,
                  kind: 'heal',
                  move: name,
                  text: actor.name + "\u65BD\u5C55" + name + "\uFF0C" + _target.name + "\u91CD\u65B0\u7AD9\u4E86\u8D77\u6765\u3002"
                };
              case 14:
                _context3.next = 37;
                break;
              case 16:
                if (!(effect.kind === 'heal')) {
                  _context3.next = 24;
                  break;
                }
                if (effect.guardTarget) _target.guard = true;
                beat = this.recover(actor, _target, healingAmount(actor.level, _target.maxHp, effect), name);
                if (effect.guardTarget) beat.text += '下次行动前所受伤害减半。';
                _context3.next = 22;
                return beat;
              case 22:
                _context3.next = 37;
                break;
              case 24:
                if (!(effect.kind === 'damage')) {
                  _context3.next = 37;
                  break;
                }
                if (effect.guardCaster) actor.guard = true;
                bonus = effect.bonus + Math.round(actor.power * ((_effect$attackRate = effect.attackRate) != null ? _effect$attackRate : 0));
                strike = 0;
              case 28:
                if (!(strike < ((_effect$hits = effect.hits) != null ? _effect$hits : 1) && _target.hp > 0)) {
                  _context3.next = 37;
                  break;
                }
                _beat = this.hit(actor, _target, bonus, name, effect);
                if (effect.mark && _target.hp > 0) {
                  _target.mark = 2;
                  _beat.text += '敌人的破绽已被标出。';
                }
                if (effect.interrupt && this.charging && !this.interrupted && _target.hp > 0 && (_target.art === 'king' || _target.art === 'paper-steward' || _target.art === 'cloud-python')) {
                  this.charging = false;
                  this.staggered = _target.id;
                  this.interrupted = true;
                  _beat.text += _target.name + "\u7684\u84C4\u52BF\u88AB\u6253\u65AD\uFF01";
                }
                _context3.next = 34;
                return _beat;
              case 34:
                strike++;
                _context3.next = 28;
                break;
              case 37:
                _context3.next = 8;
                break;
              case 39:
              case "end":
                return _context3.stop();
            }
          }, useSkill, this);
        });
        _proto.enemyMove = /*#__PURE__*/_regeneratorRuntime().mark(function enemyMove(actor) {
          var _this = this;
          var intent, _iterator6, _step6, ally, splinters, _iterator7, _step7, _ally, _iterator8, _step8, _ally2, _target2, living, fresh, targets, target, bonus;
          return _regeneratorRuntime().wrap(function enemyMove$(_context4) {
            while (1) switch (_context4.prev = _context4.next) {
              case 0:
                if (!(actor.art === 'siege-beast')) {
                  _context4.next = 3;
                  break;
                }
                return _context4.delegateYield(this.siegeMove(actor), "t0", 2);
              case 2:
                return _context4.abrupt("return");
              case 3:
                if (!(this.staggered === actor.id)) {
                  _context4.next = 8;
                  break;
                }
                this.staggered = undefined;
                _context4.next = 7;
                return {
                  actor: actor.id,
                  target: actor.id,
                  kind: 'prepare',
                  text: actor.name + "\u5931\u4E86\u67B6\u52BF\uFF0C\u8FD9\u6B21\u6CA1\u80FD\u51FA\u62DB\u3002"
                };
              case 7:
                return _context4.abrupt("return");
              case 8:
                intent = this.intent(actor);
                if (!(intent === '举钳蓄势')) {
                  _context4.next = 12;
                  break;
                }
                this.charging = true;
                return _context4.abrupt("return");
              case 12:
                if (!(intent === '横扫全队')) {
                  _context4.next = 22;
                  break;
                }
                this.charging = false;
                _iterator6 = _createForOfIteratorHelperLoose(this.allies.filter(function (unit) {
                  return unit.hp > 0;
                }));
              case 15:
                if ((_step6 = _iterator6()).done) {
                  _context4.next = 21;
                  break;
                }
                ally = _step6.value;
                _context4.next = 19;
                return this.hit(actor, ally, this.bossWounded ? 5 : 3, '潮钳横扫');
              case 19:
                _context4.next = 15;
                break;
              case 21:
                return _context4.abrupt("return");
              case 22:
                if (!(GUARD_INTENTS.indexOf(intent) >= 0)) {
                  _context4.next = 27;
                  break;
                }
                actor.guard = true;
                _context4.next = 26;
                return {
                  actor: actor.id,
                  target: actor.id,
                  kind: 'guard',
                  text: actor.name + "\u4F7F\u51FA" + intent + "\uFF0C\u4E0B\u6B21\u884C\u52A8\u524D\u6240\u53D7\u4F24\u5BB3\u51CF\u534A\u3002"
                };
              case 26:
                return _context4.abrupt("return");
              case 27:
                if (!(intent === '拨动算盘蓄势')) {
                  _context4.next = 30;
                  break;
                }
                this.charging = true;
                return _context4.abrupt("return");
              case 30:
                if (!(intent === '算珠齐射' || intent === '断筹飞雨')) {
                  _context4.next = 41;
                  break;
                }
                this.charging = false;
                splinters = intent === '断筹飞雨';
                _iterator7 = _createForOfIteratorHelperLoose(this.allies.filter(function (unit) {
                  return unit.hp > 0;
                }));
              case 34:
                if ((_step7 = _iterator7()).done) {
                  _context4.next = 40;
                  break;
                }
                _ally = _step7.value;
                _context4.next = 38;
                return this.hit(actor, _ally, splinters ? 5 : 1, intent, splinters ? {
                  ignoreArmor: 4
                } : undefined);
              case 38:
                _context4.next = 34;
                break;
              case 40:
                return _context4.abrupt("return");
              case 41:
                if (!(intent === '云涡积雨')) {
                  _context4.next = 44;
                  break;
                }
                this.charging = true;
                return _context4.abrupt("return");
              case 44:
                if (!(intent === '压谷奔洪')) {
                  _context4.next = 54;
                  break;
                }
                this.charging = false;
                _iterator8 = _createForOfIteratorHelperLoose(this.allies.filter(function (unit) {
                  return unit.hp > 0;
                }));
              case 47:
                if ((_step8 = _iterator8()).done) {
                  _context4.next = 53;
                  break;
                }
                _ally2 = _step8.value;
                _context4.next = 51;
                return this.hit(actor, _ally2, this.bossWounded ? 7 : 2, intent, {
                  ignoreArmor: 3
                });
              case 51:
                _context4.next = 47;
                break;
              case 53:
                return _context4.abrupt("return");
              case 54:
                if (!(intent === '纸钱遮眼')) {
                  _context4.next = 60;
                  break;
                }
                _target2 = this.allies.filter(function (unit) {
                  return unit.hp > 0;
                }).sort(function (a, b) {
                  return b.speed - a.speed;
                })[0];
                _target2.mark = Math.max(_target2.mark, 2);
                _context4.next = 59;
                return {
                  actor: actor.id,
                  target: _target2.id,
                  kind: 'prepare',
                  text: actor.name + "\u63B7\u51FA\u7EB8\u94B1\uFF0C" + _target2.name + "\u9732\u51FA\u4E86\u7834\u7EFD\u3002"
                };
              case 59:
                return _context4.abrupt("return");
              case 60:
                living = this.allies.filter(function (unit) {
                  return unit.hp > 0;
                });
                fresh = living.filter(function (unit) {
                  return !_this.attacked.has(unit.id);
                });
                if (!fresh.length) this.attacked.clear();
                targets = fresh.length ? fresh : living;
                target = targets[Math.floor(Math.random() * targets.length)];
                this.attacked.add(target.id);
                bonus = actor.art === 'king' || intent === '黑木尺重击' || intent === '卷尾击' ? 4 : intent === '甩尾重击' ? 3 : 0;
                _context4.next = 69;
                return this.hit(actor, target, bonus, intent, intent === '套索猛拽' ? {
                  ignoreArmor: 3
                } : undefined);
              case 69:
              case "end":
                return _context4.stop();
            }
          }, enemyMove, this);
        });
        _proto.siegeMove = /*#__PURE__*/_regeneratorRuntime().mark(function siegeMove(actor) {
          var _this$actions$get3, _this$allies$find;
          var turn, target, _iterator9, _step9, ally, hero, hpBefore, targetStatusesBefore;
          return _regeneratorRuntime().wrap(function siegeMove$(_context5) {
            while (1) switch (_context5.prev = _context5.next) {
              case 0:
                turn = ((_this$actions$get3 = this.actions.get(actor.id)) != null ? _this$actions$get3 : 0) + 1;
                if (!(turn === 1)) {
                  _context5.next = 6;
                  break;
                }
                target = this.allies.reduce(function (strongest, unit) {
                  return unit.hp > strongest.hp ? unit : strongest;
                });
                _context5.next = 5;
                return this.hit(actor, target, 1, '碎墙顶撞');
              case 5:
                return _context5.abrupt("return");
              case 6:
                if (!(turn === 2)) {
                  _context5.next = 18;
                  break;
                }
                _iterator9 = _createForOfIteratorHelperLoose(this.allies.filter(function (unit) {
                  return unit.hp > 0;
                }));
              case 8:
                if ((_step9 = _iterator9()).done) {
                  _context5.next = 14;
                  break;
                }
                ally = _step9.value;
                _context5.next = 12;
                return this.hit(actor, ally, -1, '裂城践踏');
              case 12:
                _context5.next = 8;
                break;
              case 14:
                if (this.outcome) {
                  _context5.next = 17;
                  break;
                }
                _context5.next = 17;
                return {
                  actor: actor.id,
                  target: actor.id,
                  kind: 'prepare',
                  text: '街上的人已撤到巷口。'
                };
              case 17:
                return _context5.abrupt("return");
              case 18:
                this.overrun = true;
                hero = (_this$allies$find = this.allies.find(function (unit) {
                  return unit.id === 'ferryman';
                })) != null ? _this$allies$find : this.allies[0];
                hpBefore = hero.hp;
                targetStatusesBefore = this.statuses(hero);
                hero.hp = 0;
                _context5.next = 25;
                return {
                  actor: actor.id,
                  target: hero.id,
                  kind: hpBefore > 0 ? 'damage' : 'prepare',
                  amount: hpBefore || undefined,
                  hpBefore: hpBefore,
                  targetStatusesBefore: targetStatusesBefore,
                  text: '裂城兽踏塌了半条街。阿澈护住身后的镇民，被震倒在断梁旁，失去了知觉。'
                };
              case 25:
              case "end":
                return _context5.stop();
            }
          }, siegeMove, this);
        });
        _createClass(HarborBattle, [{
          key: "readyActor",
          get: function get() {
            return this.ready;
          }
        }, {
          key: "outcome",
          get: function get() {
            if (this.overrun) return 'overrun';
            if (this.escaped) return 'escaped';
            if (this.enemies.every(function (unit) {
              return unit.hp <= 0;
            })) return this.encounter === 'town-breach' ? 'overrun' : 'win';
            if (this.allies.every(function (unit) {
              return unit.hp <= 0;
            })) return 'loss';
            return null;
          }
        }, {
          key: "canEscape",
          get: function get() {
            return this.encounter !== 'town-breach';
          }
        }]);
        return HarborBattle;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/HarborData.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _extends, _createForOfIteratorHelperLoose, cclegacy;
  return {
    setters: [function (module) {
      _extends = module.extends;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports({
        buildingDoor: buildingDoor,
        buildingsAt: buildingsAt,
        canEquipGear: canEquipGear,
        doorDestination: doorDestination,
        gearStats: gearStats,
        isBattleSkill: isBattleSkill,
        isChest: isChest,
        isFloorCover: isFloorCover,
        isResident: isResident,
        isRoom: isRoom,
        isTombCourt: isTombCourt,
        onLand: onLand,
        rollMonsterLoot: rollMonsterLoot,
        roomExterior: roomExterior,
        walkPath: walkPath
      });
      cclegacy._RF.push({}, "306bdbJcfJIJ5ucX/opswld", "HarborData", undefined);
      var TOMB_ACTORS = exports('TOMB_ACTORS', ['paper-page', 'paper-maid', 'paper-cook', 'paper-groom', 'paper-steward', 'cloud-python']);
      var TOMB_PROPS = exports('TOMB_PROPS', ['firework-shop', 'estate-gate', 'cracked-grave', 'street-rubble', 'firework-rack', 'grave-scholar']);
      var COURT_PROPS = exports('COURT_PROPS', ['ancestral-scroll', 'bound-manuscripts', 'alchemy-furnace', 'sluice-grate', 'iron-winch', 'street-cover']);
      var MANOR_ART = exports('MANOR_ART', ['manor-gatehouse', 'manor-cloister', 'manor-lattice', 'manor-portal', 'manor-bamboo', 'manor-canopy']);
      var REGION_ART = exports('REGION_ART', ['fishing-rack', 'fish-booth', 'county-wall', 'county-office', 'mountain-ledge', 'flood-wreck']);
      var TOMB_LORE = exports('TOMB_LORE', ['tomb-portrait', 'tomb-manuscript', 'tomb-furnace']);
      var SUPPLIES = exports('SUPPLIES', {
        herbs: {
          name: '草药包',
          vital: 'hp',
          amount: 16
        },
        dew: {
          name: '潮露',
          vital: 'mp',
          amount: 6
        },
        salve: {
          name: '回春膏',
          vital: 'hp',
          amount: 28
        }
      });
      var VITAL_NAMES = exports('VITAL_NAMES', {
        hp: '气血',
        mp: '气力'
      });
      var isSupply = exports('isSupply', function isSupply(id) {
        return Object.prototype.hasOwnProperty.call(SUPPLIES, id);
      });
      function rankedWeapon(name, rank) {
        return {
          name: name,
          rank: rank,
          slot: 'weapon',
          price: rank * rank + rank * 4,
          power: Math.round(3 + rank * .37)
        };
      }
      function rankedArmor(name, rank) {
        return {
          name: name,
          rank: rank,
          slot: 'armor',
          price: rank * rank + rank * 3,
          armor: Math.round(2 + rank * .28),
          hp: Math.round(rank * .95),
          speed: -1
        };
      }
      function rankedAccessory(name, rank) {
        return {
          name: name,
          rank: rank,
          slot: 'accessory',
          price: rank * rank + rank * 2,
          hp: Math.round(rank * .58),
          mp: Math.round(rank * .28),
          speed: Math.floor(rank / 25)
        };
      }
      var GEAR = exports('GEAR', {
        'wood-knife': {
          name: '柴刀',
          slot: 'weapon',
          rank: 1,
          price: 9,
          power: 2
        },
        'fish-spear': {
          name: '鱼叉',
          slot: 'weapon',
          rank: 2,
          price: 12,
          power: 3,
          speed: -1
        },
        'old-oar': {
          name: '厚木桨',
          slot: 'weapon',
          rank: 2,
          price: 11,
          power: 3
        },
        'cloth': {
          name: '布衣',
          slot: 'armor',
          rank: 1,
          price: 6,
          armor: 1
        },
        'padded-cloth': {
          name: '夹布护衣',
          slot: 'armor',
          rank: 2,
          price: 11,
          armor: 2,
          speed: -1
        },
        'bone-pendant': {
          name: '鱼骨坠',
          slot: 'accessory',
          rank: 1,
          price: 8,
          hp: 4
        },
        'shell-cord': {
          name: '贝珠绳',
          slot: 'accessory',
          rank: 2,
          price: 10,
          mp: 3
        },
        'iron-blade': {
          name: '铁刀',
          slot: 'weapon',
          rank: 6,
          price: 24,
          power: 5,
          speed: -2
        },
        'dagger': {
          name: '匕首',
          slot: 'weapon',
          rank: 5,
          price: 20,
          power: 3,
          speed: 3
        },
        'long-sword': {
          name: '长剑',
          slot: 'weapon',
          rank: 6,
          price: 29,
          power: 4,
          speed: 1
        },
        'cotton-coat': {
          name: '棉衣',
          slot: 'armor',
          rank: 5,
          price: 21,
          armor: 3,
          hp: 5,
          speed: -2
        },
        'silk-coat': {
          name: '锦衣',
          slot: 'armor',
          rank: 6,
          price: 28,
          armor: 2,
          mp: 3,
          speed: 1
        },
        'copper-shell-guard': {
          name: '铜壳护心甲',
          slot: 'armor',
          rank: 6,
          price: 38,
          armor: 4,
          hp: 6,
          speed: -1
        },
        'silver-pendant': {
          name: '银坠',
          slot: 'accessory',
          rank: 5,
          price: 20,
          mp: 5,
          speed: 1
        },
        'gold-bangle': {
          name: '金镯',
          slot: 'accessory',
          rank: 6,
          price: 27,
          hp: 8,
          armor: 1
        },
        'paper-seal': {
          name: '镇纸铜印',
          slot: 'accessory',
          rank: 9,
          price: 61,
          armor: 2,
          mp: 7,
          speed: 1
        },
        'river-steel-sword': rankedWeapon('河钢剑', 10),
        'river-steel-coat': rankedArmor('河钢札甲', 10),
        'river-jade': rankedAccessory('河纹玉', 10),
        'green-peak-sword': rankedWeapon('青锋剑', 20),
        'green-peak-coat': rankedArmor('青鳞札甲', 20),
        'green-peak-jade': rankedAccessory('青山玉', 20),
        'black-iron-sword': rankedWeapon('玄铁剑', 40),
        'black-iron-coat': rankedArmor('玄铁护甲', 40),
        'black-jade': rankedAccessory('墨纹玉', 40),
        'thunder-steel-sword': rankedWeapon('雷纹剑', 60),
        'thunder-steel-coat': rankedArmor('雷纹重甲', 60),
        'thunder-jade': rankedAccessory('震雷玉', 60),
        'deep-tide-sword': rankedWeapon('渊潮剑', 80),
        'deep-tide-coat': rankedArmor('渊潮宝甲', 80),
        'deep-tide-jade': rankedAccessory('沧海玉', 80),
        'sky-tide-sword': rankedWeapon('天潮剑', 100),
        'sky-tide-coat': rankedArmor('天潮战甲', 100),
        'sky-tide-jade': rankedAccessory('天潮灵玉', 100)
      });
      var CAVE_BOSS_REWARD = exports('CAVE_BOSS_REWARD', 'copper-shell-guard');
      var GEAR_IDS = exports('GEAR_IDS', Object.keys(GEAR));
      var GEAR_SLOTS = exports('GEAR_SLOTS', {
        weapon: '武器',
        armor: '防具',
        accessory: '饰品'
      });
      function canEquipGear(id, level) {
        return GEAR[id].rank < 10 || level >= GEAR[id].rank;
      }
      function gearStats(id) {
        var item = GEAR[id];
        return [['power', '攻击'], ['armor', '护甲'], ['speed', '速度'], ['hp', '气血上限'], ['mp', '气力上限']].map(function (_ref) {
          var key = _ref[0],
            label = _ref[1];
          return item[key] ? label + " " + (item[key] > 0 ? '+' : '−') + Math.abs(item[key]) : '';
        }).filter(Boolean).join('　');
      }
      var VOCATIONS = exports('VOCATIONS', {
        ferryman: {
          name: '阿澈',
          job: '渔家少年',
          hp: 40,
          mp: 10,
          power: 9,
          armor: 3,
          speed: 8,
          weapon: '旧船桨'
        },
        guard: {
          name: '石榴',
          job: '同村伙伴',
          hp: 48,
          mp: 10,
          power: 8,
          armor: 5,
          speed: 5,
          weapon: '短棍'
        },
        hunter: {
          name: '青禾',
          job: '猎手',
          hp: 35,
          mp: 11,
          power: 10,
          armor: 2,
          speed: 12,
          weapon: '竹弓'
        },
        healer: {
          name: '陆小满',
          job: '陆家女儿',
          hp: 34,
          mp: 16,
          power: 7,
          armor: 2,
          speed: 9,
          weapon: '细木杖'
        },
        mage: {
          name: '闻汐',
          job: '术士',
          hp: 33,
          mp: 15,
          power: 8,
          armor: 2,
          speed: 10,
          weapon: '潮纹木杖'
        }
      });
      var BATTLE_SKILLS = exports('BATTLE_SKILLS', {
        'oar-sweep': {
          name: '横桨击',
          cost: 3,
          level: 1,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 6
          },
          description: '重击一名敌人，攻击 +6。'
        },
        'break-wave': {
          name: '戳浪击',
          cost: 4,
          level: 2,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 4,
            pierceGuard: true
          },
          description: '攻击 +4，穿过敌人的防御减半效果。'
        },
        'return-oar': {
          name: '回桨连击',
          cost: 6,
          level: 4,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: -.22,
            hits: 2
          },
          description: '连续攻击一名敌人两次，每击按 78% 攻击计算。'
        },
        'shield-aid': {
          name: '举盾护援',
          cost: 3,
          level: 1,
          target: 'ally',
          effect: {
            kind: 'guard'
          },
          description: '保护一名队友，使其下次行动前所受伤害减半。'
        },
        'shield-charge': {
          name: '盾角撞',
          cost: 4,
          level: 2,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 3,
            guardCaster: true,
            interrupt: true
          },
          description: '攻击 +3，自身下次行动前所受伤害减半。可打断首领蓄势，每场可打断一次。'
        },
        'stand-together': {
          name: '并肩守护',
          cost: 7,
          level: 4,
          target: 'ally',
          area: true,
          effect: {
            kind: 'guard'
          },
          description: '保护全队，使各人在下次行动前所受伤害减半。'
        },
        'gap-shot': {
          name: '寻隙箭',
          cost: 3,
          level: 1,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 2,
            mark: true
          },
          description: '射伤并标记一名敌人。对破绽的额外伤害随敌人等级增加。'
        },
        'leaf-shot': {
          name: '穿叶箭',
          cost: 4,
          level: 2,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 3,
            ignoreArmor: 3
          },
          description: '攻击 +3，本次射击忽略敌人至多 3 点护甲。'
        },
        'volley': {
          name: '连珠箭',
          cost: 6,
          level: 4,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: -.24
          },
          description: '依次射击所有敌人，每箭按 76% 攻击计算。'
        },
        'first-aid': {
          name: '回气散',
          cost: 4,
          level: 1,
          target: 'ally',
          effect: {
            kind: 'heal',
            amount: 20
          },
          fieldUse: 'heal',
          description: '单体恢复 20 点气血，5 级后每升 1 级再多恢复 1 点。'
        },
        'dress-wound': {
          name: '敷伤止血',
          cost: 5,
          level: 2,
          target: 'ally',
          effect: {
            kind: 'heal',
            amount: 14,
            guardTarget: true
          },
          description: '基础恢复 14 点，随施术者等级成长。目标下次行动前所受伤害减半。'
        },
        'shared-tonic': {
          name: '合煎汤',
          cost: 8,
          level: 4,
          target: 'ally',
          area: true,
          effect: {
            kind: 'heal',
            amount: 13
          },
          description: '全队各恢复 13 点气血，随施术者等级成长。'
        },
        revive: {
          name: '招魂',
          cost: 7,
          level: 1,
          target: 'fallen',
          effect: {
            kind: 'revive'
          },
          afterReport: true,
          fieldUse: 'revive',
          description: '复活一名阵亡队员，恢复约三成气血。'
        },
        'tide-break': {
          name: '截潮诀',
          cost: 4,
          level: 1,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 7,
            interrupt: true
          },
          description: '攻击 +7。可打断首领蓄势，每场一次。'
        },
        'mist-lantern': {
          name: '雾灯阵',
          cost: 5,
          level: 2,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'mark'
          },
          description: '标出所有敌人的破绽。对破绽的额外伤害随敌人等级增加。'
        },
        'tide-vortex': {
          name: '潮旋诀',
          cost: 7,
          level: 4,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 2,
            attackRate: -.18,
            interrupt: true
          },
          description: '每敌按 82% 攻击另加 2 点计算。可打断首领蓄势，每场一次。'
        },
        'cross-current': {
          name: '横渡',
          cost: 11,
          level: 20,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: -.15
          },
          description: '横桨扫过所有敌人，各造成 85% 攻击的伤害。'
        },
        'river-arc': {
          name: '回潮横扫',
          cost: 24,
          level: 60,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .2
          },
          description: '打击所有敌人，各造成 120% 攻击的伤害。'
        },
        'driven-oar': {
          name: '沉桨破阵',
          cost: 11,
          level: 20,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .35,
            pierceGuard: true
          },
          description: '以 135% 攻击重击一敌，穿过防御。'
        },
        'split-tide': {
          name: '分潮双击',
          cost: 25,
          level: 60,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: -.05,
            hits: 2
          },
          description: '连续打击一敌两次，每击按 95% 攻击计算。'
        },
        'hold-formation': {
          name: '并盾拒敌',
          cost: 5,
          level: 20,
          target: 'ally',
          area: true,
          effect: {
            kind: 'guard'
          },
          description: '举盾护住全队，直至各人下次行动，所受伤害减半。'
        },
        'stand-fast': {
          name: '镇阵',
          cost: 23,
          level: 60,
          target: 'ally',
          area: true,
          effect: {
            kind: 'heal',
            amount: 0,
            hpRate: .16,
            guardTarget: true
          },
          description: '全队各恢复 16% 气血，各人在下次行动前所受伤害减半。'
        },
        'shield-breaker': {
          name: '踏步破盾',
          cost: 11,
          level: 20,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .4,
            pierceGuard: true
          },
          description: '以 140% 攻击重击一敌，穿过防御。'
        },
        'wedge-charge': {
          name: '破阵连撞',
          cost: 23,
          level: 60,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .05,
            guardCaster: true
          },
          description: '各以 105% 攻击撞击所有敌人，自身进入防御。'
        },
        'trail-volley': {
          name: '逐风箭',
          cost: 12,
          level: 20,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: -.15,
            mark: true
          },
          description: '各以 85% 攻击射击所有敌人，并标出破绽。'
        },
        'far-volley': {
          name: '长风齐射',
          cost: 25,
          level: 60,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .18,
            mark: true
          },
          description: '各以 118% 攻击射击所有敌人，并标出破绽。'
        },
        'pinning-shot': {
          name: '钉甲箭',
          cost: 11,
          level: 20,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .45,
            ignoreArmor: 10
          },
          description: '以 145% 攻击射击一敌，忽略至多 10 点护甲。'
        },
        'armor-thread': {
          name: '透甲双箭',
          cost: 24,
          level: 60,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: -.02,
            hits: 2,
            ignoreArmor: 24
          },
          description: '连续射击一敌，每箭按 98% 攻击算，忽略至多 24 点护甲。'
        },
        'field-dressing': {
          name: '温脉止血',
          cost: 10,
          level: 20,
          target: 'ally',
          effect: {
            kind: 'heal',
            amount: 5,
            hpRate: .34,
            guardTarget: true
          },
          description: '单体恢复 34% 气血并另加 5 点，目标下次行动前所受伤害减半。'
        },
        'steady-pulse': {
          name: '续脉',
          cost: 22,
          level: 60,
          target: 'ally',
          effect: {
            kind: 'heal',
            amount: 8,
            hpRate: .57,
            guardTarget: true
          },
          description: '单体恢复 57% 气血并另加 8 点，目标下次行动前所受伤害减半。'
        },
        'shared-dressing': {
          name: '同服方',
          cost: 14,
          level: 20,
          target: 'ally',
          area: true,
          effect: {
            kind: 'heal',
            amount: 0,
            hpRate: .25
          },
          description: '全队各恢复 25% 气血。'
        },
        'reviving-tonic': {
          name: '合炉回春',
          cost: 29,
          level: 60,
          target: 'ally',
          area: true,
          effect: {
            kind: 'heal',
            amount: 8,
            hpRate: .36
          },
          description: '全队各恢复 36% 气血并另加 8 点。'
        },
        'breakwater': {
          name: '断涌',
          cost: 12,
          level: 20,
          target: 'enemy',
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .46,
            interrupt: true
          },
          description: '以 146% 攻击击中一敌，可打断首领蓄势，每场一次。'
        },
        'sunder-current': {
          name: '截海',
          cost: 26,
          level: 60,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .25,
            interrupt: true
          },
          description: '各以 125% 攻击打击所有敌人，可打断首领蓄势，每场一次。'
        },
        'mist-screen': {
          name: '引雾',
          cost: 11,
          level: 20,
          target: 'ally',
          area: true,
          effect: {
            kind: 'guard'
          },
          description: '升起雾幕，使各队友下次行动前所受伤害减半。'
        },
        'lantern-fall': {
          name: '千灯照影',
          cost: 26,
          level: 60,
          target: 'enemy',
          area: true,
          effect: {
            kind: 'damage',
            bonus: 0,
            attackRate: .12,
            mark: true
          },
          description: '各以 112% 攻击打击所有敌人，并标出破绽。'
        }
      });
      var ROLE_SKILLS = exports('ROLE_SKILLS', {
        ferryman: ['oar-sweep', 'break-wave', 'return-oar'],
        guard: ['shield-aid', 'shield-charge', 'stand-together'],
        hunter: ['gap-shot', 'leaf-shot', 'volley'],
        healer: ['first-aid', 'dress-wound', 'shared-tonic', 'revive'],
        mage: ['tide-break', 'mist-lantern', 'tide-vortex']
      });
      function isBattleSkill(id) {
        return Object.prototype.hasOwnProperty.call(BATTLE_SKILLS, id);
      }
      var MONSTERS = exports('MONSTERS', {
        crab: {
          name: '礁壳蟹',
          level: 1,
          hp: 36,
          power: 12,
          armor: 5,
          speed: 7
        },
        kelp: {
          name: '海藻童',
          level: 2,
          hp: 40,
          power: 13,
          armor: 3,
          speed: 11
        },
        king: {
          name: '铜壳蟹王',
          level: 4,
          hp: 80,
          power: 16,
          armor: 7,
          speed: 6
        },
        tidefish: {
          name: '裂鳍鱼',
          level: 1,
          hp: 36,
          power: 12,
          armor: 3,
          speed: 10
        },
        fieldrat: {
          name: '锐齿田鼠',
          level: 2,
          hp: 43,
          power: 15,
          armor: 4,
          speed: 9
        },
        reedcrawler: {
          name: '泥背蜈蚣',
          level: 3,
          hp: 49,
          power: 16,
          armor: 6,
          speed: 7
        },
        'siege-beast': {
          name: '裂城兽',
          level: 8,
          hp: 210,
          power: 23,
          armor: 8,
          speed: 6
        },
        'paper-page': {
          name: '纸人小厮',
          level: 7,
          hp: 44,
          power: 16,
          armor: 4,
          speed: 13
        },
        'paper-maid': {
          name: '纸人丫鬟',
          level: 7,
          hp: 47,
          power: 15,
          armor: 3,
          speed: 15
        },
        'paper-cook': {
          name: '纸人厨娘',
          level: 8,
          hp: 54,
          power: 18,
          armor: 6,
          speed: 6
        },
        'paper-groom': {
          name: '纸人马夫',
          level: 8,
          hp: 52,
          power: 18,
          armor: 5,
          speed: 10
        },
        'paper-steward': {
          name: '纸人管家',
          level: 9,
          hp: 105,
          power: 19,
          armor: 6,
          speed: 12
        },
        'cloud-python': {
          name: '行云巨蟒',
          level: 18,
          hp: 210,
          power: 25,
          armor: 8,
          speed: 17
        }
      });
      var OCCUPATION_SPRITES = exports('OCCUPATION_SPRITES', ['forge-smith', 'cloth-merchant', 'jeweler', 'apothecary', 'road-medic', 'yamen-runner']);
      function isFloorCover(art) {
        return art === 'rug' || art === 'shrine-mat';
      }
      var TILE = exports('TILE', 40);
      var COLS = exports('COLS', 24);
      var ROWS = exports('ROWS', 18);
      var MAP_WIDTH = exports('MAP_WIDTH', TILE * COLS);
      var DIRECTIONS = exports('DIRECTIONS', [[0, -1], [-1, 0], [1, 0], [0, 1]]);
      var offset = exports('offset', function offset(a, b) {
        return [a[0] + b[0], a[1] + b[1]];
      });
      var distance = exports('distance', function distance(a, b) {
        return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
      });
      var foot = exports('foot', function foot(cell) {
        return [(cell[0] + .5) * TILE, (cell[1] + .91) * TILE];
      });
      function map(base, layout, columns, rows) {
        if (columns === void 0) {
          columns = COLS;
        }
        if (rows === void 0) {
          rows = ROWS;
        }
        var floor = Array.from({
          length: rows
        }, function () {
          return new Array(columns).fill(base);
        });
        layout(function (x, y, w, h, tile) {
          for (var row = y; row < y + h; row++) {
            for (var col = x; col < x + w; col++) floor[row][col] = tile;
          }
        });
        return floor;
      }
      function house(plot, x, y, width, door) {
        plot(x, y, width, 2, 'B');
        plot(x, y, 1, 2, '[');
        plot(x + width - 1, y, 1, 2, ']');
        plot(x, y + 2, width, 1, 'U');
        plot(x, y + 3, width, 1, 'F');
        plot(x + door, y + 3, 1, 1, 'd');
      }

      // The doorway's hit area is measured from its sill in world pixels.
      var HARBOR_HOUSES = exports('HARBOR_HOUSES', [{
        x: 3,
        y: 4,
        width: 5,
        door: 3,
        sill: .67,
        opening: [16, 30],
        art: 'fisher-house',
        room: 'fisher-room',
        name: '渔家'
      }, {
        x: 15,
        y: 2,
        width: 5,
        door: 2,
        sill: .50,
        opening: [16, 30],
        art: 'guest-hall',
        room: 'inn',
        name: '渔灯客舍'
      }, {
        x: 23,
        y: 6,
        width: 4,
        door: 3,
        sill: .75,
        opening: [18, 52],
        art: 'tailor-shop',
        room: 'market-room',
        name: '埠口布铺'
      }, {
        x: 4,
        y: 16,
        width: 5,
        door: 4,
        sill: .78,
        opening: [20, 58],
        art: 'smith-shop',
        room: 'shipyard',
        name: '徐家铁铺'
      }, {
        x: 21,
        y: 18,
        width: 5,
        door: 4,
        sill: .76,
        opening: [18, 53],
        art: 'jewel-shop',
        room: 'yard-room',
        name: '贝骨首饰铺'
      }, {
        x: 12,
        y: 17,
        width: 4,
        door: 2,
        sill: .54,
        opening: [16, 30],
        art: 'courtyard',
        room: 'clinic-room',
        name: '回春医馆'
      }]);
      var COUNTY_OFFICE = {
        x: 10,
        y: 3,
        width: 5,
        door: 2,
        sill: .50,
        opening: [24, 57],
        art: 'county-office',
        name: '临川县衙'
      };
      var NORTH_RESIDENCE = {
        x: 24,
        y: 2,
        width: 4,
        door: 2,
        sill: .54,
        opening: [18, 38],
        art: 'courtyard',
        name: '北街民宅'
      };
      var NORTH_WAREHOUSE = {
        x: 30,
        y: 1,
        width: 5,
        door: 2,
        sill: .50,
        opening: [19, 42],
        art: 'guest-hall',
        name: '北街货栈'
      };
      var TOWN_HOUSES = [{
        x: 5,
        y: 6,
        width: 5,
        door: 2,
        sill: .50,
        opening: [19, 42],
        art: 'guest-hall',
        room: 'town-inn',
        name: '长街客栈'
      }, {
        x: 17,
        y: 4,
        width: 5,
        door: 4,
        sill: .78,
        opening: [20, 58],
        art: 'smith-shop',
        room: 'town-forge',
        name: '镇北铁匠铺'
      }, {
        x: 29,
        y: 7,
        width: 4,
        door: 3,
        sill: .75,
        opening: [18, 52],
        art: 'tailor-shop',
        room: 'town-tailor',
        name: '瑞锦成衣铺'
      }, {
        x: 6,
        y: 15,
        width: 5,
        door: 4,
        sill: .76,
        opening: [18, 53],
        art: 'jewel-shop',
        room: 'town-jeweler',
        name: '同福首饰铺'
      }, {
        x: 26,
        y: 18,
        width: 5,
        door: 2,
        sill: .54,
        opening: [18, 38],
        art: 'courtyard',
        room: 'town-clinic',
        name: '济安医馆'
      }, _extends({}, COUNTY_OFFICE, {
        room: 'town-office'
      }), _extends({}, NORTH_RESIDENCE, {
        room: 'town-residence'
      }), _extends({}, NORTH_WAREHOUSE, {
        room: 'town-warehouse'
      })];
      var ROAD_HOUSES = [{
        x: 22,
        y: 5,
        width: 5,
        door: 2,
        sill: .53,
        opening: [20, 45],
        art: 'hill-shrine',
        room: 'hill-shrine',
        name: '北坡破庙'
      }];
      var RUIN_HOUSES = [{
        x: 27,
        y: 5,
        width: 5,
        door: 2,
        sill: .51,
        opening: [20, 53],
        art: 'firework-shop',
        room: 'town-fireworks',
        name: '陈记烟花铺'
      }, _extends({}, COUNTY_OFFICE, {
        room: 'ruin-office'
      }), _extends({}, NORTH_RESIDENCE, {
        room: 'ruin-residence'
      }), _extends({}, NORTH_WAREHOUSE, {
        room: 'ruin-warehouse'
      })];
      var HOUSES = [].concat(HARBOR_HOUSES, TOWN_HOUSES, ROAD_HOUSES, RUIN_HOUSES);
      function buildingsAt(zone) {
        return zone === 'harbor' ? HARBOR_HOUSES : zone === 'town' ? TOWN_HOUSES : zone === 'road' ? ROAD_HOUSES : zone === 'town-ruins' ? RUIN_HOUSES : [];
      }
      function buildingDoor(room) {
        var house = HOUSES.find(function (building) {
          return building.room === room;
        });
        return [house.x + house.door, house.y + 3];
      }
      function isRoom(zone) {
        return HOUSES.some(function (building) {
          return building.room === zone;
        });
      }
      function roomExterior(room) {
        if (room === 'hill-shrine') return 'road';
        if (RUIN_HOUSES.some(function (building) {
          return building.room === room;
        })) return 'town-ruins';
        return TOWN_HOUSES.some(function (building) {
          return building.room === room;
        }) ? 'town' : 'harbor';
      }
      var ROOM_BOUNDS = exports('ROOM_BOUNDS', {
        walls: [5, 3, 14, 12],
        floor: [6, 5, 12, 9],
        door: [11, 14, 2, 1]
      });
      function doorDestination(zone, point) {
        var _ZONES$zone$floor$poi, _buildingsAt$find;
        if (((_ZONES$zone$floor$poi = ZONES[zone].floor[point[1]]) == null ? void 0 : _ZONES$zone$floor$poi[point[0]]) !== 'd') return undefined;
        if (isRoom(zone)) return roomExterior(zone);
        return (_buildingsAt$find = buildingsAt(zone).find(function (house) {
          return house.x + house.door === point[0] && house.y + 3 === point[1];
        })) == null ? void 0 : _buildingsAt$find.room;
      }
      var RESIDENTS = exports('RESIDENTS', {
        fisher: {
          name: '杜叔',
          lines: ['潮落时看石阶比看海可靠。露出第三道，北边的石脊才接得上。', '这阵风吹断了我两副旧网。幸好船棚里的徐匠会打新桨，也懂补网。', '雾里打个三声桨，岸上的人就晓得是有船要靠埠。你爹教过大伙这规矩。']
        },
        'kite-boy': {
          name: '阿帆',
          lines: ['我的纸鸢刚才险些飞进海里！还是客舍檐下的风小。', '北滩的蟹可凶。我只在埠头摊开风筝，从不往它们那边跑。', '石榴姐姐能一手提着挡浪的木盾，一手端满满一碗茶呢！']
        },
        'basket-woman': {
          name: '荷嫂',
          lines: ['补药去回春医馆。埠口布铺倒是有耐穿的夹布衣。', '我把今晨的鲳鱼分给几家邻居了。等潮水再涨，埠头又要忙起来。', '南岬有灯，北滩也得有灯。潮雾一厚，两边的礁石长得一模一样。']
        },
        innkeeper: {
          name: '段掌柜',
          lines: ['起雾时若听见三声桨响，就替靠岸的人把廊下的灯点起来。']
        },
        boatwright: {
          name: '徐匠',
          lines: ['柴刀省力，鱼叉够长。出门前挑一样顺手的。', '墙边木箱里有两包备着的草药，带去应急罢。', '你爹上回补船，只肯换坏掉的那片板。那条船，他比谁都熟。']
        },
        merchant: {
          name: '许娘',
          lines: ['进了门慢慢挑。粗布、夹布都有，试试合不合身。']
        }
      });
      var HARBOR_ROUTES = exports('HARBOR_ROUTES', [{
        place: {
          id: 'aunt',
          label: '柳婶',
          sprite: 'aunt'
        },
        cells: [[10, 11], [9, 11], [9, 10], [10, 10]],
        interval: .88
      }, {
        place: {
          id: 'fisher',
          label: RESIDENTS.fisher.name,
          sprite: 'fisher'
        },
        cells: [[25, 12], [28, 12], [28, 13], [23, 13]],
        interval: .86
      }, {
        place: {
          id: 'kite-boy',
          label: RESIDENTS['kite-boy'].name,
          sprite: 'kite-boy'
        },
        cells: [[3, 12], [7, 12], [7, 14], [4, 14]],
        interval: .65
      }, {
        place: {
          id: 'basket-woman',
          label: RESIDENTS['basket-woman'].name,
          sprite: 'basket-woman'
        },
        cells: [[14, 8], [19, 8], [19, 13], [14, 13]],
        interval: 1.0
      }, {
        place: {
          id: 'shi-liu',
          label: VOCATIONS.guard.name,
          sprite: 'guard'
        },
        cells: [[20, 10], [21, 10], [21, 11], [20, 11]],
        interval: 1.05
      }]);
      var CHESTS = exports('CHESTS', {
        'home-cache': {
          coins: 6
        },
        'spare-kit': {
          herbs: 2
        },
        'guest-gift': {
          coins: 5,
          herbs: 1
        },
        'reef-cache': {
          coins: 7,
          herbs: 1
        },
        'cave-cache': {
          herbs: 2
        },
        'road-cache': {
          coins: 8,
          herbs: 1
        },
        'harbor-bank-cache': {
          coins: 4,
          herbs: 1
        },
        'inn-storeroom-cache': {
          dew: 1
        },
        'tailor-cache': {
          cloth: 1
        },
        'reef-nook-cache': {
          'shell-cord': 1
        },
        'outer-bank-cache': {
          herbs: 2,
          dew: 1
        },
        'cave-inlet-cache': {
          dew: 1,
          salve: 1
        },
        'cave-shelf-cache': {
          herbs: 1,
          coins: 5
        },
        'road-bank-cache': {
          'padded-cloth': 1
        },
        'road-clearing-cache': {
          salve: 1,
          coins: 6
        },
        'town-alley-cache': {
          coins: 8,
          salve: 1
        },
        'town-inn-cache': {
          dew: 1,
          herbs: 1
        },
        'town-forge-cache': {
          coins: 5,
          'wood-knife': 1
        },
        'county-forgotten-cache': {
          coins: 18,
          'iron-blade': 1
        },
        'town-residence-cache': {
          herbs: 2
        },
        'town-warehouse-cache': {
          coins: 8,
          dew: 1
        },
        'ridge-cache': {
          salve: 1,
          dew: 1
        },
        'maze-cache': {
          coins: 18,
          salve: 1
        },
        'tomb-west-cache': {
          coins: 24,
          dew: 2
        },
        'tomb-east-cache': {
          salve: 2,
          'silver-pendant': 1
        },
        'drain-cache': {
          herbs: 2,
          dew: 1
        },
        'maze-dry-cache': {
          dew: 1,
          coins: 14
        },
        'tomb-gate-cache': {
          herbs: 2
        },
        'tomb-court-cache': {
          coins: 31,
          salve: 1
        },
        'tomb-inner-cache': {
          dew: 1,
          salve: 1
        },
        'tomb-hall-cache': {
          coins: 18,
          herbs: 1
        },
        'tomb-quarters-cache': {
          dew: 2,
          salve: 1
        },
        'tomb-rear-cache': {
          coins: 35,
          'gold-bangle': 1
        },
        'tomb-tower-cache': {
          salve: 2
        }
      });
      function isChest(id) {
        return Object.prototype.hasOwnProperty.call(CHESTS, id);
      }
      function isResident(id) {
        return Object.prototype.hasOwnProperty.call(RESIDENTS, id);
      }
      var MONSTER_LOOT = {
        crab: ['herbs', 'bone-pendant'],
        kelp: ['dew', 'shell-cord'],
        king: ['salve', 'shell-cord'],
        tidefish: ['dew', 'fish-spear'],
        fieldrat: ['herbs', 'wood-knife'],
        reedcrawler: ['salve', 'padded-cloth'],
        'paper-page': ['dew', 'dagger'],
        'paper-maid': ['herbs', 'silver-pendant'],
        'paper-cook': ['salve', 'cotton-coat'],
        'paper-groom': ['dew', 'iron-blade']
      };
      function rollMonsterLoot(monster, roll) {
        if (roll === void 0) {
          roll = Math.random();
        }
        var loot = MONSTER_LOOT[monster];
        if (!loot) return;
        var supply = loot[0],
          gear = loot[1];
        if (roll < .02) return gear;
        if (roll < .09) return supply;
      }
      function chest(id, label, point) {
        return {
          id: id,
          label: label,
          point: point,
          sprite: 'chest'
        };
      }
      var HARBOR_RIDGE = exports('HARBOR_RIDGE', [1, 11]);
      var harbor = map('~', function (p) {
        p(0, 0, 28, 26, 'g');
        p(28, 4, 1, 20, ';');
        p(29, 8, 1, 12, ';');
        p(27, 9, 1, 12, ';');
        p(2, 9, 27, 5, 'p');
        p(5, 8, 4, 3, 'p');
        p(15, 6, 5, 4, 'p');
        p(9, 12, 9, 10, 'p');
        p(6, 20, 22, 3, 'p');
        p(14, 21, 3, 5, 'p');
        p(24, 12, 3, 9, 'p');
        p(27, 12, 8, 2, '=');
        p(33, 14, 1, 4, '=');
        p(35, 12, 1, 2, 'v');
        p(0, 0, 27, 2, 't');
        p(0, 2, 2, 7, 't');
        p(10, 3, 4, 5, 't');
        p(21, 2, 7, 3, 't');
        p(0, 16, 3, 10, 't');
        p(3, 24, 10, 2, 't');
        p(18, 24, 10, 2, 't');
        p(19, 15, 4, 3, 't');
        p(19, 22, 1, 1, 'e');
        p(4, 7, 2, 1, 'e');
        p(5, 15, 2, 1, 'e');
        p(24, 15, 2, 2, 'e');
        p(7, 10, 1, 1, 'l');
        p(28, 6, 1, 4, 's');
        p(29, 9, 2, 2, ';');
        p(29, 14, 2, 4, 's');
        p(28, 18, 2, 3, ';');
        p(26, 11, 3, 4, '=');
        p(25, 13, 1, 2, 's');
        p(2, 15, 3, 1, 'f');
        p(9, 5, 1, 3, 'f');
        p(11, 5, 3, 1, 'f');
        p(1, 20, 1, 3, 'f');
        p(2, 20, 4, 4, 'i');
        p(22, 14, 2, 1, 'q');
        p(25, 15, 2, 1, 'q');
        p(2, 17, 1, 2, 'q');
        p(19, 7, 3, 1, 'g');
        p(20, 7, 2, 1, 'q');
        p(0, 10, 4, 3, 'p');
        p.apply(void 0, HARBOR_RIDGE.concat([1, 1, 'x']));
        for (var _i = 0, _HARBOR_HOUSES = HARBOR_HOUSES; _i < _HARBOR_HOUSES.length; _i++) {
          var building = _HARBOR_HOUSES[_i];
          house(p, building.x, building.y, building.width, building.door);
        }
      }, 38, 26);
      var ROUTE_CELLS = exports('ROUTE_CELLS', {
        harborDock: [34, 13],
        harborRoad: [15, 25],
        townRoad: [18, 26],
        seaDock: [4, 23],
        seaShore: [53, 8],
        reefDock: [2, 28],
        reefWreck: [24, 9],
        reefCave: [42, 4],
        caveMouth: [4, 32],
        caveGuard: [24, 7],
        caveFamily: [26, 6],
        caveBrother: [27, 7],
        roadHome: [7, 26],
        roadDoctor: [16, 16],
        roadTown: [51, 7],
        townBreach: [18, 24],
        shrineRest: [12, 9],
        refuge: [11, 9]
      });
      var SEA_REEFS = exports('SEA_REEFS', [{
        area: [0, 20, 3, 8],
        art: 'reef-round'
      }, {
        area: [6, 14, 4, 4],
        art: 'reef-crest'
      }, {
        area: [10, 21, 8, 4],
        art: 'reef-broad'
      }, {
        area: [10, 5, 7, 4],
        art: 'reef-broad'
      }, {
        area: [14, 12, 3, 6],
        art: 'reef-round'
      }, {
        area: [20, 18, 6, 6],
        art: 'reef-round'
      }, {
        area: [21, 6, 3, 4],
        art: 'reef-crest'
      }, {
        area: [25, 11, 7, 4],
        art: 'reef-broad'
      }, {
        area: [28, 3, 5, 4],
        art: 'reef-round'
      }, {
        area: [35, 0, 5, 6],
        art: 'reef-round'
      }, {
        area: [34, 16, 5, 3],
        art: 'reef-broad'
      }, {
        area: [36, 8, 4, 2],
        art: 'reef-crest'
      }, {
        area: [43, 0, 6, 7],
        art: 'reef-broad'
      }, {
        area: [39, 12, 8, 5],
        art: 'reef-crest'
      }, {
        area: [50, 10, 6, 5],
        art: 'reef-round'
      }, {
        area: [48, 17, 7, 6],
        art: 'reef-broad'
      }, {
        area: [28, 29, 8, 5],
        art: 'reef-broad'
      }, {
        area: [42, 26, 8, 6],
        art: 'reef-crest'
      }]);
      var sea = map('a', function (p) {
        for (var _i2 = 0, _SEA_REEFS = SEA_REEFS; _i2 < _SEA_REEFS.length; _i2++) {
          var _SEA_REEFS$_i2$area = _SEA_REEFS[_i2].area,
            _x = _SEA_REEFS$_i2$area[0],
            _y = _SEA_REEFS$_i2$area[1],
            _width = _SEA_REEFS$_i2$area[2],
            _height = _SEA_REEFS$_i2$area[3];
          p(_x, _y, _width, _height, 'r');
          if (_width > 2 && _height > 2) {
            p(_x, _y, 1, 1, 'a');
            p(_x + _width - 1, _y + _height - 1, 1, 1, 'a');
          }
        }
        p(0, 23, 4, 1, '=');
        p(54, 8, 4, 1, '=');
      }, 58, 36);
      var reef = map('~', function (p) {
        p(1, 19, 9, 5, ';');
        p(7, 17, 9, 5, ';');
        p(12, 13, 8, 6, ';');
        p(17, 10, 8, 5, ';');
        p(22, 7, 8, 6, ';');
        p(28, 3, 6, 7, ';');
        p(12, 20, 8, 3, ';');
        p(12, 18, 3, 3, ';');
        p(2, 20, 8, 2, 's');
        p(8, 18, 7, 2, 's');
        p(13, 15, 6, 3, 's');
        p(18, 12, 6, 2, 's');
        p(23, 9, 6, 2, 's');
        p(29, 5, 4, 4, 's');
        p(1, 26, 8, 4, ';');
        p(5, 24, 7, 4, ';');
        p(9, 22, 5, 5, ';');
        p(2, 27, 6, 2, 's');
        p(7, 25, 5, 2, 's');
        p(10, 22, 4, 3, 's');
        p(32, 6, 7, 5, ';');
        p(37, 7, 6, 4, ';');
        p(40, 4, 6, 7, ';');
        p(43, 8, 4, 5, ';');
        p(32, 7, 7, 2, 's');
        p(38, 8, 5, 2, 's');
        p(41, 5, 3, 4, 's');
        p(40, 1, 6, 3, 'r');
        p(34, 4, 5, 2, 'r');
        p(37, 10, 3, 2, 'r');
        p(42, 4, 2, 1, 'x');
        p(2, 28, 1, 1, 'x');
        p(4, 14, 3, 2, 'r');
        p(9, 11, 3, 3, 'r');
        p(14, 8, 2, 3, 'r');
        p(20, 6, 2, 2, 'r');
        p(22, 18, 3, 2, 'r');
        p(27, 15, 4, 3, 'r');
        p(20, 10, 2, 1, 'r');
        p(15, 15, 2, 1, 'r');
      }, 48, 30);
      var cave = map('#', function (p) {
        p(2, 17, 10, 7, 'm');
        p(3, 18, 8, 5, 'o');
        p(8, 13, 11, 7, 'm');
        p(9, 14, 9, 5, 'o');
        p(12, 8, 11, 8, 'm');
        p(13, 9, 9, 6, 'o');
        p(19, 5, 12, 7, 'm');
        p(20, 6, 10, 5, 'o');
        p(24, 1, 8, 7, 'm');
        p(25, 2, 6, 5, 'o');
        p(9, 18, 2, 2, 'o');
        p(13, 14, 3, 2, 'o');
        p(20, 9, 2, 3, 'o');
        p(25, 6, 3, 2, 'o');
        p(4, 11, 5, 4, '~');
        p(10, 4, 7, 4, '~');
        p(18, 13, 6, 4, '~');
        p(22, 17, 7, 3, '~');
        p(16, 10, 2, 2, 'm');
        p(24, 1, 1, 11, 'm');
        p(24, 7, 1, 1, 'o');
        p(2, 27, 11, 7, 'm');
        p(3, 28, 9, 5, 'o');
        p(10, 24, 13, 8, 'm');
        p(11, 25, 11, 6, 'o');
        p(9, 21, 7, 6, 'm');
        p(10, 21, 2, 6, 'o');
        p(12, 23, 3, 4, 'o');
        p(10, 28, 2, 3, 'o');
        p(13, 27, 5, 2, '~');
        p(14, 29, 4, 1, '~');
        p(4, 32, 2, 1, 'x');
      }, 32, 34);
      var road = map('g', function (p) {
        p(0, 0, 13, 13, 't');
        p(20, 0, 8, 5, 't');
        p(34, 1, 2, 13, 't');
        p(20, 10, 8, 4, 't');
        p(0, 17, 5, 11, 't');
        p(11, 17, 3, 5, 't');
        p(21, 17, 15, 7, 't');
        p(18, 24, 18, 4, 't');
        p(6, 21, 3, 7, 'p');
        p(7, 21, 11, 3, 'p');
        p(15, 15, 3, 8, 'p');
        p(15, 7, 3, 8, 'p');
        p(16, 7, 16, 3, 'p');
        p(29, 1, 4, 8, 'p');
        p(35, 0, 19, 28, 't');
        p(31, 8, 10, 3, 'p');
        p(39, 3, 3, 8, 'p');
        p(39, 2, 8, 3, 'p');
        p(45, 3, 3, 9, 'p');
        p(45, 9, 8, 3, 'p');
        p(50, 7, 3, 4, 'p');
        p(35, 11, 4, 3, 'g');
        p(43, 0, 2, 2, 'g');
        p(0, 14, 54, 2, '~');
        p(15, 14, 3, 2, 'p');
        for (var _i3 = 0, _ROAD_HOUSES = ROAD_HOUSES; _i3 < _ROAD_HOUSES.length; _i3++) {
          var building = _ROAD_HOUSES[_i3];
          house(p, building.x, building.y, building.width, building.door);
        }
      }, 54, 28);
      var town = map('g', function (p) {
        p(0, 0, 40, 2, 'm');
        p(0, 2, 3, 25, 'm');
        p(37, 2, 3, 25, 'm');
        p(3, 26, 14, 2, 'm');
        p(21, 26, 16, 2, 'm');
        p(4, 3, 8, 2, 't');
        p(26, 2, 8, 4, 't');
        p(4, 22, 4, 3, 't');
        p(31, 23, 5, 3, 't');
        p(12, 15, 4, 3, 't');
        p(17, 3, 5, 25, 'p');
        p(3, 10, 33, 4, 'p');
        p(6, 19, 28, 4, 'p');
        p(7, 10, 4, 11, 'p');
        p(27, 11, 5, 12, 'p');
        p(19, 7, 3, 4, 'p');
        p(23, 14, 3, 1, 'e');
        p(11, 23, 3, 1, 'e');
        p(30, 4, 4, 1, 'e');
        p(34, 16, 2, 1, 'e');
        p(15, 23, 1, 1, 'q');
        p(22, 24, 1, 1, 'q');
        p(4, 7, 6, 6, 'p');
        p(10, 5, 7, 7, 'p');
        p(16, 6, 7, 9, 'p');
        p(23, 9, 12, 5, 'p');
        p(5, 16, 6, 6, 'p');
        p(25, 19, 8, 4, 'p');
        p(11, 7, 5, 3, 'p');
        p(25, 6, 3, 4, 'p');
        p(32, 5, 2, 5, 'p');
        p(15, 15, 9, 6, 'p');
        p(17, 3, 2, 22, 'h');
        p(3, 17, 2, 4, 'm');
        p(35, 16, 2, 4, 'm');
        for (var _i4 = 0, _TOWN_HOUSES = TOWN_HOUSES; _i4 < _TOWN_HOUSES.length; _i4++) {
          var building = _TOWN_HOUSES[_i4];
          house(p, building.x, building.y, building.width, building.door);
        }
      }, 40, 28);
      var TOMB_CELLS = exports('TOMB_CELLS', {
        cellarHatch: [12, 14],
        cellarReturn: [8, 23],
        ruinSpawn: [8, 22],
        lookout: [12, 18],
        beast: [18, 11],
        lure: [30, 13],
        drain: [4, 30],
        winch: [8, 28],
        ruinCover: [30, 14],
        canalWatch: [22, 12],
        canalExit: [32, 5],
        floodBank: [16, 16],
        ridgeEntry: [31, 5],
        ridgeReturn: [5, 25],
        serpentLookout: [20, 12],
        python: [24, 8],
        grave: [29, 4],
        estateDoor: [42, 30],
        mazeReturn: [16, 25],
        mazeStair: [4, 22],
        ridgeStair: [19, 4],
        ridgeHome: [39, 30],
        steward: [15, 12],
        rearGate: [15, 4],
        rearReturn: [16, 24],
        graveRecord: [14, 5]
      });
      var CELLAR = [{
        art: 'baskets',
        at: [6, 6],
        size: [2, 1]
      }, {
        art: 'bed',
        at: [14, 7],
        size: [3, 1]
      }, {
        art: 'brazier',
        at: [9, 7],
        size: [1, 1]
      }, {
        art: 'shrine-mat',
        at: [8, 9],
        size: [4, 2]
      }, {
        art: 'shelf',
        at: [15, 11],
        size: [2, 1]
      }];
      var FIREWORKS = [{
        art: 'counter',
        at: [10, 6],
        size: [3, 1]
      }, {
        art: 'firework-rack',
        at: [7, 7],
        size: [2, 2]
      }, {
        art: 'firework-rack',
        at: [15, 6],
        size: [2, 2]
      }, {
        art: 'workbench',
        at: [14, 10],
        size: [3, 1]
      }, {
        art: 'baskets',
        at: [7, 11],
        size: [2, 1]
      }];
      var CLEARING_DEBRIS = exports('CLEARING_DEBRIS', [[9, 14], [6, 19], [13, 21], [19, 15], [22, 11], [24, 19], [27, 16], [33, 12], [34, 22], [15, 24], [16, 26], [11, 28], [5, 31], [5, 25], [12, 24]]);
      var ruins = map('t', function (p) {
        var _loop = function _loop() {
          var _step$value = _step.value,
            y = _step$value[0],
            row = _step$value[1];
          row.forEach(function (tile, x) {
            return p(x, y, 1, 1, tile === 'd' ? 'q' : tile);
          });
        };
        for (var _iterator = _createForOfIteratorHelperLoose(town.entries()), _step; !(_step = _iterator()).done;) {
          _loop();
        }
        p(4, 24, 9, 3, 'p');
        p(11, 25, 4, 4, 'p');
        p(6, 28, 8, 2, 'p');
        p(3, 29, 5, 3, 'p');
        p(4, 30, 1, 1, 'x');
        p(4, 23, 2, 2, 'm');
        p(6, 25, 4, 3, 'm');
        p(8, 30, 7, 2, 'm');
        p(14, 27, 4, 3, 'm');
        p(35, 8, 6, 8, 'p');
        p(37, 11, 5, 2, 'r');
        p(38, 8, 4, 2, 'm');
        p(39, 14, 2, 3, 'm');
        p(29, 7, 4, 3, 'g');
        p(29, 10, 4, 1, 'p');
        for (var _i5 = 0, _CLEARING_DEBRIS = CLEARING_DEBRIS; _i5 < _CLEARING_DEBRIS.length; _i5++) {
          var _CLEARING_DEBRIS$_i = _CLEARING_DEBRIS[_i5],
            _x2 = _CLEARING_DEBRIS$_i[0],
            _y2 = _CLEARING_DEBRIS$_i[1];
          p(_x2, _y2, 1, 1, 'q');
        }
        for (var _i6 = 0, _RUIN_HOUSES = RUIN_HOUSES; _i6 < _RUIN_HOUSES.length; _i6++) {
          var building = _RUIN_HOUSES[_i6];
          house(p, building.x, building.y, building.width, building.door);
        }
        p.apply(void 0, TOMB_CELLS.cellarReturn.concat([1, 1, 'x']));
      }, 44, 34);
      var drain = map('m', function (p) {
        p(2, 20, 11, 6, 'o');
        p(8, 17, 6, 5, 'o');
        p(12, 17, 9, 3, 'o');
        p(17, 14, 4, 4, 'o');
        p(19, 11, 5, 4, 'o');
        p(22, 9, 9, 4, 'o');
        p(28, 5, 6, 6, 'o');
        p(31, 5, 3, 1, 'x');
        p(3, 15, 9, 2, '~');
        p(6, 16, 2, 4, '~');
        p(15, 9, 4, 7, '~');
        p(23, 15, 7, 3, '~');
        p(30, 13, 4, 3, '~');
        p(17, 15, 1, 2, '=');
        p(18, 15, 1, 2, '~');
        p(19, 15, 1, 2, '~');
        p(25, 10, 2, 2, 'q');
        p(25, 8, 2, 2, 'r');
      }, 36, 28);
      var floodRoad = map('t', function (p) {
        p(2, 18, 12, 7, 'g');
        p(3, 20, 10, 3, 'p');
        p(11, 17, 6, 5, 'p');
        p(2, 30, 15, 4, 'p');
        p(14, 26, 4, 7, 'p');
        p(9, 24, 7, 4, 'p');
        p(9, 22, 3, 4, 'p');
        p(4, 25, 4, 4, '~');
        p(1, 7, 17, 8, '~');
        p(3, 14, 13, 3, '~');
        p(12, 2, 7, 13, '~');
        p(17, 7, 7, 8, '~');
        p(17, 15, 7, 4, ';');
        p(19, 12, 7, 4, ';');
        p(23, 10, 5, 4, 'p');
        p(25, 7, 6, 5, 'p');
        p(29, 5, 4, 5, 'p');
        p(16, 16, 3, 2, 'p');
        p(12, 14, 2, 2, 'r');
        p(2, 16, 7, 2, 'r');
        p(17, 13, 2, 2, 'r');
        p(29, 5, 3, 1, 'x');
      }, 38, 36);
      var ridge = map('t', function (p) {
        p(2, 20, 11, 7, 'g');
        p(3, 23, 9, 2, 'p');
        p(9, 17, 4, 7, 'p');
        p(10, 15, 12, 3, ';');
        p(18, 12, 5, 5, 's');
        p(14, 10, 9, 3, ';');
        p(13, 5, 4, 7, 's');
        p(15, 4, 18, 3, 's');
        p(22, 6, 9, 4, 'm');
        p(22, 6, 2, 4, 's');
        p(12, 14, 5, 1, 'r');
        p(5, 18, 3, 2, 'r');
        p(23, 12, 5, 7, 'r');
        p(30, 1, 4, 2, 'r');
        p(34, 8, 4, 5, 'g');
        p(36, 15, 5, 6, 'g');
        p(31, 23, 6, 3, 'g');
        p(31, 4, 5, 3, 's');
        p(33, 5, 3, 9, 's');
        p(33, 12, 7, 3, 'p');
        p(37, 14, 3, 9, 'p');
        p(33, 20, 6, 3, ';');
        p(31, 21, 4, 7, 'p');
        p(32, 26, 8, 3, 'p');
        p(38, 27, 3, 4, 'p');
        p(35, 15, 2, 3, 'r');
        p(40, 23, 2, 3, 'r');
        p(35, 23, 1, 2, 'r');
        p.apply(void 0, TOMB_CELLS.grave.concat([1, 1, 'x']));
        p(5, 25, 1, 1, 'x');
        p.apply(void 0, TOMB_CELLS.ridgeStair.concat([1, 1, 'x']));
        p.apply(void 0, TOMB_CELLS.ridgeHome.concat([1, 1, 'x']));
      }, 43, 33);
      var tombMaze = map('m', function (p) {
        p(2, 23, 8, 7, 'o');
        p(3, 28, 4, 3, 'o');
        p(7, 26, 11, 3, 'o');
        p(4, 22, 2, 2, 'o');
        p.apply(void 0, TOMB_CELLS.mazeStair.concat([1, 1, 'x']));
        p(15, 19, 3, 9, 'o');
        p(7, 18, 11, 3, 'o');
        p(6, 11, 3, 9, 'o');
        p(6, 10, 18, 3, 'o');
        p(22, 12, 3, 8, 'o');
        p(23, 18, 9, 3, 'o');
        p(30, 6, 3, 13, 'o');
        p(26, 5, 7, 3, 'o');
        p(24, 3, 9, 3, 'o');
        p(2, 12, 5, 3, 'o');
        p(3, 7, 3, 6, 'o');
        p(19, 7, 4, 4, 'o');
        p(22, 4, 2, 4, 'o');
        p(18, 27, 7, 3, 'o');
        p(23, 25, 3, 3, 'o');
        p(28, 5, 2, 1, 'm');
        p(32, 3, 8, 3, 'o');
        p(37, 6, 3, 16, 'o');
        p(34, 20, 6, 3, 'o');
        p(34, 22, 3, 9, 'o');
        p(37, 3, 3, 2, 'm');
        p(34, 29, 9, 3, 'o');
        p(39, 14, 4, 3, 'o');
        p(42, 30, 1, 1, 'x');
      }, 45, 36);
      var passage = function passage(id, label, point) {
        return {
          id: id,
          label: label,
          point: point,
          onStep: true,
          entrance: true
        };
      };
      var event = function event(id, label, point) {
        return {
          id: id,
          label: label,
          point: point,
          onStep: true
        };
      };
      var prop = function prop(id, label, point, sprite) {
        return {
          id: id,
          label: label,
          point: point,
          sprite: sprite
        };
      };
      var courtDoor = function courtDoor(zone, label, point, spawn) {
        return _extends({}, passage("court:" + zone, label, point), {
          transfer: {
            zone: zone,
            spawn: spawn
          }
        });
      };
      var decoration = function decoration(art, at, height, name) {
        return {
          art: art,
          at: at,
          height: height,
          name: name
        };
      };
      var posts = function posts() {
        for (var _len = arguments.length, cells = new Array(_len), _key = 0; _key < _len; _key++) {
          cells[_key] = arguments[_key];
        }
        return cells.map(function (at) {
          return decoration('manor-post', at, 78);
        });
      };
      function court(name, spawn, size, layout, places, courtDecor) {
        var floor = map.apply(void 0, ['#', function (p) {
          layout(p);
          for (var _iterator2 = _createForOfIteratorHelperLoose(places), _step2; !(_step2 = _iterator2()).done;) {
            var place = _step2.value;
            if (place.entrance) p.apply(void 0, place.point.concat([1, 1, 'x']));
          }
        }].concat(size));
        for (var _iterator3 = _createForOfIteratorHelperLoose(courtDecor), _step3; !(_step3 = _iterator3()).done;) {
          var item = _step3.value;
          if (item.art !== 'manor-post') continue;
          var _item$at = item.at,
            _x3 = _item$at[0],
            _y3 = _item$at[1];
          if (floor[_y3][_x3] !== 'm') floor[_y3][_x3] = floor[_y3][_x3] === 'u' ? 'j' : 'q';
        }
        var _loop2 = function _loop2() {
          var _step4$value = _step4.value,
            y = _step4$value[0],
            row = _step4$value[1];
          var _loop3 = function _loop3() {
            var _step5$value = _step5.value,
              x = _step5$value[0],
              tile = _step5$value[1];
            if (tile !== '#') return 1; // continue
            var rim = DIRECTIONS.some(function (_ref2) {
              var _floor;
              var dx = _ref2[0],
                dy = _ref2[1];
              var neighbor = (_floor = floor[y + dy]) == null ? void 0 : _floor[x + dx];
              return neighbor && neighbor !== '#' && neighbor !== 'm';
            });
            if (rim) row[x] = 'm';
          };
          for (var _iterator5 = _createForOfIteratorHelperLoose(row.entries()), _step5; !(_step5 = _iterator5()).done;) {
            if (_loop3()) continue;
          }
        };
        for (var _iterator4 = _createForOfIteratorHelperLoose(floor.entries()), _step4; !(_step4 = _iterator4()).done;) {
          _loop2();
        }
        var doorwayArt = places.filter(function (place) {
          return place.entrance && !courtDecor.some(function (item) {
            return item.art === 'manor-gatehouse' && distance(item.at, place.point) === 0;
          });
        }).map(function (place) {
          return decoration('manor-portal', place.point, 103);
        });
        return {
          name: name,
          spawn: spawn,
          places: places,
          courtDecor: [].concat(courtDecor, doorwayArt),
          floor: floor
        };
      }
      var TOMB_COURTS = exports('TOMB_COURTS', {
        'tomb-estate': court('地下府门', [16, 24], [33, 28], function (p) {
          p(5, 7, 23, 17, 'o');
          p(13, 5, 7, 21, 'p');
          p(7, 13, 5, 5, 'g');
          p(21, 13, 5, 5, 'g');
          p(8, 14, 3, 2, 'n');
          p(22, 14, 3, 2, 'n');
          p(7, 8, 5, 3, 'u');
          p(21, 8, 5, 3, 'u');
          p(7, 9, 2, 1, 'j');
          p(24, 9, 2, 1, 'j');
        }, [passage('maze-return', '回石迷宫', TOMB_CELLS.mazeReturn), courtDoor('tomb-court', '进前院', [16, 5], [17, 23]), chest('tomb-gate-cache', '墙角的旧箱', [7, 11])], [decoration('manor-gatehouse', [16, 5], 178, '府门'), decoration('manor-cloister', [9, 7], 96), decoration('manor-cloister', [23, 7], 96)].concat(posts([7, 10], [11, 11], [21, 11], [25, 11]), [decoration('manor-bamboo', [9, 15], 82), decoration('manor-bamboo', [23, 15], 82), decoration('baskets', [8, 9], 49), decoration('shelf', [25, 9], 59), decoration('cave-lantern', [12, 8], 48), decoration('cave-lantern', [20, 8], 48)])),
        'tomb-court': court('府邸前院', [17, 23], [36, 28], function (p) {
          p(5, 7, 25, 17, 'o');
          p(15, 4, 5, 21, 'p');
          p(7, 8, 3, 14, 'u');
          p(25, 8, 3, 14, 'u');
          p(10, 11, 4, 8, 'g');
          p(21, 11, 4, 8, 'g');
          p(11, 12, 2, 5, '~');
          p(22, 12, 2, 5, '~');
          p(10, 10, 2, 1, 'n');
          p(23, 10, 2, 1, 'n');
          p(11, 19, 2, 1, 'n');
          p(22, 19, 2, 1, 'n');
        }, [courtDoor('tomb-estate', '回府门', [17, 24], [16, 6]), courtDoor('tomb-inner', '去二门', [17, 4], [16, 23]), chest('tomb-court-cache', '连廊尽头的旧箱', [28, 10])], [decoration('manor-gatehouse', [17, 4], 170, '二门'), decoration('manor-cloister', [8, 7], 97), decoration('manor-cloister', [26, 7], 97)].concat(posts([6, 11], [9, 11], [6, 16], [9, 16], [6, 21], [9, 21], [25, 11], [28, 11], [25, 16], [28, 16], [25, 21], [28, 21]), [decoration('manor-bamboo', [11, 10], 75), decoration('manor-bamboo', [24, 10], 75), decoration('manor-bamboo', [12, 19], 73), decoration('manor-bamboo', [23, 19], 73), decoration('cave-lantern', [8, 20], 46), decoration('cave-lantern', [26, 20], 46)])),
        'tomb-inner': court('二门夹院', [16, 23], [33, 27], function (p) {
          p(5, 7, 23, 17, 'o');
          p(14, 5, 5, 20, 'p');
          p(7, 10, 5, 7, 'u');
          p(21, 10, 5, 7, 'u');
          p(7, 10, 5, 1, 'm');
          p(21, 10, 5, 1, 'm');
          p(7, 11, 2, 1, 'j');
          p(24, 11, 2, 1, 'j');
          p(13, 18, 7, 1, 'q');
          p(9, 20, 3, 2, 'g');
          p(21, 20, 3, 2, 'g');
          p(10, 20, 1, 1, 'n');
          p(22, 20, 1, 1, 'n');
        }, [courtDoor('tomb-court', '回前院', [16, 24], [17, 5]), courtDoor('tomb-hall', '去前堂', [16, 5], [15, 22]), chest('tomb-inner-cache', '值房旧箱', [25, 14])], [decoration('manor-cloister', [9, 7], 76), decoration('manor-cloister', [23, 7], 76), decoration('manor-lattice', [9, 10], 58), decoration('manor-lattice', [23, 10], 58)].concat(posts([7, 16], [11, 16], [21, 16], [25, 16]), [decoration('shelf', [8, 11], 57), decoration('baskets', [24, 11], 55), decoration('manor-bamboo', [10, 20], 55), decoration('manor-bamboo', [22, 20], 55), decoration('room-screen', [16, 18], 109), decoration('manor-gatehouse', [16, 5], 162, '前堂')])),
        'tomb-hall': court('府邸前堂', [15, 22], [33, 27], function (p) {
          p(7, 7, 17, 15, 'u');
          p(13, 4, 5, 4, 'p');
          p(13, 21, 5, 3, 'p');
          p(3, 14, 6, 3, 'p');
          p(23, 14, 6, 3, 'p');
          p(21, 8, 6, 4, 'u');
          p(14, 10, 3, 10, 'k');
          p(9, 8, 3, 1, 'j');
          p(19, 8, 3, 1, 'j');
          p(13, 8, 5, 2, 'k');
          p(10, 12, 2, 2, 'j');
          p(19, 12, 2, 2, 'j');
          p(10, 17, 2, 2, 'j');
          p(19, 17, 2, 2, 'j');
        }, [courtDoor('tomb-inner', '回二门', [15, 23], [16, 6]), courtDoor('tomb-west', '去西厢房', [3, 15], [26, 20]), courtDoor('tomb-east', '去东厢房', [28, 15], [4, 19]), courtDoor('tomb-quarters', '去后寝', [15, 4], [15, 26]), prop('tomb-portrait', '残旧的画像', [15, 9], 'ancestral-scroll'), chest('tomb-hall-cache', '屏风后的旧箱', [26, 10])], [decoration('manor-lattice', [9, 7], 74), decoration('manor-lattice', [21, 7], 74)].concat(posts([8, 10], [22, 10], [8, 19], [22, 19]), [decoration('shelf', [10, 8], 63), decoration('shelf', [20, 8], 63), decoration('tea-table', [10, 13], 76), decoration('tea-table', [20, 13], 76), decoration('brazier', [10, 18], 49), decoration('brazier', [20, 18], 49), decoration('room-screen', [24, 8], 70)])),
        'tomb-west': court('西厢 · 书房', [26, 20], [32, 25], function (p) {
          p(4, 7, 23, 15, 'u');
          p(23, 18, 5, 4, 'p');
          p(4, 13, 23, 1, 'm');
          p(13, 13, 4, 1, 'u');
          p(6, 8, 3, 1, 'j');
          p(11, 8, 3, 1, 'j');
          p(20, 8, 5, 1, 'j');
          p(8, 16, 3, 2, 'j');
          p(18, 17, 3, 2, 'j');
        }, [courtDoor('tomb-hall', '回前堂', [27, 20], [4, 15]), prop('tomb-manuscript', '散落的治水手稿', [14, 10], 'bound-manuscripts'), chest('tomb-west-cache', '西厢木箱', [4, 19])], [decoration('manor-lattice', [7, 7], 65), decoration('manor-lattice', [23, 7], 65), decoration('manor-lattice', [8, 13], 51), decoration('manor-lattice', [22, 13], 51), decoration('shelf', [7, 8], 79), decoration('shelf', [12, 8], 79), decoration('shelf', [22, 8], 84), decoration('tea-table', [9, 17], 69), decoration('room-screen', [19, 18], 73)]),
        'tomb-east': court('东厢 · 丹房', [4, 19], [33, 26], function (p) {
          p(4, 7, 24, 15, 'o');
          p(13, 7, 7, 15, 'p');
          p(3, 18, 6, 4, 'p');
          p(4, 14, 24, 1, 'm');
          p(13, 14, 7, 1, 'p');
          p(6, 9, 3, 2, 'q');
          p(23, 9, 3, 2, 'q');
          p(11, 16, 3, 2, 'q');
          p(22, 16, 3, 2, 'q');
        }, [courtDoor('tomb-hall', '回前堂', [3, 19], [27, 15]), prop('tomb-furnace', '封住的炼丹炉', [16, 9], 'alchemy-furnace'), chest('tomb-east-cache', '东厢木箱', [27, 19])], [decoration('manor-lattice', [8, 7], 65), decoration('manor-lattice', [24, 7], 65), decoration('manor-lattice', [8, 14], 53), decoration('manor-lattice', [24, 14], 53), decoration('workbench', [7, 10], 73), decoration('baskets', [24, 10], 63), decoration('counter', [12, 17], 74), decoration('shelf', [23, 17], 80)]),
        'tomb-quarters': court('府邸后寝', [15, 26], [34, 30], function (p) {
          p(6, 7, 19, 7, 'o');
          p(13, 4, 5, 24, 'p');
          p(4, 14, 23, 10, 'u');
          p(14, 19, 3, 4, 'k');
          p(10, 14, 1, 10, 'm');
          p(20, 14, 1, 10, 'm');
          p(10, 20, 1, 2, 'x');
          p(20, 20, 1, 2, 'x');
          p(4, 14, 6, 1, 'm');
          p(21, 14, 6, 1, 'm');
          p(11, 14, 2, 1, 'm');
          p(18, 14, 2, 1, 'm');
          p(14, 18, 3, 1, 'j');
          p(5, 16, 3, 2, 'j');
          p(22, 16, 4, 2, 'j');
          p(5, 19, 2, 1, 'j');
          p(24, 19, 2, 1, 'j');
          p(6, 12, 3, 1, 'n');
          p(22, 12, 3, 1, 'n');
        }, [courtDoor('tomb-hall', '回前堂', [15, 27], [15, 5]), event('paper-steward-watch', '管家守着的门廊', TOMB_CELLS.steward), _extends({}, passage('rear-gate', '后院锁门', TOMB_CELLS.rearGate), {
          transfer: {
            zone: 'tomb-rear',
            spawn: [16, 23]
          }
        }), chest('tomb-quarters-cache', '榻旁的旧箱', [5, 21])], [decoration('manor-gatehouse', TOMB_CELLS.rearGate, 166, '后院门'), decoration('manor-cloister', [8, 7], 68), decoration('manor-cloister', [22, 7], 68), decoration('manor-bamboo', [7, 12], 74), decoration('manor-bamboo', [23, 12], 74), decoration('manor-lattice', [7, 14], 82), decoration('manor-lattice', [23, 14], 82)].concat(posts([10, 19], [10, 22], [20, 19], [20, 22]), [decoration('room-screen', [15, 18], 94), decoration('manor-canopy', [23, 17], 119), decoration('tea-table', [6, 17], 70), decoration('shelf', [6, 19], 55), decoration('baskets', [25, 19], 48)])),
        'tomb-rear': court('府邸后院', [16, 23], [34, 28], function (p) {
          p(6, 8, 23, 16, 'o');
          p(14, 5, 7, 20, 'p');
          p(9, 11, 16, 8, '~');
          p(15, 11, 4, 8, '=');
          p(7, 10, 2, 10, 'g');
          p(26, 10, 2, 10, 'g');
          p(7, 13, 1, 1, 'n');
          p(27, 13, 1, 1, 'n');
          p(8, 21, 2, 1, 'n');
          p(25, 21, 2, 1, 'n');
        }, [_extends({}, passage('rear-return', '回后寝', TOMB_CELLS.rearReturn), {
          transfer: {
            zone: 'tomb-quarters',
            spawn: [15, 5]
          }
        }), courtDoor('tomb-tower', '进后罩楼', [17, 5], [14, 20]), chest('tomb-rear-cache', '池后石箱', [27, 12])], [decoration('manor-gatehouse', [17, 5], 165, '后罩楼'), decoration('manor-cloister', [9, 8], 75), decoration('manor-cloister', [25, 8], 75)].concat(posts([7, 9], [27, 9], [7, 17], [27, 17]), [decoration('manor-bamboo', [7, 13], 75), decoration('manor-bamboo', [27, 13], 75), decoration('manor-bamboo', [9, 21], 64), decoration('manor-bamboo', [25, 21], 64)])),
        'tomb-tower': court('府邸后罩楼', [14, 20], [30, 25], function (p) {
          p(10, 18, 9, 4, 'p');
          p(6, 5, 17, 14, 'u');
          p(11, 5, 7, 4, 'p');
          p(13, 9, 3, 10, 'k');
          p(8, 8, 3, 1, 'j');
          p(18, 8, 3, 1, 'j');
          p(9, 14, 2, 2, 'j');
          p(18, 14, 2, 2, 'j');
        }, [courtDoor('tomb-rear', '回后院', [14, 21], [17, 6]), prop('grave-record', '榻上枯骨与手记', TOMB_CELLS.graveRecord, 'grave-scholar'), chest('tomb-tower-cache', '罗帐角落的旧箱', [21, 11])], [decoration('manor-lattice', [9, 5], 63), decoration('manor-lattice', [19, 5], 63), decoration('room-screen', [9, 8], 90), decoration('room-screen', [19, 8], 90), decoration('shelf', [10, 15], 68), decoration('shelf', [19, 15], 68)])
      });
      function isTombCourt(zone) {
        return Object.prototype.hasOwnProperty.call(TOMB_COURTS, zone);
      }
      var REGIONAL_SCENERY = exports('REGIONAL_SCENERY', {
        harbor: [decoration('fishing-rack', [22.6, 14], 91), decoration('fishing-rack', [25.7, 15], 74), decoration('fish-booth', [20.5, 7], 78), decoration('baskets', [2, 18], 54), decoration('fish-booth', [3.8, 9], 62), decoration('boat', [29, 15.5], 55), decoration('mountain-ledge', [.6, 10], 96), decoration('mountain-ledge', [.4, 14], 85)],
        town: [decoration('tower', [1, 10], 117), decoration('tower', [38, 15], 112), decoration('brazier', [14, 23], 50), decoration('brazier', [23, 24], 50), decoration('market', [34.7, 17], 89), decoration('cave-lantern', [11, 9], 39), decoration('cave-lantern', [15, 9], 39)],
        'town-ruins': [decoration('street-rubble', [15, 7], 70), decoration('street-rubble', [36, 16], 100), decoration('street-cover', [2.7, 19], 85)],
        road: [decoration('mountain-ledge', [3, 22], 173), decoration('mountain-ledge', [11, 15], 113), decoration('mountain-ledge', [10, 6], 156), decoration('mountain-ledge', [36, 8], 177), decoration('mountain-ledge', [43, 11], 137), decoration('mountain-ledge', [48, 4], 170), decoration('mountain-ledge', [35, 17], 129)],
        'flood-road': [decoration('flood-wreck', [13.4, 15.5], 109), decoration('mountain-ledge', [3, 18], 106), decoration('mountain-ledge', [24, 15], 148), decoration('mountain-ledge', [32, 11], 175), decoration('flood-wreck', [7, 13], 62)],
        'serpent-ridge': [decoration('mountain-ledge', [5, 18], 157), decoration('mountain-ledge', [14, 14], 133), decoration('mountain-ledge', [25.5, 14], 187), decoration('mountain-ledge', [28, 8], 102), decoration('mountain-ledge', [30, 16], 115), decoration('reef-broad', [25, 18], 96), decoration('mountain-ledge', [31, 3], 115), decoration('cave-mouth', TOMB_CELLS.ridgeStair, 99), decoration('mountain-ledge', [36.7, 8], 90), decoration('mountain-ledge', [41.4, 18], 124), decoration('mountain-ledge', [35.6, 24], 90), decoration('mountain-ledge', [41, 30], 104), decoration('reef-crest', [32, 7.3], 44), decoration('reef-round', [36.3, 17], 39), decoration('reef-crest', [35.3, 29], 45)],
        reef: [decoration('reef-crest', [19, 10], 84), decoration('reef-round', [35, 5], 71), decoration('reef-broad', [45, 6], 89)],
        cave: [decoration('reef-broad', [17, 9], 59), decoration('reef-crest', [7, 15], 64), decoration('reef-crest', [12, 24], 85), decoration('reef-broad', [21, 16], 86)],
        'town-drain': [decoration('street-rubble', [23, 14], 50), decoration('sluice-grate', [16, 16], 54)],
        'tomb-maze': [decoration('street-rubble', [38, 5], 48), decoration('cave-lantern', [33, 20], 54), decoration('manor-gatehouse', TOMB_CELLS.estateDoor, 157, '府门'), decoration('manor-portal', TOMB_CELLS.mazeStair, 95)]
      });
      function interior(room, furniture, places) {
        var floor = map('#', function (p) {
          p.apply(void 0, ROOM_BOUNDS.walls.concat(['m']));
          p.apply(void 0, ROOM_BOUNDS.floor.concat(['u']));
          p.apply(void 0, ROOM_BOUNDS.door.concat([room === 'town-cellar' ? 'x' : 'd']));
          for (var _iterator6 = _createForOfIteratorHelperLoose(furniture), _step6; !(_step6 = _iterator6()).done;) {
            var _prop = _step6.value;
            if (!isFloorCover(_prop.art)) p(_prop.at[0], _prop.at[1], _prop.size[0], _prop.size[1], 'q');
          }
        });
        return {
          name: room === 'town-cellar' ? '临川地窖' : HOUSES.find(function (house) {
            return house.room === room;
          }).name,
          spawn: room === 'town-cellar' ? [12, 9] : [12, 13],
          floor: floor,
          furniture: furniture,
          places: places
        };
      }
      var FORGE = [{
        art: 'smith-hearth',
        at: [7, 6],
        size: [3, 2]
      }, {
        art: 'counter',
        at: [12, 6],
        size: [3, 1]
      }, {
        art: 'workbench',
        at: [15, 9],
        size: [2, 1]
      }, {
        art: 'baskets',
        at: [7, 11],
        size: [1, 1]
      }];
      var TAILOR = [{
        art: 'counter',
        at: [10, 6],
        size: [3, 1]
      }, {
        art: 'cloth-display',
        at: [7, 8],
        size: [3, 2]
      }, {
        art: 'cloth-display',
        at: [15, 7],
        size: [2, 2]
      }, {
        art: 'shelf',
        at: [15, 11],
        size: [2, 1]
      }];
      var JEWELER = [{
        art: 'jewel-display',
        at: [7, 7],
        size: [3, 2]
      }, {
        art: 'counter',
        at: [11, 6],
        size: [3, 1]
      }, {
        art: 'jewel-display',
        at: [14, 9],
        size: [3, 2]
      }, {
        art: 'shelf',
        at: [15, 6],
        size: [2, 1]
      }];
      var CLINIC = [{
        art: 'bed',
        at: [7, 7],
        size: [2, 1]
      }, {
        art: 'bed',
        at: [8, 11],
        size: [2, 1]
      }, {
        art: 'medicine-cabinet',
        at: [14, 6],
        size: [3, 1]
      }, {
        art: 'exam-table',
        at: [14, 10],
        size: [3, 1]
      }, {
        art: 'rug',
        at: [11, 11],
        size: [3, 3]
      }];
      var INN = [{
        art: 'counter',
        at: [9, 6],
        size: [3, 1]
      }, {
        art: 'tea-table',
        at: [7, 10],
        size: [2, 1]
      }, {
        art: 'shelf',
        at: [6, 6],
        size: [2, 1]
      }, {
        art: 'bed',
        at: [15, 6],
        size: [2, 1]
      }, {
        art: 'room-screen',
        at: [14, 8],
        size: [3, 1]
      }, {
        art: 'rug',
        at: [10, 9],
        size: [5, 3]
      }];
      var SHRINE = [{
        art: 'shrine-altar',
        at: [11, 5],
        size: [2, 2]
      }, {
        art: 'cave-lantern',
        at: [10, 6],
        size: [1, 1]
      }, {
        art: 'brazier',
        at: [12, 10],
        size: [1, 1]
      }, {
        art: 'baskets',
        at: [16, 7],
        size: [1, 1]
      }, {
        art: 'shrine-mat',
        at: [8, 9],
        size: [2, 1]
      }, {
        art: 'shrine-mat',
        at: [13, 9],
        size: [3, 1]
      }];
      var OFFICE = [{
        art: 'room-screen',
        at: [10, 5],
        size: [4, 1]
      }, {
        art: 'counter',
        at: [10, 7],
        size: [4, 1]
      }, {
        art: 'rug',
        at: [10, 8],
        size: [4, 4]
      }, {
        art: 'shelf',
        at: [6, 6],
        size: [2, 1]
      }, {
        art: 'shelf',
        at: [16, 6],
        size: [2, 1]
      }, {
        art: 'cave-lantern',
        at: [8, 8],
        size: [1, 1]
      }, {
        art: 'cave-lantern',
        at: [15, 8],
        size: [1, 1]
      }];
      var RESIDENCE = [{
        art: 'bed',
        at: [14, 6],
        size: [3, 1]
      }, {
        art: 'room-screen',
        at: [14, 8],
        size: [3, 1]
      }, {
        art: 'tea-table',
        at: [8, 9],
        size: [3, 1]
      }, {
        art: 'baskets',
        at: [6, 6],
        size: [2, 1]
      }];
      var WAREHOUSE = [{
        art: 'merchandise',
        at: [6, 6],
        size: [4, 2]
      }, {
        art: 'shelf',
        at: [15, 6],
        size: [3, 1]
      }, {
        art: 'merchandise',
        at: [15, 8],
        size: [3, 1]
      }, {
        art: 'baskets',
        at: [6, 10],
        size: [2, 1]
      }, {
        art: 'workbench',
        at: [14, 11],
        size: [3, 1]
      }];
      var officeCache = chest('county-forgotten-cache', '半敞的官箱', [17, 9]);
      var residenceCache = chest('town-residence-cache', '屏风后的木箱', [17, 7]);
      var warehouseCache = chest('town-warehouse-cache', '货架旁的小箱', [17, 10]);
      var innkeeper = {
        id: 'innkeeper',
        label: '客舍掌柜',
        point: [12, 8],
        sprite: 'innkeeper'
      };
      var forgeKeeper = {
        id: 'forge',
        label: '铁匠',
        point: [12, 8],
        sprite: 'forge-smith'
      };
      var tailorKeeper = {
        id: 'tailor',
        label: '布铺掌柜',
        point: [12, 8],
        sprite: 'cloth-merchant'
      };
      var jewelKeeper = {
        id: 'jeweler',
        label: '首饰铺掌柜',
        point: [11, 8],
        sprite: 'jeweler'
      };
      var physician = {
        id: 'physician',
        label: '医馆掌柜',
        point: [12, 10],
        sprite: 'apothecary'
      };
      var ZONES = exports('ZONES', _extends({
        harbor: {
          name: '渔灯埠',
          spawn: [11, 12],
          floor: harbor,
          places: [{
            id: 'depart',
            label: '出海码头',
            point: ROUTE_CELLS.harborDock,
            onStep: true,
            entrance: true
          }, passage('harbor-ridge', '西侧上山路', HARBOR_RIDGE), chest('harbor-bank-cache', '南坡木箱', [26, 23]), {
            id: 'village-exit',
            label: '前往北坡官道',
            point: ROUTE_CELLS.harborRoad,
            onStep: true,
            entrance: true
          }]
        },
        sea: {
          name: '渔灯埠外海',
          spawn: offset(ROUTE_CELLS.seaDock, [1, 0]),
          floor: sea,
          places: [{
            id: 'dock-home',
            label: '渔灯埠码头',
            point: ROUTE_CELLS.seaDock,
            onStep: true,
            entrance: true
          }, {
            id: 'reef-shore',
            label: '北礁泊船处',
            point: ROUTE_CELLS.seaShore,
            onStep: true,
            entrance: true
          }]
        },
        reef: {
          name: '北礁浅湾',
          spawn: offset(ROUTE_CELLS.reefDock, [1, 0]),
          floor: reef,
          places: [{
            id: 'reef-exit',
            label: '登船出海',
            point: ROUTE_CELLS.reefDock,
            onStep: true,
            entrance: true
          }, _extends({}, event('wreck', '搁浅的渡船', ROUTE_CELLS.reefWreck), {
            approachRadius: 2
          }), {
            id: 'cave-mouth',
            label: '北礁潮洞入口',
            point: ROUTE_CELLS.reefCave,
            onStep: true,
            entrance: true
          }, chest('reef-cache', '潮滩遗箱', [18, 21]), chest('reef-nook-cache', '浅湾遗箱', [8, 23]), chest('outer-bank-cache', '外礁漂流箱', [46, 12])]
        },
        cave: {
          name: '北礁潮洞',
          spawn: offset(ROUTE_CELLS.caveMouth, [1, -1]),
          floor: cave,
          places: [{
            id: 'cave-exit',
            label: '离开潮洞',
            point: ROUTE_CELLS.caveMouth,
            onStep: true,
            entrance: true
          }, {
            id: 'cave-guard',
            label: '蟹王守着的窄口',
            point: ROUTE_CELLS.caveGuard,
            onStep: true
          }, {
            id: 'found',
            label: '阿爹',
            point: ROUTE_CELLS.caveFamily,
            sprite: 'boatfather'
          }, {
            id: 'brother',
            label: '石榴哥哥',
            point: ROUTE_CELLS.caveBrother,
            sprite: 'brother'
          }, chest('cave-cache', '旧补给箱', [16, 17]), chest('cave-inlet-cache', '岩壁旧箱', [3, 20]), chest('cave-shelf-cache', '积水边的旧箱', [21, 30])]
        },
        road: {
          name: '北坡官道',
          spawn: offset(ROUTE_CELLS.roadHome, [0, -1]),
          floor: road,
          places: [{
            id: 'road-home',
            label: '回渔灯埠',
            point: ROUTE_CELLS.roadHome,
            onStep: true,
            entrance: true
          }, {
            id: 'doctor-road',
            label: '官道石桥',
            point: ROUTE_CELLS.roadDoctor,
            onStep: true
          }, {
            id: 'doctor',
            label: '陆郎中',
            point: [18, 16],
            sprite: 'road-medic'
          }, {
            id: 'town-gate',
            label: '临川县城入口',
            point: ROUTE_CELLS.roadTown,
            onStep: true,
            entrance: true
          }, chest('road-cache', '松林木箱', [29, 11]), chest('road-bank-cache', '河岸落箱', [9, 16]), chest('road-clearing-cache', '林间补给箱', [36, 13])]
        },
        town: {
          name: '临川县城',
          spawn: offset(ROUTE_CELLS.townRoad, [0, -2]),
          floor: town,
          places: [{
            id: 'town-road',
            label: '回北坡官道',
            point: ROUTE_CELLS.townRoad,
            onStep: true,
            entrance: true
          }, {
            id: 'report',
            label: '镇口差役',
            point: ROUTE_CELLS.townRoad,
            sprite: 'yamen-runner'
          }, {
            id: 'town-council',
            label: '长街掌柜',
            point: ROUTE_CELLS.townRoad,
            sprite: 'innkeeper'
          }, {
            id: 'town-defender',
            label: '值守差役',
            point: [16, 22],
            sprite: 'yamen-runner'
          }, {
            id: 'town-helper',
            label: '帮忙的镇民',
            point: [22, 22],
            sprite: 'cloth-merchant'
          }, {
            id: 'town-breach',
            label: '南街缺口',
            point: ROUTE_CELLS.townBreach,
            onStep: true
          }, chest('town-alley-cache', '巷尾木箱', [35, 22])]
        },
        'hill-shrine': interior('hill-shrine', SHRINE, [_extends({}, event('shrine-rest', '火塘旁', ROUTE_CELLS.shrineRest), {
          approachRadius: 1
        })]),
        inn: interior('inn', INN, [innkeeper, chest('inn-storeroom-cache', '客舍木箱', [17, 5])]),
        'market-room': interior('market-room', TAILOR, [tailorKeeper, chest('tailor-cache', '布铺木箱', [6, 12])]),
        'fisher-room': interior('fisher-room', [{
          art: 'bed',
          at: [14, 6],
          size: [2, 1]
        }, {
          art: 'baskets',
          at: [7, 6],
          size: [1, 1]
        }, {
          art: 'tea-table',
          at: [9, 10],
          size: [2, 1]
        }, {
          art: 'shelf',
          at: [11, 6],
          size: [2, 1]
        }], [{
          id: 'home-cache',
          label: '渔家木箱',
          point: [7, 8],
          sprite: 'chest'
        }, {
          id: 'family-home',
          label: '阿爹',
          point: [13, 8],
          sprite: 'boatfather'
        }]),
        shipyard: interior('shipyard', FORGE, [forgeKeeper, {
          id: 'spare-kit',
          label: '铁铺木箱',
          point: [17, 11],
          sprite: 'chest'
        }]),
        'yard-room': interior('yard-room', JEWELER, [jewelKeeper, {
          id: 'guest-gift',
          label: '首饰铺木箱',
          point: [9, 11],
          sprite: 'chest'
        }]),
        'clinic-room': interior('clinic-room', CLINIC, [physician]),
        'town-inn': interior('town-inn', INN, [innkeeper, chest('town-inn-cache', '长街客栈木箱', [17, 12])]),
        'town-forge': interior('town-forge', FORGE, [forgeKeeper, chest('town-forge-cache', '铁匠铺旧料箱', [17, 5])]),
        'town-tailor': interior('town-tailor', TAILOR, [tailorKeeper]),
        'town-jeweler': interior('town-jeweler', JEWELER, [jewelKeeper]),
        'town-clinic': interior('town-clinic', CLINIC, [physician]),
        'town-office': interior('town-office', OFFICE, [officeCache]),
        'town-residence': interior('town-residence', RESIDENCE, [residenceCache]),
        'town-warehouse': interior('town-warehouse', WAREHOUSE, [warehouseCache]),
        'ruin-office': interior('ruin-office', OFFICE, [officeCache]),
        'ruin-residence': interior('ruin-residence', RESIDENCE, [residenceCache]),
        'ruin-warehouse': interior('ruin-warehouse', WAREHOUSE, [warehouseCache]),
        'town-cellar': interior('town-cellar', CELLAR, [passage('cellar-hatch', '地窖出口', TOMB_CELLS.cellarHatch)]),
        'town-ruins': {
          name: '临川县城',
          floor: ruins,
          spawn: TOMB_CELLS.ruinSpawn,
          places: [passage('cellar-return', '地窖入口', TOMB_CELLS.cellarReturn), _extends({}, event('beast-lookout', '查看长街', TOMB_CELLS.lookout), {
            approachRadius: 3
          }), _extends({}, prop('sleeping-beast', '沉睡的裂城兽', TOMB_CELLS.beast, 'siege-beast'), {
            warning: {
              radius: 3,
              text: '裂城兽就在前面。退一步，别碰响瓦片惊醒它。'
            }
          }), _extends({}, event('fireworks-lure', '街角引火处', TOMB_CELLS.lure), {
            sprite: 'brazier',
            approachRadius: 1
          }), prop('drain-winch', '绞盘', [].concat(TOMB_CELLS.winch), 'iron-winch'), passage('drain-exit', '西墙泄水洞', TOMB_CELLS.drain)]
        },
        'town-fireworks': interior('town-fireworks', FIREWORKS, [prop('fireworks-stock', '尚未拆封的烟花', [14, 7], 'firework-rack')]),
        'town-drain': {
          name: '西墙泄水道',
          floor: drain,
          spawn: [4, 24],
          places: [event('canal-guard', '积水窄口', TOMB_CELLS.canalWatch), passage('canal-exit', '镇外河滩', TOMB_CELLS.canalExit), chest('drain-cache', '高台木箱', [3, 21])]
        },
        'flood-road': {
          name: '回村旧道',
          floor: floodRoad,
          spawn: [4, 31],
          places: [_extends({}, event('flood-bank', '洪水冲断处', TOMB_CELLS.floodBank), {
            approachRadius: 2
          }), passage('ridge-entry', '进山小道', TOMB_CELLS.ridgeEntry)]
        },
        'serpent-ridge': {
          name: '回雁岭',
          floor: ridge,
          spawn: [5, 24],
          places: [passage('ridge-return', '下山回旧道', TOMB_CELLS.ridgeReturn), passage('ridge-stair', '下坟西侧石阶', TOMB_CELLS.ridgeStair), passage('ridge-home', '下山回渔灯埠', TOMB_CELLS.ridgeHome), _extends({}, event('serpent-lookout', '云崖', TOMB_CELLS.serpentLookout), {
            approachRadius: 2
          }), _extends({}, prop('cloud-python', '雾中巨蟒', TOMB_CELLS.python, 'cloud-python'), {
            warning: {
              radius: 3,
              text: '巨蟒离得太近了。退一步，别惊动它，贴着岩壁绕过去。'
            }
          }), passage('grave-drop', '裂开的坟冢', TOMB_CELLS.grave), chest('ridge-cache', '猎人遗下的木箱', [15, 9])]
        },
        'tomb-maze': {
          name: '坟下石迷宫',
          floor: tombMaze,
          spawn: [4, 29],
          places: [passage('maze-stair', '坟西侧石阶', TOMB_CELLS.mazeStair), passage('estate-entry', '地下府门', TOMB_CELLS.estateDoor), prop('maze-inscription', '石龛题诗', [6, 28], 'shrine-altar'), chest('maze-cache', '石壁凹处的旧箱', [24, 25]), chest('maze-dry-cache', '干井后的旧箱', [42, 14])]
        }
      }, TOMB_COURTS));
      var WALKABLE = 'ag;ps=oxlwudkh';
      function onLand(cell, floor) {
        var _floor$cell$;
        var tile = (_floor$cell$ = floor[cell[1]]) == null ? void 0 : _floor$cell$[cell[0]];
        return !!tile && WALKABLE.indexOf(tile) >= 0;
      }
      function walkPath(start, end, floor, blocked) {
        if (blocked === void 0) {
          blocked = [];
        }
        if (!onLand(end, floor) || distance(start, end) === 0) return [];
        var width = floor[0].length;
        var key = function key(_ref3) {
          var x = _ref3[0],
            y = _ref3[1];
          return y * width + x;
        };
        var queue = [start];
        var parent = new Map([[key(start), start]]);
        for (var i = 0; i < queue.length; i++) {
          var here = queue[i];
          if (distance(here, end) === 0) {
            var result = [];
            for (var at = end; distance(at, start) !== 0; at = parent.get(key(at))) result.unshift(at);
            return result;
          }
          var _loop4 = function _loop4() {
            var direction = _step7.value;
            var next = offset(here, direction);
            var index = key(next);
            if (!onLand(next, floor) || parent.has(index) || blocked.some(function (cell) {
              return distance(cell, next) === 0;
            })) return 1; // continue
            parent.set(index, here);
            queue.push(next);
          };
          for (var _iterator7 = _createForOfIteratorHelperLoose(DIRECTIONS), _step7; !(_step7 = _iterator7()).done;) {
            if (_loop4()) continue;
          }
        }
        return [];
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/HarborProgression.ts", ['cc', './HarborData.ts'], function (exports) {
  var cclegacy, VOCATIONS, ROLE_SKILLS, BATTLE_SKILLS;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      VOCATIONS = module.VOCATIONS;
      ROLE_SKILLS = module.ROLE_SKILLS;
      BATTLE_SKILLS = module.BATTLE_SKILLS;
    }],
    execute: function () {
      exports({
        experienceEarned: experienceEarned,
        experienceForEnemy: experienceForEnemy,
        experienceForLevel: experienceForLevel,
        healingAmount: healingAmount,
        jobChoices: jobChoices,
        jobFor: jobFor,
        jobName: jobName,
        knowsSkill: knowsSkill,
        levelFor: levelFor,
        monsterGrowth: monsterGrowth,
        roleStats: roleStats,
        skillTree: skillTree
      });
      cclegacy._RF.push({}, "3a3feqT3uJMkqxgYekyxGa9", "HarborProgression", undefined);
      var MAX_LEVEL = exports('MAX_LEVEL', 100);
      var JOB_LEVEL = exports('JOB_LEVEL', 20);
      var MASTERY_LEVEL = exports('MASTERY_LEVEL', 60);
      var OPENING_XP = [30, 60, 70, 90];
      var EXPERIENCE = [0];
      for (var from = 1; from < MAX_LEVEL; from++) {
        var _OPENING_XP;
        var steps = from - 5;
        var required = (_OPENING_XP = OPENING_XP[from - 1]) != null ? _OPENING_XP : Math.round(107 + steps * 15 + steps * steps * .5);
        EXPERIENCE.push(EXPERIENCE[from - 1] + required);
      }
      function experienceForLevel(level) {
        return EXPERIENCE[Math.min(MAX_LEVEL, Math.max(1, Math.floor(level))) - 1];
      }
      function levelFor(experience) {
        var next = EXPERIENCE.findIndex(function (required) {
          return experience < required;
        });
        return next < 0 ? MAX_LEVEL : Math.max(1, next);
      }
      function experienceForEnemy(level) {
        var rank = Math.min(MAX_LEVEL - 1, Math.max(1, level));
        return Math.max(5, Math.round((experienceForLevel(rank + 1) - experienceForLevel(rank)) * .14));
      }
      function experienceEarned(level, enemyLevel, reward) {
        if (level >= MAX_LEVEL || reward <= 0) return 0;
        var gap = Math.max(0, level - enemyLevel - 2);
        return Math.max(1, Math.round(reward * Math.max(.08, 1 - gap * .17)));
      }
      var GROWTH = {
        ferryman: {
          power: 1.85,
          armor: .84,
          hp: 4.9,
          mp: 1.8,
          speed: 8
        },
        guard: {
          power: 1.45,
          armor: 1.16,
          hp: 5.9,
          mp: 1.5,
          speed: 11
        },
        hunter: {
          power: 2.02,
          armor: .65,
          hp: 4.2,
          mp: 1.8,
          speed: 6
        },
        healer: {
          power: 1.31,
          armor: .72,
          hp: 4.3,
          mp: 2.5,
          speed: 9
        },
        mage: {
          power: 1.92,
          armor: .60,
          hp: 4.0,
          mp: 2.6,
          speed: 7
        }
      };
      var JOBS = exports('JOBS', {
        'tide-guide': {
          role: 'ferryman',
          name: '渡潮客',
          mastery: '领潮舟师',
          description: '群攻与行动速度。',
          bonuses: {
            power: 3,
            speed: 1,
            mp: 4
          },
          skills: ['cross-current', 'river-arc']
        },
        'oar-guard': {
          role: 'ferryman',
          name: '破浪手',
          mastery: '镇浪桨师',
          description: '单体破防与连击。',
          bonuses: {
            power: 5,
            hp: 9
          },
          skills: ['driven-oar', 'split-tide']
        },
        bulwark: {
          role: 'guard',
          name: '守阵卫',
          mastery: '镇阵卫',
          description: '加强护甲，保护全队。',
          bonuses: {
            armor: 4,
            hp: 13,
            mp: 3
          },
          skills: ['hold-formation', 'stand-fast']
        },
        vanguard: {
          role: 'guard',
          name: '破阵卫',
          mastery: '开阵先锋',
          description: '提高攻击和行动速度。',
          bonuses: {
            power: 4,
            armor: 2,
            speed: 1
          },
          skills: ['shield-breaker', 'wedge-charge']
        },
        windbow: {
          role: 'hunter',
          name: '追风猎手',
          mastery: '长风弓手',
          description: '范围射击，可为队友标出破绽。',
          bonuses: {
            power: 3,
            mp: 5,
            speed: 1
          },
          skills: ['trail-volley', 'far-volley']
        },
        piercebow: {
          role: 'hunter',
          name: '钉甲弓手',
          mastery: '透甲弓师',
          description: '专打护甲厚的单体敌人。',
          bonuses: {
            power: 5,
            hp: 5
          },
          skills: ['pinning-shot', 'armor-thread']
        },
        mend: {
          role: 'healer',
          name: '行医人',
          mastery: '续脉医师',
          description: '优先治疗重伤队友，兼顾单体减伤。',
          bonuses: {
            armor: 2,
            hp: 9,
            mp: 7
          },
          skills: ['field-dressing', 'steady-pulse']
        },
        apothecary: {
          role: 'healer',
          name: '合药师',
          mastery: '回春药师',
          description: '群体治疗，拥有更多气力。',
          bonuses: {
            hp: 5,
            mp: 10
          },
          skills: ['shared-dressing', 'reviving-tonic']
        },
        current: {
          role: 'mage',
          name: '截潮师',
          mastery: '截海术师',
          description: '强化法术攻击，打断蟹王蓄势。',
          bonuses: {
            power: 5,
            mp: 5
          },
          skills: ['breakwater', 'sunder-current']
        },
        mist: {
          role: 'mage',
          name: '引雾师',
          mastery: '照影术师',
          description: '保护队伍，并为范围攻击制造破绽。',
          bonuses: {
            armor: 2,
            mp: 7,
            speed: 1
          },
          skills: ['mist-screen', 'lantern-fall']
        }
      });
      function jobChoices(role) {
        return Object.keys(JOBS).filter(function (id) {
          return JOBS[id].role === role;
        });
      }
      function jobFor(role, level, job) {
        var spec = job ? JOBS[job] : undefined;
        return level >= JOB_LEVEL && (spec == null ? void 0 : spec.role) === role ? spec : undefined;
      }
      function jobName(role, level, job) {
        var spec = jobFor(role, level, job);
        return spec ? level >= MASTERY_LEVEL ? spec.mastery : spec.name : VOCATIONS[role].job;
      }
      function skillTree(role, job) {
        var path = jobFor(role, JOB_LEVEL, job);
        return path ? [].concat(ROLE_SKILLS[role], path.skills) : ROLE_SKILLS[role];
      }
      function knowsSkill(role, level, id, reported, job) {
        var skill = BATTLE_SKILLS[id];
        return level >= skill.level && (!skill.afterReport || reported) && skillTree(role, job).indexOf(id) >= 0;
      }
      function roleStats(role, level, job) {
        var _jobFor;
        var spec = VOCATIONS[role];
        var opening = Math.min(4, level - 1);
        var advanced = Math.max(0, level - 5);
        var growth = GROWTH[role];
        var stats = {
          power: spec.power + opening * 2 + Math.floor(advanced * growth.power),
          armor: spec.armor + opening + Math.floor(advanced * growth.armor),
          hp: spec.hp + opening * 5 + Math.floor(advanced * growth.hp),
          mp: spec.mp + opening * 2 + Math.floor(advanced * growth.mp),
          speed: spec.speed + Math.floor(advanced / growth.speed)
        };
        var jobBonuses = (_jobFor = jobFor(role, level, job)) == null ? void 0 : _jobFor.bonuses;
        if (jobBonuses) {
          var factor = 1 + Math.floor((level - JOB_LEVEL) / 20) + Number(level >= MASTERY_LEVEL);
          for (var _i = 0, _arr = Object.keys(jobBonuses); _i < _arr.length; _i++) {
            var key = _arr[_i];
            stats[key] += jobBonuses[key] * factor;
          }
        }
        return stats;
      }
      function monsterGrowth(level, boss) {
        var steps = Math.max(0, level - 8);
        return {
          hp: Math.round(steps * (boss ? 10.2 : 5.6)),
          power: Math.round(steps * (boss ? 1.95 : 1.65)),
          armor: Math.round(steps * .78),
          speed: Math.floor(steps / 8),
          mp: 0
        };
      }
      function healingAmount(level, maxHp, effect) {
        var extra = effect.hpRate === undefined ? Math.floor(Math.max(0, level - 5) * effect.amount / 20) : Math.round(maxHp * effect.hpRate);
        return effect.amount + extra;
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/HarborScenery.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './HarborData.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, Color, Graphics, Sprite, ZONES, isTombCourt, TILE, CLEARING_DEBRIS, foot, ROUTE_CELLS, TOMB_CELLS, isFloorCover, buildingsAt, SEA_REEFS, REGIONAL_SCENERY, ROOM_BOUNDS;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Color = module.Color;
      Graphics = module.Graphics;
      Sprite = module.Sprite;
    }, function (module) {
      ZONES = module.ZONES;
      isTombCourt = module.isTombCourt;
      TILE = module.TILE;
      CLEARING_DEBRIS = module.CLEARING_DEBRIS;
      foot = module.foot;
      ROUTE_CELLS = module.ROUTE_CELLS;
      TOMB_CELLS = module.TOMB_CELLS;
      isFloorCover = module.isFloorCover;
      buildingsAt = module.buildingsAt;
      SEA_REEFS = module.SEA_REEFS;
      REGIONAL_SCENERY = module.REGIONAL_SCENERY;
      ROOM_BOUNDS = module.ROOM_BOUNDS;
    }],
    execute: function () {
      exports('drawHarborField', drawHarborField);
      cclegacy._RF.push({}, "4831fYZ/odJqZ22xS8/llbt", "HarborScenery", undefined);
      var SURFACES = exports('SURFACES', ['grass', 'path', 'sea', 'sand', 'stone', 'wall']);
      var SURFACE_TILES = exports('SURFACE_TILES', 8);
      function surfaceFor(tile, zone) {
        if (tile === '~' || tile === 'v' || tile === 'a') return 'sea';
        if (zone === 'sea' && tile === 'r') return 'sea';
        if (isWildSlope(zone) && (tile === 'm' || tile === 'r')) return 'grass';
        if (tile === 'm' || tile === 'r') return 'wall';
        if ((zone === 'town' || zone === 'town-ruins') && 'phqBFU[]d'.includes(tile)) return 'stone';
        if (zone === 'cave' || zone === 'tomb-maze' || zone === 'town-drain' || tile === 'x') return 'stone';
        if ((zone === 'harbor' || zone === 'road' || zone === 'flood-road') && tile === 'p') return 'sand';
        if (tile === ';' || tile === 's' || tile === 'w') return 'sand';
        if (tile === 'p' || tile === '=') return 'path';
        return zone === 'reef' ? 'sand' : 'grass';
      }
      function isWildSlope(zone) {
        return zone === 'road' || zone === 'flood-road' || zone === 'serpent-ridge';
      }
      function rect(g, x, y, w, h, color, radius) {
        if (radius === void 0) {
          radius = 0;
        }
        g.fillColor = color;
        if (radius) g.roundRect(x, y, w, h, radius);else g.rect(x, y, w, h);
        g.fill();
      }
      var plank = [new Color(179, 124, 76), new Color(191, 138, 83), new Color(160, 105, 64)];
      var wood = new Color(87, 53, 44);
      var woodLight = new Color(224, 167, 104);
      var foam = new Color(170, 229, 197, 100);
      var bank = new Color(67, 88, 62, 64);
      var wallShade = new Color(41, 39, 57, 105);
      var shade = new Color(25, 32, 30, 65);
      var BLEND_ORDER = ['sea', 'grass', 'sand', 'path', 'wall'];
      var BLEND_ALPHA = [255, 233, 183, 122, 61, 21];
      var CAVE_LAMPS = [[2, 31], [12, 31], [15, 26], [22, 28], [9, 23], [12, 19], [16, 10], [24, 8], [31, 6]];
      function drawLightPool(view, ground, x, y, radius) {
        var light = view.node(ground, '灯下光晕', x, y + 8).addComponent(Graphics);
        light.fillColor = new Color(243, 172, 89, 14);
        for (var _i = 0, _arr = [1, .82, .64, .47, .3]; _i < _arr.length; _i++) {
          var size = _arr[_i];
          light.ellipse(0, 0, radius * size, radius * .53 * size);
          light.fill();
        }
      }
      function drawBuildingName(view, scenery, name, x, y, clinic) {
        if (clinic === void 0) {
          clinic = false;
        }
        var width = name.length * 21 + 24;
        var plaque = view.node(scenery, name, x, y, width, 32);
        var g = plaque.addComponent(Graphics);
        var brass = new Color(199, 152, 92);
        rect(g, -width / 2, -18, width, 32, new Color(32, 23, 24, 150), 5);
        rect(g, -width / 2, -16, width, 32, brass, 5);
        rect(g, -width / 2 + 2, -14, width - 4, 28, clinic ? new Color(28, 74, 66) : new Color(65, 40, 33), 3);
        rect(g, -width / 2 + 6, -1.5, 3, 3, brass, 1.5);
        rect(g, width / 2 - 9, -1.5, 3, 3, brass, 1.5);
        view.text(scenery, name, x - width / 2 + 10, y - 16, width - 20, 32, 21, new Color(255, 233, 186), true).isBold = true;
      }
      function drawRoomShell(view, ground, details, stoneFloor) {
        var _ROOM_BOUNDS$walls = ROOM_BOUNDS.walls,
          wx = _ROOM_BOUNDS$walls[0],
          wy = _ROOM_BOUNDS$walls[1],
          ww = _ROOM_BOUNDS$walls[2],
          wh = _ROOM_BOUNDS$walls[3];
        var _ROOM_BOUNDS$floor = ROOM_BOUNDS.floor,
          fx = _ROOM_BOUNDS$floor[0],
          fy = _ROOM_BOUNDS$floor[1],
          fw = _ROOM_BOUNDS$floor[2],
          fh = _ROOM_BOUNDS$floor[3];
        var _ROOM_BOUNDS$door = ROOM_BOUNDS.door,
          dx = _ROOM_BOUNDS$door[0],
          dy = _ROOM_BOUNDS$door[1],
          dw = _ROOM_BOUNDS$door[2],
          dh = _ROOM_BOUNDS$door[3];
        var w = fw * TILE;
        var h = fh * TILE;
        view.image(ground, 'room-masonry', (wx + ww / 2) * TILE, (wy + wh / 2) * TILE, ww * TILE, wh * TILE);
        var floor = view.image(ground, stoneFloor ? 'room-masonry' : 'room-timber', (fx + fw / 2) * TILE, (fy + fh / 2) * TILE, w, h);
        if (stoneFloor) floor.getComponent(Sprite).color = new Color(189, 183, 167);
        var trim = view.node(details, '连续墙脚', (fx + fw / 2) * TILE, (fy + fh / 2) * TILE).addComponent(Graphics);
        rect(trim, -w / 2, h / 2 - 13, w, 13, new Color(53, 46, 49, 72));
        rect(trim, -w / 2, h / 2 - 5, w, 5, new Color(77, 56, 47, 150));
        rect(trim, -w / 2, -h / 2, 7, h, new Color(74, 49, 40, 77));
        rect(trim, w / 2 - 7, -h / 2, 7, h, new Color(74, 49, 40, 77));
        rect(trim, -w / 2, h / 2 - 5, w, 1, new Color(245, 203, 148, 117));
        rect(trim, -w / 2, -h / 2, w, 3, new Color(96, 60, 42, 133));
        var doorway = view.node(details, '门槛', (dx + dw / 2) * TILE, (dy + dh / 2) * TILE).addComponent(Graphics);
        var doorWidth = dw * TILE;
        rect(doorway, -doorWidth / 2, -TILE / 2, doorWidth, TILE, new Color(119, 108, 114));
        for (var row = 0; row < 3; row++) {
          var y = 9 - row * 13;
          rect(doorway, -doorWidth / 2, y, doorWidth, 9, new Color(162 - row * 10, 147 - row * 8, 144 - row * 8));
          rect(doorway, -doorWidth / 2, y + 7, doorWidth, 2, new Color(229, 208, 188, 158));
        }
        rect(doorway, -doorWidth / 2, 16, doorWidth, 4, wood);
        rect(doorway, -doorWidth / 2 - 3, -18, 6, 38, new Color(112, 74, 54));
        rect(doorway, doorWidth / 2 - 3, -18, 6, 38, new Color(112, 74, 54));
      }
      function finishTile(g, tile, cx, cy, bottom) {
        if (tile === '=' || tile === 'u') {
          rect(g, -20, -20, TILE, TILE, wood);
          for (var i = 0; i < 4; i++) {
            var y = -20 + i * 10;
            rect(g, -20, y, TILE, 9, plank[(cx + cy + i) % plank.length]);
            rect(g, -19, y + 8, 37, 1, woodLight);
            g.strokeColor = new Color(91, 57, 36, 102);
            g.lineWidth = 1;
            g.moveTo(-12 + (cx * 3 + cy) % 9, y + 3);
            g.bezierCurveTo(-3, y + 1, 3, y + 6, 13, y + 4);
            g.stroke();
            rect(g, -16, y + 3, 2, 2, wood, 1);
            rect(g, 15, y + 4, 2, 2, wood, 1);
          }
          return;
        }
        if (tile === 'x') {
          for (var _i2 = 0; _i2 < 4; _i2++) {
            var _y = -16 + _i2 * 10;
            rect(g, -20, _y, TILE, 3, new Color(74, 65, 75, 165));
            rect(g, -20, _y + 3, TILE, 2, new Color(255, 224, 171, 148));
          }
          return;
        }
        if (tile === 'm' && bottom) {
          rect(g, -20, -20, TILE, 18, wallShade);
          rect(g, -20, -5, TILE, 2, new Color(210, 193, 166, 115));
          return;
        }
        if (tile === 'w') {
          rect(g, -14, -12, 28, 19, shade, 4);
          rect(g, -12, -9, 24, 21, wood, 3);
          rect(g, -10, -7, 20, 17, woodLight, 2);
          rect(g, -9, 1, 18, 2, new Color(145, 87, 48));
          g.strokeColor = new Color(252, 223, 149);
          g.lineWidth = 3;
          g.ellipse(1, -3, 10, 6);
          g.stroke();
          rect(g, 4, 1, 5, 6, new Color(172, 57, 41), 1);
        }
      }
      function coastline(g, north, west, east, south) {
        g.strokeColor = bank;
        g.lineWidth = 2;
        for (var _iterator = _createForOfIteratorHelperLoose([[north, -20, 18, 40, 0], [west, -18, -20, 0, 40], [east, 18, -20, 0, 40], [south, -20, -18, 40, 0]]), _step; !(_step = _iterator()).done;) {
          var _step$value = _step.value,
            active = _step$value[0],
            x = _step$value[1],
            y = _step$value[2],
            dx = _step$value[3],
            dy = _step$value[4];
          if (!active) continue;
          g.moveTo(x, y);
          g.lineTo(x + dx, y + dy);
          g.stroke();
        }
      }
      function blendTile(view, layer, zone, cx, cy, patch) {
        var _tiles, _tiles$cy, _tiles$cy2, _tiles2;
        var tiles = ZONES[zone].floor;
        var tile = tiles[cy][cx];
        if (zone === 'cave' || tile === '=' || tile === 'x') return;
        var rank = BLEND_ORDER.indexOf(surfaceFor(tile, zone));
        if (rank < 0) return;
        var adjacent = [(_tiles = tiles[cy - 1]) == null ? void 0 : _tiles[cx], (_tiles$cy = tiles[cy]) == null ? void 0 : _tiles$cy[cx - 1], (_tiles$cy2 = tiles[cy]) == null ? void 0 : _tiles$cy2[cx + 1], (_tiles2 = tiles[cy + 1]) == null ? void 0 : _tiles2[cx]];
        adjacent.forEach(function (neighbor, side) {
          if (!neighbor || neighbor === '#' || neighbor === '=' || neighbor === 'x') return;
          var donor = surfaceFor(neighbor, zone);
          if (BLEND_ORDER.indexOf(donor) <= rank) return;
          var art = donor + "." + patch;
          BLEND_ALPHA.forEach(function (alpha, index) {
            var near = index * 2;
            var far = TILE - near - 2;
            var bands = [[0, near, TILE, 2], [near, 0, 2, TILE], [far, 0, 2, TILE], [0, far, TILE, 2]];
            view.tileStrip(layer, art, cx * TILE, cy * TILE, bands[side], alpha);
          });
        });
      }
      var MANOR_FLOORS = {
        m: ['wall', new Color(116, 134, 132)],
        o: ['stone', new Color(184, 193, 184)],
        q: ['stone', new Color(184, 193, 184)],
        p: ['stone', new Color(210, 213, 197)],
        x: ['stone', new Color(203, 211, 191)],
        u: ['manor-wood', new Color(180, 150, 131)],
        j: ['manor-wood', new Color(180, 150, 131)],
        k: ['manor-wood', new Color(180, 150, 131)],
        '=': ['manor-wood', new Color(193, 162, 133)],
        g: ['grass', new Color(151, 162, 122)],
        n: ['grass', new Color(143, 153, 108)],
        '~': ['sea', new Color(83, 118, 116)]
      };
      var mortar = new Color(37, 49, 49, 116);
      var stoneCap = new Color(158, 164, 148);
      var stoneEdge = new Color(100, 112, 104);
      var stoneFace = new Color(68, 80, 77);
      var slabLine = new Color(222, 230, 208, 43);
      var runner = new Color(104, 53, 48);
      var runnerBorder = new Color(177, 133, 84);
      var timberWall = new Color(107, 68, 54);
      var timberCap = new Color(155, 102, 68);
      function manorWall(g, x, y, north, south, west, east) {
        var partition = [north, south, west, east].some(function (tile) {
          return tile && 'ujk'.includes(tile);
        });
        var face = partition ? timberWall : stoneFace;
        var cap = partition ? timberCap : stoneCap;
        var vertical = (north === 'm' || south === 'm') && west !== 'm' && east !== 'm';
        rect(g, x, y, TILE, TILE, new Color(face.r, face.g, face.b, 207));
        if (vertical) {
          rect(g, x + 4, y, 6, TILE, cap);
          rect(g, x + 12, y, 3, TILE, mortar);
          rect(g, x + 33, y, 5, TILE, mortar);
          rect(g, x + 37, y, 2, TILE, stoneEdge);
        } else {
          rect(g, x, y + 27, TILE, 6, cap);
          rect(g, x, y + 34, TILE, 2, stoneEdge);
          if (south && south !== '#' && south !== 'm') {
            rect(g, x, y, TILE, 12, mortar);
            rect(g, x, y - 4, TILE, 5, mortar);
            rect(g, x, y + 12, TILE, 2, cap);
          }
        }
      }
      function drawManor(view, ground, scenery, tiles, decoration) {
        var texture = view.layer('府邸地砖', ground);
        var trim = view.node(ground, '墙体与地面收边', 0, 0).addComponent(Graphics);
        for (var _iterator2 = _createForOfIteratorHelperLoose(tiles.entries()), _step2; !(_step2 = _iterator2()).done;) {
          var _step2$value = _step2.value,
            row = _step2$value[0],
            tilesInRow = _step2$value[1];
          for (var _iterator4 = _createForOfIteratorHelperLoose(tilesInRow.entries()), _step4; !(_step4 = _iterator4()).done;) {
            var _tiles3, _tiles4;
            var _step4$value = _step4.value,
              col = _step4$value[0],
              tile = _step4$value[1];
            if (tile === '#') continue;
            var _MANOR_FLOORS$tile = MANOR_FLOORS[tile],
              surface = _MANOR_FLOORS$tile[0],
              tint = _MANOR_FLOORS$tile[1];
            var px = col * TILE,
              py = -(row + 1) * TILE;
            var patch = row % SURFACE_TILES * SURFACE_TILES + col % SURFACE_TILES;
            var floor = view.image(texture, surface + "." + patch, px + TILE / 2, -py - TILE / 2, TILE, TILE);
            floor.getComponent(Sprite).color = tint;
            var north = (_tiles3 = tiles[row - 1]) == null ? void 0 : _tiles3[col],
              south = (_tiles4 = tiles[row + 1]) == null ? void 0 : _tiles4[col];
            var west = tilesInRow[col - 1],
              east = tilesInRow[col + 1];
            if (tile === 'm') {
              manorWall(trim, px, py, north, south, west, east);
            } else if (tile === 'p' || tile === 'o' || tile === 'q') {
              rect(trim, px, py, TILE, TILE, tile === 'p' ? new Color(149, 153, 134, 129) : new Color(113, 126, 117, 111));
              rect(trim, px, py, TILE, 1, mortar);
              rect(trim, px, py + 1, TILE, 1, slabLine);
              if (row % 2 ? col % 2 === 0 : col % 2 === 1) rect(trim, px, py, 1, TILE, mortar);
              if (tile === 'p') {
                if (west === 'o' || west === 'u') rect(trim, px, py, 3, TILE, stoneCap);
                if (east === 'o' || east === 'u') rect(trim, px + 37, py, 3, TILE, stoneCap);
              }
            } else if (tile === 'k') {
              rect(trim, px, py, TILE, TILE, runner);
              if (west !== 'k') rect(trim, px + 4, py, 2, TILE, runnerBorder);
              if (east !== 'k') rect(trim, px + 34, py, 2, TILE, runnerBorder);
              if (north !== 'k') rect(trim, px, py + 34, TILE, 2, runnerBorder);
              if (south !== 'k') rect(trim, px, py + 4, TILE, 2, runnerBorder);
              if (west !== 'k') rect(trim, px + 8, py, 1, TILE, new Color(158, 89, 63));
              if (east !== 'k') rect(trim, px + 31, py, 1, TILE, new Color(158, 89, 63));
              if (west === 'k' && east === 'k' && row % 3 === 0) {
                trim.strokeColor = runnerBorder;
                trim.lineWidth = 1.6;
                trim.moveTo(px + 20, py + 30);
                trim.lineTo(px + 30, py + 20);
                trim.lineTo(px + 20, py + 10);
                trim.lineTo(px + 10, py + 20);
                trim.close();
                trim.stroke();
              }
            } else if (tile === 'x') {
              for (var step = 0; step < 3; step++) {
                rect(trim, px, py + 9 + step * 9, TILE, 7, stoneFace);
                rect(trim, px, py + 15 + step * 9, TILE, 2, stoneCap);
              }
            } else if (tile === '~') {
              if (north !== '~' && north !== '=') rect(trim, px, py + 35, TILE, 5, stoneCap);
              if (south !== '~' && south !== '=') rect(trim, px, py, TILE, 5, stoneEdge);
              if (west !== '~' && west !== '=') rect(trim, px, py, 5, TILE, stoneEdge);
              if (east !== '~' && east !== '=') rect(trim, px + 35, py, 5, TILE, stoneEdge);
            } else if (tile === '=') {
              if (west === '~') rect(trim, px, py, 4, TILE, woodLight);
              if (east === '~') rect(trim, px + 36, py, 4, TILE, woodLight);
            }
          }
        }
        for (var _iterator3 = _createForOfIteratorHelperLoose([].concat(decoration).sort(function (a, b) {
            return a.at[1] - b.at[1];
          })), _step3; !(_step3 = _iterator3()).done;) {
          var prop = _step3.value;
          var _foot = foot(prop.at),
            x = _foot[0],
            y = _foot[1];
          if (prop.art === 'manor-gatehouse' || prop.art === 'brazier' || prop.art === 'cave-lantern') {
            drawLightPool(view, ground, x, y, prop.art === 'manor-gatehouse' ? 115 : 59);
          }
          view.figure(scenery, prop.art, [x, y], prop.height);
          if (prop.name) drawBuildingName(view, scenery, prop.name, x, y - prop.height * .48);
        }
      }
      var furrow = new Color(90, 66, 39);
      var leaf = new Color(134, 153, 64);
      var dryStem = new Color(167, 133, 79);
      var wildSoil = new Color(122, 107, 72, 78);
      function fieldDetails(g, tile, col, row, zone, seed) {
        var x = col * TILE,
          y = -(row + 1) * TILE;
        if (tile === 'i') {
          for (var strip = 0; strip < 4; strip++) {
            var sy = y + strip * 10;
            rect(g, x, sy, TILE, 8, furrow);
            for (var stem = 0; stem < 5; stem++) rect(g, x + stem * 8 + 1 + strip % 2, sy + 2, 4, 6, leaf, 2);
          }
        } else if (tile === 'f') {
          rect(g, x, y + 9, TILE, 5, mortar);
          rect(g, x, y + 15, TILE, 3, dryStem);
          rect(g, x, y + 23, TILE, 2, dryStem);
          for (var _i3 = 0, _arr2 = [x + 3, x + 18, x + 33]; _i3 < _arr2.length; _i3++) {
            var px = _arr2[_i3];
            rect(g, px, y + 12, 4, 17, dryStem, 1);
          }
        } else if (tile === 'h' || tile === 'p' && (zone === 'town' || zone === 'town-ruins')) {
          rect(g, x, y, TILE, 1, mortar);
          if ((col + row) % 2 === 0) rect(g, x, y, 1, TILE, mortar);
          if (tile === 'h') rect(g, x, y + 1, TILE, 1, slabLine);
        } else if (tile === 'p' && (zone === 'harbor' || zone === 'road' || zone === 'flood-road') && seed % 4 < 2) {
          var dx = seed % 23,
            dy = (seed >>> 5) % 27;
          rect(g, x + dx, y + dy, 10 + seed % 9, 3, wildSoil, 1);
          if (seed % 7 === 0) rect(g, x + dx + 2, y + dy + 3, 5, 2, slabLine, 1);
        } else if ((tile === 's' || tile === ';') && seed % 6 === 0) {
          var _dx = seed % 20,
            _dy = (seed >>> 5) % 26;
          rect(g, x + _dx, y + _dy, 9, 4, stoneEdge, 2);
          rect(g, x + _dx + 11, y + _dy - 2, 4, 3, stoneCap, 1);
        }
      }
      function countyWalls(view, layer, ruined) {
        var segments = ruined ? [[2, 6], [31, 8], [34, 25]] : [[3, 2], [9, 2], [15, 2], [21, 2], [27, 2], [33, 2], [3, 26], [9, 26], [15, 26], [24, 26], [30, 26], [36, 26]];
        for (var _i4 = 0, _segments = segments; _i4 < _segments.length; _i4++) {
          var _segments$_i = _segments[_i4],
            col = _segments$_i[0],
            row = _segments$_i[1];
          var _foot2 = foot([col, row]),
            x = _foot2[0],
            y = _foot2[1];
          var wall = view.image(layer, 'county-wall', x, y - 49, 243, 98);
          if (ruined) wall.getComponent(Sprite).color = new Color(142, 136, 143);
        }
      }
      function drawHarborField(view, ground, scenery, zone, fallenGate) {
        if (fallenGate === void 0) {
          fallenGate = false;
        }
        var layout = ZONES[zone];
        if (isTombCourt(zone) && layout.courtDecor) {
          drawManor(view, ground, scenery, layout.floor, layout.courtDecor);
          return;
        }
        var tiles = layout.floor;
        var underground = zone === 'tomb-maze' || zone === 'town-drain';
        var isSea = function isSea(tile) {
          return tile === '~' || tile === 'v' || tile === 'a' || zone === 'sea' && tile === 'r';
        };
        var caveStone = new Color(165, 180, 198);
        var caveWall = new Color(110, 126, 151);
        var caveWater = new Color(96, 134, 155);
        var sceneryItem = function sceneryItem(art, x, y, height, mirrored) {
          if (mirrored === void 0) {
            mirrored = false;
          }
          if (art === 'cave-lantern') drawLightPool(view, ground, x, y, height * 1.2);
          var sprite = view.figure(scenery, art, [x, y], height);
          if (mirrored) sprite.setScale(-1, 1, 1);
          return sprite;
        };
        var texture = view.layer('地表材质', ground);
        var blends = view.layer('地形过渡', ground);
        var details = view.layer('地表细节', ground);
        var regionalDetails = view.node(details, '路径与地块细节', 0, 0).addComponent(Graphics);
        var natural = isWildSlope(zone);
        var darkForest = new Color(102, 124, 106);
        var villageSoil = new Color(213, 182, 139);
        var ridgeSoil = new Color(167, 159, 131);
        var townStone = new Color(195, 205, 197);
        if (layout.furniture) drawRoomShell(view, texture, details, zone === 'hill-shrine' || zone === 'town-cellar' || zone === 'town-office' || zone === 'ruin-office');else tiles.forEach(function (row, cy) {
          return row.forEach(function (tile, cx) {
            var _tiles7, _tiles8, _tiles9;
            if (tile === '#') return;
            var x = (cx + .5) * TILE;
            var y = (cy + .5) * TILE;
            var patch = cy % SURFACE_TILES * SURFACE_TILES + cx % SURFACE_TILES;
            var groundTile = view.image(texture, surfaceFor(tile, zone) + '.' + patch, x, y, TILE, TILE);
            var sprite = groundTile.getComponent(Sprite);
            if (zone === 'cave') sprite.color = isSea(tile) ? caveWater : tile === 'm' ? caveWall : caveStone;
            if (underground) sprite.color = isSea(tile) ? new Color(107, 144, 148) : tile === 'm' ? new Color(68, 83, 98) : new Color(175, 182, 186);
            if (zone === 'flood-road' && isSea(tile)) sprite.color = new Color(157, 136, 101);
            if (zone === 'town-ruins') sprite.color = new Color(163, 151, 144);
            if (zone === 'town' && 'phqBFU[]d'.includes(tile)) sprite.color = townStone;
            if (zone === 'harbor' && tile === 'p') sprite.color = villageSoil;
            if (natural && (tile === 't' || tile === 'r' || tile === 'm')) sprite.color = darkForest;
            if (natural && 'ps;'.includes(tile)) sprite.color = ridgeSoil;
            blendTile(view, blends, zone, cx, cy, patch);
            var seed = (Math.imul(cx + 53, 374761393) ^ Math.imul(cy + 11, 668265263)) >>> 0;
            fieldDetails(regionalDetails, tile, cx, cy, zone, seed);
            if (zone !== 'cave' && !isSea(tile)) {
              var _tiles5, _tiles6;
              var edges = [isSea((_tiles5 = tiles[cy - 1]) == null ? void 0 : _tiles5[cx]), isSea(row[cx - 1]), isSea(row[cx + 1]), isSea((_tiles6 = tiles[cy + 1]) == null ? void 0 : _tiles6[cx])];
              if (edges.some(Boolean) && tile !== '=') {
                var g = view.node(details, '岸沿', x, y).addComponent(Graphics);
                coastline.apply(void 0, [g].concat(edges));
              }
            }
            if (isSea(tile) && (isSea(row[cx - 1]) !== isSea(row[cx + 1]) || isSea((_tiles7 = tiles[cy - 1]) == null ? void 0 : _tiles7[cx]) !== isSea((_tiles8 = tiles[cy + 1]) == null ? void 0 : _tiles8[cx]))) {
              var _g = view.node(details, '浅浪', x, y).addComponent(Graphics);
              var lineY = (cx * 17 + cy * 41) % 15 - 7;
              _g.strokeColor = foam;
              _g.lineWidth = 2;
              _g.moveTo(-10, lineY);
              _g.quadraticCurveTo(-2, lineY + 4, 9, lineY + 2);
              _g.stroke();
            }
            var below = (_tiles9 = tiles[cy + 1]) == null ? void 0 : _tiles9[cx];
            if ('=xwu'.includes(tile) || tile === 'm' && !natural) {
              var _g2 = view.node(details, '饰面', x, y).addComponent(Graphics);
              finishTile(_g2, tile, cx, cy, below !== 'm');
            }
            if (underground && tile === 'm' && below && 'osux='.includes(below) && (cx * 3 + cy) % 7 === 0) {
              sceneryItem('cave-lantern', x, y + 15, 31);
            }
            if (tile === 't' && seed % 19 < (natural ? 10 : 9)) {
              var height = natural ? 41 + (seed >>> 7) % 53 : 40 + (seed >>> 7) % 27;
              sceneryItem('pine', x + seed % 27 - 13, y + 14 + (seed >>> 9) % 19 - 9, height, (seed & 2) === 0);
            }
          });
        });
        if (zone === 'town' || zone === 'town-ruins') countyWalls(view, scenery, zone === 'town-ruins');
        for (var _iterator5 = _createForOfIteratorHelperLoose(buildingsAt(zone)), _step5; !(_step5 = _iterator5()).done;) {
          var house = _step5.value;
          var _y6 = (house.y + 4) * TILE - 1;
          var _frame = view.frames.get(house.art);
          var width = house.width * TILE + 3;
          var _height = width * _frame.rect.height / _frame.rect.width;
          var _x5 = (house.x + house.door + .5) * TILE - (house.sill - .5) * width;
          var image = sceneryItem(house.art, _x5, _y6, _height);
          if (zone === 'town-ruins' && house.room !== 'town-fireworks') image.getComponent(Sprite).color = new Color(146, 133, 135);
          drawBuildingName(view, scenery, house.name, _x5, _y6 - _height * .66, house.room === 'clinic-room' || house.room === 'town-clinic');
        }
        if (zone === 'town-ruins') {
          var _loop = function _loop() {
            var house = _step6.value;
            if (house.room === 'town-tailor' || buildingsAt(zone).some(function (building) {
              return building.x === house.x && building.y === house.y;
            })) return 1; // continue
            var x = (house.x + house.width / 2) * TILE,
              y = (house.y + 4) * TILE - 1;
            var frame = view.frames.get(house.art);
            var image = view.figure(scenery, house.art, [x, y], house.width * TILE * frame.rect.height / frame.rect.width);
            image.getComponent(Sprite).color = new Color(146, 143, 146);
          };
          for (var _iterator6 = _createForOfIteratorHelperLoose(buildingsAt('town')), _step6; !(_step6 = _iterator6()).done;) {
            if (_loop()) continue;
          }
          for (var _iterator7 = _createForOfIteratorHelperLoose(CLEARING_DEBRIS.entries()), _step7; !(_step7 = _iterator7()).done;) {
            var _step7$value = _step7.value,
              i = _step7$value[0],
              cell = _step7$value[1];
            var _foot3 = foot(cell),
              x = _foot3[0],
              y = _foot3[1];
            sceneryItem('street-rubble', x, y, 24 + i % 3 * 6, i % 2 === 0);
          }
          var fallenTownsfolk = [['yamen-runner', 10, 18], ['cloth-merchant', 15, 17], ['merchant', 20, 13], ['fisher', 25, 22], ['cloth-merchant', 31, 16]];
          for (var _iterator8 = _createForOfIteratorHelperLoose(fallenTownsfolk.entries()), _step8; !(_step8 = _iterator8()).done;) {
            var _step8$value = _step8.value,
              _i5 = _step8$value[0],
              _step8$value$ = _step8$value[1],
              art = _step8$value$[0],
              _x = _step8$value$[1],
              _y2 = _step8$value$[2];
            var _foot4 = foot([_x, _y2]),
              px = _foot4[0],
              py = _foot4[1];
            var fallen = view.figure(details, art, [px - 17, py - 13], 51);
            fallen.angle = _i5 % 2 === 0 ? -73 : 81;
            fallen.getComponent(Sprite).color = new Color(129, 126, 134);
          }
          sceneryItem.apply(void 0, ['broken-town-gate'].concat(foot(ROUTE_CELLS.townRoad), [118]));
          sceneryItem.apply(void 0, ['street-rubble'].concat(foot([17, 11]), [50, true]));
          sceneryItem.apply(void 0, ['street-cover'].concat(foot([5, 24]), [82]));
          sceneryItem.apply(void 0, ['street-cover'].concat(foot([8, 26]), [77, true]));
          sceneryItem.apply(void 0, ['street-cover'].concat(foot([31, 14]), [71]));
        } else if (zone === 'town-drain') {
          sceneryItem.apply(void 0, ['street-rubble'].concat(foot([25, 11]), [60]));
          sceneryItem.apply(void 0, ['cave-lantern'].concat(foot([6, 23]), [49]));
          sceneryItem.apply(void 0, ['cave-lantern'].concat(foot([29, 8]), [48]));
          sceneryItem.apply(void 0, ['estate-gate'].concat(foot(TOMB_CELLS.canalExit), [94]));
        } else if (zone === 'flood-road') {
          sceneryItem.apply(void 0, ['street-rubble'].concat(foot([6, 17]), [31, true]));
          sceneryItem.apply(void 0, ['street-rubble'].concat(foot([18, 14]), [36]));
          for (var _i6 = 0, _arr3 = [[4, 10], [9, 12], [13, 8], [17, 11], [19, 10], [6, 14]]; _i6 < _arr3.length; _i6++) {
            var _arr3$_i = _arr3[_i6],
              _x2 = _arr3$_i[0],
              _y3 = _arr3$_i[1];
            var current = view.node(details, '洪水急流', (_x2 + .5) * TILE, (_y3 + .5) * TILE).addComponent(Graphics);
            current.strokeColor = new Color(220, 212, 172, 160);
            current.lineWidth = 2;
            for (var line = 0; line < 3; line++) {
              current.moveTo(-20, line * 7 - 9);
              current.bezierCurveTo(-4, line * 7 + 3, 12, line * 7 - 8, 22, line * 7);
            }
            current.stroke();
          }
        } else if (zone === 'serpent-ridge') {
          sceneryItem.apply(void 0, ['cracked-grave'].concat(foot(TOMB_CELLS.grave), [119]));
        } else if (zone === 'harbor' || zone === 'town') {
          if (zone === 'harbor') {
            var _foot5 = foot(ROUTE_CELLS.harborDock),
              pierX = _foot5[0],
              pierY = _foot5[1];
            sceneryItem('boat', pierX + 79, pierY + 10, 56);
            sceneryItem('boat', pierX - 138, pierY - 155, 45, true);
          }
          var gate = zone === 'harbor' ? ROUTE_CELLS.harborRoad : ROUTE_CELLS.townRoad;
          var _foot6 = foot(gate),
            gateX = _foot6[0],
            gateY = _foot6[1];
          sceneryItem(zone === 'town' && fallenGate ? 'broken-town-gate' : 'road-gate', gateX, gateY, zone === 'town' ? 159 : 101);
          if (zone === 'town') {
            var _foot7 = foot([15, 23]),
              leftX = _foot7[0],
              leftY = _foot7[1];
            var _foot8 = foot([22, 24]),
              rightX = _foot8[0],
              rightY = _foot8[1];
            sceneryItem('workbench', leftX, leftY, 47);
            sceneryItem('baskets', rightX, rightY, 43);
          }
        } else if (zone === 'reef') {
          var _foot9 = foot(ROUTE_CELLS.reefCave),
            mouthX = _foot9[0],
            mouthY = _foot9[1];
          var _foot10 = foot(ROUTE_CELLS.reefWreck),
            wreckX = _foot10[0],
            wreckY = _foot10[1];
          var _foot11 = foot(ROUTE_CELLS.reefDock),
            dockX = _foot11[0],
            dockY = _foot11[1];
          sceneryItem('cave-mouth', mouthX, mouthY, 136);
          sceneryItem('stranded-ferry', wreckX + 25, wreckY - 19, 75, true);
          sceneryItem('boat', dockX - 42, dockY + 12, 46, true);
          sceneryItem('reef-crest', 279, 656, 79);
          sceneryItem('reef-broad', 623, 428, 91, true);
          sceneryItem('reef-round', 1145, 701, 96);
          sceneryItem('reef-round', 742, 1110, 78);
          sceneryItem('reef-broad', 1503, 584, 103, true);
          sceneryItem('reef-crest', 1889, 293, 90);
        } else if (zone === 'cave') {
          for (var _iterator9 = _createForOfIteratorHelperLoose(CAVE_LAMPS), _step9; !(_step9 = _iterator9()).done;) {
            var _cell = _step9.value;
            sceneryItem.apply(void 0, ['cave-lantern'].concat(foot(_cell), [51]));
          }
        } else if (zone === 'sea') {
          for (var _iterator10 = _createForOfIteratorHelperLoose(SEA_REEFS), _step10; !(_step10 = _iterator10()).done;) {
            var _step10$value = _step10.value,
              _step10$value$area = _step10$value.area,
              _x3 = _step10$value$area[0],
              _y4 = _step10$value$area[1],
              w = _step10$value$area[2],
              h = _step10$value$area[3],
              _art = _step10$value.art;
            var layer = _x3 === 0 ? texture : scenery;
            view.image(layer, _art, (_x3 + w / 2) * TILE, (_y4 + h / 2) * TILE, (w + .27) * TILE, (h + .3) * TILE);
          }
        } else if (zone === 'road') {
          var _foot12 = foot(ROUTE_CELLS.roadDoctor),
            bridgeX = _foot12[0],
            bridgeY = _foot12[1];
          var _foot13 = foot(ROUTE_CELLS.roadTown),
            townX = _foot13[0],
            townY = _foot13[1];
          var _foot14 = foot(ROUTE_CELLS.roadHome),
            homeX = _foot14[0],
            homeY = _foot14[1];
          sceneryItem('stone-bridge', bridgeX, bridgeY - 22, 110);
          sceneryItem('medicine-cart', bridgeX + 78, bridgeY + 8, 57);
          sceneryItem('road-gate', townX, townY, 135);
          sceneryItem('road-gate', homeX, homeY, 94);
          sceneryItem('brazier', 1537, 222, 40, true);
          sceneryItem('brazier', 2019, 309, 44);
        } else if (layout.furniture) {
          for (var _iterator11 = _createForOfIteratorHelperLoose(layout.furniture.filter(function (item) {
              return isFloorCover(item.art);
            })), _step11; !(_step11 = _iterator11()).done;) {
            var prop = _step11.value;
            var _w = prop.size[0] * TILE;
            var _h = prop.size[1] * TILE;
            view.image(details, prop.art, prop.at[0] * TILE + _w / 2, prop.at[1] * TILE + _h / 2, _w, _h);
          }
          for (var _iterator12 = _createForOfIteratorHelperLoose(layout.furniture.filter(function (item) {
              return !isFloorCover(item.art);
            })), _step12; !(_step12 = _iterator12()).done;) {
            var _prop = _step12.value;
            var _prop$at = _prop.at,
              _x4 = _prop$at[0],
              _y5 = _prop$at[1];
            var _w2 = _prop.size[0] * TILE - 6;
            var frame = view.frames.get(_prop.art);
            var height = _w2 * frame.rect.height / frame.rect.width;
            sceneryItem(_prop.art, (_x4 + _prop.size[0] / 2) * TILE, (_y5 + _prop.size[1]) * TILE - 3, _prop.art === 'cave-lantern' ? Math.min(58, height) : height);
          }
        }
        for (var _iterator13 = _createForOfIteratorHelperLoose((_REGIONAL_SCENERY$zon = REGIONAL_SCENERY[zone]) != null ? _REGIONAL_SCENERY$zon : []), _step13; !(_step13 = _iterator13()).done;) {
          var _REGIONAL_SCENERY$zon;
          var _prop2 = _step13.value;
          var _foot15 = foot(_prop2.at),
            _x6 = _foot15[0],
            _y7 = _foot15[1];
          var item = sceneryItem(_prop2.art, _x6, _y7, _prop2.height);
          if (_prop2.art === 'mountain-ledge' && Math.floor(_prop2.at[0]) % 2 === 0) item.setScale(-1, 1, 1);
        }
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/HarborView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './HarborData.ts', './HarborScenery.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _createClass, _asyncToGenerator, _regeneratorRuntime, cclegacy, Color, Rect, Node, Layers, UITransform, Graphics, Label, Button, BlockInputEvents, screen, view, sys, director, UIOpacity, Sprite, Vec2, SpriteFrame, Size, ResolutionPolicy, Camera, Canvas, Mask, resources, MAP_WIDTH, ROWS, TILE, ZONES, isRoom, isTombCourt, ROOM_BOUNDS, OCCUPATION_SPRITES, TOMB_ACTORS, TOMB_PROPS, COURT_PROPS, MANOR_ART, REGION_ART, drawHarborField, SURFACE_TILES, SURFACES;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      Color = module.Color;
      Rect = module.Rect;
      Node = module.Node;
      Layers = module.Layers;
      UITransform = module.UITransform;
      Graphics = module.Graphics;
      Label = module.Label;
      Button = module.Button;
      BlockInputEvents = module.BlockInputEvents;
      screen = module.screen;
      view = module.view;
      sys = module.sys;
      director = module.director;
      UIOpacity = module.UIOpacity;
      Sprite = module.Sprite;
      Vec2 = module.Vec2;
      SpriteFrame = module.SpriteFrame;
      Size = module.Size;
      ResolutionPolicy = module.ResolutionPolicy;
      Camera = module.Camera;
      Canvas = module.Canvas;
      Mask = module.Mask;
      resources = module.resources;
    }, function (module) {
      MAP_WIDTH = module.MAP_WIDTH;
      ROWS = module.ROWS;
      TILE = module.TILE;
      ZONES = module.ZONES;
      isRoom = module.isRoom;
      isTombCourt = module.isTombCourt;
      ROOM_BOUNDS = module.ROOM_BOUNDS;
      OCCUPATION_SPRITES = module.OCCUPATION_SPRITES;
      TOMB_ACTORS = module.TOMB_ACTORS;
      TOMB_PROPS = module.TOMB_PROPS;
      COURT_PROPS = module.COURT_PROPS;
      MANOR_ART = module.MANOR_ART;
      REGION_ART = module.REGION_ART;
    }, function (module) {
      drawHarborField = module.drawHarborField;
      SURFACE_TILES = module.SURFACE_TILES;
      SURFACES = module.SURFACES;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c672cK41PhB1rzs+/R/e3sU", "HarborView", undefined);
      var WIDTH = exports('WIDTH', 1280);
      var HEIGHT = exports('HEIGHT', 720);
      var BATTLE_STATUS_SIZE = exports('BATTLE_STATUS_SIZE', 40);
      var FIELD_TINT = {
        day: new Color(0, 0, 0, 0),
        dusk: new Color(47, 31, 62, 69),
        night: new Color(25, 30, 65, 105),
        breach: new Color(65, 24, 28, 42),
        'ash-dawn': new Color(81, 85, 105, 63),
        cellar: new Color(60, 36, 26, 55),
        storm: new Color(43, 68, 76, 74),
        buried: new Color(24, 44, 56, 63),
        manor: new Color(22, 40, 44, 37)
      };
      var COLOR = exports('COLOR', {
        ink: new Color(21, 24, 36),
        panel: new Color(28, 31, 46),
        card: new Color(50, 54, 73),
        edge: new Color(211, 193, 154),
        gold: new Color(255, 198, 107),
        paper: new Color(255, 236, 194),
        muted: new Color(194, 189, 177),
        mint: new Color(146, 227, 206),
        red: new Color(245, 132, 110)
      });
      var BATTLE_BUTTON = {
        well: new Color(16, 20, 30),
        face: new Color(37, 44, 59),
        line: new Color(110, 110, 117),
        highlight: new Color(255, 227, 172),
        gold: new Color(229, 184, 111),
        accent: new Color(184, 201, 205)
      };
      function drawBattleIcon(g, icon, x, color) {
        g.strokeColor = color;
        g.lineWidth = 1.9;
        g.lineCap = Graphics.LineCap.ROUND;
        g.lineJoin = Graphics.LineJoin.ROUND;
        var path = function path(points, closed) {
          if (closed === void 0) {
            closed = false;
          }
          g.moveTo(x + points[0][0], points[0][1]);
          for (var _iterator = _createForOfIteratorHelperLoose(points.slice(1)), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              dx = _step$value[0],
              y = _step$value[1];
            g.lineTo(x + dx, y);
          }
          if (closed) g.close();
        };
        switch (icon) {
          case 'sword':
            path([[-6, -2], [6, 10], [10, 10], [10, 6], [-2, -6]], true);
            path([[-9, 0], [0, -9]]);
            path([[-5, -5], [-9, -9]]);
            break;
          case 'spark':
            path([[0, 11], [3, 3], [11, 0], [3, -3], [0, -11], [-3, -3], [-11, 0], [-3, 3]], true);
            break;
          case 'shield':
            path([[-9, 7], [0, 10], [9, 7], [8, -2], [5, -7], [0, -11], [-5, -7], [-8, -2]], true);
            path([[-4, 0], [-1, -3], [4, 3]]);
            break;
          case 'target':
            g.circle(x, 0, 7);
            path([[0, 10], [0, 4]]);
            path([[0, -4], [0, -10]]);
            path([[-10, 0], [-4, 0]]);
            path([[4, 0], [10, 0]]);
            break;
          case 'stagger':
            path([[2, 11], [-7, 0], [-1, 0], [-3, -10], [7, 2], [1, 2], [2, 11]]);
            break;
          case 'pouch':
            path([[-6, 10], [6, 10], [3, 4], [8, 1], [10, -4], [8, -9], [-8, -9], [-10, -4], [-8, 1], [-3, 4]], true);
            path([[-4, 4], [4, 4]]);
            break;
          case 'escape':
            path([[0, 9], [-9, 9], [-9, -9], [0, -9]]);
            path([[-3, 0], [10, 0]]);
            path([[5, 5], [10, 0], [5, -5]]);
            break;
          case 'back':
            path([[-1, 7], [-8, 0], [-1, -7]]);
            path([[-8, 0], [8, 0]]);
            break;
        }
        g.stroke();
      }
      var PEOPLE = ['ferryman', 'guard', 'hunter', 'healer', 'mage', 'aunt'];
      var SUBJECTS = [].concat(PEOPLE, ['crab', 'kelp', 'king']);
      // Atlas coordinates use an upper-left origin. Each crop includes an alpha margin.
      var PORTRAITS = [[154, 11, 248, 337], [622, 11, 293, 340], [1116, 20, 262, 326], [151, 357, 226, 341], [620, 359, 281, 339], [1115, 368, 254, 330], [150, 745, 252, 225], [606, 722, 254, 255], [1071, 716, 377, 259]];
      var PARTY_HEADS = [[201, 8, 152, 152], [674, 9, 157, 157], [1168, 18, 156, 156], [185, 358, 164, 164], [653, 361, 177, 177]];
      var VILLAGE_LEADS = [[176, 6, 295, 500], [139, 515, 341, 505]];
      var VILLAGE_FAMILY = [[141, 23, 255, 474], [621, 525, 297, 485], [1122, 520, 277, 489]];
      var OCCUPATION_CROPS = [[110, 21, 328, 489], [636, 24, 300, 486], [1136, 22, 296, 487], [119, 525, 312, 490], [615, 527, 302, 489], [1147, 523, 273, 493]];
      var SIEGE_ART = ['hill-shrine', 'siege-beast', 'broken-town-gate'];
      var SIEGE_CROPS = [[73, 91, 563, 577], [707, 148, 688, 506], [1437, 93, 712, 563]];
      var PARTY_IDLE = [[172, 8, 265, 494], [583, 8, 322, 493], [1066, 20, 259, 482], [178, 519, 270, 496], [604, 512, 301, 502], [1092, 523, 246, 492]];
      // Frames share a canvas size per character and keep the torso and feet aligned across a stride.
      var PARTY_WALK = [[[93, 0, 218, 352], [443, 0, 218, 352], [791, 0, 218, 352], [1147, 0, 218, 352], [98, 352, 218, 352], [445, 352, 218, 352], [800, 352, 218, 352], [1153, 353, 218, 352], [97, 728, 218, 352], [444, 722, 218, 352], [792, 728, 218, 352], [1147, 719, 218, 352]], [[86, 5, 290, 333], [448, 4, 290, 333], [806, 4, 290, 333], [1186, 4, 290, 333], [86, 335, 290, 333], [452, 335, 290, 333], [814, 335, 290, 333], [1190, 335, 290, 333], [83, 682, 290, 333], [452, 681, 290, 333], [811, 682, 290, 333], [1192, 681, 290, 333]], [[94, 8, 232, 335], [429, 8, 232, 335], [763, 7, 232, 335], [1107, 9, 232, 335], [89, 365, 232, 335], [431, 366, 232, 335], [771, 363, 232, 335], [1111, 366, 232, 335], [95, 731, 232, 335], [433, 731, 232, 335], [774, 729, 232, 335], [1119, 730, 232, 335]]];
      var RESIDENT_WALK = [[72, 12, 275, 385], [463, 12, 264, 390], [863, 11, 255, 385], [76, 430, 304, 369], [460, 430, 305, 369], [857, 429, 284, 370], [100, 829, 273, 406], [468, 828, 282, 406], [883, 828, 269, 404]];
      var WALK_DIRECTIONS = ['s', 'e', 'n'];
      var WALK_FRAMES = 4;
      var VOYAGE_SCENERY = ['cave-mouth', 'stranded-ferry', 'stone-bridge', 'road-gate', 'medicine-cart'];
      var VOYAGE_SCENERY_CROPS = [[14, 62, 489, 392], [526, 151, 498, 281], [1052, 72, 454, 384], [523, 530, 501, 436], [1024, 590, 482, 367]];
      var VOYAGE_MONSTER_CROPS = [[6, 22, 678, 675], [703, 34, 728, 664], [1487, 104, 679, 581]];
      var VILLAGE_ROLES = ['ferryman', 'guard', 'healer'];
      var SHOP_ART = ['smith-shop', 'tailor-shop', 'jewel-shop', 'smith-hearth', 'cloth-display', 'jewel-display'];
      var SHOP_CROPS = [[15, 46, 495, 433], [535, 47, 487, 433], [1039, 46, 492, 434], [10, 574, 479, 394], [515, 564, 478, 401], [1024, 573, 505, 391]];
      var REEF_CROPS = [[20, 147, 690, 481], [747, 105, 670, 529], [1458, 138, 697, 466]];
      var BOAT_HEADING = [[247, 128, 401, 623], [1133, 157, 401, 639]];
      var WALKERS = [[42, 70, 223, 315], [329, 71, 259, 315], [626, 76, 215, 309], [916, 72, 204, 312], [1202, 77, 246, 307], [1492, 81, 238, 303], [60, 479, 201, 329], [318, 478, 238, 330], [638, 487, 205, 321], [937, 482, 192, 325], [1201, 483, 221, 324], [1528, 486, 194, 321]];
      var SCENERY = ['fisher-house', 'guest-hall', 'market', 'courtyard', 'tower', 'pine', 'boat', 'brazier'];
      var SCENERY_CROPS = [[74, 12, 353, 309], [535, 8, 466, 319], [1084, 14, 393, 309], [592, 347, 356, 318], [1143, 338, 279, 337], [57, 689, 398, 325], [552, 753, 432, 205], [1151, 697, 270, 311]];
      var FURNISHINGS = ['counter', 'bed', 'shelf', 'tea-table', 'workbench', 'baskets', 'chest', 'chest-open', 'rug'];
      var FURNISHING_CROPS = [[43, 58, 427, 244], [569, 53, 402, 248], [1087, 8, 389, 312], [32, 370, 445, 274], [529, 371, 479, 269], [1084, 374, 420, 277], [103, 752, 306, 232], [618, 699, 297, 299], [1075, 751, 410, 226]];
      var ROOM_FIXTURES = ['medicine-cabinet', 'exam-table', 'merchandise', 'room-screen'];
      var ROOM_FIXTURE_CROPS = [[74, 110, 490, 432], [672, 168, 535, 365], [47, 828, 538, 295], [676, 752, 527, 408]];
      var RESIDENT_ART = ['fisher', 'kite-boy', 'basket-woman', 'innkeeper', 'boatwright', 'merchant'];
      var RESIDENT_CROPS = [[33, 56, 250, 356], [324, 69, 267, 343], [637, 63, 231, 349], [934, 56, 200, 356], [1207, 63, 246, 349], [1531, 68, 182, 344], [51, 483, 233, 365], [340, 505, 244, 343], [652, 493, 219, 356], [935, 487, 205, 362], [1216, 488, 242, 361], [1545, 496, 168, 353]];
      var FIELD_SCALE = 1.52;
      var FIELD_BOUNDS = new Rect(0, 0, MAP_WIDTH, ROWS * TILE);
      var _ROOM_BOUNDS$walls = ROOM_BOUNDS.walls,
        roomX = _ROOM_BOUNDS$walls[0],
        roomY = _ROOM_BOUNDS$walls[1],
        roomWidth = _ROOM_BOUNDS$walls[2],
        roomHeight = _ROOM_BOUNDS$walls[3];
      var ROOM_FRAME = new Rect(roomX * TILE, roomY * TILE, roomWidth * TILE, roomHeight * TILE);
      var HarborView = exports('HarborView', /*#__PURE__*/function () {
        function HarborView(parent, cancelMovement) {
          this.root = void 0;
          this.hit = void 0;
          this.world = void 0;
          this.mapActors = void 0;
          this.mapEffects = void 0;
          this.hud = void 0;
          this.movement = void 0;
          this.actions = void 0;
          this.overlay = void 0;
          this.effects = void 0;
          this.frames = new Map();
          this.camera = void 0;
          this.explorationControls = void 0;
          this.viewport = new Rect(0, 0, WIDTH, HEIGHT);
          this.safeViewport = new Rect(0, 0, WIDTH, HEIGHT);
          this.anchoredLayers = new Map();
          this.covers = new Map();
          this.portraitPrompt = void 0;
          this.pausedForPortrait = false;
          this.mapClip = void 0;
          this.mapCamera = void 0;
          this.mapTint = void 0;
          this.ground = void 0;
          this.scenery = void 0;
          this.fieldActors = [];
          this.currentZone = null;
          this.mood = 'day';
          this.cameraFrame = FIELD_BOUNDS;
          this.mapScale = 1;
          this.center = [MAP_WIDTH / 2, HEIGHT / 2];
          this.target = this.center;
          this.cancelMovement = cancelMovement;
          if (sys.isBrowser && typeof document !== 'undefined') {
            var meta = document.querySelector('meta[name="viewport"]');
            if (meta && !meta.content.includes('viewport-fit=')) meta.content += ',viewport-fit=cover';
          }
          view.setDesignResolutionSize(WIDTH, HEIGHT, ResolutionPolicy.SHOW_ALL);
          this.root = new Node('雾港画面');
          this.root.layer = Layers.Enum.UI_2D;
          this.root.parent = parent;
          this.root.addComponent(UITransform).setContentSize(WIDTH, HEIGHT);
          var cameraNode = this.layer('画面相机');
          var camera = this.camera = cameraNode.addComponent(Camera);
          camera.projection = Camera.ProjectionType.ORTHO;
          camera.clearFlags = Camera.ClearFlag.SOLID_COLOR;
          camera.clearColor = COLOR.ink;
          camera.visibility = Layers.Enum.UI_2D;
          this.root.addComponent(Canvas).cameraComponent = camera;
          this.mapClip = this.layer('地图画框');
          this.mapClip.addComponent(Mask);
          this.mapCamera = this.layer('地图镜头', this.mapClip);
          this.ground = this.layer('地表与岸线', this.mapCamera);
          this.scenery = this.layer('建筑与景物', this.mapCamera);
          this.mapActors = this.layer('探索角色', this.mapCamera);
          this.mapEffects = this.layer('探索反馈', this.mapCamera);
          this.mapTint = this.layer('环境光', this.mapClip).addComponent(Graphics);
          this.mapClip.active = false;
          this.hit = this.layer('行走触区');
          this.hit.active = false;
          this.world = this.anchoredLayer('战斗角色', 'center');
          this.hud = this.layer('界面');
          this.explorationControls = this.layer('探索操作');
          this.explorationControls.active = false;
          this.movement = this.layer('移动', this.explorationControls);
          this.actions = this.layer('操作', this.explorationControls);
          this.effects = this.layer('反馈');
          this.overlay = this.layer('弹窗');
          this.portraitPrompt = this.layer('横屏提示');
          this.portraitPrompt.active = false;
          this.cover(this.portraitPrompt, '横屏遮罩', COLOR.ink).addComponent(BlockInputEvents);
          var icon = this.node(this.portraitPrompt, '横屏图示', 640, 307).addComponent(Graphics);
          icon.strokeColor = COLOR.gold;
          icon.lineWidth = 5;
          icon.roundRect(-53, -29, 106, 58, 10);
          icon.moveTo(38, -6);
          icon.lineTo(38, 6);
          icon.stroke();
          this.text(this.portraitPrompt, '请横屏游玩', 252, 363, 776, 74, 61, COLOR.paper, true).isBold = true;
          view.on('design-resolution-changed', this.resizeViewport, this);
          this.resizeViewport();
        }
        var _proto = HarborView.prototype;
        _proto.layer = function layer(name, parent) {
          if (parent === void 0) {
            parent = this.root;
          }
          return this.node(parent, name, WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT);
        };
        _proto.anchoredLayer = function anchoredLayer(name, anchor, parent) {
          var _this = this;
          if (parent === void 0) {
            parent = this.root;
          }
          var layer = this.layer(name, parent);
          this.anchoredLayers.set(layer, anchor);
          layer.once(Node.EventType.NODE_DESTROYED, function () {
            return _this.anchoredLayers["delete"](layer);
          });
          this.layoutLayer(layer, anchor);
          return layer;
        };
        _proto.node = function node(parent, name, x, y, w, h) {
          if (w === void 0) {
            w = 0;
          }
          if (h === void 0) {
            h = 0;
          }
          var node = new Node(name);
          node.layer = Layers.Enum.UI_2D;
          node.parent = parent;
          node.addComponent(UITransform).setContentSize(w, h);
          this.move(node, [x, y]);
          return node;
        };
        _proto.move = function move(node, point) {
          node.setPosition(point[0] - WIDTH / 2, HEIGHT / 2 - point[1]);
        };
        _proto.clear = function clear(layer) {
          for (var _i = 0, _arr = [].concat(layer.children); _i < _arr.length; _i++) {
            var child = _arr[_i];
            child.removeFromParent();
            child.destroy();
          }
        };
        _proto.box = function box(layer, name, x, y, w, h, color, edge, radius) {
          if (color === void 0) {
            color = COLOR.panel;
          }
          if (radius === void 0) {
            radius = 0;
          }
          var node = this.node(layer, name, x + w / 2, y + h / 2, w, h);
          var g = node.addComponent(Graphics);
          g.fillColor = color;
          if (radius > 0) g.roundRect(-w / 2, -h / 2, w, h, radius);else g.rect(-w / 2, -h / 2, w, h);
          g.fill();
          if (edge) {
            g.strokeColor = edge;
            g.lineWidth = 2;
            if (radius > 0) g.roundRect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4, Math.max(0, radius - 2));else g.rect(-w / 2 + 2, -h / 2 + 2, w - 4, h - 4);
            g.stroke();
          }
          return node;
        };
        _proto.text = function text(layer, body, x, y, width, height, size, color, centered, wrap) {
          if (size === void 0) {
            size = 23;
          }
          if (color === void 0) {
            color = COLOR.paper;
          }
          if (centered === void 0) {
            centered = false;
          }
          if (wrap === void 0) {
            wrap = false;
          }
          var node = this.node(layer, body.slice(0, 18), x + width / 2, y + height / 2, width, height);
          var label = node.addComponent(Label);
          label.fontFamily = 'Microsoft YaHei';
          label.fontSize = size;
          label.lineHeight = Math.round(size * 1.47);
          label.color = color;
          label.horizontalAlign = centered ? Label.HorizontalAlign.CENTER : Label.HorizontalAlign.LEFT;
          label.verticalAlign = Label.VerticalAlign.CENTER;
          label.overflow = Label.Overflow.CLAMP;
          label.enableWrapText = wrap;
          label.string = body;
          return label;
        };
        _proto.wrappedText = function wrappedText(layer, body, x, y, width, size, color) {
          if (color === void 0) {
            color = COLOR.paper;
          }
          var label = this.text(layer, body, x, y, width, 0, size, color, false, true);
          label.node.getComponent(UITransform).setAnchorPoint(.5, 1);
          label.verticalAlign = Label.VerticalAlign.TOP;
          label.lineHeight = Math.round(size * 1.35);
          label.overflow = Label.Overflow.RESIZE_HEIGHT;
          label.updateRenderData(true);
          return label;
        };
        _proto.button = function button(layer, body, x, y, w, h, action, emphasis, enabled, size, style) {
          var _style$fill, _style$edge;
          if (emphasis === void 0) {
            emphasis = false;
          }
          if (enabled === void 0) {
            enabled = true;
          }
          if (size === void 0) {
            size = 23;
          }
          var color = (_style$fill = style == null ? void 0 : style.fill) != null ? _style$fill : emphasis && enabled ? COLOR.gold : COLOR.card;
          var edge = (_style$edge = style == null ? void 0 : style.edge) != null ? _style$edge : enabled && !emphasis ? COLOR.edge : undefined;
          var base = this.box(layer, body, x, y, w, h, color, edge, style == null ? void 0 : style.radius);
          var button = base.addComponent(Button);
          button.interactable = enabled;
          button.transition = Button.Transition.SCALE;
          button.zoomScale = .96;
          base.on(Button.EventType.CLICK, action);
          var label = this.text(base, body, WIDTH / 2 - w / 2 + 3, HEIGHT / 2 - h / 2, w - 6, h, size, emphasis && enabled ? COLOR.ink : enabled ? COLOR.paper : COLOR.muted, true);
          label.isBold = emphasis;
          return label;
        };
        _proto.battleButton = function battleButton(layer, body, x, y, w, h, action, icon, primary, enabled, size) {
          if (primary === void 0) {
            primary = false;
          }
          if (enabled === void 0) {
            enabled = true;
          }
          if (size === void 0) {
            size = 23;
          }
          var colors = BATTLE_BUTTON;
          var base = this.box(layer, body, x, y, w, h, colors.well, undefined, 12);
          var g = base.getComponent(Graphics);
          g.roundRect(-w / 2 + 1, -h / 2 + 4, w - 2, h - 5, 11);
          g.fillColor = primary ? colors.gold : colors.face;
          g.fill();
          g.roundRect(-w / 2 + 2, -h / 2 + 5, w - 4, h - 7, 10);
          g.strokeColor = primary ? colors.highlight : colors.line;
          g.lineWidth = 1;
          g.stroke();
          g.moveTo(-w / 2 + 13, h / 2 - 6);
          g.lineTo(w / 2 - 13, h / 2 - 6);
          g.strokeColor = primary ? new Color(255, 238, 197, 158) : new Color(195, 211, 227, 43);
          g.stroke();
          var iconX = -w / 2 + 28;
          var labelColor = enabled ? primary ? new Color(46, 32, 19) : COLOR.paper : COLOR.muted;
          if (icon) {
            g.fillColor = primary ? new Color(96, 58, 17, 37) : new Color(15, 21, 30, 132);
            g.roundRect(iconX - 17, -15, 34, 34, 8);
            g.fill();
            drawBattleIcon(g, icon, iconX, primary ? labelColor : colors.accent);
          }
          var inset = icon ? 48 : 0;
          this.text(base, body, WIDTH / 2 - w / 2 + inset, HEIGHT / 2 - h / 2 - 1, w - inset - (icon ? 12 : 0), h, size, labelColor, true).isBold = true;
          var button = base.addComponent(Button);
          button.interactable = enabled;
          button.transition = Button.Transition.SCALE;
          button.zoomScale = .96;
          button.duration = .10;
          base.on(Button.EventType.CLICK, action);
        };
        _proto.battleStatusBadge = function battleStatusBadge(layer, name, x, y, turns, icon, accent, action) {
          var size = BATTLE_STATUS_SIZE;
          var badge = this.box(layer, name, x, y, size, size, BATTLE_BUTTON.well, accent, 8);
          drawBattleIcon(badge.getComponent(Graphics), icon, -3, accent);
          var corner = [WIDTH / 2 + size / 2 - 20, HEIGHT / 2 + size / 2 - 20];
          this.box.apply(this, [badge, '回合底'].concat(corner, [19, 19, accent, undefined, 4]));
          this.text.apply(this, [badge, String(turns)].concat(corner, [19, 19, 15, COLOR.ink, true])).isBold = true;
          var button = badge.addComponent(Button);
          button.transition = Button.Transition.SCALE;
          button.zoomScale = .96;
          badge.on(Button.EventType.CLICK, action);
        };
        _proto.cover = function cover(layer, name, color) {
          var _this2 = this;
          var _this$viewport = this.viewport,
            x = _this$viewport.x,
            y = _this$viewport.y,
            width = _this$viewport.width,
            height = _this$viewport.height;
          var cover = this.box(layer, name, x, y, width, height, color);
          this.covers.set(cover, color);
          cover.once(Node.EventType.NODE_DESTROYED, function () {
            return _this2.covers["delete"](cover);
          });
          return cover;
        };
        _proto.shade = function shade(anchor, overlay, color) {
          if (anchor === void 0) {
            anchor = 'center';
          }
          if (overlay === void 0) {
            overlay = this.overlay;
          }
          if (color === void 0) {
            color = new Color(21, 24, 36, 134);
          }
          this.clear(overlay);
          var backdrop = this.cover(overlay, '遮罩', color);
          backdrop.addComponent(BlockInputEvents);
          return this.anchoredLayer('内容', anchor, overlay);
        };
        _proto.scene = function scene(zone, interactive, mood) {
          if (interactive === void 0) {
            interactive = !!zone;
          }
          if (mood === void 0) {
            mood = 'day';
          }
          this.mapClip.active = !!zone;
          this.setExplorationInput(interactive);
          this.camera.clearColor = zone ? COLOR.ink : new Color(12, 13, 23);
          if (!zone) return;
          var rebuild = this.currentZone !== zone || zone === 'town' && this.mood === 'breach' !== (mood === 'breach');
          this.mood = mood;
          this.lightMap();
          if (!rebuild) return;
          this.currentZone = zone;
          var floor = ZONES[zone].floor;
          var width = floor[0].length * TILE;
          var height = floor.length * TILE;
          this.cameraFrame = isRoom(zone) || zone === 'town-cellar' ? ROOM_FRAME : new Rect(0, 0, width, height);
          this.clear(this.ground);
          this.clear(this.scenery);
          this.clear(this.mapEffects);
          this.box(this.ground, '场景底色', 0, 0, width, height, COLOR.ink);
          drawHarborField(this, this.ground, this.scenery, zone, mood === 'breach');
        };
        _proto.setExplorationInput = function setExplorationInput(enabled) {
          this.hit.active = enabled;
          this.explorationControls.active = enabled;
        };
        _proto.setFieldMood = function setFieldMood(mood) {
          this.mood = mood;
          this.lightMap();
        };
        _proto.moveActorToEffects = function moveActorToEffects(sprite) {
          var index = this.fieldActors.findIndex(function (actor) {
            return actor.base === sprite;
          });
          if (index >= 0) {
            this.fieldActors[index].opacity.opacity = 255;
            this.fieldActors.splice(index, 1);
          }
          sprite.setParent(this.mapEffects, true);
        };
        _proto.lightMap = function lightMap() {
          var tint = this.mapTint;
          tint.clear();
          var color = FIELD_TINT[this.mood];
          if (!color.a) return;
          tint.fillColor = color;
          tint.rect(-this.viewport.width / 2, -this.viewport.height / 2, this.viewport.width, this.viewport.height);
          tint.fill();
        };
        _proto.frameMap = function frameMap(target) {
          var widthScale = this.viewport.width / this.cameraFrame.width;
          var heightScale = this.viewport.height / this.cameraFrame.height;
          var zone = this.currentZone;
          var wide = zone && (isTombCourt(zone) || zone === 'tomb-maze' || zone === 'town-ruins' || zone === 'town-drain' || zone === 'flood-road' || zone === 'serpent-ridge');
          var landscape = zone === 'harbor' || zone === 'town' || zone === 'road' || zone === 'reef';
          this.mapScale = Math.max(wide ? 1.24 : landscape ? 1.36 : FIELD_SCALE, widthScale, heightScale);
          this.follow(target, 1);
        };
        _proto.follow = function follow(target, weight) {
          this.target = target;
          var frame = this.cameraFrame;
          var halfX = Math.min(frame.width, this.viewport.width / this.mapScale) / 2;
          var halfY = Math.min(frame.height, this.viewport.height / this.mapScale) / 2;
          var x = Math.max(frame.x + halfX, Math.min(frame.xMax - halfX, target[0]));
          var aimY = this.currentZone && isTombCourt(this.currentZone) ? target[1] - 52 : target[1];
          var y = Math.max(frame.y + halfY, Math.min(frame.yMax - halfY, aimY));
          var next = [this.center[0] + (x - this.center[0]) * weight, this.center[1] + (y - this.center[1]) * weight];
          if (weight < 1 && Math.abs(x - this.center[0]) < .04 && Math.abs(y - this.center[1]) < .04) return;
          this.center = next;
          this.mapCamera.setScale(this.mapScale, this.mapScale, 1);
          this.mapCamera.setPosition((WIDTH / 2 - this.center[0]) * this.mapScale, (this.center[1] - HEIGHT / 2) * this.mapScale);
        };
        _proto.mapPoint = function mapPoint(screenX, screenY) {
          return [this.center[0] + (screenX - WIDTH / 2) / this.mapScale, this.center[1] + (screenY - HEIGHT / 2) / this.mapScale];
        };
        _proto.resizeViewport = function resizeViewport() {
          var _screen$windowSize = screen.windowSize,
            widthPixels = _screen$windowSize.width,
            heightPixels = _screen$windowSize.height;
          if (!(widthPixels > 0 && heightPixels > 0)) return;
          var width = widthPixels / view.getScaleX();
          var height = heightPixels / view.getScaleY();
          this.viewport.set((WIDTH - width) / 2, (HEIGHT - height) / 2, width, height);
          this.lightMap();
          this.mapClip.getComponent(UITransform).setContentSize(width, height);
          this.hit.getComponent(UITransform).setContentSize(width, height);
          var safe = sys.getSafeAreaRect(false);
          var left = Math.max(this.viewport.x, safe.x);
          var right = Math.min(this.viewport.xMax, safe.xMax);
          var top = Math.max(this.viewport.y, HEIGHT - safe.yMax);
          var bottom = Math.min(this.viewport.yMax, HEIGHT - safe.y);
          if (right > left && bottom > top) this.safeViewport.set(left, top, right - left, bottom - top);else this.safeViewport.set(this.viewport.x, this.viewport.y, width, height);
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.anchoredLayers), _step2; !(_step2 = _iterator2()).done;) {
            var _step2$value = _step2.value,
              layer = _step2$value[0],
              anchor = _step2$value[1];
            this.layoutLayer(layer, anchor);
          }
          this.layoutControls();
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.covers), _step3; !(_step3 = _iterator3()).done;) {
            var _step3$value = _step3.value,
              node = _step3$value[0],
              color = _step3$value[1];
            node.getComponent(UITransform).setContentSize(width, height);
            var graphics = node.getComponent(Graphics);
            graphics.clear();
            graphics.fillColor = color;
            graphics.rect(-width / 2, -height / 2, width, height);
            graphics.fill();
          }
          var portrait = widthPixels < heightPixels;
          if (portrait !== this.portraitPrompt.active) {
            this.portraitPrompt.active = portrait;
            if (portrait) {
              this.cancelMovement();
              this.portraitPrompt.setSiblingIndex(this.root.children.length - 1);
              if (!director.isPaused()) {
                director.pause();
                this.pausedForPortrait = true;
              }
            } else this.resumeAfterPortrait();
          }
          if (!portrait) this.frameMap(this.target);
        };
        _proto.layoutLayer = function layoutLayer(layer, anchor) {
          var bounds = this.safeViewport;
          var scale = Math.min(1, bounds.width / WIDTH, bounds.height / HEIGHT);
          var halfHeight = HEIGHT * scale / 2;
          var y = anchor === 'top' ? bounds.y + halfHeight : anchor === 'bottom' ? bounds.yMax - halfHeight : bounds.y + bounds.height / 2;
          this.move(layer, [bounds.x + bounds.width / 2, y]);
          layer.setScale(scale, scale, 1);
        };
        _proto.layoutControls = function layoutControls() {
          var bounds = this.safeViewport;
          var buttonPixels = 86 * view.getScaleX() / screen.devicePixelRatio;
          var scale = Math.min(1.3, Math.max(1, 44 / buttonPixels));
          var x = (scale - 1) * WIDTH / 2;
          var y = HEIGHT - bounds.yMax + (scale - 1) * HEIGHT / 2;
          this.movement.setScale(scale, scale, 1);
          this.actions.setScale(scale, scale, 1);
          this.movement.setPosition(bounds.x + x, y, 0);
          this.actions.setPosition(bounds.xMax - WIDTH - x, y, 0);
        };
        _proto.resumeAfterPortrait = function resumeAfterPortrait() {
          if (!this.pausedForPortrait) return;
          this.pausedForPortrait = false;
          director.resume();
        };
        _proto.clearMapActors = function clearMapActors() {
          this.clear(this.mapActors);
          this.fieldActors.length = 0;
        };
        _proto.trackMapActor = function trackMapActor(base, sprite, person) {
          this.fieldActors.push({
            base: base,
            sprite: sprite,
            person: person,
            transform: sprite.getComponent(UITransform),
            opacity: sprite.addComponent(UIOpacity)
          });
        };
        _proto.updateMapActors = function updateMapActors(dt) {
          var actors = this.fieldActors.filter(function (actor) {
            return actor.base.active;
          }).map(function (actor) {
            var base = actor.base,
              sprite = actor.sprite,
              transform = actor.transform;
            var x = base.position.x + WIDTH / 2;
            var y = HEIGHT / 2 - base.position.y;
            var width = transform.width * Math.abs(sprite.scale.x);
            var height = transform.height * Math.abs(sprite.scale.y);
            var lift = base === sprite ? 0 : sprite.position.y;
            var bounds = new Rect(x - width * .45, y - lift - height * (1 - transform.anchorY) + 2, width * .9, height - 4);
            return {
              actor: actor,
              y: y,
              bounds: bounds
            };
          }).sort(function (a, b) {
            return a.y - b.y;
          });
          var fadeStep = 1050 * dt;
          actors.forEach(function (_ref, index) {
            var actor = _ref.actor,
              bounds = _ref.bounds;
            if (actor.base.getSiblingIndex() !== index) actor.base.setSiblingIndex(index);
            var cover = 0;
            for (var back = 0; back < index; back++) {
              if (!actors[back].actor.person) continue;
              var other = actors[back].bounds;
              var horizontal = Math.min(bounds.xMax, other.xMax) - Math.max(bounds.x, other.x);
              var vertical = Math.min(bounds.yMax, other.yMax) - Math.max(bounds.y, other.y);
              cover = Math.max(cover, Math.min(1, (horizontal - 4) / 14, (vertical - 3) / 15));
            }
            var previous = actor.opacity.opacity;
            var desired = 255 - Math.round(125 * cover);
            var next = Math.round(Math.max(previous - fadeStep, Math.min(previous + fadeStep, desired)));
            if (next !== previous) actor.opacity.opacity = next;
          });
        };
        _proto.image = function image(layer, art, x, y, width, height) {
          var frame = this.frames.get(art);
          var node = this.node(layer, art, x, y, width, height);
          var sprite = node.addComponent(Sprite);
          sprite.sizeMode = Sprite.SizeMode.CUSTOM;
          sprite.spriteFrame = frame != null ? frame : null;
          return node;
        };
        _proto.tileStrip = function tileStrip(layer, art, tileX, tileY, region, alpha) {
          var key = art + ":" + region.join(',');
          var x = region[0],
            y = region[1],
            width = region[2],
            height = region[3];
          if (!this.frames.has(key)) {
            var source = this.frames.get(art);
            var rect = source.rect;
            var left = Math.round(x * rect.width / TILE);
            var top = Math.round(y * rect.height / TILE);
            var right = Math.round((x + width) * rect.width / TILE);
            var bottom = Math.round((y + height) * rect.height / TILE);
            this.crop(key, source, [rect.x + left, rect.y + top, right - left, bottom - top]);
          }
          var strip = this.image(layer, key, tileX + x + width / 2, tileY + y + height / 2, width, height);
          strip.getComponent(Sprite).color = new Color(255, 255, 255, alpha);
        };
        _proto.figure = function figure(layer, art, point, height) {
          var frame = this.frames.get(art);
          var width = height * (frame ? frame.rect.width / frame.rect.height : .75);
          var node = this.image(layer, art, point[0], point[1], width, height);
          node.getComponent(UITransform).setAnchorPoint(new Vec2(.5, 0));
          return node;
        };
        _proto.frame = function frame(node, key) {
          var sprite = node.getComponent(Sprite);
          var frame = this.frames.get(key);
          if (!frame || sprite.spriteFrame === frame) return;
          var transform = node.getComponent(UITransform);
          var height = transform.height;
          sprite.spriteFrame = frame;
          transform.setContentSize(height * frame.rect.width / frame.rect.height, height);
        };
        _proto.load = /*#__PURE__*/function () {
          var _load = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
            var _this3 = this;
            var load, _yield$Promise$all, portraits, walkers, scenery, surfaces, furnishings, residents, interiors, workshop, fixtures, leads, family, voyage, monsters, shops, reefs, idle, acheWalk, shiliuWalk, xiaomanWalk, residentWalk, boatHeading, occupations, siege, tombActors, tombProps, courtProps, manor, regional, caveLamp, walkAtlases, tombActorCrops, tombPropCrops, courtPropCrops, manorCrops, regionalCrops, timberBorder, row, col, x, y, border;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  load = function load(name) {
                    return new Promise(function (resolve, reject) {
                      resources.load("illustrations/" + name + "/spriteFrame", SpriteFrame, function (error, frame) {
                        if (error) reject(error);else resolve(frame);
                      });
                    });
                  };
                  _context.next = 3;
                  return Promise.all([load('portraits'), load('walkers'), load('scenery'), load('surfaces'), load('furnishings'), load('residents'), load('interior-surfaces'), load('workshop-door'), load('room-fixtures'), load('village-leads-painted'), load('village-family-painted'), load('voyage-scenery'), load('voyage-monsters-painted'), load('local-shops-painted'), load('sea-reefs'), load('party-idle'), load('ache-walk'), load('shiliu-walk'), load('xiaoman-walk'), load('villagers-walk'), load('boat-heading'), load('npc-occupations'), load('town-siege'), load('tomb-actors'), load('tomb-props'), load('court-relics'), load('manor-architecture'), load('regional-landmarks'), load('cave-lamp')]);
                case 3:
                  _yield$Promise$all = _context.sent;
                  portraits = _yield$Promise$all[0];
                  walkers = _yield$Promise$all[1];
                  scenery = _yield$Promise$all[2];
                  surfaces = _yield$Promise$all[3];
                  furnishings = _yield$Promise$all[4];
                  residents = _yield$Promise$all[5];
                  interiors = _yield$Promise$all[6];
                  workshop = _yield$Promise$all[7];
                  fixtures = _yield$Promise$all[8];
                  leads = _yield$Promise$all[9];
                  family = _yield$Promise$all[10];
                  voyage = _yield$Promise$all[11];
                  monsters = _yield$Promise$all[12];
                  shops = _yield$Promise$all[13];
                  reefs = _yield$Promise$all[14];
                  idle = _yield$Promise$all[15];
                  acheWalk = _yield$Promise$all[16];
                  shiliuWalk = _yield$Promise$all[17];
                  xiaomanWalk = _yield$Promise$all[18];
                  residentWalk = _yield$Promise$all[19];
                  boatHeading = _yield$Promise$all[20];
                  occupations = _yield$Promise$all[21];
                  siege = _yield$Promise$all[22];
                  tombActors = _yield$Promise$all[23];
                  tombProps = _yield$Promise$all[24];
                  courtProps = _yield$Promise$all[25];
                  manor = _yield$Promise$all[26];
                  regional = _yield$Promise$all[27];
                  caveLamp = _yield$Promise$all[28];
                  if (this.root.isValid) {
                    _context.next = 35;
                    break;
                  }
                  return _context.abrupt("return");
                case 35:
                  SUBJECTS.forEach(function (key, i) {
                    if (VILLAGE_ROLES.indexOf(key) < 0) _this3.crop(key, portraits, PORTRAITS[i]);
                  });
                  PARTY_HEADS.forEach(function (area, i) {
                    if (VILLAGE_ROLES.indexOf(PEOPLE[i]) < 0) _this3.crop(PEOPLE[i] + '.head', portraits, area);
                  });
                  PEOPLE.forEach(function (key, i) {
                    if (VILLAGE_ROLES.indexOf(key) >= 0) return;
                    _this3.crop(key + '.e', walkers, WALKERS[i]);
                    _this3.crop(key + '.n', walkers, WALKERS[i + PEOPLE.length]);
                  });
                  this.crop('ferryman', leads, VILLAGE_LEADS[0]);
                  this.crop('guard', leads, VILLAGE_LEADS[1]);
                  this.crop('healer', family, VILLAGE_FAMILY[0]);
                  walkAtlases = [acheWalk, shiliuWalk, xiaomanWalk];
                  VILLAGE_ROLES.forEach(function (role, i) {
                    _this3.crop(role + '.e', idle, PARTY_IDLE[i]);
                    _this3.crop(role + '.n', idle, PARTY_IDLE[i + VILLAGE_ROLES.length]);
                    PARTY_WALK[i].forEach(function (area, index) {
                      var direction = WALK_DIRECTIONS[Math.floor(index / WALK_FRAMES)];
                      _this3.crop(role + ".walk." + direction + "." + index % WALK_FRAMES, walkAtlases[i], area);
                    });
                  });
                  ['fisher', 'kite-boy', 'basket-woman'].forEach(function (role, i) {
                    _this3.crop(role + '.walk.s.0', residentWalk, RESIDENT_WALK[i * 3]);
                    _this3.crop(role + '.walk.s.2', residentWalk, RESIDENT_WALK[i * 3 + 1]);
                    _this3.crop(role + '.walk.n.0', residentWalk, RESIDENT_WALK[i * 3 + 2]);
                    _this3.crop(role + '.walk.n.2', residentWalk, RESIDENT_WALK[i * 3 + 2]);
                  });
                  this.crop('ferryman.head', leads, [172, 7, 281, 281]);
                  this.crop('guard.head', leads, [136, 515, 339, 339]);
                  this.crop('healer.head', family, [139, 22, 247, 247]);
                  ['boatfather', 'brother'].forEach(function (key, i) {
                    return _this3.crop(key, family, VILLAGE_FAMILY[i + 1]);
                  });
                  OCCUPATION_SPRITES.forEach(function (key, i) {
                    return _this3.crop(key, occupations, OCCUPATION_CROPS[i]);
                  });
                  SIEGE_ART.forEach(function (key, i) {
                    return _this3.crop(key, siege, SIEGE_CROPS[i]);
                  });
                  tombActorCrops = [[149, 12, 211, 476], [653, 11, 226, 480], [1112, 33, 357, 449], [120, 525, 302, 489], [640, 521, 256, 492], [1062, 528, 434, 484]];
                  tombPropCrops = [[25, 68, 462, 385], [521, 36, 494, 433], [1036, 129, 487, 313], [25, 653, 460, 246], [541, 651, 443, 300], [1065, 526, 427, 480]];
                  TOMB_ACTORS.forEach(function (key, i) {
                    return _this3.crop(key, tombActors, tombActorCrops[i]);
                  });
                  TOMB_PROPS.forEach(function (key, i) {
                    return _this3.crop(key, tombProps, tombPropCrops[i]);
                  });
                  courtPropCrops = [[108, 17, 316, 476], [521, 96, 486, 350], [1051, 18, 461, 474], [5, 590, 502, 350], [521, 585, 500, 398], [1026, 548, 508, 416]];
                  COURT_PROPS.forEach(function (key, i) {
                    return _this3.crop(key, courtProps, courtPropCrops[i]);
                  });
                  manorCrops = [[1, 90, 510, 345], [520, 114, 496, 322], [1039, 113, 483, 315], [17, 573, 477, 398], [581, 531, 377, 450], [1060, 531, 441, 471]];
                  MANOR_ART.forEach(function (key, i) {
                    return _this3.crop(key, manor, manorCrops[i]);
                  });
                  this.crop('manor-post', manor, [129, 295, 58, 138]);
                  regionalCrops = [[4, 1, 488, 485], [519, 50, 467, 454], [1024, 123, 512, 317], [0, 540, 512, 468], [512, 515, 512, 498], [1024, 623, 512, 325]];
                  REGION_ART.forEach(function (key, i) {
                    return _this3.crop(key, regional, regionalCrops[i]);
                  });
                  this.crop('shrine-altar', siege, [311, 377, 139, 183]);
                  this.crop('shrine-mat', furnishings, [695, 97, 205, 138]);
                  VOYAGE_SCENERY.forEach(function (key, i) {
                    return _this3.crop(key, voyage, VOYAGE_SCENERY_CROPS[i]);
                  });
                  this.crop('cave-lantern', caveLamp, [79, 114, 674, 1646]);
                  ['tidefish', 'fieldrat', 'reedcrawler'].forEach(function (key, i) {
                    return _this3.crop(key, monsters, VOYAGE_MONSTER_CROPS[i]);
                  });
                  SHOP_ART.forEach(function (key, i) {
                    return _this3.crop(key, shops, SHOP_CROPS[i]);
                  });
                  ['reef-broad', 'reef-round', 'reef-crest'].forEach(function (key, i) {
                    return _this3.crop(key, reefs, REEF_CROPS[i]);
                  });
                  ['boat-north', 'boat-south'].forEach(function (key, i) {
                    return _this3.crop(key, boatHeading, BOAT_HEADING[i]);
                  });
                  SCENERY.forEach(function (key, i) {
                    return _this3.crop(key, scenery, SCENERY_CROPS[i]);
                  });
                  this.crop('workshop', workshop, [36, 39, 1303, 1037]);
                  FURNISHINGS.forEach(function (key, i) {
                    return _this3.crop(key, furnishings, FURNISHING_CROPS[i]);
                  });
                  ROOM_FIXTURES.forEach(function (key, i) {
                    return _this3.crop(key, fixtures, ROOM_FIXTURE_CROPS[i]);
                  });
                  RESIDENT_ART.forEach(function (key, i) {
                    _this3.crop(key, residents, RESIDENT_CROPS[i]);
                    _this3.crop(key + '.n', residents, RESIDENT_CROPS[i + RESIDENT_ART.length]);
                  });
                  this.crop('room-timber', interiors, [2, 2, 883, 883]);
                  this.crop('room-masonry', interiors, [889, 2, 883, 883]);
                  timberBorder = function timberBorder(index) {
                    return 2 + Math.floor(index * 883 / SURFACE_TILES);
                  };
                  for (row = 0; row < SURFACE_TILES; row++) {
                    for (col = 0; col < SURFACE_TILES; col++) {
                      x = timberBorder(col), y = timberBorder(row);
                      this.crop('manor-wood.' + (row * SURFACE_TILES + col), interiors, [x, y, timberBorder(col + 1) - x, timberBorder(row + 1) - y]);
                    }
                  }
                  border = function border(index) {
                    return 2 + Math.floor(index * 508 / SURFACE_TILES);
                  };
                  SURFACES.forEach(function (key, i) {
                    var originX = i % 3 * 512;
                    var originY = Math.floor(i / 3) * 512;
                    for (var _row = 0; _row < SURFACE_TILES; _row++) {
                      for (var _col = 0; _col < SURFACE_TILES; _col++) {
                        var _x = border(_col);
                        var _y = border(_row);
                        _this3.crop(key + '.' + (_row * SURFACE_TILES + _col), surfaces, [originX + _x, originY + _y, border(_col + 1) - _x, border(_row + 1) - _y]);
                      }
                    }
                  });
                case 80:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
          function load() {
            return _load.apply(this, arguments);
          }
          return load;
        }();
        _proto.crop = function crop(key, atlas, area) {
          var x = area[0],
            y = area[1],
            width = area[2],
            height = area[3];
          var frame = new SpriteFrame();
          frame.texture = atlas.texture;
          frame.rect = new Rect(x, y, width, height);
          frame.originalSize = new Size(width, height);
          frame.packable = false;
          this.frames.set(key, frame);
        };
        _proto.dispose = function dispose() {
          view.off('design-resolution-changed', this.resizeViewport, this);
          this.resumeAfterPortrait();
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.frames.values()), _step4; !(_step4 = _iterator4()).done;) {
            var frame = _step4.value;
            frame.destroy();
          }
          this.frames.clear();
        };
        _createClass(HarborView, [{
          key: "needsLandscape",
          get: function get() {
            return this.portraitPrompt.active;
          }
        }]);
        return HarborView;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./FogHarbor.ts', './HarborBattle.ts', './HarborData.ts', './HarborProgression.ts', './HarborScenery.ts', './HarborView.ts'], function () {
  return {
    setters: [null, null, null, null, null, null],
    execute: function () {}
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});