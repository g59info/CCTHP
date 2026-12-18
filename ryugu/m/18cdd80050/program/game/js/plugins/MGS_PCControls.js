/*:
 * @target MZ
 * @plugindesc V01 PC専用操作：矢印／Z・Enter／X／C／S。マウス操作無効。
 * @author ChatGPT
 * @help
 * 『魔が差す』PC操作仕様 V1（MZ 1.10.0）
 * 矢印：移動・選択
 * Z / Enter：決定・調べる・話す
 * X：キャンセル・戻る（マップメニューは開かない）
 * C：メニュー
 * S：セーブ画面（メニュー・セーブ許可時のみ）
 * Space、Esc、Shift、WASD等のゲームキー、マウス・タッチ操作は無効。
 * スマホ・タブレットでは何も変更しません。
 * ブラウザのショートカット、F2/F3/F4/F5/F8/F9等の標準開発操作は維持。
 * ゲームパッドは変更対象外です。
 * 既存の起動画面がある場合、PCのPRESS STARTもキーボード操作に限定します。
 * 配置：プラグイン管理の一番下に追加しON。パラメータなし。
 * MZ本体、スマホUI V24、チェックポイント、既存ミニゲームは変更不要。
 */
(() => {
    'use strict';
    // Same device criterion as the adopted mobile UI V24.
    const mobile = /Android|iPhone|iPad|iPod|webOS|BlackBerry|Opera Mini/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (mobile) return;

    const saveKey = 'mgsPcSave';
    Input.keyMapper = {
        13: 'ok', 37: 'left', 38: 'up', 39: 'right', 40: 'down',
        67: 'menu', 83: saveKey, 88: 'cancel', 90: 'ok', 120: 'debug'
    };
    const heldKeys = new Map();
    let saveRequest = null;
    const originalClear = Input.clear;
    Input.clear = function() {
        heldKeys.clear();
        saveRequest = null;
        return originalClear.apply(this, arguments);
    };
    const physicalId = event => event.code || String(event.keyCode);
    Input._onKeyDown = function(event) {
        // Do not intercept OS/browser shortcuts, or IME composition.
        if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
        const name = this.keyMapper[event.keyCode];
        if (!name) return;
        if (name === 'debug' && !Utils.isOptionValid('test')) return;
        if (name !== 'debug' && event.cancelable !== false) event.preventDefault();
        heldKeys.set(physicalId(event), name);
        this._currentState[name] = true;
    };
    Input._onKeyUp = function(event) {
        // Two physical keys may share 'ok'; releasing one must not release the other.
        const id = physicalId(event);
        const name = heldKeys.get(id);
        if (!name) return;
        heldKeys.delete(id);
        this._currentState[name] = [...heldKeys.values()].includes(name);
    };

    // Disable only MZ's pointer input, not DOM/browser events, media unlock,
    // error recovery buttons or developer tools. Installed before Input init.
    for (const handler of ['_onMouseDown', '_onMouseMove', '_onMouseUp', '_onWheel',
        '_onTouchStart', '_onTouchMove', '_onTouchEnd', '_onTouchCancel']) {
        TouchInput[handler] = function() {};
    }

    // The startup gate is an independent HTML layer, not TouchInput.
    // Restrict its PC start gesture without editing the adopted startup JS.
    // Window capture precedes its document capture. Never block native defaults.
    function bootActive() {
        const classes = document.documentElement.classList;
        return classes.contains('mgs-boot-active') && !classes.contains('mgs-boot-error');
    }
    function ignoreBootKey(event) {
        if (!bootActive() || event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.keyCode === 32 || event.keyCode === 27 || event.key === ' ' || event.key === 'Escape') {
            event.stopPropagation();
        }
    }
    window.addEventListener('keydown', ignoreBootKey, true);
    window.addEventListener('keyup', ignoreBootKey, true);
    for (const type of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend']) {
        window.addEventListener(type, event => {
            if (bootActive()) event.stopPropagation();
        }, true);
    }

    // X maps to native 'cancel', not 'escape' (which aliases both cancel and menu).
    // Keep the standard C menu path; S mirrors the mobile SELECT permission and wait.
    function canOpenSave(scene) {
        return !!(scene && scene.isActive() && scene.isMenuEnabled() &&
            !$gameMessage.isBusy() && $gameSystem.isSaveEnabled() &&
            !DataManager.isEventTest() && !SceneManager.isSceneChanging());
    }
    const originalUpdateCallMenu = Scene_Map.prototype.updateCallMenu;
    Scene_Map.prototype.updateCallMenu = function() {
        const result = originalUpdateCallMenu.apply(this, arguments);
        if (saveRequest && saveRequest !== this) saveRequest = null;
        if (SceneManager._scene !== this || this.menuCalling || !canOpenSave(this)) {
            saveRequest = null;
            return result;
        }
        if (Input.isTriggered(saveKey)) saveRequest = this;
        if (saveRequest !== this || $gamePlayer.isMoving()) return result;
        saveRequest = null;
        SoundManager.playOk();
        $gameTemp.clearDestination();
        if (this._mapNameWindow) this._mapNameWindow.hide();
        this._waitCount = 2;
        SceneManager.push(Scene_Save);
        return result;
    };
    // A pending S is valid only in the current active map, even if its update
    // is suspended by a message, event, encounter, or scene transition.
    const originalUpdate = Input.update;
    Input.update = function() {
        if (saveRequest && (SceneManager._scene !== saveRequest || !canOpenSave(saveRequest))) {
            saveRequest = null;
        }
        return originalUpdate.apply(this, arguments);
    };
})();
