/*:
 * @target MZ
 * @plugindesc v8.14 Session checkpoint / staged gameover presentation + checkpoint BGM/BGS
 * @author OpenAI
 *
 * @help
 * CheckpointSystem.js
 *
 * Retry behavior:
 * - Game Over: shows "リトライ" / "タイトルへ戻る".
 *   "リトライ" restores the latest checkpoint.
 * - New Game: the new-game state becomes the retry base.
 * - Load: the loaded save state becomes the retry base.
 * - Set Checkpoint: stores the current state.
 *   Option restoreCamera preserves the saved map camera during retry.
 * - Set Checkpoint Before Event: stores the current state; retry clears the
 *   running map interpreter before returning to the map.
 * - Prepare Title Retry: preserves the checkpoint through the NEXT title
 *   transition only, then turns the requested switch ON after retry restore.
 * - Prepared Title Retry restores the map IN PLACE, clears the old map
 *   interpreter, and does NOT perform a same-map transfer. This lets a
 *   dedicated retry autorun page take control without replaying Page1.
 * - Retry: restores the latest checkpoint behind a black overlay, returns to
 *   Scene_Map, then reveals it.
 * - Retry state is memory-only and does not survive restarting the game.
 * - v8.11: BGM/BGS (name, volume, pitch, pan, silence) are saved at the
 *   checkpoint and restored from the beginning, after map startup/autoplay.
 *   ME/SE and playback positions are not saved. BattleDefeatSequence v1.3
 *   delegates all retry BGM/BGS restoration to this plugin.
 *
 * - v8.12: Map119 Event015 ST1_ARENA_BATTLE resumes the original
 *   pre-BGM event sequence after retry reveal (no retry-only audio edits).
 *
 * Ordinary title transitions still clear the retry snapshot.
 *

 * @param GameoverBlackHoldFrames
 * @text GAME OVER前の黒画面待機
 * @type number
 * @min 0
 * @default 30
 * @desc GAME OVER画面とGAME OVER音を開始する前に黒画面で待つフレーム数。60fpsで30=約0.5秒。
 *
 * @param GameoverFadeInFrames
 * @text GAME OVERフェードイン
 * @type number
 * @min 0
 * @default 60
 * @desc GAME OVER画面をフェードインするフレーム数。60fpsで60=約1秒。
 *
 * @param GameoverHoldFrames
 * @text GAME OVER表示後の余韻
 * @type number
 * @min 0
 * @default 30
 * @desc GAME OVERが完全表示された後、選択肢を出すまで待つフレーム数。
 *
 * @param GameoverCommandFadeFrames
 * @text 選択肢フェードイン
 * @type number
 * @min 0
 * @default 20
 * @desc リトライ／タイトルへの選択肢をフェードインするフレーム数。表示完了後に操作可能になります。
 *
 * @param GameoverCommandOffsetX
 * @text 選択肢横位置補正
 * @type number
 * @min -100
 * @max 100
 * @default 5
 * @desc GAME OVER文字との見た目の中心を合わせるため、選択肢枠を横方向へ補正します。正の値で右へ移動。
 *
 * @command setCheckpoint
 * @text Set Checkpoint
 * @desc Store the current game state as the latest retry point.
 *
 * @arg checkpointId
 * @text Checkpoint ID
 * @type string
 * @default
 *
 * @arg restoreCamera
 * @text カメラ位置も復元する
 * @type boolean
 * @on ON
 * @off OFF
 * @default false
 * @desc ONの場合、リトライ時に同じマップへ再移動せず、保存時のカメラ位置を維持します。
 *
 * @command setCheckpointBeforeEvent
 * @text Set Checkpoint Before Event
 * @desc Store state; retry clears the running map interpreter before returning.
 *
 * @arg checkpointId
 * @text Checkpoint ID
 * @type string
 * @default
 *
 * @command prepareTitleRetry
 * @text Prepare Title Retry
 * @desc Preserve the checkpoint through the next title transition and arm a retry switch.
 *
 * @arg switchId
 * @text Retry switch
 * @type switch
 * @default 0
 *
 * @arg checkpointId
 * @text Required Checkpoint ID
 * @type string
 * @default
 *
 * @command retry
 * @text Retry
 * @desc Restore the latest retry point behind a black screen, then reveal it.
 */

