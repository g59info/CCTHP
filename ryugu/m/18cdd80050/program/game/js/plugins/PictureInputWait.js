/*:
 * @target MZ
 * @plugindesc v3.0 ピクチャ閲覧用：次の決定入力/タップを安全に待機
 * @author OpenAI
 *
 * @command waitForInput
 * @text ピクチャ入力待ち
 * @desc 現在の入力を一度離し、次の決定入力/タップを押して離すまでイベントを待機します。
 *
 * @help
 * 使用例：
 * ◆ピクチャの表示
 * ◆プラグインコマンド：ピクチャ入力待ち
 * ◆ピクチャの消去
 *
 * 対応：
 * ・Enter / Z / Space / ゲームパッド決定（MZの "ok"）
 * ・マウス左クリック / 画面タップ
 *
 * v3.0:
 * ・決定入力で閉じた直後、同じ入力がマップイベントを再起動して
 *   ピクチャが再表示される現象を防止。
 * ・「押した瞬間」では待機解除せず、「押してから離した後」に
 *   イベント処理を再開する方式へ変更。
 */

(() => {
    "use strict";

    const waitModeName = "pictureInputWait";

    const currentScript = document.currentScript;
    const detectedPluginName = currentScript
        ? decodeURIComponent(currentScript.src).split("/").pop().replace(/\.js$/i, "")
        : "PictureInputWait";

    const pluginNames = [...new Set([
        detectedPluginName,
        "PictureInputWait",
        "V01_PictureInputWait",
        "V02_PictureInputWait",
        "V03_PictureInputWait"
    ])];

    const commandHandler = function() {
        // 0: 開始時の入力が離れるのを待つ
        // 1: 次の入力を待つ
        // 2: 閉じるために押された入力が離れるのを待つ
        this._pictureInputWaitPhase = 0;
        this.setWaitMode(waitModeName);
    };

    for (const name of pluginNames) {
        PluginManager.registerCommand(name, "waitForInput", commandHandler);
    }

    const _updateWaitMode = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === waitModeName) {
            const okPressed = Input.isPressed("ok");
            const touchPressed = TouchInput.isPressed();
            const anyPressed = okPressed || touchPressed;

            switch (this._pictureInputWaitPhase) {
                case 0:
                    // イベントを開いた入力の持ち越しを捨てる
                    if (!anyPressed) {
                        this._pictureInputWaitPhase = 1;
                    }
                    return true;

                case 1:
                    // 次の「新しい」入力を待つ
                    if (Input.isTriggered("ok") || TouchInput.isTriggered()) {
                        this._pictureInputWaitPhase = 2;
                    }
                    return true;

                case 2:
                    // 閉じる入力を完全に離してからイベントを再開
                    if (!anyPressed) {
                        this._pictureInputWaitPhase = 0;
                        this._waitMode = "";
                        return false;
                    }
                    return true;
            }

            return true;
        }

        return _updateWaitMode.call(this);
    };
})();
