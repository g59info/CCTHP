/*:
 * @target MZ
 * @plugindesc 小型船の通行エリア・船着場・降船地点を制御します。V07 Clean
 * @author OpenAI
 *
 * @help
 * V07_BoatPassageControl_Clean.js
 *
 * 【役割】
 * このプラグインは小型船の通行・船着場での降船と、Map133の接続通路を制御します。
 * 橋・立体交差・描画順には一切触れません。
 *
 * ■ 汚い水：小型船の追加通行エリア
 * Map 132
 *   X 0～16 / Y 11～13
 *   X 5～7  / Y 14～15
 *
 * Map 133
 *   X 5～7 / Y 0～20
 *
 * 上記エリアでは原則として小型船を通します。
 * ただし、上層に通常通行禁止（×）タイルがある場合は通しません。
 *
 * Map 132・133では、水面演出として上層に重ねたA1アニメーションタイルは
 * 小型船の障害物として扱いません。
 *
 * ■ 船着場の板：船NG／降船先OK
 * Map 132 : X 13～15 / Y 11
 * Map 116 : X 14～15 / Y 11
 * Map 133 : X 8 / Y 10
 *
 * ■ 船着場の足場：船OK
 * Map 132 : X 13～15 / Y 12
 * Map 116 : X 14～15 / Y 12
 *
 * ■ 降船制限
 * 小型船から降りられるのは上記「船着場の板」だけです。
 * 水面やその他の陸地では降りられません。
 *
 * 【注意】
 * ・小型船専用です。大型船には影響しません。
 * ・Map133の右側通路（X 9～16 / Y 10）は既存の見た目を維持して左右に徒歩通行可能。
 *   その他の徒歩通行設定は変更しません。
 * ・船の生成／初期位置には触れません。
 * ・橋の処理は別プラグインに任せる前提です。
 */

(() => {
    "use strict";

    // -------------------------------------------------------------------------
    // Configuration
    // -------------------------------------------------------------------------

    const EXTRA_BOAT_AREAS = {
        132: [
            { x1: 0, y1: 11, x2: 16, y2: 13 },
            { x1: 5, y1: 14, x2: 7,  y2: 15 }
        ],
        133: [
            { x1: 5, y1: 0, x2: 7, y2: 20 }
        ]
    };

    // 船は入れないが、プレイヤーの降船先として使う船着場の板
    const DOCK_LANDING_AREAS = {
        132: [
            { x1: 13, y1: 11, x2: 15, y2: 11 }
        ],
        116: [
            { x1: 14, y1: 11, x2: 15, y2: 11 }
        ],
        133: [
            { x1: 8, y1: 10, x2: 8, y2: 10 }
        ]
    };

    // 船着場の足場（水上側）
    const DOCK_WATER_AREAS = {
        132: [
            { x1: 13, y1: 12, x2: 15, y2: 12 }
        ],
        116: [
            { x1: 14, y1: 12, x2: 15, y2: 12 }
        ]
    };

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------

    function inAreaList(list, x, y) {
        return !!list && list.some(area =>
            x >= area.x1 && x <= area.x2 &&
            y >= area.y1 && y <= area.y2
        );
    }

    function isExtraBoatArea(mapId, x, y) {
        return inAreaList(EXTRA_BOAT_AREAS[mapId], x, y);
    }

    function isDockLanding(mapId, x, y) {
        return inAreaList(DOCK_LANDING_AREAS[mapId], x, y);
    }

    function isDockWater(mapId, x, y) {
        return inAreaList(DOCK_WATER_AREAS[mapId], x, y);
    }

    /*
     * 汚い水エリア上の「船を止めるオブジェクト」を確認。
     *
     * 下地(z=0)は無視。
     * Map132・133では、水面の揺れとして重ねているA1タイルも無視。
     * ☆タイルも通常どおり通行障害として扱わない。
     * それ以外の上層タイルに通行禁止方向があれば船を止める。
     */
    function hasUpperBlockingObject(map, x, y) {
        const flags = map.tilesetFlags();
        const ignoreA1Animation = map.mapId() === 132 || map.mapId() === 133;

        for (let z = 3; z >= 1; z--) {
            const tileId = map.tileId(x, y, z);
            if (!tileId) continue;

            if (ignoreA1Animation && Tilemap.isTileA1(tileId)) {
                continue;
            }

            const flag = flags[tileId] || 0;

            // ☆
            if ((flag & 0x10) !== 0) {
                continue;
            }

            // 上下左右のどれかに通行禁止を持つ
            if ((flag & 0x0f) !== 0) {
                return true;
            }
        }

        return false;
    }

    // -------------------------------------------------------------------------
    // Boat passability
    // -------------------------------------------------------------------------

    const _Game_Map_isBoatPassable = Game_Map.prototype.isBoatPassable;

    Game_Map.prototype.isBoatPassable = function(x, y) {
        const mapId = this.mapId();

        // 船着場の板：船は乗り上げない
        if (isDockLanding(mapId, x, y)) {
            return false;
        }

        // Map133の接続通路は徒歩専用（船着場を含む）。
        if (mapId === 133 && y === 10 && x >= 8 && x <= 16) {
            return false;
        }

        // 船着場の足場：船OK
        if (isDockWater(mapId, x, y)) {
            return true;
        }

        // 汚い水：指定範囲だけ追加で船OK
        if (isExtraBoatArea(mapId, x, y)) {
            return !hasUpperBlockingObject(this, x, y);
        }

        // その他はMZ標準
        return _Game_Map_isBoatPassable.call(this, x, y);
    };

    // -------------------------------------------------------------------------
    // Map133 dock passage
    // -------------------------------------------------------------------------

    const _Game_Map_isPassable = Game_Map.prototype.isPassable;

    Game_Map.prototype.isPassable = function(x, y, d) {
        // 接続通路に重ねられた装飾タイル593のみ、左右の通行を許可する。
        // 下地・上層・タイルイベントが変わった場合は通常の判定に戻す。
        if (this.mapId() === 133 && y === 10 && x >= 9 && x <= 16 &&
            (d === 4 || d === 6) && this.tileId(x, y, 0) === 265 &&
            this.tileId(x, y, 1) === 593 && this.tileId(x, y, 2) === 0 &&
            this.tileId(x, y, 3) === 0 && this.tileEventsXy(x, y).length === 0) {
            const flag = this.tilesetFlags()[265];
            const bit = (1 << (d / 2 - 1)) & 0x0f;
            if (Number.isInteger(flag) && (flag & 0x10) === 0 && (flag & bit) === 0) {
                return true;
            }
        }
        return _Game_Map_isPassable.call(this, x, y, d);
    };

    // -------------------------------------------------------------------------
    // Boat disembark restriction
    // -------------------------------------------------------------------------

    const _Game_Vehicle_isLandOk = Game_Vehicle.prototype.isLandOk;

    Game_Vehicle.prototype.isLandOk = function(x, y, d) {
        if (!this.isBoat()) {
            return _Game_Vehicle_isLandOk.call(this, x, y, d);
        }

        const x2 = $gameMap.roundXWithDirection(x, d);
        const y2 = $gameMap.roundYWithDirection(y, d);

        // 小型船は指定した船着場の板にしか降りられない
        if (!isDockLanding($gameMap.mapId(), x2, y2)) {
            return false;
        }

        // 降船先の徒歩通行可否などはMZ標準判定に任せる
        return _Game_Vehicle_isLandOk.call(this, x, y, d);
    };

})();
