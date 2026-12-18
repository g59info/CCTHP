/*:
 * @target MZ
 * @plugindesc v1.3 ノーマル扉リセット：マップ移動完了後リセット版
 * @author OpenAI
 *
 * @help
 * NormalDoorReset.js
 *
 * ノーマル扉の基本仕様：
 * ・同じマップにいる間は、開いた状態を保持
 * ・別マップへ移動したら、移動元マップのノーマル扉を閉じる
 *
 * ノーマル扉の判定：
 * ・イベント名が「DOOR_」で始まる
 * ・イベント名に「_N_」を含む
 *
 * V04では、場所移動が予約された時点では
 * 「閉じる対象」だけを記録します。
 *
 * 実際にセルフスイッチをOFFにするのは、
 * マップ移動処理が完了した後です。
 *
 * これにより、
 *   扉が開いたまま → 暗転 → マップ移動 → 裏で扉を閉じる
 * となり、暗転直前に扉が閉じて見える現象を防ぎます。
 *
 * また、城門などで使用する
 * 「TRIGGER_DOOR_N_」から始まる補助トリガーも、
 * 同じマップ移動後にセルフスイッチをOFFへ戻します。
 *
 * 同一マップ内の場所移動ではリセットしません。
 *
 * @param DoorPrefix
 * @text 扉イベント接頭辞
 * @type string
 * @default DOOR_
 *
 * @param NormalMarker
 * @text ノーマル扉判定文字
 * @type string
 * @default _N_
 *
 * @param TriggerPrefix
 * @text 補助トリガー接頭辞
 * @type string
 * @default TRIGGER_DOOR_N_
 *
 * @param SelfSwitch
 * @text 開閉用セルフスイッチ
 * @type select
 * @option A
 * @option B
 * @option C
 * @option D
 * @default A
 */

(() => {
    "use strict";

    const pluginName = "NormalDoorReset";
    const params = PluginManager.parameters(pluginName);

    const doorPrefix = String(params.DoorPrefix || "DOOR_");
    const normalMarker = String(params.NormalMarker || "_N_");
    const triggerPrefix = String(params.TriggerPrefix || "TRIGGER_DOOR_N_");
    const selfSwitch = String(params.SelfSwitch || "A");
    const tag = "[NormalDoorReset]";

    let pendingResetKeys = [];

    function isNormalDoorEvent(event) {
        if (!event || !event.event()) return false;
        const name = String(event.event().name || "");
        return name.startsWith(doorPrefix) && name.includes(normalMarker);
    }

    function isNormalDoorTriggerEvent(event) {
        if (!event || !event.event()) return false;
        const name = String(event.event().name || "");
        return name.startsWith(triggerPrefix);
    }

    function collectResetKeysFromCurrentMap() {
        if (!$gameMap) return [];

        const mapId = $gameMap.mapId();
        const keys = [];

        for (const event of $gameMap.events()) {
            if (!event || !event.event()) continue;

            if (isNormalDoorEvent(event) || isNormalDoorTriggerEvent(event)) {
                keys.push([mapId, event.eventId(), selfSwitch]);
            }
        }

        return keys;
    }

    function applyPendingReset() {
        if (!$gameSelfSwitches || pendingResetKeys.length === 0) return;

        for (const key of pendingResetKeys) {
            $gameSelfSwitches.setValue(key, false);
        }


        pendingResetKeys = [];
    }

    const _Game_Player_reserveTransfer = Game_Player.prototype.reserveTransfer;
    Game_Player.prototype.reserveTransfer = function(mapId, x, y, d, fadeType) {
        const currentMapId = $gameMap ? $gameMap.mapId() : 0;

        if (mapId > 0 && currentMapId > 0 && mapId !== currentMapId) {
            pendingResetKeys = collectResetKeysFromCurrentMap();

        }

        _Game_Player_reserveTransfer.call(this, mapId, x, y, d, fadeType);
    };

    const _Game_Player_performTransfer = Game_Player.prototype.performTransfer;
    Game_Player.prototype.performTransfer = function() {
        const hadTransfer = this.isTransferring();

        _Game_Player_performTransfer.call(this);

        if (hadTransfer) {
            applyPendingReset();
        }
    };
})();
