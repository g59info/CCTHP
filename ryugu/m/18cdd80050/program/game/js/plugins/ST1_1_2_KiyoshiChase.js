/*:
 * @target MZ
 * @plugindesc v2.18 ST1-2 Map181 キヨシ追跡（Region81視認時FORCE追加）
 * @author OpenAI
 *
 * @param MapId
 * @text 対象Map ID
 * @type number
 * @default 181
 *
 * @param KiyoshiEventId
 * @text キヨシ Event ID
 * @type number
 * @default 1
 *
 * @param ChaseSwitchId
 * @text 追跡中スイッチ
 * @type switch
 * @default 221
 * @desc #0221 ST1-2_キヨシ追跡中
 *
 * @param BarracksReachedSwitchId
 * @text 宿舎到達済みスイッチ
 * @type switch
 * @default 228
 * @desc #0228 ST1-2_宿舎到達済み
 *
 * @param ShopReachedSwitchId
 * @text 店到達済みスイッチ
 * @type switch
 * @default 229
 * @desc #0229 ST1-2_店到達済み
 *
 * @param SecondLapSwitchId
 * @text 2周目開始済みスイッチ
 * @type switch
 * @default 230
 * @desc #0230 ST1-2_2周目開始済み。道具屋裏口通過時にMZ側でON。2周目の通常状態でRegion60到達時にOFF。
 *
 * @param SpawnRegionId
 * @text Region 50：出現地点
 * @type number
 * @default 50
 *
 * @param Route1RegionId
 * @text Region 51：第1ルート
 * @type number
 * @default 51
 *
 * @param Check1RegionId
 * @text Region 52：第1判定地点
 * @type number
 * @default 52
 *
 * @param Route2RegionId
 * @text Region 53：第2ルート
 * @type number
 * @default 53
 *
 * @param Check2RegionId
 * @text Region 54：第2判定地点
 * @type number
 * @default 54
 *
 * @param ContinueRegionId
 * @text Region 55：第1判定継続地点
 * @type number
 * @default 55
 *
 * @param BarracksRegionId
 * @text Region 60：宿舎到達
 * @type number
 * @default 60
 *
 * @param ShopRegionId
 * @text Region 70：店到達
 * @type number
 * @default 70
 *
 * @param ForceCaptureRegionId
 * @text Region 80：強制追跡トリガー
 * @type number
 * @default 80
 *
 * @param SharedRouteForceRegionId
 * @text Region 81：第1ルート兼強制追跡
 * @type number
 * @default 81
 * @desc キヨシにはRegion51相当。サヤカが踏むとRegion80同様に強制追跡。
 *
 * @param EventPassRegionId
 * @text Region 90：イベント通過許可
 * @type number
 * @default 90
 * @desc 強制追跡時、このRegion上のイベントだけ衝突判定を無視。壁の通行判定は守ります。
 *
 * @param Check1EventPassRegionId
 * @text Region 92：52兼イベント通過許可
 * @type number
 * @default 92
 * @desc Region52と同じ判定地点＋Region90と同じイベント通過許可。
 *
 * @param ContinueEventPassRegionId
 * @text Region 95：55兼イベント通過許可
 * @type number
 * @default 95
 * @desc Region55と同じ継続判定＋Region90と同じイベント通過許可。
 *
 * @param SecondForceUpARegionId
 * @text Region 100：80兼2周目上側境界
 * @type number
 * @default 100
 * @desc 1周目はRegion80相当。2周目はRegion111から強制追跡。
 *
 * @param SecondForceUpBRegionId
 * @text Region 101：2周目境界
 * @type number
 * @default 101
 * @desc 2周目のみ。Region113から右向きで強制追跡。
 *
 * @param SecondForceRightARegionId
 * @text Region 102：55兼2周目右側境界
 * @type number
 * @default 102
 * @desc 1周目はRegion55相当。2周目はRegion110から強制追跡。
 *
 * @param SecondForceRightBRegionId
 * @text Region 103：2周目右側境界
 * @type number
 * @default 103
 * @desc 2周目のみ。Region110から強制追跡。
 *
 * @param SecondForceDownRegionId
 * @text Region 104：55兼2周目下側境界
 * @type number
 * @default 104
 * @desc 1周目はRegion55相当。2周目はRegion112から強制追跡。
 *
 * @param SecondForceExtraRegionId
 * @text Region 105：2周目追加境界
 * @type number
 * @default 105
 * @desc 2周目のみ。Region114から上向きで強制追跡。
 *
 * @param SecondSpawnRightRegionId
 * @text Region 110：2周目 右側出現地点
 * @type number
 * @default 110
 * @desc Region102/103で発火した時のキヨシ出現地点。右向き。
 *
 * @param SecondSpawnUpRegionId
 * @text Region 111：2周目 上側出現地点
 * @type number
 * @default 111
 * @desc Region100で発火した時のキヨシ出現地点。上向き。
 *
 * @param SecondSpawnDownRegionId
 * @text Region 112：2周目 下側出現地点
 * @type number
 * @default 112
 * @desc Region104で発火した時のキヨシ出現地点。下向き。
 *
 * @param SecondSpawn101RegionId
 * @text Region 113：2周目 Region101出現地点
 * @type number
 * @default 113
 * @desc Region101で発火した時のキヨシ出現地点。右向き。
 *
 * @param SecondSpawn105RegionId
 * @text Region 114：2周目 Region105出現地点
 * @type number
 * @default 114
 * @desc Region105で発火した時のキヨシ出現地点。上向き。
 *
 * @param RouteMoveSpeed
 * @text 旧ルート移動速度（互換用）
 * @type number
 * @min 1
 * @max 6
 * @default 3
 * @desc V12では使用しません（旧設定互換用）。
 *
 * @param RouteStartSpeedV13
 * @text 50地点 開始速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 3.40
 * @desc Region50からRegion92までの加速開始速度。
 *
 * @param RouteEndSpeedV13
 * @text 92地点 到達速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 4.00
 * @desc Region92到達時の速度。92以降はこの速度を維持します。
 *
 * @param Route2StartSpeedV14
 * @text 53区間 開始速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 4.00
 * @desc Region52/92からRegion54へ向かう第2ルートの開始速度。
 *
 * @param Route2EndSpeedV14
 * @text 54地点 到達速度
 * @type number
 * @decimals 2
 * @min 1
 * @max 6
 * @default 4.50
 * @desc 第2ルートでRegion54へ到達する時の速度。
 *
 * @param LookFramesEach
 * @text 左右確認 各ウェイト(F)
 * @type number
 * @min 1
 * @default 15
 * @desc 左15F＋右15F＝合計30F（約0.5秒）。
 *
 * @param Region92LookFramesV12
 * @text Region92 確認ウェイト(F)
 * @type number
 * @min 1
 * @default 15
 * @desc 上15F→下15F→上15Fの各ウェイト。
 *
 * @param ForceMoveSpeed
 * @text 強制追跡速度
 * @type number
 * @min 1
 * @max 6
 * @default 5
 *
 * @param DebugDisplay
 * @text 診断表示
 * @type boolean
 * @on ON
 * @off OFF
 * @default true
 * @desc 検証用。完成時はOFF推奨。
 *
 * @command PrepareChase
 * @text 追跡準備
 * @desc Region50へキヨシを配置・表示して待機させます。#0221は変更しません。
 *
 * @command ResetRuntime
 * @text 追跡ランタイムをリセット
 * @desc テスト用。スイッチ値は変更せず、プラグイン内部状態だけ初期化します。
 *
 * @help
 * ■1周目追跡開始（V15以降）
 * MZ側は「追跡準備」→ キヨシ『サヤカ！』→ #0221 ON の順で実行します。
 * 「追跡準備」はRegion50への配置・表示・待機だけを行い、#0221は変更しません。
 *
 * ■2周目（V20）
 * #0230 2周目開始済みON かつ #0228 宿舎到達済みOFF、#0221追跡中OFFの時だけ監視します。
 * #0230は道具屋裏口通過時にMZ側でONにしてください。
 * 100     → Region111へ出現・上向き → キヨシ『サヤカ！\.\.\^』→ 強制追跡
 * 101     → Region113へ出現・右向き → キヨシ『サヤカ！\.\.\^』→ 強制追跡
 * 102/103 → Region110へ出現・右向き → キヨシ『サヤカ！\.\.\^』→ 強制追跡
 * 104     → Region112へ出現・下向き → キヨシ『サヤカ！\.\.\^』→ 強制追跡
 * 105     → Region114へ出現・上向き → キヨシ『サヤカ！\.\.\^』→ 強制追跡
 * 2周目の通常状態でRegion60へ到達したら #0230をOFFにして宿舎到達。強制追跡開始後はRegion60/70を無効扱いにします。
 * #0228がONの宿舎ルートでは2周目監視を行いません。
 * 追跡成功でキヨシを消す時は「透明化ON＋すり抜けON」にして、見えない当たり判定を残しません。
 *
 * ■V14の設計
 * MZ標準の「すり抜けON」を追跡状態として常用しません。
 * 壁・通行不可タイルと、イベント/NPCの衝突を分けて判定します。
 *
 * 通常ルート：
 *   50 → 51/81 → 52/92 → 53 → 54
 *   Region50では速度3.40で開始し、Region92まで1マスごとに滑らかに加速、
 *   Region92到達時に速度4.00になります。
 *   Region92到達時は「上向き15F→下向き15F→上向き15F」を行い、
 *   その後に第1判定（52/92判定）を実行し、継続時は53→54を速度4.00→4.50へ滑らかに加速します。
 *   ただしキヨシがRegion81へ到達した時点で、サヤカがX=40～43 / Y=19～21にいる場合は
 *   視認済みとして92の確認演出を行わず、その場で強制追跡へ移行します。
 *   Region経路とマップ通行判定を守りながら進みます。
 *   通常ルート上ではNPC/イベント衝突だけを無視します。
 *   壁・通行不可タイルは抜けません。
 *
 * 強制追跡：
 *   サヤカが80/81を踏む、または52/54判定に失敗すると開始。
 *   毎歩サヤカへの経路を再探索します。
 *   壁・通行不可タイルは絶対に通りません。
 *   NPC・通常優先イベントは障害物として迂回します。
 *   Region90/92/95上だけは、そのマスのイベント衝突を無視して通過できます。
 *   サヤカまで完全な経路が取れない場合も、到達可能範囲の中で
 *   サヤカへ最も近づけるマスを選んで進みます。
 *
 * 捕獲：
 *   強制追跡中、キヨシがサヤカの上下左右1マスまで来たら捕獲予約。
 *   その瞬間からサヤカの新規移動入力を止め、すでに移動中なら1マス分の移動完了を待ちます。
 *   サヤカとキヨシがタイル中央へ揃ってから、互いの方向を向いて以下を自動実行します。
 *     キヨシ「やっと捕まえたぞ、サヤカ！\.\.」
 *     サヤカ「…っ！\.\.」
 *     30Fで暗転 → GAME OVER
 *   捕獲時に進行中のNPC会話/選択肢を強制終了し、NPC側のイベントInterpreterと
 *   メッセージウィンドウを完全に閉じる専用フェーズを挟んでから捕獲演出を開始します。
 *
 * Region：
 *   50 出現地点
 *   51 第1ルート
 *   52 第1判定地点
 *   53 第2ルート
 *   54 第2判定地点
 *   55 52判定時の継続エリア
 *   60 宿舎到達 → #0228 ON。通常追跡中ならその場で追跡終了＋キヨシ非表示
 *   70 店到達   → #0229 ON。通常追跡中ならその場で追跡終了＋キヨシ非表示
 *   80 サヤカが踏むと即強制追跡
 *   81 キヨシには51、サヤカには80
 *   90 強制追跡時のイベント通過許可
 *   92 52＋イベント通過許可
 *   95 55＋イベント通過許可
 *   100 1周目は80相当／2周目は111出現トリガー
 *   101 2周目のみ113出現トリガー
 *   102 1周目は55相当／2周目は110出現トリガー
 *   103 2周目のみ110出現トリガー
 *   104 1周目は55相当／2周目は112出現トリガー
 *   105 2周目のみ114出現トリガー
 *   110 2周目Region102/103用のキヨシ出現地点（右向き）
 *   111 2周目Region100用のキヨシ出現地点（上向き）
 *   112 2周目Region104用のキヨシ出現地点（下向き）
 *   113 2周目Region101用のキヨシ出現地点（右向き）
 *   114 2周目Region105用のキヨシ出現地点（上向き）
 *
 * ■60/70到達
 * 1周目：強制追跡中ではない場合、サヤカが60または70へ入った瞬間に追跡成功。
 * 2周目：強制追跡開始前のRegion60は宿舎到達成功として#0230をOFF。
 * 強制追跡開始後は1周目と同じくRegion60/70を無効扱いにし、追跡を終了しません。
 * 成功時は#0221をOFF、キヨシを「透明化ON＋すり抜けON」にします。
 *
 * ■会話中
 * 通常ルート/左右確認はイベント・メッセージ中に停止します。
 * 強制追跡だけは会話中でも継続します。
 *
 * ■透明化/すり抜け
 * 透明化とすり抜け状態はプラグイン側で制御します。
 * 通常時の実状態は「すり抜けOFF」です。
 * イベント衝突だけ無視して1歩進める必要がある瞬間のみ、内部で一時的に
 * すり抜けをONにし、マップ通行可能を事前確認した上で即OFFへ戻します。
 * そのため壁抜けはしません。
 */

