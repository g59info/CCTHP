/*:
 * @target MZ
 * @plugindesc v1.1 登録ME再生中のメッセージ送りを禁止し、▼も非表示にします。
 * @author ChatGPT
 *
 * @param TargetME
 * @text ページ送りを禁止するME
 * @type file[]
 * @dir audio/me
 * @default []
 * @desc 対象のMEファイルを選択してください（複数登録可・拡張子不要）。
 *
 * @help
 * ■ 機能
 * プラグインパラメータに登録したMEが再生されている間は、
 * 「文章の表示」の決定・キャンセル・クリック／タップによる
 * メッセージ送りを禁止します。
 *
 * MEが再生を終えるか停止された後は、手動で先へ進めます。
 * 再生中に押しっぱなしにしていたボタンで勝手に送られないよう、
 * 対象MEと重なったメッセージでは、新しく押した入力だけを受け付けます。
 * メッセージを自動で閉じることはありません。
 * 送り禁止中はウィンドウ下部の▼（入力待ちマーク）を非表示にし、
 * ME終了後はMZ標準の表示状態に戻します。
 *
 * ■ 設定
 * 1. このファイルを js/plugins/ に置きます。
 * 2. プラグイン管理で ON にします。
 * 3. 「ページ送りを禁止するME」で audio/me/ 内のMEを選びます。
 * 4. 既存イベントは「MEの演奏」→「文章の表示」のままで使えます。
 *    ウェイトやプラグインコマンドの追加は不要です。
 *
 * ■ 対象外・注意
 * ・未登録のME、SE、BGM、通常の文章には影響しません。
 * ・文章中の制御文字 \^（入力待ちを省略）は使わないでください。
 *   このプラグインが制御するのは「文章の表示」の通常入力です。
 * ・選択肢など、別の入力ウィンドウの操作は制御しません。
 * ・MEの実際の再生状態で判定し、固定ウェイトは使用しません。
 * ・大猿などのマップイベント・敵AIは一時停止しません。
 *
 * ■ 導入・併用
 * ほかのメッセージ改変プラグインがある場合は、
 * このプラグインをその下側に配置して動作を確認してください。
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "ME_MessageAdvanceLock";
    const params = PluginManager.parameters(PLUGIN_NAME);
    let names;
    try {
        const parsed = JSON.parse(params.TargetME || "[]");
        names = Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.warn(`[${PLUGIN_NAME}] MEの設定値を読み取れませんでした。`, e);
        names = [];
    }
    const targetNames = new Set(names.map(name => String(name).trim()).filter(Boolean));

    // 今回「MEの演奏」で再生された音声バッファそのものを追跡。
    // 異なるMEへの切り替え・手動停止・自然終了時にロックを残さない。
    let watchedBuffer = null;
    const _AudioManager_playMe = AudioManager.playMe;
    AudioManager.playMe = function(me) {
        const result = _AudioManager_playMe.apply(this, arguments);
        watchedBuffer =
            me && targetNames.has(me.name) ? (this._meBuffer || null) : null;
        return result;
    };

    function targetMeActive() {
        const buffer = AudioManager._meBuffer;
        if (!watchedBuffer || buffer !== watchedBuffer) return false;

        if (typeof buffer.isPlaying === "function" && buffer.isPlaying()) {
            return true;
        }

        // 再生開始直後の読込中も、ボタンで閉じられないようにする。
        if (
            typeof buffer.isReady === "function" &&
            !buffer.isReady() &&
            !(typeof buffer.isError === "function" && buffer.isError())
        ) {
            return true;
        }
        return false;
    }

    const _Window_Message_startMessage = Window_Message.prototype.startMessage;
    Window_Message.prototype.startMessage = function() {
        // 新しい文章に移った時点で、前の文章の入力制限を引き継がない。
        this._mePageLockHadTarget = targetMeActive();
        return _Window_Message_startMessage.apply(this, arguments);
    };

    const _Window_Message_update = Window_Message.prototype.update;
    Window_Message.prototype.update = function() {
        // MEが文章の途中から始まっても、その文章での長押し送りを防ぐ。
        if (this._textState && targetMeActive()) {
            this._mePageLockHadTarget = true;
        }
        return _Window_Message_update.apply(this, arguments);
    };

    const _Window_Message_isTriggered = Window_Message.prototype.isTriggered;
    Window_Message.prototype.isTriggered = function() {
        if (targetMeActive()) {
            this._mePageLockHadTarget = true;
            return false;
        }

        if (this._mePageLockHadTarget) {
            // 再生中からの押しっぱなしは送らず、終了後の「新しい入力」だけ許可。
            return Input.isTriggered("ok") ||
                Input.isTriggered("cancel") ||
                TouchInput.isTriggered();
        }

        return _Window_Message_isTriggered.apply(this, arguments);
    };

    // MZ標準の▼（入力待ちマーク）は _pauseSignSprite。
    // 毎フレーム行われる標準の表示更新を先に実行し、
    // 登録ME再生中の時だけ、このメッセージウィンドウのマークを隠す。
    // 再生終了時には標準処理が自動で visible を戻す。
    const _Window_Message_updatePauseSign = Window_Message.prototype._updatePauseSign;
    Window_Message.prototype._updatePauseSign = function() {
        _Window_Message_updatePauseSign.apply(this, arguments);
        if (targetMeActive() && this._pauseSignSprite) {
            this._pauseSignSprite.visible = false;
        }
    };

    const _Window_Message_terminateMessage = Window_Message.prototype.terminateMessage;
    Window_Message.prototype.terminateMessage = function() {
        const result = _Window_Message_terminateMessage.apply(this, arguments);
        this._mePageLockHadTarget = false;
        return result;
    };
})();
