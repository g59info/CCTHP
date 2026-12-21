/*:
 * @target MZ
 * @plugindesc v2.1 迷いの森：無操作でサヤカが隠し通路から自動脱出。速度調整＋進行不能フェイルセーフ搭載。
 * @author OpenAI
 *
 * @param DebugDisplay
 * @text Debug Display
 * @type boolean
 * @on ON
 * @off OFF
 * @default true
 * @desc 対象マップかつ自動脱出解禁後のみ、右上に無操作時間を表示します。
 *
 * @param IdleTime
 * @text Idle Time
 * @type select
 * @option 10秒
 * @value 10
 * @option 30秒
 * @value 30
 * @option 60秒
 * @value 60
 * @default 60
 * @desc 自動脱出を開始するまでの無操作時間です。
 *
 * @help
 * ■V2.1
 * ・黒フェードでMap005へ移動する際、画面と同じ時間でBGMをフェードアウトします。
 * ・通常脱出／進行不能時の強制退避の両方に適用します。
 *
 * ■V2.0
 * ・自動歩行中だけサヤカの移動速度を「3：1/2倍速」にします。
 * ・脱出完了／中断／マップ移動時には元の移動速度へ戻します。
 * ・対象9マップ間でマップIDが変わるたび、プラグイン内部の一時状態だけを初期化します。
 * ・経路探索失敗／自動歩行停止時は再試行し、それでも失敗した場合は
 *   Map005 (2,2) へ強制退避して進行不能を防ぎます。
 *
 * ■用途
 * 「迷いの森（2回目以降）」専用の自動脱出処理です。
 *
 * ■固定仕様
 * 対象Map ID : 156,157,158,159,160,161,162,163,165
 * Switch #0081: 迷いの森_隠し通路解放
 * Switch #0083: 迷いの森_看板②読了
 * Switch #0084: 迷いの森_看板ギミック完了
 * Region 10    : 隠し通路
 * Region 11    : 隠し通路入口
 * Region 12    : 隠し通路終点
 * 脱出先        : Map005 (2,2) 上向き
 *
 * ■発動条件
 * ・対象Mapにいる
 * ・Switch #0083 または #0084 がON
 * ・メッセージ表示中／イベント実行中ではない
 *
 * ※#0084も対象にしている理由：
 *   看板③を読むと#0083をOFFにする現在のイベント設計でも、
 *   最終ヒントを読んだ後に無操作脱出できるようにするためです。
 *
 * ■無操作判定
 * ・方向キー、決定、キャンセル、Shift、PageUp/PageDown等の入力で0秒へ戻ります。
 * ・タッチ／クリック入力でも0秒へ戻ります。
 * ・マップ移動時も0秒へ戻ります。
 * ・メッセージ表示中／イベント実行中はカウントを停止します。
 *
 * ■設定時間到達時
 * 1. Switch #0081をON
 * 2. プレイヤー操作をロック
 * 3. サヤカの移動速度を3へ変更
 * 4. 現在地からRegion11まで通常通行判定で経路探索
 * 5. Region11からRegion10のみを通り、Region12まで移動
 * 6. Map005 (2,2) 上向きへ通常の黒フェードで場所移動
 * 7. 元の移動速度へ復帰、Switch #0081をOFF
 *
 * ■進行不能フェイルセーフ
 * ・移動ルートは「移動できない場合は飛ばす」相当で実行し、永久停止を防ぎます。
 * ・Region12以外で止まった場合は現在地から経路を再探索します。
 * ・再探索でも脱出できない場合は、演出より進行継続を優先し脱出先へ強制退避します。
 * ・プラグイン内部で予期しないエラーが発生した場合も、条件成立後の対象Mapなら
 *   強制退避を試みます。
 *
 * ■マップ移動時に初期化するもの
 * ・無操作カウント
 * ・自動移動中フラグ
 * ・経路／再試行状態
 * ・転送予約状態
 * ・プラグイン内部エラー状態
 *
 * ■初期化しないもの
 * ・プレイヤー位置、HP/MP、所持品
 * ・Switch #0082～#0085、Variable #0025/#0026
 * ・セルフスイッチ、イベント進行、セーブデータ
 * ※Switch #0081だけは本プラグイン専用の一時開放スイッチとしてOFFへ戻します。
 *
 * ■Debug Display
 * ・ON時のみ右上に表示
 * ・対象外Mapでは表示されません
 * ・自動脱出がまだ解禁されていない状態でも表示されません
 * ・完成版ではOFF推奨
 *
 * ■注意
 * ・各対象MapにはRegion11を1マス、Region12を1マス配置してください。
 * ・Region11→Region12はRegion10を使った一本の連続経路にしてください。
 * ・Region10/11/12のタイル自体は通行可能にしてください。
 */

