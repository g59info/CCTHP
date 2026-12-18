/*:
 * @target MZ
 * @plugindesc v1.4.3 スタッフロールとFin.、最終講再生による終了演出
 * @author Null.GPT
 * @param credits
 * @text クレジット本文
 * @desc 複数行で編集できます。[役職]、#大見出し、通常行は名前、空行は余白。
 * @type note
 * @default "[DIRECTOR]\nNull.GPT\n\n[GAME DESIGN]\nNull.GPT\n\n[SCENARIO]\nNull.GPT\n\n[PROGRAMMING]\nNull.GPT\n\n[ART DIRECTION & MAP DESIGN]\nNull\n\n[SOUND DESIGN]\nNull\n\n#ASSET CREDITS\n\n[GRAPHICS]\nマルムギコウジ\nElectric Lemon\n\n[MUSIC & SOUND EFFECTS]\nみそか（PANICPUMPKIN）\nもみじば（もみじばミュージック）\nイワシロ音楽素材\nユーフルカ（YouFulca）\nFC音工場\nこんとどぅふぇ\n\n[SOUND CREATION TOOLS]\nAMIX（EASY 8BIT ENV）\nChris Portka（8bit-sfx）\n\n[SPECIAL THANKS]\nNull.GPT\n\n[GAME ENGINE]\nRPG Maker MZ"
 * @param copyrightText
 * @text 著作権・最終表記
 * @desc クレジット末尾に表示する文章。複数行で編集できます。
 * @type note
 * @default "© 2026 G59. All Rights Reserved.\nPowered by BEverse."
 * @param bgm
 * @text エンディングBGM
 * @type file
 * @dir audio/bgm/
 * @default ST5_ED_StaffRoll
 * @param volume
 * @text BGM音量
 * @type number
 * @min 0
 * @max 100
 * @default 80
 * @param textDelaySeconds
 * @text 文字開始待ち時間（秒）
 * @type number
 * @min 0
 * @max 600
 * @decimals 1
 * @default 0
 * @param bgmDelaySeconds
 * @text BGM開始待ち時間（秒）
 * @type number
 * @min 0
 * @max 600
 * @decimals 1
 * @default 0
 * @param scrollSeconds
 * @text スクロール時間（秒）
 * @type number
 * @min 1
 * @max 600
 * @decimals 1
 * @default 80
 * @param holdSeconds
 * @text Fin.操作解禁時間（秒）
 * @type number
 * @min 0
 * @max 60
 * @decimals 1
 * @default 5
 * @param fadeSeconds
 * @text フェードアウト時間（秒）
 * @type number
 * @min 0.1
 * @max 60
 * @decimals 1
 * @default 5
 * @param roleSize
 * @text 役職文字サイズ
 * @type number
 * @min 12
 * @max 64
 * @default 22
 * @param nameSize
 * @text 名前文字サイズ
 * @type number
 * @min 12
 * @max 64
 * @default 28
 * @param headingSize
 * @text 大見出し文字サイズ
 * @type number
 * @min 12
 * @max 80
 * @default 32
 * @param footerSize
 * @text 著作権文字サイズ
 * @type number
 * @min 12
 * @max 64
 * @default 22
 * @param roleColor
 * @text 役職文字色
 * @desc #RRGGBB形式で指定します（例：#FFD700）。
 * @type string
 * @default #c8c8c8
 * @param nameColor
 * @text 名前文字色
 * @desc #RRGGBB形式で指定します（例：#FFD700）。
 * @type string
 * @default #ffffff
 * @param headingColor
 * @text 大見出し文字色
 * @desc #RRGGBB形式で指定します（例：#FFD700）。
 * @type string
 * @default #ffffff
 * @param footerColor
 * @text 著作権文字色
 * @desc #RRGGBB形式で指定します（例：#FFD700）。
 * @type string
 * @default #ffffff
 * @param lineGap
 * @text 行間（px）
 * @type number
 * @min 0
 * @max 80
 * @default 8
 * @param blockGap
 * @text 項目間隔（px）
 * @type number
 * @min 0
 * @max 200
 * @default 48
 * @param finSize
 * @text Fin.文字サイズ
 * @type number
 * @min 16
 * @max 160
 * @default 64
 * @param finFont
 * @text Fin.フォント
 * @type string
 * @default Georgia, Times New Roman, serif
 * @param touchOk
 * @text 画面タップで終了
 * @type boolean
 * @default true
 * @command start
 * @text スタッフロール開始
 * @desc 専用画面に移動し、終了後に最終講を再生してタイトルへ戻ります。
 * @help
 * EndingCredits.js v1.4.2
 * ラストイベントの最後に「スタッフロール開始」を実行してください。
 * BGMは本プラグインで再生するため別途BGM再生は不要です。
 * 本文: [役職] / #大見出し / 通常行は名前 / 空行は項目間隔。
 * 著作権・最終表記は別パラメータで編集します。旧版の@行は自動移行します。
 * スタッフロール中は曲を終端まで再生し、必要なら先頭から再生します。
 * Fin.到達後は再ループせず、最低表示時間後に決定または曲終了で終了。
 * 音源が終了間際の場合、手動終了時にも自然終端を越えて再生しません。
 * 非アクティブ時はスタッフロールと専用BGMを一時停止します。
 * Fin.終了後は黒180F → 最終講（MZ標準） → 白30F → 黒180F → タイトル。
 * 白画面は既存の img/pictures/MGS_Lesson_WhiteHold.png を利用します。
 * 既存シーンやプラグインへの上書きはありません。
 */
