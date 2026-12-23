/*:
 * @target MZ
 * @plugindesc ST3_2-1 転がり岩制御 v3.12 / 中間リトライの無音停止復元
 * @author OpenAI
 *
 * @param DebugDisplay
 * @text Debug Display
 * @desc 左上のRollingRockデバッグ表示。1=表示 / 0=非表示。完成版は0推奨。
 * @type select
 * @option 0：非表示
 * @value 0
 * @option 1：表示
 * @value 1
 * @default 1
 *
 * @param RockLandingVolume
 * @text SE音量：大岩の着地
 * @desc SE_GiantRockFall（着地時1回）。ピッチ90、位相0。初期値は従来のEarth4と同じ90%。
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param RockRollingVolume
 * @text SE音量：大岩の転がり（ループ）
 * @desc SE_GiantRockRoll（転がり中のみループ）。ピッチ100、位相0。
 * @type number
 * @min 0
 * @max 100
 * @default 80
 *
 * @param RockWallImpactVolume
 * @text SE音量：大岩の壁衝突
 * @desc SE_GiantRockImpact（壁到達時1回）。ピッチ80、位相0。初期値は従来のEarth1と同じ100%。
 * @type number
 * @min 0
 * @max 100
 * @default 100
 *
 * @help
 * ============================================================
 * ST3_2_1_RollingRock v3.11
 * ============================================================
 * Map ID 152
 * Event #001 : NPC_兵士1
 * Event #016 : ST3_2-1_転がり岩01
 * Switch #0119 : 転がり岩01_起動
 * Switch #0121 : 転がり岩01_停止
 * Switch #0122 : 兵士1_岩圧死
 * Switch #0123 : 兵士1_衝突後_向き固定
 *
 * 【今回のテスト範囲】
 * #0119 ON
 *   → 岩を表示して下へ2マス落下
 *   → 岩は低速から滑らかに加速（放物線型の位置カーブ）
 *   → サヤカ最速24マス＝192F時点で岩X25を基準
 *   → X25以降は速度6相当を上限として連続移動
 *   → 兵士1と衝突
 *   → 岩と兵士1を同期して右へ押す
 *   → 兵士1がX30へ到達したら #0122/#0121 ON で停止
 *
 * Event020 / Event021 はスキップ状態を前提とします。
 * v2.4：Event021採用済みの _realX ±0.5 判定を維持。
 * 接触フレームでサヤカを即透明化＋すり抜けON。岩もすり抜けONのまま走行。
 * サヤカ死亡開始後も岩は停止せず、そのまま右へ通り抜けてX30で停止します。
 * 実際の死亡演出は Event016 Page3 → 既存コモンイベントをそのまま使用します。
 * v2.7：V15.7の衝突・通過・兵士引きずり・壁停止を維持し、走行速度だけを放物線加速へ変更。
 *       #119 ONから192F（速度5で24マス相当）の時点で岩X25を狙う。
 * v2.8：ACCEL/MAX_SPEEDでもX30を絶対上限として固定。壁到達時は移動・回転を停止。
 * v2.9：V15.12の挙動は一切変更せず、サヤカの移動マス数・岩X・画面X・画面外時間を実測表示。
 * v3.0：ワンミス実測 F188/24マス を正本に再調整。序盤を意図的に遅くして一度だけ画面左へ抜き、
 *       後半で加速して F188 時点 X25 を狙う。X30停止・衝突・兵士引きずりは変更しない。
 * v3.1：サヤカ圧死後、岩単体がX30へ到達した瞬間にも兵士圧死時と同じEarth1/Damage3＋シェイクを追加。
 *       V15.14の速度カーブ・衝突・貫通・兵士引きずり・X30停止は変更しない。
 * v3.2：岩起動後に兵士1の捕獲（Event001 Self Switch A）が確定した場合、岩を即時キャンセル。
 *       岩を透明化し、以後のサヤカHIT判定・壁衝突SE/シェイクを停止。兵士側の刺す死亡演出には干渉しない。
 * v3.3：落とし穴死亡（Switch #0120 ON）を最優先の死亡フォーカスとして追加。
 *       同フレームで兵士1を透明化＋移動/接触イベント停止。岩起動中なら岩も即透明化して完全停止し、
 *       以後の岩HIT・壁衝突SE/シェイクを発生させない。V15.16までの通常岩挙動は変更しない。
 * v3.4：#0119 OFF中は岩を完全非表示。#0119 ONで岩を表示して従来どおり2マス落下し、
 *       着地した瞬間だけEarth4（音量90・ピッチ90）＋シェイクを発生。その後のV15.17追跡挙動は変更しない。
 * v3.6：Debug Display ON/OFFを追加。リトライ時はジャンプ途中を含めて岩を完全初期化し、
 *       最終状態を「透明＋すり抜け」に固定して見えない岩の通行阻害を防止。
 * v3.7：着地SEをSE_GiantRockFall、壁衝突SEをSE_GiantRockImpactへ変更。
 *       転がり開始～衝突/中断までSE_GiantRockRollをループ再生。
 *       各SE音量はプラグイン管理画面で独立設定（0～100）。
 *       転がりループのみ個別停止し、他のSEやBGM/BGSは停止しない。
 * v3.8：ループSEの読み込み先を audio/se/ に修正（MZ標準のフォルダ指定に合わせる）。
 * v3.9：兵士1を巻き込むPUSH中も転がりSEを維持し、X30の壁衝突時に停止。
 * v3.11：ロード時に旧セッションの岩内部状態を破棄。#0121/#0122 ONなら
 *         岩の停止状態を無音で復元し、起動・壁衝突・スイッチ初期化を再発火させない。
 * ============================================================
 */
