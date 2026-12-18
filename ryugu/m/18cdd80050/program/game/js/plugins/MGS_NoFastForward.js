/*:
 * @target MZ
 * @plugindesc v1.0 決定入力などによる文章・マップイベント・戦闘ログの早送りを禁止します。
 * @author ChatGPT
 * @help
 * PC・スマホ共通。プレイヤー入力による標準の早送りだけを無効化します。
 * ・文章の表示：入力で一気に文字を表示しない。
 * ・マップイベント：長押しで進行を倍速にせず、文章ウェイトも飛ばさない。
 * ・戦闘ログ：入力によるウェイト短縮を無効にする。
 * ・文章の入力待ちでの決定・キャンセル・長押し連続送りは標準のまま。
 * ・文章の制御文字（瞬間表示、ウェイト、入力待ち等）は変更しない。
 * ・文章のスクロール表示はイベント側の早送り設定を維持する。
 * ・入力処理、セーブ、音声、独自ミニゲームは直接変更しない。
 *
 * 配置：ST1_1_2_BarDrinkMock より上に置き、ON にする。
 * ME_MessageAdvanceLock と既存の酒場ミニゲームを変更する必要はありません。
 * 対象コア：RPGツクールMZ 1.10.0。
 * パラメータ、プラグインコマンドはありません。
 */
(() => {
    "use strict";

    // updateMainMultiply は標準のまま。追加更新と文章ウェイト取消だけを止める。
    Scene_Map.prototype.isFastForward = function() {
        return false;
    };

    // isTriggered / updateInput は触らない。MEの送り禁止、連続送りを維持する。
    // イベントの制御文字による _lineShowFast には触れない。
    Window_Message.prototype.updateShowFast = function() {
        this._showFast = false;
    };

    // 戦闘ログの標準ウェイトを維持する。戦闘コマンド入力は変更しない。
    Window_BattleLog.prototype.isFastForward = function() {
        return false;
    };
})();