(() => {
    'use strict';

    const pluginName = 'ST2_LostForestAutoExit';
    const params = PluginManager.parameters(pluginName);

    const DEBUG_DISPLAY = String(params.DebugDisplay || 'true') === 'true';
    const IDLE_SECONDS = Number(params.IdleTime || 60);
    const idleSeconds = () => ({1:20,2:40}[window.MGS_Difficulty?.get?.()] ?? IDLE_SECONDS);

    const TARGET_MAP_IDS = new Set([156, 157, 158, 159, 160, 161, 162, 163, 165]);

    const SWITCH_HIDDEN_PATH_OPEN = 81;
    const SWITCH_SIGN2_READ = 83;
    const SWITCH_SIGN_GIMMICK_COMPLETE = 84;

    const REGION_HIDDEN_PATH = 10;
    const REGION_ENTRANCE = 11;
    const REGION_END = 12;

    const DEST_MAP_ID = 5;
    const DEST_X = 2;
    const DEST_Y = 2;
    const DEST_DIRECTION = 8; // 上
    const DEST_FADE_TYPE = 0; // 黒

    const AUTO_MOVE_SPEED = 3;        // 1/2倍速
    const MAX_ROUTE_ATTEMPTS = 2;     // 初回 + 再探索1回
    const RETRY_WAIT_FRAMES = 60;     // 1秒待って再探索

    const FPS = 60;
    const idleLimitFrames = () => Math.max(1, Math.round(idleSeconds() * FPS));

    const state = {
        idleFrames: 0,
        autoMoving: false,
        unlockWaitFrames: 0,
        routeStarted: false,
        transferReserved: false,
        retryWaitFrames: 0,
        routeAttempts: 0,
        lastMapId: 0,
        debugSprite: null,
        debugStatus: '',
        savedMoveSpeed: null,
        fatalHandling: false
    };

    function isTargetMap() {
        return !!$gameMap && TARGET_MAP_IDS.has($gameMap.mapId());
    }

    function isUnlockedForIdle() {
        return !!$gameSwitches && (
            $gameSwitches.value(SWITCH_SIGN2_READ) ||
            $gameSwitches.value(SWITCH_SIGN_GIMMICK_COMPLETE)
        );
    }

    function isFreeControlTime() {
        if (!$gameMap || !$gamePlayer || !$gameMessage) return false;
        if ($gameMessage.isBusy()) return false;
        if ($gameMap.isEventRunning()) return false;
        if ($gamePlayer.isTransferring()) return false;
        return true;
    }

    function hasKeyboardInput() {
        if (!Input || !Input._currentState) return false;
        return Object.keys(Input._currentState).some(key => !!Input._currentState[key]);
    }

    function hasTouchInput() {
        if (!TouchInput) return false;
        return TouchInput.isPressed() || TouchInput.isTriggered() || TouchInput.isCancelled();
    }

    function hasPlayerInput() {
        return hasKeyboardInput() || hasTouchInput();
    }

    function resetIdle() {
        state.idleFrames = 0;
    }

    function saveAndSetAutoMoveSpeed() {
        if (!$gamePlayer) return;
        if (state.savedMoveSpeed === null) {
            state.savedMoveSpeed = $gamePlayer.moveSpeed();
        }
        $gamePlayer.setMoveSpeed(AUTO_MOVE_SPEED);
    }

    function restoreMoveSpeed() {
        if (!$gamePlayer) {
            state.savedMoveSpeed = null;
            return;
        }
        if (state.savedMoveSpeed !== null) {
            $gamePlayer.setMoveSpeed(state.savedMoveSpeed);
            state.savedMoveSpeed = null;
        }
    }

    function closeHiddenPath() {
        if ($gameSwitches) {
            $gameSwitches.setValue(SWITCH_HIDDEN_PATH_OPEN, false);
        }
    }

    function resetRuntimeState(options = {}) {
        const restoreSpeed = options.restoreSpeed !== false;
        const closePath = options.closePath !== false;

        if (restoreSpeed) restoreMoveSpeed();
        if (closePath) closeHiddenPath();

        state.idleFrames = 0;
        state.autoMoving = false;
        state.unlockWaitFrames = 0;
        state.routeStarted = false;
        state.transferReserved = false;
        state.retryWaitFrames = 0;
        state.routeAttempts = 0;
        state.debugStatus = '';
        state.fatalHandling = false;
    }

    function nextX(x, d) {
        return $gameMap.roundXWithDirection(x, d);
    }

    function nextY(y, d) {
        return $gameMap.roundYWithDirection(y, d);
    }

    function key(x, y) {
        return `${x},${y}`;
    }

    function findRegionTile(regionId) {
        for (let y = 0; y < $gameMap.height(); y++) {
            for (let x = 0; x < $gameMap.width(); x++) {
                if ($gameMap.regionId(x, y) === regionId) {
                    return { x, y };
                }
            }
        }
        return null;
    }

    function reconstructPath(parent, startX, startY, goalX, goalY) {
        const path = [];
        let cx = goalX;
        let cy = goalY;

        while (!(cx === startX && cy === startY)) {
            const p = parent.get(key(cx, cy));
            if (!p) return null;
            path.push(p.d);
            cx = p.x;
            cy = p.y;
        }

        path.reverse();
        return path;
    }

    // 通常エリア用：マップ通行判定と通常優先イベントを考慮したBFS。
    function findPathToEntrance(startX, startY, goalX, goalY) {
        if (startX === goalX && startY === goalY) return [];

        const queue = [{ x: startX, y: startY }];
        let head = 0;
        const visited = new Set([key(startX, startY)]);
        const parent = new Map();
        const dirs = [2, 4, 6, 8];

        while (head < queue.length) {
            const cur = queue[head++];

            for (const d of dirs) {
                const nx = nextX(cur.x, d);
                const ny = nextY(cur.y, d);
                const nk = key(nx, ny);
                if (visited.has(nk)) continue;
                if (!$gameMap.isValid(nx, ny)) continue;
                if (!$gameMap.isPassable(cur.x, cur.y, d)) continue;

                const reverse = 10 - d;
                if (!$gameMap.isPassable(nx, ny, reverse)) continue;

                const blockingEvent = $gameMap.eventsXyNt(nx, ny).some(ev => ev.isNormalPriority());
                if (blockingEvent && !(nx === goalX && ny === goalY)) continue;

                visited.add(nk);
                parent.set(nk, { x: cur.x, y: cur.y, d });

                if (nx === goalX && ny === goalY) {
                    return reconstructPath(parent, startX, startY, goalX, goalY);
                }

                queue.push({ x: nx, y: ny });
            }
        }

        return null;
    }

    // 隠し通路用：Region11 → Region10 → Region12 のみに制限したBFS。
    function findHiddenPath(startX, startY, goalX, goalY) {
        if (startX === goalX && startY === goalY) return [];

        const allowedRegions = new Set([REGION_ENTRANCE, REGION_HIDDEN_PATH, REGION_END]);
        const queue = [{ x: startX, y: startY }];
        let head = 0;
        const visited = new Set([key(startX, startY)]);
        const parent = new Map();
        const dirs = [2, 4, 6, 8];

        while (head < queue.length) {
            const cur = queue[head++];

            for (const d of dirs) {
                const nx = nextX(cur.x, d);
                const ny = nextY(cur.y, d);
                const nk = key(nx, ny);
                if (visited.has(nk)) continue;
                if (!$gameMap.isValid(nx, ny)) continue;
                if (!allowedRegions.has($gameMap.regionId(nx, ny))) continue;
                if (!$gameMap.isPassable(cur.x, cur.y, d)) continue;

                const reverse = 10 - d;
                if (!$gameMap.isPassable(nx, ny, reverse)) continue;

                visited.add(nk);
                parent.set(nk, { x: cur.x, y: cur.y, d });

                if (nx === goalX && ny === goalY) {
                    return reconstructPath(parent, startX, startY, goalX, goalY);
                }

                queue.push({ x: nx, y: ny });
            }
        }

        return null;
    }

    function routeCodeForDirection(d) {
        if (d === 2) return Game_Character.ROUTE_MOVE_DOWN;
        if (d === 4) return Game_Character.ROUTE_MOVE_LEFT;
        if (d === 6) return Game_Character.ROUTE_MOVE_RIGHT;
        if (d === 8) return Game_Character.ROUTE_MOVE_UP;
        return null;
    }

    function logWarning(message) {
        console.warn(`[${pluginName}] ${message}`);
        state.debugStatus = 'RETRY';
    }

    function startAutoExit() {
        if (state.autoMoving || !isTargetMap() || !isUnlockedForIdle()) return;

        state.autoMoving = true;
        state.routeStarted = false;
        state.transferReserved = false;
        state.routeAttempts = 0;
        state.retryWaitFrames = 0;
        state.unlockWaitFrames = 2;
        state.debugStatus = 'OPENING';

        saveAndSetAutoMoveSpeed();
        $gameSwitches.setValue(SWITCH_HIDDEN_PATH_OPEN, true);
        if ($gameMap && $gameMap.refresh) $gameMap.refresh();
    }

    function scheduleRetry(reason) {
        logWarning(reason);

        state.routeStarted = false;
        state.retryWaitFrames = RETRY_WAIT_FRAMES;

        if (state.routeAttempts >= MAX_ROUTE_ATTEMPTS) {
            emergencyEscape(`経路再探索上限に到達: ${reason}`);
        }
    }

    function buildAndStartRoute() {
        if (!state.autoMoving || state.transferReserved) return;

        state.routeAttempts++;
        state.debugStatus = `ROUTE ${state.routeAttempts}/${MAX_ROUTE_ATTEMPTS}`;

        const entrance = findRegionTile(REGION_ENTRANCE);
        const end = findRegionTile(REGION_END);

        if (!entrance) {
            scheduleRetry('Region11（隠し通路入口）が見つかりません。');
            return;
        }
        if (!end) {
            scheduleRetry('Region12（隠し通路終点）が見つかりません。');
            return;
        }

        const toEntrance = findPathToEntrance($gamePlayer.x, $gamePlayer.y, entrance.x, entrance.y);
        if (!toEntrance) {
            scheduleRetry('現在地からRegion11までの経路を見つけられません。');
            return;
        }

        const hidden = findHiddenPath(entrance.x, entrance.y, end.x, end.y);
        if (!hidden) {
            scheduleRetry('Region11からRegion12までRegion10経由の経路を見つけられません。');
            return;
        }

        const directions = toEntrance.concat(hidden);
        const list = [];

        for (const d of directions) {
            const code = routeCodeForDirection(d);
            if (code !== null) list.push({ code, parameters: [] });
        }
        list.push({ code: Game_Character.ROUTE_END, parameters: [] });

        $gamePlayer.forceMoveRoute({
            list,
            repeat: false,
            // trueにして、想定外の一時障害物で永久停止しないようにする。
            skippable: true,
            wait: false
        });

        state.routeStarted = true;
        state.debugStatus = 'AUTO EXIT';
    }

    function reserveDestinationTransfer(isEmergency) {
        if (state.transferReserved || !$gamePlayer) return;

        state.transferReserved = true;
        state.debugStatus = isEmergency ? 'FAILSAFE' : 'TRANSFER';

        // 速度3と隠し通路開放を次マップへ持ち越さない。
        restoreMoveSpeed();
        closeHiddenPath();

        // 黒フェードによる場所移動と同時に、現在のBGMもフェードアウトする。
        // MZの画面フェード時間（通常24フレーム）に合わせる。
        const scene = SceneManager._scene;
        const fadeFrames = scene && typeof scene.fadeSpeed === 'function'
            ? scene.fadeSpeed()
            : 24;
        AudioManager.fadeOutBgm(fadeFrames / 60);

        $gamePlayer.reserveTransfer(
            DEST_MAP_ID,
            DEST_X,
            DEST_Y,
            DEST_DIRECTION,
            DEST_FADE_TYPE
        );
    }

    function emergencyEscape(reason) {
        if (state.fatalHandling || state.transferReserved) return;
        state.fatalHandling = true;
        console.error(`[${pluginName}] FAILSAFE: ${reason}`);

        // 進行不能回避を最優先。演出経路に失敗しても館へ退避する。
        reserveDestinationTransfer(true);
    }

    function updateAutoMove() {
        if (!state.autoMoving || state.transferReserved) return;

        if (state.unlockWaitFrames > 0) {
            state.unlockWaitFrames--;
            return;
        }

        if (state.retryWaitFrames > 0) {
            state.retryWaitFrames--;
            if (state.retryWaitFrames <= 0 && !state.transferReserved) {
                buildAndStartRoute();
            }
            return;
        }

        if (!state.routeStarted) {
            buildAndStartRoute();
            return;
        }

        if ($gamePlayer.isMoving() || $gamePlayer.isMoveRouteForcing()) return;

        if ($gameMap.regionId($gamePlayer.x, $gamePlayer.y) === REGION_END) {
            reserveDestinationTransfer(false);
        } else {
            scheduleRetry('自動移動がRegion12以外で停止しました。');
        }
    }

    function updateIdleCounter() {
        if (state.autoMoving) return;

        if (!isTargetMap() || !isUnlockedForIdle()) {
            resetIdle();
            return;
        }

        if (!isFreeControlTime()) {
            return; // カウント停止。リセットはしない。
        }

        if (hasPlayerInput()) {
            resetIdle();
            return;
        }

        state.idleFrames++;
        if (state.idleFrames >= idleLimitFrames()) {
            state.idleFrames = idleLimitFrames();
            startAutoExit();
        }
    }

    // 自動脱出中だけプレイヤーの手動入力をロック。
    const _Game_Player_canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() {
        if (state.autoMoving) return false;
        return _Game_Player_canMove.call(this);
    };

    const _Scene_Map_createDisplayObjects = Scene_Map.prototype.createDisplayObjects;
    Scene_Map.prototype.createDisplayObjects = function() {
        _Scene_Map_createDisplayObjects.call(this);
        this.createLostForestDebugSprite();
    };

    Scene_Map.prototype.createLostForestDebugSprite = function() {
        if (!DEBUG_DISPLAY) return;

        const width = 300;
        const height = 72;
        const bitmap = new Bitmap(width, height);
        bitmap.fontSize = 20;
        bitmap.outlineWidth = 4;

        const sprite = new Sprite(bitmap);
        sprite.x = Graphics.boxWidth - width - 12;
        sprite.y = 12;
        sprite.z = 9999;
        sprite.visible = false;

        this.addChild(sprite);
        state.debugSprite = sprite;
    };

    function updateDebugDisplay() {
        const sprite = state.debugSprite;
        if (!sprite) return;

        const visible = DEBUG_DISPLAY && isTargetMap() && isUnlockedForIdle();
        sprite.visible = visible;
        if (!visible) return;

        const bitmap = sprite.bitmap;
        bitmap.clear();

        const current = Math.min(idleSeconds(), state.idleFrames / FPS);
        let status = state.debugStatus;
        if (!status) {
            status = isFreeControlTime() ? 'COUNTING' : 'PAUSED';
        }

        bitmap.drawText(`Idle: ${current.toFixed(1)} / ${idleSeconds()} sec`, 0, 0, bitmap.width - 8, 30, 'right');
        bitmap.drawText(`Map:${$gameMap.mapId()}  ${status}`, 0, 30, bitmap.width - 8, 30, 'right');
    }

    function onMapChanged(currentMapId) {
        // 「ユーザー状態」ではなく、このプラグインの一時処理だけを初期化。
        resetRuntimeState({ restoreSpeed: true, closePath: true });
        state.lastMapId = currentMapId;
    }

    const _Scene_Map_update = Scene_Map.prototype.update;
    // Same-map reloads do not call onMapChanged; clear only transient state.
    function resetForestSession() {
        resetRuntimeState({restoreSpeed:false, closePath:false});
        state.savedMoveSpeed = null;
        state.lastMapId = 0;
        state.debugSprite = null;
    }
    const oldExtractForest = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function() {
        const result = oldExtractForest.apply(this, arguments);
        resetForestSession();
        return result;
    };
    const oldNewGameForest = DataManager.setupNewGame;
    DataManager.setupNewGame = function() {
        const result = oldNewGameForest.apply(this, arguments);
        resetForestSession();
        return result;
    };
    // Do not allow a new save/difficulty transaction during automatic escape.
    const oldForestMenu = Scene_Map.prototype.isMenuEnabled;
    Scene_Map.prototype.isMenuEnabled = function() {
        if (state.autoMoving && isTargetMap()) return false;
        return oldForestMenu.apply(this, arguments);
    };

    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);

        try {
            const currentMapId = $gameMap ? $gameMap.mapId() : 0;
            if (state.lastMapId !== currentMapId) {
                onMapChanged(currentMapId);
            }

            updateIdleCounter();
            updateAutoMove();
            updateDebugDisplay();
        } catch (error) {
            console.error(`[${pluginName}] Unexpected error`, error);

            // 対象の迷いの森で脱出条件成立後なら、論理的な進行不能だけは避ける。
            if (isTargetMap() && isUnlockedForIdle() && !state.transferReserved) {
                state.autoMoving = true;
                emergencyEscape(`予期しないエラー: ${error && error.message ? error.message : String(error)}`);
            } else {
                // まだギミック解禁前／対象外では勝手に場所移動しない。
                resetRuntimeState({ restoreSpeed: true, closePath: true });
            }
        }
    };
})();
