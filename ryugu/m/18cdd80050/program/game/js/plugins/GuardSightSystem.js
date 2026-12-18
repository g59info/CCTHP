/*:
 * @target MZ
 * @plugindesc v3.3 警備兵の前方3×3視野＋壁遮蔽。会話中は巡回停止。Map135では発見時に牢屋開錠状態をリセットします。
 * @author OpenAI
 *
 * @param VisionLightEnabled
 * @text 視界ライト表示
 * @type boolean
 * @default true
 *
 * @param VisionLightColor
 * @text 視界ライト色
 * @type string
 * @default #FF3030
 * @desc #RRGGBB形式で指定。
 *
 * @param VisionLightOpacity
 * @text 視界ライト濃さ（％）
 * @type number
 * @min 0
 * @max 100
 * @default 45
 *
 * @help
 * ■v3.2 赤いサーチライト（描画のみ）
 * Map200 v4.15と同じ形状・グラデーション。既存の前方3×3マスと壁遮蔽で切り抜きます。
 * 視界ライト表示がONの場合だけ描画します。発見判定は変更しません。
 *
 * ■v3.3 サーチライトの滑らかな追従
 * NPCの実座標に描画を同期。移動中も壁遮蔽はマップ座標で計算します。
 * 発見判定・設定・停止時の描画形状は従来どおりです。
 *
 * 【警備兵・視界システム V03.3】
 *
 * ■役割
 * 1. イベント名が「GUARD_PATROL_」で始まる警備兵の視界判定。
 * 2. プレイヤー発見時、その警備兵イベント自身を起動。
 * 3. メッセージ表示中は警備兵の自律移動だけを停止。
 *    足踏みアニメはそのまま継続します。
 * 4. Map135で発見された場合だけ、牢屋開錠状態をリセット。
 *
 * ■視野
 * 現在の向きを基準に、前方3マス×横幅3マス。
 *
 * ■遮蔽
 * 警備兵からプレイヤーへ視線を引き、通過するタイル境界を
 * RPGツクールMZのマップ通行判定で確認します。
 * NPC・箱などのイベントは遮蔽物として扱いません。
 *
 * ■メッセージ中の停止
 * メッセージウィンドウ、選択肢など $gameMessage が使用中の間、
 * GUARD_PATROL_ の自律移動を停止します。
 * 視界判定もイベント実行中は従来どおり停止します。
 *
 * ■Map135専用リセット
 * 警備兵に発見された瞬間、以下をリセットします。
 * ・変数 #0015 ST2_牢屋開放数 → 0
 * ・Map135 イベントID 001 / 002 / 003 / 004 / 005 のセルフスイッチA → OFF
 *
 * 暗転・プレイヤーをアニキ横へ戻す処理などは、
 * 従来どおり警備兵イベント側で行ってください。
 *
 * ■導入
 * GuardSightSystem.js を上書きし、同名のプラグインをONにしてください。
 */
