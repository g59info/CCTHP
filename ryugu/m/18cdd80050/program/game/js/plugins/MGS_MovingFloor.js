/*:
 * @target MZ
 * @plugindesc v1.2 矢印床の強制移動＋落とし穴コモンイベント
 * @author OpenAI
 *
 * @help
 * MGS_MovingFloor.js
 *
 * ■ Region ID
 * 60 : 通常床・STOP
 * 61 : 落とし穴
 * 62 : ↑ 強制移動
 * 63 : → 強制移動
 * 64 : ↓ 強制移動
 * 65 : ← 強制移動
 *
 * ■ 落とし穴
 * Region 61 に到達すると、コモンイベント030
 * 「ST3_動く床ステージ」を予約します。
 *
 * ■ 強制移動
 * ・Region 62-65 に乗ると、矢印方向へ1マスずつ自動移動します。
 * ・移動先も Region 62-65 なら、その方向へ続けて移動します。
 * ・Region 60 または矢印以外のRegionに入ると、自動移動を終了します。
 * ・強制移動中は方向入力と歩行アニメーションを停止します。
 * ・強制移動終了時に元の歩行アニメーション設定へ戻します。
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "MGS_MovingFloor";
    const REGION_PIT = 61;
    const PIT_COMMON_EVENT_ID = 30;

    const REGION_TO_DIRECTION = Object.freeze({
        62: 8, // ↑
        63: 6, // →
        64: 2, // ↓
        65: 4  // ←
    });

    function currentRegion(player) {
        return $gameMap.regionId(player.x, player.y);
    }

    function movingFloorDirection(player) {
        return REGION_TO_DIRECTION[currentRegion(player)] || 0;
    }

    function isMovingFloor(player) {
        return movingFloorDirection(player) !== 0;
    }

    function beginMovingFloor(player) {
        if (player._mgsMovingFloorActive) return;
        player._mgsMovingFloorActive = true;
        player._mgsMovingFloorSavedWalkAnime = player.hasWalkAnime();
        player.setWalkAnime(false);
        player.resetPattern();
    }

    function endMovingFloor(player) {
        if (!player._mgsMovingFloorActive) return;
        player._mgsMovingFloorActive = false;
        if (player._mgsMovingFloorSavedWalkAnime !== undefined) {
            player.setWalkAnime(player._mgsMovingFloorSavedWalkAnime);
        }
        player._mgsMovingFloorSavedWalkAnime = undefined;
        player._mgsMovingFloorBlockedKey = null;
    }

    function triggerPit(player) {
        if (player._mgsPitTriggered) return;

        endMovingFloor(player);
        player._mgsPitTriggered = true;

        if ($dataCommonEvents[PIT_COMMON_EVENT_ID]) {
            $gameTemp.reserveCommonEvent(PIT_COMMON_EVENT_ID);
        } else {
            console.error(
                `[${PLUGIN_NAME}] コモンイベントID ${PIT_COMMON_EVENT_ID} が存在しません。`
            );
        }
    }

    // 矢印床上では手動移動を受け付けない。
    const _Game_Player_moveByInput = Game_Player.prototype.moveByInput;
    Game_Player.prototype.moveByInput = function() {
        if (isMovingFloor(this)) return;
        _Game_Player_moveByInput.call(this);
    };

    // 1マスの移動完了後に、落とし穴または次の矢印を判定する。
    const _Game_Player_updateNonmoving = Game_Player.prototype.updateNonmoving;
    Game_Player.prototype.updateNonmoving = function() {
        _Game_Player_updateNonmoving.apply(this, arguments);

        if (this.isMoving()) return;

        const regionId = currentRegion(this);

        // 落とし穴
        if (regionId === REGION_PIT) {
            triggerPit(this);
            return;
        } else {
            this._mgsPitTriggered = false;
        }

        const direction = REGION_TO_DIRECTION[regionId] || 0;

        // STOP / 通常床
        if (!direction) {
            endMovingFloor(this);
            return;
        }

        // イベント実行中などはMZ標準のcanMove()が戻るまで待機。
        if (!this.canMove()) return;

        // 徒歩時のみ動作。
        if (this.isInVehicle && this.isInVehicle()) {
            endMovingFloor(this);
            return;
        }

        beginMovingFloor(this);

        const mapId = $gameMap.mapId();
        const x = this.x;
        const y = this.y;
        const blockedKey = `${mapId}:${x}:${y}:${direction}`;

        this.moveStraight(direction);

        if (this.isMovementSucceeded()) {
            this._mgsMovingFloorBlockedKey = null;
        } else if (this._mgsMovingFloorBlockedKey !== blockedKey) {
            this._mgsMovingFloorBlockedKey = blockedKey;
            console.warn(
                `[${PLUGIN_NAME}] 強制移動先が通行不能です。` +
                ` Map:${mapId} Position:(${x},${y}) Direction:${direction}`
            );
        }
    };

    // 場所移動時は状態を確実に初期化。
    const _Game_Player_performTransfer = Game_Player.prototype.performTransfer;
    Game_Player.prototype.performTransfer = function() {
        endMovingFloor(this);
        this._mgsPitTriggered = false;
        _Game_Player_performTransfer.call(this);
    };

})();
