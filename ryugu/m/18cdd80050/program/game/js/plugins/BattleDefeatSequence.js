/*:
 * @target MZ
 * @plugindesc v1.3 戦闘全滅時専用の敗北ME・上部メッセージ・暗転・GAME OVER時間制御
 * @author OpenAI
 * @orderAfter PANDA_BattleEndEffect
 * @orderAfter CheckpointSystem
 *
 * @help
 * BattleDefeatSequence.js
 *
 * 【目的】
 * パーティ全滅によって通常のGAME OVERへ進む戦闘だけ、専用演出を行います。
 * 「敗北可能」（負けてもイベントが続く戦闘）・戦闘テスト・戦闘以外の
 * GAME OVERには適用しません。
 *
 * 【処理の分担】
 * このプラグイン：戦闘敗北ME、上部メッセージ、戦闘画面暗転、
 *                 戦闘敗北時だけのGAME OVER表示タイミング。
 * CheckpointSystem.js：リトライ/タイトルへ画面・チェックポイント復帰。
 * PANDA_BattleEndEffect.js：既存の勝敗スイッチ等の終了処理。
 *
 * 【重要】
 * CheckpointSystem.js v8.11 および PANDA_BattleEndEffect.js を
 * 変更しないためのアドオンです。両プラグインの「下」に登録してください。
 * v8.11 の Scene_Gameover 演出メソッドを使用するため、別版では再検証が必要です。
 * v1.1：MZ標準の _fadeOpacity + ColorFilter でGAME OVERをフェード表示。
 * v1.3：リトライ時のBGM/BGS復元はCheckpointSystem v8.11に一元化。
 *
 * 【表示】
 * 0.0秒：画面上部に「全滅した…」を表示し、ME_Gameoverを1回再生。
 * 2.8～4.6秒：戦闘画面とメッセージを一緒に暗転。
 * 5.7～7.8秒：既存GAME OVER画面のフェードイン。
 * 8.4秒：既存の「リトライ／タイトルへ」を表示・操作解禁。
 * 8.4秒以降もMEは自然終了まで継続。選択時にMEを停止します。
 *
 * 各時間は「ME再生開始からの経過秒数」です。
 * 5項目の時間は 昇順 (①<=②<=③<=④<=⑤) に指定してください。
 * 不正な順序が入力された場合は、前段階より早くならない値へ補正します。
 *
 * 追加設定は各戦闘の敵グループイベントには不要です。
 * ME_Gameover.ogg を audio/me/ に配置してください。
 *
 * 【テスト上の注意】
 * リトライはCheckpointSystemに設定した最新チェックポイントへ戻ります。
 * リトライ選択肢に既存の「押しっぱなし誤決定防止」を引き継ぎます。
 *
 * @param DefeatMeName
 * @text 敗北MEファイル名
 * @type file
 * @dir audio/me/
 * @default ME_Gameover
 * @desc 拡張子なしのME名。戦闘敗北時に一度だけ再生します。
 *
 * @param DefeatMeVolume
 * @text 敗北ME音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param FadeStartSec
 * @text ① 暗転開始（秒）
 * @type number
 * @decimals 2
 * @min 0
 * @default 2.8
 *
 * @param FadeEndSec
 * @text ② 暗転完了（秒）
 * @type number
 * @decimals 2
 * @min 0
 * @default 4.6
 *
 * @param GameoverFadeStartSec
 * @text ③ GAME OVERフェードイン開始（秒）
 * @type number
 * @decimals 2
 * @min 0
 * @default 5.7
 *
 * @param GameoverFadeEndSec
 * @text ④ GAME OVER完全表示（秒）
 * @type number
 * @decimals 2
 * @min 0
 * @default 7.8
 *
 * @param RetryOpenSec
 * @text ⑤ リトライ表示・操作解禁（秒）
 * @type number
 * @decimals 2
 * @min 0
 * @default 8.4
 */

