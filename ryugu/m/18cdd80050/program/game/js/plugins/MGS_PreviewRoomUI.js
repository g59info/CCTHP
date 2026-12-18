/*:
 * @target MZ
 * @plugindesc v2.4 ギャラリールームの表示・動画再生・タイトルメニュー
 * @author OpenAI
 *
 * @param BackLabel
 * @text 戻る項目の表示名
 * @type string
 * @desc 画面下部の戻る項目に表示する文字です。
 * @default タイトルへ戻る
 *
 * @param Movie1
 * @text 動画1（左上）
 * @type string
 * @desc moviesフォルダ内の動画ファイル名を拡張子なしで指定します。
 * @default MGS_Lesson_01
 *
 * @param Movie2
 * @text 動画2（右上）
 * @type string
 * @desc moviesフォルダ内の動画ファイル名を拡張子なしで指定します。
 * @default MGS_Lesson_02
 *
 * @param Movie3
 * @text 動画3（左下）
 * @type string
 * @desc moviesフォルダ内の動画ファイル名を拡張子なしで指定します。
 * @default MGS_Lesson_03
 *
 * @param Movie4
 * @text 動画4（右下）
 * @type string
 * @desc moviesフォルダ内の動画ファイル名を拡張子なしで指定します。
 * @default MGS_Lesson_04
 *
 * @param Thumbnail1
 * @text サムネイル1（左上）
 * @type file
 * @dir img/pictures/
 * @desc 動画一覧に表示する画像を選択します。未設定の場合は各講のタイトル画像を表示します。
 * @default
 *
 * @param Thumbnail2
 * @text サムネイル2（右上）
 * @type file
 * @dir img/pictures/
 * @desc 動画一覧に表示する画像を選択します。未設定の場合は各講のタイトル画像を表示します。
 * @default
 *
 * @param Thumbnail3
 * @text サムネイル3（左下）
 * @type file
 * @dir img/pictures/
 * @desc 動画一覧に表示する画像を選択します。未設定の場合は各講のタイトル画像を表示します。
 * @default
 *
 * @param Thumbnail4
 * @text サムネイル4（右下）
 * @type file
 * @dir img/pictures/
 * @desc 動画一覧に表示する画像を選択します。未設定の場合は各講のタイトル画像を表示します。
 * @default
 *
 * @param CursorColor
 * @text 選択枠の色
 * @type string
 * @desc 動画一覧と戻る項目の選択枠の色を #RRGGBB 形式で指定します。#7F7F7F は標準の色です。
 * @default #7F7F7F
 *
 * @help
 * ギャラリールームに動画一覧を表示します。
 *
 * ■ 使用方法
 * プラグイン管理で有効にしてください。
 * 最終講の視聴完了後、タイトルメニューに「ギャラリー」が表示されます。
 * 「ギャラリー」からマップID 010へ移動します。
 * 解放状態はセーブデータとは別に設定データへ保存されます。
 * 解放処理には対応版の EndingCredits.js を使用してください。
 * ギャラリールーム内ではセーブできません。
 * 方向キーまたはタッチで項目を選択できます。
 * 動画を決定すると再生し、終了後は動画一覧に戻ります。
 * 動画の再生にはMZ標準のムービー機能を使用します。
 *
 * ■ パラメータ
 * 戻る項目の表示名：画面下部に表示する文字を設定します。
 * 動画1～4：左上、右上、左下、右下の順に設定します。
 * 動画ファイル名は拡張子を除いて入力してください。
 * 例：Sample.mp4 と Sample.webm の場合は Sample と入力します。
 *
 * サムネイル1～4：img/pictures/ 内の画像を選択します。
 * 左上、右上、左下、右下の順に対応します。
 * 推奨比率は16:9です。画像の縦横比を保って表示します。
 * 未設定の枠は各講のタイトル画像を表示します。
 * 指定した画像の透過を維持し、選択枠は画像の表示範囲に合わせます。
 *
 * 選択枠の色：#RRGGBB 形式で指定します。
 * 例：#FFFFFF（白）、#FFD700（金）、#00FFFF（水色）。
 * 未設定・無効な値・#7F7F7F の場合は標準のカーソル色を使用します。
 *
 * 再生開始時はBGM・BGSを0.5秒でフェードアウトします。
 * 再生中のキャンセル時は映像と音声を0.3秒でフェードアウトします。
 * 動画音声のフェードは端末の音量制御に対応する場合に有効です。
 * キャンセル後は一覧へ0.3秒でフェードインします。
 * 再生終了後は元の選択位置に戻り、BGM・BGSを再生前の位置から
 * 1秒でフェードインします。
 * 戻る項目を決定するとタイトル画面に戻ります。
 */