(() => {
    "use strict";

    const PLUGIN_NAME = "ST3_2_1_RollingRock";
    const p = PluginManager.parameters(PLUGIN_NAME);

    const MAP_ID = 152;
    const SOLDIER_ID = 1;
    const ROCK_ID = 16;

    const SW_ACTIVE = 119;
    const SW_STOP = 121;
    const SW_SOLDIER_CRUSHED = 122;
    const SW_PUSH = 123;
    const SW_PLAYER_CRUSHED = 124;
    const SW_PIT_FALLING = 120;

    const ROLL_Y = 7;
    const GOAL_X = 30;

    // 実測正本：ワンミス24マス到達 = F188。ここで岩X25を狙う。
    // 理論192Fではなく、実プレイで取れたF188を採用する。
    const PLAYER_24_TILES_FRAMES = 188;
    const TUNING_X = 25;
    const MAX_ROCK_SPEED = 1 / 4; // 速度6相当。X25以降/加速上限

    const DEBUG = Number(p.DebugDisplay || 1) === 1;

    // SE名はAudioManager側で拡張子を補完するため、.oggを付けない。
    // プラグイン内の音量はツクール本体の「SE音量」設定とも連動する。
    function readSeVolume(param, defaultVolume) {
        const raw = p[param];
        const value = raw === undefined || raw === '' ? defaultVolume : Number(raw);
        return Math.max(0, Math.min(100, Number.isFinite(value) ? value : defaultVolume));
    }
    const LANDING_SE_VOLUME = readSeVolume('RockLandingVolume', 90);
    const ROLLING_SE_VOLUME = readSeVolume('RockRollingVolume', 80);
    const WALL_SE_VOLUME = readSeVolume('RockWallImpactVolume', 100);
    let rollingSeBuffer = null;

    function playRockSe(name, volume, pitch) {
        if (volume <= 0) return;
        AudioManager.playSe({ name, volume, pitch, pan: 0 });
    }

    function stopRollingSe() {
        const buffer = rollingSeBuffer;
        rollingSeBuffer = null;
        if (!buffer) return;
        buffer.stop();
        // MZ標準の「SEの停止」にも対応できるよう登録したバッファを解放する。
        if (Array.isArray(AudioManager._seBuffers)) {
            const index = AudioManager._seBuffers.indexOf(buffer);
            if (index >= 0) AudioManager._seBuffers.splice(index, 1);
        }
    }

    function startRollingSe() {
        if (ROLLING_SE_VOLUME <= 0 || rollingSeBuffer) return;
        // BGSを占有せず、SE専用のWebAudioを1つだけループ再生する。
        const buffer = AudioManager.createBuffer('se/', 'SE_GiantRockRoll');
        AudioManager.updateSeParameters(buffer, {
            name: 'SE_GiantRockRoll', volume: ROLLING_SE_VOLUME, pitch: 100, pan: 0
        });
        rollingSeBuffer = buffer;
        if (Array.isArray(AudioManager._seBuffers)) AudioManager._seBuffers.push(buffer);
        buffer.play(true, 0);
    }

    let state = null;
    let previousActive = false;
    let retryInitialRock = null;

    function isTargetMap() {
        return $gameMap && $gameMap.mapId() === MAP_ID;
    }

    function rock() {
        return isTargetMap() ? $gameMap.event(ROCK_ID) : null;
    }

    function captureRetryInitialRock() {
        if (retryInitialRock || !isTargetMap()) return;
        const r = rock();
        if (!r) return;
        retryInitialRock = {
            x: r.x, y: r.y, direction: r.direction(),
            moveSpeed: r.moveSpeed(), moveFrequency: r.moveFrequency(),
            opacity: r.opacity(), blendMode: r.blendMode(),
            walkAnime: r.hasWalkAnime(), stepAnime: r.hasStepAnime(),
            directionFix: r.isDirectionFixed(), through: r.isThrough(),
            transparent: r.isTransparent()
        };
    }

    function resetForRetry() {
        stopRollingSe();
        if (!isTargetMap()) return;
        captureRetryInitialRock();

        // 内部フェーズを最初に破棄。#0119の立ち上がり判定も初期状態へ。
        state = null;
        previousActive = false;

        // RollingRockが所有する一時Switchをすべて初期化。
        [SW_ACTIVE, SW_STOP, SW_SOLDIER_CRUSHED, SW_PUSH, SW_PLAYER_CRUSHED].forEach(id => {
            $gameSwitches.setValue(id, false);
        });

        const r = rock();
        const s = window.ST3RetryManager?.initialEventSnapshot?.(ROCK_ID) || retryInitialRock;
        if (!r || !s) return;

        // ページ状態を先に反映。最後に「待機中の正解状態」を上書きする。
        r.refresh();
        r.locate(s.x, s.y);
        r._realX = s.x;
        r._realY = s.y;

        // ジャンプ途中で死亡した場合の残留を完全に破棄。
        r._jumpCount = 0;
        r._jumpPeak = 0;
        r._animationCount = 0;
        r._moveRouteForcing = false;

        r.setDirectionFix(false);
        r.setDirection(s.direction);
        r.setMoveSpeed(s.moveSpeed);
        r.setMoveFrequency(s.moveFrequency);
        r.setOpacity(s.opacity);
        r.setBlendMode(s.blendMode);
        r.setWalkAnime(false);
        r.setStepAnime(false);
        r.setDirectionFix(s.directionFix);

        // #0119 OFF時の正解状態。透明な岩が通路を塞がないことを最優先。
        r.setThrough(true);
        r.setTransparent(true);
        r.resetStopCount();
    }

    function soldier() {
        return isTargetMap() ? $gameMap.event(SOLDIER_ID) : null;
    }

    function setRealPosition(ev, x, y) {
        ev._realX = x;
        ev._realY = y;
        ev._x = Math.round(x);
        ev._y = Math.round(y);
    }

    function moveRight(ev, amount) {
        ev._realX += amount;
        // このギミック中の衝突・描画は _realX を正本にする。
        // 論理Xは現在位置に最も近いタイルへ同期。
        ev._x = Math.round(ev._realX);
        ev.setDirection(6);
    }

    function moveRockTravelAbsolute(r, amount) {
        // MZ標準の _realX→_x 補間に速度を上書きされないよう、
        // 岩の走行Xを独立変数で管理する。
        state.travelX += amount;
        r._realX = state.travelX;
        r._x = state.travelX;
        r._realY = ROLL_Y;
        r._y = ROLL_Y;
        r.setDirection(6);
    }

    function debugElement() {
        if (!DEBUG || typeof document === "undefined") return null;
        let el = document.getElementById("st3-rolling-rock-v20-debug");
        if (!el) {
            el = document.createElement("div");
            el.id = "st3-rolling-rock-v20-debug";
            Object.assign(el.style, {
                position: "fixed",
                left: "8px",
                top: "8px",
                zIndex: "99999",
                background: "rgba(0,0,0,0.82)",
                color: "white",
                padding: "8px 10px",
                font: "14px/1.35 monospace",
                whiteSpace: "pre",
                pointerEvents: "none"
            });
            document.body.appendChild(el);
        }
        return el;
    }

    function renderDebug() {
        const el = debugElement();
        if (!el) return;
        if (!isTargetMap()) {
            el.style.display = "none";
            return;
        }
        el.style.display = "block";
        const r = rock();
        const s = soldier();
        const phase = state ? state.phase : "WAIT";
        const sx = r && r.screenX ? r.screenX() : null;
        el.textContent = [
            "[RollingRock v3.7 SE]",
            `STATE: ${phase}`,
            `FRAME: ${state ? state.activeFrames : "---"} / 188`,
            `サヤカ移動: ${state ? state.playerTiles : "---"} マス`,
            `岩X: ${r ? r._realX.toFixed(3) : "---"}  screenX:${sx !== null ? sx.toFixed(1) : "---"}`,
            `22マス時: ${state && state.snap22 ? `F${state.snap22.frame} / 岩X${state.snap22.rockX.toFixed(3)}` : "---"}`,
            `24マス時: ${state && state.snap24 ? `F${state.snap24.frame} / 岩X${state.snap24.rockX.toFixed(3)}` : "---"}`,
            `画面外: 現在${state && state.offscreenNow ? "YES" : "NO"} / 累計${state ? state.offscreenFrames : 0}F / 最長${state ? state.maxOffscreenFrames : 0}F`,
            `最小screenX: ${state && Number.isFinite(state.minScreenX) ? state.minScreenX.toFixed(1) : "---"}`,
            `兵士1: ${s ? s._realX.toFixed(3) : "---"}, ${s ? s._realY.toFixed(3) : "---"}`,
            `#119:${$gameSwitches.value(SW_ACTIVE) ? "ON" : "OFF"}  #123:${$gameSwitches.value(SW_PUSH) ? "ON" : "OFF"}  #124:${$gameSwitches.value(SW_PLAYER_CRUSHED) ? "ON" : "OFF"}`
        ].join("\n");
    }

    function startRock() {
        stopRollingSe();
        const r = rock();
        const s = soldier();
        if (!r || !s) return;

        // テスト開始時に岩ギミック用スイッチだけ初期化。
        $gameSwitches.setValue(SW_STOP, false);
        $gameSwitches.setValue(SW_SOLDIER_CRUSHED, false);
        $gameSwitches.setValue(SW_PUSH, false);
        $gameSwitches.setValue(SW_PLAYER_CRUSHED, false);

        r.setTransparent(false);
        r.setThrough(true);
        r.setDirectionFix(false);
        r.setWalkAnime(true);
        r.setStepAnime(true);

        // Event020で行っていた「+0,+2」の落下をプラグインから開始。
        r.jump(0, 2);

        state = createRockState("DROP");
    }

    function createRockState(phase) {
        return {
            phase,
            activeFrames: 0,
            travelStartX: null,
            travelStartFrame: null,
            travelDuration: null,
            collisionGap: null,
            playerHitRockX: null,
            travelX: null,
            playerTiles: 0,
            lastPlayerX: $gamePlayer.x,
            lastPlayerY: $gamePlayer.y,
            snap22: null,
            snap24: null,
            offscreenNow: false,
            offscreenFrames: 0,
            currentOffscreenFrames: 0,
            maxOffscreenFrames: 0,
            minScreenX: Infinity
        };
    }

    function playLandingImpact() {
        // 落下岩の着地重量感。壁衝突とは独立して、着地した瞬間に1回だけ発火。
        playRockSe('SE_GiantRockFall', LANDING_SE_VOLUME, 90);
        $gameScreen.startShake(5, 5, 14);
    }

    function beginAcceleration(r) {
        r.setThrough(false);
        startRollingSe();
        state.phase = "ACCEL";
        state.travelX = r._realX;
        state.travelStartX = state.travelX;
        state.travelStartFrame = state.activeFrames;
        // 落下に使ったフレームも24マス=192Fの予算に含める。
        state.travelDuration = Math.max(1, PLAYER_24_TILES_FRAMES - state.travelStartFrame);
    }

    function accelerationX() {
        const elapsed = Math.max(0, state.activeFrames - state.travelStartFrame);
        const u = Math.min(1, elapsed / state.travelDuration);
        // 演出用カーブ：序盤はV15.12より遅くしてサヤカに引き離させ、
        // 後半で強く加速する。F188/X25を終点にした二次カーブ。
        // MAX_ROCK_SPEED(速度6相当)は従来どおり絶対上限。
        const eased = u * u;
        return state.travelStartX + (TUNING_X - state.travelStartX) * eased;
    }

    function updateAcceleration(r) {
        const targetX = accelerationX();
        const amount = Math.max(0, Math.min(MAX_ROCK_SPEED, targetX - state.travelX));
        moveRockTravelAbsolute(r, amount);
    }

    function finishAtWall(r) {
        stopRollingSe();
        r.locate(GOAL_X, ROLL_Y);
        r.setWalkAnime(false);
        r.setStepAnime(false);
        r.setDirectionFix(true);
        r.setThrough(false);
        state.travelX = GOAL_X;
        playWallImpact();
        state.phase = "WALL_DONE";
    }

    function soldierCaptureActive() {
        // Event001：兵士1の捕獲確定時に Self Switch A がONになる既存仕様を利用。
        return $gameSelfSwitches.value([MAP_ID, SOLDIER_ID, "A"]);
    }

    function cancelForSoldierCapture(r) {
        stopRollingSe();
        // 死亡フォーカス：兵士に捕まった場合は岩を完全に退場させる。
        // 兵士・サヤカ側の既存死亡演出やスイッチには触れない。
        r.setTransparent(true);
        r.setThrough(true);
        r.setWalkAnime(false);
        r.setStepAnime(false);
        r.setDirectionFix(true);
        state.phase = "SOLDIER_CAPTURE_CANCEL";
    }

    function pitDeathActive() {
        return $gameSwitches.value(SW_PIT_FALLING);
    }

    function applyPitDeathFocus(r, s) {
        stopRollingSe();
        // 落とし穴死亡を最優先。死亡原因以外（兵士・岩）を同フレームで画面/判定から退場。
        if (s) {
            s.setTransparent(true);
            s.setThrough(true);
        }
        if (r) {
            r.setTransparent(true);
            r.setThrough(true);
            r.setWalkAnime(false);
            r.setStepAnime(false);
            r.setDirectionFix(true);
        }
        if (state) state.phase = "PIT_DEATH_CANCEL";
    }

    function collideWithPlayer(r) {
        // Event021で採用済みだった判定をそのままプラグイン側へ移管。
        return $gamePlayer.y === ROLL_Y && Math.abs(r._realX - $gamePlayer._realX) <= 0.5;
    }

    function beginPlayerCrush() {
        stopRollingSe();
        // 今日の採用済み死亡仕様をプラグイン側で先に確定する。
        // 移動中のサヤカとイベント衝突が競合しないよう、接触フレームで双方をすり抜け状態にする。
        // 透明化も同フレームで行い、既存死亡処理側の遅延を待たない。
        const r = rock();
        if (r) r.setThrough(true);
        $gamePlayer.setThrough(true);
        $gamePlayer.setTransparent(true);
        // PLAYER_HIT中は、RPG Maker標準の _realX→_x 補間に現在値を戻されないよう、
        // 岩の進行Xを独立変数で保持する。
        state.playerHitRockX = r ? r._realX : null;
        $gameSwitches.setValue(SW_PLAYER_CRUSHED, true);
        state.phase = "PLAYER_HIT";
    }

    function collideWithSoldier(r, s) {
        // 右へ進む岩が兵士の現在位置へ到達/追い越した瞬間を衝突とする。
        return Math.abs(r._realY - s._realY) < 0.51 && r._realX >= s._realX;
    }

    function beginPush(r, s) {
        // 兵士を巻き込んでも岩はX30まで転がり続けるため、ループSEを止めない。
        // ループはfinishPush()の壁衝突時に停止する。
        $gameSwitches.setValue(SW_PUSH, true);

        // ここから追跡AIではなく、このプラグインが兵士1の位置を管理する。
        s.setThrough(true);
        s.setDirection(6);

        // 衝突した瞬間の相対位置を固定し、以降2体を完全同期させる。
        state.collisionGap = Math.max(0, s._realX - r._realX);
        state.phase = "PUSH";
    }


    function playWallImpact() {
        // 従来のEarth1＋Damage3の重ね再生を、指定の壁衝突SE1音に差し替える。
        playRockSe('SE_GiantRockImpact', WALL_SE_VOLUME, 80);
        $gameScreen.startShake(6, 5, 15);
    }

    function finishPush(r, s) {
        stopRollingSe();
        // 既存仕様：最終地点はX30/Y7。
        s.locate(GOAL_X, ROLL_Y);
        r.locate(GOAL_X, ROLL_Y);

        // 兵士1の岩圧死演出。物理挙動には触れず、X30到達後だけ演出を発火する。
        playWallImpact();

        $gameSwitches.setValue(SW_SOLDIER_CRUSHED, true);
        $gameSwitches.setValue(SW_STOP, true);

        // 停止地点では岩の回転も止める。
        r.setWalkAnime(false);
        r.setStepAnime(false);
        r.setDirectionFix(true);
        r.setThrough(false);
        s.setThrough(false);
        state.phase = "DONE";
    }

    // セーブに含まれる停止・圧死フラグを正本とする。
    // #0128は再挑戦中もONのため、岩の停止判定には使用しない。
    function restoreStoppedRock() {
        const r = rock();
        if (!r) return false;
        stopRollingSe();
        r.refresh();
        r.locate(GOAL_X, ROLL_Y);
        r._jumpCount = 0;
        r._jumpPeak = 0;
        r.setTransparent(false);
        r.setWalkAnime(false);
        r.setStepAnime(false);
        r.setDirectionFix(false);
        r.setDirection(6);
        r.setDirectionFix(true);
        r.setThrough(false);
        state = createRockState("DONE");
        state.travelX = GOAL_X;
        return true;
    }

    function updateRock() {
        if (!isTargetMap()) {
            stopRollingSe();
            state = null;
            previousActive = false;
            retryInitialRock = null;
            renderDebug();
            return;
        }

        captureRetryInitialRock();
        const active = $gameSwitches.value(SW_ACTIVE);

        const stopped = $gameSwitches.value(SW_STOP) &&
            $gameSwitches.value(SW_SOLDIER_CRUSHED);
        if (stopped) {
            if (!state || state.phase !== "DONE") {
                if (!restoreStoppedRock()) return;
            }
        } else if (active && !previousActive) {
            startRock();
        }
        previousActive = active;

        const r = rock();
        const s = soldier();

        // #0119が一度も起動していない待機中は、岩を完全に隠す。
        // 起動後のDONE/死亡演出中はactive値だけで消さず、既存stateを優先する。
        if (!active && !state && r) {
            r.setTransparent(true);
            r.setThrough(true);
            r.setWalkAnime(false);
            r.setStepAnime(false);
        }

        // 落とし穴死亡は岩の起動有無に関係なく兵士1を即時退場させる。
        // 岩が起動済みなら同時に岩もキャンセルする。
        if (pitDeathActive()) {
            applyPitDeathFocus(state ? r : null, s);
            renderDebug();
            return;
        }

        if (!state) {
            renderDebug();
            return;
        }

        if (!r || !s) {
            stopRollingSe();
            return;
        }

        // マップ画面復帰などでSEが停止していた場合、走行フェーズ中だけ再開。
        if (state.phase === 'ACCEL' || state.phase === 'MAX_SPEED' || state.phase === 'PUSH') startRollingSe();

        state.activeFrames += 1;

        // 計測専用。V15.12の岩移動・衝突ロジックには一切干渉しない。
        const px = $gamePlayer.x;
        const py = $gamePlayer.y;
        if (px !== state.lastPlayerX || py !== state.lastPlayerY) {
            state.playerTiles += Math.abs(px - state.lastPlayerX) + Math.abs(py - state.lastPlayerY);
            state.lastPlayerX = px;
            state.lastPlayerY = py;
            if (!state.snap22 && state.playerTiles >= 22) {
                state.snap22 = { frame: state.activeFrames, rockX: r._realX };
            }
            if (!state.snap24 && state.playerTiles >= 24) {
                state.snap24 = { frame: state.activeFrames, rockX: r._realX };
            }
        }
        if (r.screenX) {
            const sx = r.screenX();
            state.minScreenX = Math.min(state.minScreenX, sx);
            // 岩の中心が画面左端を越えた時間を「画面外」の実測基準とする。
            state.offscreenNow = sx < 0;
            if (state.offscreenNow) {
                state.offscreenFrames += 1;
                state.currentOffscreenFrames += 1;
                state.maxOffscreenFrames = Math.max(state.maxOffscreenFrames, state.currentOffscreenFrames);
            } else {
                state.currentOffscreenFrames = 0;
            }
        }

        // 兵士捕獲が確定したフレームを最優先。
        // 岩側のサヤカHIT・壁衝突処理へ進む前に完全キャンセルする。
        if (
            (state.phase === "DROP" || state.phase === "ACCEL" || state.phase === "MAX_SPEED") &&
            soldierCaptureActive()
        ) {
            cancelForSoldierCapture(r);
        }

        switch (state.phase) {
            case "DROP":
                if (!r.isJumping()) {
                    playLandingImpact();
                    beginAcceleration(r);
                }
                break;

            case "ACCEL":
                updateAcceleration(r);
                if (collideWithPlayer(r)) beginPlayerCrush();
                else if (collideWithSoldier(r, s)) beginPush(r, s);
                else if (r._realX >= GOAL_X) finishAtWall(r);
                else if (state.activeFrames >= PLAYER_24_TILES_FRAMES || state.travelX >= TUNING_X) {
                    state.phase = "MAX_SPEED";
                }
                break;

            case "MAX_SPEED":
                moveRockTravelAbsolute(r, MAX_ROCK_SPEED);
                if (collideWithPlayer(r)) beginPlayerCrush();
                else if (collideWithSoldier(r, s)) beginPush(r, s);
                else if (r._realX >= GOAL_X) finishAtWall(r);
                break;

            case "PUSH": {
                const next = MAX_ROCK_SPEED;
                moveRight(r, next);
                moveRight(s, next);
                if (s._realX >= GOAL_X) finishPush(r, s);
                break;
            }

            case "PLAYER_HIT":
                // 原因：moveRight() は前フレームの r._realX を基準に加算するが、
                // MZ標準更新が _realX を論理座標 _x 側へ補間してから本処理へ来る。
                // 移動中ヒットではその補間が SPEED6 と相殺し、同じ位置に戻るケースがあった。
                // ここだけ独立Xを正本にして毎フレーム絶対座標を書き戻す。
                r.setThrough(true);
                state.playerHitRockX += MAX_ROCK_SPEED;
                if (state.playerHitRockX >= GOAL_X) {
                    state.playerHitRockX = GOAL_X;
                    r.locate(GOAL_X, ROLL_Y);
                    r.setWalkAnime(false);
                    r.setStepAnime(false);
                    r.setDirectionFix(true);
                    // サヤカ圧死後、岩単体が壁へ到達した場合も同じ壁衝突演出を出す。
                    playWallImpact();
                    state.phase = "PLAYER_HIT_DONE";
                } else {
                    r._realX = state.playerHitRockX;
                    r._x = state.playerHitRockX;
                    r._realY = ROLL_Y;
                    r._y = ROLL_Y;
                    r.setDirection(6);
                }
                break;

            case "PLAYER_HIT_DONE":
                // 死亡演出中の岩はX30で停止。#0121は触らない。
                break;

            case "SOLDIER_CAPTURE_CANCEL":
                // 兵士の刺す死亡演出だけを見せる。岩は透明のまま完全停止。
                break;

            case "PIT_DEATH_CANCEL":
                // 落とし穴死亡だけを見せる。兵士・岩は透明のまま完全停止。
                break;

            case "WALL_DONE":
                // 兵士・サヤカ非衝突時もX30を絶対上限として停止。
                break;

            case "DONE":
                break;
        }

        renderDebug();
    }

    // マップ画面から離れる場合（メニュー・転送・タイトル等）はループSEを残さない。
    // この停止は独立した岩ループ音だけに限定し、ほかのSE/BGM/BGSは触らない。
    const _Scene_Map_terminate_RollingRockSE = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        stopRollingSe();
        _Scene_Map_terminate_RollingRockSE.call(this);
    };

    // RollingRock を ChaseCore より下に置く前提。
    // 押し潰し中だけ兵士1の追跡AI更新を止める。
    const _Game_Event_updateSelfMovement_RollingRockV20 = Game_Event.prototype.updateSelfMovement;
    Game_Event.prototype.updateSelfMovement = function() {
        if (
            isTargetMap() &&
            this.eventId() === SOLDIER_ID &&
            (pitDeathActive() ||
             (state && (state.phase === "PUSH" || state.phase === "DONE" || state.phase === "PIT_DEATH_CANCEL")))
        ) {
            return;
        }
        _Game_Event_updateSelfMovement_RollingRockV20.call(this);
    };

    // 落下死亡中は兵士1の Event Touch 自体も発火させない。
    const _Game_Event_checkEventTriggerTouch_RollingRockV33 = Game_Event.prototype.checkEventTriggerTouch;
    Game_Event.prototype.checkEventTriggerTouch = function(x, y) {
        if (isTargetMap() && this.eventId() === SOLDIER_ID && pitDeathActive()) return;
        _Game_Event_checkEventTriggerTouch_RollingRockV33.call(this, x, y);
    };

    const _ST3Rock_extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        _ST3Rock_extractSaveContents.call(this, contents);
        stopRollingSe();
        state = null;
        previousActive = false;
        retryInitialRock = null;
    };

    window.ST3RollingRock = Object.assign(window.ST3RollingRock || {}, {
        resetForRetry,
        // Never replay startRock / finishPush / playWallImpact during restoration.
        restoreStoppedRock
    });

    const _Game_Map_update_RollingRockV20 = Game_Map.prototype.update;
    Game_Map.prototype.update = function(sceneActive) {
        _Game_Map_update_RollingRockV20.call(this, sceneActive);
        updateRock();
    };
})();