(() => {
"use strict";

const PREFIX = "GUARD_PATROL_";
const DEPTH = 3;
const HALF_WIDTH = 1;
const EPS = 1e-9;

// Map135「牢屋5扉ステルス」専用
const RESET_MAP_ID = 135;
const RESET_VARIABLE_ID = 15;
const RESET_DOOR_EVENT_IDS = [1, 2, 3, 4, 5];

function isGuardEvent(event) {
    if (!event || event._erased) return false;
    const data = event.event();
    return !!(data && data.name && data.name.startsWith(PREFIX));
}

function reverseDir(d) { return 10 - d; }

function canCrossEdge(x, y, d) {
    const x2 = $gameMap.roundXWithDirection(x, d);
    const y2 = $gameMap.roundYWithDirection(y, d);
    return $gameMap.isValid(x2, y2) &&
           $gameMap.isPassable(x, y, d) &&
           $gameMap.isPassable(x2, y2, reverseDir(d));
}

function insideVision(event) {
    const dx = $gameMap.deltaX($gamePlayer.x, event.x);
    const dy = $gameMap.deltaY($gamePlayer.y, event.y);
    let forward, side;

    switch (event.direction()) {
        case 2: forward = dy;  side = dx; break;
        case 4: forward = -dx; side = dy; break;
        case 6: forward = dx;  side = dy; break;
        case 8: forward = -dy; side = dx; break;
        default: return false;
    }
    return forward >= 1 && forward <= DEPTH && Math.abs(side) <= HALF_WIDTH;
}

function hasLOS(x0, y0, x1, y1) {
    if (x0 === x1 && y0 === y1) return true;

    const dx = x1 - x0, dy = y1 - y0;
    const sx = Math.sign(dx), sy = Math.sign(dy);
    const ax = Math.abs(dx), ay = Math.abs(dy);
    const dirX = sx > 0 ? 6 : 4;
    const dirY = sy > 0 ? 2 : 8;

    let x = x0, y = y0;
    const deltaX = ax === 0 ? Infinity : 1 / ax;
    const deltaY = ay === 0 ? Infinity : 1 / ay;
    let maxX = ax === 0 ? Infinity : 0.5 / ax;
    let maxY = ay === 0 ? Infinity : 0.5 / ay;

    while (x !== x1 || y !== y1) {
        if (maxX + EPS < maxY) {
            if (!canCrossEdge(x, y, dirX)) return false;
            x = $gameMap.roundXWithDirection(x, dirX);
            maxX += deltaX;
        } else if (maxY + EPS < maxX) {
            if (!canCrossEdge(x, y, dirY)) return false;
            y = $gameMap.roundYWithDirection(y, dirY);
            maxY += deltaY;
        } else {
            const nx = $gameMap.roundXWithDirection(x, dirX);
            const ny = $gameMap.roundYWithDirection(y, dirY);

            const horizontalFirst =
                canCrossEdge(x, y, dirX) &&
                canCrossEdge(nx, y, dirY);

            const verticalFirst =
                canCrossEdge(x, y, dirY) &&
                canCrossEdge(x, ny, dirX);

            if (!horizontalFirst && !verticalFirst) return false;

            x = nx;
            y = ny;
            maxX += deltaX;
            maxY += deltaY;
        }
    }
    return true;
}

function detects(event) {
    return insideVision(event) &&
           hasLOS(event.x, event.y, $gamePlayer.x, $gamePlayer.y);
}

function resetMap135Stealth() {
    if ($gameMap.mapId() !== RESET_MAP_ID) return;

    $gameVariables.setValue(RESET_VARIABLE_ID, 0);

    for (const eventId of RESET_DOOR_EVENT_IDS) {
        $gameSelfSwitches.setValue([RESET_MAP_ID, eventId, "A"], false);
    }
}

// メッセージ表示中だけ、警備兵の「自律移動」を止める。
// update 自体は止めないため、足踏みアニメ等は継続する。
const _updateSelfMovement = Game_Event.prototype.updateSelfMovement;
Game_Event.prototype.updateSelfMovement = function() {
    if (isGuardEvent(this) && $gameMessage && $gameMessage.isBusy()) {
        return;
    }
    _updateSelfMovement.call(this);
};

const _update = Game_Event.prototype.update;
Game_Event.prototype.update = function() {
    _update.call(this);

    if (!$gameMap || !$gamePlayer || this._erased) return;
    if (!isGuardEvent(this)) return;
    if ($gameMap.isEventRunning() || this.isStarting()) return;

    if (detects(this)) {
        resetMap135Stealth();
        this.start();
    }
};

// v3.2: 描画専用（Map200 v4.15の描画処理を移植）
const params = PluginManager.parameters("GuardSightSystem");
const VISION_ENABLED = String(params.VisionLightEnabled ?? "true") !== "false";
const visionHex = String(params.VisionLightColor ?? "#FF3030");
const VISION_COLOR = /^#[0-9a-f]{6}$/i.test(visionHex) ? visionHex : "#FF3030";
const visionOpacity = Number(params.VisionLightOpacity ?? 45);
const VISION_ALPHA = Math.max(0, Math.min(100, Number.isFinite(visionOpacity) ? visionOpacity : 45)) / 100;
const VISION_RGB = [1, 3, 5].map(i => parseInt(VISION_COLOR.slice(i, i + 2), 16)).join(",");
function visionRanges() { return [HALF_WIDTH, 0, DEPTH]; }
// 描画専用。既存の判定と同じ方向・距離・LOSを使用する。
function visionTileVisible(event, x, y) {
    const dx = $gameMap.deltaX(x, event.x);
    const dy = $gameMap.deltaY(y, event.y);
    let forward, side;
    switch (event.direction()) {
        case 2: forward = dy; side = dx; break;
        case 4: forward = -dx; side = dy; break;
        case 6: forward = dx; side = dy; break;
        case 8: forward = -dy; side = dx; break;
        default: return false;
    }
    return forward >= 1 && forward <= DEPTH && Math.abs(side) <= HALF_WIDTH &&
        hasLOS(event.x, event.y, x, y);
}
// 描画専用の連続座標LOS。タイル境界は動かさず、実座標から対象マス中心へ視線を引く。
// 停止時の判定・遮蔽は従来のvisionTileVisibleをそのまま使う。
function visionMovingLOS(rx, ry, tx, ty) {
    let x = Math.floor(rx + 0.5), y = Math.floor(ry + 0.5);
    if (!$gameMap.isValid(x, y)) return false;
    const dx = tx - rx, dy = ty - ry;
    const sx = Math.sign(dx), sy = Math.sign(dy);
    const ax = Math.abs(dx), ay = Math.abs(dy);
    const dirX = sx > 0 ? 6 : 4, dirY = sy > 0 ? 2 : 8;
    const deltaX = ax === 0 ? Infinity : 1 / ax;
    const deltaY = ay === 0 ? Infinity : 1 / ay;
    let maxX = ax === 0 ? Infinity : Math.max(0, (x + sx * 0.5 - rx) / dx);
    let maxY = ay === 0 ? Infinity : Math.max(0, (y + sy * 0.5 - ry) / dy);
    while (x !== tx || y !== ty) {
        const nextX = x === tx ? Infinity : maxX;
        const nextY = y === ty ? Infinity : maxY;
        if (nextX + EPS < nextY) {
            if (!canCrossEdge(x, y, dirX)) return false;
            x += sx; maxX += deltaX;
        } else if (nextY + EPS < nextX) {
            if (!canCrossEdge(x, y, dirY)) return false;
            y += sy; maxY += deltaY;
        } else {
            const nx = x + sx, ny = y + sy;
            const horizontalFirst = canCrossEdge(x, y, dirX) && canCrossEdge(nx, y, dirY);
            const verticalFirst = canCrossEdge(x, y, dirY) && canCrossEdge(x, ny, dirX);
            if (!horizontalFirst && !verticalFirst) return false;
            x = nx; y = ny; maxX += deltaX; maxY += deltaY;
        }
    }
    return true;
}
function disposeVisionSprite(sprite) {
    if (sprite.parent) sprite.parent.removeChild(sprite);
    const bitmap = sprite.bitmap;
    sprite.bitmap = null;
    if (bitmap) bitmap.destroy();
    sprite.destroy();
}
function clearVisionLights(spriteset) {
    if (!spriteset._guardSightVisionLights) return;
    for (const sprite of spriteset._guardSightVisionLights.values()) disposeVisionSprite(sprite);
    spriteset._guardSightVisionLights.clear();
}
function paintVisionLight(sprite, event, bounds, tw, th, forward, rx, ry) {
    const { left, top, right, bottom } = bounds;
    const width = (right - left + 1) * tw;
    const height = (bottom - top + 1) * th;
    if (!sprite.bitmap || sprite.bitmap.width !== width || sprite.bitmap.height !== height) {
        const old = sprite.bitmap;
        sprite.bitmap = new Bitmap(width, height);
        if (old) old.destroy();
    }
    const bitmap = sprite.bitmap;
    const ctx = bitmap.context;
    ctx.clearRect(0, 0, width, height);
    const cx = (rx - left + 0.5) * tw;
    const cy = (ry - top + 0.5) * th;
    const moving = rx !== event.x || ry !== event.y;
    const dx = event.direction() === 6 ? 1 : event.direction() === 4 ? -1 : 0;
    const dy = event.direction() === 2 ? 1 : event.direction() === 8 ? -1 : 0;
    const distance = Math.max(0.5, forward + 0.5);
    const gradient = ctx.createLinearGradient(cx, cy, cx + dx * tw * distance, cy + dy * th * distance);
    gradient.addColorStop(0, `rgba(${VISION_RGB},${VISION_ALPHA})`);
    gradient.addColorStop(0.7, `rgba(${VISION_RGB},${VISION_ALPHA * 0.65})`);
    gradient.addColorStop(1, `rgba(${VISION_RGB},${VISION_ALPHA / 3})`);
    ctx.fillStyle = gradient;
    // 移動中は光の形状だけ実座標に追従させ、壁のマスクはマップ座標に固定する。
    ctx.beginPath();
    for (let y = top; y <= bottom; y++) {
        for (let x = left; x <= right; x++) {
            if (moving ? visionMovingLOS(rx, ry, x, y) : visionTileVisible(event, x, y)) {
                ctx.rect((x - left) * tw, (y - top) * th, tw, th);
            }
        }
    }
    // 遮蔽マスクの内側に、実座標基準の光を描画する。
    ctx.save();
    ctx.clip();
    const [side, behind] = visionRanges(event);
    const half = Math.floor(side) + 0.5;
    const rear = -0.5; // 前方1マスの手前端から描画
    const front = Math.floor(forward) + 0.5;
    const rootHalf = Math.max(0, half - 0.5);
    // 方向に依存しないタイル座標からビットマップ座標への変換。
    const point = (lateral, longitudinal) => [
        cx + (-dy * lateral + dx * longitudinal) * tw,
        cy + ( dx * lateral + dy * longitudinal) * th
    ];
    const rootL = point(-rootHalf, -rear);
    const rootR = point(rootHalf, -rear);
    const tipL = point(-half, front - 0.5);
    const tipR = point(half, front - 0.5);
    // 二次Bezierの中央は端点と制御点の中間。制御点を前端+0.5に置く。
    const control = point(0, front + 0.5);
    ctx.beginPath();
    ctx.moveTo(...rootL);
    ctx.lineTo(...tipL);
    ctx.quadraticCurveTo(...control, ...tipR);
    ctx.lineTo(...rootR);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    bitmap.baseTexture.update();
}
function updateVisionLights(spriteset) {
    if (!VISION_ENABLED || !VISION_ALPHA || !$gameMap || !spriteset._tilemap) {
        clearVisionLights(spriteset);
        return;
    }
    const lights = spriteset._guardSightVisionLights ||= new Map();
    const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
    const active = new Set();
    // タイル画像イベントが通行判定を変えた場合も再描画する。
    const tileSignature = $gameMap.events().filter(e => !e._erased && e.isTile()).map(e =>
        `${e.eventId()}:${e.x}:${e.y}:${e.tileId()}`).join(";");
    for (const event of $gameMap.events()) {
        if (!isGuardEvent(event)) continue;
        const [side, behind, forward] = visionRanges(event);
        const radius = Math.ceil(Math.max(side, behind, forward));
        if (!Number.isFinite(radius)) continue;
        const rx = Number.isFinite(event._realX) ? event._realX : event.x;
        const ry = Number.isFinite(event._realY) ? event._realY : event.y;
        const bounds = {
            left: Math.max(0, Math.floor(rx - radius)), top: Math.max(0, Math.floor(ry - radius)),
            right: Math.min($gameMap.width() - 1, Math.ceil(rx + radius)),
            bottom: Math.min($gameMap.height() - 1, Math.ceil(ry + radius))
        };
        if (bounds.right < bounds.left || bounds.bottom < bounds.top) continue;
        // 画面外の兵士は描画しない。監視処理自体は既存のまま。
        const sx = $gameMap.adjustX(bounds.left) * tw;
        const sy = $gameMap.adjustY(bounds.top) * th;
        if (sx > Graphics.width || sy > Graphics.height ||
            sx + (bounds.right - bounds.left + 1) * tw < 0 ||
            sy + (bounds.bottom - bounds.top + 1) * th < 0) continue;
        const id = event.eventId();
        active.add(id);
        let sprite = lights.get(id);
        if (!sprite) {
            sprite = new Sprite();
            sprite.z = 1; // 下層タイルより上、通常キャラ・上層タイルより下
            spriteset._tilemap.addChild(sprite);
            lights.set(id, sprite);
        }
        const key = `${event.x}:${event.y}:${rx}:${ry}:${event.direction()}:${tw}:${th}:${tileSignature}`;
        if (sprite._guardSightVisionKey !== key) {
            paintVisionLight(sprite, event, bounds, tw, th, forward, rx, ry);
            sprite._guardSightVisionKey = key;
        }
        sprite.x = Math.floor(sx);
        sprite.y = Math.floor(sy);
    }
    for (const [id, sprite] of lights) {
        if (!active.has(id)) {
            disposeVisionSprite(sprite);
            lights.delete(id);
        }
    }
}
const _GuardSightVisionSpritesetUpdate = Spriteset_Map.prototype.update;
Spriteset_Map.prototype.update = function() {
    _GuardSightVisionSpritesetUpdate.call(this);
    updateVisionLights(this);
};
const _GuardSightVisionSpritesetDestroy = Spriteset_Map.prototype.destroy;
Spriteset_Map.prototype.destroy = function(options) {
    clearVisionLights(this);
    _GuardSightVisionSpritesetDestroy.call(this, options);
};

})();
