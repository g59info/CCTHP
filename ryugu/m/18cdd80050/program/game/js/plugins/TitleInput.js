/*:
 * @target MZ
 * @plugindesc v1.5 タイトル画面の入力拡張
 * @author G59
 *
 * @param mapId
 * @type number
 * @default 0
 *
 * @param x
 * @type number
 * @default 0
 *
 * @param y
 * @type number
 * @default 0
 *
 * @param salt
 * @default
 *
 * @param check
 * @default
 *
 * @param decryptOnNwjs
 * @type boolean
 * @default false
 *
 * @help
 * ゲームクリア後は、セーブデータがない場合もロード画面を開けます。
 * 空のセーブ枠は読み込めません。
 */
(() => {
    "use strict";
    const P = PluginManager.parameters("TitleInput");
    const MAP_ID = Number(P.mapId || 0);
    const MAP_X = Number(P.x || 0), MAP_Y = Number(P.y || 0);
    const SALT = String(P.salt || "");
    const CHECK = String(P.check || "").toLowerCase();
    const DECRYPT_ON_NWJS = P.decryptOnNwjs === "true";
    const spec = atob("FnVwLGRvd24sbGVmdCxyaWdodCxvayxjYW5jZWw=");
    const capacity = spec.charCodeAt(0);
    const AP = { parallelism: 1, iterations: 3, memorySize: 65536, hashLength: 64 };
    const order = spec.slice(1).split(",");
    let buf = [], busy = false, mapKey = null;
    let fromTitleLoad = false, titleOkScene = null;

    let libReady;
    function loadLib() {
        if (window.hashwasm) return Promise.resolve(window.hashwasm);
        if (!libReady) {
            libReady = new Promise((ok, ng) => {
                const s = document.createElement("script");
                s.src = "js/libs/argon2.min.js";
                s.onload = () => {
                    if (window.hashwasm) ok(window.hashwasm);
                    else if (Utils.isNwjs()) {
                        try {
                            const path = require("path");
                            ok(require(path.join(path.dirname(process.mainModule.filename), "js", "libs", "argon2.min.js")));
                        } catch (e) { ng(e); }
                    } else ng(new Error("Library unavailable"));
                };
                s.onerror = ng;
                document.body.appendChild(s);
            }).catch(e => { libReady = null; throw e; });
        }
        return libReady;
    }
    const hex = a => [...a].map(b => b.toString(16).padStart(2, "0")).join("");

    const _makeTitleCommands = Window_TitleCommand.prototype.makeCommandList;
    Window_TitleCommand.prototype.makeCommandList = function() {
        _makeTitleCommands.apply(this, arguments);
        if (ConfigManager.mgsGalleryUnlocked !== true) return;
        const index = this.findSymbol("continue");
        if (index >= 0) this._list[index].enabled = true;
    };

    // Keep only the title and its load screen in the same input session.
    const _goto = SceneManager.goto;
    SceneManager.goto = function(sceneClass) {
        const titleToLoad = this._scene instanceof Scene_Title && sceneClass === Scene_Load;
        const loadToTitle = this._scene instanceof Scene_Load && sceneClass === Scene_Title && fromTitleLoad;
        if (!titleToLoad && !loadToTitle) buf = [];
        fromTitleLoad = titleToLoad;
        return _goto.apply(this, arguments);
    };

    function capture(scene, commandWindow) {
        if (ConfigManager.mgsGalleryUnlocked !== true || busy ||
            SceneManager.isSceneChanging() || !scene.isActive() ||
            !commandWindow || !commandWindow.isOpenAndActive()) return null;
        const key = order.find(k => Input.isTriggered(k));
        if (key) {
            buf.push(key);
            if (buf.length > capacity) buf.shift();
        }
        return key || null;
    }
    const _titleUpdate = Scene_Title.prototype.update;
    Scene_Title.prototype.update = function() {
        titleOkScene = capture(this, this._commandWindow) === "ok" ? this : null;
        try { return _titleUpdate.apply(this, arguments); }
        finally { titleOkScene = null; }
    };
    const _loadUpdate = Scene_Load.prototype.update;
    Scene_Load.prototype.update = function() {
        if (fromTitleLoad) capture(this, this._listWindow);
        return _loadUpdate.apply(this, arguments);
    };

    const _newGame = Scene_Title.prototype.commandNewGame;
    // Only the ordinary path enters difficulty selection. Never interpose a
    // new scene before the existing hidden-input authentication.
    const startOrdinaryGame = scene => {
        if (typeof scene.commandMgsNormalNewGame === "function") {
            return scene.commandMgsNormalNewGame();
        }
        return _newGame.call(scene);
    };
    Scene_Title.prototype.commandNewGame = function() {
        const candidate = buf.length === capacity && titleOkScene === this &&
            ConfigManager.mgsGalleryUnlocked === true ? buf.slice() : null;
        buf = [];
        if (busy) return;
        if (!candidate) return startOrdinaryGame(this);

        if (!MAP_ID || SALT.length < 8 || !/^[0-9a-f]{64}$/.test(CHECK)) return startOrdinaryGame(this);
        const seq = candidate.map(k => k === "ok" ? "a" : k === "cancel" ? "b" : k).join(",");
        const scene = this;
        busy = true;
        const stillHere = () => SceneManager._scene === scene && !SceneManager.isSceneChanging();
        const normalStart = () => {
            if (!stillHere()) return;
            Input.clear();
            startOrdinaryGame(scene);
        };
        loadLib().then(lib => lib.argon2id({ ...AP, password: seq, salt: SALT, outputType: "binary" }))
            .then(async out => {
                if (!stillHere()) return;
                if (hex(out.slice(0, 32)) !== CHECK) return normalStart();
                const key = await crypto.subtle.importKey("raw", out.slice(32), "AES-GCM", false, ["decrypt"]);
                if (!stillHere()) return;
                mapKey = key;
                Input.clear();
                DataManager.createGameObjects();
                $gameParty.setupStartingMembers();
                $gameSystem.disableSave();
                $gamePlayer.reserveTransfer(MAP_ID, MAP_X, MAP_Y, 2, 0);
                scene._commandWindow.close();
                scene.fadeOutAll();
                SceneManager.goto(Scene_Map);
            })
            .catch(() => { mapKey = null; normalStart(); })
            .finally(() => { busy = false; });
    };

    const readDat = url => {
        if (Utils.isNwjs()) {
            const fs = require("fs"), path = require("path");
            const b = fs.readFileSync(path.join(path.dirname(process.mainModule.filename), url));
            return Promise.resolve(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
        }
        return fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); });
    };

    const plainExists = mapId => {
        const fs = require("fs"), path = require("path");
        return fs.existsSync(path.join(path.dirname(process.mainModule.filename), "data", "Map" + String(mapId).padStart(3, "0") + ".json"));
    };

    const _loadMapData = DataManager.loadMapData;
    DataManager.loadMapData = function(mapId) {
        if (mapId !== MAP_ID || !MAP_ID || (Utils.isNwjs() && !DECRYPT_ON_NWJS && plainExists(mapId))) {
            mapKey = null;
            return _loadMapData.call(this, mapId);
        }
        $dataMap = null;
        const url = "data/Map" + String(mapId).padStart(3, "0") + ".dat";
        readDat(url).then(async b => {
            if (!mapKey) throw new Error();
            const key = mapKey;
            mapKey = null;
            const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, key, b.slice(12));
            $dataMap = JSON.parse(new TextDecoder().decode(plain));
            this.onLoad($dataMap);
        }).catch(() => this.onXhrError("$dataMap", url, url));
    };
})();