(() => {
    "use strict";

    const PLUGIN = "BattleDefeatSequence";
    const params = PluginManager.parameters(PLUGIN);
    const numberParam = (key, fallback) => {
        const n = Number(params[key]);
        return Number.isFinite(n) && n >= 0 ? n : fallback;
    };
    const rawTimes = [
        numberParam("FadeStartSec", 2.8),
        numberParam("FadeEndSec", 4.6),
        numberParam("GameoverFadeStartSec", 5.7),
        numberParam("GameoverFadeEndSec", 7.8),
        numberParam("RetryOpenSec", 8.4)
    ];
    const times = rawTimes.map((v, i) => i ? Math.max(v, rawTimes.slice(0, i).reduce((a, b) => Math.max(a, b), 0)) : v);
    if (times.some((v, i) => v !== rawTimes[i])) {
        console.warn(`[${PLUGIN}] 時間設定の順序が逆転しているため、昇順へ補正しました。`, times);
    }

    const config = {
        me: String(params.DefeatMeName || "ME_Gameover").trim().replace(/\.(ogg|m4a)$/i, ""),
        volume: Math.max(0, Math.min(100, numberParam("DefeatMeVolume", 90))),
        fadeStart: times[0],
        fadeEnd: times[1],
        gameoverStart: times[2],
        gameoverEnd: times[3],
        retryOpen: times[4]
    };

    // A clock that stays aligned to a playing audio file even if a rendered frame is late.
    const nowMs = () => (typeof performance !== "undefined" && performance.now)
        ? performance.now() : Date.now();
    const elapsedSec = () => (state && state.startMs !== null)
        ? Math.max(0, (nowMs() - state.startMs) / 1000) : 0;
    const fraction = (now, start, end) => end <= start
        ? (now >= end ? 1 : 0)
        : Math.max(0, Math.min(1, (now - start) / (end - start)));

    let state = null; // { phase: "battle" | "gameover", startMs, requestedMs }

    function battleDefeatEligible(bm) {
        return !!($gameParty && $gameParty.isAllDead && $gameParty.isAllDead()) &&
            !bm._canLose &&
            !(bm.isBattleTest && bm.isBattleTest());
    }

    // Preserve PANDA's wrapper (switch changes) and the engine's defeat flow.
    const _processDefeat = BattleManager.processDefeat;
    BattleManager.processDefeat = function() {
        const eligible = battleDefeatEligible(this);
        if (eligible && !state) {
            state = { phase: "battle", startMs: null, requestedMs: null };
        }
        _processDefeat.apply(this, arguments);
    };

    // Suppress ONLY the ordinary defeat message for the special sequence.
    // The special upper window does not require a button press and cannot be skipped.
    const _displayDefeatMessage = BattleManager.displayDefeatMessage;
    BattleManager.displayDefeatMessage = function() {
        if (state && state.phase === "battle") return;
        return _displayDefeatMessage.apply(this, arguments);
    };

    // Start our own ME at exactly the timeline origin. Do not change the system
    // defeat ME used by battles that allow loss and continue the event.
    const _playDefeatMe = BattleManager.playDefeatMe;
    BattleManager.playDefeatMe = function() {
        if (state && state.phase === "battle") {
            state.requestedMs = nowMs();
            AudioManager.playMe({
                name: config.me,
                volume: config.volume,
                pitch: 100,
                pan: 0
            });

            // MZ WebAudio.play() queues playback while decoding an unloaded ME.
            // Anchor 0.0 sec to actual buffer readiness, not to the request;
            // the engine's own playback-on-load listener was registered first.
            const buffer = AudioManager._meBuffer;
            if (buffer && typeof buffer.isReady === "function" &&
                    !buffer.isReady() && typeof buffer.addLoadListener === "function") {
                const activeState = state;
                buffer.addLoadListener(() => {
                    if (state === activeState && state.startMs === null) {
                        state.startMs = nowMs();
                    }
                });
            } else {
                state.startMs = nowMs();
            }
            return;
        }
        return _playDefeatMe.apply(this, arguments);
    };

    // Do not let BattleManager send us to Scene_Gameover before our darkening
    // of the still-visible battle scene has completed.
    const _updateBattleEnd = BattleManager.updateBattleEnd;
    BattleManager.updateBattleEnd = function() {
        if (state && state.phase === "battle") return;
        return _updateBattleEnd.apply(this, arguments);
    };

    // An independent, ordinary window avoids the engine's defeat-message
    // "advance" interaction and preserves a view of the battle beneath it.
    function makeDefeatWindow() {
        const rect = new Rectangle(0, 0, Graphics.boxWidth, 84);
        const win = new Window_Base(rect);
        win.drawText("全滅した…", 0, 0, win.innerWidth, "left");
        return win;
    }

    const _Scene_Battle_update = Scene_Battle.prototype.update;
    Scene_Battle.prototype.update = function() {
        _Scene_Battle_update.apply(this, arguments);
        if (!state || state.phase !== "battle") return;

        // The upper message appears when the ME actually begins, even on the
        // first attempt when decoding the sound takes extra time.
        if (state.startMs === null) {
            const buffer = AudioManager._meBuffer;
            const failed = buffer && typeof buffer.isError === "function" && buffer.isError();
            const timedOut = state.requestedMs !== null && nowMs() - state.requestedMs > 5000;
            if (!failed && !timedOut) return;
            console.warn(`[${PLUGIN}] MEを再生できなかったため、演出のタイマーを開始します。`);
            state.startMs = nowMs();
        }

        if (!this._battleDefeatMessageWindow) {
            this._battleDefeatMessageWindow = makeDefeatWindow();
            this.addWindow(this._battleDefeatMessageWindow);
        }
        if (!this._battleDefeatBlackSprite) {
            const bitmap = new Bitmap(Graphics.boxWidth, Graphics.boxHeight);
            bitmap.fillAll("#000000");
            const overlay = new Sprite(bitmap);
            overlay.x = 0;
            overlay.y = 0;
            overlay.opacity = 0;
            this.addChild(overlay); // over the text as well as the battle scene
            this._battleDefeatBlackSprite = overlay;
        }

        const t = elapsedSec();
        this._battleDefeatBlackSprite.opacity = Math.round(
            255 * fraction(t, config.fadeStart, config.fadeEnd)
        );

        if (t >= config.fadeEnd) {
            // PANDA の「敗北時にマップ復帰でフェード」予約が残ると、
            // チェックポイント復帰後のマップが意図せず暗転する場合がある。
            // この敗北では既に専用の暗転が完了しているため、予約だけ解除する。
            if (typeof BattleManager.resetFadeOut === "function") {
                BattleManager.resetFadeOut();
            }
            state.phase = "gameover";
            BattleManager._phase = null;
            SceneManager.goto(Scene_Gameover);
        }
    };

    // MZ's Scene_Battle.terminate() unconditionally calls AudioManager.stopMe().
    // This runs when SceneManager changes from battle to GAME OVER (after the
    // battle scene's exit fade), truncating our ~20s defeat cue prematurely.
    // During this ONE battle->gameover termination, suppress ONLY stopMe.
    // Preserve the engine's remaining termination (party/troop cleanup etc.),
    // and restore stopMe synchronously even when another plugin throws.
    const _Scene_Battle_terminate = Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate = function() {
        if (!(state && state.phase === "gameover") ||
                !SceneManager.isNextScene ||
                !SceneManager.isNextScene(Scene_Gameover)) {
            return _Scene_Battle_terminate.apply(this, arguments);
        }
        const originalStopMe = AudioManager.stopMe;
        AudioManager.stopMe = function() {};
        try {
            return _Scene_Battle_terminate.apply(this, arguments);
        } finally {
            AudioManager.stopMe = originalStopMe;
        }
    };

    // CheckpointSystem v8.10 installs its own staged presentation on Gameover.
    // For the current battle defeat ONLY, bypass that staged clock and use the
    // five user-set absolute timestamps. All non-battle Gameovers use v8.10 unchanged.
    const _Scene_Gameover_start = Scene_Gameover.prototype.start;
    Scene_Gameover.prototype.start = function() {
        _Scene_Gameover_start.apply(this, arguments);
        if (!state || state.phase !== "gameover") return;

        this._checkpointGameoverPhase = "battleDefeatCustom";
        this._fadeSign = 0;
        this._fadeDuration = 0;
        // MZ's screen fade is a Scene_Base color filter, NOT _fadeSprite.
        // CheckpointSystem v8.10 stops its normal fade clock above; establish
        // the initial solid-black filter state for this battle-only sequence.
        this._fadeOpacity = 255;
        this._fadeWhite = false;
        this.updateColorFilter();

        const window = this._checkpointRetryCommandWindow;
        if (window) {
            window.deactivate();
            window.select(-1);
            window.visible = false;
            window.opacity = 0;
            window.contentsOpacity = 0;
        }
    };

    // v8.10 starts a *different* GAME OVER ME on fade-in. Keep the original
    // defeat ME playing instead, including during the selectable retry screen.
    const _startCheckpointGameoverMusic = Scene_Gameover.prototype.startCheckpointGameoverMusic;
    Scene_Gameover.prototype.startCheckpointGameoverMusic = function() {
        if (state && state.phase === "gameover") {
            this._checkpointGameoverMusicStarted = true;
            return;
        }
        return _startCheckpointGameoverMusic.apply(this, arguments);
    };

    const _startCheckpointGameoverFadeIn = Scene_Gameover.prototype.startCheckpointGameoverFadeIn;
    Scene_Gameover.prototype.startCheckpointGameoverFadeIn = function() {
        // The existing v8.10 setup may call this immediately when its own
        // black hold is 0. We always use our independent absolute clock.
        if (state && state.phase === "gameover") return;
        return _startCheckpointGameoverFadeIn.apply(this, arguments);
    };

    const _updateCheckpointGameoverSequence = Scene_Gameover.prototype.updateCheckpointGameoverSequence;
    Scene_Gameover.prototype.updateCheckpointGameoverSequence = function() {
        if (!state || state.phase !== "gameover") {
            return _updateCheckpointGameoverSequence.apply(this, arguments);
        }

        const t = elapsedSec();
        const reveal = fraction(t, config.gameoverStart, config.gameoverEnd);
        this._fadeSign = 0;
        this._fadeDuration = 0;
        // Use the actual MZ Scene_Base fade channel.  Setting the deprecated
        // _fadeSprite field leaves the MZ ColorFilter fully black forever.
        this._fadeOpacity = Math.round(255 * (1 - reveal));
        this.updateColorFilter();

        const window = this._checkpointRetryCommandWindow;
        if (!window) return;
        if (t < config.retryOpen) {
            window.visible = false;
            window.deactivate();
            return;
        }
        if (this._checkpointGameoverPhase === "battleDefeatCustom") {
            window.visible = true;
            window.opacity = 255;
            window.contentsOpacity = 255;
            this._checkpointGameoverPhase = "waitInputReleaseBattle";
        }
        if (this._checkpointGameoverPhase === "waitInputReleaseBattle") {
            // Do not accidentally select Retry from a held attack/OK input.
            if (!Input.isPressed("ok") && !TouchInput.isPressed()) {
                this.activateCheckpointGameoverCommand(); // v8.10 choice + handlers
                this._checkpointGameoverPhase = "readyBattle";
            }
        }
    };

    function finishBattleDefeatSound() {
        if (!state) return;
        state = null;
        AudioManager.stopMe();
        AudioManager.stopBgm(); // stopMe may resume a previously suspended BGM
    }

    const _commandCheckpointRetry = Scene_Gameover.prototype.commandCheckpointRetry;
    Scene_Gameover.prototype.commandCheckpointRetry = function() {
        // Audio restoration belongs exclusively to CheckpointSystem v8.11.
        finishBattleDefeatSound();
        return _commandCheckpointRetry.apply(this, arguments);
    };

    const _commandCheckpointTitle = Scene_Gameover.prototype.commandCheckpointTitle;
    Scene_Gameover.prototype.commandCheckpointTitle = function() {
        finishBattleDefeatSound();
        return _commandCheckpointTitle.apply(this, arguments);
    };

    // Defensive reset for an abnormal transition (e.g. another plugin forces
    // Scene_Map or Scene_Title before the loss sequence completes).
    const _Scene_Title_start = Scene_Title.prototype.start;
    Scene_Title.prototype.start = function() {
        if (state) finishBattleDefeatSound();
        return _Scene_Title_start.apply(this, arguments);
    };
})();