(() => {
    'use strict';
    const plugin = 'EndingCredits';
    const p = PluginManager.parameters(plugin);
    const num = (key, def, min, max) => {
        const raw = p[key];
        const v = raw === undefined || raw === '' ? def : Number(raw);
        return Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : def;
    };
    const DEFAULT_CREDITS = `[DIRECTOR]
Null.GPT

[GAME DESIGN]
Null.GPT

[SCENARIO]
Null.GPT

[PROGRAMMING]
Null.GPT

[ART DIRECTION & MAP DESIGN]
Null

[SOUND DESIGN]
Null

#ASSET CREDITS

[GRAPHICS]
マルムギコウジ
Electric Lemon

[MUSIC & SOUND EFFECTS]
みそか（PANICPUMPKIN）
もみじば（もみじばミュージック）
イワシロ音楽素材
ユーフルカ（YouFulca）
FC音工場
こんとどぅふぇ

[SOUND CREATION TOOLS]
AMIX（EASY 8BIT ENV）
Chris Portka（8bit-sfx）

[SPECIAL THANKS]
Null.GPT

[GAME ENGINE]
RPG Maker MZ`;
    const DEFAULT_FOOTER = `© 2026 G59. All Rights Reserved.
Powered by BEverse.`;
    function readNote(raw, fallback) {
        if (raw === undefined || raw === null || raw === "") return fallback;
        let value = String(raw);
        // MZ note parameters can contain JSON-encoded text or literal escapes.
        for (let i = 0; i < 3; i++) {
            try {
                const decoded = JSON.parse(value);
                if (typeof decoded !== 'string' || decoded === value) break;
                value = decoded;
            } catch (_) { break; }
        }
        value = value.replace(/\\r\\n|\\n|\\r/g, '\n').replace(/\r\n?/g, '\n');
        return value;
    }
    const originalLines = readNote(p.credits, DEFAULT_CREDITS).split('\n');
    const legacyFooter = originalLines.filter(line => line.trim().startsWith('@')).map(line => line.trim().slice(1).trim()).filter(Boolean);
    const footer = readNote(p.copyrightText, legacyFooter.length ? legacyFooter.join('\n') : DEFAULT_FOOTER);
    const footerLines = footer.split('\n');
    const duplicates = new Set([...DEFAULT_FOOTER.split('\n'), ...footerLines.map(line => line.trim()).filter(Boolean)]);
    const body = originalLines.filter(line => !line.trim().startsWith('@') && !duplicates.has(line.trim())).join('\n').trim();
    const readColor = (key, fallback) => {
        const value = String(p[key] || "").trim();
        return /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
    };
    const cfg = {
        roleColor: readColor('roleColor', '#c8c8c8'),
        nameColor: readColor('nameColor', '#ffffff'),
        headingColor: readColor('headingColor', '#ffffff'),
        footerColor: readColor('footerColor', '#ffffff'),

        credits: body,
        footer,
        bgm: p.bgm === undefined ? 'ST5_ED_StaffRoll' : p.bgm,
        volume: num('volume', 80, 0, 100),
        textDelay: Math.round(num('textDelaySeconds', 0, 0, 600) * 60),
        bgmDelay: Math.round(num('bgmDelaySeconds', 0, 0, 600) * 60),
        scroll: num('scrollSeconds', 80, 1, 600) * 60,
        hold: num('holdSeconds', 5, 0, 60) * 60,
        fade: num('fadeSeconds', 5, 0.1, 60) * 60,
        role: num('roleSize', 22, 12, 64),
        name: num('nameSize', 28, 12, 64),
        heading: num('headingSize', 32, 12, 80),
        footerSize: num('footerSize', 22, 12, 64),
        line: num('lineGap', 8, 0, 80),
        block: num('blockGap', 48, 0, 200),
        fin: num('finSize', 64, 16, 160),
        finFont: p.finFont || 'Georgia, Times New Roman, serif',
        touch: p.touchOk !== 'false'
    };
    // Approved B mock, measured in MZ update frames (60 F/s).
    const finalLesson = { before: 180, white: 30, after: 180 };
    class Scene_EndingCredits extends Scene_Base {
        create() {
            super.create();
            this._phase = 'waiting';
            this._clock = 0;
            this._audioStarted = false;
            this._elapsed = 0;
            this._audioEnded = false;
            this._audio = null;
            this._disposed = false;
            this._releaseSeen = false;
            this._focusPaused = false;
            this._resumeOffset = null;
            this._passToken = 0;
            this._manualFade = false;
            this._ownedBitmaps = [];
            this._rows = [];
            this._makeLayout();
            // Preload during scene creation; Scene_Base.isReady waits for images.
            this._lessonWhite = new Sprite(ImageManager.loadPicture("MGS_Lesson_WhiteHold"));
            this._lessonWhite.visible = false;
            this.addChild(this._lessonWhite);
            this._lessonVideoElement = null;
            this._onLessonPlaying = null;
            this._gallerySavePending = false;
        }
        _makeLayout() {
            const w = Graphics.width, h = Graphics.height;
            const black = new Bitmap(1, 1);
            black.fillAll('#000000');
            this._ownedBitmaps.push(black);
            const bg = new Sprite(black);
            bg.scale.set(w, h);
            this.addChild(bg);
            this._roll = new Sprite();
            this.addChild(this._roll);
            let y = h + 8;
            for (const source of cfg.credits.split(/\r?\n/)) {
                const line = source.trim();
                if (!line) { y += cfg.block; continue; }
                let text = line, size = cfg.name, color = cfg.nameColor;
                if (/^\[.*\]$/.test(line)) { text = line.slice(1, -1); size = cfg.role; color = cfg.roleColor; }
                else if (line.startsWith('#')) { text = line.slice(1).trim(); size = cfg.heading; color = cfg.headingColor; }
                else if (line.startsWith('@')) { text = line.slice(1).trim(); size = cfg.footerSize; color = cfg.footerColor; }
                const row = this._makeText(text, size, color, false);
                row.y = y;
                y += row.bitmap.height + cfg.line;
                this._roll.addChild(row);
                this._rows.push(row);
            }
            // Footer is a separate editable parameter; always laid out before Fin.
            if (cfg.footer.trim()) {
                y += cfg.block;
                for (const source of cfg.footer.split('\n')) {
                    const line = source.trim();
                    if (!line) { y += cfg.block; continue; }
                    const row = this._makeText(line, cfg.footerSize, cfg.footerColor, false);
                    row.y = y;
                    y += row.bitmap.height + cfg.line;
                    this._roll.addChild(row);
                    this._rows.push(row);
                }
            }
            this._fin = this._makeText('Fin.', cfg.fin, '#ffffff', true);
            // A full half-screen gap after the final credit ensures it has exited
            // above the screen when Fin. reaches the center.
            this._fin.y = y + h / 2 + cfg.block;
            this._roll.addChild(this._fin);
            this._rows.push(this._fin);
            this._distance = this._fin.y + this._fin.bitmap.height / 2 - h / 2;
            this._roll.y = 0;
            this._roll.visible = false;
        }
        _makeText(text, size, color, fin) {
            const width = Math.max(1, Graphics.width - 48);
            const height = Math.ceil(size * 1.65);
            const bitmap = new Bitmap(width, height);
            bitmap.fontFace = fin ? cfg.finFont : $gameSystem.mainFontFace();
            bitmap.fontSize = size;
            bitmap.fontItalic = fin;
            bitmap.textColor = color;
            bitmap.outlineWidth = 0;
            while (bitmap.measureTextWidth(text) > width - 12 && bitmap.fontSize > 10) bitmap.fontSize--;
            bitmap.drawText(text, 0, 0, width, height, 'center');
            this._ownedBitmaps.push(bitmap);
            const sprite = new Sprite(bitmap);
            sprite.x = (Graphics.width - width) / 2;
            return sprite;
        }
        start() {
            super.start();
            AudioManager.stopAll();
            Input.clear();
            TouchInput.clear();
            if (cfg.bgm) {
                this._audio = AudioManager.createBuffer('bgm/', cfg.bgm);
                this._audio.volume = AudioManager.bgmVolume * cfg.volume / 10000;
                this._audio.pitch = 1;
                this._audio.pan = 0;
            } else {
                this._audioEnded = true;
            }
            this._onBlur = () => this._pauseForFocus();
            this._onFocusChange = () => this._syncFocus();
            window.addEventListener('blur', this._onBlur);
            window.addEventListener('focus', this._onFocusChange);
            document.addEventListener('visibilitychange', this._onFocusChange);
            if (this._syncFocus()) this._updateAudioStart();
            if (cfg.textDelay === 0) {
                this._roll.visible = true;
                this._phase = 'scroll';
            }
        }
        _playPass(offset = 0) {
            if (!this._audio || this._disposed || this._focusPaused) return;
            this._audioStarted = true;
            this._audioEnded = false;
            const token = ++this._passToken;
            this._audio.addStopListener(() => {
                if (!this._disposed && token === this._passToken) this._audioEnded = true;
            });
            this._audio.play(false, offset);
        }
        _pauseForFocus() {
            if (this._disposed || this._focusPaused || this._phase === 'done') return;
            this._focusPaused = true;
            this._releaseSeen = false;
            if (this._audio && this._audioStarted && !this._audioEnded) {
                if (this._audio.isPlaying()) {
                    // MZ seek() wraps at embedded loop tags, even for non-loop playback.
                    // Use the unwrapped position for this non-looping audio pass.
                    const audio = this._audio;
                    const context = WebAudio._context;
                    const raw = context && Number.isFinite(audio._startTime)
                        ? (context.currentTime - audio._startTime) * audio.pitch
                        : audio.seek();
                    const pos = Math.max(0, raw);
                    ++this._passToken;
                    audio.stop();
                    if (Number.isFinite(audio._totalTime) && audio._totalTime > 0 && pos >= audio._totalTime) {
                        this._audioEnded = true;
                    } else {
                        this._resumeOffset = pos;
                    }
                } else {
                    this._audioEnded = true;
                }
            }
            Input.clear();
            TouchInput.clear();
        }
        _syncFocus() {
            if (this._disposed) return false;
            if (document.hidden || !document.hasFocus()) {
                this._pauseForFocus();
                return false;
            }
            if (this._focusPaused) {
                this._focusPaused = false;
                Input.clear();
                TouchInput.clear();
                if (this._resumeOffset !== null) {
                    const offset = this._resumeOffset;
                    this._resumeOffset = null;
                    this._playPass(offset);
                }
            }
            return true;
        }
        _applyFadeVolume() {
            if (this._manualFade && this._audio && !this._audioEnded) {
                this._audio.volume = AudioManager.bgmVolume * cfg.volume / 10000 *
                    Math.max(0, 1 - this._elapsed / cfg.fade);
            }
        }
        update() {
            if (this._disposed || !this._syncFocus()) return;
            super.update();
            if (this._phase === 'waiting' || this._phase === 'scroll' || this._phase === 'hold') {
                this._clock++;
                this._updateAudioStart();
            }
            switch (this._phase) {
                case 'waiting':
                    if (this._audio && this._audioStarted && this._audioEnded) this._playPass();
                    if (this._clock >= cfg.textDelay) {
                        this._roll.visible = true;
                        this._phase = 'scroll';
                        this._elapsed = 0;
                    }
                    break;
                case 'scroll': {
                    this._elapsed++;
                    const progress = Math.min(1, this._elapsed / cfg.scroll);
                    this._roll.y = -this._distance * progress;
                    if (progress >= 1) {
                        this._phase = 'hold';
                        this._elapsed = 0;
                        this._releaseSeen = false;
                        // Remove all preceding text (already offscreen).
                        for (const row of this._rows) if (row !== this._fin) row.visible = false;
                    } else if (this._audio && this._audioStarted && this._audioEnded) {
                        this._playPass();
                    }
                    break;
                }
                case 'hold': {
                    this._elapsed++;
                    const pressed = Input.isPressed('ok') || (cfg.touch && TouchInput.isPressed());
                    if (!pressed) this._releaseSeen = true;
                    if (this._elapsed < cfg.hold) break;
                    const triggered = Input.isTriggered('ok') || (cfg.touch && TouchInput.isTriggered());
                    if (this._audioEnded) this._beginFade(false);
                    else if (this._releaseSeen && triggered) this._beginFade(true);
                    break;
                }
                case 'fade':
                    this._elapsed++;
                    this._fin.opacity = Math.round(255 * Math.max(0, 1 - this._elapsed / cfg.fade));
                    this._applyFadeVolume();
                    if (this._elapsed >= cfg.fade) {
                        this._phase = 'lessonBefore';
                        this._elapsed = 0;
                        this._disposeAudio();
                        Input.clear();
                        TouchInput.clear();
                    }
                    break;
                case 'lessonBefore':
                    if (++this._elapsed >= finalLesson.before) this._startFinalLesson();
                    break;
                case 'lessonMovie':
                    // Includes loading: never advance on input or while buffering.
                    if (!Video.isPlaying()) {
                        // Only a naturally completed final lesson unlocks the gallery.
                        const completed = Video._element && Video._element.ended;
                        this._removeLessonPlayingListener();
                        if (completed) this._unlockGallery();
                        this._lessonWhite.visible = true;
                        this._phase = 'lessonWhite';
                        this._elapsed = 0;
                        Input.clear();
                        TouchInput.clear();
                    }
                    break;
                case 'lessonWhite':
                    if (++this._elapsed >= finalLesson.white) {
                        this._lessonWhite.visible = false;
                        this._phase = 'lessonAfter';
                        this._elapsed = 0;
                    }
                    break;
                case 'lessonAfter':
                    if (++this._elapsed >= finalLesson.after && !this._gallerySavePending) {
                        this._phase = 'done';
                        Input.clear();
                        TouchInput.clear();
                        SceneManager.goto(Scene_Title);
                    }
                    break;
            }
        }
        _unlockGallery() {
            if (typeof ConfigManager.unlockMgsGallery !== 'function') return;
            this._gallerySavePending = true;
            // Save during the existing white/black transition; wait for completion
            // before returning to the title, without changing the normal timing.
            Promise.resolve().then(() => ConfigManager.unlockMgsGallery())
                .catch(error => console.error(`[${plugin}] Gallery config save failed:`, error))
                .then(() => { this._gallerySavePending = false; });
        }
        _startFinalLesson() {
            this._phase = 'lessonMovie';
            this._elapsed = 0;
            AudioManager.stopAll();
            // Match the standard event command's format selection. Prepare the
            // white image behind the video once playback starts, not while loading.
            // The standard Video._onEnd restores the canvas; no extra black frame.
            this._lessonVideoElement = Video._element;
            this._onLessonPlaying = () => {
                if (!this._disposed && this._phase === 'lessonMovie') {
                    this._lessonWhite.visible = true;
                }
                this._removeLessonPlayingListener();
            };
            this._lessonVideoElement.addEventListener('playing', this._onLessonPlaying);
            const ext = Utils.canPlayWebm() ? '.webm' : '.mp4';
            Video.play('movies/MGS_Lesson_04' + ext);
        }
        _removeLessonPlayingListener() {
            if (this._lessonVideoElement && this._onLessonPlaying) {
                this._lessonVideoElement.removeEventListener('playing', this._onLessonPlaying);
            }
            this._lessonVideoElement = null;
            this._onLessonPlaying = null;
        }
        _updateAudioStart() {
            if (!this._audio || this._audioStarted) return;
            if (this._audio.isError()) {
                console.error(`[${plugin}] BGM load failed: ${cfg.bgm}`);
                this._disposeAudio();
                this._audioEnded = true;
            } else if (this._clock >= cfg.bgmDelay && this._audio.isReady()) {
                this._playPass();
            }
        }
        _beginFade(manual) {
            this._phase = 'fade';
            this._elapsed = 0;
            this._manualFade = manual;
            this._applyFadeVolume();
        }
        _disposeAudio() {
            const audio = this._audio;
            this._audio = null;
            this._resumeOffset = null;
            ++this._passToken;
            if (audio) audio.destroy();
        }
        terminate() {
            this._disposed = true;
            this._removeLessonPlayingListener();
            window.removeEventListener('blur', this._onBlur);
            window.removeEventListener('focus', this._onFocusChange);
            document.removeEventListener('visibilitychange', this._onFocusChange);
            this._disposeAudio();
            super.terminate();
            for (const bitmap of this._ownedBitmaps) bitmap.destroy();
            this._ownedBitmaps = [];
        }
    }
    PluginManager.registerCommand(plugin, 'start', () => {
        if (SceneManager._scene instanceof Scene_EndingCredits || SceneManager._nextScene instanceof Scene_EndingCredits) return;
        SceneManager.goto(Scene_EndingCredits);
    });
})();
