/*:
 * @target MZ
 * @plugindesc V04 『魔が差す』難易度管理・セーブ検証・自動ロード
 * @author OpenAI
 * @help
 * 1=やさしい / 2=ふつう / 3=地獄（既存セーブは3）。
 * MGS_Difficulty.get()       現在のセーブの難易度ID
 * MGS_Difficulty.titleMode()  ニューゲーム用の難易度ID
 * MGS_Difficulty.label(id)  難易度表示名
 * 個別のミニゲーム・バトルの数値はこのプラグインでは変更しません。
 * メニューから変更する場合、手動セーブ先を選択し、上書き確認後、
 * 保存本体と管理情報を検証してからMZ標準のロード処理で再開します。
 * ブラウザのページそのものは再読み込みしません。
 * 本番プラグイン一覧の末尾に登録してください。
 */
(() => {
    "use strict";
    const KEY = "_mgsDifficultyId";
    const PREF = "mgsDifficultyPreferenceV1";
    const JOURNAL = "mgsDifficultyJournalV1";
    const SYMBOL = "mgsDifficulty";
    const MODES = Object.freeze({
        3: Object.freeze({name:"地獄", desc:"挫けない強靭なメンタルをお持ちの方へ。", color:"#ef9393"}),
        2: Object.freeze({name:"ふつう", desc:"物語と攻略の歯ごたえを楽しみたい方へ。", color:null}),
        1: Object.freeze({name:"やさしい", desc:"物語をストレスなく快適に楽しみたい方へ。", color:"#9ad9ad"})
    });
    let titleMode = 2;
    let recoveryBlocked = false;
    let pendingResume = null;
    let saving = false;
    let ordinaryPending = 0;
    const valid = id => Number.isInteger(id) && id >= 1 && id <= 3;
    const normalize = id => valid(id) ? id : 3;
    const current = () => normalize($gameSystem && $gameSystem[KEY]);
    const label = id => MODES[normalize(id)].name;
    const same = (a,b) => a === b;
    const assert = (ok, message) => { if (!ok) throw new Error(message); };
    const report = (where,e) => console.warn("[MGS_Difficulty] " + where, e);
    window.MGS_Difficulty = Object.freeze({
        version:"1.3.0", EASY:1, NORMAL:2, HELL:3,
        get:current, titleMode:() => titleMode, label,
        isValid:valid
    });

    // The mode is already present when CheckpointSystem captures the new-game state.
    const systemInit = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function() {
        systemInit.apply(this, arguments);
        this[KEY] = titleMode;
    };
    // Normal load AND checkpoint snapshot extraction use the saved mode.
    // A pre-V01 save never inherits the title preference.
    const extract = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        const result = extract.apply(this, arguments);
        if ($gameSystem) $gameSystem[KEY] = normalize($gameSystem[KEY]);
        return result;
    };
    const standardSave = DataManager.saveGame;
    DataManager.saveGame = function() {
        ordinaryPending++;
        let result;
        try { result = standardSave.apply(this, arguments); }
        catch (error) { ordinaryPending--; throw error; }
        return Promise.resolve(result).finally(() => ordinaryPending--);
    };

    function canChange() {
        return !saving && !recoveryBlocked && ordinaryPending === 0 &&
            !!($gameSystem && $gameMap && $gamePlayer && $gameParty && $gameMessage) &&
            !DataManager.isEventTest() && !DataManager.isBattleTest() &&
            $gameSystem.isSaveEnabled() && $gameSystem.isMenuEnabled() &&
            Scene_Map.prototype.isMenuEnabled.call(null) &&
            $gameParty.exists() && !$gameParty.inBattle() &&
            !$gameMessage.isBusy() && !$gameMap.isEventRunning() &&
            !$gamePlayer.isMoving() && !$gamePlayer.isTransferring() &&
            !$gamePlayer.isMoveRouteForcing();
    }

    // Preserve the precise stored bytes, not a re-serialized approximation.
    async function readRaw(name) {
        if (StorageManager.isLocalMode() && !StorageManager.exists(name)) return null;
        const zip = await StorageManager.loadZip(name);
        assert(zip === null || typeof zip === "string", "Unexpected storage format: " + name);
        return zip;
    }
    async function writeRaw(name, zip) {
        if (zip === null) {
            if (await readRaw(name) !== null) await StorageManager.remove(name);
        } else {
            await StorageManager.saveZip(name, zip);
        }
        assert(same(await readRaw(name),zip), "Storage read-back mismatch: " + name);
    }
    async function encode(value) {
        return StorageManager.jsonToZip(await StorageManager.objectToJson(value));
    }
    async function decode(zip) {
        assert(typeof zip === "string" && zip.length > 0, "Missing save data");
        return StorageManager.jsonToObject(await StorageManager.zipToJson(zip));
    }
    function validJournal(j) {
        return j && j.version === 1 && Number.isInteger(j.slot) && j.slot > 0 &&
            j.slot <= DataManager.maxSavefiles() &&
            ["oldSlot","oldGlobal"].every(k => j[k] === null || typeof j[k] === "string") &&
            ["newSlot","newGlobal"].every(k => typeof j[k] === "string" && j[k].length > 0);
    }
    function journalEquals(a,b) {
        return validJournal(a) && validJournal(b) &&
            ["version","slot","oldSlot","oldGlobal","newSlot","newGlobal"].every(k => a[k] === b[k]);
    }
    async function getJournal() {
        const raw = await readRaw(JOURNAL);
        if (raw === null) return null;
        const value = await decode(raw);
        assert(validJournal(value), "Unrecognized recovery record");
        return value;
    }
    async function clearJournal(j) {
        assert(journalEquals(await getJournal(),j), "Recovery record changed");
        await writeRaw(JOURNAL,null);
    }
    async function inspectJournal(j) {
        const slot = await readRaw(DataManager.makeSavename(j.slot));
        const global = await readRaw("global");
        const old = slot === j.oldSlot && global === j.oldGlobal;
        const committed = slot === j.newSlot && global === j.newGlobal;
        const compatible = (slot === j.oldSlot || slot === j.newSlot) &&
            (global === j.oldGlobal || global === j.newGlobal);
        return {old,committed,compatible};
    }
    async function rollback(j) {
        const state = await inspectJournal(j);
        assert(state.compatible, "Another writer changed the saved data; backup preserved");
        if (!state.old) {
            await writeRaw(DataManager.makeSavename(j.slot),j.oldSlot);
            await writeRaw("global",j.oldGlobal);
        }
        assert((await inspectJournal(j)).old, "Rollback did not verify");
        await clearJournal(j);
    }
    async function recoverAtBoot() {
        const j = await getJournal();
        if (!j) return;
        const state = await inspectJournal(j);
        assert(state.compatible, "Recovery conflict; original backup retained");
        if (state.committed || state.old) await clearJournal(j);
        else await rollback(j);
        console.info("[MGS_Difficulty] Interrupted save checked/recovered.");
    }
    // Optional same-origin lock among difficulty transactions, never assumes
    // other tabs/ordinary saves participate. Don't run multiple game tabs.
    function withLock(fn) {
        if (typeof navigator !== "undefined" && navigator.locks &&
                typeof navigator.locks.request === "function") {
            return navigator.locks.request("MGS_Difficulty_" + $dataSystem.advanced.gameId, fn);
        }
        return fn();
    }
    // Boot normally waits for global info. Run interrupted-save recovery BEFORE
    // the normal global-index read, so recovered slots are visible on title.
    const loadGlobal = DataManager.loadGlobalInfo;
    DataManager.loadGlobalInfo = function() {
        const self = this, args = arguments;
        withLock(async () => {
            try { await recoverAtBoot(); }
            catch (e) { recoveryBlocked = true; report("Recovery needs attention",e); }
            try {
                const raw = await readRaw(PREF);
                if (raw !== null) {
                    const pref = await decode(raw);
                    if (pref && valid(pref.mode)) titleMode = pref.mode;
                }
            } catch(e) { report("Preference read failed",e); }
        }).catch(e => { recoveryBlocked = true; report("Startup storage check failed",e); })
          .finally(() => loadGlobal.apply(self,args));
    };
    async function setTitle(id) {
        assert(valid(id),"Invalid mode");
        const zip = await encode({mode:id});
        await writeRaw(PREF,zip);
        titleMode = id;
    }

    // Make the exact standard MZ save content, with the new mode and chosen ID.
    // Until save commit the playing session keeps its old settings. onBeforeSave
    // modifies only Game_System fields in this build; restore those immediately.
    function captureCandidate(id, slot) {
        const system = $gameSystem;
        const own = Object.getOwnPropertyDescriptors(system);
        try {
            system[KEY] = id;
            system.setSavefileId(slot);
            system.onBeforeSave();
            const json = JsonEx.stringify(DataManager.makeSaveContents());
            const info = DataManager.makeSavefileInfo();
            return {json,info};
        } finally {
            for (const k of Object.keys(system)) if (!Object.prototype.hasOwnProperty.call(own,k)) delete system[k];
            Object.defineProperties(system,own);
        }
    }
    async function validateSave(zip,id,slot) {
        const c = await decode(zip);
        assert(c && c.system instanceof Game_System && c.map instanceof Game_Map &&
            c.player instanceof Game_Player && c.party instanceof Game_Party &&
            c.switches instanceof Game_Switches && c.variables instanceof Game_Variables &&
            c.system[KEY] === id && c.system.savefileId() === slot,
            "Save contents or mode could not be verified");
    }
    // File body and global index are two writes in MZ 1.10.0. A normal
    // DataManager.saveGame() doesn't wait for global-index persistence.
    // Journal both old/new exact compressed strings, verify before writing.
    async function changeSave(id,slot,approvedExisting) {
        assert(valid(id) && id !== current() && Number.isInteger(slot) &&
            slot > 0 && slot <= DataManager.maxSavefiles() && canChange(), "Change not permitted");
        saving = true;
        try {
            return await withLock(async () => {
                assert(!await getJournal(),"Unresolved recovery record");
                const name = DataManager.makeSavename(slot);
                const oldSlot = await readRaw(name);
                const oldGlobal = await readRaw("global");
                assert((oldSlot !== null || !!DataManager.savefileInfo(slot)) === approvedExisting,
                    "Selected slot changed; choose it again");
                const global = oldGlobal === null ? [] : await decode(oldGlobal);
                assert(Array.isArray(global),"Invalid save index");
                // The list is the displayed snapshot. Refuse an unexpected slot
                // metadata update rather than overwrite another session's save.
                assert(JSON.stringify(global[slot] || null) === JSON.stringify(DataManager.savefileInfo(slot) || null),
                    "Selected slot metadata changed; choose again");
                // Global info can still be saving after a normal/auto save.
                // Abort if an in-memory entry has not reached persistent storage.
                for (let i=0;i<DataManager._globalInfo.length;i++) {
                    const info=DataManager._globalInfo[i];
                    if (info) assert(JSON.stringify(info) === JSON.stringify(global[i] || null),
                        "Another save is pending; please try again");
                }
                const candidate = captureCandidate(id,slot);
                const newSlot = await StorageManager.jsonToZip(candidate.json);
                await validateSave(newSlot,id,slot);
                global[slot] = candidate.info;
                const newGlobal = await encode(global);
                const j = {version:1,slot,oldSlot,oldGlobal,newSlot,newGlobal};
                let journalReady=false;
                try {
                    await StorageManager.saveObject(JOURNAL,j);
                    assert(journalEquals(await getJournal(),j),"Backup verification failed");
                    journalReady=true;
                    assert((await inspectJournal(j)).old,"Storage changed before commit");
                    await writeRaw(name,newSlot);
                    // Never replace an index that another writer changed.
                    assert((await readRaw("global")) === oldGlobal,"Save index changed before commit");
                    await writeRaw("global",newGlobal);
                    assert((await inspectJournal(j)).committed,"Commit verification failed");
                    await validateSave(await readRaw(name),id,slot);
                } catch(e) {
                    if (journalReady) {
                        try { await rollback(j); }
                        catch(rollbackError) {
                            recoveryBlocked=true;
                            report("Rollback could not be completed; backup retained",rollbackError);
                            throw new Error("Recovery blocked: " + rollbackError.message);
                        }
                    } else {
                        // No user slot or index has been modified. Remove only
                        // our own verifiable staging record, otherwise retain it.
                        try {
                            const found=await getJournal();
                            if (found && journalEquals(found,j)) await clearJournal(j);
                            else if (found) recoveryBlocked=true;
                        } catch(cleanupError) { recoveryBlocked=true;report("Backup stage failed",cleanupError); }
                    }
                    throw e;
                }
                // Commit point reached. Never roll it back just because cleanup
                // or auto-load fails. At next boot an exact committed journal
                // will be recognized and removed.
                DataManager._globalInfo[slot]=candidate.info;
                try { await clearJournal(j); }
                catch(e) { recoveryBlocked=true; report("Commit succeeded; recovery record retained",e); }
                return {slot,id,zip:newSlot};
            });
        } finally { saving=false; }
    }

    // Persist the mode in standard save-list metadata, in addition to the
    // authoritative Game_System value. The ordinary save and the verified
    // difficulty-change transaction both use makeSavefileInfo.
    const makeSavefileInfo = DataManager.makeSavefileInfo;
    DataManager.makeSavefileInfo = function() {
        const info = makeSavefileInfo.apply(this, arguments);
        info[KEY] = current();
        return info;
    };

    // V01-V03 saves can already contain a difficulty in their save body
    // without a difficulty field in global metadata. Read only those visible
    // slots on demand; never load/replace the playing game, write global info,
    // update a journal, or assume that a missing metadata field means Hell.
    const slotDifficultyCache = new WeakMap();
    function slotDifficulty(window, slot, info) {
        if (valid(info[KEY])) return {id:info[KEY]};
        let cache = slotDifficultyCache.get(window);
        if (!cache) { cache=new Map(); slotDifficultyCache.set(window,cache); }
        const existing = cache.get(slot);
        if (existing && existing.info===info) return existing;
        const entry={info,id:null,pending:true};
        cache.set(slot,entry);
        (async()=>{
            try {
                const zip=await readRaw(DataManager.makeSavename(slot));
                const saved=await decode(zip);
                assert(saved && saved.system instanceof Game_System,"Invalid saved system");
                entry.id=normalize(saved.system[KEY]);
            } catch(e) {
                entry.id=null;
            } finally {
                entry.pending=false;
                // Never redraw a destroyed window or a replaced save slot.
                if (SceneManager._scene?._listWindow===window && !window.destroyed &&
                    window.contents && cache.get(slot)===entry && DataManager.savefileInfo(slot)===info) {
                    const i=window.savefileIdToIndex(slot);
                    if (i>=window.topIndex() && i<window.topIndex()+window.maxVisibleItems()) {
                        window.redrawItem(i);
                    }
                }
            }
        })();
        return entry;
    }
    const drawSaveItem=Window_SavefileList.prototype.drawItem;
    Window_SavefileList.prototype.drawItem=function(index) {
        const result=drawSaveItem.apply(this,arguments);
        const slot=this.indexToSavefileId(index), info=DataManager.savefileInfo(slot);
        if (!info) return result;
        const rect=this.itemRectWithPadding(index);
        const w=Math.min(160,rect.width-180);
        if (w<=0) return result;
        const state=slotDifficulty(this,slot,info);
        this.resetTextColor();
        if (valid(state.id) && MODES[state.id].color) this.changeTextColor(MODES[state.id].color);
        this.drawText(valid(state.id)?label(state.id):state.pending?"確認中":"不明",
            rect.x+rect.width-w,rect.y+4,w,"right");
        this.resetTextColor();
        return result;
    };

    // ---- UI (native MZ windows, no external HTML or core edits) ----
    // Same native Options window for both entry points, with separate scene
    // classes so returning from a child retains title vs. in-game context.
    const OPTIONS_HEADER_HEIGHT = 36;
    const OPTIONS_HEADER_SPACE = OPTIONS_HEADER_HEIGHT * 3;

    class Window_MGS_Options extends Window_Options {
        initialize(rect,fromTitle) {
            this._fromTitle=!!fromTitle;
            super.initialize(rect);
        }
        makeCommandList() {
            this.addCommand("BGM","bgmVolume");
            this.addCommand("ジングル","meVolume");
            this.addCommand("SE","seVolume");
            this.addCommand("難易度設定",SYMBOL,this._fromTitle || canChange());
        }
        overallHeight() {
            return super.overallHeight()+OPTIONS_HEADER_SPACE;
        }
        itemRect(index) {
            const r=super.itemRect(index);
            r.y+=OPTIONS_HEADER_HEIGHT*(index===3 ? 3 : 2);
            return r;
        }
        drawAllItems() {
            super.drawAllItems();
            const x=this.itemPadding(), w=this.innerWidth-x*2;
            const y=-this.scrollBaseY();
            this.resetFontSettings();
            this.changePaintOpacity(true);
            this.drawText("オプション",x,y,w,"center");
            this.changeTextColor(ColorManager.systemColor());
            this.contents.fontSize=22;
            this.drawText("サウンド",x,y+OPTIONS_HEADER_HEIGHT,w,"left");
            this.drawText("難易度",x,y+OPTIONS_HEADER_HEIGHT*2+3*this.itemHeight(),w,"left");
            this.resetFontSettings();
        }
        statusText(index) {
            if (this.commandSymbol(index)===SYMBOL) {
                return label(this._fromTitle ? titleMode : current())+" ＞";
            }
            return super.statusText(index);
        }
        processOk() {
            if (this.currentSymbol()===SYMBOL) {
                Window_Command.prototype.processOk.call(this);
            } else {
                super.processOk();
            }
        }
        cursorRight() {
            if (this.currentSymbol()!==SYMBOL) super.cursorRight();
        }
        cursorLeft() {
            if (this.currentSymbol()!==SYMBOL) super.cursorLeft();
        }
    }

    class Scene_MGS_Options extends Scene_Options {
        isFromTitle() { return false; }
        optionsWindowRect() {
            const w=Math.min(460,Graphics.boxWidth-24);
            const h=this.calcWindowHeight(4,true)+OPTIONS_HEADER_SPACE;
            return new Rectangle((Graphics.boxWidth-w)/2,(Graphics.boxHeight-h)/2,w,h);
        }
        maxCommands() { return 4; }
        createOptionsWindow() {
            this._optionsWindow=new Window_MGS_Options(this.optionsWindowRect(),this.isFromTitle());
            this._optionsWindow.setHandler("cancel",this.popScene.bind(this));
            this._optionsWindow.setHandler(SYMBOL,this.commandDifficulty.bind(this));
            this.addWindow(this._optionsWindow);
            if (SceneManager.isPreviousScene(Scene_MGS_Difficulty)) {
                this._optionsWindow.selectSymbol(SYMBOL);
            }
        }
        commandDifficulty() {
            if (!this.isFromTitle() && !canChange()) {
                SoundManager.playBuzzer();
                this._optionsWindow.refresh();
                this._optionsWindow.activate();
                return;
            }
            SceneManager.push(Scene_MGS_Difficulty);
            SceneManager.prepareNextScene(this.isFromTitle());
        }
    }
    class Scene_MGS_TitleOptions extends Scene_MGS_Options {
        isFromTitle() { return true; }
    }
    class Scene_MGS_GameOptions extends Scene_MGS_Options {}

    Scene_Title.prototype.commandOptions=function() {
        this._commandWindow.close();
        SceneManager.push(Scene_MGS_TitleOptions);
    };
    // TitleInput authenticates any hidden entry first, then calls this only
    // for a normal new game. The gallery and Continue have their own handlers.
    Scene_Title.prototype.commandMgsNormalNewGame=function() {
        this._commandWindow.close();
        SceneManager.push(Scene_MGS_Difficulty);
        SceneManager.prepareNextScene(true,true);
    };
    // Fallback for development builds without TitleInput. The production
    // TitleInput owns commandNewGame and calls the normal-only hook above.
    if (!PluginManager.parameters("TitleInput") || !Object.keys(PluginManager.parameters("TitleInput")).length) {
        Scene_Title.prototype.commandNewGame=Scene_Title.prototype.commandMgsNormalNewGame;
    }
    Scene_Menu.prototype.commandOptions=function() {
        SceneManager.push(Scene_MGS_GameOptions);
    };

    class Window_MGS_Difficulty extends Window_Command {
        makeCommandList() {
            for (const id of [3,2,1]) this.addCommand(MODES[id].name,"mode",true,id);
        }
        itemHeight() { return 82; }
        drawItem(index) {
            const r=this.itemRectWithPadding(index);
            const id=this._list[index].ext;
            const p=MODES[id];
            this.resetTextColor();
            if (p.color) this.changeTextColor(p.color);
            this.drawText(p.name,r.x+8,r.y+3,r.width-16);
            this.resetTextColor();
            this.contents.fontSize=21;
            this.drawText(p.desc,r.x+8,r.y+39,r.width-16);
            this.resetFontSettings();
        }
    }
    class Window_MGS_Confirm extends Window_Command {
        makeCommandList() {
            this.addCommand("はい","yes");
            this.addCommand("いいえ","no");
        }
    }
    class Scene_MGS_Difficulty extends Scene_MenuBase {
        prepare(fromTitle,newGame=false) { this._fromTitle=fromTitle; this._newGame=!!newGame; }
        create() {
            super.create();
            const w=Math.min(620,Graphics.boxWidth-24), x=(Graphics.boxWidth-w)/2;
            this._heading=new Window_Help(new Rectangle(x,56,w,68));
            this._heading.setText(this._newGame?"難易度設定":"難易度設定　現在："+label(this._fromTitle?titleMode:current()));
            this.addWindow(this._heading);
            this._choices=new Window_MGS_Difficulty(new Rectangle(x,136,w,3*82+24));
            this._choices.setHandler("mode",this.choose.bind(this));
            this._choices.setHandler("cancel",this.popScene.bind(this));
            this._choices.selectExt(this._fromTitle?titleMode:current());
            this.addWindow(this._choices);
            this._note=new Window_Help(new Rectangle(x,418,w,110));
            this._note.setText(this._fromTitle?"難易度はゲーム中でも変更できます。":"難易度変更後、セーブして自動で再開します。\n現在の進行状況を引き継ぎます。");
            this.addWindow(this._note);
            this._working=false;
        }
        popScene() {
            if (!this._working && !this._startingNewGame) super.popScene();
        }
        startNewGame() {
            if (this._startingNewGame) return;
            this._startingNewGame=true;
            // Same MZ standard setup path, with the selected title preference
            // already set before Game_System.initialize and checkpoints.
            DataManager.setupNewGame();
            this._choices.close();
            this.fadeOutAll();
            Input.clear(); TouchInput.clear();
            SceneManager.clearStack();
            SceneManager.goto(Scene_Map);
        }
        async choose() {
            if (this._working || this._startingNewGame) return;
            const id=this._choices.currentExt();
            if (this._fromTitle) {
                if (id===titleMode) {
                    if (this._newGame) return this.startNewGame();
                    return this.popScene();
                }
                this._working=true;
                try {
                    await setTitle(id);
                } catch(e) {
                    report("Title mode save failed",e);
                    this._note.setText("設定を保存できませんでした。\nもう一度お試しください。");
                    SoundManager.playBuzzer(); this._choices.activate();
                    return;
                } finally { this._working=false; }
                if (this._newGame) return this.startNewGame();
                this.popScene();
            } else {
                if (id===current()) return this.popScene();
                if (!canChange()) {
                    SoundManager.playBuzzer(); this._note.setText("現在は難易度を変更できません。");
                    this._choices.activate(); return;
                }
                SceneManager.push(Scene_MGS_DifficultySave);
                SceneManager.prepareNextScene(id);
            }
        }
    }
    class Scene_MGS_DifficultySave extends Scene_Save {
        prepare(id) { this._id=id; }
        create() {
            super.create();
            this._busy=false;
            const w=Math.min(540,Graphics.boxWidth-40), x=(Graphics.boxWidth-w)/2, y=156;
            this._confirmText=new Window_Help(new Rectangle(x,y,w,110));
            this.addWindow(this._confirmText); this._confirmText.hide();
            this._confirm=new Window_MGS_Confirm(new Rectangle(x,y+110,w,this.calcWindowHeight(2,true)));
            this._confirm.setHandler("yes",this.confirmSave.bind(this));
            this._confirm.setHandler("no",this.cancelConfirmation.bind(this));
            this._confirm.setHandler("cancel",this.cancelConfirmation.bind(this));
            this.addWindow(this._confirm); this._confirm.hide(); this._confirm.deactivate();
        }
        helpWindowText() { return label(current())+" → "+label(this._id)+"　セーブ先を選択してください。"; }
        onSavefileOk() {
            if (this._busy || !canChange()) {
                SoundManager.playBuzzer(); this._listWindow.activate(); return;
            }
            const slot=this.savefileId();
            if (slot<=0 || !this.isSavefileEnabled(slot)) return this.onSaveFailure();
            this._selectedSlot=slot;
            this._existing=!!DataManager.savefileInfo(slot)||StorageManager.exists(DataManager.makeSavename(slot));
            this._confirmText.setText("ファイル "+slot+" に"+(this._existing?"上書き":"保存")+"します。\n難易度を変更して再開しますか？");
            this._confirmText.show(); this._confirm.show();
            this._confirm.selectSymbol("no"); this._confirm.activate();
            this._listWindow.deactivate();
        }
        cancelConfirmation() {
            if (this._busy) return;
            this._confirm.hide(); this._confirm.deactivate(); this._confirmText.hide();
            this._listWindow.activate();
        }
        popScene() {
            if (this._busy) return;
            if (this._confirm && this._confirm.visible) this.cancelConfirmation();
            else super.popScene();
        }
        async confirmSave() {
            if (this._busy) return;
            this._busy=true;
            this._confirm.hide(); this._confirm.deactivate(); this._confirmText.hide();
            this._listWindow.deactivate();
            this._helpWindow.setText("セーブデータを保存・確認しています…");
            try {
                const result=await changeSave(this._id,this._selectedSlot,this._existing);
                pendingResume=result;
                SoundManager.playSave();
                this._helpWindow.setText("保存完了。ゲームを再開します…");
                Input.clear(); TouchInput.clear();
                SceneManager.clearStack();
                SceneManager.goto(Scene_Load);
            } catch(e) {
                report("Save aborted",e);
                SoundManager.playBuzzer();
                this._helpWindow.setText(recoveryBlocked
                    ?"変更中止。復旧用バックアップを保護しました。"
                    :"保存できませんでした。難易度は変更されていません。");
                this._listWindow.refresh(); this._listWindow.activate();
            } finally { this._busy=false; }
        }
    }
    // Use the actual Scene_Load (not a shortcut or map setup), retaining the
    // arena legacy recovery, CheckpointSystem, standard onAfterLoad/audio and
    // map-version logic. All MZ game objects are reconstructed by DataManager.
    const startLoad=Scene_Load.prototype.start;
    Scene_Load.prototype.start=function() {
        startLoad.apply(this,arguments);
        if (!pendingResume) return;
        const request=pendingResume; pendingResume=null;
        this._mgsAutoBusy=true;
        this._listWindow.selectSavefile(request.slot);
        this._listWindow.deactivate();
        this._helpWindow.setText("セーブデータを読み込んでいます…");
        (async()=>{
            assert(await readRaw(DataManager.makeSavename(request.slot))===request.zip,
                "Saved data changed before auto-load");
            const result=await DataManager.loadGame(request.slot);
            assert(result!==false && current()===request.id &&
                $gameSystem.savefileId()===request.slot,"Automatic load failed");
            Input.clear(); TouchInput.clear();
            this.onLoadSuccess();
        })().catch(e=>{
            report("Automatic load failed; committed save retained",e);
            this._mgsAutoFailed=true;
            this._helpWindow.setText("自動ロード失敗。保存済みです。再度ロードしてください。");
            this._listWindow.refresh(); this._listWindow.activate();
            SoundManager.playBuzzer();
        }).finally(()=>{ this._mgsAutoBusy=false; });
    };
    const loadPop=Scene_Load.prototype.popScene;
    Scene_Load.prototype.popScene=function() {
        if (this._mgsAutoBusy) return;
        if (this._mgsAutoFailed) { SceneManager.goto(Scene_Title); return; }
        return loadPop.apply(this,arguments);
    };
})();
