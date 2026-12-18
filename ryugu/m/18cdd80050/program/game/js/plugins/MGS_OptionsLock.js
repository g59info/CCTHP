/*:
 * @target MZ
 * @plugindesc V02 常時ダッシュ・コマンド記憶・タッチUIをOFF固定し、標準ダッシュも禁止します。
 * @author ChatGPT
 * @help
 * PC・スマホ共通。
 * 常時ダッシュ、コマンド記憶、タッチUIを常にOFFとして扱います。
 * 以前の設定データがONでも適用されません。
 * オプションから該当3項目だけを削除し、音量設定は維持します。
 * 標準ダッシュをすべての入力機器で禁止します。
 * 通常の移動速度、イベントによる移動速度変更、入力処理は変更しません。
 * 配置：プラグイン管理の一番下に追加してON。パラメータなし。
 */
(() => {
    'use strict';
    const locked = new Set(['alwaysDash', 'commandRemember', 'touchUI']);

    // MZ uses these properties both when loading/saving config and at runtime.
    // Ignore writes (including old saved true flags) without changing the
    // rest of ConfigManager's asynchronous loading and saving behavior.
    for (const key of locked) {
        Object.defineProperty(ConfigManager, key, {
            configurable: true,
            enumerable: true,
            get() { return false; },
            set(_value) { /* Always OFF. */ }
        });
    }

    // Disable native player dash at its source, including gamepad Shift
    // and destination-based auto-dash. Do not change event move speeds.
    Game_Player.prototype.updateDashing = function() {
        this._dashing = false;
    };

    // Preserve all other option commands, including additional custom ones.
    const originalMakeCommandList = Window_Options.prototype.makeCommandList;
    Window_Options.prototype.makeCommandList = function() {
        originalMakeCommandList.apply(this, arguments);
        this._list = this._list.filter(command => !locked.has(command.symbol));
    };

    // MZ 1.10.0 reserves seven rows by default. Remove the three unused rows.
    const originalMaxCommands = Scene_Options.prototype.maxCommands;
    Scene_Options.prototype.maxCommands = function() {
        return Math.max(1, originalMaxCommands.apply(this, arguments) - locked.size);
    };
})();