(() => {
    'use strict';
    const params = PluginManager.parameters('MGS_PreviewRoomUI');
    const backLabel = params.BackLabel ?? 'タイトルへ戻る';
    const movieNames = Object.freeze([1,2,3,4].map(n =>
        String(params[`Movie${n}`] ?? `MGS_Lesson_0${n}`).trim().replace(/\.(mp4|webm)$/i, '')
    ));
    const thumbnailNames = Object.freeze([1,2,3,4].map(n =>
        String(params[`Thumbnail${n}`] ?? '').trim()
    ));
    const cursorColor = String(params.CursorColor ?? '#7F7F7F').trim().toUpperCase();
    const cursorBlend = /^#[0-9A-F]{6}$/.test(cursorColor) && cursorColor !== '#7F7F7F'
        ? [1, 3, 5].map(i => parseInt(cursorColor.slice(i, i + 2), 16)).concat(255)
        : null;
    // 解放状態は通常の設定データと一緒に保存・復元する。
    ConfigManager.mgsGalleryUnlocked = false;
    const _makeConfigData = ConfigManager.makeData;
    ConfigManager.makeData = function() {
        const config = _makeConfigData.apply(this, arguments);
        config.mgsGalleryUnlocked = this.mgsGalleryUnlocked === true;
        return config;
    };
    const _applyConfigData = ConfigManager.applyData;
    ConfigManager.applyData = function(config) {
        _applyConfigData.apply(this, arguments);
        this.mgsGalleryUnlocked = config.mgsGalleryUnlocked === true;
    };
    ConfigManager.unlockMgsGallery = function() {
        this.mgsGalleryUnlocked = true;
        // MZ標準の設定保存先を使用し、完了を待てるPromiseを返す。
        return StorageManager.saveObject('config', this.makeData());
    };
    const isGalleryUnlocked = () => ConfigManager.mgsGalleryUnlocked === true;
    const MAP_ID = 10;
    const ROOM_AUDIO_OUT = 30;
    const MOVIE_CANCEL_OUT = 18;
    const ROOM_VIDEO_IN = 18;
    const ROOM_AUDIO_IN = 1; // seconds
    let returningToTitle = false;
    let enteringGallery = false;
    const isRoom = () => !!$gameMap && $gameMap.mapId() === MAP_ID;
    // 既存マップのサムネイル領域（48pxタイル、17×13）を保持。
    const slots = [
        [100,144,280,144], [436,144,280,144],
        [100,336,280,144], [436,336,280,144],
        [280,578,256,44]
    ];
    const neighbors = {
        up:    [0,1,0,1,2],
        down:  [2,3,4,4,4],
        left:  [0,0,2,2,4],
        right: [1,1,3,3,4]
    };
    class Window_PreviewRoomLabel extends Window_Base {
        constructor(rect, label) {
            super(rect);
            this._label = label;
            // 小さい戻る枠も文字が欠けないよう、標準の余白を調整。
            this.padding = 6;
            this.createContents();
            this.drawText(label, 0, Math.floor((this.innerHeight - this.lineHeight()) / 2), this.innerWidth, 'center');
        }
    }
    class Window_PreviewRoomSelect extends Window_Selectable {
        constructor(backWindow) {
            super(new Rectangle(0,0,816,624));
            this._backWindow = backWindow;
            this.padding = 0;
            this.createContents();
            this.setBackgroundType(2);
            this._bg = thumbnailNames.some(name => !name) ? ImageManager.loadPicture('Lecture_Background') : null;
            this._titles = thumbnailNames.map((name,i) => ImageManager.loadPicture(name || `Lecture0${i+1}_Title`));
            this._assetsReady = false;
            this._moviePlayback = null;
            this._movieInputWait = false;
            this._movieReturnFrames = 0;
            this.setHandler('ok', this.onPreviewOk.bind(this));
            this.refresh();
            this.select(0);
            this.activate();
        }
        _refreshCursor() {
            super._refreshCursor();
            if (cursorBlend && this._cursorSprite) {
                this._cursorSprite.setBlendColor(cursorBlend);
            }
        }
        movieName(index = this.index()) { return movieNames[index] ?? ''; }
        isCurrentItemEnabled() {
            const index = this.index();
            return index === 4 || (index >= 0 && index < 4 && !!this.movieName(index));
        }
        onPreviewOk() {
            const index = this.index();
            if (this._moviePlayback || this._movieInputWait || Video.isPlaying() || returningToTitle) return;
            if (index === 4) {
                const scene = SceneManager._scene;
                if (!isRoom() || !(scene instanceof Scene_Map)) {
                    this.activate();
                    return;
                }
                this.deactivate();
                returningToTitle = true;
                Input.clear();
                TouchInput.clear();
                scene.fadeOutAll();
                SceneManager.goto(Scene_Title);
                return;
            }
            if (index < 0 || index >= 4) {
                this.activate();
                return;
            }
            const name = this.movieName(index);
            if (!name) {
                this.activate();
                return;
            }
            // 標準のムービー再生と同じ拡張子判定を使用する。
            const ext = typeof Game_Interpreter.prototype.videoFileExt === 'function'
                ? new Game_Interpreter().videoFileExt()
                : (Utils.canPlayWebm() ? '.webm' : '.mp4');
            this.deactivate();
            this._moviePlayback = {
                bgm: AudioManager.saveBgm(),
                bgs: AudioManager.saveBgs(),
                src: 'movies/' + name + ext,
                phase: 'roomFade',
                remaining: ROOM_AUDIO_OUT,
                cancelRequested: false,
                element: null,
                filter: '',
                volume: 1
            };
            AudioManager.fadeOutBgm(ROOM_AUDIO_OUT / 60);
            AudioManager.fadeOutBgs(ROOM_AUDIO_OUT / 60);
        }
        finishMoviePlayback(playback, fadeRoom) {
            // Restore the original video styling and volume before another movie is played.
            if (playback.element) {
                playback.element.style.filter = playback.filter;
                try { playback.element.volume = playback.volume; } catch (_) { /* device restriction */ }
            }
            this._moviePlayback = null;
            if (fadeRoom) {
                const scene = SceneManager._scene;
                if (scene instanceof Scene_Map && isRoom()) scene.startFadeIn(ROOM_VIDEO_IN, false);
                this._movieReturnFrames = ROOM_VIDEO_IN;
            }
            const { bgm, bgs } = playback;
            if (bgm && bgm.name) {
                AudioManager.playBgm(bgm, bgm.pos);
                AudioManager.fadeInBgm(ROOM_AUDIO_IN);
            }
            if (bgs && bgs.name) {
                AudioManager.playBgs(bgs, bgs.pos);
                AudioManager.fadeInBgs(ROOM_AUDIO_IN);
            }
            this._movieInputWait = true;
        }
        updateMoviePlayback() {
            const playback = this._moviePlayback;
            if (playback) {
                if (Input.isTriggered('cancel')) playback.cancelRequested = true;
                if (playback.phase === 'roomFade') {
                    if (--playback.remaining <= 0) {
                        AudioManager.stopBgm();
                        AudioManager.stopBgs();
                        if (playback.cancelRequested) {
                            this.finishMoviePlayback(playback, false);
                        } else {
                            playback.phase = 'playing';
                            Video.play(playback.src);
                        }
                    }
                    return;
                }
                if (!Video.isPlaying()) {
                    // Natural end, including a movie ending during a cancellation fade.
                    this.finishMoviePlayback(playback, playback.phase === 'cancelFade');
                    return;
                }
                if (playback.cancelRequested && !Video._loading && Video._element) {
                    if (playback.phase === 'playing') {
                        playback.phase = 'cancelFade';
                        playback.remaining = MOVIE_CANCEL_OUT;
                        playback.element = Video._element;
                        playback.filter = playback.element.style.filter || '';
                        playback.volume = playback.element.volume;
                    }
                    const element = playback.element;
                    const gain = Math.max(0, --playback.remaining / MOVIE_CANCEL_OUT);
                    // Keep Video's opacity unchanged: MZ uses it to detect playback.
                    const baseFilter = playback.filter && playback.filter !== 'none' ? playback.filter + ' ' : '';
                    element.style.filter = baseFilter + 'brightness(' + gain + ')';
                    try { element.volume = playback.volume * gain; } catch (_) { /* device restriction */ }
                    if (playback.remaining <= 0) {
                        element.pause();
                        Video._onEnd();
                        this.finishMoviePlayback(playback, true);
                    }
                }
                return;
            }
            if (this._movieReturnFrames > 0) this._movieReturnFrames--;
            // Wait until the return fade and held input have both finished.
            if (this._movieInputWait && this._movieReturnFrames === 0 && !Video.isPlaying() &&
                !Input.isPressed('ok') && !Input.isPressed('cancel') && !TouchInput.isPressed()) {
                this._movieInputWait = false;
                this.activate();
            }
        }
        maxItems() { return 5; }
        maxCols() { return 2; }
        thumbnailRect(index) {
            const [sx,sy] = slots[index];
            const x=sx+20, y=sy+4, w=240, h=135;
            const t=this._titles && this._titles[index];
            if (thumbnailNames[index] && t && t.isReady() && t.width>0 && t.height>0) {
                const scale=Math.min(w/t.width,h/t.height);
                const dw=Math.max(1,Math.round(t.width*scale));
                const dh=Math.max(1,Math.round(t.height*scale));
                return new Rectangle(x+Math.floor((w-dw)/2),y+Math.floor((h-dh)/2),dw,dh);
            }
            return new Rectangle(x,y,w,h);
        }
        itemRect(index) {
            if (index>=0 && index<4) return this.thumbnailRect(index);
            if (index === 4 && this._backWindow) {
                // 戻る項目のカーソルはウィンドウ枠の内側に配置する。
                const win = this._backWindow;
                const layer = win.parent;
                const inset = 12;
                return new Rectangle(
                    win.x + (layer ? layer.x : 0) - this.x + inset,
                    win.y + (layer ? layer.y : 0) - this.y + inset,
                    win.width - inset * 2,
                    win.height - inset * 2
                );
            }
            const a=slots[index];
            return a ? new Rectangle(...a) : new Rectangle(0,0,0,0);
        }
        drawAllItems() {
            for (let i=0; i<4; i++) this.drawItem(i);
        }
        drawItemBackground() {} // マップの既存ドット床・背景枠を使う。
        drawItem(index) {
            if (index >= 4 || !this._titles) return;
            const r = this.thumbnailRect(index);
            const {x,y,width:w,height:h}=r;
            const t=this._titles[index], bg=this._bg;
            // 指定画像には下地を描かず、PNGの透明部分を維持する。
            if (!thumbnailNames[index]) this.contents.fillRect(x,y,w,h,'#000000');
            if (thumbnailNames[index] && t.isReady()) {
                this.contents.blt(t,0,0,t.width,t.height,x,y,w,h);
            } else if (!thumbnailNames[index] && bg && bg.isReady() && t.isReady()) {
                this.contents.blt(bg,0,72,816,459,x,y,w,h);
                this.contents.blt(t,0,72,816,459,x,y,w,h);
            } else {
                this.drawText(index === 3 ? '最終講' : `第${index+1}講`,x,y+48,w,'center');
            }
            // 再生マークはUI描画のみ。新規画像は不要。
            if (w<37 || h<32) return;
            const px=x+w-37,py=y+h-32;
            this.contents.fillRect(px,py,25,25,'#888888');
            this.contents.fillRect(px+1,py+1,23,23,'#202020');
            for(let i=0;i<7;i++) this.contents.fillRect(px+9+i,py+6+i,1,13-i*2,'#ffffff');
        }
        update() {
            super.update();
            this.updateMoviePlayback();
            if (!this._assetsReady && this._titles && (!this._bg || this._bg.isReady()) && this._titles.every(b=>b.isReady())) {
                this._assetsReady=true;
                this.refresh();
                this.refreshCursor();
            }
        }
        moveSelection(direction) {
            const current = Math.max(0,this.index());
            this.select(neighbors[direction][current]);
        }
        cursorUp() { this.moveSelection('up'); }
        cursorDown() { this.moveSelection('down'); }
        cursorLeft() { this.moveSelection('left'); }
        cursorRight() { this.moveSelection('right'); }
        cursorPageup() {} // 5項目固定
        cursorPagedown() {}
        isScrollEnabled() { return false; }
        // 動画は表示範囲、戻る項目は従来のタッチ範囲を使う。
        hitTest(x,y) {
            for (let i=0;i<slots.length;i++) {
                const r=i === 4 ? new Rectangle(...slots[i]) : this.itemRect(i);
                if(x>=r.x && x<r.x+r.width && y>=r.y && y<r.y+r.height) return i;
            }
            return -1;
        }
    }
    // タイトルの標準コマンドとウィンドウ配置を利用する。
    const _makeTitleCommands = Window_TitleCommand.prototype.makeCommandList;
    Window_TitleCommand.prototype.makeCommandList = function() {
        _makeTitleCommands.apply(this, arguments);
        if (!isGalleryUnlocked()) return;
        const optionsIndex = this.findSymbol('options');
        this.addCommand('ギャラリー', 'gallery');
        if (optionsIndex >= 0) {
            this._list.splice(optionsIndex, 0, this._list.pop());
        }
    };
    const _titleCommandRect = Scene_Title.prototype.commandWindowRect;
    Scene_Title.prototype.commandWindowRect = function() {
        const rect = _titleCommandRect.apply(this, arguments);
        if (!isGalleryUnlocked()) return rect;
        const extraHeight = this.calcWindowHeight(4, true) - this.calcWindowHeight(3, true);
        rect.y -= extraHeight;
        rect.height += extraHeight;
        return rect;
    };
    const _createTitleCommands = Scene_Title.prototype.createCommandWindow;
    Scene_Title.prototype.createCommandWindow = function() {
        _createTitleCommands.apply(this, arguments);
        if (!isGalleryUnlocked()) return;
        this._commandWindow.setHandler('gallery', () => {
            if (!isGalleryUnlocked()) return;
            // セーブデータを読み込まず、閲覧専用のゲーム状態を用意する。
            DataManager.createGameObjects();
            $gameParty.setupStartingMembers();
            $gameSystem.disableSave();
            $gamePlayer.reserveTransfer(MAP_ID, 16, 12, 2, 0);
            enteringGallery = true;
            this._commandWindow.close();
            this.fadeOutAll();
            SceneManager.goto(Scene_Map);
        });
    };
    const _roomTransferEnd = Scene_Map.prototype.onTransferEnd;
    Scene_Map.prototype.onTransferEnd = function() {
        if (enteringGallery) {
            enteringGallery = false;
            if (isRoom()) {
                AudioManager.stopBgm();
                AudioManager.stopBgs();
            }
        }
        return _roomTransferEnd.apply(this, arguments);
    };
    const _roomShouldAutosave = Scene_Map.prototype.shouldAutosave;
    Scene_Map.prototype.shouldAutosave = function() {
        return !isRoom() && _roomShouldAutosave.apply(this, arguments);
    };
    // ギャラリールームから戻ったときの初期選択位置を設定する。
    const _titleStart = Scene_Title.prototype.start;
    Scene_Title.prototype.start = function() {
        _titleStart.apply(this, arguments);
        if (!returningToTitle) return;
        returningToTitle = false;
        Window_TitleCommand._lastCommandSymbol = 'newGame';
        if (this._commandWindow) this._commandWindow.selectSymbol('newGame');
    };
    const _createAllWindows = Scene_Map.prototype.createAllWindows;
    Scene_Map.prototype.createAllWindows = function() {
        _createAllWindows.apply(this,arguments);
        if(!isRoom()) return;
        this._mgsPreviewTitle = new Window_PreviewRoomLabel(new Rectangle(240,12,336,64),'ギャラリールーム');
        this._mgsPreviewBack = new Window_PreviewRoomLabel(new Rectangle(272,576,272,48),backLabel);
        this.addWindow(this._mgsPreviewTitle);
        this.addWindow(this._mgsPreviewBack);
        this._mgsPreviewSelect = new Window_PreviewRoomSelect(this._mgsPreviewBack);
        // 全画面透明ウィンドウによるWindowLayerのステンシル遮蔽を回避。
        // Window_Base本来のウィンドウスキン・カーソルは維持する。
        this.addChild(this._mgsPreviewSelect);
    };
    const _canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() {
        return !isRoom() && _canMove.apply(this,arguments);
    };
    const _triggerAction = Game_Player.prototype.triggerAction;
    Game_Player.prototype.triggerAction = function() {
        return !isRoom() && _triggerAction.apply(this,arguments);
    };
    const _processMapTouch = Scene_Map.prototype.processMapTouch;
    Scene_Map.prototype.processMapTouch = function() {
        if(!isRoom()) return _processMapTouch.apply(this,arguments);
    };
    const _isMenuEnabled = Scene_Map.prototype.isMenuEnabled;
    Scene_Map.prototype.isMenuEnabled = function() {
        return !isRoom() && _isMenuEnabled.apply(this,arguments);
    };
    const _updateVisibility = Sprite_Character.prototype.updateVisibility;
    Sprite_Character.prototype.updateVisibility = function() {
        _updateVisibility.apply(this,arguments);
        if(isRoom() && (this._character === $gamePlayer || this._character instanceof Game_Follower)) this.visible=false;
    };
})();
