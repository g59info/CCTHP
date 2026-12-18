/*:
 * @target MZ
 * @plugindesc v2.0 3命令セット専用BGMクロスフェード（設定項目なし）
 * @author OpenAI
 *
 * @help
 * 【使用方法】同じイベントの実行内容に、次の3命令を連続して配置します。
 *   ① ◆プラグインコマンド：BGM_Crossfade / BGMクロスフェード
 *   ② ◆BGMのフェードアウト：5秒
 *   ③ ◆BGMの演奏：次の曲（音量・ピッチ・位相はここで設定）
 *
 * ①実行時に、同じ階層の②③が直後にあるかを確認します。
 * 正しければ①の時点で2曲のクロスフェードを開始し、②③を
 * 今回の1セットとして処理します。②③を再実行して曲を頭出ししません。
 * セリフやウェイトは、③より後ろに配置してください。
 *
 * 【実行ルール】
 * ・①②③が連続し、旧BGMが再生中で、新旧の曲名が異なり、
 *   フェード時間が0秒より長い場合にクロスフェードします。
 * ・①②③の間にウェイト、注釈、セリフ、分岐などがあれば無効です。
 * ・無効な場合は①だけが何もせず、②③はMZ標準のまま実行されます。
 * ・プラグインコマンドは毎回必要です。次のBGMに効力を持ち越しません。
 * ・旧BGMは②の秒数でフェードアウトし、新BGMも同時間でフェードイン。
 * ・新BGMの音量・ピッチ・位相は③の値を使用します。
 * ・新BGMは冒頭からループ再生します。クロスフェード中もイベントは進行。
 * ・フェードが終われば旧BGMを解放し、新BGMだけが通常のBGMとして残ります。
 * ・再生中のMEがある場合や旧BGMがない場合は通常処理へ戻します。
 * ・途中で通常のBGM演奏／停止／フェードアウト／ME再生があれば、
 *   フェード中の旧BGMを直ちに解放します。
 * ・タイトル／ゲームオーバーへの画面切替でも旧BGMを解放します。
 * ・BGS・SE・通常のBGMイベント（プラグインコマンドなし）は変更しません。
 *
 * 【注意】
 * 「3命令セット」が成立した場合、②③はプラグインが代行するため、
 * イベントインタプリタ上では②③の標準処理をスキップします。
 * BGMを独自制御する他のプラグインとの併用は実機確認してください。
 *
 * @command crossfadeNext
 * @text BGMクロスフェード
 * @desc 直後の「BGMのフェードアウト」→「BGMの演奏」を一度だけクロスフェード化します。
 */

