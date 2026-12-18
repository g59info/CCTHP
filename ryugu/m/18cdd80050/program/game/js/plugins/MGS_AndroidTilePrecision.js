/*:
 * @target MZ
 * @plugindesc V01 Androidのタイル境界線対策（フラグメントシェーダー精度をHIGHに設定）
 * @author MGS
 * @help
 * Android環境のみ、PIXIのフラグメントシェーダーの既定精度を
 * HIGHに変更します。MZの起動前に適用される独立プラグインです。
 * PC・iOSの描画設定は変更しません。
 * 解像度、マップ、スマホUI、入力処理は変更しません。
 * プラグイン管理でONにしてください。無効化すると元の設定に戻ります
 * （ゲームの再起動が必要です）。設定項目はありません。
 * 参考: https://forums.rpgmakerweb.com/threads/tileset-gaps-on-android.140779/
 */
(() => {
    'use strict';
    if (!/Android/i.test(navigator.userAgent)) return;
    const pixi = globalThis.PIXI;
    if (!pixi || !pixi.settings || !pixi.PRECISION ||
        !('PRECISION_FRAGMENT' in pixi.settings) ||
        typeof pixi.PRECISION.HIGH !== 'string') {
        console.warn('[MGS_AndroidTilePrecision] PIXI precision setting unavailable.');
        return;
    }
    pixi.settings.PRECISION_FRAGMENT = pixi.PRECISION.HIGH;
})();
