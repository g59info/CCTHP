/*:
 * @target MZ
 * @plugindesc 乗船中、「移動ルートの設定：プレイヤー」の透明化・すり抜けを小型船へ同期します。
 * @author OpenAI
 *
 * @help V02_BridgeBoatHelper.js
 *
 * 橋下の自動通過イベント用の補助プラグインです。
 *
 * 【動作】
 * 小型船に乗っている状態で、
 * 「移動ルートの設定：プレイヤー」から
 *
 * ・すり抜けON / OFF
 * ・透明化ON / OFF
 *
 * を実行したときだけ、小型船側にも同じ状態を反映します。
 *
 * 透明化については、乗船中のプレイヤー本体は標準どおり透明のまま維持し、
 * 表示されている小型船だけを透明 / 表示に切り替えます。
 *
 * 【変更しないもの】
 * ・通常の徒歩時の処理
 * ・通常の乗船 / 降船処理
 * ・小型船の通行判定
 * ・V05_BoatPassageControl_Clean の処理
 * ・大型船 / 飛行船
 *
 * 【橋イベント例】
 * 移動ルートの設定：プレイヤー
 *   すり抜けON
 *   透明化ON
 *   （橋の反対側まで移動）
 *   透明化OFF
 *   すり抜けOFF
 *
 * ※「移動ルートの設定」の実行中だけ同期します。
 */

(() => {
    "use strict";

    const _Game_Player_setThrough = Game_Player.prototype.setThrough;
    Game_Player.prototype.setThrough = function(through) {
        _Game_Player_setThrough.call(this, through);

        // 強制移動ルート中かつ小型船乗船中だけ同期
        if (this.isMoveRouteForcing && this.isMoveRouteForcing() &&
            this.isInBoat && this.isInBoat() &&
            $gameMap && $gameMap.boat()) {
            $gameMap.boat().setThrough(through);
        }
    };

    const _Game_Player_setTransparent = Game_Player.prototype.setTransparent;
    Game_Player.prototype.setTransparent = function(transparent) {
        // 強制移動ルート中かつ小型船乗船中：
        // プレイヤー本体は乗船中なので透明のまま維持し、
        // 表示対象の小型船だけを切り替える。
        if (this.isMoveRouteForcing && this.isMoveRouteForcing() &&
            this.isInBoat && this.isInBoat() &&
            $gameMap && $gameMap.boat()) {
            _Game_Player_setTransparent.call(this, true);
            $gameMap.boat().setTransparent(transparent);
            return;
        }

        _Game_Player_setTransparent.call(this, transparent);
    };

})();