(() => {
    "use strict";

    const pluginName = "BGM_Crossfade";
    let active = null; // Only the fading-out buffer; the new BGM belongs to MZ.

    function audioTime() {
        if (typeof WebAudio !== "undefined" && typeof WebAudio._currentTime === "function") {
            const t = WebAudio._currentTime();
            if (Number.isFinite(t)) return t;
        }
        return performance.now() / 1000;
    }

    function dispose(buffer) {
        if (!buffer) return;
        if (typeof buffer.destroy === "function") buffer.destroy();
        else if (typeof buffer.stop === "function") buffer.stop();
    }

    function clearOldBgm() {
        if (!active) return;
        const old = active.oldBuffer;
        active = null;
        dispose(old);
    }

    function updateOldBgm() {
        if (active && audioTime() >= active.end + 0.05) {
            clearOldBgm();
        }
    }

    // MZ only manages one BGM buffer. The detached old buffer must be disposed
    // when another command takes over, including during a fade still in progress.
    const _playBgm = AudioManager.playBgm;
    AudioManager.playBgm = function() {
        clearOldBgm();
        return _playBgm.apply(this, arguments);
    };

    const _stopBgm = AudioManager.stopBgm;
    AudioManager.stopBgm = function() {
        clearOldBgm();
        return _stopBgm.apply(this, arguments);
    };

    const _fadeOutBgm = AudioManager.fadeOutBgm;
    AudioManager.fadeOutBgm = function() {
        clearOldBgm();
        return _fadeOutBgm.apply(this, arguments);
    };

    const _playMe = AudioManager.playMe;
    AudioManager.playMe = function() {
        clearOldBgm();
        return _playMe.apply(this, arguments);
    };

    // This check is local to the command. There is no persistent armed state.
    function readThreeCommands(interpreter) {
        const list = interpreter && interpreter._list;
        const index = interpreter && interpreter._index;
        if (!Array.isArray(list) || !Number.isInteger(index)) return null;

        const first = list[index];
        const second = list[index + 1];
        const third = list[index + 2];
        if (!first || !second || !third) return null;
        if (first.code !== 357 || !Array.isArray(first.parameters) ||
            first.parameters[0] !== pluginName || first.parameters[1] !== "crossfadeNext") {
            return null;
        }
        if (second.code !== 242 || third.code !== 241 ||
            first.indent !== second.indent || first.indent !== third.indent) {
            return null;
        }

        const duration = Number(second.parameters && second.parameters[0]);
        const bgm = third.parameters && third.parameters[0];
        if (!Number.isFinite(duration) || duration <= 0 ||
            !bgm || typeof bgm.name !== "string" || !bgm.name) {
            return null;
        }
        if (![bgm.volume, bgm.pitch, bgm.pan].every(Number.isFinite)) {
            return null;
        }
        return {
            duration,
            bgm: { name: bgm.name, volume: bgm.volume, pitch: bgm.pitch, pan: bgm.pan }
        };
    }

    PluginManager.registerCommand(pluginName, "crossfadeNext", function() {
        updateOldBgm();
        const spec = readThreeCommands(this);
        if (!spec) return;

        const oldBuffer = AudioManager._bgmBuffer;
        const oldBgm = AudioManager._currentBgm;
        if (!oldBuffer || !oldBgm || !oldBgm.name || AudioManager._meBuffer ||
            oldBgm.name === spec.bgm.name) {
            return;
        }

        // Only after validation do we interfere with MZ's BGM ownership.
        // Do not dispose the old track while standard playBgm replaces _bgmBuffer.
        clearOldBgm();
        AudioManager._bgmBuffer = null;
        AudioManager._currentBgm = null;
        try {
            AudioManager.playBgm(spec.bgm, 0);
            if (!AudioManager._bgmBuffer || !AudioManager._currentBgm) {
                throw new Error("New BGM buffer could not be created");
            }
            AudioManager.fadeInBgm(spec.duration);
            oldBuffer.fadeOut(spec.duration);
            active = { oldBuffer, end: audioTime() + spec.duration };

            // executeCommand() increases _index by one after this plugin command.
            // Advancing by two more consumes exactly the immediately following
            // fade-out and play-BGM commands. They must not restart the new song.
            this._index += 2;
        } catch (error) {
            // If starting the new track fails, leave the ②③ native commands
            // intact so the interpreter can handle them normally.
            try {
                if (AudioManager._bgmBuffer && AudioManager._bgmBuffer !== oldBuffer) {
                    AudioManager.stopBgm();
                }
            } finally {
                AudioManager._bgmBuffer = oldBuffer;
                AudioManager._currentBgm = oldBgm;
                clearOldBgm();
            }
            console.error("[BGM_Crossfade] Crossfade could not start:", error);
        }
    });

    const _updateMain = SceneManager.updateMain;
    SceneManager.updateMain = function() {
        const result = _updateMain.apply(this, arguments);
        updateOldBgm();
        return result;
    };

    const _goto = SceneManager.goto;
    SceneManager.goto = function(sceneClass) {
        if ((typeof Scene_Title !== "undefined" && sceneClass === Scene_Title) ||
            (typeof Scene_Gameover !== "undefined" && sceneClass === Scene_Gameover)) {
            clearOldBgm();
        }
        return _goto.apply(this, arguments);
    };
})();
