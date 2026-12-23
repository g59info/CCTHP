/*:
 * @target MZ
 * @plugindesc ST3 Map152 リトライ初期化＋クリア後再挑戦ポータル＋SE v2.4 / 中間リトライ
 * @author OpenAI
 *
 * @param PortalWarpVolume
 * @text ポータル移動SE音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 * @desc Map151/152共通。0で無音。
 *
 * @help
 * v2.3: 通常の1Fへの退出では1回作動の落とし穴とミスリルプレートの取得状態を保持。
 *       既取得の装備が手元にある旧セーブでは宝箱の取得フラグも復元する。
 * v2.0: 再挑戦開始時にセーブ制限、ゴール側帰還時に解除。
 * v2.2: ゴール側ポータルからスタート側へ戻った直後はセーブ可能。再加速で禁止。
 * v2.1: 死亡リトライ完了後にMap152専用セーブ制限を解除。再加速で再禁止（ChaseCore v4.1と併用）。
 * v1.9: Map152入場時の全イベント・プレイヤー初期状態をGame_Systemに保存。
 * ロード後の死亡復帰でも同じ入場時状態を使用。旧セーブはマップ定義から
 * 安全な初期状態を再構築（お守り所持数の推測補充なし）。
 * マップ更新に伴うロード時の同座標転送は死亡リトライと区別します。
 * v1.8: 古びたお守り（アイテム#0101）のMap152入場時所持数を保存。
 * 初回クリア前の死亡リトライ転送のみ不足分を復元。#0128 ON後および
 * ポータル移動・通常退出では復元しません。入場時所持数はセーブにも保持します。
 * 旧セーブに記録がない場合は推測で補充しません。
 *
 * Map151 Event006/007 と Map152 Event004/005 のワープ時に
 * SE_PortalWarp を再生します。音量は共通パラメータで調整できます。
 * audio/se に SE_PortalWarp.ogg を配置してください。
 *
 * Map152で死亡後、同一Map152の(1,3)へ転送された時に、
 * 「Map152入場時の状態」へ復元し、巨大岩はRollingRockの専用リセットAPIへ委譲します。
 *
 * 対象:
 * - プレイヤーの透明/すり抜け/向き固定/移動速度
 * - Event009 / 012 / 017 の Self Switch A
 * - 一時落とし穴用 Switch #0115 / #0116 / #0117 / #0118
 * - 落下死亡中 Switch #0120
 * - ST3_2-2 後半一時Switch #0125 / #0126 / #0127 / #0129
 * - #0128 兵士2撃破クリア済みは恒久フラグのためリセット対象外
 * - Event004/005 のクリア後再挑戦ポータルを自動制御
 * - 右下→左上の「新規再挑戦」開始時だけ、note「1回作動」の通常落とし穴を全閉鎖
 * - Map152→Map150退出時は一時状態のみ初期化。1回作動の落とし穴、宝箱取得、#0128/#0130を保持し、クリア済みなら#0129もONへ再構築
 * - 追跡・巨大岩を除くイベントの位置/向き/透明/すり抜け等
 *
 * 対象外:
 * - 追跡 Event001/002 はChaseCoreのresetForRetryへ委譲
 * - 巨大岩 Event016 と巨大岩内部状態はRollingRockのresetForRetryへ委譲
 * - 通常の死亡リトライでは、通常落とし穴のSelf Switchを維持（開いた穴は開いたまま）
 *
 * リトライ判定:
 * Map152内で死亡系状態になった後、Map152 (1,3) へ転送された時。
 *
 * @command RetryNow
 * @text 今すぐリトライ初期化
 * @desc テスト用。Map152上で追跡・巨大岩以外を入場時状態へ戻します。
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "ST3_2_1_RetryManager";
    const rawPortalVolume = Number(PluginManager.parameters(PLUGIN_NAME).PortalWarpVolume ?? 90);
    const PORTAL_WARP_VOLUME = Number.isFinite(rawPortalVolume)
        ? Math.max(0, Math.min(100, rawPortalVolume)) : 90;

    function playPortalWarpSe() {
        if (PORTAL_WARP_VOLUME > 0) {
            AudioManager.playSe({ name: "SE_PortalWarp", volume: PORTAL_WARP_VOLUME, pitch: 100, pan: 0 });
        }
    }

    const MAP_ID = 152;
    const RETRY_X = 1;
    const RETRY_Y = 3;
    const MID_RETRY_X = 26;
    const MID_RETRY_Y = 8;
    const RESET_EXIT_MAP_ID = 150;
    const OLD_CHARM_ITEM_ID = 101;
    const PLATE_CHEST_EVENT_ID = 44;
    const PLATE_ARMOR_ID = 8;

    // クリア後再挑戦ポータル（Map152）
    const CLEAR_SWITCH = 128;
    const FINAL_PIT_OPEN_SWITCH = 129;
    const GOAL_PORTAL_EVENT_ID = 4;   // (29,18) -> スタート側
    const START_PORTAL_EVENT_ID = 5;  // (1,4)   -> ゴール側
    const GOAL_PORTAL_X = 29;
    const GOAL_PORTAL_Y = 18;
    const START_PORTAL_X = 1;
    const START_PORTAL_Y = 4;
    const CLEARED_PLAYER_SPEED = 4;

    // この3つだけAを入場時へ戻す。通常落とし穴のSelf Switchは触らない。
    const RESET_SELF_A_EVENTS = [9, 12, 17];

    // RetryManagerが担当する一時状態。
    const RESET_SWITCHES = [115, 116, 117, 118, 120, 125, 126, 127, 129];

    // Map150へ戻る時に初期化する、Map152専用の一時Switch。
    // #0128（クリア済み）・#0130（ミスリルダガー取得済み）は恒久フラグなので含めない。
    // #0129はクリア状態に応じて最後に再設定する。
    const MAP150_EXIT_RESET_SWITCHES = [
        110, // 兵士1追跡開始
        115, 116, 117, 118, // 一時落とし穴
        119, 120, 121, 122, 123, 124, // 転がり岩・死亡系
        125, 126, 127, // 兵士2後半・閉じる落とし穴
        129 // ラスト落とし穴（最後にクリア状態で再設定）
    ];

    // 全イベントの初期状態は保存するが、追跡・巨大岩の復元は各専用プラグインに委譲する。
    const EXCLUDED_EVENT_IDS = new Set([1, 2, 16]); // Soldier1, Soldier2, RollingRock

    const ENTRY_KEY = "_st3Map152EntrySnapshot";
    const storedEntrySnapshot = () => $gameSystem && $gameSystem[ENTRY_KEY];
    let retryArmed = false;
    let midRetryArmed = false;
    let portalArrivalLock = null;

    const isTargetMap = () => $gameMap && $gameMap.mapId() === MAP_ID;
    const selfKey = (eventId, letter) => [MAP_ID, eventId, letter];

    function snapshotEvent(ev) {
        return {
            id: ev.eventId(),
            x: ev.x,
            y: ev.y,
            realX: ev._realX,
            realY: ev._realY,
            direction: ev.direction(),
            moveSpeed: ev.moveSpeed(),
            moveFrequency: ev.moveFrequency(),
            opacity: ev.opacity(),
            blendMode: ev.blendMode(),
            walkAnime: ev.hasWalkAnime(),
            stepAnime: ev.hasStepAnime(),
            directionFix: ev.isDirectionFixed(),
            through: ev.isThrough(),
            transparent: ev.isTransparent()
        };
    }

    // 所持数だけはセーブ対象のGame_Systemに保持し、ロード後も死亡リトライで利用する。
    function captureOldCharmEntryCount() {
        const item = $dataItems[OLD_CHARM_ITEM_ID];
        if (!item || !$gameSystem || !$gameParty) return;
        $gameSystem._st3Map152OldCharmEntryCount = $gameParty.numItems(item);
    }

    function restoreOldCharmOnDeathRetry() {
        if (!isTargetMap() || $gameSwitches.value(CLEAR_SWITCH)) return;
        const item = $dataItems[OLD_CHARM_ITEM_ID];
        const count = $gameSystem && $gameSystem._st3Map152OldCharmEntryCount;
        if (!item || !$gameParty || !Number.isInteger(count) || count < 0) return;
        const missing = count - $gameParty.numItems(item);
        if (missing > 0) $gameParty.gainItem(item, missing);
    }

    function captureEntrySnapshot() {
        if (!isTargetMap()) return;

        captureOldCharmEntryCount();

        const events = {};
        for (const ev of $gameMap.events()) {
            if (!ev) continue;
            events[ev.eventId()] = snapshotEvent(ev);
        }

        $gameSystem[ENTRY_KEY] = {
            player: {
                moveSpeed: $gamePlayer.moveSpeed(),
                directionFix: $gamePlayer.isDirectionFixed(),
                through: $gamePlayer.isThrough(),
                transparent: $gamePlayer.isTransparent(),
                opacity: $gamePlayer.opacity(),
                blendMode: $gamePlayer.blendMode(),
                walkAnime: $gamePlayer.hasWalkAnime(),
                stepAnime: $gamePlayer.hasStepAnime()
            },
            events,
            selfA: Object.fromEntries(
                RESET_SELF_A_EVENTS.map(id => [id, $gameSelfSwitches.value(selfKey(id, "A"))])
            ),
            switches: Object.fromEntries(
                RESET_SWITCHES.map(id => [id, $gameSwitches.value(id)])
            )
        };
    }

    // v1.8以前のセーブには入場時の状態がない。死亡時やロード途中の
    // 座標・すり抜け状態を正本にせず、Map152の初期ページから再構築する。
    function buildLegacyEntrySnapshot() {
        if (!isTargetMap() || !$gameSystem || !$dataMap || !$dataMap.events) return null;
        const initialOff = new Set(MAP150_EXIT_RESET_SWITCHES);
        const initialSelfOff = new Set([1, 2, ...RESET_SELF_A_EVENTS]);
        const switchAtEntry = id => initialOff.has(id) ? false : $gameSwitches.value(id);
        const pageAtEntry = (dataEvent) => dataEvent.pages.slice().reverse().find(page => {
            const c = page.conditions;
            if (c.switch1Valid && !switchAtEntry(c.switch1Id)) return false;
            if (c.switch2Valid && !switchAtEntry(c.switch2Id)) return false;
            if (c.selfSwitchValid && ((c.selfSwitchCh === "A" && initialSelfOff.has(dataEvent.id)) ||
                !$gameSelfSwitches.value(selfKey(dataEvent.id, c.selfSwitchCh)))) return false;
            if (c.variableValid && $gameVariables.value(c.variableId) < c.variableValue) return false;
            if (c.itemValid && !$gameParty.hasItem($dataItems[c.itemId])) return false;
            if (c.actorValid && !$gameParty.members().includes($gameActors.actor(c.actorId))) return false;
            return true;
        });
        const events = {};
        for (const ev of $dataMap.events) {
            if (!ev) continue;
            const page = pageAtEntry(ev);
            events[ev.id] = {
                id: ev.id, x: ev.x, y: ev.y, realX: ev.x, realY: ev.y,
                direction: page ? page.image.direction : 2,
                moveSpeed: page ? page.moveSpeed : 4,
                moveFrequency: page ? page.moveFrequency : 6,
                opacity: 255, blendMode: 0,
                walkAnime: page ? page.walkAnime : true,
                stepAnime: page ? page.stepAnime : false,
                directionFix: page ? page.directionFix : false,
                through: page ? page.through : true,
                transparent: false
            };
        }
        const snapshot = {
            player: { moveSpeed: 4, directionFix: false, through: false,
                transparent: false, opacity: 255, blendMode: 0, walkAnime: true, stepAnime: false },
            events,
            selfA: Object.fromEntries(RESET_SELF_A_EVENTS.map(id => [id, false])),
            switches: Object.fromEntries(RESET_SWITCHES.map(id => [id, false]))
        };
        // 旧セーブのお守り所持数は既存のv1.8の記録だけを使用する。
        // captureOldCharmEntryCount()はここでは呼ばない。
        $gameSystem[ENTRY_KEY] = snapshot;
        return snapshot;
    }

    function ensureEntrySnapshot() {
        if (!isTargetMap()) return null;
        return storedEntrySnapshot() || buildLegacyEntrySnapshot();
    }

    function initialEventSnapshot(eventId) {
        const snapshot = ensureEntrySnapshot();
        return snapshot && snapshot.events[eventId] || null;
    }

    function restoreEvent(ev, s) {
        if (!ev || !s) return;
        ev.locate(s.x, s.y);
        ev._realX = s.x;
        ev._realY = s.y;
        ev.setDirection(s.direction);
        ev.setMoveSpeed(s.moveSpeed);
        ev.setMoveFrequency(s.moveFrequency);
        ev.setOpacity(s.opacity);
        ev.setBlendMode(s.blendMode);
        ev.setWalkAnime(s.walkAnime);
        ev.setStepAnime(s.stepAnime);
        ev.setDirectionFix(s.directionFix);
        ev.setThrough(s.through);
        ev.setTransparent(s.transparent);
        ev.resetStopCount();
        ev.refresh();
    }

    function restoreRetryState(midpoint = false) {
        const entrySnapshot = ensureEntrySnapshot();
        if (!entrySnapshot) return;

        // 一時スイッチを入場時へ。
        for (const id of RESET_SWITCHES) {
            $gameSwitches.setValue(id, !!entrySnapshot.switches[id]);
        }

        // 指定されたスイッチイベントだけAを戻す。
        // 通常落とし穴のSelf Switchは一切変更しない。
        for (const id of RESET_SELF_A_EVENTS) {
            $gameSelfSwitches.setValue(selfKey(id, "A"), !!entrySnapshot.selfA[id]);
        }

        // 追跡・巨大岩以外のイベントを入場時へ。
        for (const [idText, s] of Object.entries(entrySnapshot.events)) {
            if (EXCLUDED_EVENT_IDS.has(Number(idText))) continue;
            restoreEvent($gameMap.event(Number(idText)), s);
        }

        // プレイヤーの死亡演出由来の一時状態を解除。
        const p = entrySnapshot.player;
        $gamePlayer.setMoveSpeed(p.moveSpeed);
        $gamePlayer.setDirectionFix(p.directionFix);
        // Map152の通常操作ではすり抜けは常にOFF。死亡時の残留も確実に解除。
        $gamePlayer.setThrough(false);
        $gamePlayer.setTransparent(p.transparent);
        $gamePlayer.setOpacity(p.opacity);
        $gamePlayer.setBlendMode(p.blendMode);
        $gamePlayer.setWalkAnime(p.walkAnime);
        $gamePlayer.setStepAnime(p.stepAnime);
        $gamePlayer.refresh();

        // 追跡キャラはChaseCore自身に、位置・ページ・透明/すり抜け・内部stateまで初期化させる。
        if (window.ST3ChaseCore && typeof window.ST3ChaseCore.resetForRetry === "function") {
            window.ST3ChaseCore.resetForRetry();
        }

        // 巨大岩はRollingRock自身に、座標・ジャンプ状態・透明/すり抜け・内部stateまで初期化させる。
        if (window.ST3RollingRock && typeof window.ST3RollingRock.resetForRetry === "function") {
            window.ST3RollingRock.resetForRetry();
        }

        if (midpoint === true) {
            // Reuse the original transient reset, then restore only the confirmed
            // rock victory and the hidden soldier2. No items are recreated.
            window.ST3ChaseCore.restoreMidpointRetry();
            window.ST3RollingRock.restoreStoppedRock();
        }
        retryArmed = false;
        midRetryArmed = false;
    }

    function deathOrRetryStateActive() {
        // #120 = 落下死亡中。追跡/巨大岩の死亡状態は各専用プラグインが担当するが、
        // 同一Map152→(1,3)転送そのものもリトライ判定に使うため、ここは補助判定。
        return $gameSwitches.value(120) || $gamePlayer.isTransparent();
    }

    // ---------------------------------------------------------------------
    // Map150退出時の一時状態の初期化
    // ---------------------------------------------------------------------

    function isOneShotPit(dataEvent) {
        return !!dataEvent &&
            String(dataEvent.name || "").startsWith("ST3_2-1_落とし穴_") &&
            String(dataEvent.note || "").includes("1回作動");
    }

    // 旧版で宝箱のAが消えても、実物の所持・装備が確認できる場合だけ取得済みに戻す。
    // アイテムの増減や、履歴が不明な落とし穴の推測復元は行わない。
    function repairObtainedPlateFlag() {
        const key = selfKey(PLATE_CHEST_EVENT_ID, "A");
        if ($gameSelfSwitches.value(key)) return;
        const armor = $dataArmors && $dataArmors[PLATE_ARMOR_ID];
        if (armor && $gameParty && $gameParty.hasItem(armor, true)) {
            $gameSelfSwitches.setValue(key, true);
        }
    }

    function resetTemporaryMap152SelfSwitches() {
        if (!isTargetMap() || !$dataMap || !$dataMap.events) return;

        for (const dataEvent of $dataMap.events) {
            if (!dataEvent) continue;
            for (const letter of ["A", "B", "C", "D"]) {
                // Aは開いた穴と宝箱の取得履歴。通常のフロア移動では保持。
                if (letter === "A" &&
                    (dataEvent.id === PLATE_CHEST_EVENT_ID || isOneShotPit(dataEvent))) continue;
                $gameSelfSwitches.setValue(selfKey(dataEvent.id, letter), false);
            }
        }
    }

    function resetMap152ForExitToMap150() {
        if (!isTargetMap()) return;

        // #0128は恒久クリア判定として保持する。#0130の装備取得判定も変更しない。
        const cleared = $gameSwitches.value(CLEAR_SWITCH);

        // Map152専用の一時Switchをすべて初期状態（OFF）へ。
        for (const id of MAP150_EXIT_RESET_SWITCHES) {
            $gameSwitches.setValue(id, false);
        }

        // 兵士捕獲・一時ギミックだけ初期化し、穴・宝箱のAは保持する。
        resetTemporaryMap152SelfSwitches();

        // クリア判定は保持。クリア済みならラスト落とし穴もOPENへ戻し、逆走を防ぐ。
        $gameSwitches.setValue(CLEAR_SWITCH, cleared);
        $gameSwitches.setValue(FINAL_PIT_OPEN_SWITCH, cleared);

        retryArmed = false;
        portalArrivalLock = null;
    }

    // ---------------------------------------------------------------------
    // クリア後再挑戦ポータル
    // ---------------------------------------------------------------------

    function portalEnabled() {
        return isTargetMap() && $gameSwitches.value(CLEAR_SWITCH);
    }

    // 右下→左上の「新しい再挑戦」を始める時だけ、
    // note「1回作動」が付いた通常落とし穴をすべて未作動へ戻す。
    // 死亡リトライでは呼ばないため、同じ挑戦中に開いた穴は開いたまま維持される。
    function resetOneShotPitsForNewChallenge() {
        if (!isTargetMap() || !$dataMap || !$dataMap.events) return;

        for (const dataEvent of $dataMap.events) {
            if (!isOneShotPit(dataEvent)) continue;

            $gameSelfSwitches.setValue(selfKey(dataEvent.id, "A"), false);
        }
    }

    function warpGoalToStart() {
        if (!portalEnabled()) return;

        // まず既存の成功済みリトライ処理で、追跡・一時ギミック・巨大岩などを初期化。
        // #0128 は restoreRetryState の対象外なので、クリア済み状態は保持される。
        restoreRetryState();

        // 右下→左上は「新しい再挑戦」の開始。
        // 死亡リトライと違い、1回作動の通常落とし穴もすべて閉じる。
        resetOneShotPitsForNewChallenge();

        $gameSwitches.setValue(CLEAR_SWITCH, true);
        $gameSwitches.setValue(FINAL_PIT_OPEN_SWITCH, false);
        // V03: 再挑戦も加速開始まではセーブ可能。
        window.ST3ChaseCore.setStageSaveLocked(false);

        // 転送先ポータル上に直接出るため、離れるまで逆ワープを抑止する。
        portalArrivalLock = {
            eventId: START_PORTAL_EVENT_ID,
            x: START_PORTAL_X,
            y: START_PORTAL_Y
        };
        playPortalWarpSe();
        $gamePlayer.reserveTransfer(MAP_ID, START_PORTAL_X, START_PORTAL_Y, 8, 2);
    }

    function warpStartToGoal() {
        if (!portalEnabled()) return;

        // 途中まで再挑戦してからゴール側へ戻っても状態を持ち越さないよう、
        // いったん正本へ戻してから「クリア後の安全状態」だけ作る。
        restoreRetryState();
        $gameSwitches.setValue(CLEAR_SWITCH, true);
        $gameSwitches.setValue(FINAL_PIT_OPEN_SWITCH, true);
        $gamePlayer.setMoveSpeed(CLEARED_PLAYER_SPEED);
        window.ST3ChaseCore.setStageSaveLocked(false);

        portalArrivalLock = {
            eventId: GOAL_PORTAL_EVENT_ID,
            x: GOAL_PORTAL_X,
            y: GOAL_PORTAL_Y
        };
        playPortalWarpSe();
        $gamePlayer.reserveTransfer(MAP_ID, GOAL_PORTAL_X, GOAL_PORTAL_Y, 2, 2);
    }

    function isPortalArrivalLocked(eventId) {
        return !!portalArrivalLock &&
            portalArrivalLock.eventId === eventId &&
            $gamePlayer.x === portalArrivalLock.x &&
            $gamePlayer.y === portalArrivalLock.y;
    }

    // Map151のポータルはMZ標準の場所移動。予約が成立した時だけSEを鳴らす。
    const _Game_Interpreter_command201 = Game_Interpreter.prototype.command201;
    Game_Interpreter.prototype.command201 = function(params) {
        const eventId = this.eventId();
        const target = eventId === 6 ? [31, 20] : eventId === 7 ? [2, 3] : null;
        const isPortal = $gameMap.mapId() === 151 && this._mapId === 151 &&
            $gameSwitches.value(135) && target && params[0] === 0 &&
            params[1] === 151 && params[2] === target[0] && params[3] === target[1];
        const wasTransferring = isPortal && $gamePlayer.isTransferring();
        const result = _Game_Interpreter_command201.call(this, params);
        if (isPortal && !wasTransferring && $gamePlayer.isTransferring() &&
            $gamePlayer._newMapId === 151 && $gamePlayer._newX === target[0] &&
            $gamePlayer._newY === target[1]) {
            playPortalWarpSe();
        }
        return result;
    };

    const _Game_Event_start = Game_Event.prototype.start;
    Game_Event.prototype.start = function() {
        if (isTargetMap() && portalEnabled()) {
            const id = this.eventId();
            if (id === GOAL_PORTAL_EVENT_ID || id === START_PORTAL_EVENT_ID) {
                // 転送直後に同じタイル上の反対側ポータルが即発火するのを防ぐ。
                if (isPortalArrivalLocked(id)) return;

                if (id === GOAL_PORTAL_EVENT_ID) {
                    warpGoalToStart();
                } else {
                    warpStartToGoal();
                }
                return;
            }
        }
        _Game_Event_start.call(this);
    };

    const _Game_Player_update = Game_Player.prototype.update;
    Game_Player.prototype.update = function(sceneActive) {
        _Game_Player_update.call(this, sceneActive);

        if (!portalArrivalLock) return;
        if (!isTargetMap() ||
            this.x !== portalArrivalLock.x ||
            this.y !== portalArrivalLock.y) {
            portalArrivalLock = null;
        }
    };

    // Map152へ外部から入った時だけ正本スナップショットを取り直す。
    const _Game_Map_setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        const oldMapId = this.mapId();
        if (mapId === MAP_ID && oldMapId !== MAP_ID) {
            if ($gameSystem) {
                delete $gameSystem[ENTRY_KEY];
                delete $gameSystem._st3Map152OldCharmEntryCount;
            }
            retryArmed = false;
            portalArrivalLock = null;
            // プレイヤー転送完了後に新しい入場時状態を取得する。
        }
        if (mapId === MAP_ID) repairObtainedPlateFlag();
        _Game_Map_setup.call(this, mapId);
    };

    const _Game_Player_reserveTransfer = Game_Player.prototype.reserveTransfer;
    Game_Player.prototype.reserveTransfer = function(mapId, x, y, d, fadeType) {
        midRetryArmed = false;
        const death = isTargetMap() && ($gameSwitches.value(120) ||
            $gameSwitches.value(124) ||
            $gameSelfSwitches.value(selfKey(1, "A")) ||
            $gameSelfSwitches.value(selfKey(2, "A")));
        if (death && mapId === MAP_ID && x === RETRY_X && y === RETRY_Y &&
            window.ST3ChaseCore?.midCheckpointEnabled?.()) {
            midRetryArmed = true;
            return _Game_Player_reserveTransfer.call(this, mapId, MID_RETRY_X, MID_RETRY_Y, 8, fadeType);
        }
        return _Game_Player_reserveTransfer.apply(this, arguments);
    };

    const _Game_Player_performTransfer = Game_Player.prototype.performTransfer;
    Game_Player.prototype.performTransfer = function() {
        const wasTransferring = this.isTransferring();
        const beforeMapId = $gameMap ? $gameMap.mapId() : 0;
        const newMapId = this._newMapId;
        const newX = this._newX;
        const newY = this._newY;
        const mapReload = !!this._needsMapReload;
        if (mapReload) { retryArmed = false; midRetryArmed = false; }

        if (
            wasTransferring && !mapReload &&
            beforeMapId === MAP_ID &&
            newMapId === MAP_ID &&
            newX === RETRY_X &&
            newY === RETRY_Y
        ) {
            retryArmed = true;
        }

        // Map152→Map150へ戻る時だけ、Map152の一時状態を初期化する。
        // 通常落とし穴・宝箱取得・ダガー取得は未クリア／クリア後とも保持する。
        // クリア済み：#0128保持＋#0129 ON（逆走防止）。
        if (
            wasTransferring &&
            beforeMapId === MAP_ID &&
            newMapId === RESET_EXIT_MAP_ID
        ) {
            resetMap152ForExitToMap150();
        }

        _Game_Player_performTransfer.call(this);

        if (!wasTransferring || $gameMap.mapId() !== MAP_ID || this.isTransferring()) return;

        // 別マップからMap152へ入った時の状態を正本として保存。
        if (beforeMapId !== MAP_ID) {
            captureEntrySnapshot();
            return;
        }

        // 同一Map152の中間リトライ転送。元の死亡コモンイベントは継続。
        if (midRetryArmed && this.x === MID_RETRY_X && this.y === MID_RETRY_Y) {
            restoreOldCharmOnDeathRetry();
            restoreRetryState(true);
            return;
        }

        // 同一Map152のリトライ転送。
        if (retryArmed && this.x === RETRY_X && this.y === RETRY_Y) {
            restoreOldCharmOnDeathRetry();
            restoreRetryState();
            // V41: 挑戦と挑戦の間はセーブ可能。標準のセーブ禁止設定には干渉しない。
            window.ST3ChaseCore.setStageSaveLocked(false);
        }
    };

    // セーブを読み込んだ場合、別のプレイセッションの転送予約を引き継がない。
    const _DataManager_extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        _DataManager_extractSaveContents.call(this, contents);
        if (isTargetMap()) repairObtainedPlateFlag();
        retryArmed = false;
        midRetryArmed = false;
        portalArrivalLock = null;
    };

    // $dataMap読込完了後。旧セーブはここで入場時の正本だけを補完する。
    // 通常ロードそのものではプレイヤーやイベントの位置・スイッチを変更しない。
    const _Scene_Map_onMapLoaded = Scene_Map.prototype.onMapLoaded;
    Scene_Map.prototype.onMapLoaded = function() {
        if (isTargetMap() && (!$gamePlayer.isTransferring() || $gamePlayer.newMapId() === MAP_ID)) {
            ensureEntrySnapshot();
        }
        _Scene_Map_onMapLoaded.call(this);
        // Called with the correct $dataMap, including a version-change Map.setup.
        // Only restore stationary actors, not the saved player or inventory.
        if (isTargetMap() && window.ST3ChaseCore?.restoreMidpointActors?.()) {
            window.ST3RollingRock.restoreStoppedRock();
        }
    };

    PluginManager.registerCommand(PLUGIN_NAME, "RetryNow", restoreRetryState);

    // 外部確認用。追跡/巨大岩側から必要なら呼べるが、内部ロジックには干渉しない。
    window.ST3RetryManager = {
        captureEntrySnapshot,
        restoreRetryState,
        resetOneShotPitsForNewChallenge,
        resetMap152ForExitToMap150,
        warpGoalToStart,
        warpStartToGoal,
        initialEventSnapshot,
        hasSnapshot: () => !!storedEntrySnapshot()
    };
})();
