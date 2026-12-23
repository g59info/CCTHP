/*:
 * @target MZ
 * @plugindesc ST3_2-1/2-2 兵士追跡基盤 v4.4 / Map152 難易度別中間セーブ・リトライ
 * @author OpenAI
 *
 * @param SoldierSpeed
 * @text 兵士1 通常速度
 * @type select
 * @option 1：1/2倍（遅い）
 * @value 1
 * @option 2：通常
 * @value 2
 * @option 3：2倍
 * @value 3
 * @default 2
 *
 * @param SpecialSpeed
 * @text 兵士1 特殊追跡速度
 * @type select
 * @option 1：1/2倍（遅い）
 * @value 1
 * @option 2：通常
 * @value 2
 * @option 3：2倍
 * @value 3
 * @default 3
 *
 *
 * @param PlayerStartSpeed
 * @text サヤカ ステージ開始速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 5
 * @desc Map152の(3,3)を初回通過した時だけ適用します。
 *
 * @param PlayerGoalSpeed
 * @text サヤカ ゴール/退出速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 4
 * @desc Map152の(30,17)初回通過、およびMap152から別マップへ出る時に適用します。
 *
 * @param PlayerRegion51SpeedV16
 * @text サヤカ Region51後速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 5.75
 * @desc V16テスト用。Region51初回進入時にサヤカの移動速度を5.75へ固定します。
 *
 * @param Soldier2SpeedStart
 * @text 兵士2 ①追跡開始速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 5.00
 * @desc Switch #0125で兵士2の追跡が始まった直後の速度です。
 *
 * @param Soldier2Speed1114
 * @text 兵士2 ②(11,14)後速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 4.00
 * @desc 兵士2が座標(11,14)へ到達した後の速度です。
 *
 * @param Soldier2Speed0317
 * @text 兵士2 ③(3,17)後速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 5.00
 * @desc 兵士2が座標(3,17)へ到達した後の速度です。
 *
 * @param Soldier2Speed1219
 * @text 兵士2 ④(12,19)後速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 5.00
 * @desc 兵士2が座標(12,19)へ到達した後の速度です。
 *
 * @param Soldier2SpeedRegion51
 * @text 兵士2 ⑤Region51後速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 6.00
 * @desc 兵士2がRegion51（現Map152では座標16,11）へ到達した後の速度です。
 *
 * @param FinalTrapdoorOpenVolume
 * @text 兵士2ラスト ①落とし穴開放SE音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 * @desc SE_TrapdoorOpen（ピッチ90・位相0）
 *
 * @param FinalFallingVolume
 * @text 兵士2ラスト ②落下SE音量
 * @type number
 * @min 0
 * @max 100
 * @default 50
 * @desc SE_Falling（ピッチ100・位相0）
 *
 * @param FinalFallImpactVolume
 * @text 兵士2ラスト ③衝撃SE音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 * @desc SE_FallImpact（ピッチ90・位相0）
 *
 * @param FinalFallImpact02Volume
 * @text 兵士2ラスト ④衝撃02SE音量
 * @type number
 * @min 0
 * @max 100
 * @default 25
 * @desc SE_FallImpact_02（ピッチ50・位相0）
 *
 * @param OldCharmStunSeconds
 * @text 古びたお守り：麻痺時間（秒）
 * @type number
 * @decimals 2
 * @min 0.1
 * @default 3.00
 *
 * @param OldCharmParalysisVolume
 * @text 麻痺SE音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param OldCharmBarrierVolume
 * @text バリアSE音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param DebugDisplay
 * @text 兵士2 Debug Display
 * @type select
 * @option 0：非表示
 * @value 0
 * @option 1：表示
 * @value 1
 * @default 1
 * @desc 兵士2の診断ログを画面右上に表示します。本番は0推奨。
 *
 * @command ResetChase
 * @text 追跡状態を初期化
 * @desc 兵士1/2・追跡状態・兵士1/2セルフスイッチAを初期状態へ戻します。
 *
 * @help
 * ============================================================
 * ST3_2_1_ChaseCore v4.3 (difficulty)
 * 1=優しい・2=普通は実機検証済みのV42、3=地獄は既存V41設定と同期なし。
 * ============================================================
 *
 * Map ID 152
 * Event #001 兵士1 : (3,2) 下向き
 * Event #002 兵士2 : (3,4) 上向き
 * Switch #0110 : ST3_2-1_兵士1追跡開始
 *
 * V41: 死亡リトライ完了時にRetryManagerがセーブ制限を解除。
 *      加速前の安全状態をロードした場合は、前セッションの加速・追跡内部フラグを破棄。
 * V40: (3,3)加速から撃破演出完了までセーブ制限。
 *      RetryManagerの再挑戦/帰還と連動し、他のセーブ禁止設定には干渉しない。
 *
 * 【責務分担】
 * プラグイン：
 * ・通常追跡
 * ・Region22回避
 * ・Region26判定
 * ・特殊追跡（28突破 → 30固定目標）
 * ・速度制御
 * ・リスポーン時の追跡リセット
 *
 * NPC_兵士1イベント：
 * ・ページ1：待機
 * ・ページ2：追跡中 / イベントから接触
 * ・ページ3：捕獲完了（セルフスイッチA）
 * ・捕獲死亡コモンイベント呼び出し
 *
 * 【重要】
 * ページ2の実行内容は必ず
 * 1. セルフスイッチA = ON
 * 2. コモンイベント #0032 ST3_2-1_捕獲死亡
 * の順にしてください。
 *
 * 同一Map152内への場所移動完了時に、
 * ・Switch #0110 OFF
 * ・兵士1セルフスイッチA OFF
 * ・兵士1 (3,2) 下向き
 * ・兵士2 (3,4) 上向き
 * へ戻します。
 *
 * ※プラグイン側から捕獲判定・コモンイベント呼び出しは行いません。
 * ※プラグイン側から向き固定ON/OFFの制御は行いません。
 * ※GAME OVER画像／リトライ選択は未実装。
 * ※落とし穴死亡は未接続。

 * 【V10追加：考えるポイント】
 * Region31：下30F → 右30F → 下30F → 右30F
 * Region32：下30F → 右30F → 下30F → 右30F
 * Region33：上30F → 下30F → 上30F → 下30F
 * 各地点120F（約2秒）、1回のみ。リスポーン時に使用済み状態もリセット。
 *
 * 【ST3_2-2 兵士2】
 * Event #002 / Switch #0125 で後半追跡開始。
 * Switch #0122（兵士1岩圧死）ON時に Region50=(2,10) へ退避し、透明＋すり抜けで待機。
 * Region40:通常追跡可 / 41:誘導 / 42:通常追跡進入禁止
 * Region46:特殊追跡判定 / 47:特殊追跡時のみ進入可
 * Region50:待機・出現地点 / Region51:高速化＋特殊追跡判定
 * 兵士2速度：①追跡開始 / ②(11,14) / ③(3,17) / ④(12,19) / ⑤Region51（現Map152では16,11）の5段階をプラグイン設定で個別指定。
 * プレイヤーもRegion51初回進入時に高速化。リトライ時の速度復元はRetryManager側。
 * V07：兵士2接触／落とし穴死亡時にRegion51計測ログを固定し、同一Map152のリトライ後も保持。
 * V08：Region51通過後、兵士2がRegion41上にいる間だけ速度をMZ基準で1段階下げ、41を抜けたら元の高速へ戻す。
 * V10：サヤカ操作感の単体テスト。Region51後のサヤカ速度を5.75、兵士2を固定1.0にして追跡圧を一時的に除外。
 * V11：Region51後のサヤカ速度を5.85、兵士2を速度6固定にしてクリア可能性を実プレイ確認。
 * V12：V11の誤りを修正。兵士2は51以前＝開始時サヤカ同速→(11,14)で-1→(3,17)で同速、51到達後だけ速度6固定。Region41減速は一時停止。
 * V13：サヤカ速度をChaseCoreへ一元化。(3,3)初回通過=5、Region51=5.85、(30,17)初回通過=4、Map152から別マップ退出=4。
 * V15：Region51後のサヤカ速度を5.8へ調整。完全リセット仕様は維持。
 * V16：Region51後のサヤカ速度を5.75へ調整。完全リセット仕様は維持。
 * V25：1マス窪み対策。兵士1/2がサヤカと上下左右に隣接し、間のタイル通行が成立する場合のみ、標準Event Touchを補助して捕獲イベントを開始。壁越し捕獲はしない。
 * V26：V25の挙動は変更せず、補助捕獲が発火した瞬間の論理座標／real座標／移動中フラグ／通行判定を右上ログへ固定表示。
 * V27：診断ログで確認した「論理座標だけ先行する横滑り捕獲」を修正。補助捕獲は兵士が移動完了し、real座標が論理座標へ到着してからのみ発火。V26の固定診断ログは撤去。
 * V28：捕獲イベント開始直前に、兵士とサヤカの相対位置から互いの向きを強制的に向かい合わせる。通常Event Touch／V27隣接捕獲補助の両方に適用。
 * V34：兵士2ラスト演出中も通常／特殊追跡のRegion通行制限を維持。落とし穴(30,17)へ固定目標追跡する。
 *      ラスト速度1→6・落下・捕獲無効化・再挑戦・5段階速度はV33を維持。
 * V38：お守り所持時は向かい合わせ→「離して！」→手動送り後にV37の麻痺・バリア演出を開始。
 * V37：兵士2捕獲時にアイテム101を1個消費し麻痺。兵士1・落とし穴は対象外。
 * V36：穴OPEN → +5Fで兵士2透明化＋落下音 → +105Fで衝撃音2種 → +30Fでクリア。ラスト4種SEの音量を個別設定化。
 * V35：兵士2ラスト落下演出SEを、穴OPEN時 → +5F 落下音 → +45F 衝撃音2種 → +30F クリアへ変更。
 *      落下姿のフェードアウト18Fは落下音と同時に開始。V34の経路制限と固定ゴールは維持。
 * V33：兵士2ラスト演出開始後（player_retreat～done）は、Event002の通常Event Touch／隣接捕獲補助を完全無効化。
 *      done後はプレイヤー操作のみ再開し、兵士2の捕獲死亡イベントは再発火しない。再挑戦リセット時にidleへ戻り、通常捕獲を再有効化。
 * V32：兵士2の通常追跡速度を5段階でプラグイン設定化。①開始 ②(11,14) ③(3,17) ④(12,19) ⑤Region51。既定値は従来挙動を維持する 5→4→5→5→6。
 * V31：V29の仮捕獲ロックとV30診断ログを撤去。捕獲向かい合わせはV28方式へ戻し、MZ側でEvent002 Page2/Page3画像向きを統一・Common Event #0032のEvent001固定向き変更スクリプトを削除した構成を正本とする。
 * V24：兵士2の通常追跡速度を本番仕様 5→4→5→6 に復帰。ラスト演出 1→6 は維持。
 * V18：兵士2ラスト演出を追加。(30,17)到達→サヤカ(30,18)退避→#0129落とし穴OPEN→兵士2落下→圧死SE→#0128クリア済み。
 *      (3,3)へ戻って再通過しても再適用しない。リトライ/通常再入場時は速度フェーズフラグを初期化。
 * V14：完全リセット連携。兵士1/2の初期イベント状態をスナップショット保存し、位置だけでなく
 *      透明・すり抜け・速度・向き固定・アニメ等も復元。RetryManagerから呼べる resetForRetry APIを公開。
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "ST3_2_1_ChaseCore";
    const p = PluginManager.parameters(PLUGIN_NAME);

    const MAP_ID = 152;
    const SOLDIER1_ID = 1;
    const SOLDIER2_ID = 2;
    const CHASE_SWITCH = 110;

    const SOLDIER1_CRUSHED_SWITCH = 122;
    const ROCK_STOP_SWITCH = 121;
    const PLAYER_CRUSHED_SWITCH = 124;
    const SOLDIER2_START_SWITCH = 125;
    const PIT_FALLING_SWITCH = 120;
    const SOLDIER2_CLEAR_SWITCH = 128;
    const FINAL_PIT_OPEN_SWITCH = 129;

    const SOLDIER2_WAIT_X = 2;
    const SOLDIER2_WAIT_Y = 10;
    const SOLDIER2_WAIT_DIR = 6; // 右

    const S2_R40 = 40;
    const S2_R41 = 41;
    const S2_R42 = 42;
    const S2_R46 = 46;
    const S2_R47 = 47;
    const S2_R50 = 50;
    const S2_R51 = 51;

    const S2_POINT2_X = 11;
    const S2_POINT2_Y = 14;
    const S2_POINT3_X = 3;
    const S2_POINT3_Y = 17;
    const S2_POINT4_X = 12;
    const S2_POINT4_Y = 19;

    const PLAYER_START_X = 3;
    const PLAYER_START_Y = 3;
    const PLAYER_GOAL_X = 30;
    const PLAYER_GOAL_Y = 17;
    const PLAYER_SAFE_X = 30;
    const PLAYER_SAFE_Y = 18;

    const FINAL_PLAYER_SPEED = 4;
    const FINAL_SOLDIER_SLOW_SPEED = 1;
    const FINAL_SOLDIER_CHARGE_SPEED = 6;
    // V36：最終落下演出。穴開放→5Fで透明化＋落下音→105Fで着地衝撃→30Fでクリア。
    const FINAL_FALL_SE_WAIT_FRAMES = 5;
    const FINAL_IMPACT_SE_WAIT_FRAMES = 105;
    const FINAL_FINISH_WAIT_FRAMES = 30;
    const FINAL_IMPACT_SE_FRAME = FINAL_FALL_SE_WAIT_FRAMES + FINAL_IMPACT_SE_WAIT_FRAMES;
    const FINAL_FINISH_FRAME = FINAL_IMPACT_SE_FRAME + FINAL_FINISH_WAIT_FRAMES;

    // ラスト演出のSE音量のみプラグイン管理画面から調整可能。
    // Number('0')をそのまま扱うことで、音量0も有効にする。
    const finalSeVolume = value => Math.max(0, Math.min(100, Number(value)));
    const FINAL_TRAPDOOR_SE_VOLUME = finalSeVolume(p.FinalTrapdoorOpenVolume ?? 65);
    const FINAL_FALLING_SE_VOLUME = finalSeVolume(p.FinalFallingVolume ?? 50);
    const FINAL_IMPACT_SE_VOLUME = finalSeVolume(p.FinalFallImpactVolume ?? 70);
    const FINAL_IMPACT_02_SE_VOLUME = finalSeVolume(p.FinalFallImpact02Volume ?? 25);

    // V32：兵士2通常追跡は5段階をプラグイン設定から取得。
    // 既定値は 5 → 4 → 5 → 5 → 6。ラスト演出の 1 → 6 は従来どおり固定。

    const START_REGION = 24;
    const R26 = 26;
    const R27 = 27;
    const R28 = 28;
    const R29 = 29;
    const R30 = 30;

    // 考えるポイント（各地点1回のみ）
    const THINK_PATTERNS = {
        31: [2, 6, 2, 6], // 下 → 右 → 下 → 右
        32: [2, 6, 2, 6], // 下 → 右 → 下 → 右
        33: [8, 2, 8, 2]  // 上 → 下 → 上 → 下
    };
    const THINK_STEP_FRAMES = 30;
    // V42: 兵士1の迷い時間。岩を起動するまでは通常速度・捕獲判定を維持。

    const ROCK_ACTIVE_SWITCH = 119;
    const ROCK_PUSH_SWITCH = 123;
    const ROCK_CRUSHED_SWITCH = 122;
    // 現行 RollingRock のX28到達を約200Fとして同期。
    const ROCK_TARGET_FRAME = 200;
    const ROCK_TARGET_STEPS = 9; // Region33 (27,3) → (30,7) → (28,7)

    const NORMAL_ALLOWED = new Set([20, 21, 24, 26, 27, 31, 32, 33, 100, 101]);
    const NORMAL_BLOCKED = new Set([22, 28, 29, 30]);
    const SPECIAL_ALLOWED = new Set([20, 21, 24, 26, 27, 28, 29, 30, 31, 32, 33, 100, 101]);
    const SPECIAL_TRIGGER_PLAYER = new Set([28, 29, 30]);

    const NORMAL_SPEED_LEVEL = Number(p.SoldierSpeed || 2);
    const SPECIAL_SPEED_LEVEL = Number(p.SpecialSpeed || 3);

    const SOLDIER2_NORMAL_ALLOWED = new Set([S2_R40, S2_R41, S2_R46, S2_R50, S2_R51]);
    const SOLDIER2_SPECIAL_ALLOWED = new Set([S2_R40, S2_R41, S2_R46, S2_R47, S2_R50, S2_R51]);
    const SOLDIER2_SPECIAL_TRIGGER_REGIONS = new Set([S2_R46, S2_R51]);

    const PLAYER_START_SPEED = Number(p.PlayerStartSpeed ?? 5);
    const PLAYER_GOAL_SPEED = Number(p.PlayerGoalSpeed ?? 4);
    const PLAYER_REGION51_SPEED = Number(p.PlayerRegion51SpeedV16 ?? 5.75);

    // V32：兵士2の通常追跡速度を5段階で個別調整。
    // Region51だけは旧パラメータ Soldier2TestSpeed が残っている既存plugins.jsとも互換。
    const SOLDIER2_SPEED_START = Number(p.Soldier2SpeedStart ?? 5.0);
    const SOLDIER2_SPEED_11_14 = Number(p.Soldier2Speed1114 ?? 4.0);
    const SOLDIER2_SPEED_3_17 = Number(p.Soldier2Speed0317 ?? 5.0);
    const SOLDIER2_SPEED_12_19 = Number(p.Soldier2Speed1219 ?? 5.0);
    const SOLDIER2_SPEED_REGION51 = Number(p.Soldier2SpeedRegion51 ?? p.Soldier2TestSpeed ?? 6.0);

    const SOLDIER_PROFILES = Object.freeze({
        1: Object.freeze({relaxed:true, think:Object.freeze({31:150,32:170,33:415}), rockLimit:1200, PLAYER_REGION51_SPEED:5.5, SOLDIER2_SPEED_START:4, SOLDIER2_SPEED_11_14:3.4, SOLDIER2_SPEED_3_17:4.2, SOLDIER2_SPEED_12_19:4.4, SOLDIER2_SPEED_REGION51:5.5}),
        2: Object.freeze({relaxed:true, think:Object.freeze({31:135,32:150,33:240}), rockLimit:990, PLAYER_REGION51_SPEED:5.6, SOLDIER2_SPEED_START:4.3, SOLDIER2_SPEED_11_14:3.6, SOLDIER2_SPEED_3_17:4.5, SOLDIER2_SPEED_12_19:4.7, SOLDIER2_SPEED_REGION51:5.75}),
        3: Object.freeze({relaxed:false, think:Object.freeze({31:120,32:120,33:90}), rockLimit:0, PLAYER_REGION51_SPEED, SOLDIER2_SPEED_START, SOLDIER2_SPEED_11_14, SOLDIER2_SPEED_3_17, SOLDIER2_SPEED_12_19, SOLDIER2_SPEED_REGION51})
    });
    const soldierProfile = () => SOLDIER_PROFILES[window.MGS_Difficulty?.get?.()] || SOLDIER_PROFILES[3];

    const SEARCH_LIMIT = 12000;

    const OLD_CHARM_ITEM_ID = 101;
    const OLD_CHARM_STUN_FRAMES = Math.max(6, Math.round((Number(p.OldCharmStunSeconds ?? 3) || 3) * 60));
    const OLD_CHARM_PARALYSIS_ANIMATION = 66;
    const OLD_CHARM_BARRIER_ANIMATION = 58;
    const OLD_CHARM_PARALYSIS_VOLUME = finalSeVolume(p.OldCharmParalysisVolume ?? 90);
    const OLD_CHARM_BARRIER_VOLUME = finalSeVolume(p.OldCharmBarrierVolume ?? 90);
    let oldCharmFrames = 0;
    let oldCharmDialogue = null;
    const oldCharmAnimationRequests = new WeakSet();
    const oldCharmAnimationSprites = new WeakSet();

    function oldCharmSpriteset() {
        const scene = SceneManager._scene;
        return scene instanceof Scene_Map ? scene._spriteset : null;
    }

    function clearOldCharmStun() {
        oldCharmDialogue = null;
        oldCharmFrames = 0;
        // このお守りが予約した麻痺アニメーションだけを取り除く。
        if ($gameTemp && Array.isArray($gameTemp._animationQueue)) {
            $gameTemp._animationQueue = $gameTemp._animationQueue.filter(r => {
                if (!oldCharmAnimationRequests.has(r)) return true;
                for (const target of r.targets || []) if (target.endAnimation) target.endAnimation();
                return false;
            });
        }
        const ss = oldCharmSpriteset();
        if (ss && ss._animationSprites) {
            for (const sprite of ss._animationSprites.slice()) {
                if (oldCharmAnimationSprites.has(sprite)) ss.removeAnimation(sprite);
            }
        }
        const scene = SceneManager._scene;
        if (scene && scene._st3OldCharmNotice) scene._st3OldCharmNotice.hide();
    }

    function requestOldCharmParalysis(soldier) {
        if (!$dataAnimations[OLD_CHARM_PARALYSIS_ANIMATION]) return;
        const queue = $gameTemp._animationQueue;
        if (queue.some(r => oldCharmAnimationRequests.has(r))) return;
        const ss = oldCharmSpriteset();
        if (ss && ss._animationSprites.some(s => oldCharmAnimationSprites.has(s))) return;
        $gameTemp.requestAnimation([soldier], OLD_CHARM_PARALYSIS_ANIMATION);
        if (queue.length) oldCharmAnimationRequests.add(queue[queue.length - 1]);
    }

    const _ST3_createAnimation = Spriteset_Base.prototype.createAnimation;
    Spriteset_Base.prototype.createAnimation = function(request) {
        const tracked = oldCharmAnimationRequests.has(request);
        if (!tracked) return _ST3_createAnimation.call(this, request);
        if (!oldCharmFrames || !isTargetMap()) return;
        const before = new Set(this._animationSprites);
        _ST3_createAnimation.call(this, request);
        for (const sprite of this._animationSprites) {
            if (!before.has(sprite)) oldCharmAnimationSprites.add(sprite);
        }
    };

    function tryOldCharm(soldier) {
        if (oldCharmDialogue || oldCharmFrames > 0) return true;
        if ($gameSwitches.value(PIT_FALLING_SWITCH) || soldier._trigger !== 2) return false;
        const item = $dataItems[OLD_CHARM_ITEM_ID];
        if (!item || !$gameParty.hasItem(item)) return false;
        // 捕獲死亡ページには移行せず、会話の終了まで両者の新規移動を止める。
        facePlayerAndSoldier(soldier);
        oldCharmDialogue = { shown: false };
        return true;
    }

    function updateOldCharmDialogue(sceneActive) {
        if (!oldCharmDialogue || !sceneActive) return;
        const soldier = $gameMap.event(SOLDIER2_ID);
        if (!soldier || !$gameSwitches.value(SOLDIER2_START_SWITCH) ||
            $gameSwitches.value(PIT_FALLING_SWITCH) || isSoldier2FinaleCaptureBlocked()) {
            oldCharmDialogue = null;
            return;
        }
        if (!oldCharmDialogue.shown) {
            if ($gameMessage.isBusy() || $gameMap.isEventRunning() || $gamePlayer.isMoving() || soldier.isMoving()) return;
            facePlayerAndSoldier(soldier);
            $gameMessage.setFaceImage("", 0);
            $gameMessage.setBackground(0);
            $gameMessage.setPositionType(2);
            $gameMessage.setSpeakerName("サヤカ");
            $gameMessage.add("離して！");
            oldCharmDialogue.shown = true;
            return;
        }
        if ($gameMessage.isBusy()) return;
        oldCharmDialogue = null;
        activateOldCharm(soldier);
    }

    function activateOldCharm(soldier) {
        const item = $dataItems[OLD_CHARM_ITEM_ID];
        if (!item || !$gameParty.hasItem(item)) return false;
        $gameParty.loseItem(item, 1);
        oldCharmFrames = OLD_CHARM_STUN_FRAMES;
        AudioManager.playSe({name: "SE_Paralysis", volume: OLD_CHARM_PARALYSIS_VOLUME, pitch: 100, pan: 0});
        AudioManager.playSe({name: "SE_Barrier", volume: OLD_CHARM_BARRIER_VOLUME, pitch: 100, pan: 0});
        $gameTemp.requestAnimation([$gamePlayer], OLD_CHARM_BARRIER_ANIMATION);
        requestOldCharmParalysis(soldier);
        return true;
    }

    function updateOldCharmStun(sceneActive) {
        if (!oldCharmFrames) return;
        if (!isTargetMap() || !$gameSwitches.value(SOLDIER2_START_SWITCH) ||
            $gameSwitches.value(PIT_FALLING_SWITCH) ||
            soldier2Finale.phase === "soldier_fall" || soldier2Finale.phase === "done") {
            clearOldCharmStun();
            return;
        }
        if (!sceneActive) return;
        oldCharmFrames--;
        if (!oldCharmFrames) {
            clearOldCharmStun();
            return;
        }
        const soldier = $gameMap.event(SOLDIER2_ID);
        if (soldier) requestOldCharmParalysis(soldier);
    }

    const _ST3_oldCharmSceneUpdate = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _ST3_oldCharmSceneUpdate.call(this);
        const visible = isTargetMap() && oldCharmFrames > 0;
        if (!visible) {
            if (this._st3OldCharmNotice) this._st3OldCharmNotice.hide();
            return;
        }
        if (!this._st3OldCharmNotice) {
            const width = Math.min(480, Graphics.boxWidth);
            const win = new Window_Base(new Rectangle(Math.floor((Graphics.boxWidth - width) / 2), 24, width, 60));
            win.deactivate();
            win.contents.fontSize = 24;
            win.drawText("古びたお守りが砕けた！", 0, 0, win.innerWidth, "center");
            this.addWindow(win);
            this._st3OldCharmNotice = win;
        }
        this._st3OldCharmNotice.show();
    };

    let respawnResetArmed = false;
    let soldier1InitialSnapshot = null;
    let soldier2InitialSnapshot = null;
    let previousSoldier1Crushed = false;
    let previousSoldier2Start = false;
    let playerStartSpeedApplied = false;
    let playerFast = false;
    let playerGoalSpeedApplied = false;
    let soldier2Finale = { phase: "idle", fallFrames: 0 };

    // V07 DEBUG計測：Region51以降の実プレイ余裕を測る。挙動には一切干渉しない。
    let s2Measure = null;
    // 死亡時の計測結果をリトライ後も残す。次の兵士2追跡開始時にだけクリア。
    let s2FrozenMeasure = null;

    function resetS2Measure() {
        s2Measure = {
            player51Frame: null,
            soldier51Frame: null,
            playerTilesAfter51: 0,
            lastPlayerX: $gamePlayer ? $gamePlayer.x : null,
            lastPlayerY: $gamePlayer ? $gamePlayer.y : null,
            soldier51ManhattanGap: null,
            soldier51PathGap: null,
            minManhattanGap: null,
            minPathGap: null,
            minGapPlayerX: null,
            minGapPlayerY: null,
            minGapSoldierX: null,
            minGapSoldierY: null,
            frozen: false,
            freezeReason: null,
            freezeFrame: null,
            freezeGapPath: null,
            freezeGapManhattan: null,
            freezePlayerX: null,
            freezePlayerY: null,
            freezeSoldierX: null,
            freezeSoldierY: null,
            freezePlayerSpeed: null,
            freezeSoldierSpeed: null
        };
    }

    function cloneS2Measure(measure) {
        return measure ? JSON.parse(JSON.stringify(measure)) : null;
    }

    function freezeS2Measure(reason) {
        if (!isTargetMap()) return;
        if (!s2Measure) resetS2Measure();
        if (s2Measure.frozen) return;

        const s = $gameMap.event(SOLDIER2_ID);
        if (!s) return;
        const px = $gamePlayer.x;
        const py = $gamePlayer.y;
        const manhattan = Math.abs(s.x - px) + Math.abs(s.y - py);
        let path = null;
        try { path = s.st3S2DebugPathDistanceToPlayer ? s.st3S2DebugPathDistanceToPlayer() : null; } catch (_) {}

        s2Measure.frozen = true;
        s2Measure.freezeReason = reason;
        s2Measure.freezeFrame = Graphics.frameCount;
        s2Measure.freezeGapPath = path;
        s2Measure.freezeGapManhattan = manhattan;
        s2Measure.freezePlayerX = px;
        s2Measure.freezePlayerY = py;
        s2Measure.freezeSoldierX = s.x;
        s2Measure.freezeSoldierY = s.y;
        s2Measure.freezePlayerSpeed = $gamePlayer.moveSpeed();
        s2Measure.freezeSoldierSpeed = s.moveSpeed();
        s2FrozenMeasure = cloneS2Measure(s2Measure);
    }

    const isTargetMap = () => $gameMap && $gameMap.mapId() === MAP_ID;
    // Map152専用のセーブ制限。Game_Systemの標準セーブ許可状態は変更しない。
    // 死亡時の速度復元や恒久クリアフラグとは独立し、セーブデータにも保持する。
    const STAGE_SAVE_LOCK_KEY = "_st3Map152SaveLocked";
    function setStageSaveLocked(locked) {
        if ($gameSystem) $gameSystem[STAGE_SAVE_LOCK_KEY] = !!locked;
    }

    // #0121 + #0122 are the saved proof of the real rock impact.
    // Event023 also sets #0122 by itself: it must never create this checkpoint.
    function midCheckpointReached() {
        return isTargetMap() && $gameSwitches.value(ROCK_STOP_SWITCH) &&
            $gameSwitches.value(SOLDIER1_CRUSHED_SWITCH);
    }

    function completedRun() {
        return $gameSwitches.value(SOLDIER2_CLEAR_SWITCH) &&
            $gameSwitches.value(FINAL_PIT_OPEN_SWITCH);
    }

    function midCheckpointEnabled() {
        return midCheckpointReached() && !completedRun() && soldierProfile().relaxed;
    }

    function midExploration() {
        return midCheckpointReached() && !completedRun() &&
            !$gameSwitches.value(SOLDIER2_START_SWITCH);
    }

    const _ST3_Game_System_isSaveEnabled = Game_System.prototype.isSaveEnabled;
    Game_System.prototype.isSaveEnabled = function() {
        if (!_ST3_Game_System_isSaveEnabled.call(this)) return false;
        if (!isTargetMap()) return true;
        if (midCheckpointReached() && !completedRun()) {
            return midCheckpointEnabled() && midExploration() &&
                !$gameSwitches.value(PIT_FALLING_SWITCH) &&
                !$gameSwitches.value(PLAYER_CRUSHED_SWITCH) &&
                !$gameSelfSwitches.value(selfSwitchKey(SOLDIER1_ID, "A")) &&
                !$gameSelfSwitches.value(selfSwitchKey(SOLDIER2_ID, "A")) &&
                !$gamePlayer.isTransferring() && !$gamePlayer.isTransparent() &&
                !$gameMap.isEventRunning() && !$gameMessage.isBusy() &&
                !$gamePlayer.isMoveRouteForcing() && !($gameScreen?._shakeDuration > 0) && !($gameScreen?.shake?.());
        }
        return !(this[STAGE_SAVE_LOCK_KEY] === true);
    };

    // 旧セーブには専用フラグがないため、既存の保存状態から攻略中だけを判定する。
    function restoreLegacyStageSaveLock() {
        if (!$gameSystem || !isTargetMap() ||
            typeof $gameSystem[STAGE_SAVE_LOCK_KEY] === "boolean") return;
        const cleared = $gameSwitches.value(SOLDIER2_CLEAR_SWITCH);
        const pitOpen = $gameSwitches.value(FINAL_PIT_OPEN_SWITCH);
        const active = !(cleared && pitOpen) && (
            $gameSwitches.value(CHASE_SWITCH) ||
            $gameSwitches.value(SOLDIER2_START_SWITCH) ||
            $gamePlayer.moveSpeed() > clampMoveSpeed(PLAYER_GOAL_SPEED) ||
            (cleared && !pitOpen)
        );
        setStageSaveLocked(active);
    }

    const regionAt = (x, y) =>
        $gameMap.regionId($gameMap.roundX(x), $gameMap.roundY(y));
    const key = (x, y) => `${x},${y}`;

    function isSoldier1(event) {
        return !!event &&
            isTargetMap() &&
            typeof event.eventId === "function" &&
            event.eventId() === SOLDIER1_ID;
    }

    function isSoldier2(event) {
        return !!event &&
            isTargetMap() &&
            typeof event.eventId === "function" &&
            event.eventId() === SOLDIER2_ID;
    }

    function clampMoveSpeed(speed) {
        return Math.max(1, Math.min(6, speed));
    }

    function isSoldier2FinaleRunning() {
        return soldier2Finale.phase !== "idle" && soldier2Finale.phase !== "done";
    }

    // ラスト演出を一度開始したら、done後も兵士2の捕獲判定だけは無効のままにする。
    // プレイヤー操作ロックは isSoldier2FinaleRunning() のみを見るため、done後は通常どおり動ける。
    // 再挑戦／死亡リセットで resetSoldier2FinaleState() が呼ばれると idle に戻り、捕獲も再有効化される。
    function isSoldier2FinaleCaptureBlocked() {
        return soldier2Finale.phase !== "idle";
    }

    function resetSoldier2FinaleState() {
        clearOldCharmStun();
        soldier2Finale = { phase: "idle", fallFrames: 0 };
    }

    function startSoldier2Finale() {
        if (!isTargetMap()) return false;
        if (!$gameSwitches.value(SOLDIER2_START_SWITCH)) return false;
        if ($gameSwitches.value(FINAL_PIT_OPEN_SWITCH)) return false;
        if (soldier2Finale.phase !== "idle") return false;
        if ($gamePlayer.x !== PLAYER_GOAL_X || $gamePlayer.y !== PLAYER_GOAL_Y) return false;

        const soldier = $gameMap.event(SOLDIER2_ID);
        if (!soldier) return false;

        soldier.st3S2InitState();
        // V34：通常／特殊追跡のモードを保持。final_slowへ上書きすると
        // st3S2CanEnterRegionとcanPassのRegion制限が外れてしまう。
        soldier.setMoveSpeed(FINAL_SOLDIER_SLOW_SPEED);
        soldier.setMoveFrequency(5);
        soldier.setThrough(false);
        soldier.resetStopCount();

        $gamePlayer.setMoveSpeed(FINAL_PLAYER_SPEED);

        soldier2Finale.phase = "player_retreat";
        soldier2Finale.fallFrames = 0;
        return true;
    }

    function updateSoldier2Finale() {
        if (!isTargetMap()) return;
        if (soldier2Finale.phase === "idle" || soldier2Finale.phase === "done") return;

        const soldier = $gameMap.event(SOLDIER2_ID);
        if (!soldier) return;

        if (soldier2Finale.phase === "player_retreat") {
            if ($gamePlayer.x === PLAYER_GOAL_X && $gamePlayer.y === PLAYER_GOAL_Y && !$gamePlayer.isMoving()) {
                $gamePlayer.moveStraight(2);
            }

            if ($gamePlayer.x === PLAYER_SAFE_X && $gamePlayer.y === PLAYER_SAFE_Y && !$gamePlayer.isMoving()) {
                $gamePlayer.setDirection(8);

                // サヤカ退避完了でスローモーション終了。
                // ここから兵士2は既存のRegion制約付き追跡のままラスト専用速度6へ加速する。
                soldier2Finale.phase = "soldier_approach";
                soldier.setMoveSpeed(FINAL_SOLDIER_CHARGE_SPEED);
                soldier.setMoveFrequency(5);
                soldier.resetStopCount();
                return;
            }
            return;
        }

        if (soldier2Finale.phase === "soldier_approach") {
            // 穴は先に開かない。兵士2自身が(30,17)へ乗った瞬間に床を開く。
            if (soldier.x === PLAYER_GOAL_X && soldier.y === PLAYER_GOAL_Y && !soldier.isMoving()) {
                $gameSwitches.setValue(FINAL_PIT_OPEN_SWITCH, true);
                // V36：穴が開いた瞬間のSE。5F後に兵士を即透明化して落下SE。
                AudioManager.playSe({ name: "SE_TrapdoorOpen", volume: FINAL_TRAPDOOR_SE_VOLUME, pitch: 90, pan: 0 });
                soldier2Finale.phase = "soldier_fall";
                soldier2Finale.fallFrames = 0;
                soldier.setThrough(true);
                soldier._priorityType = 0;
                return;
            }
            return;
        }

        if (soldier2Finale.phase === "soldier_fall") {
            soldier2Finale.fallFrames += 1;
            const frame = soldier2Finale.fallFrames;

            // 穴OPENから5F後：兵士2を即透明化（フェードなし）、同時に落下音を再生。
            if (frame === FINAL_FALL_SE_WAIT_FRAMES) {
                soldier.setTransparent(true);
                AudioManager.playSe({ name: "SE_Falling", volume: FINAL_FALLING_SE_VOLUME, pitch: 100, pan: 0 });
            }

            // 落下音から105F後：着地衝撃音2種を指定順に同フレームで重ねる。
            if (frame === FINAL_IMPACT_SE_FRAME) {
                AudioManager.playSe({ name: "SE_FallImpact", volume: FINAL_IMPACT_SE_VOLUME, pitch: 90, pan: 0 });
                AudioManager.playSe({ name: "SE_FallImpact_02", volume: FINAL_IMPACT_02_SE_VOLUME, pitch: 50, pan: 0 });
            }

            // 衝撃音から30F後：クリア処理。再生は各1回のみ。
            if (frame >= FINAL_FINISH_FRAME) {
                soldier._st3S2State.mode = "final_done";
                $gameSwitches.setValue(SOLDIER2_CLEAR_SWITCH, true);
                $gamePlayer.setMoveSpeed(FINAL_PLAYER_SPEED);
                $gamePlayer.setDirection(8);
                soldier2Finale.phase = "done";
                setStageSaveLocked(false);
            }
        }
    }

    function speedFromLevel(level) {
        const playerSpeed = $gamePlayer.realMoveSpeed();
        const offset = level === 1 ? -1 : level === 3 ? 1 : 0;
        return Math.max(1, Math.min(6, playerSpeed + offset));
    }

    function selfSwitchKey(eventId, letter) {
        return [MAP_ID, eventId, letter];
    }

    function snapshotChaseEvent(event) {
        return {
            x: event.x,
            y: event.y,
            direction: event.direction(),
            moveSpeed: event.moveSpeed(),
            moveFrequency: event.moveFrequency(),
            opacity: event.opacity(),
            blendMode: event.blendMode(),
            walkAnime: event.hasWalkAnime(),
            stepAnime: event.hasStepAnime(),
            directionFix: event.isDirectionFixed(),
            through: event.isThrough(),
            transparent: event.isTransparent()
        };
    }

    function restoreChaseEvent(event, snapshot) {
        if (!event || !snapshot) return;
        // Self Switchを戻した後のページ設定を先に反映し、その後に初期スナップショットを上書きする。
        event.refresh();
        event.locate(snapshot.x, snapshot.y);
        event._realX = snapshot.x;
        event._realY = snapshot.y;
        event.setDirectionFix(false);
        event.setDirection(snapshot.direction);
        event.setMoveSpeed(snapshot.moveSpeed);
        event.setMoveFrequency(snapshot.moveFrequency);
        event.setOpacity(snapshot.opacity);
        event.setBlendMode(snapshot.blendMode);
        event.setWalkAnime(snapshot.walkAnime);
        event.setStepAnime(snapshot.stepAnime);
        event.setDirectionFix(snapshot.directionFix);
        event.setThrough(snapshot.through);
        event.setTransparent(snapshot.transparent);
        event.resetStopCount();
    }

    function captureSoldier1InitialSnapshot() {
        if (soldier1InitialSnapshot || !isTargetMap()) return;
        const event = $gameMap.event(SOLDIER1_ID);
        if (event) soldier1InitialSnapshot = snapshotChaseEvent(event);
    }

    function captureSoldier2InitialSnapshot() {
        if (soldier2InitialSnapshot || !isTargetMap()) return;
        const event = $gameMap.event(SOLDIER2_ID);
        if (event) soldier2InitialSnapshot = snapshotChaseEvent(event);
    }

    function resetSoldier1ToInitial() {
        const event = $gameMap.event(SOLDIER1_ID);
        if (!event) return;
        captureSoldier1InitialSnapshot();
        const s = window.ST3RetryManager?.initialEventSnapshot?.(SOLDIER1_ID) || soldier1InitialSnapshot || {
            x: 3, y: 2, direction: 2, moveSpeed: 3, moveFrequency: 3,
            opacity: 255, blendMode: 0, walkAnime: true, stepAnime: false,
            directionFix: false, transparent: false, through: false
        };
        restoreChaseEvent(event, s);
        event.st3InitState();
        if (event._st3State) {
            event._st3State.mode = "idle";
            event._st3State.thinkUsed = {};
            event._st3State.thinking = false;
            event._st3State.thinkRegion = 0;
            event._st3State.thinkStartFrame = 0;
            event._st3State.thinkLastStep = -1;
            event._st3State.chaseStartFrame = null;
            event._st3State.rockStartFrame = null;
            event._st3State.rockSyncSpeed = null;
        }
    }

    function resetSoldier2ToInitial() {
        const event = $gameMap.event(SOLDIER2_ID);
        if (!event) return;
        captureSoldier2InitialSnapshot();
        const s = window.ST3RetryManager?.initialEventSnapshot?.(SOLDIER2_ID) || soldier2InitialSnapshot || {
            x: 3, y: 4, direction: 8, moveSpeed: 3, moveFrequency: 3,
            opacity: 255, blendMode: 0, walkAnime: true, stepAnime: false,
            directionFix: false, transparent: false, through: false
        };
        restoreChaseEvent(event, s);
        event.st3S2InitState();
        if (event._st3S2State) {
            event._st3S2State.mode = "original";
            event._st3S2State.speedPhase = "start";
            event._st3S2State.specialEntered47 = false;
            event._st3S2State.basePlayerSpeed = null;
            event._st3S2State.debugLastDirection = 0;
        }
    }

    function resetChaseState() {
        if (!isTargetMap()) return;

        // 追跡開始系を初期状態へ戻す。
        $gameSwitches.setValue(CHASE_SWITCH, false);
        $gameSwitches.setValue(SOLDIER2_START_SWITCH, false);
        // #0128クリア済みは恒久フラグなので触らない。#0129だけ現在プレイ用として閉じる。
        $gameSwitches.setValue(FINAL_PIT_OPEN_SWITCH, false);
        resetSoldier2FinaleState();

        // ページ3 → ページ1へ戻す
        $gameSelfSwitches.setValue(
            selfSwitchKey(SOLDIER1_ID, "A"),
            false
        );
        $gameSelfSwitches.setValue(
            selfSwitchKey(SOLDIER2_ID, "A"),
            false
        );

        resetSoldier1ToInitial();
        resetSoldier2ToInitial();

        previousSoldier1Crushed = false;
        previousSoldier2Start = false;
        playerStartSpeedApplied = false;
        playerFast = false;
        playerGoalSpeedApplied = false;
        s2FrozenMeasure = null;
        resetS2Measure();
        respawnResetArmed = false;
    }

    PluginManager.registerCommand(
        PLUGIN_NAME,
        "ResetChase",
        resetChaseState
    );

    window.ST3ChaseCore = Object.assign(window.ST3ChaseCore || {}, {
        resetForRetry: resetChaseState,
        setStageSaveLocked,
        midCheckpointReached,
        midCheckpointEnabled,
        restoreMidpointActors,
        restoreMidpointRetry
    });

    // ---------------------------------------------------------------------
    // 兵士1状態
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3InitState = function() {
        if (!isSoldier1(this)) return;

        if (!this._st3State) {
            this._st3State = {
                mode: "idle",
                thinkUsed: {},
                thinking: false,
                thinkRegion: 0,
                thinkStartFrame: 0,
                thinkLastStep: -1
            };
        }
    };

    Game_Event.prototype.st3Mode = function() {
        this.st3InitState();
        return this._st3State ? this._st3State.mode : "idle";
    };

    Game_Event.prototype.st3SetMode = function(mode) {
        this.st3InitState();

        if (this._st3State) {
            this._st3State.mode = mode;
        }
    };

    // ---------------------------------------------------------------------
    // 兵士2状態 / 後半追跡
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3S2InitState = function() {
        if (!isSoldier2(this)) return;

        if (!this._st3S2State) {
            this._st3S2State = {
                mode: "original",
                speedPhase: "start",
                specialEntered47: false,
                basePlayerSpeed: null,
                debugLastDirection: 0
            };
        }
    };

    Game_Event.prototype.st3S2Mode = function() {
        this.st3S2InitState();
        return this._st3S2State ? this._st3S2State.mode : "original";
    };

    Game_Event.prototype.st3S2SetMode = function(mode) {
        this.st3S2InitState();
        if (this._st3S2State) this._st3S2State.mode = mode;
    };

    Game_Event.prototype.st3S2ApplySpeed = function() {
        this.st3S2InitState();
        if (!this._st3S2State) return;

        // V32：兵士2の速度は到達済みの5段階フェーズから直接決める。
        // ①開始 → ②(11,14) → ③(3,17) → ④(12,19) → ⑤Region51。
        let speed = soldierProfile().SOLDIER2_SPEED_START;
        switch (this._st3S2State.speedPhase) {
            case "point2":
                speed = soldierProfile().SOLDIER2_SPEED_11_14;
                break;
            case "point3":
                speed = soldierProfile().SOLDIER2_SPEED_3_17;
                break;
            case "point4":
                speed = soldierProfile().SOLDIER2_SPEED_12_19;
                break;
            case "region51":
                speed = soldierProfile().SOLDIER2_SPEED_REGION51;
                break;
            case "start":
            default:
                speed = soldierProfile().SOLDIER2_SPEED_START;
                break;
        }
        speed = clampMoveSpeed(speed);

        if (this.moveSpeed() !== speed) this.setMoveSpeed(speed);
        if (this.moveFrequency() !== 5) this.setMoveFrequency(5);
    };

    function prepareSoldier2Wait() {
        if (!isTargetMap()) return;
        const event = $gameMap.event(SOLDIER2_ID);
        if (!event) return;

        captureSoldier2InitialSnapshot();
        event.st3S2InitState();
        event.locate(SOLDIER2_WAIT_X, SOLDIER2_WAIT_Y);
        event.setDirection(SOLDIER2_WAIT_DIR);
        event.setTransparent(true);
        event.setThrough(true);
        event.resetStopCount();

        event._st3S2State.mode = "hidden_wait";
        event._st3S2State.speedPhase = "start";
        event._st3S2State.specialEntered47 = false;
        event._st3S2State.basePlayerSpeed = null;
        event._st3S2State.debugLastDirection = 0;
    }

    // Rebuild the non-serialized session state and the defeated/hidden actors.
    // The saved player coordinate and inventory are not touched on a load.
    function restoreMidpointActors() {
        if (!midExploration()) return false;
        const soldier = $gameMap.event(SOLDIER1_ID);
        if (soldier) {
            soldier.refresh();
            soldier.locate(30, 7);
            soldier.setThrough(true);
            soldier.setTransparent(false); // page 5 has no image
            soldier.setWalkAnime(false);
            soldier.setStepAnime(false);
            soldier.st3InitState();
            if (soldier._st3State) soldier._st3State.thinking = false;
        }
        const second = $gameMap.event(SOLDIER2_ID);
        if (second) second.refresh();
        prepareSoldier2Wait();
        previousSoldier1Crushed = true;
        previousSoldier2Start = false;
        playerStartSpeedApplied = true;
        playerFast = false;
        playerGoalSpeedApplied = false;
        resetSoldier2FinaleState();
        s2FrozenMeasure = null;
        resetS2Measure();
        // Keep underlying legacy lock true: switching to Hell never enables saves.
        setStageSaveLocked(true);
        return true;
    }

    function restoreMidpointRetry() {
        if (!isTargetMap()) return false;
        for (const id of [CHASE_SWITCH, ROCK_ACTIVE_SWITCH, ROCK_STOP_SWITCH,
            SOLDIER1_CRUSHED_SWITCH, ROCK_PUSH_SWITCH]) $gameSwitches.setValue(id, true);
        // The rock activation switch is already used; never rerun it.
        $gameSelfSwitches.setValue(selfSwitchKey(17, "A"), true);
        $gamePlayer.setMoveSpeed(clampMoveSpeed(PLAYER_START_SPEED));
        $gamePlayer.setThrough(false);
        $gamePlayer.setDirectionFix(false);
        $gamePlayer.setDirection(8);
        return restoreMidpointActors();
    }

    function startSoldier2Chase() {
        if (!isTargetMap()) return;
        clearOldCharmStun();
        const event = $gameMap.event(SOLDIER2_ID);
        if (!event) return;

        captureSoldier2InitialSnapshot();
        event.refresh();
        event.st3S2InitState();
        event.locate(SOLDIER2_WAIT_X, SOLDIER2_WAIT_Y);
        event.setDirection(SOLDIER2_WAIT_DIR);
        event.setTransparent(false);
        event.setThrough(false);
        event.resetStopCount();

        event._st3S2State.mode = "normal";
        event._st3S2State.speedPhase = "start";
        event._st3S2State.specialEntered47 = false;
        event._st3S2State.basePlayerSpeed = $gamePlayer.moveSpeed();
        event.st3S2ApplySpeed();
        // 新しい後半追跡を開始した時だけ、前回死亡時の固定ログを消す。
        s2FrozenMeasure = null;
        resetS2Measure();
    }

    function updateSoldier2Lifecycle() {
        if (!isTargetMap()) return;

        const crushed = $gameSwitches.value(SOLDIER1_CRUSHED_SWITCH);
        if (crushed && !previousSoldier1Crushed) {
            prepareSoldier2Wait();
        }
        previousSoldier1Crushed = crushed;

        const start = $gameSwitches.value(SOLDIER2_START_SWITCH);
        if (start && !previousSoldier2Start) {
            setStageSaveLocked(true);
            startSoldier2Chase();
        }
        previousSoldier2Start = start;
    }

    function updatePlayerStageSpeedTransitions() {
        if (!isTargetMap()) return;

        // Map152開始区間： (3,3) の初回通過だけ速度5。戻って再通過しても変更しない。
        if (!playerStartSpeedApplied && !midCheckpointReached() &&
            $gamePlayer.x === PLAYER_START_X &&
            $gamePlayer.y === PLAYER_START_Y) {
            $gamePlayer.setMoveSpeed(clampMoveSpeed(PLAYER_START_SPEED));
            playerStartSpeedApplied = true;
            setStageSaveLocked(true);
        }

        // ゴール： (30,17) の初回通過で通常速度4へ戻す。
        if (!playerGoalSpeedApplied &&
            $gamePlayer.x === PLAYER_GOAL_X &&
            $gamePlayer.y === PLAYER_GOAL_Y) {
            $gamePlayer.setMoveSpeed(clampMoveSpeed(PLAYER_GOAL_SPEED));
            playerGoalSpeedApplied = true;
        }
    }

    function updatePlayerRegion51() {
        if (!isTargetMap() || playerFast) return;
        if (!$gameSwitches.value(SOLDIER2_START_SWITCH)) return;

        if (regionAt($gamePlayer.x, $gamePlayer.y) === S2_R51) {
            // V16：Region51以降はサヤカ速度5.75の絶対値で固定する。
            $gamePlayer.setMoveSpeed(clampMoveSpeed(soldierProfile().PLAYER_REGION51_SPEED));
            playerFast = true;
        }
    }

    // ---------------------------------------------------------------------
    // 考えるポイント Region31 / 32 / 33
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3TryStartThinking = function() {
        this.st3InitState();
        if (!this._st3State || this._st3State.thinking) return false;

        const r = regionAt(this.x, this.y);
        const pattern = THINK_PATTERNS[r];
        if (!pattern || this._st3State.thinkUsed[r]) return false;

        this._st3State.thinkUsed[r] = true;
        this._st3State.thinking = true;
        this._st3State.thinkRegion = r;
        this._st3State.thinkStartFrame = Graphics.frameCount;
        this._st3State.thinkLastStep = 0;
        this.setDirection(pattern[0]);
        return true;
    };

    Game_Event.prototype.st3UpdateThinking = function() {
        this.st3InitState();
        if (!this._st3State || !this._st3State.thinking) return;

        const pattern = THINK_PATTERNS[this._st3State.thinkRegion];
        if (!pattern) {
            this._st3State.thinking = false;
            return;
        }

        const elapsed = Graphics.frameCount - this._st3State.thinkStartFrame;
        let thinkTotalFrames = soldierProfile().think[this._st3State.thinkRegion];
        const st = this._st3State;
        if (soldierProfile().relaxed && st.thinkRegion === 33 && st.rockStartFrame != null &&
            st.chaseStartFrame != null &&
            st.rockStartFrame - st.chaseStartFrame <= soldierProfile().rockLimit) {
            const rockElapsed = Graphics.frameCount - st.rockStartFrame;
            const baseSpeed = speedFromLevel(NORMAL_SPEED_LEVEL);
            const baseFrames = Math.ceil(256 / Math.pow(2, baseSpeed));
            const departAt = ROCK_TARGET_FRAME - ROCK_TARGET_STEPS * baseFrames;
            if (rockElapsed < departAt) {
                thinkTotalFrames = elapsed + departAt - rockElapsed;
            } else {
                thinkTotalFrames = elapsed;
                // 最速で起動するとRegion33到着が遅れるため、岩起動後だけ補正する。
                const perTile = Math.max(8, Math.min(baseFrames,
                    Math.round((ROCK_TARGET_FRAME - rockElapsed) / ROCK_TARGET_STEPS)));
                st.rockSyncSpeed = Math.max(baseSpeed, Math.min(5, Math.log2(256 / perTile) + 0.000001));
            }
        }
        if (elapsed >= thinkTotalFrames) {
            this._st3State.thinking = false;
            this._st3State.thinkRegion = 0;
            this._st3State.thinkLastStep = -1;
            this.resetStopCount();
            return;
        }

        const step = Math.min(
            pattern.length - 1,
            Math.floor(elapsed / THINK_STEP_FRAMES)
        );
        if (step !== this._st3State.thinkLastStep) {
            this._st3State.thinkLastStep = step;
            this.setDirection(pattern[step]);
        }
    };

    const _Game_Event_update_ST3Think = Game_Event.prototype.update;
    Game_Event.prototype.update = function() {
        if (isSoldier2(this) && oldCharmDialogue) {
            // 捕獲時に移動途中なら現在の1マスだけ完了させる。
            if (this.isMoving()) this.updateMove();
            return;
        }
        if (isSoldier2(this) && oldCharmFrames > 0) return;
        _Game_Event_update_ST3Think.call(this);
        if (isSoldier1(this) && this._st3State && this._st3State.thinking) {
            this.st3UpdateThinking();
        }
    };

    // ---------------------------------------------------------------------
    // Region通行ルール
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3CanEnterRegion = function(regionId) {
        const mode = this.st3Mode();

        if (mode === "idle") {
            return true;
        }

        if (mode === "normal") {
            return (
                !NORMAL_BLOCKED.has(regionId) &&
                NORMAL_ALLOWED.has(regionId)
            );
        }

        if (mode === "special") {
            return SPECIAL_ALLOWED.has(regionId);
        }

        if (mode === "special_done") {
            return false;
        }

        return false;
    };

    const _Game_Event_canPass = Game_Event.prototype.canPass;

    Game_Event.prototype.canPass = function(x, y, d) {
        if (isSoldier2(this)) {
            const mode = this.st3S2Mode();
            if (mode === "normal" || mode === "special") {
                const x2 = $gameMap.roundXWithDirection(x, d);
                const y2 = $gameMap.roundYWithDirection(y, d);

                if (!$gameMap.isValid(x2, y2)) return false;
                if (!this.st3S2CanEnterRegion(regionAt(x2, y2))) return false;

                // MZ標準判定へ渡し、プレイヤー衝突時は「イベントから接触」を発火させる。
                return _Game_Event_canPass.call(this, x, y, d);
            }

            return _Game_Event_canPass.call(this, x, y, d);
        }

        if (!isSoldier1(this) || this.st3Mode() === "idle") {
            return _Game_Event_canPass.call(this, x, y, d);
        }

        if (this.st3Mode() === "special_done") {
            return false;
        }

        const x2 = $gameMap.roundXWithDirection(x, d);
        const y2 = $gameMap.roundYWithDirection(y, d);

        if (!$gameMap.isValid(x2, y2)) {
            return false;
        }

        if (!this.st3CanEnterRegion(regionAt(x2, y2))) {
            return false;
        }

        // ここでプレイヤー衝突も通常MZ判定へ渡す。
        // ページ2の「イベントから接触」を発火させるため重要。
        return _Game_Event_canPass.call(this, x, y, d);
    };

    // ---------------------------------------------------------------------
    // 速度
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3ApplySpeed = function(level) {
        const syncSpeed = this._st3State?.rockSyncSpeed;
        const speed = soldierProfile().relaxed && level === NORMAL_SPEED_LEVEL && syncSpeed != null &&
            $gameSwitches.value(ROCK_ACTIVE_SWITCH) ? syncSpeed : speedFromLevel(level);

        if (this.moveSpeed() !== speed) {
            this.setMoveSpeed(speed);
        }

        if (this.moveFrequency() !== 5) {
            this.setMoveFrequency(5);
        }
    };

    // ---------------------------------------------------------------------
    // 仮想経路探索
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3CanSearchStep = function(x, y, d) {
        const x2 = $gameMap.roundXWithDirection(x, d);
        const y2 = $gameMap.roundYWithDirection(y, d);

        if (!$gameMap.isValid(x2, y2)) {
            return false;
        }

        if (!this.st3CanEnterRegion(regionAt(x2, y2))) {
            return false;
        }

        if (!$gameMap.isPassable(x, y, d)) {
            return false;
        }

        if (!$gameMap.isPassable(x2, y2, 10 - d)) {
            return false;
        }

        return true;
    };

    Game_Event.prototype.st3FindDirectionByBfs = function(goalTest, scoreFn) {
        const startX = this.x;
        const startY = this.y;
        const startKey = key(startX, startY);

        const queue = [{ x: startX, y: startY }];
        let head = 0;
        let searched = 0;

        const visited = new Set([startKey]);
        const parent = new Map();

        let bestKey = startKey;
        let bestScore = scoreFn ? scoreFn(startX, startY) : Infinity;

        const directions = [2, 4, 6, 8];

        while (head < queue.length && searched < SEARCH_LIMIT) {
            const current = queue[head++];
            searched++;

            const currentKey = key(current.x, current.y);

            if (goalTest(current.x, current.y)) {
                bestKey = currentKey;
                break;
            }

            if (scoreFn) {
                const score = scoreFn(current.x, current.y);

                if (score < bestScore) {
                    bestScore = score;
                    bestKey = currentKey;
                }
            }

            for (const d of directions) {
                const nx = $gameMap.roundXWithDirection(current.x, d);
                const ny = $gameMap.roundYWithDirection(current.y, d);
                const nextKey = key(nx, ny);

                if (visited.has(nextKey)) continue;
                if (!this.st3CanSearchStep(current.x, current.y, d)) continue;

                visited.add(nextKey);

                parent.set(nextKey, {
                    parentKey: currentKey,
                    dir: d
                });

                queue.push({
                    x: nx,
                    y: ny
                });
            }
        }

        if (bestKey === startKey) {
            return 0;
        }

        let cursorKey = bestKey;
        let info = parent.get(cursorKey);

        if (!info) {
            return 0;
        }

        while (info.parentKey !== startKey) {
            cursorKey = info.parentKey;
            info = parent.get(cursorKey);

            if (!info) {
                return 0;
            }
        }

        return info.dir || 0;
    };

    // ---------------------------------------------------------------------
    // 通常追跡
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3FindNormalDirection = function() {
        const playerX = $gamePlayer.x;
        const playerY = $gamePlayer.y;
        const playerRegion = regionAt(playerX, playerY);

        const playerTileReachable =
            NORMAL_ALLOWED.has(playerRegion) &&
            !NORMAL_BLOCKED.has(playerRegion);

        return this.st3FindDirectionByBfs(
            (x, y) =>
                playerTileReachable &&
                x === playerX &&
                y === playerY,
            (x, y) =>
                $gameMap.distance(x, y, playerX, playerY)
        );
    };

    Game_Event.prototype.st3ShouldStartSpecial = function() {
        return (
            this.st3Mode() === "normal" &&
            regionAt(this.x, this.y) === R26 &&
            SPECIAL_TRIGGER_PLAYER.has(
                regionAt($gamePlayer.x, $gamePlayer.y)
            )
        );
    };

    // ---------------------------------------------------------------------
    // 特殊追跡
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3FindSpecialDirection = function() {
        return this.st3FindDirectionByBfs(
            (x, y) => regionAt(x, y) === R30,
            null
        );
    };

    Game_Event.prototype.st3StartNormal = function() {
        this.st3SetMode("normal");
        this._st3State.chaseStartFrame = Graphics.frameCount;
        this._st3State.rockStartFrame = null;
        this._st3State.rockSyncSpeed = null;
        this.st3ApplySpeed(NORMAL_SPEED_LEVEL);
        this.resetStopCount();
    };

    Game_Event.prototype.st3StartSpecial = function() {
        this.st3SetMode("special");
        this.st3ApplySpeed(SPECIAL_SPEED_LEVEL);
        this.resetStopCount();
    };

    Game_Event.prototype.st3UpdateChase = function() {
        if (!isSoldier1(this)) return;

        if (!$gameSwitches.value(CHASE_SWITCH)) {
            this.st3SetMode("idle");
            return;
        }

        if (this.st3Mode() === "idle") {
            this.st3StartNormal();
        }

        // Region31/32/33に初到達したら120Fだけ進路を迷う。
        if (this._st3State && this._st3State.thinking) {
            return;
        }
        if (this.st3TryStartThinking()) {
            return;
        }

        if (this.st3Mode() === "special") {
            this.st3ApplySpeed(SPECIAL_SPEED_LEVEL);

            if (regionAt(this.x, this.y) === R30) {
                this.st3SetMode("special_done");
                return;
            }

            const d = this.st3FindSpecialDirection();

            if (d > 0) {
                // moveStraightに任せる。
                // プレイヤーにぶつかればMZ標準のイベント接触が発火。
                this.moveStraight(d);
            }

            return;
        }

        if (this.st3Mode() === "special_done") {
            return;
        }

        if (this.st3Mode() !== "normal") {
            return;
        }

        this.st3ApplySpeed(NORMAL_SPEED_LEVEL);

        if (this.st3ShouldStartSpecial()) {
            this.st3StartSpecial();
            return;
        }

        const approachingRockSwitch = soldierProfile().relaxed && this._st3State?.thinkUsed[32] &&
            !$gameSwitches.value(ROCK_ACTIVE_SWITCH) &&
            $gamePlayer.y === 7 && $gamePlayer.x >= 5 && $gamePlayer.x <= 6 &&
            this.y < 7;
        const d = approachingRockSwitch
            ? this.st3FindDirectionByBfs((x, y) => x === 30 && y === 7, null)
            : this.st3FindNormalDirection();

        if (d > 0) {
            // 向き固定はプラグインから操作しない。
            // イベントページ2の設定をそのまま正本として使う。
            this.moveStraight(d);
        }
    };

    // ---------------------------------------------------------------------
    // 兵士2 Region通行 / 経路探索 / 追跡
    // ---------------------------------------------------------------------

    Game_Event.prototype.st3S2CanEnterRegion = function(regionId) {
        const mode = this.st3S2Mode();
        if (mode === "normal") return SOLDIER2_NORMAL_ALLOWED.has(regionId);
        if (mode === "special") return SOLDIER2_SPECIAL_ALLOWED.has(regionId);
        return true;
    };

    Game_Event.prototype.st3S2CanSearchStep = function(x, y, d) {
        const x2 = $gameMap.roundXWithDirection(x, d);
        const y2 = $gameMap.roundYWithDirection(y, d);

        if (!$gameMap.isValid(x2, y2)) return false;
        if (!this.st3S2CanEnterRegion(regionAt(x2, y2))) return false;
        if (!$gameMap.isPassable(x, y, d)) return false;
        if (!$gameMap.isPassable(x2, y2, 10 - d)) return false;
        return true;
    };

    Game_Event.prototype.st3S2FindDirectionByBfs = function(goalTest, scoreFn) {
        const startX = this.x;
        const startY = this.y;
        const startKey = key(startX, startY);
        const queue = [{ x: startX, y: startY }];
        let head = 0;
        let searched = 0;
        const visited = new Set([startKey]);
        const parent = new Map();
        let bestKey = startKey;
        let bestScore = scoreFn ? scoreFn(startX, startY) : Infinity;
        const directions = [2, 4, 6, 8];

        while (head < queue.length && searched < SEARCH_LIMIT) {
            const current = queue[head++];
            searched++;
            const currentKey = key(current.x, current.y);

            if (goalTest(current.x, current.y)) {
                bestKey = currentKey;
                break;
            }

            if (scoreFn) {
                const score = scoreFn(current.x, current.y);
                if (score < bestScore) {
                    bestScore = score;
                    bestKey = currentKey;
                }
            }

            for (const d of directions) {
                const nx = $gameMap.roundXWithDirection(current.x, d);
                const ny = $gameMap.roundYWithDirection(current.y, d);
                const nextKey = key(nx, ny);
                if (visited.has(nextKey)) continue;
                if (!this.st3S2CanSearchStep(current.x, current.y, d)) continue;

                visited.add(nextKey);
                parent.set(nextKey, { parentKey: currentKey, dir: d });
                queue.push({ x: nx, y: ny });
            }
        }

        if (bestKey === startKey) return 0;

        let cursorKey = bestKey;
        let info = parent.get(cursorKey);
        if (!info) return 0;

        while (info.parentKey !== startKey) {
            cursorKey = info.parentKey;
            info = parent.get(cursorKey);
            if (!info) return 0;
        }

        return info.dir || 0;
    };

    Game_Event.prototype.st3S2FindDirectionToPlayer = function() {
        const playerX = $gamePlayer.x;
        const playerY = $gamePlayer.y;
        const playerRegion = regionAt(playerX, playerY);
        const playerReachable = this.st3S2CanEnterRegion(playerRegion);

        return this.st3S2FindDirectionByBfs(
            (x, y) => playerReachable && x === playerX && y === playerY,
            (x, y) => $gameMap.distance(x, y, playerX, playerY)
        );
    };

    // V34：ラスト演出でも通常／特殊追跡と同じRegion制限で、
    // 落とし穴のゴール(30,17)へ進む。退避したサヤカ(30,18)は追わない。
    Game_Event.prototype.st3S2FindDirectionToFinalGoal = function() {
        if (!this.st3S2CanEnterRegion(regionAt(PLAYER_GOAL_X, PLAYER_GOAL_Y))) return 0;
        return this.st3S2FindDirectionByBfs(
            (x, y) => x === PLAYER_GOAL_X && y === PLAYER_GOAL_Y,
            (x, y) => $gameMap.distance(x, y, PLAYER_GOAL_X, PLAYER_GOAL_Y)
        );
    };

    // V34：ラスト演出中も特殊追跡を通常追跡へ戻す既存条件を維持。
    Game_Event.prototype.st3S2RefreshFinalRegionMode = function() {
        if (this.st3S2Mode() !== "special") return;
        const currentRegion = regionAt(this.x, this.y);
        if (currentRegion === S2_R47) {
            this._st3S2State.specialEntered47 = true;
        } else if (this._st3S2State.specialEntered47 && currentRegion === S2_R40) {
            this._st3S2State.specialEntered47 = false;
            this.st3S2SetMode("normal");
        }
    };

    Game_Event.prototype.st3S2TryTriggerSpecial = function() {
        if (this.st3S2Mode() !== "normal") return false;
        const soldierRegion = regionAt(this.x, this.y);
        if (!SOLDIER2_SPECIAL_TRIGGER_REGIONS.has(soldierRegion)) return false;
        if (regionAt($gamePlayer.x, $gamePlayer.y) !== S2_R47) return false;

        this._st3S2State.specialEntered47 = false;
        this.st3S2SetMode("special");
        this.resetStopCount();
        return true;
    };

    Game_Event.prototype.st3S2UpdateChase = function() {
        if (!isSoldier2(this)) return;
        this.st3S2InitState();
        if (!this._st3S2State) return;
        if (!$gameSwitches.value(SOLDIER2_START_SWITCH)) return;

        const currentRegion = regionAt(this.x, this.y);

        // V32：兵士2の速度フェーズを5段階で切り替える。
        // 一度進んだフェーズは、同じ座標へ戻っても前段階へ巻き戻さない。
        if (this.x === S2_POINT2_X && this.y === S2_POINT2_Y && this._st3S2State.speedPhase === "start") {
            this._st3S2State.speedPhase = "point2";
        }
        if (this.x === S2_POINT3_X && this.y === S2_POINT3_Y && this._st3S2State.speedPhase === "point2") {
            this._st3S2State.speedPhase = "point3";
        }
        if (this.x === S2_POINT4_X && this.y === S2_POINT4_Y && this._st3S2State.speedPhase === "point3") {
            this._st3S2State.speedPhase = "point4";
        }
        // 現Map152のRegion51は(16,11)。Region判定を正本とし、到達後は最終速度を維持。
        if (currentRegion === S2_R51 && this._st3S2State.speedPhase !== "region51") {
            this._st3S2State.speedPhase = "region51";
        }

        // 46/51は特殊追跡判定地点。51は同時に高速化地点。
        if (this.st3S2Mode() === "normal") {
            this.st3S2TryTriggerSpecial();
        }

        if (this.st3S2Mode() === "special") {
            if (currentRegion === S2_R47) {
                this._st3S2State.specialEntered47 = true;
            } else if (
                this._st3S2State.specialEntered47 &&
                currentRegion === S2_R40
            ) {
                // 47を抜けて40へ戻った時だけ通常追跡へ復帰。
                this._st3S2State.specialEntered47 = false;
                this.st3S2SetMode("normal");
            }
        }

        this.st3S2ApplySpeed();

        const d = this.st3S2FindDirectionToPlayer();
        this._st3S2State.debugLastDirection = d;
        if (d > 0) this.moveStraight(d);
    };

    // ---------------------------------------------------------------------
    // 自律移動
    // ---------------------------------------------------------------------

    const _Game_Event_updateSelfMovement =
        Game_Event.prototype.updateSelfMovement;

    Game_Event.prototype.updateSelfMovement = function() {
        if (isSoldier2(this)) {
            if (!$gameSwitches.value(SOLDIER2_START_SWITCH)) {
                _Game_Event_updateSelfMovement.call(this);
                return;
            }

            // 落下死亡中は追跡を止め、死亡演出と競合させない。
            if ($gameSwitches.value(PIT_FALLING_SWITCH)) return;

            // Page3＝捕獲確定後は停止。
            if ($gameSelfSwitches.value(selfSwitchKey(SOLDIER2_ID, "A"))) {
                return;
            }

            // V18 ラスト演出：速度だけ1へ落とし、経路はこれまで成功している
            // Region制約付きの兵士2追跡ロジックをそのまま使う。
            if (soldier2Finale.phase === "player_retreat") {
                this.setMoveSpeed(FINAL_SOLDIER_SLOW_SPEED);
                this.setMoveFrequency(5);

                // サヤカが安全地帯へ退避する間だけ速度1のスローモーション。
                // 元の通行ルールを維持し、退避先ではなく(30,17)を目指す。
                if (this.x === PLAYER_GOAL_X && this.y === PLAYER_GOAL_Y) return;

                if (!this.isMoving()) {
                    this.st3S2RefreshFinalRegionMode();
                    const d = this.st3S2FindDirectionToFinalGoal();
                    this._st3S2State.debugLastDirection = d;
                    if (d > 0) this.moveStraight(d);
                }
                return;
            }
            if (soldier2Finale.phase === "soldier_approach") {
                // 退避完了後はスロー解除。ラスト専用速度6で、既存追跡のまま(30,17)へ迫る。
                this.setMoveSpeed(FINAL_SOLDIER_CHARGE_SPEED);
                this.setMoveFrequency(5);

                if (this.x === PLAYER_GOAL_X && this.y === PLAYER_GOAL_Y) return;

                if (!this.isMoving()) {
                    this.st3S2RefreshFinalRegionMode();
                    const d = this.st3S2FindDirectionToFinalGoal();
                    this._st3S2State.debugLastDirection = d;
                    if (d > 0) this.moveStraight(d);
                }
                return;
            }
            if (soldier2Finale.phase === "soldier_fall" ||
                soldier2Finale.phase === "done") {
                return;
            }

            this.st3S2UpdateChase();
            return;
        }

        if (!isSoldier1(this)) {
            _Game_Event_updateSelfMovement.call(this);
            return;
        }

        if (!$gameSwitches.value(CHASE_SWITCH)) {
            this.st3SetMode("idle");
            _Game_Event_updateSelfMovement.call(this);
            return;
        }

        // セルフスイッチAがONならページ3＝捕獲完了。
        // 追跡は即停止。
        if (
            $gameSelfSwitches.value(
                selfSwitchKey(SOLDIER1_ID, "A")
            )
        ) {
            return;
        }

        if (this._st3State && this._st3State.thinking) {
            return;
        }

        this.st3UpdateChase();
    };

    // ---------------------------------------------------------------------
    // V25 隣接捕獲補助
    // ---------------------------------------------------------------------

    function directionFromToAdjacent(x1, y1, x2, y2) {
        if (x2 === x1 && y2 === y1 + 1) return 2;
        if (x2 === x1 - 1 && y2 === y1) return 4;
        if (x2 === x1 + 1 && y2 === y1) return 6;
        if (x2 === x1 && y2 === y1 - 1) return 8;
        return 0;
    }

    function adjacentCaptureEdgeInfo(event) {
        if (!event) return { direction: 0, eventPass: false, playerPass: false, open: false };
        const d = directionFromToAdjacent(event.x, event.y, $gamePlayer.x, $gamePlayer.y);
        if (!d) return { direction: 0, eventPass: false, playerPass: false, open: false };
        const eventPass = $gameMap.isPassable(event.x, event.y, d);
        const playerPass = $gameMap.isPassable($gamePlayer.x, $gamePlayer.y, 10 - d);
        return { direction: d, eventPass, playerPass, open: eventPass && playerPass };
    }

    function hasOpenTileEdgeToPlayer(event) {
        // キャラクター衝突は見ず、兵士とサヤカの間の「地形上の壁」だけ確認する。
        // 両側の通行判定が成立する時だけ補助捕獲を許可し、壁越し捕獲を防ぐ。
        return adjacentCaptureEdgeInfo(event).open;
    }

    function isCharacterFullySettled(character) {
        if (!character) return false;
        if (character.isMoving && character.isMoving()) return false;
        const rx = Number(character._realX);
        const ry = Number(character._realY);
        const x = Number(character.x);
        const y = Number(character.y);
        if (![rx, ry, x, y].every(Number.isFinite)) return false;
        const EPS = 0.001;
        return Math.abs(rx - x) <= EPS && Math.abs(ry - y) <= EPS;
    }

    function tryStartAdjacentCapture(event, selfSwitchId) {
        if (!event || event._erased) return;
        if ($gameSelfSwitches.value(selfSwitchKey(selfSwitchId, "A"))) return;
        if (event.isStarting && event.isStarting()) return;

        // V27: 論理座標だけが先に次マスへ進んだ移動途中では捕獲しない。
        // 画面上でも兵士が隣接マスへ完全到着してから補助捕獲を許可する。
        if (!isCharacterFullySettled(event)) return;
        if (!hasOpenTileEdgeToPlayer(event)) return;

        event.start();
    }

    function updateAdjacentCaptureAssist() {
        if (!isTargetMap()) return;
        if ($gameSwitches.value(PIT_FALLING_SWITCH)) return;

        const soldier1 = $gameMap.event(SOLDIER1_ID);
        if ($gameSwitches.value(CHASE_SWITCH) && !midCheckpointReached() &&
            (!soldierProfile().relaxed || (!$gameSwitches.value(ROCK_PUSH_SWITCH) &&
            !$gameSwitches.value(ROCK_CRUSHED_SWITCH)))) {
            tryStartAdjacentCapture(soldier1, SOLDIER1_ID);
        }

        // ラスト演出を開始した後は、兵士2が落下・死亡してdoneになった後も捕獲を無効化する。
        if (isSoldier2FinaleCaptureBlocked()) return;

        const soldier2 = $gameMap.event(SOLDIER2_ID);
        if ($gameSwitches.value(SOLDIER2_START_SWITCH) && !oldCharmFrames && !oldCharmDialogue) {
            tryStartAdjacentCapture(soldier2, SOLDIER2_ID);
        }
    }

    // ---------------------------------------------------------------------
    // Region24 追跡開始
    // ---------------------------------------------------------------------

    function updateStartTrigger() {
        if (!isTargetMap()) return;
        if ($gameSwitches.value(CHASE_SWITCH)) return;

        if (regionAt($gamePlayer.x, $gamePlayer.y) === START_REGION) {
            $gameSwitches.setValue(CHASE_SWITCH, true);

            const soldier = $gameMap.event(SOLDIER1_ID);

            if (soldier) {
                soldier.st3StartNormal();
            }
        }
    }

    // ---------------------------------------------------------------------
    // V06 DEBUG計測：Region51以降の実プレイ余裕
    // ---------------------------------------------------------------------
    Game_Event.prototype.st3S2DebugPathDistanceToPlayer = function() {
        if (!isSoldier2(this)) return null;
        const goalX = $gamePlayer.x;
        const goalY = $gamePlayer.y;
        if (!this.st3S2CanEnterRegion(regionAt(goalX, goalY))) return null;

        const startX = this.x;
        const startY = this.y;
        if (startX === goalX && startY === goalY) return 0;

        const queue = [{ x: startX, y: startY, dist: 0 }];
        let head = 0;
        let searched = 0;
        const visited = new Set([key(startX, startY)]);
        const directions = [2, 4, 6, 8];

        while (head < queue.length && searched < SEARCH_LIMIT) {
            const current = queue[head++];
            searched++;
            for (const d of directions) {
                const nx = $gameMap.roundXWithDirection(current.x, d);
                const ny = $gameMap.roundYWithDirection(current.y, d);
                const nk = key(nx, ny);
                if (visited.has(nk)) continue;
                if (!this.st3S2CanSearchStep(current.x, current.y, d)) continue;
                const nd = current.dist + 1;
                if (nx === goalX && ny === goalY) return nd;
                visited.add(nk);
                queue.push({ x: nx, y: ny, dist: nd });
            }
        }
        return null;
    };

    function updateS2Measure() {
        if (!isTargetMap() || !$gameSwitches.value(SOLDIER2_START_SWITCH)) return;
        if (!s2Measure) resetS2Measure();
        if (s2Measure.frozen) return;

        const s = $gameMap.event(SOLDIER2_ID);
        if (!s) return;

        const px = $gamePlayer.x;
        const py = $gamePlayer.y;
        const sr = regionAt(s.x, s.y);
        const pr = regionAt(px, py);

        if (s2Measure.player51Frame == null && pr === S2_R51) {
            s2Measure.player51Frame = Graphics.frameCount;
            s2Measure.lastPlayerX = px;
            s2Measure.lastPlayerY = py;
        }

        if (s2Measure.player51Frame != null && (px !== s2Measure.lastPlayerX || py !== s2Measure.lastPlayerY)) {
            s2Measure.playerTilesAfter51 += Math.abs(px - s2Measure.lastPlayerX) + Math.abs(py - s2Measure.lastPlayerY);
            s2Measure.lastPlayerX = px;
            s2Measure.lastPlayerY = py;
        }

        if (s2Measure.soldier51Frame == null && sr === S2_R51) {
            s2Measure.soldier51Frame = Graphics.frameCount;
            s2Measure.soldier51ManhattanGap = Math.abs(s.x - px) + Math.abs(s.y - py);
            s2Measure.soldier51PathGap = s.st3S2DebugPathDistanceToPlayer();
        }

        if (s2Measure.soldier51Frame != null) {
            const manhattan = Math.abs(s.x - px) + Math.abs(s.y - py);
            const path = s.st3S2DebugPathDistanceToPlayer();
            const compareGap = path != null ? path : manhattan;
            const currentMin = s2Measure.minPathGap != null ? s2Measure.minPathGap : s2Measure.minManhattanGap;
            if (currentMin == null || compareGap < currentMin) {
                s2Measure.minManhattanGap = manhattan;
                s2Measure.minPathGap = path;
                s2Measure.minGapPlayerX = px;
                s2Measure.minGapPlayerY = py;
                s2Measure.minGapSoldierX = s.x;
                s2Measure.minGapSoldierY = s.y;
            }
        }

        let freezeReason = null;
        if ($gameSelfSwitches.value(selfSwitchKey(SOLDIER2_ID, "A"))) freezeReason = "S2_CAPTURE";
        else if ($gameSwitches.value(PIT_FALLING_SWITCH)) freezeReason = "PIT";

        if (freezeReason) freezeS2Measure(freezeReason);
    }

    // V28 捕獲演出：兵士とサヤカを向かい合わせる
    function forceDirection(character, direction) {
        if (!character || !direction) return;
        const wasFixed = character.isDirectionFixed ? character.isDirectionFixed() : false;
        if (wasFixed && character.setDirectionFix) character.setDirectionFix(false);
        if (character.setDirection) character.setDirection(direction);
        if (wasFixed && character.setDirectionFix) character.setDirectionFix(true);
    }

    function oppositeDirection(direction) {
        if (direction === 2) return 8;
        if (direction === 4) return 6;
        if (direction === 6) return 4;
        if (direction === 8) return 2;
        return 0;
    }

    function facePlayerAndSoldier(event) {
        if (!event || !$gamePlayer) return;

        // まず現在の相対位置を優先する。
        const soldierToPlayer = directionFromToAdjacent(
            event.x, event.y, $gamePlayer.x, $gamePlayer.y
        );

        if (soldierToPlayer) {
            forceDirection(event, soldierToPlayer);
            forceDirection($gamePlayer, oppositeDirection(soldierToPlayer));
            return;
        }

        // 万一同一マス扱い等になった場合は兵士の向きを基準に補完する。
        const soldierDirection = event.direction ? event.direction() : 0;
        if (soldierDirection) {
            forceDirection(event, soldierDirection);
            forceDirection($gamePlayer, oppositeDirection(soldierDirection));
        }
    }

    // 兵士2の「イベントから接触」が開始した瞬間に、Page3へ切り替わる前の速度・距離を固定する。
    const _Game_Event_start_ST3S2Measure = Game_Event.prototype.start;
    Game_Event.prototype.start = function() {
        // 捕獲イベントが始まる直前に向きを補正。
        // 通常Event TouchとV27隣接捕獲補助はいずれも最終的にevent.start()へ到達するため、
        // ここを共通入口にする。
        if (isSoldier1(this) &&
            $gameSwitches.value(CHASE_SWITCH) &&
            !$gameSelfSwitches.value(selfSwitchKey(SOLDIER1_ID, "A"))) {
            facePlayerAndSoldier(this);
        }

        if (isSoldier2(this) && $gameSwitches.value(SOLDIER2_START_SWITCH)) {
            if (oldCharmDialogue) return;
            // ゴール到達と接触が同フレームでも、死亡イベントよりラスト演出を優先する。
            if ($gamePlayer.x === PLAYER_GOAL_X &&
                $gamePlayer.y === PLAYER_GOAL_Y &&
                !$gameSwitches.value(FINAL_PIT_OPEN_SWITCH)) {
                if (!isSoldier2FinaleCaptureBlocked() && !$gameSelfSwitches.value(selfSwitchKey(SOLDIER2_ID, "A"))) facePlayerAndSoldier(this);
                startSoldier2Finale();
                return;
            }

            // ラスト演出開始後はdone後もEvent002のイベント接触（捕獲死亡）を無効化。
            if (isSoldier2FinaleCaptureBlocked()) return;

            if (!$gameSelfSwitches.value(selfSwitchKey(SOLDIER2_ID, "A"))) {
                // お守り所持時は専用会話を開始し、死亡イベント・死亡計測を開始しない。
                if (tryOldCharm(this)) return;
                facePlayerAndSoldier(this);
                freezeS2Measure("S2_CONTACT");
            }
        }
        _Game_Event_start_ST3S2Measure.call(this);
    };

    // ---------------------------------------------------------------------
    // V07 DEBUG：兵士2の診断状態を画面右上へ表示（プラグイン設定でON/OFF）
    // ---------------------------------------------------------------------
    const S2_DEBUG = Number(p.DebugDisplay || 0) === 1;

    function st3S2DebugElement() {
        if (!S2_DEBUG || typeof document === "undefined") return null;
        let el = document.getElementById("st3-s2-v03-debug");
        if (!el) {
            el = document.createElement("div");
            el.id = "st3-s2-v03-debug";
            Object.assign(el.style, {
                position: "fixed",
                right: "8px",
                top: "8px",
                zIndex: "99999",
                background: "rgba(0,0,0,0.82)",
                color: "white",
                padding: "8px 10px",
                font: "14px/1.35 monospace",
                whiteSpace: "pre",
                pointerEvents: "none"
            });
            document.body.appendChild(el);
        }
        return el;
    }

    function renderS2Debug() {
        const el = st3S2DebugElement();
        if (!el) return;
        if (!isTargetMap()) {
            el.style.display = "none";
            return;
        }
        el.style.display = "block";
        const s = $gameMap.event(SOLDIER2_ID);
        if (!s) {
            el.textContent = "[V27 ADJ CAPTURE FIX]\nEvent002 not found";
            return;
        }
        s.st3S2InitState();
        const st = s._st3S2State || {};
        const pr = regionAt($gamePlayer.x, $gamePlayer.y);
        const sr = regionAt(s.x, s.y);
        const dirs = [[8,"U"],[6,"R"],[2,"D"],[4,"L"]];
        const around = dirs.map(([d,label]) => {
            const nx = $gameMap.roundXWithDirection(s.x, d);
            const ny = $gameMap.roundYWithDirection(s.y, d);
            const r = regionAt(nx, ny);
            let ok = false;
            try { ok = s.st3S2CanSearchStep(s.x, s.y, d); } catch (_) {}
            return `${label}:R${r}/${ok ? "OK" : "X"}`;
        }).join("  ");
        const playerReachable = s.st3S2CanEnterRegion(pr);
        const triggerReady = SOLDIER2_SPECIAL_TRIGGER_REGIONS.has(sr) && pr === S2_R47;
        // リトライ後は前回死亡時の固定値を表示。追跡中は現在の計測値を表示。
        const m = s2FrozenMeasure || s2Measure;
        el.textContent = [
            "[V32 S2 SPEED PARAMS]",
            `#125:${$gameSwitches.value(SOLDIER2_START_SWITCH) ? "ON" : "OFF"}  #128:${$gameSwitches.value(SOLDIER2_CLEAR_SWITCH) ? "ON" : "OFF"}  #129:${$gameSwitches.value(FINAL_PIT_OPEN_SWITCH) ? "ON" : "OFF"}`,
            `FINAL:${soldier2Finale.phase}`,
            `S2 XY:${s.x},${s.y}  real:${s._realX.toFixed(2)},${s._realY.toFixed(2)}`,
            `S2 R:${sr}  MODE:${st.mode || "---"}`,
            `SPD PHASE:${String(st.speedPhase || "start").toUpperCase()}  ENTER47:${st.specialEntered47 ? "Y" : "N"}`,
            `S2 SPEED:${s.moveSpeed()}  DIR:${st.debugLastDirection || 0}`,
            `P XY:${$gamePlayer.x},${$gamePlayer.y}  R:${pr}  SPEED:${$gamePlayer.moveSpeed()}`,
            `P reachable:${playerReachable ? "YES" : "NO"}`,
            `SPECIAL ready:${triggerReady ? "YES" : "NO"}`,
            around,
            "--- 51 MEASURE ---",
            `P51 FRAME:${m && m.player51Frame != null ? m.player51Frame : "---"}`,
            `S2 51 FRAME:${m && m.soldier51Frame != null ? m.soldier51Frame : "---"}`,
            `51 FRAME GAP:${m && m.player51Frame != null && m.soldier51Frame != null ? m.soldier51Frame - m.player51Frame : "---"}`,
            `P TILES after51:${m ? m.playerTilesAfter51 : "---"}`,
            `S2@51 GAP path/man:${m && m.soldier51PathGap != null ? m.soldier51PathGap : "---"}/${m && m.soldier51ManhattanGap != null ? m.soldier51ManhattanGap : "---"}`,
            `MIN GAP path/man:${m && m.minPathGap != null ? m.minPathGap : "---"}/${m && m.minManhattanGap != null ? m.minManhattanGap : "---"}`,
            `MIN XY P:${m && m.minGapPlayerX != null ? `${m.minGapPlayerX},${m.minGapPlayerY}` : "---"} S2:${m && m.minGapSoldierX != null ? `${m.minGapSoldierX},${m.minGapSoldierY}` : "---"}`,
            `FREEZE GAP path/man:${m && m.freezeGapPath != null ? m.freezeGapPath : "---"}/${m && m.freezeGapManhattan != null ? m.freezeGapManhattan : "---"}`,
            `FREEZE XY P:${m && m.freezePlayerX != null ? `${m.freezePlayerX},${m.freezePlayerY}` : "---"} S2:${m && m.freezeSoldierX != null ? `${m.freezeSoldierX},${m.freezeSoldierY}` : "---"}`,
            `FREEZE SPEED P/S2:${m && m.freezePlayerSpeed != null ? m.freezePlayerSpeed : "---"}/${m && m.freezeSoldierSpeed != null ? m.freezeSoldierSpeed : "---"}`,
            `MEASURE:${m && m.frozen ? `FROZEN ${m.freezeReason}` : "LIVE"}`
        ].join("\n");
    }

    const _Game_Player_canMove_ST3Soldier2Finale = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() {
        if (isTargetMap() && (isSoldier2FinaleRunning() || oldCharmDialogue)) return false;
        return _Game_Player_canMove_ST3Soldier2Finale.call(this);
    };

    const _Game_Map_update = Game_Map.prototype.update;

    Game_Map.prototype.update = function(sceneActive) {
        if (isTargetMap()) {
            captureSoldier1InitialSnapshot();
            captureSoldier2InitialSnapshot();
        }

        if (isTargetMap()) {
            updateOldCharmStun(sceneActive);
            updateOldCharmDialogue(sceneActive);
        }
        _Game_Map_update.call(this, sceneActive);

        if (isTargetMap()) {
            updateStartTrigger();
            const st = $gameMap.event(SOLDIER1_ID)?._st3State;
            if (soldierProfile().relaxed && st && $gameSwitches.value(CHASE_SWITCH) &&
                $gameSwitches.value(ROCK_ACTIVE_SWITCH) && st.rockStartFrame == null) {
                st.rockStartFrame = Graphics.frameCount;
                // 猶予の超過後に岩が起動した場合は同期させない。
                // 既に追いつきかけている兵士が岩に先に助けられる逆転を防ぐため、
                // 起動後だけ追跡速度に小さな補正を掛ける。捕獲は既存接触判定のみ。
                if (st.chaseStartFrame != null &&
                    st.rockStartFrame - st.chaseStartFrame > soldierProfile().rockLimit) {
                    st.rockSyncSpeed = Math.min(6, speedFromLevel(NORMAL_SPEED_LEVEL) + 0.25);
                }
            }
            updateSoldier2Lifecycle();
            updatePlayerStageSpeedTransitions();
            updatePlayerRegion51();

            if (!oldCharmDialogue && soldier2Finale.phase === "idle" &&
                $gamePlayer.x === PLAYER_GOAL_X &&
                $gamePlayer.y === PLAYER_GOAL_Y) {
                startSoldier2Finale();
            }
            updateSoldier2Finale();
            updateAdjacentCaptureAssist();
            updateS2Measure();
        }
        renderS2Debug();
    };

    // ---------------------------------------------------------------------
    // リスポーン検出
    // ---------------------------------------------------------------------

    // 捕獲死亡コモンイベントの「同一Map152への場所移動」を検出するため、
    // 転送予約された時点でリセットを予約する。
    const _Game_Player_reserveTransfer =
        Game_Player.prototype.reserveTransfer;

    Game_Player.prototype.reserveTransfer = function(
        mapId,
        x,
        y,
        d,
        fadeType
    ) {
        const leavingTargetMap = isTargetMap() && mapId !== MAP_ID;

        _Game_Player_reserveTransfer.call(
            this,
            mapId,
            x,
            y,
            d,
            fadeType
        );

        // Map152から1階など別マップへ出る時は、ステージ速度を持ち越さない。
        if (leavingTargetMap) {
            clearOldCharmStun();
            $gamePlayer.setMoveSpeed(clampMoveSpeed(PLAYER_GOAL_SPEED));
            playerStartSpeedApplied = false;
            playerFast = false;
            playerGoalSpeedApplied = false;
        }

        // 現在Map152で、追跡中またはセルフA ONの状態から
        // Map152 (1,3) へ移動する場合だけリスポーン扱い。
        if (
            isTargetMap() &&
            mapId === MAP_ID &&
            x === 1 &&
            y === 3 &&
            (
                $gameSwitches.value(CHASE_SWITCH) ||
                $gameSelfSwitches.value(
                    selfSwitchKey(SOLDIER1_ID, "A")
                ) ||
                $gameSwitches.value(SOLDIER2_START_SWITCH) ||
                $gameSelfSwitches.value(
                    selfSwitchKey(SOLDIER2_ID, "A")
                ) ||
                playerFast
            )
        ) {
            respawnResetArmed = true;
        }
    };

    // 別マップ → Map152 の場合
    const _Game_Map_setup = Game_Map.prototype.setup;

    Game_Map.prototype.setup = function(mapId) {
        const wasTargetMap = this.mapId() === MAP_ID;
        _Game_Map_setup.call(this, mapId);

        // 外部マップとの移動だけで解除。同一マップの死亡復帰・ロード再読込では維持。
        if (wasTargetMap !== (mapId === MAP_ID)) setStageSaveLocked(false);

        if (mapId !== MAP_ID) {
            soldier1InitialSnapshot = null;
            soldier2InitialSnapshot = null;
            s2FrozenMeasure = null;
            previousSoldier1Crushed = false;
            previousSoldier2Start = false;
            playerStartSpeedApplied = false;
            playerFast = false;
            playerGoalSpeedApplied = false;
            resetSoldier2FinaleState();
            resetS2Measure();
            return;
        }

        if (respawnResetArmed) {
            resetChaseState();
        } else {
            // 通常入場（リトライではない）では前回の固定ログを破棄。
            s2FrozenMeasure = null;
            previousSoldier1Crushed = $gameSwitches.value(SOLDIER1_CRUSHED_SWITCH);
            previousSoldier2Start = $gameSwitches.value(SOLDIER2_START_SWITCH);
            playerStartSpeedApplied = false;
            playerFast = false;
            playerGoalSpeedApplied = false;
            resetSoldier2FinaleState();
            resetS2Measure();
        }
    };

    // データ抽出ではMap.setupを通らない場合がある。別セッションのリトライ予約を破棄。
    const _ST3_extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        _ST3_extractSaveContents.call(this, contents);
        restoreLegacyStageSaveLock();
        // V41: リトライ直後など加速前のセーブをロードした時だけ、
        // 前セッションの内部フラグで再加速がスキップされることを防ぐ。
        // 保存された座標・スイッチ・速度・イベント状態には手を加えない。
        if (isTargetMap() && $gameSystem[STAGE_SAVE_LOCK_KEY] === false &&
            !$gameSwitches.value(CHASE_SWITCH) &&
            !$gameSwitches.value(SOLDIER1_CRUSHED_SWITCH) &&
            !$gameSwitches.value(SOLDIER2_START_SWITCH) &&
            !$gameSwitches.value(FINAL_PIT_OPEN_SWITCH)) {
            playerStartSpeedApplied = false;
            playerFast = false;
            playerGoalSpeedApplied = false;
            previousSoldier1Crushed = false;
            previousSoldier2Start = false;
            resetSoldier2FinaleState();
            s2FrozenMeasure = null;
            resetS2Measure();
        } else if (midExploration()) {
            previousSoldier1Crushed = true;
            previousSoldier2Start = false;
            playerStartSpeedApplied = true;
            playerFast = false;
            playerGoalSpeedApplied = false;
            resetSoldier2FinaleState();
            s2FrozenMeasure = null;
            resetS2Measure();
            setStageSaveLocked(true);
        } else if (isTargetMap() && $gameSwitches.value(SOLDIER2_CLEAR_SWITCH) &&
            $gameSwitches.value(FINAL_PIT_OPEN_SWITCH)) {
            // A completed-stage save may be loaded without Map.setup. Never
            // treat its already-set chase switches as a fresh transition.
            previousSoldier1Crushed = $gameSwitches.value(SOLDIER1_CRUSHED_SWITCH);
            previousSoldier2Start = $gameSwitches.value(SOLDIER2_START_SWITCH);
            playerStartSpeedApplied = true;
            playerFast = true;
            playerGoalSpeedApplied = true;
            resetSoldier2FinaleState();
            soldier2Finale.phase = "done";
            s2FrozenMeasure = null;
            resetS2Measure();
        }
        respawnResetArmed = false;
        soldier1InitialSnapshot = null;
        soldier2InitialSnapshot = null;
    };

    // 同一Map152 → Map152 の場合
    const _Game_Player_performTransfer =
        Game_Player.prototype.performTransfer;

    Game_Player.prototype.performTransfer = function() {
        const wasTransferring = this.isTransferring();
        if (wasTransferring && this._needsMapReload) respawnResetArmed = false;

        _Game_Player_performTransfer.call(this);

        if (
            wasTransferring &&
            respawnResetArmed &&
            $gameMap.mapId() === MAP_ID &&
            !this.isTransferring()
        ) {
            resetChaseState();
        }
    };

})();