(() => {
    "use strict";

    const pluginName = "CheckpointSystem";
    const params = PluginManager.parameters(pluginName);

    const gameoverBlackHoldFrames = Math.max(0, Number(params.GameoverBlackHoldFrames || 30));
    const gameoverFadeInFrames = Math.max(0, Number(params.GameoverFadeInFrames || 60));
    const gameoverHoldFrames = Math.max(0, Number(params.GameoverHoldFrames || 30));
    const gameoverCommandFadeFrames = Math.max(0, Number(params.GameoverCommandFadeFrames || 20));
    const gameoverCommandOffsetX = Math.trunc(Number(params.GameoverCommandOffsetX || 5));

    let retrySnapshot = null;
    let retryAudio = null;
    let pendingRetryAudio = null;
    let captureInitialMapAudio = false;
    let retryMode = "normal";
    let retryCheckpointId = "";
    let retryRestoreCamera = false;

    let retryOverlay = null;
    let revealPending = false;

    let preserveCheckpointOnNextTitle = false;
    let pendingRetrySwitchId = 0;
    let pendingRequiredCheckpointId = "";

    const normalizeId = value => String(value == null ? "" : value).trim();

    const cloneContents = contents =>
        JsonEx.parse(JsonEx.stringify(contents));

    // Copy only track settings. Never retain AudioManager's mutable objects
    // or their playback positions. A null track explicitly represents silence.
    const copyTrack = track => track && track.name ? {
        name: String(track.name),
        volume: track.volume,
        pitch: track.pitch,
        pan: track.pan
    } : null;

    const captureAudio = () => ({
        bgm: copyTrack(AudioManager.saveBgm()),
        bgs: copyTrack(AudioManager.saveBgs())
    });

    const captureCheckpointAudio = () => {
        retryAudio = captureAudio();
        captureInitialMapAudio = false;
    };

    const restoreAudio = audio => {
        // A residual GAME OVER ME must not suspend the restored BGM or
        // resume an old track later. Stop both channels before play, even
        // if the same file is already active, to force position zero.
        AudioManager.stopMe();
        AudioManager.stopBgm();
        AudioManager.stopBgs();
        if (audio.bgm) AudioManager.playBgm(audio.bgm, 0);
        if (audio.bgs) AudioManager.playBgs(audio.bgs, 0);
    };

    const clearPendingTitleRetry = () => {
        preserveCheckpointOnNextTitle = false;
        pendingRetrySwitchId = 0;
        pendingRequiredCheckpointId = "";
    };

    function removeRetryOverlay() {
        if (retryOverlay && retryOverlay.parentNode) {
            retryOverlay.parentNode.removeChild(retryOverlay);
        }
        retryOverlay = null;
    }

    const clearRetrySession = () => {
        apeRetryInterpreter = null;
        retrySnapshot = null;
        retryAudio = null;
        pendingRetryAudio = null;
        captureInitialMapAudio = false;
        retryMode = "normal";
        retryCheckpointId = "";
        retryRestoreCamera = false;
        revealPending = false;
        clearPendingTitleRetry();
        removeRetryOverlay();
    };

    const captureCurrentState = (checkpointId = "", restoreCamera = false) => {
        retrySnapshot = cloneContents(DataManager.makeSaveContents());
        captureCheckpointAudio();
        retryMode = "normal";
        retryCheckpointId = normalizeId(checkpointId);
        retryRestoreCamera = restoreCamera === true || String(restoreCamera) === "true";
        clearPendingTitleRetry();
        return true;
    };

    const captureBeforeEventState = (checkpointId = "") => {
        retrySnapshot = cloneContents(DataManager.makeSaveContents());
        captureCheckpointAudio();
        retryMode = "beforeEvent";
        retryCheckpointId = normalizeId(checkpointId);
        retryRestoreCamera = false;
        clearPendingTitleRetry();
        return true;
    };

    const prepareTitleRetry = (switchId = 0, requiredCheckpointId = "") => {
        const requiredId = normalizeId(requiredCheckpointId);

        if (!retrySnapshot) {
            console.warn("[CheckpointSystem] Prepare Title Retry failed: no retry snapshot exists.");
            clearPendingTitleRetry();
            return false;
        }

        if (requiredId && retryCheckpointId !== requiredId) {
            console.warn(
                `[CheckpointSystem] Prepare Title Retry failed: checkpoint ID mismatch. ` +
                `required="${requiredId}" stored="${retryCheckpointId}"`
            );
            clearPendingTitleRetry();
            return false;
        }

        preserveCheckpointOnNextTitle = true;
        pendingRetrySwitchId = Math.max(0, Number(switchId || 0));
        pendingRequiredCheckpointId = requiredId;
        return true;
    };

    const createRetryOverlay = () => {
        removeRetryOverlay();

        const overlay = document.createElement("div");
        overlay.id = "checkpoint-retry-overlay";
        Object.assign(overlay.style, {
            position: "fixed",
            left: "0",
            top: "0",
            width: "100vw",
            height: "100vh",
            margin: "0",
            padding: "0",
            background: "#000",
            opacity: "1",
            zIndex: "2147483647",
            pointerEvents: "none",
            transition: "none"
        });

        document.body.appendChild(overlay);
        retryOverlay = overlay;
    };

    const revealRetryScene = () => {
        if (!retryOverlay) return;

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                if (!retryOverlay) return;

                retryOverlay.style.transition = "opacity 0.4s linear";
                retryOverlay.style.opacity = "0";

                const overlay = retryOverlay;
                window.setTimeout(() => {
                    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
                    if (retryOverlay === overlay) retryOverlay = null;
                }, 450);
            });
        });
    };

    // Main arena command-battle retry only: resume the existing event from
    // the second 60-frame wait, after the restored camera is revealed.
    // Leave the canonical event commands and captured audio unchanged.
    const apeRetryWaitMode = "mgsApeRetryReveal";
    let apeRetryInterpreter = null;

    function prepareApeCommandRetry() {
        apeRetryInterpreter = null;
        if (retryCheckpointId !== "ST1_ARENA_BATTLE" || $gameMap.mapId() !== 119) return false;
        const it = $gameMap._interpreter;
        if (!it || it._eventId !== 15 || !Array.isArray(it._list)) return false;
        const list = it._list;
        const i = it._index;
        const cp = list[i];
        if (cp?.code !== 357 || cp.parameters[0] !== "CheckpointSystem" ||
            cp.parameters[1] !== "setCheckpoint" ||
            cp.parameters[3]?.checkpointId !== "ST1_ARENA_BATTLE") return false;
        let resume = i + 1;
        while (list[resume]?.code === 657) resume++;
        const wait = list[resume];
        const bgm = list[resume + 1];
        if (wait?.code !== 230 || wait.parameters[0] !== 60 ||
            bgm?.code !== 241 || bgm.parameters[0]?.name !== "ST1_Arena_GiantApeBattle") return false;
        // Skip recapturing the checkpoint on retry. The saved interpreter
        // index still points at the checkpoint command when it was captured.
        it._index = resume;
        it._waitCount = 0;
        it.setWaitMode(apeRetryWaitMode);
        apeRetryInterpreter = it;
        return true;
    }

    const _apeRetryUpdateWaitMode = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode !== apeRetryWaitMode) return _apeRetryUpdateWaitMode.apply(this, arguments);
        if (this === apeRetryInterpreter && retryOverlay) return true;
        if (this === apeRetryInterpreter) apeRetryInterpreter = null;
        this._waitMode = "";
        return false;
    };

    const restoreRetryState = () => {
        if (!retrySnapshot) {
            console.warn("[CheckpointSystem] No retry snapshot exists.");
            return false;
        }

        if (
            pendingRequiredCheckpointId &&
            retryCheckpointId !== pendingRequiredCheckpointId
        ) {
            console.warn("[CheckpointSystem] Retry aborted: prepared checkpoint ID no longer matches.");
            clearPendingTitleRetry();
            return false;
        }

        const retrySwitchId = pendingRetrySwitchId;
        const mode = retryMode;
        const isPreparedTitleRetry =
            retrySwitchId > 0 ||
            !!pendingRequiredCheckpointId;

        apeRetryInterpreter = null;
        createRetryOverlay();

        const contents = cloneContents(retrySnapshot);
        // V8.13: only the matching battle retry can carry the per-save rescue
        // progression forward. Ordinary load/title/new game keep their own data.
        const rescueTroop = {
            ST1_ARENA_BATTLE:17, ST2_TORTURE_BATTLE:18,
            ST2_CEMETERY_BATTLE:19, ST2_DOCK_BATTLE:20,
            ST2_DOCK_KANONPAPA_BATTLE:21, ST3_MANSION_BOSS_BATTLE:22
        }[retryCheckpointId];
        const rescue = rescueTroop && $gameSystem?._mgsRescueV1?.[rescueTroop];
        if (contents.system && rescue && Number.isSafeInteger(rescue.losses) && rescue.losses > 0) {
            const saved = contents.system._mgsRescueV1;
            if (!saved || typeof saved !== "object" || Array.isArray(saved)) contents.system._mgsRescueV1 = {};
            contents.system._mgsRescueV1[rescueTroop] = {
                losses: Math.min(999, rescue.losses),
                reflected: rescueTroop === 22 && rescue.reflected === true
            };
        }
        DataManager.extractSaveContents(contents);

        // Title-retry is intentionally different from an ordinary retry:
        // the checkpoint may have been captured in the middle of Event 009 Page1.
        // We do NOT want that interpreter to continue or restart from Page1.
        // Clear it, then let #0175 select the dedicated retry autorun page.
        if (
            (mode === "beforeEvent" || isPreparedTitleRetry) &&
            $gameMap &&
            $gameMap._interpreter
        ) {
            $gameMap._interpreter.clear();
        }

        // Apply retry-only state AFTER extracting the snapshot, otherwise
        // DataManager.extractSaveContents() would overwrite it.
        if (retrySwitchId > 0 && $gameSwitches) {
            $gameSwitches.setValue(retrySwitchId, true);
        }

        if ($gameMap && $gameMap.requestRefresh) {
            $gameMap.requestRefresh();
        }

        if (!isPreparedTitleRetry && !retryRestoreCamera) {
            // Keep the legacy same-map transfer unless camera preservation was requested.
            // A same-map transfer re-centers the camera on the player and would
            // overwrite the display position restored from the checkpoint snapshot.
            $gamePlayer.reserveTransfer(
                $gameMap.mapId(),
                $gamePlayer.x,
                $gamePlayer.y,
                $gamePlayer.direction(),
                0
            );
        }

        // Prepared title retry intentionally returns to the restored map IN PLACE.
        // A same-map reserveTransfer here would reload the map and replay autorun
        // Page1 from its beginning, which is exactly what the arena retry must avoid.
        if (!isPreparedTitleRetry && mode === "normal") prepareApeCommandRetry();
        pendingRetryAudio = retryAudio ? {
            bgm: copyTrack(retryAudio.bgm),
            bgs: copyTrack(retryAudio.bgs)
        } : null;
        revealPending = true;
        clearPendingTitleRetry();
        SceneManager.goto(Scene_Map);
        return true;
    };

    PluginManager.registerCommand(pluginName, "setCheckpoint", args => {
        captureCurrentState(args && args.checkpointId, args && args.restoreCamera);
    });

    PluginManager.registerCommand(pluginName, "setCheckpointBeforeEvent", args => {
        captureBeforeEventState(args && args.checkpointId);
    });

    PluginManager.registerCommand(pluginName, "prepareTitleRetry", args => {
        prepareTitleRetry(
            Number(args && args.switchId || 0),
            args && args.checkpointId
        );
    });

    PluginManager.registerCommand(pluginName, "retry", restoreRetryState);

    const _setupNewGame = DataManager.setupNewGame;
    DataManager.setupNewGame = function() {
        _setupNewGame.call(this);
        captureCurrentState("");
        // At setupNewGame the title BGM may still be live and the first map
        // has not autoplayed yet. Keep the original state snapshot but take
        // its audio from the first actual map startup.
        retryAudio = null;
        captureInitialMapAudio = true;
    };

    const _loadGame = DataManager.loadGame;
    DataManager.loadGame = function(savefileId) {
        return _loadGame.call(this, savefileId).then(result => {
            // MZ loadGame resolves on success (including a zero result) and
            // rejects on failure. A false result from another plugin is failure.
            if (result !== false) {
                captureCurrentState("");
                // onAfterLoad has not necessarily replayed the saved tracks yet.
                // Use the loaded Game_System audio, not the live title music.
                const system = $gameSystem;
                if (system && system._bgmOnSave !== undefined &&
                        system._bgsOnSave !== undefined) {
                    retryAudio = {
                        bgm: copyTrack(system._bgmOnSave),
                        bgs: copyTrack(system._bgsOnSave)
                    };
                } else {
                    retryAudio = null;
                    captureInitialMapAudio = true;
                }
            }
            return result;
        });
    };

    const _Scene_Map_start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _Scene_Map_start.call(this);
        // Map startup/transfer autoplay and outgoing scene audio fades must
        // finish first. Restore once, before revealing the retry scene.
        if (pendingRetryAudio) {
            const audio = pendingRetryAudio;
            pendingRetryAudio = null;
            restoreAudio(audio);
        } else if (captureInitialMapAudio) {
            captureCheckpointAudio();
        }
        if (revealPending) {
            revealPending = false;
            revealRetryScene();
        }
    };

    const _titleStart = Scene_Title.prototype.start;
    Scene_Title.prototype.start = function() {
        const preserveThisTitle =
            preserveCheckpointOnNextTitle &&
            !!retrySnapshot &&
            (
                !pendingRequiredCheckpointId ||
                retryCheckpointId === pendingRequiredCheckpointId
            );

        if (preserveThisTitle) {
            preserveCheckpointOnNextTitle = false;
            revealPending = false;
            pendingRetryAudio = null;
            removeRetryOverlay();
        } else {
            clearRetrySession();
        }

        _titleStart.call(this);
    };


    // -------------------------------------------------------------------------
    // Game Over retry menu
    // -------------------------------------------------------------------------
    class Window_CheckpointGameoverCommand extends Window_Command {
        makeCommandList() {
            this.addCommand("リトライ", "retry", !!retrySnapshot);
            this.addCommand("タイトルへ", "title", true);
        }
    }

    const gameoverCommandRect = () => {
        // V86:
        // 高さはMZのWindow_Command側に計算させ、2項目が必ず完全表示される値を使う。
        // これによりスクロール矢印や2行目の枠欠けを防ぐ。
        const ww = 300;
        const wh = Window_CheckpointGameoverCommand.prototype.fittingHeight.call(
            Window_CheckpointGameoverCommand.prototype,
            2
        );
        // V89: 数学的中央から右へ5px（初期値）だけ光学補正し、
        // GAME OVER文字との見た目上の中心を合わせる。
        const wx = Math.floor((Graphics.boxWidth - ww) / 2) + gameoverCommandOffsetX;
        const wy = Math.floor(Graphics.boxHeight * 0.72 - wh / 2);
        return new Rectangle(wx, wy, ww, wh);
    };

    // V88: MZ標準では Scene_Gameover#create の時点で GAME OVER ME が即再生される。
    // ここではBGM/BGSだけ先に止め、現在鳴っているME（戦闘敗北ジングル等）は
    // 黒画面待機中だけ残す。GAME OVER ME は黒画面待機終了時に開始する。
    const _Scene_Gameover_playGameoverMusic = Scene_Gameover.prototype.playGameoverMusic;
    Scene_Gameover.prototype.playGameoverMusic = function() {
        AudioManager.stopBgm();
        AudioManager.stopBgs();
        this._checkpointGameoverMusicStarted = false;
    };

    const _Scene_Gameover_create = Scene_Gameover.prototype.create;
    Scene_Gameover.prototype.create = function() {
        _Scene_Gameover_create.call(this);

        // Scene_Gameover は標準ではウィンドウレイヤーを作らないため、
        // addWindow() の前に明示的に作成する。
        if (!this._windowLayer) {
            this.createWindowLayer();
        }

        this.createCheckpointRetryCommandWindow();
    };

    Scene_Gameover.prototype.createCheckpointRetryCommandWindow = function() {
        const rect = gameoverCommandRect();
        this._checkpointRetryCommandWindow = new Window_CheckpointGameoverCommand(rect);
        this._checkpointRetryCommandWindow.setHandler("retry", this.commandCheckpointRetry.bind(this));
        this._checkpointRetryCommandWindow.setHandler("title", this.commandCheckpointTitle.bind(this));
        this.addWindow(this._checkpointRetryCommandWindow);

        // V87: GAME OVER演出が完了するまでは、選択肢を見せず操作も受け付けない。
        this._checkpointRetryCommandWindow.deactivate();
        this._checkpointRetryCommandWindow.select(-1);
        this._checkpointRetryCommandWindow.opacity = 0;
        this._checkpointRetryCommandWindow.contentsOpacity = 0;
        this._checkpointRetryCommandWindow.visible = false;
    };

    const _Scene_Gameover_start = Scene_Gameover.prototype.start;
    Scene_Gameover.prototype.start = function() {
        _Scene_Gameover_start.call(this);

        this._checkpointGameoverPhase = "blackHold";
        this._checkpointGameoverTimer = gameoverBlackHoldFrames;
        this._checkpointGameoverCommandFadeElapsed = 0;

        // MZ標準の即時フェードインをいったん止め、黒画面から演出を開始する。
        this._fadeSign = 0;
        this._fadeDuration = 0;
        if (this._fadeSprite) {
            this._fadeSprite.opacity = 255;
        }

        if (gameoverBlackHoldFrames <= 0) {
            this.startCheckpointGameoverFadeIn();
        }
    };

    Scene_Gameover.prototype.startCheckpointGameoverMusic = function() {
        if (this._checkpointGameoverMusicStarted) {
            return;
        }

        this._checkpointGameoverMusicStarted = true;

        // 戦闘敗北MEなど、直前まで鳴っていたMEをここで明示的に終了してから
        // MZ標準のGAME OVER音へ切り替える。
        AudioManager.stopMe();
        _Scene_Gameover_playGameoverMusic.call(this);
    };

    Scene_Gameover.prototype.startCheckpointGameoverFadeIn = function() {
        this._checkpointGameoverPhase = "gameoverFade";

        // 黒画面待機が終わった瞬間に、死亡ジングルを整理してGAME OVER音を開始する。
        this.startCheckpointGameoverMusic();

        if (gameoverFadeInFrames <= 0) {
            this._fadeSign = 0;
            this._fadeDuration = 0;
            if (this._fadeSprite) {
                this._fadeSprite.opacity = 0;
            }
            this.startCheckpointGameoverHold();
            return;
        }

        this.startFadeIn(gameoverFadeInFrames, false);
    };

    Scene_Gameover.prototype.startCheckpointGameoverHold = function() {
        this._checkpointGameoverPhase = "gameoverHold";
        this._checkpointGameoverTimer = gameoverHoldFrames;

        if (gameoverHoldFrames <= 0) {
            this.startCheckpointGameoverCommandFade();
        }
    };

    Scene_Gameover.prototype.startCheckpointGameoverCommandFade = function() {
        const window = this._checkpointRetryCommandWindow;
        this._checkpointGameoverPhase = "commandFade";
        this._checkpointGameoverCommandFadeElapsed = 0;

        if (!window) {
            return;
        }

        window.visible = true;
        window.deactivate();
        window.select(-1);
        window.opacity = 0;
        window.contentsOpacity = 0;

        if (gameoverCommandFadeFrames <= 0) {
            window.opacity = 255;
            window.contentsOpacity = 255;
            this._checkpointGameoverPhase = "waitInputRelease";
        }
    };

    Scene_Gameover.prototype.finishCheckpointGameoverCommandFade = function() {
        const window = this._checkpointRetryCommandWindow;
        if (window) {
            window.opacity = 255;
            window.contentsOpacity = 255;
        }
        this._checkpointGameoverPhase = "waitInputRelease";
    };

    Scene_Gameover.prototype.activateCheckpointGameoverCommand = function() {
        const window = this._checkpointRetryCommandWindow;
        if (!window) {
            return;
        }

        window.select(retrySnapshot ? 0 : 1);
        window.activate();
        this._checkpointGameoverPhase = "ready";
    };

    Scene_Gameover.prototype.updateCheckpointGameoverSequence = function() {
        const phase = this._checkpointGameoverPhase;

        if (phase === "blackHold") {
            if (this._checkpointGameoverTimer > 0) {
                this._checkpointGameoverTimer--;
            }
            if (this._checkpointGameoverTimer <= 0) {
                this.startCheckpointGameoverFadeIn();
            }
            return;
        }

        if (phase === "gameoverFade") {
            if (this._fadeDuration <= 0) {
                this.startCheckpointGameoverHold();
            }
            return;
        }

        if (phase === "gameoverHold") {
            if (this._checkpointGameoverTimer > 0) {
                this._checkpointGameoverTimer--;
            }
            if (this._checkpointGameoverTimer <= 0) {
                this.startCheckpointGameoverCommandFade();
            }
            return;
        }

        if (phase === "commandFade") {
            const window = this._checkpointRetryCommandWindow;
            if (!window) {
                return;
            }

            this._checkpointGameoverCommandFadeElapsed++;
            const duration = Math.max(1, gameoverCommandFadeFrames);
            const rate = Math.min(1, this._checkpointGameoverCommandFadeElapsed / duration);
            const opacity = Math.round(255 * rate);
            window.opacity = opacity;
            window.contentsOpacity = opacity;

            if (rate >= 1) {
                this.finishCheckpointGameoverCommandFade();
            }
            return;
        }

        if (phase === "waitInputRelease") {
            // 死亡直前から決定キー／タップを押しっぱなしでも、
            // 選択肢表示直後に自動リトライされないよう、一度入力が離れるまで待つ。
            if (!Input.isPressed("ok") && !TouchInput.isPressed()) {
                this.activateCheckpointGameoverCommand();
            }
        }
    };

    Scene_Gameover.prototype.commandCheckpointRetry = function() {
        if (this._checkpointRetryCommandWindow) {
            this._checkpointRetryCommandWindow.deactivate();
        }
        restoreRetryState();
    };

    Scene_Gameover.prototype.commandCheckpointTitle = function() {
        if (this._checkpointRetryCommandWindow) {
            this._checkpointRetryCommandWindow.deactivate();
        }
        SceneManager.goto(Scene_Title);
    };

    // MZ標準の「決定キー/タップで即タイトルへ戻る」を止める。
    // 入力はGAME OVER演出完了後に有効化するコマンドウィンドウだけに任せる。
    Scene_Gameover.prototype.update = function() {
        Scene_Base.prototype.update.call(this);
        this.updateCheckpointGameoverSequence();
    };

    // Arena manual saves carry the original opening checkpoint separately.
    // The checkpoint itself never contains another durable checkpoint.
    const hasArenaRetry = () => {
        const it = retrySnapshot?.map?._interpreter;
        const cmd = it?._list?.[it._index];
        return !!(retrySnapshot && retryCheckpointId === "ST1_ARENA" &&
            retryMode === "normal" && retryRestoreCamera &&
            retrySnapshot.map.mapId() === 119 && !retrySnapshot.switches.value(39) &&
            it?._eventId === 9 && cmd?.code === 357 &&
            cmd.parameters[0] === "CheckpointSystem" &&
            cmd.parameters[1] === "setCheckpoint" &&
            cmd.parameters[3]?.checkpointId === "ST1_ARENA");
    };
    const exportArenaRetry = () => {
        if (!hasArenaRetry()) return null;
        return { json: JsonEx.stringify(retrySnapshot), audio: retryAudio };
    };
    const importArenaRetry = record => {
        try {
            if (!record || typeof record.json !== "string") return false;
            const c = JsonEx.parse(record.json);
            const it = c.map?._interpreter;
            const cmd = it?._list?.[it._index];
            if (!(c.system instanceof Game_System) || !(c.map instanceof Game_Map) ||
                !(c.player instanceof Game_Player) || !(c.party instanceof Game_Party) ||
                !(c.switches instanceof Game_Switches) || !(c.variables instanceof Game_Variables) ||
                c.map.mapId() !== 119 || c.switches.value(39) || c.switches.value(40) ||
                it?._eventId !== 9 || cmd?.code !== 357 ||
                cmd.parameters[0] !== "CheckpointSystem" ||
                cmd.parameters[1] !== "setCheckpoint" ||
                cmd.parameters[3]?.checkpointId !== "ST1_ARENA") return false;
            // A change of mode applies to future retries too. Do not undo the
            // selected difficulty or current save-slot ID on death.
            c.system._mgsDifficultyId = $gameSystem._mgsDifficultyId;
            c.system.setSavefileId($gameSystem.savefileId());
            delete c._mgsArenaMidV1;
            retrySnapshot = c;
            retryAudio = record.audio ? {
                bgm: copyTrack(record.audio.bgm), bgs: copyTrack(record.audio.bgs)
            } : null;
            captureInitialMapAudio = false;
            retryMode = "normal";
            retryCheckpointId = "ST1_ARENA";
            retryRestoreCamera = true;
            clearPendingTitleRetry();
            return true;
        } catch (error) {
            console.warn("[CheckpointSystem] Invalid arena retry record.", error);
            return false;
        }
    };

    window.CheckpointSystem = {
        hasArenaRetry,
        exportArenaRetry,
        importArenaRetry,
        setCheckpoint: checkpointId => captureCurrentState(checkpointId),
        setCheckpointBeforeEvent: checkpointId => captureBeforeEventState(checkpointId),
        prepareTitleRetry: (switchId, checkpointId) =>
            prepareTitleRetry(switchId, checkpointId),
        retry: restoreRetryState,
        hasCheckpoint: () => !!retrySnapshot,
        checkpointId: () => retryCheckpointId,
        isTitleRetryPending: () =>
            !!retrySnapshot &&
            (pendingRetrySwitchId > 0 || !!pendingRequiredCheckpointId)
    };
})();