(() => {
  'use strict';

  const scriptSrc = (document.currentScript && document.currentScript.src) || '';
  const PLUGIN = decodeURIComponent(scriptSrc.split('/').pop().replace(/\.js$/i, '')) || 'ST1_1_2_KiyoshiChase';
  const p = PluginManager.parameters(PLUGIN);

  const MAP_ID = Math.max(1, Number(p.MapId || 181));
  const KIYOSHI_EVENT_ID = Math.max(1, Number(p.KiyoshiEventId || 1));
  const CHASE_SWITCH_ID = Math.max(1, Number(p.ChaseSwitchId || 221));
  const BARRACKS_REACHED_SWITCH_ID = Math.max(1, Number(p.BarracksReachedSwitchId || 228));
  const SHOP_REACHED_SWITCH_ID = Math.max(1, Number(p.ShopReachedSwitchId || 229));
  const SECOND_LAP_SWITCH_ID = Math.max(1, Number(p.SecondLapSwitchId || 230));

  const REGION_SPAWN = Math.max(1, Number(p.SpawnRegionId || 50));
  const REGION_ROUTE1 = Math.max(1, Number(p.Route1RegionId || 51));
  const REGION_CHECK1 = Math.max(1, Number(p.Check1RegionId || 52));
  const REGION_ROUTE2 = Math.max(1, Number(p.Route2RegionId || 53));
  const REGION_CHECK2 = Math.max(1, Number(p.Check2RegionId || 54));
  const REGION_CONTINUE = Math.max(1, Number(p.ContinueRegionId || 55));
  const REGION_BARRACKS = Math.max(1, Number(p.BarracksRegionId || 60));
  const REGION_SHOP = Math.max(1, Number(p.ShopRegionId || 70));
  const REGION_FORCE = Math.max(1, Number(p.ForceCaptureRegionId || 80));
  const REGION_ROUTE1_FORCE = Math.max(1, Number(p.SharedRouteForceRegionId || 81));
  const REGION_EVENT_PASS = Math.max(1, Number(p.EventPassRegionId || 90));
  const REGION_CHECK1_EVENT_PASS = Math.max(1, Number(p.Check1EventPassRegionId || 92));
  const REGION_CONTINUE_EVENT_PASS = Math.max(1, Number(p.ContinueEventPassRegionId || 95));
  const REGION_SECOND_UP_A = Math.max(1, Number(p.SecondForceUpARegionId || 100));
  const REGION_SECOND_UP_B = Math.max(1, Number(p.SecondForceUpBRegionId || 101));
  const REGION_SECOND_RIGHT_A = Math.max(1, Number(p.SecondForceRightARegionId || 102));
  const REGION_SECOND_RIGHT_B = Math.max(1, Number(p.SecondForceRightBRegionId || 103));
  const REGION_SECOND_DOWN = Math.max(1, Number(p.SecondForceDownRegionId || 104));
  const REGION_SECOND_EXTRA = Math.max(1, Number(p.SecondForceExtraRegionId || 105));
  const REGION_SECOND_SPAWN_RIGHT = Math.max(1, Number(p.SecondSpawnRightRegionId || 110));
  const REGION_SECOND_SPAWN_UP = Math.max(1, Number(p.SecondSpawnUpRegionId || 111));
  const REGION_SECOND_SPAWN_DOWN = Math.max(1, Number(p.SecondSpawnDownRegionId || 112));
  const REGION_SECOND_SPAWN_101 = Math.max(1, Number(p.SecondSpawn101RegionId || 113));
  const REGION_SECOND_SPAWN_105 = Math.max(1, Number(p.SecondSpawn105RegionId || 114));

  // Region81到達時の視認範囲（Map181固定）。
  // サヤカがこの矩形内にいる場合、92での確認演出を待たず即FORCEへ移行する。
  const REGION81_SIGHT_X_MIN = 40;
  const REGION81_SIGHT_X_MAX = 43;
  const REGION81_SIGHT_Y_MIN = 19;
  const REGION81_SIGHT_Y_MAX = 21;

  const ROUTE_MOVE_SPEED = Math.min(6, Math.max(1, Number(p.RouteMoveSpeed || 3))); // 旧設定互換
  const ROUTE_START_SPEED = Math.min(6, Math.max(1, Number(p.RouteStartSpeedV13 || 3.40)));
  const ROUTE_END_SPEED = Math.min(6, Math.max(1, Number(p.RouteEndSpeedV13 || 4.00)));
  const ROUTE2_START_SPEED = Math.min(6, Math.max(1, Number(p.Route2StartSpeedV14 || 4.00)));
  const ROUTE2_END_SPEED = Math.min(6, Math.max(1, Number(p.Route2EndSpeedV14 || 4.50)));
  const LOOK_FRAMES_EACH = Math.max(1, Math.floor(Number(p.LookFramesEach || 15)));
  const REGION92_LOOK_FRAMES = Math.max(1, Math.floor(Number(p.Region92LookFramesV12 || 15)));
  const FORCE_MOVE_SPEED = Math.min(6, Math.max(1, Number(p.ForceMoveSpeed || 5)));
  const DEBUG_DISPLAY = String(p.DebugDisplay || 'true') === 'true';


  // FORCE CHASE中は、宿舎のベッド調査とEvent106の宿舎到着メッセージを開始させない。
  // #0221は通常追跡でもONになるため、スイッチではなく内部STATE.FORCEを正本判定にする。
  const FORCE_BLOCKED_EVENT_IDS = new Set([82, 83, 84, 85, 90, 91, 92, 93, 106]);

  const STATE = {
    IDLE: 'IDLE',
    ROUTE1: 'ROUTE1 50→52/92',
    LOOK92_UP1: 'LOOK92 UP 1',
    LOOK92_DOWN: 'LOOK92 DOWN',
    LOOK92_UP2: 'LOOK92 UP 2',
    LOOK52_L: 'LOOK52 LEFT',
    LOOK52_R: 'LOOK52 RIGHT',
    ROUTE2: 'ROUTE2 52→54',
    LOOK54_L: 'LOOK54 LEFT',
    LOOK54_R: 'LOOK54 RIGHT',
    FORCE: 'FORCE CHASE',
    SECOND_ALERT: 'SECOND LAP / ALERT',
    CAPTURE_ALIGN: 'CAPTURE / ALIGN',
    CAPTURE_INTERRUPT: 'CAPTURE / INTERRUPT',
    CAPTURE_KIYOSHI: 'CAPTURE / KIYOSHI',
    CAPTURE_SAYAKA: 'CAPTURE / SAYAKA',
    CAPTURE_FADE: 'CAPTURE / FADE OUT',
    SUCCESS: 'SUCCESS / HANDOFF',
    ERROR: 'ERROR'
  };

  const R = {
    state: STATE.IDLE,
    timer: 0,
    error: '',
    started: false,
    lastMapId: 0,
    lastPlayerRegion: 0,
    lastKiyoshiRegion: 0,
    lastReason: '-',
    originalThrough: null,
    originalTransparent: null,
    forcePathMode: '-',
    forceTargetX: null,
    forceTargetY: null,
    captureInterruptTimer: 0,
    captureFadeTimer: 0,
    accelTotalSteps: 0,
    accelStepsStarted: 0,
    accelReached92: false,
    route2TotalSteps: 0,
    route2StepsStarted: 0,
    prepared: false,
    secondLapTriggerRegion: 0,
    secondLapSpawnRegion: 0,
    secondLapDirection: 0
  };

  const DIRS = [2, 4, 6, 8];

  function onTargetMap() {
    return !!$gameMap && $gameMap.mapId() === MAP_ID;
  }


  // プレイヤーが調べるイベントの開始口でだけ遮断する。
  // 通常追跡中はR.stateがFORCEではないため、従来どおりベッドを調べられる。
  const _Game_Event_start_ST1_1_2_KiyoshiChase = Game_Event.prototype.start;
  Game_Event.prototype.start = function() {
    if (onTargetMap() && R.state === STATE.FORCE && FORCE_BLOCKED_EVENT_IDS.has(this.eventId())) {
      return;
    }
    _Game_Event_start_ST1_1_2_KiyoshiChase.call(this);
  };

  function chaseSwitchOn() {
    return !!$gameSwitches && !!$gameSwitches.value(CHASE_SWITCH_ID);
  }

  function kiyoshi() {
    return onTargetMap() ? $gameMap.event(KIYOSHI_EVENT_ID) : null;
  }

  function playerRegion() {
    if (!onTargetMap() || !$gamePlayer) return 0;
    return $gameMap.regionId($gamePlayer.x, $gamePlayer.y);
  }

  function eventRegion(ev) {
    if (!onTargetMap() || !ev) return 0;
    return $gameMap.regionId(ev.x, ev.y);
  }

  function isCheck1Region(regionId) {
    return regionId === REGION_CHECK1 || regionId === REGION_CHECK1_EVENT_PASS;
  }

  function isContinueRegion(regionId) {
    return regionId === REGION_CONTINUE ||
      regionId === REGION_CONTINUE_EVENT_PASS ||
      regionId === REGION_SECOND_RIGHT_A ||
      regionId === REGION_SECOND_DOWN;
  }

  function isEventPassRegion(regionId) {
    return regionId === REGION_EVENT_PASS ||
      regionId === REGION_CHECK1_EVENT_PASS ||
      regionId === REGION_CONTINUE_EVENT_PASS;
  }

  function setState(next, reason = '') {
    if (R.state === next && !reason) return;
    R.state = next;
    if (reason) R.lastReason = reason;
    if (DEBUG_DISPLAY && reason) console.log(`[${PLUGIN}] ${next}: ${reason}`);
  }

  // 2周目の強制追跡開始後、GAME OVER直前に#0221がOFFになった瞬間の
  // 境界Region再発火を防ぐ一時ガード。プラグイン内部状態のresetRuntimeでは消さない。
  let secondLapRetriggerGuard = false;

  function resetRuntime() {
    R.state = STATE.IDLE;
    R.timer = 0;
    R.error = '';
    R.started = false;
    R.lastPlayerRegion = 0;
    R.lastKiyoshiRegion = 0;
    R.lastReason = '-';
    R.originalThrough = null;
    R.originalTransparent = null;
    R.forcePathMode = '-';
    R.forceTargetX = null;
    R.forceTargetY = null;
    R.captureInterruptTimer = 0;
    R.captureFadeTimer = 0;
    R.accelTotalSteps = 0;
    R.accelStepsStarted = 0;
    R.accelReached92 = false;
    R.route2TotalSteps = 0;
    R.route2StepsStarted = 0;
    R.prepared = false;
    R.secondLapTriggerRegion = 0;
    R.secondLapSpawnRegion = 0;
    R.secondLapDirection = 0;
  }

  PluginManager.registerCommand(PLUGIN, 'PrepareChase', () => {
    prepareChase();
  });

  PluginManager.registerCommand(PLUGIN, 'ResetRuntime', () => {
    resetRuntime();
  });

  function findFirstRegionTile(regionId) {
    if (!onTargetMap()) return null;
    const w = $gameMap.width();
    const h = $gameMap.height();
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if ($gameMap.regionId(x, y) === regionId) return { x, y };
      }
    }
    return null;
  }

  function prepareChase() {
    if (!onTargetMap()) {
      console.warn(`[${PLUGIN}] 追跡準備はMap${MAP_ID}上で実行してください。`);
      return;
    }

    const ev = kiyoshi();
    if (!ev) {
      console.warn(`[${PLUGIN}] Event ${KIYOSHI_EVENT_ID} が見つからないため追跡準備できません。`);
      return;
    }

    const spawn = findFirstRegionTile(REGION_SPAWN);
    if (!spawn) {
      console.warn(`[${PLUGIN}] Region ${REGION_SPAWN} が見つからないため追跡準備できません。`);
      return;
    }

    // 現在のイベント状態を退避してから、追跡用の内部状態だけ初期化する。
    const originalThrough = ev.isThrough();
    const originalTransparent = ev.isTransparent();
    resetRuntime();
    R.originalThrough = originalThrough;
    R.originalTransparent = originalTransparent;

    // 1周目の追跡準備では、前回の残存を避けるため2周目フラグを必ずOFF。
    if ($gameSwitches) $gameSwitches.setValue(SECOND_LAP_SWITCH_ID, false);

    // Region50への瞬間移動中だけ隠し、配置完了後は表示して待機。
    ev.setTransparent(true);
    ev.locate(spawn.x, spawn.y);
    ev.setMoveSpeed(ROUTE_START_SPEED);
    ev.setThrough(false);
    ev.setDirectionFix(false);
    ev.setDirection(4); // 追跡準備時は左向きで待機
    ev.setTransparent(false);

    R.accelTotalSteps = routeDistanceToRegion92(ev, spawn.x, spawn.y);
    R.accelStepsStarted = 0;
    R.accelReached92 = eventRegion(ev) === REGION_CHECK1_EVENT_PASS;
    R.route2TotalSteps = 0;
    R.route2StepsStarted = 0;
    R.prepared = true;
    R.lastReason = `PREPARED (${spawn.x},${spawn.y}) / WAIT #${CHASE_SWITCH_ID} ON`;
  }

  function nextXY(x, y, d) {
    return {
      x: $gameMap.roundXWithDirection(x, d),
      y: $gameMap.roundYWithDirection(y, d)
    };
  }

  function mapPassableFor(ev, x, y, d) {
    const n = nextXY(x, y, d);
    if (!$gameMap.isValid(n.x, n.y)) return false;
    return ev.isMapPassable(x, y, d);
  }

  // MZの通常通行判定は「タイル画像を使ったイベント」も allTiles() に含めるため、
  // Region90/92/95の「イベントだけ通過」の意図でも、ドアイベント等のタイル画像で
  // isMapPassable() がfalseになる場合がある。
  // そこでイベント通過Regionだけは、地形レイヤー本体(layeredTiles)だけで通行可否を確認する。
  function layeredPassageAllows(x, y, bit) {
    const flags = $gameMap.tilesetFlags();
    const tiles = $gameMap.layeredTiles(x, y);
    for (const tile of tiles) {
      const flag = flags[tile] || 0;
      if ((flag & 0x10) !== 0) continue; // ☆：下層へ判定を渡す
      if ((flag & bit) === 0) return true;
      if ((flag & bit) === bit) return false;
    }
    return false;
  }

  function baseMapPassableFor(x, y, d) {
    const n = nextXY(x, y, d);
    if (!$gameMap.isValid(n.x, n.y)) return false;
    const bit = (1 << (d / 2 - 1)) & 0x0f;
    const reverse = 10 - d;
    const reverseBit = (1 << (reverse / 2 - 1)) & 0x0f;
    return layeredPassageAllows(x, y, bit) && layeredPassageAllows(n.x, n.y, reverseBit);
  }

  function normalPriorityEventBlocks(x, y, mover) {
    const events = $gameMap.eventsXyNt(x, y);
    return events.some(e => e && e !== mover && e.isNormalPriority());
  }

  function playerOccupies(x, y) {
    return !!$gamePlayer && $gamePlayer.pos(x, y);
  }

  function forceCanEnter(ev, fromX, fromY, d) {
    const n = nextXY(fromX, fromY, d);
    if (!$gameMap.isValid(n.x, n.y)) return false;

    const fromRegionId = $gameMap.regionId(fromX, fromY);
    const toRegionId = $gameMap.regionId(n.x, n.y);
    const touchesEventPassRegion = isEventPassRegion(fromRegionId) || isEventPassRegion(toRegionId);

    // Region90/92/95は、入る時だけでなく「そのマスから出る時」も
    // タイル画像イベントを通行判定から外す。宿舎入口(39,10)=Region95から
    // 宿舎内(39,9)=Region60へ抜ける1歩もここに含まれる。
    const passable = touchesEventPassRegion
      ? baseMapPassableFor(fromX, fromY, d)
      : mapPassableFor(ev, fromX, fromY, d);
    if (!passable) return false;

    // サヤカ自身のマスには入らない。上下左右1マスで停止する。
    if (playerOccupies(n.x, n.y)) return false;

    // 到着先が90/92/95なら、その地点のイベント衝突を無視する。
    if (isEventPassRegion(toRegionId)) return true;

    // 出発元だけが90/92/95の場合でも、到着先の通常優先イベント/NPCは守る。
    if (normalPriorityEventBlocks(n.x, n.y, ev)) return false;

    return true;
  }

  // 壁の通行判定は事前に守り、必要な1歩だけイベント衝突を無視する。
  // Region90/92/95への進入だけでなく、そのRegionから退出する1歩も対象。
  function moveOneStepIgnoringCharacters(ev, d) {
    const n = nextXY(ev.x, ev.y, d);
    const fromRegionId = $gameMap.regionId(ev.x, ev.y);
    const toRegionId = $gameMap.regionId(n.x, n.y);
    const touchesEventPassRegion = isEventPassRegion(fromRegionId) || isEventPassRegion(toRegionId);
    const passable = touchesEventPassRegion
      ? baseMapPassableFor(ev.x, ev.y, d)
      : mapPassableFor(ev, ev.x, ev.y, d);
    if (!passable) {
      ev.setMovementSuccess(false);
      return false;
    }
    const oldThrough = ev.isThrough();
    ev.setThrough(true);
    ev.moveStraight(d);
    ev.setThrough(oldThrough);
    return ev.isMovementSucceeded();
  }

  function moveForceStep(ev, d) {
    if (!forceCanEnter(ev, ev.x, ev.y, d)) {
      ev.setMovementSuccess(false);
      return false;
    }

    const n = nextXY(ev.x, ev.y, d);
    const fromRegionId = $gameMap.regionId(ev.x, ev.y);
    const toRegionId = $gameMap.regionId(n.x, n.y);

    // 90/92/95へ入る1歩、または90/92/95から出る1歩だけ、
    // タイル画像イベントによる通行阻害を無視する。
    if (isEventPassRegion(fromRegionId) || isEventPassRegion(toRegionId)) {
      return moveOneStepIgnoringCharacters(ev, d);
    }

    // 通常の強制追跡は、MZ本来の衝突判定を使う。
    ev.setThrough(false);
    ev.moveStraight(d);
    return ev.isMovementSucceeded();
  }

  function bfsRouteDirection(ev, allowedRegions, goalRegionTest) {
    const allowed = new Set(allowedRegions);
    const queue = [{ x: ev.x, y: ev.y, first: 0 }];
    const visited = new Set([`${ev.x},${ev.y}`]);
    let qi = 0;

    if (goalRegionTest($gameMap.regionId(ev.x, ev.y))) return 0;

    while (qi < queue.length) {
      const cur = queue[qi++];
      for (const d of DIRS) {
        const n = nextXY(cur.x, cur.y, d);
        if (!$gameMap.isValid(n.x, n.y)) continue;
        const key = `${n.x},${n.y}`;
        if (visited.has(key)) continue;
        if (!mapPassableFor(ev, cur.x, cur.y, d)) continue;

        const regionId = $gameMap.regionId(n.x, n.y);
        if (!allowed.has(regionId)) continue;

        const first = cur.first || d;
        if (goalRegionTest(regionId)) return first;

        visited.add(key);
        queue.push({ x: n.x, y: n.y, first });
      }
    }

    return 0;
  }

  // Region50からRegion92まで、通常ルート上の最短マス数を測る。
  // イベント/NPCは通常ルートでは無視するため、ここでもマップ通行判定＋Regionだけを見る。
  function routeDistanceToRegion92(ev, startX, startY) {
    if ($gameMap.regionId(startX, startY) === REGION_CHECK1_EVENT_PASS) return 0;

    const allowed = new Set([REGION_SPAWN, REGION_ROUTE1, REGION_ROUTE1_FORCE, REGION_CHECK1, REGION_CHECK1_EVENT_PASS]);
    const queue = [{ x: startX, y: startY, depth: 0 }];
    const visited = new Set([`${startX},${startY}`]);
    let qi = 0;

    while (qi < queue.length) {
      const cur = queue[qi++];
      for (const d of DIRS) {
        const n = nextXY(cur.x, cur.y, d);
        if (!$gameMap.isValid(n.x, n.y)) continue;
        const key = `${n.x},${n.y}`;
        if (visited.has(key)) continue;
        if (!mapPassableFor(ev, cur.x, cur.y, d)) continue;

        const regionId = $gameMap.regionId(n.x, n.y);
        if (!allowed.has(regionId)) continue;
        const depth = cur.depth + 1;
        if (regionId === REGION_CHECK1_EVENT_PASS) return depth;

        visited.add(key);
        queue.push({ x: n.x, y: n.y, depth });
      }
    }
    return 0;
  }

  // V13/V14：Region50→92を、実際の経路マス数に合わせて開始速度→到達速度へ滑らかに加速。
  // 8マスなら 3.40, 3.49, 3.57, 3.66, 3.74, 3.83, 3.91, 4.00 の順。
  function routeAccelSpeedForNextStep() {
    const n = R.accelTotalSteps;
    if (n <= 1) return ROUTE_END_SPEED;
    const i = Math.min(Math.max(R.accelStepsStarted, 0), n - 1);
    const t = i / (n - 1);
    return ROUTE_START_SPEED + (ROUTE_END_SPEED - ROUTE_START_SPEED) * t;
  }

  function constantSpeedSecondsForAccelSection() {
    const n = R.accelTotalSteps;
    if (n <= 0) return 0;
    const framesPerTile = 256 / Math.pow(2, ROUTE_START_SPEED);
    return (n * framesPerTile) / 60;
  }

  function rampSpeedSecondsForAccelSection() {
    const n = R.accelTotalSteps;
    if (n <= 0) return 0;
    if (n === 1) return (256 / Math.pow(2, ROUTE_START_SPEED)) / 60;
    let frames = 0;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const speed = ROUTE_START_SPEED + (ROUTE_END_SPEED - ROUTE_START_SPEED) * t;
      frames += 256 / Math.pow(2, speed);
    }
    return frames / 60;
  }

  // V14：第1判定地点（52/92）からRegion54までの第2ルート距離を測る。
  function routeDistanceToRegion54(ev, startX, startY) {
    if ($gameMap.regionId(startX, startY) === REGION_CHECK2) return 0;

    const allowed = new Set([REGION_CHECK1, REGION_CHECK1_EVENT_PASS, REGION_ROUTE2, REGION_CHECK2]);
    const queue = [{ x: startX, y: startY, depth: 0 }];
    const visited = new Set([`${startX},${startY}`]);
    let qi = 0;

    while (qi < queue.length) {
      const cur = queue[qi++];
      for (const d of DIRS) {
        const n = nextXY(cur.x, cur.y, d);
        if (!$gameMap.isValid(n.x, n.y)) continue;
        const key = `${n.x},${n.y}`;
        if (visited.has(key)) continue;
        if (!mapPassableFor(ev, cur.x, cur.y, d)) continue;

        const regionId = $gameMap.regionId(n.x, n.y);
        if (!allowed.has(regionId)) continue;
        const depth = cur.depth + 1;
        if (regionId === REGION_CHECK2) return depth;

        visited.add(key);
        queue.push({ x: n.x, y: n.y, depth });
      }
    }
    return 0;
  }

  // Region53→54区間を、実際の経路マス数に合わせて4.00→4.50へ滑らかに加速。
  function route2AccelSpeedForNextStep() {
    const n = R.route2TotalSteps;
    if (n <= 1) return ROUTE2_END_SPEED;
    const i = Math.min(Math.max(R.route2StepsStarted, 0), n - 1);
    const t = i / (n - 1);
    return ROUTE2_START_SPEED + (ROUTE2_END_SPEED - ROUTE2_START_SPEED) * t;
  }

  function mapDistance(x1, y1, x2, y2) {
    const dx = Math.abs($gameMap.deltaX(x1, x2));
    const dy = Math.abs($gameMap.deltaY(y1, y2));
    return dx + dy;
  }

  function isAdjacentToPlayer(x, y) {
    return mapDistance(x, y, $gamePlayer.x, $gamePlayer.y) === 1;
  }

  function directionTowardPlayerFrom(x, y) {
    const sx = $gameMap.deltaX($gamePlayer.x, x);
    const sy = $gameMap.deltaY($gamePlayer.y, y);
    if (Math.abs(sx) > Math.abs(sy)) return sx > 0 ? 6 : 4;
    if (sy !== 0) return sy > 0 ? 2 : 8;
    if (sx !== 0) return sx > 0 ? 6 : 4;
    return 0;
  }

  // 強制追跡用。
  // 1) 到達可能な「サヤカ隣接マス」があれば、その完全経路の最初の1歩を返す。
  // 2) なければ、到達可能範囲の中でサヤカへ最も近い地点へ向かう最初の1歩を返す。
  function findForcePath(ev) {
    const startDist = mapDistance(ev.x, ev.y, $gamePlayer.x, $gamePlayer.y);
    const queue = [{ x: ev.x, y: ev.y, first: 0, depth: 0 }];
    const visited = new Set([`${ev.x},${ev.y}`]);
    let qi = 0;

    let best = {
      x: ev.x,
      y: ev.y,
      first: 0,
      depth: 0,
      dist: startDist
    };

    while (qi < queue.length) {
      const cur = queue[qi++];

      for (const d of DIRS) {
        const n = nextXY(cur.x, cur.y, d);
        if (!$gameMap.isValid(n.x, n.y)) continue;
        const key = `${n.x},${n.y}`;
        if (visited.has(key)) continue;
        if (!forceCanEnter(ev, cur.x, cur.y, d)) continue;

        const first = cur.first || d;
        const depth = cur.depth + 1;
        const dist = mapDistance(n.x, n.y, $gamePlayer.x, $gamePlayer.y);

        // 隣接地点まで完全な経路が見つかった時点で最短経路。
        if (dist === 1) {
          return { direction: first, mode: 'EXACT', targetX: n.x, targetY: n.y };
        }

        // 完全経路が無い場合に備えて「到達可能な最接近地点」を保持。
        if (dist < best.dist || (dist === best.dist && depth < best.depth)) {
          best = { x: n.x, y: n.y, first, depth, dist };
        }

        visited.add(key);
        queue.push({ x: n.x, y: n.y, first, depth });
      }
    }

    if (best.first) {
      return {
        direction: best.first,
        mode: 'FALLBACK',
        targetX: best.x,
        targetY: best.y
      };
    }

    return { direction: 0, mode: 'BLOCKED', targetX: ev.x, targetY: ev.y };
  }

  function startChase() {
    const ev = kiyoshi();
    if (!ev) {
      R.error = `Event ${KIYOSHI_EVENT_ID} が見つかりません`;
      setState(STATE.ERROR, R.error);
      return;
    }

    const spawn = findFirstRegionTile(REGION_SPAWN);
    if (!spawn) {
      R.error = `Region ${REGION_SPAWN} が見つかりません`;
      setState(STATE.ERROR, R.error);
      return;
    }

    if (!R.prepared) {
      R.originalThrough = ev.isThrough();
      R.originalTransparent = ev.isTransparent();

      // 「追跡準備」を使わず直接#0221をONにした場合の互換動作。
      ev.setTransparent(true);
      ev.locate(spawn.x, spawn.y);
    }

    // 準備済みならその場から開始。未準備なら従来どおりRegion50から開始。
    R.accelTotalSteps = routeDistanceToRegion92(ev, ev.x, ev.y);
    R.accelStepsStarted = 0;
    R.accelReached92 = eventRegion(ev) === REGION_CHECK1_EVENT_PASS;
    ev.setMoveSpeed(ROUTE_START_SPEED);
    ev.setThrough(false);
    ev.setDirectionFix(false);
    ev.setTransparent(false);

    R.prepared = false;
    R.started = true;
    R.forcePathMode = '-';
    R.forceTargetX = null;
    R.forceTargetY = null;
    setState(STATE.ROUTE1, `START (${spawn.x},${spawn.y}) / 50→92:${R.accelTotalSteps} steps`);
  }

  function updateArrivalFlags() {
    if (!onTargetMap() || !chaseSwitchOn()) return;

    // 強制追跡開始後は1周目・2周目共通でRegion60/70を完全に無効化する。
    // 到達済みフラグも変更しない。
    if (R.state === STATE.FORCE || captureLocksPlayerInput()) return;

    const pr = playerRegion();
    if (pr === REGION_BARRACKS) {
      if (!$gameSwitches.value(BARRACKS_REACHED_SWITCH_ID)) {
        $gameSwitches.setValue(BARRACKS_REACHED_SWITCH_ID, true);
      }
      if ($gameSwitches.value(SECOND_LAP_SWITCH_ID)) {
        $gameSwitches.setValue(SECOND_LAP_SWITCH_ID, false);
      }
      R.lastReason = `PLAYER REGION ${REGION_BARRACKS} → #${BARRACKS_REACHED_SWITCH_ID} ON / #${SECOND_LAP_SWITCH_ID} OFF`;
    }
    if (pr === REGION_SHOP && !$gameSwitches.value(SHOP_REACHED_SWITCH_ID)) {
      $gameSwitches.setValue(SHOP_REACHED_SWITCH_ID, true);
      R.lastReason = `PLAYER REGION ${REGION_SHOP} → #${SHOP_REACHED_SWITCH_ID} ON`;
    }
  }

  function reachedSuccessFlag() {
    return !!(
      $gameSwitches.value(BARRACKS_REACHED_SWITCH_ID) ||
      $gameSwitches.value(SHOP_REACHED_SWITCH_ID)
    );
  }

  function playerOnForceRegion() {
    const pr = playerRegion();
    return pr === REGION_FORCE ||
      pr === REGION_ROUTE1_FORCE ||
      pr === REGION_SECOND_UP_A;
  }

  function playerInRegion81SightZone() {
    if (!onTargetMap() || !$gamePlayer) return false;
    return $gamePlayer.x >= REGION81_SIGHT_X_MIN &&
      $gamePlayer.x <= REGION81_SIGHT_X_MAX &&
      $gamePlayer.y >= REGION81_SIGHT_Y_MIN &&
      $gamePlayer.y <= REGION81_SIGHT_Y_MAX;
  }

  function secondLapEligible() {
    if (!onTargetMap() || !$gameSwitches) return false;
    return !secondLapRetriggerGuard &&
      !!$gameSwitches.value(SECOND_LAP_SWITCH_ID) &&
      !$gameSwitches.value(BARRACKS_REACHED_SWITCH_ID) &&
      !$gameSwitches.value(CHASE_SWITCH_ID);
  }

  function isSecondLapForceActive() {
    return R.state === STATE.FORCE && R.secondLapTriggerRegion > 0;
  }

  function secondLapTriggerInfo(regionId) {
    if (regionId === REGION_SECOND_UP_A) {
      return { triggerRegion: regionId, spawnRegion: REGION_SECOND_SPAWN_UP, direction: 8, label: 'UP' };
    }
    if (regionId === REGION_SECOND_UP_B) {
      return { triggerRegion: regionId, spawnRegion: REGION_SECOND_SPAWN_101, direction: 6, label: 'RIGHT' };
    }
    if (regionId === REGION_SECOND_RIGHT_A || regionId === REGION_SECOND_RIGHT_B) {
      return { triggerRegion: regionId, spawnRegion: REGION_SECOND_SPAWN_RIGHT, direction: 6, label: 'RIGHT' };
    }
    if (regionId === REGION_SECOND_DOWN) {
      return { triggerRegion: regionId, spawnRegion: REGION_SECOND_SPAWN_DOWN, direction: 2, label: 'DOWN' };
    }
    if (regionId === REGION_SECOND_EXTRA) {
      return { triggerRegion: regionId, spawnRegion: REGION_SECOND_SPAWN_105, direction: 8, label: 'UP' };
    }
    return null;
  }

  function beginSecondLapAlert(info) {
    if (!info || !onTargetMap()) return false;

    const ev = kiyoshi();
    if (!ev) {
      R.error = `Event ${KIYOSHI_EVENT_ID} が見つかりません`;
      setState(STATE.ERROR, R.error);
      return false;
    }

    const spawn = findFirstRegionTile(info.spawnRegion);
    if (!spawn) {
      R.error = `2周目出現Region ${info.spawnRegion} が見つかりません`;
      setState(STATE.ERROR, R.error);
      return false;
    }

    const originalThrough = ev.isThrough();
    const originalTransparent = ev.isTransparent();
    resetRuntime();
    R.originalThrough = originalThrough;
    R.originalTransparent = originalTransparent;

    // 出現位置へ瞬間移動する間だけ隠し、指定方向を向いて表示。
    ev.setTransparent(true);
    ev.locate(spawn.x, spawn.y);
    ev.setMoveSpeed(FORCE_MOVE_SPEED);
    ev.setThrough(false);
    ev.setDirectionFix(false);
    ev.setDirection(info.direction);
    ev.setTransparent(false);

    R.started = true;
    R.secondLapTriggerRegion = info.triggerRegion;
    R.secondLapSpawnRegion = info.spawnRegion;
    R.secondLapDirection = info.direction;
    secondLapRetriggerGuard = true;
    R.forcePathMode = 'WAIT ALERT';
    R.forceTargetX = null;
    R.forceTargetY = null;

    showCaptureMessage('キヨシ', 'サヤカ！\\.\\.\\^');
    setState(STATE.SECOND_ALERT, `2ND R${info.triggerRegion} → SPAWN R${info.spawnRegion} ${info.label} / ALERT`);
    return true;
  }

  function updateSecondLapAlert() {
    if (R.state !== STATE.SECOND_ALERT) return;
    if ($gameMessage && $gameMessage.isBusy()) return;

    // 掛け声が閉じてから追跡中スイッチをON。以後は1周目と同じFORCE処理。
    $gameSwitches.setValue(CHASE_SWITCH_ID, true);
    beginForceChase(`2ND R${R.secondLapTriggerRegion} / SPAWN R${R.secondLapSpawnRegion} → FORCE`);
  }

  function beginLook92() {
    const ev = kiyoshi();
    if (!ev) return;
    ev.setMoveSpeed(ROUTE_END_SPEED);
    ev.setThrough(false);
    ev.setTransparent(false);
    ev.setDirection(8);
    R.timer = REGION92_LOOK_FRAMES;
    setState(STATE.LOOK92_UP1, `REGION ${REGION_CHECK1_EVENT_PASS} ARRIVE → LOOK UP`);
  }

  function updateLook92(ev) {
    if (R.timer > 0) {
      R.timer--;
      return;
    }

    if (R.state === STATE.LOOK92_UP1) {
      ev.setDirection(2);
      R.timer = REGION92_LOOK_FRAMES;
      setState(STATE.LOOK92_DOWN, 'LOOK DOWN');
      return;
    }

    if (R.state === STATE.LOOK92_DOWN) {
      ev.setDirection(8);
      R.timer = REGION92_LOOK_FRAMES;
      setState(STATE.LOOK92_UP2, 'LOOK UP');
      return;
    }

    ev.setMoveSpeed(ROUTE_END_SPEED);
    evaluate52();
  }

  function beginLook52() {
    const ev = kiyoshi();
    if (!ev) return;
    ev.setThrough(false);
    ev.setTransparent(false);
    ev.setDirection(4);
    R.timer = LOOK_FRAMES_EACH;
    setState(STATE.LOOK52_L, `REGION ${eventRegion(ev)} ARRIVE`);
  }

  function beginLook54() {
    const ev = kiyoshi();
    if (!ev) return;
    ev.setThrough(false);
    ev.setTransparent(false);
    ev.setDirection(4);
    R.timer = LOOK_FRAMES_EACH;
    setState(STATE.LOOK54_L, `REGION ${REGION_CHECK2} ARRIVE`);
  }

  function evaluate52() {
    if (reachedSuccessFlag()) {
      finishSuccess('52/92: 60/70 到達済み');
      return;
    }
    if (isContinueRegion(playerRegion())) {
      const ev = kiyoshi();
      if (ev) {
        R.route2TotalSteps = routeDistanceToRegion54(ev, ev.x, ev.y);
        R.route2StepsStarted = 0;
        ev.setMoveSpeed(ROUTE2_START_SPEED);
      }
      setState(STATE.ROUTE2, `52/92: PLAYER REGION ${playerRegion()} → CONTINUE / 53→54:${R.route2TotalSteps} steps`);
      return;
    }
    beginForceChase(`52/92: PLAYER REGION ${playerRegion()} / 55・95外`);
  }

  function evaluate54() {
    if (reachedSuccessFlag()) {
      finishSuccess('54: 60/70 到達済み');
      return;
    }
    beginForceChase(`54: 60/70 未到達 / PLAYER REGION ${playerRegion()}`);
  }

  function finishSuccess(reason) {
    const ev = kiyoshi();
    if (ev) {
      ev.setMoveSpeed(ROUTE_END_SPEED);
      // 追跡終了後は見えないキヨシが通路を塞がないよう、透明化＋すり抜けONで退避状態にする。
      ev.setThrough(true);
      ev.setTransparent(true);
    }
    R.forcePathMode = '-';
    setState(STATE.SUCCESS, reason);

    // 成功後は追跡中スイッチも終了。
    // 次フレームのOFF処理で元の透明状態へ戻されないよう、
    // この成功だけは「追跡開始前状態の復元対象」から外す。
    R.started = false;
    $gameSwitches.setValue(CHASE_SWITCH_ID, false);
  }

  function beginForceChase(reason) {
    const ev = kiyoshi();
    if (ev) {
      ev.setMoveSpeed(FORCE_MOVE_SPEED);
      ev.setThrough(false);
      ev.setTransparent(false);
      ev.setDirectionFix(false);
    }
    R.forcePathMode = 'REPATH';
    R.forceTargetX = null;
    R.forceTargetY = null;
    setState(STATE.FORCE, reason);
  }

  function hardCloseWindowForCapture(win) {
    if (!win) return;
    if (typeof win.deactivate === 'function') win.deactivate();
    if (typeof win.close === 'function') win.close();
    // 捕獲時は閉じアニメを待たず、NPC側の表示だけ即座に消す。
    // 次のキヨシ台詞では Window_Message が通常どおり open() される。
    if ('openness' in win) win.openness = 0;
  }

  function closeSceneMessageWindowsForCapture() {
    const scene = (typeof SceneManager !== 'undefined') ? SceneManager._scene : null;
    if (!scene) return;

    const messageWindow = scene._messageWindow;
    if (messageWindow) {
      // MZの Window_Message 内部状態をNPC会話から完全に切り離す。
      if (typeof messageWindow.terminateMessage === 'function') {
        messageWindow.terminateMessage();
      }
      messageWindow._textState = null;
      messageWindow._waitCount = 0;
      messageWindow._showFast = false;
      messageWindow._lineShowFast = false;
      messageWindow._pauseSkip = false;
      messageWindow.pause = false;
      hardCloseWindowForCapture(messageWindow);
    }

    const subWindows = [
      scene._choiceListWindow,
      scene._numberInputWindow,
      scene._eventItemWindow,
      scene._nameBoxWindow
    ];
    for (const win of subWindows) {
      hardCloseWindowForCapture(win);
    }
  }

  function clearInterpreterTree(interpreter) {
    if (!interpreter) return;
    // コモンイベント等の子Interpreterが会話を持っている場合も先に止める。
    if (interpreter._childInterpreter) {
      clearInterpreterTree(interpreter._childInterpreter);
    }
    if (typeof interpreter.clear === 'function') interpreter.clear();
  }

  function clearRunningMapInteractionForCapture() {
    // 重要：キヨシの台詞はこの関数内では開始しない。
    // NPCイベント → Game_Message → Window_Message の順に切り離し、
    // 1フレーム以上の「中断専用状態」を挟んでから捕獲台詞を開始する。
    if ($gameMap && $gameMap._interpreter) {
      clearInterpreterTree($gameMap._interpreter);
    }
    if ($gameMessage) $gameMessage.clear();
    closeSceneMessageWindowsForCapture();
  }

  function captureMessageUiIsClosed() {
    if ($gameMessage && $gameMessage.isBusy()) return false;
    const scene = (typeof SceneManager !== 'undefined') ? SceneManager._scene : null;
    if (!scene) return true;
    const wins = [
      scene._messageWindow,
      scene._choiceListWindow,
      scene._numberInputWindow,
      scene._eventItemWindow,
      scene._nameBoxWindow
    ];
    return wins.every(win => !win || (!win.active && Number(win.openness || 0) === 0));
  }

  function showCaptureMessage(speakerName, text) {
    if (!$gameMessage) return;
    $gameMessage.setSpeakerName(speakerName || '');
    $gameMessage.add(text);
  }

  function directionFromPlayerToEvent(ev) {
    if (!ev || !$gamePlayer || !$gameMap) return 0;
    const dx = $gameMap.deltaX(ev.x, $gamePlayer.x);
    const dy = $gameMap.deltaY(ev.y, $gamePlayer.y);
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 6 : 4;
    if (dy !== 0) return dy > 0 ? 2 : 8;
    return 0;
  }

  function faceSayakaTowardKiyoshi(ev) {
    if (!ev || !$gamePlayer) return;
    const d = directionFromPlayerToEvent(ev);
    if (!d) return;

    const wasFixed = typeof $gamePlayer.isDirectionFixed === 'function'
      ? $gamePlayer.isDirectionFixed()
      : false;
    if (wasFixed && typeof $gamePlayer.setDirectionFix === 'function') {
      $gamePlayer.setDirectionFix(false);
    }
    $gamePlayer.setDirection(d);
    if (wasFixed && typeof $gamePlayer.setDirectionFix === 'function') {
      $gamePlayer.setDirectionFix(true);
    }
  }

  function requestCaptureAlign(ev) {
    if (!ev || !$gamePlayer) return;

    // タイル座標上で隣接した瞬間に捕獲を予約し、新しい移動入力だけを止める。
    // サヤカがすでに1マス移動中なら、その移動自体は完了させてから向き合わせる。
    R.forcePathMode = 'CAPTURE ALIGN';
    R.forceTargetX = ev.x;
    R.forceTargetY = ev.y;
    setState(STATE.CAPTURE_ALIGN, `ADJACENT → WAIT CENTER (${ev.x},${ev.y})`);
  }

  function updateCaptureAlign(ev) {
    if (!ev || !$gamePlayer) return;

    // キヨシとサヤカの両方がタイル中央へ収まるまで待つ。
    // Game_Player.canMove を下でロックしているため、サヤカは次の1歩を開始しない。
    if (ev.isMoving() || $gamePlayer.isMoving()) return;

    // 動的な位置変化で隣接が崩れた場合だけ追跡へ戻す。通常はここには入らない。
    if (!isAdjacentToPlayer(ev.x, ev.y)) {
      R.forcePathMode = 'REPATH AFTER ALIGN';
      setState(STATE.FORCE, 'CAPTURE ALIGN LOST → REPATH');
      return;
    }

    beginCapture(ev);
  }

  function beginCapture(ev) {
    ev.setThrough(false);
    ev.setTransparent(false);
    const d = directionTowardPlayerFrom(ev.x, ev.y);
    if (d) ev.setDirection(d);
    faceSayakaTowardKiyoshi(ev);

    R.forcePathMode = 'CAUGHT';
    R.forceTargetX = ev.x;
    R.forceTargetY = ev.y;
    R.captureFadeTimer = 0;

    // NPC会話をいったん完全に閉じる専用フェーズへ。
    // 同一フレームでキヨシの文章を追加しないのがV08の要点。
    clearRunningMapInteractionForCapture();
    R.captureInterruptTimer = 2;
    setState(STATE.CAPTURE_INTERRUPT, `ADJACENT → INTERRUPT NPC MESSAGE (${ev.x},${ev.y})`);
  }

  function updateCaptureSequence() {
    if (!$gameMessage) return;

    if (R.state === STATE.CAPTURE_INTERRUPT) {
      // 会話イベントが同フレーム末尾などで残ろうとしても、ここで再度切る。
      clearRunningMapInteractionForCapture();
      if (R.captureInterruptTimer > 0) {
        R.captureInterruptTimer--;
        return;
      }
      if (!captureMessageUiIsClosed()) return;

      showCaptureMessage('キヨシ', 'やっと捕まえたぞ、サヤカ！\\.\\.');
      setState(STATE.CAPTURE_KIYOSHI, 'NPC MESSAGE CLOSED → KIYOSHI MESSAGE START');
      return;
    }

    if (R.state === STATE.CAPTURE_KIYOSHI) {
      if ($gameMessage.isBusy()) return;
      showCaptureMessage('サヤカ', '…っ！\\.\\.');
      setState(STATE.CAPTURE_SAYAKA, 'KIYOSHI MESSAGE END');
      return;
    }

    if (R.state === STATE.CAPTURE_SAYAKA) {
      if ($gameMessage.isBusy()) return;
      $gameMessage.setSpeakerName('');
      R.captureFadeTimer = 30;
      if ($gameScreen) $gameScreen.startFadeOut(R.captureFadeTimer);
      setState(STATE.CAPTURE_FADE, 'SAYAKA MESSAGE END → FADE OUT 30F');
      return;
    }

    if (R.state === STATE.CAPTURE_FADE) {
      if (R.captureFadeTimer > 0) {
        R.captureFadeTimer--;
        return;
      }

      // GAME OVERへ移る直前に追跡ランタイムを閉じる。
      // チェックポイント側で状態が復元される場合は、その復元値が優先される。
      if ($gameSwitches) $gameSwitches.setValue(CHASE_SWITCH_ID, false);
      resetRuntime();
      SceneManager.goto(Scene_Gameover);
    }
  }

  function updateRoute1(ev) {
    if (ev.isMoving()) return;

    // キヨシがRegion81へ到達した時点で、サヤカが正面の視認範囲内にいれば即FORCE。
    // 目の前にいるサヤカを無視してRegion92まで進み、上下確認する不自然さを防ぐ。
    if (eventRegion(ev) === REGION_ROUTE1_FORCE && playerInRegion81SightZone()) {
      beginForceChase(
        `REGION ${REGION_ROUTE1_FORCE} ARRIVE / PLAYER (${ $gamePlayer.x },${ $gamePlayer.y }) IN SIGHT → FORCE`
      );
      return;
    }

    // Region92は第1判定地点。ここで速度4.00へ到達し、専用の上下確認演出を優先する。
    if (eventRegion(ev) === REGION_CHECK1_EVENT_PASS && !R.accelReached92) {
      R.accelReached92 = true;
      ev.setMoveSpeed(ROUTE_END_SPEED);
      R.lastReason = `REGION ${REGION_CHECK1_EVENT_PASS} ARRIVE → SPEED ${ROUTE_END_SPEED.toFixed(2)}`;
      beginLook92();
      return;
    }

    // 通常のRegion52では従来どおり左右確認。Region92は上の専用処理を通る。
    if (eventRegion(ev) === REGION_CHECK1) {
      beginLook52();
      return;
    }

    const allowed = [
      REGION_SPAWN,
      REGION_ROUTE1,
      REGION_ROUTE1_FORCE,
      REGION_CHECK1,
      REGION_CHECK1_EVENT_PASS
    ];
    const d = bfsRouteDirection(ev, allowed, isCheck1Region);
    if (!d) {
      R.error = `50/51/81→52/92 のRegion経路が見つかりません (${ev.x},${ev.y})`;
      setState(STATE.ERROR, R.error);
      return;
    }

    const speed = routeAccelSpeedForNextStep();
    ev.setMoveSpeed(speed);
    ev.setThrough(false);
    ev.setTransparent(false);
    if (!moveOneStepIgnoringCharacters(ev, d)) {
      R.error = `ROUTE1 移動失敗 (${ev.x},${ev.y}) dir=${d}`;
      setState(STATE.ERROR, R.error);
      return;
    }

    if (!R.accelReached92 && R.accelTotalSteps > 0) {
      R.accelStepsStarted = Math.min(R.accelStepsStarted + 1, R.accelTotalSteps);
    }
  }

  function updateRoute2(ev) {
    if (eventRegion(ev) === REGION_CHECK2 && !ev.isMoving()) {
      ev.setMoveSpeed(ROUTE2_END_SPEED);
      beginLook54();
      return;
    }
    if (ev.isMoving()) return;

    const allowed = [
      REGION_CHECK1,
      REGION_CHECK1_EVENT_PASS,
      REGION_ROUTE2,
      REGION_CHECK2
    ];
    const d = bfsRouteDirection(ev, allowed, regionId => regionId === REGION_CHECK2);
    if (!d) {
      R.error = `52/92/53→54 のRegion経路が見つかりません (${ev.x},${ev.y})`;
      setState(STATE.ERROR, R.error);
      return;
    }

    const speed = route2AccelSpeedForNextStep();
    ev.setMoveSpeed(speed);
    ev.setThrough(false);
    ev.setTransparent(false);
    if (!moveOneStepIgnoringCharacters(ev, d)) {
      R.error = `ROUTE2 移動失敗 (${ev.x},${ev.y}) dir=${d}`;
      setState(STATE.ERROR, R.error);
      return;
    }

    if (R.route2TotalSteps > 0) {
      R.route2StepsStarted = Math.min(R.route2StepsStarted + 1, R.route2TotalSteps);
    }
  }

  function updateLook52(ev) {
    if (R.timer > 0) {
      R.timer--;
      return;
    }
    if (R.state === STATE.LOOK52_L) {
      ev.setDirection(6);
      R.timer = LOOK_FRAMES_EACH;
      setState(STATE.LOOK52_R, 'LOOK RIGHT');
      return;
    }
    evaluate52();
  }

  function updateLook54(ev) {
    if (R.timer > 0) {
      R.timer--;
      return;
    }
    if (R.state === STATE.LOOK54_L) {
      ev.setDirection(6);
      R.timer = LOOK_FRAMES_EACH;
      setState(STATE.LOOK54_R, 'LOOK RIGHT');
      return;
    }
    evaluate54();
  }

  function updateForceChase(ev) {
    // 強制追跡は会話中でも継続。標準すり抜けは常時OFF。
    ev.setThrough(false);
    ev.setTransparent(false);

    if (ev.isMoving()) return;

    // 上下左右1マスへ来たら捕獲予約。
    // サヤカが移動途中でも、入力をロックして現在の1マス移動完了を待ってから向き合わせる。
    if (isAdjacentToPlayer(ev.x, ev.y)) {
      requestCaptureAlign(ev);
      return;
    }

    const path = findForcePath(ev);
    R.forcePathMode = path.mode;
    R.forceTargetX = path.targetX;
    R.forceTargetY = path.targetY;

    if (!path.direction) {
      R.lastReason = `FORCE ${path.mode} / NO STEP`;
      return;
    }

    ev.setMoveSpeed(FORCE_MOVE_SPEED);
    if (!moveForceStep(ev, path.direction)) {
      // 動的なNPC移動などで探索直後に塞がれた場合。次回更新で再探索。
      R.lastReason = `FORCE REPATH / STEP BLOCKED dir=${path.direction}`;
      return;
    }

    R.lastReason = `FORCE ${path.mode} → (${path.targetX},${path.targetY})`;
  }

  function updateChase() {
    if (!onTargetMap()) return;

    if (!chaseSwitchOn()) {
      // 2周目の掛け声中は#0221をまだONにしない。台詞が閉じてからFORCEへ移行。
      if (R.state === STATE.SECOND_ALERT) {
        updateSecondLapAlert();
        return;
      }

      // GAME OVER等で2周目強制追跡が終わった直後、境界Region上にいる間は
      // 同じ「サヤカ！\.\.」を再発火させない。安全な非境界Regionへ戻ったら再武装する。
      if (secondLapRetriggerGuard && R.state === STATE.IDLE && !secondLapTriggerInfo(playerRegion())) {
        secondLapRetriggerGuard = false;
      }
      if (!$gameSwitches.value(SECOND_LAP_SWITCH_ID)) {
        secondLapRetriggerGuard = false;
      }

      // 2周目の強制追跡開始前だけ、Region60を宿舎到達として扱う。
      // 強制追跡開始後は#0221がONなので、この分岐には入らずRegion60/70は無効。
      if (secondLapEligible() && playerRegion() === REGION_BARRACKS) {
        $gameSwitches.setValue(BARRACKS_REACHED_SWITCH_ID, true);
        $gameSwitches.setValue(SECOND_LAP_SWITCH_ID, false);
        const ev = kiyoshi();
        if (ev) {
          ev.setThrough(true);
          ev.setTransparent(true);
        }
        secondLapRetriggerGuard = false;
        resetRuntime();
        return;
      }

      // #0230 2周目開始済みON かつ #0228宿舎到達済みOFF の時だけ2周目境界を監視。
      // 宿舎ルート(#0228 ON)ではここに入らないため、自動移動中の誤発火を防ぐ。
      if (secondLapEligible()) {
        const info = secondLapTriggerInfo(playerRegion());
        if (info && beginSecondLapAlert(info)) return;
      }

      if (R.state !== STATE.IDLE || R.started) {
        const ev = kiyoshi();
        if (ev && R.started) {
          if (R.originalThrough !== null) ev.setThrough(!!R.originalThrough);
          if (R.originalTransparent !== null) ev.setTransparent(!!R.originalTransparent);
        }
        resetRuntime();
      }
      return;
    }

    updateArrivalFlags();

    if (R.state === STATE.IDLE) startChase();
    if (R.state === STATE.ERROR || R.state === STATE.SUCCESS) return;

    // 捕獲位置合わせ中は、サヤカの現在の1マス移動だけ完了させてから捕獲演出へ。
    if (R.state === STATE.CAPTURE_ALIGN) {
      const ev = kiyoshi();
      if (!ev) {
        R.error = `Event ${KIYOSHI_EVENT_ID} が消失しました`;
        setState(STATE.ERROR, R.error);
        return;
      }
      updateCaptureAlign(ev);
      return;
    }

    // 捕獲演出中は、Region判定や通常追跡へ戻さず専用シーケンスだけを進める。
    if (R.state === STATE.CAPTURE_INTERRUPT ||
        R.state === STATE.CAPTURE_KIYOSHI ||
        R.state === STATE.CAPTURE_SAYAKA ||
        R.state === STATE.CAPTURE_FADE) {
      updateCaptureSequence();
      return;
    }

    // 通常追跡中だけ、60/70へ入った瞬間に成功扱いで即終了。
    // 強制追跡開始後は1周目・2周目共通でRegion60/70を無効扱いにする。
    {
      const pr = playerRegion();
      const normalArrivalSuccess = R.state !== STATE.FORCE &&
        (pr === REGION_BARRACKS || pr === REGION_SHOP);
      if (normalArrivalSuccess) {
        finishSuccess(`PLAYER REGION ${pr} → IMMEDIATE SUCCESS`);
        return;
      }
    }

    // 80/81はどの通常状態からでも即FORCEへ。一度FORCEへ入ったら通常状態へ戻さない。
    if (R.state !== STATE.FORCE && playerOnForceRegion()) {
      beginForceChase(`PLAYER REGION ${playerRegion()} → FORCE`);
    }

    const ev = kiyoshi();
    if (!ev) {
      R.error = `Event ${KIYOSHI_EVENT_ID} が消失しました`;
      setState(STATE.ERROR, R.error);
      return;
    }

    R.lastPlayerRegion = playerRegion();
    R.lastKiyoshiRegion = eventRegion(ev);

    // 通常ルート/左右確認は会話・イベント中停止。FORCEだけ継続。
    const normalPause =
      R.state !== STATE.FORCE &&
      (($gameMessage && $gameMessage.isBusy()) || ($gameMap && $gameMap.isEventRunning()));
    if (normalPause) return;

    switch (R.state) {
      case STATE.ROUTE1:
        updateRoute1(ev);
        break;
      case STATE.LOOK92_UP1:
      case STATE.LOOK92_DOWN:
      case STATE.LOOK92_UP2:
        updateLook92(ev);
        break;
      case STATE.LOOK52_L:
      case STATE.LOOK52_R:
        updateLook52(ev);
        break;
      case STATE.ROUTE2:
        updateRoute2(ev);
        break;
      case STATE.LOOK54_L:
      case STATE.LOOK54_R:
        updateLook54(ev);
        break;
      case STATE.FORCE:
        updateForceChase(ev);
        break;
    }
  }

  function captureLocksPlayerInput() {
    if (!onTargetMap()) return false;
    return R.state === STATE.CAPTURE_ALIGN ||
      R.state === STATE.CAPTURE_INTERRUPT ||
      R.state === STATE.CAPTURE_KIYOSHI ||
      R.state === STATE.CAPTURE_SAYAKA ||
      R.state === STATE.CAPTURE_FADE;
  }

  // 捕獲予約後は新しい移動入力を開始させない。
  // すでに進行中の1マス移動は Game_Player.update に任せて最後まで完了させる。
  const _Game_Player_canMove_ST12Kiyoshi = Game_Player.prototype.canMove;
  Game_Player.prototype.canMove = function() {
    if (captureLocksPlayerInput()) return false;
    return _Game_Player_canMove_ST12Kiyoshi.call(this);
  };

  // キヨシのページ側の自律移動と競合させない。
  const _Game_Event_updateSelfMovement_ST12Kiyoshi = Game_Event.prototype.updateSelfMovement;
  Game_Event.prototype.updateSelfMovement = function() {
    if (
      onTargetMap() &&
      this.eventId() === KIYOSHI_EVENT_ID &&
      (R.prepared || R.state === STATE.SECOND_ALERT || (chaseSwitchOn() && R.state !== STATE.IDLE))
    ) {
      return;
    }
    _Game_Event_updateSelfMovement_ST12Kiyoshi.call(this);
  };

  const _Game_Map_update_ST12Kiyoshi = Game_Map.prototype.update;
  Game_Map.prototype.update = function(sceneActive) {
    _Game_Map_update_ST12Kiyoshi.call(this, sceneActive);

    if (this.mapId() !== R.lastMapId) {
      R.lastMapId = this.mapId();
      if (this.mapId() !== MAP_ID) resetRuntime();
    }

    updateChase();
  };

  // ---------------------------------------------------------------------------
  // Debug overlay
  // ---------------------------------------------------------------------------
  let debugSprite = null;

  function ensureDebugSprite(spriteset) {
    if (!DEBUG_DISPLAY || debugSprite || !spriteset) return;
    const bmp = new Bitmap(720, 232);
    debugSprite = new Sprite(bmp);
    debugSprite.x = 8;
    debugSprite.y = 8;
    debugSprite.z = 9999;
    spriteset.addChild(debugSprite);
  }

  function updateDebugSprite() {
    if (!DEBUG_DISPLAY || !debugSprite) return;
    const bmp = debugSprite.bitmap;
    bmp.clear();
    if (!onTargetMap()) return;

    const ev = kiyoshi();
    const kx = ev ? ev.x : '-';
    const ky = ev ? ev.y : '-';
    const kr = ev ? eventRegion(ev) : '-';
    const px = $gamePlayer ? $gamePlayer.x : '-';
    const py = $gamePlayer ? $gamePlayer.y : '-';
    const pr = playerRegion();
    const s228 = $gameSwitches ? ($gameSwitches.value(BARRACKS_REACHED_SWITCH_ID) ? 'ON' : 'OFF') : '-';
    const s229 = $gameSwitches ? ($gameSwitches.value(SHOP_REACHED_SWITCH_ID) ? 'ON' : 'OFF') : '-';
    const s230 = $gameSwitches ? ($gameSwitches.value(SECOND_LAP_SWITCH_ID) ? 'ON' : 'OFF') : '-';
    const target = R.forceTargetX === null ? '-' : `(${R.forceTargetX},${R.forceTargetY})`;

    bmp.fontSize = 18;
    bmp.outlineWidth = 4;
    const t3 = constantSpeedSecondsForAccelSection();
    const tr = rampSpeedSecondsForAccelSection();
    const accel = R.accelTotalSteps > 0
      ? `${R.accelStepsStarted}/${R.accelTotalSteps}  ${ROUTE_START_SPEED.toFixed(2)}→${ROUTE_END_SPEED.toFixed(2)}  T:${tr.toFixed(2)}s`
      : `未計測  ${ROUTE_START_SPEED.toFixed(2)}→${ROUTE_END_SPEED.toFixed(2)}`;

    bmp.drawText(`ST1-2 CHASE V17  STATE: ${R.state}`, 0, 0, 710, 24, 'left');
    bmp.drawText(`KIYOSHI (${kx},${ky}) R${kr}   PLAYER (${px},${py}) R${pr}`, 0, 26, 710, 24, 'left');
    bmp.drawText(`#${BARRACKS_REACHED_SWITCH_ID} 宿舎:${s228}  #${SHOP_REACHED_SWITCH_ID} 店:${s229}  #${SECOND_LAP_SWITCH_ID} 2周目:${s230}`, 0, 52, 710, 24, 'left');
    bmp.drawText(`TIMER:${R.timer} SPEED:${ev ? Number(ev.moveSpeed()).toFixed(2) : '-'} THROUGH:${ev ? (ev.isThrough() ? 'ON' : 'OFF') : '-'} TRANS:${ev ? (ev.isTransparent() ? 'ON' : 'OFF') : '-'}`, 0, 78, 710, 24, 'left');
    const route2 = R.route2TotalSteps > 0
      ? `${R.route2StepsStarted}/${R.route2TotalSteps}  ${ROUTE2_START_SPEED.toFixed(2)}→${ROUTE2_END_SPEED.toFixed(2)}`
      : `${ROUTE2_START_SPEED.toFixed(2)}→${ROUTE2_END_SPEED.toFixed(2)}`;
    bmp.drawText(`ROUTE1:${accel}   ROUTE2:${route2}`, 0, 104, 710, 24, 'left');
    bmp.drawText(`FORCE PATH:${R.forcePathMode} TARGET:${target}`, 0, 130, 710, 24, 'left');
    bmp.drawText(`LAST: ${R.lastReason}`, 0, 156, 710, 24, 'left');
    if (R.error) bmp.drawText(`ERROR: ${R.error}`, 0, 182, 710, 24, 'left');
  }

  const _Spriteset_Map_createUpperLayer_ST12Kiyoshi = Spriteset_Map.prototype.createUpperLayer;
  Spriteset_Map.prototype.createUpperLayer = function() {
    _Spriteset_Map_createUpperLayer_ST12Kiyoshi.call(this);
    debugSprite = null;
    ensureDebugSprite(this);
  };

  const _Spriteset_Map_update_ST12Kiyoshi = Spriteset_Map.prototype.update;
  Spriteset_Map.prototype.update = function() {
    _Spriteset_Map_update_ST12Kiyoshi.call(this);
    updateDebugSprite();
  };
})();
