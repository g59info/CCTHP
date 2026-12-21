/*:
 * @target MZ
 * @plugindesc V01 難易度連動：宿屋の待機時間、牢屋看守の巡回速度
 * @author OpenAI
 * @help
 * MGS_Difficulty.js 併用。1=優しい、2=普通、3=地獄。
 * Map181 Event67 の6待機だけ、Map135 Event9/10 の巡回速度だけ変更。
 * イベントのルートやスイッチ、捕獲、会話、マップJSONは変更しない。
 */
(() => {
    "use strict";
    const mode = () => window.MGS_Difficulty?.get?.() ?? 3;
    const SLEEP = Object.freeze({1:100,2:140,3:180});
    const GUARD_OFFSET = Object.freeze({1:1,2:0.5,3:0});
    const waitLength = () => SLEEP[mode()] ?? SLEEP[3];
    const offsets = () => GUARD_OFFSET[mode()] ?? 0;

    // Parallel page 1 only. Restrict by source command AND exact list prefix.
    function sleeperWait(it, index) {
        return it._mapId === 181 && it._eventId === 67 &&
            it._depth === 0 && index >= 0 && index < 6 &&
            it._list?.slice(0,6).length === 6 &&
            it._list.slice(0,6).every(c => c.code === 230 && c.parameters[0] === 180) &&
            it._list[6]?.code === 101;
    }
    const command230 = Game_Interpreter.prototype.command230;
    Game_Interpreter.prototype.command230 = function(params) {
        if (params[0] === 180 && sleeperWait(this, this._index)) {
            const total = waitLength();
            this._mgsSleeperWaitLength = total;
            return command230.call(this, [total, ...params.slice(1)]);
        }
        return command230.call(this, params);
    };
    const updateWaitCount = Game_Interpreter.prototype.updateWaitCount;
    Game_Interpreter.prototype.updateWaitCount = function() {
        // Saved interpreter resumes part-way through a wait. Preserve elapsed
        // fraction, rather than restarting/skipping any dialogue or event.
        if (this._waitCount > 0 && sleeperWait(this, this._index - 1)) {
            const previous = this._mgsSleeperWaitLength || 180;
            const next = waitLength();
            if (next !== previous) {
                this._waitCount = Math.max(1, Math.ceil(this._waitCount * next / previous));
            }
            this._mgsSleeperWaitLength = next;
        }
        return updateWaitCount.apply(this, arguments);
    };

    const ROUTE_SPEEDS = Object.freeze({
        9: Object.freeze({8:5,18:4,29:5,38:4}),
        10: Object.freeze({10:5,19:4,31:5,41:4})
    });
    function patrol(e) {
        if (!(e instanceof Game_Event) || e._mapId !== 135 ||
            !ROUTE_SPEEDS[e._eventId] || e._pageIndex !== 1 ||
            e._moveType !== 3 || e.isMoveRouteForcing()) return false;
        const page = e.page();
        const route = e._moveRoute;
        // Saved routes can be deserialized separately from the database;
        // validate their canonical commands instead of object identity.
        return page?.moveSpeed === 4 && page?.conditions?.switch1Id === 60 &&
            route?.repeat === true &&
            Object.entries(ROUTE_SPEEDS[e._eventId]).every(([i, speed]) =>
                route.list?.[i]?.code === 29 && route.list[i].parameters[0] === speed);
    }
    function applyPatrol(e, base) {
        e._mgsPatrolBaseSpeed = base;
        e._mgsPatrolDifficulty = mode();
        e.setMoveSpeed(base - offsets());
    }
    const setupPage = Game_Event.prototype.setupPageSettings;
    Game_Event.prototype.setupPageSettings = function() {
        const result = setupPage.apply(this, arguments);
        if (this._mapId === 135 && ROUTE_SPEEDS[this._eventId]) {
            delete this._mgsPatrolBaseSpeed;
            delete this._mgsPatrolDifficulty;
            if (patrol(this)) applyPatrol(this, 4);
        }
        return result;
    };
    const processMoveCommand = Game_Character.prototype.processMoveCommand;
    Game_Character.prototype.processMoveCommand = function(command) {
        if (command.code === 29 && patrol(this) &&
            ROUTE_SPEEDS[this._eventId][this._moveRouteIndex] === command.parameters[0]) {
            const base = command.parameters[0];
            this._mgsPatrolBaseSpeed = base;
            this._mgsPatrolDifficulty = mode();
            return processMoveCommand.call(this, {...command, parameters:[base - offsets()]});
        }
        return processMoveCommand.apply(this, arguments);
    };
    const updateSelfMovement = Game_Event.prototype.updateSelfMovement;
    Game_Event.prototype.updateSelfMovement = function() {
        // A loaded event may not run setupPageSettings again. Reconcile once
        // at the next autonomous movement, without changing its route index.
        if (patrol(this) && this._mgsPatrolDifficulty !== mode()) {
            let base = this._mgsPatrolBaseSpeed;
            if (base !== 4 && base !== 5) {
                // Older distribution saves contain canonical speed 4 or 5.
                // If not, derive the last canonical route speed from index.
                base = this.moveSpeed();
                if (base !== 4 && base !== 5) {
                    base = 4;
                    for (const [i, speed] of Object.entries(ROUTE_SPEEDS[this._eventId])) {
                        if (Number(i) < this._moveRouteIndex) base = speed;
                    }
                }
            }
            applyPatrol(this, base);
        }
        return updateSelfMovement.apply(this, arguments);
    };
})();
