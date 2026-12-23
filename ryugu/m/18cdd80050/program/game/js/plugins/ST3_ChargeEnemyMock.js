/*:
 * @target MZ
 * @plugindesc v7.46 難易度別の闘技場途中セーブ・通常表示復元・メニュー遷移停止
 * @author OpenAI
 *
 * @param MapId
 * @text 対象Map ID
 * @type number
 * @default 193
 *
 * @param EnemyEventId
 * @text 大猿 Event ID
 * @type number
 * @default 1
 *
 * @param RegionFloor
 * @text 通常移動Region
 * @type number
 * @default 1
 *
 * @param RegionWallEdge
 * @text 壁手前Region
 * @type number
 * @default 2
 *
 * @param RegionWall
 * @text 壁Region
 * @type number
 * @default 3
 *
 * @param Stage1MapId
 * @text ST1：本番闘技場Map ID
 * @type number
 * @default 119
 * @desc 本番闘技場。ここでは「攻撃方法」ではなく進行フェーズ変数を正本として攻撃を自動切替します。
 *
 * @param Stage1PhaseVariableId
 * @text ST1：進行フェーズ変数
 * @type variable
 * @default 7
 * @desc 変数 #0007 ST1_闘技場_進行フェーズ。
 *
 * @param Stage1PillarHitVariableId
 * @text ST1：柱衝突回数変数
 * @type variable
 * @default 9
 *
 * @param Stage1ComboSuccessVariableId
 * @text ST1：2突進回避成功数変数
 * @type variable
 * @default 11
 * @desc PHASE 20で2突進目が壁に到達し、サヤカが生存していた回数を加算します。
 * @desc 変数 #0009 ST1_闘技場_柱衝突回数。
 *
 * @param Stage1ArmorDropSwitchId
 * @text ST1：鎧落下済みスイッチ
 * @type switch
 * @default 43
 * @desc スイッチ #0043 ST1_闘技場_鎧落下済み。
 *
 * @param Stage1PillarEventId
 * @text ST1：柱本体イベントID
 * @type number
 * @default 3
 * @desc Event 003 ST1_闘技場_柱01。互換用。
 *
 * @param Stage1PillarEventIds
 * @text ST1：柱判定イベントID一覧
 * @type string
 * @default 3,5,16,17,18
 * @desc 柱本体＋判定用イベント。カンマ区切り。例：3,5,16,17,18
 *
 * @param Stage1ArmorEventId
 * @text ST1：鎧 Event ID
 * @type number
 * @default 12
 * @desc Event 012 ITEM_闘技場_鎧。
 *
 * @param Stage1PillarPhaseValue
 * @text ST1：柱ギミック有効フェーズ
 * @type number
 * @default 12
 * @desc 変数「ST1_闘技場_進行フェーズ」がこの値の間だけ柱衝突を数えます。
 *
 * @param Stage1PillarHitRadius
 * @text ST1：柱衝突判定半径（マス）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.70
 *
 * @param Stage1PillarRearmDistance
 * @text ST1：柱再衝突までの離脱距離（マス）
 * @type number
 * @decimals 2
 * @min 0.50
 * @default 1.50
 * @desc 1回ぶつかった後、この距離以上離れるまで同じ柱を再カウントしません。
 *
 * @param Stage1ArmorDropFrames
 * @text ST1：鎧落下時間（F）
 * @type number
 * @min 1
 * @default 24
 *
 * @param Stage1ShieldEventId
 * @text ST1：盾 Event ID
 * @type number
 * @default 13
 * @desc Event 013 ITEM_闘技場_盾。
 *
 * @param Stage1ShieldRegionId
 * @text ST1：盾投げ込み候補Region
 * @type number
 * @default 4
 * @desc Region 4。通常床（Region1相当）としても扱います。
 *
 *
 * @param Stage1ShieldThrowMessage
 * @text ST1：盾投げ込みメッセージ
 * @type string
 * @default サヤカ！ これを使え！
 *
 * @param AttackMode
 * @text 攻撃方法
 * @type select
 * @option 1：ダッシュ攻撃
 * @value 1
 * @option 2：ジャンプ攻撃
 * @value 2
 * @option 3：ジャンプ→二段ダッシュ攻撃
 * @value 3
 * @option 4：ジャンプ→回転ピンボール攻撃
 * @value 4
 * @default 3
 * @desc Mode4はジャンプ着地後、高速回転しながらサヤカ方向へ直線突進→壁衝突→再照準を繰り返し、最後は中央でダウン。
 *
 * @param DetectRange
 * @text 索敵距離（タイル）
 * @type number
 * @decimals 1
 * @default 8
 * @desc テストMap用。本番Map119では画面内外・距離に関係なく常に追跡します。
 *
 * @param Stage1ChaseTime1Seconds
 * @text ST1：1個目 通常追跡時間（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 4.00
 * @desc PHASE11。通常追跡してから技前の溜めへ入るまでの時間。
 *
 * @param Stage1ChaseTime2Seconds
 * @text ST1：2個目 通常追跡時間（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 3.00
 * @desc PHASE12。通常追跡してから技前の溜めへ入るまでの時間。
 *
 * @param Stage1ChaseTime3Seconds
 * @text ST1：3個目以降 通常追跡時間（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 2.00
 * @desc PHASE20・30。通常追跡してから技前の溜めへ入るまでの時間。
 *
 * @param Stage1ChaseRatio1Min
 * @text ST1：1個目 追跡速度下限（サヤカ比）
 * @type number
 * @decimals 2
 * @min 0.10
 * @max 1.00
 * @default 0.60
 *
 * @param Stage1ChaseRatio1Max
 * @text ST1：1個目 追跡速度上限（サヤカ比）
 * @type number
 * @decimals 2
 * @min 0.10
 * @max 1.00
 * @default 0.68
 * @desc PHASE11。サヤカ通常移動速度の60～68%。
 *
 * @param Stage1ChaseRatio2Min
 * @text ST1：2個目 追跡速度下限（サヤカ比）
 * @type number
 * @decimals 2
 * @min 0.10
 * @max 1.00
 * @default 0.72
 *
 * @param Stage1ChaseRatio2Max
 * @text ST1：2個目 追跡速度上限（サヤカ比）
 * @type number
 * @decimals 2
 * @min 0.10
 * @max 1.00
 * @default 0.80
 * @desc PHASE12。サヤカ通常移動速度の72～80%。
 *
 * @param Stage1ChaseRatio3Min
 * @text ST1：3個目 追跡速度下限（サヤカ比）
 * @type number
 * @decimals 2
 * @min 0.10
 * @max 1.00
 * @default 0.84
 *
 * @param Stage1ChaseRatio3Max
 * @text ST1：3個目 追跡速度上限（サヤカ比）
 * @type number
 * @decimals 2
 * @min 0.10
 * @max 1.00
 * @default 0.94
 * @desc PHASE20・30。サヤカ通常移動速度の84～94%。サヤカを超えません。
 *
 * @param Stage1ChasePaceMinSeconds
 * @text ST1：追跡ペース変化 最短（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.60
 *
 * @param Stage1ChasePaceMaxSeconds
 * @text ST1：追跡ペース変化 最長（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 1.20
 * @desc 0.6～1.2秒ごとに追跡速度の目標値を変え、滑らかに追従します。
 *
 * @param Stage1AttackAim1Seconds
 * @text ST1：1個目 技前の溜め（秒）
 * @type number
 * @decimals 2
 * @min 0.00
 * @default 0.70
 *
 * @param Stage1AttackAim2Seconds
 * @text ST1：2個目 技前の溜め（秒）
 * @type number
 * @decimals 2
 * @min 0.00
 * @default 0.55
 *
 * @param Stage1AttackAim3Seconds
 * @text ST1：3個目以降 技前の溜め（秒）
 * @type number
 * @decimals 2
 * @min 0.00
 * @default 0.40
 * @desc 追跡から即技へ入らず、減速しながらサヤカを向いてから技を開始します。
 *
 * @param Stage1AttackDecelSeconds
 * @text ST1：技前の減速時間（秒）
 * @type number
 * @decimals 2
 * @min 0.01
 * @default 0.12
 * @desc 技前の溜めの最初だけ減速して停止します。残りの溜め時間はその場でサヤカを向きます。
 *
 * @param Stage1WallRecoverPauseSeconds
 * @text ST1：壁衝突後の合計間（秒）
 * @type number
 * @decimals 2
 * @min 0.00
 * @default 0.50
 * @desc 反動で戻る時間＋その後の静止時間の合計。
 *
 * @param Stage1WallRecoilSeconds
 * @text ST1：壁衝突の反動時間（秒）
 * @type number
 * @decimals 2
 * @min 0.01
 * @default 0.15
 * @desc 壁へ突っ込んだ向きのまま、内側へズズッと戻る時間。
 *
 * @param Stage1WallRecoilDistance
 * @text ST1：壁衝突の反動距離（マス）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.50
 * @desc 壁衝突直後に内側へ戻る距離。
 *
 * @param Stage1WallRecoverMoveSpeed
 * @text ST1：壁から床へ戻る速度（tile/秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 2.00
 * @desc 0.5秒の間の後、最寄りのRegion1/4へ戻る専用速度。通常追跡とは別です。
 *
 * @param ChaseStepInterval
 * @text テストMap：軽追跡の歩行判定間隔（F）
 * @type number
 * @default 10
 * @desc テストMap用。Map119では使用しません。
 *
 * @param DashTelegraphSeconds
 * @text ダッシュ：予兆（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 1.50
 *
 * @param DashSpeed
 * @text ダッシュ速度（tile/F）
 * @type number
 * @decimals 3
 * @default 0.18
 *
 * @param DashWallStunSeconds
 * @text ダッシュ：壁衝突硬直（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 1.25
 *

 * @param ComboLandingStopSeconds
 * @text 複合：着地停止（秒）
 * @type number
 * @decimals 2
 * @min 0.00
 * @default 0.35
 * @desc Mode3のみ。ジャンプ着地直後、サヤカと大猿が同時に止まる時間。
 *
 * @param ComboApproachSeconds
 * @text 複合：接近時間（秒）
 * @type number
 * @decimals 2
 * @min 0.05
 * @default 0.30
 * @desc Mode3のみ。大猿が1マス分近づく時間。サヤカはこの間まだ停止。
 *
 * @param ComboApproachTiles
 * @text 複合：接近距離（マス）
 * @type number
 * @decimals 2
 * @min 0.00
 * @default 1.00
 *
 * @param ComboDashTelegraphSeconds
 * @text 複合：ダッシュ予備動作（秒）
 * @type number
 * @decimals 2
 * @min 0.05
 * @default 0.60
 * @desc この時間からサヤカが再び動けます。
 *
 * @param ComboOffsetTiles
 * @text 1段目：横ずらし（マス）
 * @type number
 * @decimals 2
 * @min 0.00
 * @default 1.00
 * @desc 本来のサヤカ位置から進行線に直角な左右どちらかへランダムでずらします。
 *
 * @param ComboTurnPastTargetTiles
 * @text 1段目：V字切替までの通過距離（マス）
 * @type number
 * @decimals 2
 * @min 0.20
 * @default 1.25
 * @desc 壁まで行かず、1段目の狙い位置を通過してこの距離だけ進んだ地点をV字の頂点にします。
 *

 * @param PinballTelegraphSeconds
 * @text ピンボール：回転予備動作 基本時間（秒）
 * @type number
 * @decimals 2
 * @min 0.05
 * @default 0.50
 * @desc Mode4のみ。この基本時間に「サヤカが通常速度で1マス進む時間」を加えてから最初の突進へ入ります。
 *
 * @param PinballSpeed
 * @text ピンボール：突進速度（tile/F）
 * @type number
 * @decimals 3
 * @min 0.01
 * @default 0.18
 * @desc Mode4のみ。各直線突進の速度。
 *
 * @param PinballSpeedGainPerWall
 * @text ピンボール：壁衝突ごとの加速（tile/F）
 * @type number
 * @decimals 3
 * @min 0.000
 * @default 0.005
 * @desc Mode4のみ。壁にぶつかるたび、次の突進速度へこの値を加算します。0で加速なし。
 *
 * @param PinballWeaveAmplitudeTiles
 * @text ピンボール：蛇行幅（マス）
 * @type number
 * @decimals 2
 * @min 0.00
 * @default 1.00
 * @desc Mode4のみ。直線の中心軸から左右／上下へ最大何マス振れるか。0で蛇行なし。
 *
 * @param PinballWeaveCycles
 * @text ピンボール：1突進の蛇行回数
 * @type number
 * @min 1
 * @max 2
 * @default 1
 * @desc Mode4のみ。1回の壁間突進で大きく何往復するか。細かい蛇行にはしません。
 *
 * @param PinballWallPauseStartFrames
 * @text ピンボール：初回の壁停止（F）
 * @type number
 * @min 0
 * @default 7
 * @desc Mode4のみ。1回目の壁衝突後、次の突進まで停止するフレーム数。
 *
 * @param PinballWallPauseDecreaseFrames
 * @text ピンボール：衝突ごとの停止短縮（F）
 * @type number
 * @min 0
 * @default 1
 * @desc Mode4のみ。壁にぶつかるたび、次の停止時間をこのF数だけ短くします。
 *
 * @param PinballWallPauseMinFrames
 * @text ピンボール：最短の壁停止（F）
 * @type number
 * @min 0
 * @default 3
 * @desc Mode4のみ。壁衝突後の停止時間がこれより短くならない下限値。
 *
 * @param PinballBounceCount
 * @text ピンボール：壁衝突回数
 * @type number
 * @min 1
 * @default 10
 * @desc この回数だけ壁へ突進した後、中央へ戻ってダウンします。
 *
 * @param PinballSpinIntervalFrames
 * @text ピンボール：回転切替間隔（F）
 * @type number
 * @min 1
 * @default 3
 * @desc 4方向グラフィックを何フレームごとに切り替えるか。
 *
 * @param PinballHitRadius
 * @text ピンボール：接触死亡半径（マス）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.65
 * @desc 突進中、大猿中心からこの距離以内にサヤカが入ると死亡。
 *
 * @param PinballCenterSpeed
 * @text ピンボール：中央へ戻る速度（tile/F）
 * @type number
 * @decimals 3
 * @min 0.01
 * @default 0.08
 * @desc 最後の壁衝突後、疲れて中央へ戻る速度。
 *
 * @param PinballDownSeconds
 * @text ピンボール：最終ダウン（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 99.00
 * @desc テストでは長時間ダウン。4個目装備取得処理を入れるまでの仮値。
 *
 * @param Stage1SwordWindowSeconds
 * @text 4個目：剣取得可能時間（秒）
 * @type number
 * @decimals 2
 * @min 0.50
 * @default 6.00
 * @desc Map119・PHASE30専用。中央ダウン後、この秒数を過ぎると大猿が復帰して再び攻撃します。
 *
 * @param Stage1SwordAvailableSwitchId
 * @text ST1：剣取得可能スイッチ
 * @type switch
 * @default 44
 * @desc Map119・PHASE30の中央ダウン中だけONにします。
 *
 * @param Stage1SwordEventId
 * @text ST1：剣 Event ID
 * @type number
 * @min 1
 * @default 11
 * @desc ITEM_闘技場_武器 のEvent ID。画像表示と取得処理に使用します。
 *
 * @param Stage1ChaseSwitchId
 * @text ST1：鬼ごっこ開始スイッチ
 * @type switch
 * @default 39
 * @desc #0039。装備完了演出でOFFになった後は、大猿のアクション処理を停止します。
 *
 * @param Stage1GearCompleteSwitchId
 * @text ST1：装備回収完了スイッチ
 * @type switch
 * @default 41
 * @desc #0041。4個目取得後の暗転中に大猿を起こして戦闘前シーンへ戻します。
 *
 * @param JumpTakeoffSeconds
 * @text ジャンプ：離陸（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.60
 * @desc サヤカのジャンプ開始時位置へ斜めに飛びながら、上空へ抜けるまでの時間。
 *
 * @param JumpExitMarginPx
 * @text ジャンプ：画面外余白（px）
 * @type number
 * @min 0
 * @max 192
 * @default 24
 * @desc 大猿の足元座標が画面上端を越えたあと、さらに何px上へ抜けるか。開始位置とカメラ移動から必要量は毎フレーム自動算出します。
 *
 * @param JumpApproachSeconds
 * @text ジャンプ：影接近（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.60
 * @desc ジャンプ後、影が大猿の離陸地点からサヤカ付近へ接近する時間。
 *
 * @param JumpTrackSeconds
 * @text ジャンプ：影追尾（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 1.00
 * @desc 黒い影がサヤカを追尾する時間。
 *
 * @param JumpEvadeSeconds
 * @text ジャンプ：影固定後（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 1.00
 * @desc 影が固定されてから着地するまで。落下演出もこの時間内に含めます。
 *
 * @param PlayerStunSeconds
 * @text ジャンプ：サヤカ硬直（秒）
 * @type number
 * @decimals 2
 * @min 0
 * @default 1.50
 * @desc 大猿着地時、圧死していないサヤカが動けない時間。
 *
 * @param ApeLandingStunSeconds
 * @text ジャンプ：大猿着地硬直（秒）
 * @type number
 * @decimals 2
 * @min 0
 * @default 0.50
 * @desc 着地後、大猿がサヤカを追い始めるまでの硬直。
 *
 * @param JumpHuntSpeed
 * @text ジャンプ後：大猿追跡速度（tile/秒）
 * @type number
 * @decimals 3
 * @min 0.10
 * @default 1.875
 * @desc MZ移動速度3相当の初期値。サヤカ硬直中の捕獲判定に使用。
 *
 * @param CrushRadius
 * @text 圧死半径（タイル）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.65
 * @desc 着地点中心からこの距離以内は圧死。演出判定用。
 *
 * @param CaptureDistance
 * @text 捕獲距離（タイル）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.75
 * @desc サヤカ硬直中、大猿がこの距離まで詰めたら捕獲死。
 *
 * @param ProtectiveCharmItemId
 * @text 身代わりのお守り アイテムID
 * @type item
 * @default 61
 *
 * @param ProtectiveCharmSeconds
 * @text お守り無敵時間（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @max 60
 * @default 3.00
 *
 * @param ProtectiveCharmSe
 * @text お守り発動SE
 * @type file
 * @dir audio/se/
 * @default SE_ProtectiveCharm
 *
 * @param ProtectiveCharmSeVolume
 * @text お守り発動SE音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param ProtectiveCharmAnimationId
 * @text お守り発動アニメーションID
 * @type animation
 * @default 47
 *
 * @param Stage1TestInvincible
 * @text ST1：テスト無敵モード
 * @type boolean
 * @on ON
 * @off OFF
 * @default false
 * @desc Map119の大猿アクション中だけ死亡判定を無効化します。通し確認専用。完成版はOFF。
 *
 * @param EnableSE
 * @text テストSEを鳴らす
 * @type boolean
 * @on ON
 * @off OFF
 * @default false
 * @desc 安全のため初期値OFF。必要な場合だけONにしてください。
 *
 * @param SEVolume
 * @text テストSE音量
 * @type number
 * @min 0
 * @max 50
 * @default 20
 * @desc EnableSE=ON時の最大音量。安全のため50以下に制限します。
 *
 * @param SEVolumeExclamation
 * @text SE個別音量：びっくりマーク（SE_Exclamation）
 * @type number
 * @min -1
 * @max 100
 * @default -1
 * @desc -1=共通の「テストSE音量」を使用、0=無音、1～100=個別の基準音量。再生箇所ごとの既存の強弱は維持します。
 *
 * @param SEVolumeWind4
 * @text SE個別音量：大猿のダッシュ（SE_GiantApeDash）
 * @type number
 * @min -1
 * @max 100
 * @default -1
 * @desc -1=共通の「テストSE音量」を使用、0=無音、1～100=個別の基準音量。再生箇所ごとの既存の強弱は維持します。
 *
 * @param SEVolumeEarth3
 * @text SE個別音量：壁・柱衝突／着地（SE_GiantApeImpact）
 * @type number
 * @min -1
 * @max 100
 * @default -1
 * @desc -1=共通の「テストSE音量」を使用、0=無音、1～100=個別の基準音量。再生箇所ごとの既存の強弱は維持します。
 *
 * @param SEVolumeEarth4
 * @text SE個別音量：死亡時の重い衝撃（SE_GiantApeCrushImpact）
 * @type number
 * @min -1
 * @max 100
 * @default -1
 * @desc -1=共通の「テストSE音量」を使用、0=無音、1～100=個別の基準音量。再生箇所ごとの既存の強弱は維持します。
 *
 * @param SEVolumeDamage3
 * @text SE個別音量：死亡時のダメージ（SE_GiantApeCrushDamage）
 * @type number
 * @min -1
 * @max 100
 * @default -1
 * @desc -1=共通の「テストSE音量」を使用、0=無音、1～100=個別の基準音量。再生箇所ごとの既存の強弱は維持します。
 *
 * @param SEVolumeDamage2
 * @text SE個別音量：テストMapの死亡（Damage2）
 * @type number
 * @min -1
 * @max 100
 * @default -1
 * @desc -1=共通の「テストSE音量」を使用、0=無音、1～100=個別の基準音量。再生箇所ごとの既存の強弱は維持します。
 *
 * @param SEVolumeJump1
 * @text SE個別音量：ジャンプ開始（SE_GiantApeJump）
 * @type number
 * @min -1
 * @max 100
 * @default -1
 * @desc -1=共通の「テストSE音量」を使用、0=無音、1～100=個別の基準音量。再生箇所ごとの既存の強弱は維持します。
 *
 * @param SEVolumeEquip1
 * @text SE個別音量：盾・鎧の着地（SE_ArmorDrop）
 * @type number
 * @min -1
 * @max 100
 * @default -1
 * @desc -1=共通の「テストSE音量」を使用、0=無音、1～100=個別の基準音量。再生箇所ごとの既存の強弱は維持します。
 *
 *
 * @param Stage1RetrySwitchId
 * @text ST1：リトライスイッチ
 * @type switch
 * @default 175
 * @desc スイッチ #0175 ST1_闘技場_リトライ。復元後にONになります。
 *
 * @param Stage1RetryCheckpointId
 * @text ST1：リトライチェックポイントID
 * @type string
 * @default ST1_ARENA
 * @desc Event 009側のCheckpoint IDと一致させます。
 *
 * @param GameOverOnDeath
 * @text 死亡時GAME OVER
 * @type boolean
 * @on ON
 * @off OFF
 * @default true
 * @desc OFFなら死亡理由だけログに残して攻撃をリセットします。
 *
 * @param DebugDisplay
 * @text 診断ログ表示
 * @type boolean
 * @on ON
 * @off OFF
 * @default true
 *
 * @param RetryDebugDisplay
 * @text リトライ診断ログ表示
 * @type boolean
 * @on ON
 * @off OFF
 * @default false
 * @desc リトライ復帰時の「RETRY SPAWN DIAG」を表示します。通常テスト・本番はOFF推奨。
 *
 * @param ComboSuccessDebugDisplay
 * @text 2突進結果デバッグ表示
 * @type boolean
 * @on ON
 * @off OFF
 * @default false
 * @desc ON時のみ、2突進を生存した瞬間に白背景＋黒文字の結果画面を固定表示します。通常プレイはOFF推奨。
 *
 * @help
 * ■ v7.42 お守り発動通知
 * ・消費時に画面上部（Y=24）へ標準ウィンドウ枠付きの通知を無敵時間と同じ長さで表示。
 * ・入力待ちやイベント停止なし。会話／マップ移動／リトライ時は通知を消去。
 *
 * ■ v7.40 身代わりのお守り（本番闘技場のみ）
 * ・致死判定時にアイテム61を1個消費。無敵中は追加消費なし。
 * ・3秒間（変更可）、不透明度15～50%、前半15F／後半10F切替。
 * ・発動SEとサヤカへのアニメーションは各1回。完了待ちなし。
 * ・無敵中は大猿由来の移動硬直を無視。死亡演出は実行しない。
 * ・会話中は無敵時間も停止。闘技場終了／マップ変更／リトライで解除。
 * ・発動SEは専用音量で管理（テストSE設定とは独立）。
 *
 * ■ v7.39 死亡ダメージSEのファイル名差し替え
 * ・Damage3 の再生指定を SE_GiantApeCrushDamage に変更（3箇所）。
 * ・音量／ピッチ／パン／再生タイミングは従来どおり。
 * ・個別音量パラメータ SEVolumeDamage3 は名称を維持して保存値を引継ぎ。
 * ・v7.38 衝撃SE、v7.37 吹き出し停止、v7.36 攻撃停止には変更なし。
 *
 * ■ v7.38 死亡衝撃SEのファイル名差し替え
 * ・Earth4 の再生指定を SE_GiantApeCrushImpact に変更（3箇所）。
 * ・音量／ピッチ／パン／再生タイミングは従来どおり。
 * ・個別音量パラメータ SEVolumeEarth4 は名称を維持して保存値を引継ぎ。
 * ・v7.37 大猿「！」吹き出し停止・v7.36 攻撃停止に変更なし。
 *
 * ■ v7.37 Map119：大猿「！」吹き出しの一時停止
 * ・大猿本人が表示する標準「！」吹き出し（ID 1）だけ対象。
 * ・メッセージ／イベント実行中は、表示コマ・残り時間を維持します。
 * ・手動送り後、イベント終了時に残りのコマから標準再生します。
 * ・他NPC、他の吹き出し、別マップ、入場／死亡演出には非適用。
 * ・v7.36の攻撃／追跡／硬直一時停止は変更しません。
 *
 * ■ v7.36 Map119：メッセージ・イベント実行中の大猿一時停止
 * ・#0039 ONで稼働中の大猿AIのみを対象にします。
 * ・文章表示中またはマップイベント実行中は、通常追跡・予兆・
 *   ダッシュ・ジャンプ・複合攻撃・当たり判定・攻撃タイマー・
 *   大猿の標準キャラクター更新を一時停止します。
 * ・サヤカの大猿攻撃由来の硬直残り時間も一時停止します。
 * ・文章を手動送りし、イベントが終了すると、保存されている
 *   位置・攻撃状態・残り時間から再開します。リセット処理なし。
 * ・死亡演出、#0039 OFF中の入場イベント、テストMapは従来どおり。
 * ・ME_MessageAdvanceLock.js V02への変更は不要です。
 *
 * ■ v7.34 大猿ジャンプ・衝撃SE変更
 * Earth3 → SE_GiantApeImpact、Jump1 → SE_GiantApeJump に変更。
 * 個別音量のパラメータIDは旧IDを維持し、既存の設定値を引き継ぎます。
 *
 * ■ v7.35 SE差し替え・鎧落下音
 * Wind4 → SE_GiantApeDash、Equip1 → SE_ArmorDrop に差し替えました。
 * 鎧が (3,11) に着地した瞬間にも SE_ArmorDrop を1回再生します。
 * 個別音量は既存の「突進の風切り」「盾着地」の保存済み設定値を引き継ぎます。
 * 盾と鎧の SE_ArmorDrop は同じ個別音量で再生されます。
 *
 * ■ v7.33 SE個別音量設定
 * 「テストSEを鳴らす」は従来どおり全SEの再生ON/OFFを制御します。
 * 個別音量は各SEファイルごとに設定できます（-1=従来の共通音量、0=無音、1～100=個別音量）。
 * デフォルトの-1では従来の音量を変更しません。
 * 実際の音量は個別音量（または共通音量）に、再生箇所ごとの従来の強弱（55～110等）を掛けて決定します。
 * ピッチ・位相・SE再生タイミング・攻撃挙動は変更していません。
 *
 * ■ V24の目的
 * 離陸時にその場で真上へ消える挙動を廃止。ジャンプ開始時のサヤカ位置をロックし、
 * 大猿本体がその方向へ斜めに飛びながら画面外へ抜けます。
 * 画面外へ消えた後は、地面の影が現在のサヤカを追跡して着地点を予告します。
 * 画面外へ抜ける必要上昇量は固定pxではなく、現在の画面座標から毎フレーム再計算します。
 * また、テストSEは安全のため初期値OFFです。
 *
 * 1 = ダッシュ攻撃
 * 2 = ジャンプ攻撃
 * 3 = ジャンプ→二段ダッシュ攻撃
 * 4 = 回転蛇行ダッシュ攻撃
 *
 * ■ Mode3：ジャンプ→二段ダッシュ
 * ジャンプ着地→両者停止→大猿が1マス接近→サヤカのみ再行動＋予備動作→
 * 1段目はサヤカ基準から直角方向へ±1マスずらして突撃。
 * 狙い位置を約1.25マス通過した地点をV字の頂点にします。
 * 頂点到達瞬間のサヤカ位置をロックし、曲線旋回せず即座に2段目の直線ダッシュへ切り替えます。
 * 2段目が壁際TARGETへ到達し、サヤカが生存していればゲームを停止し、白背景＋黒文字の生存診断を表示します。
 *
 * ■ Mode4：ジャンプ→回転ピンボール
 * 1) 既存ジャンプ攻撃でサヤカ付近へ着地。
 * 2) 着地後、高速回転の予備動作。
 * 3) その時点のサヤカ位置を1回だけロックし、その直線を壁際Region2まで延長して直線突進。
 * 4) 壁際で停止・衝突演出後、再びその時点のサヤカ位置をロックして次の壁へ直線突進。
 * 5) これを指定回数繰り返す。突進中は追尾しない。
 * 6) 最後の壁衝突後、闘技場中央へ戻ってバタンとダウン。
 * プレイヤー側は特定の壁へ誘導せず、とにかく連続突進を避け切る。
 *
 * ■ ダッシュ
 * V08/V10系の核を維持：予兆終了時にサヤカ位置をロックし、
 * その直線をRegion3の壁まで伸ばし、Region2の壁際TARGETまで走り切ります。
 *
 * ■ ジャンプ
 * 1) ジャンプ開始時のサヤカ位置をロックし、大猿本体がその方向へ斜め上に飛んで画面外へ消える
 * 2) 影接近：画面外へ消えた地点の地面投影位置から、現在のサヤカ付近へ接近する
 * 3) 影追尾：サヤカを追いながら少しずつ大きくなる
 * 4) 影固定：サヤカ位置をロックし、着地までさらに大きくなる
 * 5) 着地。中心近傍は圧死、それ以外はサヤカが固定時間硬直
 * 6) 大猿は自身の着地硬直後、サヤカ硬直中だけ距離を詰める
 * 7) CaptureDistanceまで届けば捕獲死。届かなければ攻撃終了
 *
 * ■ 注意
 * ・大猿グラフィックを96x96にしてもMZ標準のイベント当たり判定は自動で2x2になりません。
 *   このV13ではジャンプ死亡判定を実座標距離で別管理しています。
 * ・通常歩行リズムはまだ本番確定値ではありません。今回は攻撃比較を優先しています。
 *
 * Event001推奨：
 * ・プライオリティ：通常キャラと同じ
 * ・すり抜け：OFF
 */
(() => {
  'use strict';

  const scriptSrc = (document.currentScript && document.currentScript.src) || '';
  const PLUGIN = decodeURIComponent(scriptSrc.split('/').pop().replace(/\.js$/i, '')) || 'ST3_ChargeEnemyMock';
  const p = PluginManager.parameters(PLUGIN);

  const MAP_ID = Number(p.MapId || 193);
  const EVENT_ID = Number(p.EnemyEventId || 1);
  const REGION_FLOOR = Number(p.RegionFloor || 1);
  const REGION_EDGE = Number(p.RegionWallEdge || 2);
  const REGION_WALL = Number(p.RegionWall || 3);
  const ST1_MAP_ID = Math.max(1, Number(p.Stage1MapId || 119));
  const ST1_PHASE_VAR_ID = Math.max(1, Number(p.Stage1PhaseVariableId || 7));
  const ST1_PILLAR_HIT_VAR_ID = Math.max(1, Number(p.Stage1PillarHitVariableId || 9));
  const ST1_COMBO_SUCCESS_VAR_ID = Math.max(1, Number(p.Stage1ComboSuccessVariableId || 11));
  const ST1_ARMOR_DROP_SWITCH_ID = Math.max(1, Number(p.Stage1ArmorDropSwitchId || 43));
  const ST1_PILLAR_EVENT_ID = Math.max(1, Number(p.Stage1PillarEventId || 3));
  const ST1_PILLAR_EVENT_IDS = String(p.Stage1PillarEventIds || '3,5,16,17,18')
    .split(',')
    .map(v => Number(v.trim()))
    .filter(v => Number.isInteger(v) && v > 0);
  if (ST1_PILLAR_EVENT_IDS.length === 0) ST1_PILLAR_EVENT_IDS.push(ST1_PILLAR_EVENT_ID);
  const ST1_ARMOR_EVENT_ID = Math.max(1, Number(p.Stage1ArmorEventId || 12));
  const ST1_PILLAR_PHASE = Number(p.Stage1PillarPhaseValue || 12);
  const ST1_PILLAR_HIT_RADIUS = Math.max(0.10, Number(p.Stage1PillarHitRadius || 0.70));
  // 大猿96x96px（48pxタイル基準で約2x2マス）を、中心から左右上下1.0マスの当たり箱として扱う。
  // 柱イベントは判定点として使い、ダッシュ軌跡とこの当たり箱を掃引判定する。
  const ST1_APE_HALF_W = 1.00;
  const ST1_APE_HALF_H = 1.00;
  const ST1_PILLAR_REARM_DISTANCE = Math.max(0.50, Number(p.Stage1PillarRearmDistance || 1.50));
  const ST1_ARMOR_DROP_FRAMES = Math.max(1, Math.floor(Number(p.Stage1ArmorDropFrames || 24)));
  const ST1_SHIELD_EVENT_ID = Math.max(1, Number(p.Stage1ShieldEventId || 13));
  const ST1_SHIELD_REGION_ID = Math.max(1, Number(p.Stage1ShieldRegionId || 4));
  const ST1_SHIELD_THROW_MESSAGE = String(p.Stage1ShieldThrowMessage || 'サヤカ！ これを使え！');
  const ATTACK_MODE = Math.min(4, Math.max(1, Number(p.AttackMode || 2)));
  const DETECT_RANGE = Number(p.DetectRange || 8);
  const ST1_CHASE_TIME1_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.Stage1ChaseTime1Seconds || 4.0)) * 60));
  const ST1_CHASE_TIME2_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.Stage1ChaseTime2Seconds || 3.0)) * 60));
  const ST1_CHASE_TIME3_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.Stage1ChaseTime3Seconds || 2.0)) * 60));
  const ATTACK_DELAY_FRAMES = Math.max(1, Math.round(2.0 * 60)); // テストMap用の従来値
  const CHASE_STEP_INTERVAL = Math.max(1, Number(p.ChaseStepInterval || 10));
  const ST1_CHASE_RATIO1_MIN = Math.min(1.0, Math.max(0.10, Number(p.Stage1ChaseRatio1Min || 0.60)));
  const ST1_CHASE_RATIO1_MAX = Math.min(1.0, Math.max(ST1_CHASE_RATIO1_MIN, Number(p.Stage1ChaseRatio1Max || 0.68)));
  const ST1_CHASE_RATIO2_MIN = Math.min(1.0, Math.max(0.10, Number(p.Stage1ChaseRatio2Min || 0.72)));
  const ST1_CHASE_RATIO2_MAX = Math.min(1.0, Math.max(ST1_CHASE_RATIO2_MIN, Number(p.Stage1ChaseRatio2Max || 0.80)));
  const ST1_CHASE_RATIO3_MIN = Math.min(1.0, Math.max(0.10, Number(p.Stage1ChaseRatio3Min || 0.84)));
  const ST1_CHASE_RATIO3_MAX = Math.min(1.0, Math.max(ST1_CHASE_RATIO3_MIN, Number(p.Stage1ChaseRatio3Max || 0.94)));
  const ST1_CHASE_PACE_MIN_FRAMES = Math.max(1, Math.round(Math.max(0.10, Number(p.Stage1ChasePaceMinSeconds || 0.60)) * 60));
  const ST1_CHASE_PACE_MAX_FRAMES = Math.max(ST1_CHASE_PACE_MIN_FRAMES, Math.round(Math.max(0.10, Number(p.Stage1ChasePaceMaxSeconds || 1.20)) * 60));
  const ST1_ATTACK_AIM1_FRAMES = Math.max(0, Math.round(Math.max(0, Number(p.Stage1AttackAim1Seconds || 0.70)) * 60));
  const ST1_ATTACK_AIM2_FRAMES = Math.max(0, Math.round(Math.max(0, Number(p.Stage1AttackAim2Seconds || 0.55)) * 60));
  const ST1_ATTACK_AIM3_FRAMES = Math.max(0, Math.round(Math.max(0, Number(p.Stage1AttackAim3Seconds || 0.40)) * 60));
  const ST1_ATTACK_DECEL_FRAMES = Math.max(1, Math.round(Math.max(0.01, Number(p.Stage1AttackDecelSeconds || 0.12)) * 60));
  const ST1_WALL_RECOVER_PAUSE_FRAMES = Math.max(0, Math.round(Number(p.Stage1WallRecoverPauseSeconds || 0.5) * 60));
  const ST1_WALL_RECOIL_FRAMES = Math.max(1, Math.round(Number(p.Stage1WallRecoilSeconds || 0.15) * 60));
  const ST1_WALL_RECOIL_DISTANCE = Math.max(0.10, Number(p.Stage1WallRecoilDistance || 0.5));
  const ST1_WALL_POST_RECOIL_WAIT_FRAMES = Math.max(0, ST1_WALL_RECOVER_PAUSE_FRAMES - ST1_WALL_RECOIL_FRAMES);
  const ST1_WALL_RECOVER_MOVE_PER_FRAME = Math.max(0.001, Number(p.Stage1WallRecoverMoveSpeed || 2.0) / 60);

  const DASH_TELEGRAPH_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.DashTelegraphSeconds || 1.5)) * 60));
  const DASH_SPEED = Math.max(0.01, Number(p.DashSpeed || 0.18));
  const DASH_STUN_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.DashWallStunSeconds || 1.25)) * 60));
  const COMBO_LANDING_STOP_FRAMES = Math.max(0, Math.round(Math.max(0, Number(p.ComboLandingStopSeconds || 0.35)) * 60));
  const COMBO_APPROACH_FRAMES = Math.max(1, Math.round(Math.max(0.05, Number(p.ComboApproachSeconds || 0.30)) * 60));
  const COMBO_APPROACH_TILES = Math.max(0, Number(p.ComboApproachTiles || 1.0));
  const COMBO_TELEGRAPH_FRAMES = Math.max(1, Math.round(Math.max(0.05, Number(p.ComboDashTelegraphSeconds || 0.60)) * 60));
  const COMBO_OFFSET_TILES = Math.max(0, Number(p.ComboOffsetTiles || 1.0));
  const COMBO_TURN_PAST_TARGET = Math.max(0.2, Number(p.ComboTurnPastTargetTiles || 1.25));
  const PINBALL_TELEGRAPH_BASE_FRAMES = Math.max(1, Math.round(Math.max(0.05, Number(p.PinballTelegraphSeconds || 0.50)) * 60));
  const PINBALL_SPEED = Math.max(0.01, Number(p.PinballSpeed || 0.18));
  const PINBALL_SPEED_GAIN_PER_WALL = Math.max(0, Number(p.PinballSpeedGainPerWall ?? 0.005));
  const PINBALL_WEAVE_AMPLITUDE = Math.max(0, Number(p.PinballWeaveAmplitudeTiles ?? 1.00));
  const PINBALL_WEAVE_CYCLES = Math.min(2, Math.max(1, Math.floor(Number(p.PinballWeaveCycles ?? 1))));
  // Mode4（回転ピンボール）専用。既存Mode1-3の待機時間には一切使わない。
  const PINBALL_WALL_PAUSE_START_FRAMES = Math.max(0, Math.floor(Number(p.PinballWallPauseStartFrames ?? 7)));
  const PINBALL_WALL_PAUSE_DECREASE_FRAMES = Math.max(0, Math.floor(Number(p.PinballWallPauseDecreaseFrames ?? 1)));
  const PINBALL_WALL_PAUSE_MIN_FRAMES = Math.max(0, Math.floor(Number(p.PinballWallPauseMinFrames ?? 3)));
  const PINBALL_BOUNCE_COUNT = Math.max(1, Math.floor(Number(p.PinballBounceCount || 10)));
  const PINBALL_SPIN_INTERVAL = Math.max(1, Math.floor(Number(p.PinballSpinIntervalFrames || 3)));
  const PINBALL_HIT_RADIUS = Math.max(0.10, Number(p.PinballHitRadius || 0.65));
  const PINBALL_CENTER_SPEED = Math.max(0.01, Number(p.PinballCenterSpeed || 0.08));
  const PINBALL_DOWN_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.PinballDownSeconds || 99.0)) * 60));
  const ST1_SWORD_WINDOW_SECONDS = Math.max(0.5, Number(p.Stage1SwordWindowSeconds || 6.0));
  const ST1_SWORD_WINDOW_FRAMES = Math.max(1, Math.round(ST1_SWORD_WINDOW_SECONDS * 60));
  const ST1_SWORD_AVAILABLE_SWITCH_ID = Math.max(1, Number(p.Stage1SwordAvailableSwitchId || 44));
  const ST1_SWORD_EVENT_ID = Math.max(1, Number(p.Stage1SwordEventId || 11));
  const ST1_CHASE_SWITCH_ID = Math.max(1, Number(p.Stage1ChaseSwitchId || 39));
  const ST1_GEAR_COMPLETE_SWITCH_ID = Math.max(1, Number(p.Stage1GearCompleteSwitchId || 41));

  const JUMP_TAKEOFF_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.JumpTakeoffSeconds || 0.45)) * 60));
  const JUMP_EXIT_MARGIN_PX = Math.max(0, Number(p.JumpExitMarginPx || 24));
  const JUMP_APPROACH_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.JumpApproachSeconds || 0.6)) * 60));
  const JUMP_TRACK_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.JumpTrackSeconds || 1.0)) * 60));
  const JUMP_EVADE_FRAMES = Math.max(1, Math.round(Math.max(0.1, Number(p.JumpEvadeSeconds || 1.0)) * 60));
  const PLAYER_STUN_FRAMES = Math.max(0, Math.round(Math.max(0, Number(p.PlayerStunSeconds || 1.5)) * 60));
  const APE_LAND_STUN_FRAMES = Math.max(0, Math.round(Math.max(0, Number(p.ApeLandingStunSeconds || 0.5)) * 60));
  const JUMP_HUNT_SPEED_PER_FRAME = Math.max(0.001, Number(p.JumpHuntSpeed || 1.875) / 60);
  // Exact tested profiles; mode 3 retains the current plugin parameters.
  const APE_PROFILES = Object.freeze({
    1: Object.freeze({ST1_CHASE_TIME1_FRAMES: 300, ST1_CHASE_TIME2_FRAMES: 240, ST1_CHASE_TIME3_FRAMES: 180, ST1_CHASE_RATIO1_MIN: 0.5, ST1_CHASE_RATIO1_MAX: 0.58, ST1_CHASE_RATIO2_MIN: 0.6, ST1_CHASE_RATIO2_MAX: 0.68, ST1_CHASE_RATIO3_MIN: 0.7, ST1_CHASE_RATIO3_MAX: 0.8, DASH_SPEED: 0.15, PINBALL_SPEED: 0.12, PINBALL_SPEED_GAIN_PER_WALL: 0.003, JUMP_HUNT_SPEED_PER_FRAME: 0.025}),
    2: Object.freeze({ST1_CHASE_TIME1_FRAMES: 270, ST1_CHASE_TIME2_FRAMES: 210, ST1_CHASE_TIME3_FRAMES: 150, ST1_CHASE_RATIO1_MIN: 0.55, ST1_CHASE_RATIO1_MAX: 0.63, ST1_CHASE_RATIO2_MIN: 0.66, ST1_CHASE_RATIO2_MAX: 0.74, ST1_CHASE_RATIO3_MIN: 0.77, ST1_CHASE_RATIO3_MAX: 0.87, DASH_SPEED: 0.165, PINBALL_SPEED: 0.135, PINBALL_SPEED_GAIN_PER_WALL: 0.005, JUMP_HUNT_SPEED_PER_FRAME: 0.028333333333333332}),
    3: Object.freeze({ST1_CHASE_TIME1_FRAMES, ST1_CHASE_TIME2_FRAMES, ST1_CHASE_TIME3_FRAMES, ST1_CHASE_RATIO1_MIN, ST1_CHASE_RATIO1_MAX, ST1_CHASE_RATIO2_MIN, ST1_CHASE_RATIO2_MAX, ST1_CHASE_RATIO3_MIN, ST1_CHASE_RATIO3_MAX, DASH_SPEED, PINBALL_SPEED, PINBALL_SPEED_GAIN_PER_WALL, JUMP_HUNT_SPEED_PER_FRAME})
  });
  const apeProfile = () => APE_PROFILES[window.MGS_Difficulty?.get?.()] || APE_PROFILES[3];
  const CRUSH_RADIUS = Math.max(0.1, Number(p.CrushRadius || 0.65));
  const CAPTURE_DISTANCE = Math.max(0.1, Number(p.CaptureDistance || 0.75));
  const CHARM_ITEM_ID = Number(p.ProtectiveCharmItemId || 61);
  const CHARM_FRAMES = Math.max(6, Math.min(3600, Math.round(Number(p.ProtectiveCharmSeconds || 3) * 60) || 180));
  const CHARM_SE = String(p.ProtectiveCharmSe ?? 'SE_ProtectiveCharm');
  const CHARM_SE_VOLUME = Math.max(0, Math.min(100, Number(p.ProtectiveCharmSeVolume ?? 90) || 0));
  const CHARM_ANIMATION_ID = Number(p.ProtectiveCharmAnimationId ?? 47);
  let charmRemaining = 0;
  let charmOwner = null;
  let charmNoticeFrames = 0;
  const CHARM_NOTICE_TEXT = "身代わりのお守りが砕けた！";
  const CHARM_NOTICE_FRAMES = CHARM_FRAMES;

  const ST1_TEST_INVINCIBLE = String(p.Stage1TestInvincible || 'false') === 'true';
  const ENABLE_SE = String(p.EnableSE || 'false') === 'true';
  const SE_VOLUME = Math.max(0, Math.min(50, Number(p.SEVolume || 20)));
  // -1は従来の共通SE_VOLUMEを使用。0は消音、1～100はそのSEだけの基準音量。
  // 呼び出し側のrelativeVolumeは従来どおり保持し、場面ごとの強弱を壊さない。
  function readIndividualSeVolume(paramName) {
    const raw = p[paramName];
    if (raw === undefined || raw === null || raw === '') return -1;
    const value = Number(raw);
    if (!Number.isFinite(value)) return -1;
    return Math.max(-1, Math.min(100, Math.round(value)));
  }
  const INDIVIDUAL_SE_VOLUMES = Object.freeze({
    'SE_Exclamation': readIndividualSeVolume('SEVolumeExclamation'),
    'SE_GiantApeDash': readIndividualSeVolume('SEVolumeWind4'),
    'SE_GiantApeImpact': readIndividualSeVolume('SEVolumeEarth3'),
    'SE_GiantApeCrushImpact': readIndividualSeVolume('SEVolumeEarth4'),
    'SE_GiantApeCrushDamage': readIndividualSeVolume('SEVolumeDamage3'),
    'Damage2': readIndividualSeVolume('SEVolumeDamage2'),
    'SE_GiantApeJump': readIndividualSeVolume('SEVolumeJump1'),
    'SE_ArmorDrop': readIndividualSeVolume('SEVolumeEquip1'),
  });
  const ST1_RETRY_SWITCH_ID = Math.max(1, Number(p.Stage1RetrySwitchId || 175));
  const ST1_RETRY_CHECKPOINT_ID = String(p.Stage1RetryCheckpointId || 'ST1_ARENA').trim();
  // V57 死亡演出タイミング
  // 参考方針：
  // - 巨体の重量は低い「ドン」を毎回同じ強さで維持
  // - 衝撃の瞬間に音・揺れ・色を同期
  // - 轢殺は死亡判定で止めず、攻撃側を最後まで走らせる
  const ST1_DEATH_FADE_FRAMES = 30;
  const ST1_DEATH_BLACK_HOLD_FRAMES = 14;

  // ドン・ドン・ドンを約0.20秒間隔で刻む。
  // 歩行グラの3パターンを手動で使い、Impactフレームへ確実に同期させる。
  // 「ダン……ダン……ダーン！」の間を作る。
  // 1発目は強め、2発目は少し弱め、3発目を最大にする。
  const ST1_DEATH_STOMP_WINDUP_FRAMES = [3, 23, 47];
  const ST1_DEATH_STOMP_IMPACT_FRAMES = [8, 28, 52];
  const ST1_DEATH_STOMP_EARTH_VOLUMES = [90, 75, 110];
  const ST1_DEATH_STOMP_SHAKE_POWERS = [8, 6, 10];
  const ST1_DEATH_STOMP_DAMAGE_VOLUME = 90;
  const ST1_DEATH_STOMP_FADE_START = 66;

  const ST1_DEATH_JUMP_FADE_START = 22;
  const ST1_DEATH_RUNOVER_POST_WALL_HOLD = 10;
  const ST1_DEATH_RUNOVER_HITSTOP_FRAMES = 7;   // 接触を見て分かる長さで止める
  const ST1_DEATH_RUNOVER_BOOST_FRAMES = 12;    // 停止後に一気に走り抜ける
  const ST1_DEATH_RUNOVER_BOOST_RATE = 1.25;
  const GAMEOVER_ON_DEATH = String(p.GameOverOnDeath || 'true') === 'true';
  const DEBUG_DISPLAY = String(p.DebugDisplay || 'true') === 'true';
  const RETRY_DEBUG_DISPLAY = String(p.RetryDebugDisplay || 'false') === 'true';
  const COMBO_SUCCESS_DEBUG_DISPLAY = String(p.ComboSuccessDebugDisplay || 'false') === 'true';

  const S = {
    idle: 'idle',
    chase: 'chase',
    dashTelegraph: 'dashTelegraph',
    dash: 'dash',
    dashStun: 'dashStun',
    comboPause: 'comboPause',
    comboApproach: 'comboApproach',
    comboTelegraph: 'comboTelegraph',
    pinballTelegraph: 'pinballTelegraph',
    pinballDash: 'pinballDash',
    pinballWallPause: 'pinballWallPause',
    pinballCenter: 'pinballCenter',
    pinballDown: 'pinballDown',
    recover: 'recover',
    jumpTakeoff: 'jumpTakeoff',
    jumpApproach: 'jumpApproach',
    jumpTrack: 'jumpTrack',
    jumpEvade: 'jumpEvade',
    jumpLandStun: 'jumpLandStun',
    jumpHunt: 'jumpHunt'
  };

  const D = {
    lastDeath: '-',
    lastAttack: '-',
    dashLast: null,
    deathReport: null,
    successReport: null,
    trace: {},
    comboStopRun: 0,
    comboMaxStopRun: 0,
    deathTransitionActive: false,
    deathTransitionFrames: 0,
    deathRetryPrepared: false,
    deathTitleRequested: false,
    deathKind: null,
    deathFadeStarted: false,
    deathFadeStartFrame: null,
    deathRunTargetX: null,
    deathRunTargetY: null,
    deathRunVX: 0,
    deathRunVY: 0,
    deathRunSpeed: 0,
    deathRunDone: false,
    deathRunDoneFrame: null,
    deathRunWallImpactPlayed: false,
    deathRunHitStopFrames: 0,
    deathRunBoostFrames: 0,
    retryDiagActive: false,
    retryDiagFrames: 0,
    retryDiagHistory: [],
    retryDiagLastSignature: ''
  };

  function active() {
    return $gameMap && $gameMap.mapId() === MAP_ID;
  }

  function enemy() {
    return active() ? $gameMap.event(EVENT_ID) : null;
  }

  function stage1ApeAiEnabled() {
    if (!$gameMap || !$gameSwitches) return false;
    if ($gameMap.mapId() !== ST1_MAP_ID) return true;
    return !!$gameSwitches.value(ST1_CHASE_SWITCH_ID);
  }

  function stage1Phase() {
    return $gameVariables ? Number($gameVariables.value(ST1_PHASE_VAR_ID) || 0) : 0;
  }

  function stage1PillarEvent() {
    return active() ? $gameMap.event(ST1_PILLAR_EVENT_ID) : null;
  }

  function stage1PillarEvents() {
    if (!active()) return [];
    return ST1_PILLAR_EVENT_IDS
      .map(id => $gameMap.event(id))
      .filter(ev => !!ev);
  }

  function minDistanceToStage1Pillars(x, y) {
    const pillars = stage1PillarEvents();
    if (pillars.length === 0) return Infinity;
    let best = Infinity;
    for (const pillar of pillars) {
      best = Math.min(best, dist(x, y, pillar.x, pillar.y));
    }
    return best;
  }

  function stage1ArmorEvent() {
    return active() ? $gameMap.event(ST1_ARMOR_EVENT_ID) : null;
  }


  function stage1SwordEvent() {
    return active() ? $gameMap.event(ST1_SWORD_EVENT_ID) : null;
  }

  // 倒れた大猿の「実際に画面へ表示されている矩形」を正本にする。
  // Sprite_Character側で回転・位置補正後のgetBounds()を毎フレーム保存し、
  // 剣表示・取得判定・プレイヤー衝突判定はすべてこの矩形へ追従する。
  function stage1ApeVisualBounds(ev = enemy()) {
    if (!ev || !ev._apeVisualBounds) return null;
    const b = ev._apeVisualBounds;
    if (![b.left, b.top, b.right, b.bottom].every(Number.isFinite)) return null;
    if (b.right <= b.left || b.bottom <= b.top) return null;
    return b;
  }

  function stage1TileCenterScreen(x, y) {
    const tw = $gameMap.tileWidth();
    const th = $gameMap.tileHeight();
    return {
      x: $gameMap.adjustX(x) * tw + tw * 0.5,
      y: $gameMap.adjustY(y) * th + th * 0.5
    };
  }

  function stage1PointInsideApeVisual(px, py, padding = 0) {
    const b = stage1ApeVisualBounds();
    if (!b) return false;
    return (
      px >= b.left - padding &&
      px <= b.right + padding &&
      py >= b.top - padding &&
      py <= b.bottom + padding
    );
  }

  function stage1TileInsideApeVisual(x, y) {
    const p = stage1TileCenterScreen(x, y);
    return stage1PointInsideApeVisual(p.x, p.y, 1);
  }

  function stage1BattleTransitionActive() {
    if (!$gameMap || !$gameSwitches) return false;
    if ($gameMap.mapId() !== ST1_MAP_ID) return false;
    return (
      $gameSwitches.value(ST1_GEAR_COMPLETE_SWITCH_ID) &&
      !$gameSwitches.value(ST1_CHASE_SWITCH_ID)
    );
  }

  function restoreStage1ApeForBattleScene(ev) {
    if (!ev) return;

    // 暗転中に倒れ演出だけ確実に解除し、戦闘前シーンでは立った状態へ戻す。
    ev._apePinballDownLean = 0;
    ev._apeVisualBounds = null;
    ev._apeSwordWindowActive = false;
    ev._apeSwordPickupStarted = false;
    ev._apeChaseRecoverFromEdge = false;
    ev._apeWallRecoverPause = 0;
    ev._apeWallRecoilFrames = 0;
    ev._apeWallRecoilStepX = 0;
    ev._apeWallRecoilStepY = 0;

    if ($gameSwitches) {
      $gameSwitches.setValue(ST1_SWORD_AVAILABLE_SWITCH_ID, false);
    }

    finishAttack(ev);
    D.swordPickupStatus = 'BATTLE SCENE READY';
  }

  function stage1SwordPickupReady() {
    const ev = enemy();
    if (!ev || !$gameSwitches) return false;
    if ($gameMap.mapId() !== ST1_MAP_ID) return false;
    if (stage1Phase() !== 30) return false;
    if (ev._apeState !== S.pinballDown) return false;
    if (!ev._apeSwordWindowActive) return false;
    if (!$gameSwitches.value(ST1_SWORD_AVAILABLE_SWITCH_ID)) return false;
    return true;
  }

  function tryStage1SwordPickup() {
    if (!stage1SwordPickupReady()) return false;
    if ($gameMessage && $gameMessage.isBusy()) return false;

    const ape = enemy();
    const sword = stage1SwordEvent();
    if (!ape || !sword || sword._erased) return false;

    // プレイヤーが向いている1マス先の「タイル中心」が、
    // 倒れた大猿の実表示矩形に入っていれば取得可能。
    // 倒れる位置・角度・表示オフセットを後から変更しても自動追従する。
    const d = $gamePlayer.direction();
    const tx = $gameMap.roundXWithDirection($gamePlayer.x, d);
    const ty = $gameMap.roundYWithDirection($gamePlayer.y, d);
    if (!stage1TileInsideApeVisual(tx, ty)) return false;

    // Event011の既存イベント内容をそのまま実行する。
    // 取得開始後は6秒タイマーを停止し、イベント処理中の復帰を防ぐ。
    ape._apeSwordPickupStarted = true;
    sword.start();
    D.swordPickupStatus = `START (${tx},${ty})`;
    return true;
  }

  function stage1PillarGimmickActive() {
    return active() && $gameMap.mapId() === ST1_MAP_ID && stage1Phase() === ST1_PILLAR_PHASE && !$gameSwitches.value(ST1_ARMOR_DROP_SWITCH_ID);
  }

  function fmt(n) {
    return Number.isFinite(n) ? n.toFixed(3) : '-';
  }

  function playApeSe(name, relativeVolume = 100, pitch = 100, pan = 0) {
    // ON/OFFは既存の「テストSEを鳴らす」で共通管理する。
    if (!ENABLE_SE) return;
    const individualVolume = INDIVIDUAL_SE_VOLUMES[name];
    const baseVolume = individualVolume >= 0 ? individualVolume : SE_VOLUME;
    if (baseVolume <= 0) return;
    const volume = Math.round(baseVolume * Math.max(0, Math.min(100, relativeVolume)) / 100);
    if (volume <= 0) return;
    AudioManager.playSe({ name, volume, pitch, pan });
  }

  function dist(ax, ay, bx, by) {
    return Math.hypot(ax - bx, ay - by);
  }

  function stage1TestInvincible() {
    return (
      ST1_TEST_INVINCIBLE &&
      $gameMap &&
      $gameMap.mapId() === ST1_MAP_ID
    );
  }

  function playerDistance(ev) {
    return dist($gamePlayer._realX, $gamePlayer._realY, ev._realX, ev._realY);
  }


  function inputLabel() {
    const d = Input.dir4 || 0;
    return d === 2 ? 'DOWN' : d === 4 ? 'LEFT' : d === 6 ? 'RIGHT' : d === 8 ? 'UP' : 'NONE';
  }

  function currentDashLineDistance(ev) {
    if (!ev) return null;
    const ox = ev._apeDashLineOriginX;
    const oy = ev._apeDashLineOriginY;
    const vx = ev._apeDashLineVX;
    const vy = ev._apeDashLineVY;
    if (![ox, oy, vx, vy].every(Number.isFinite)) return null;
    // normalized dash vector => absolute perpendicular distance in tile units.
    return Math.abs(($gamePlayer._realX - ox) * (-vy) + ($gamePlayer._realY - oy) * vx);
  }

  function snap(ev, label) {
    if (!ev || !$gamePlayer) return;
    D.trace[label] = {
      frame: Graphics.frameCount,
      px: $gamePlayer._realX,
      py: $gamePlayer._realY,
      ax: ev._realX,
      ay: ev._realY,
      dist: playerDistance(ev),
      side: currentDashLineDistance(ev),
      input: inputLabel(),
      stopRun: D.comboStopRun || 0,
      maxStopRun: D.comboMaxStopRun || 0,
      stage: ev._apeDashStage || 0,
      state: ev._apeState || '-'
    };
  }

  function reportLine(label, v, deathFrame) {
    if (!v) return `${label.padEnd(10)} -`;
    const toDeath = Number.isFinite(deathFrame) && Number.isFinite(v.frame) ? Math.max(0, deathFrame - v.frame) : null;
    const ftxt = toDeath == null ? '-' : `${toDeath}f`;
    const stxt = Number.isFinite(v.side) ? fmt(v.side) : '-';
    return `${label.padEnd(10)} DIST ${fmt(v.dist)}  SIDE ${stxt}  TO-DEATH ${ftxt}  P ${fmt(v.px)},${fmt(v.py)}  A ${fmt(v.ax)},${fmt(v.ay)}  IN ${v.input}`;
  }

  function stage1DeathTimingLines(ev) {
    const targetFrames = stage1ChaseTimeFrames();
    const chaseAge = ev ? Number(ev._apeChaseAge || 0) : 0;
    const aimTimer = ev ? Number(ev._apeAttackAimTimer || 0) : 0;
    const aimTotal = ev ? Number(ev._apeAttackAimTotal || 0) : 0;
    const aimElapsed = Math.max(0, aimTotal - aimTimer);

    return [
      `PHASE      ${stage1Phase()}`,
      `CHASE      ${(chaseAge / 60).toFixed(2)}/${(targetFrames / 60).toFixed(2)}s  ${Math.round(chaseAge)}/${Math.round(targetFrames)}F`,
      `AIM        ${(aimElapsed / 60).toFixed(2)}/${(aimTotal / 60).toFixed(2)}s  REMAIN ${Math.round(aimTimer)}F`
    ];
  }

  function buildDeathReport(ev, reason) {
    snap(ev, 'DEATH');
    const t = D.trace;
    const lines = [
      'V26 DEATH DIAGNOSTIC',
      '==============================',
      `DEATH      ${reason}`,
      `ATTACK     ${D.lastAttack}`,
      `STATE      ${ev ? ev._apeState : '-'}`,
      `DASH STAGE ${ev ? ev._apeDashStage : '-'}`,
      `INPUT      ${inputLabel()}`,
      ...stage1DeathTimingLines(ev),
      'SIDE = distance from current dash line (tiles)',
      'TO-DEATH = frames remaining until death',
      '',
      reportLine('LAND', t.LAND, t.DEATH ? t.DEATH.frame : null),
      reportLine('APPROACH', t.APPROACH, t.DEATH ? t.DEATH.frame : null),
      reportLine('DASH1', t.DASH1, t.DEATH ? t.DEATH.frame : null),
      reportLine('V-TURN', t.VTURN, t.DEATH ? t.DEATH.frame : null),
      reportLine('DASH2', t.DASH2, t.DEATH ? t.DEATH.frame : null),
      reportLine('DEATH', t.DEATH, t.DEATH ? t.DEATH.frame : null),
      ''
    ];
    if (D.dashLast) {
      lines.push(`LOCK       ${fmt(D.dashLast.lockX)},${fmt(D.dashLast.lockY)}`);
      lines.push(`TARGET     ${fmt(D.dashLast.targetX)},${fmt(D.dashLast.targetY)}`);
      lines.push(`REASON     ${D.dashLast.reason}`);
    }
    lines.push('');
    lines.push('Restart viewer to retry.');
    return lines.join('\n');
  }

  function successReportLine(label, v, successFrame) {
    if (!v) return `${label.padEnd(10)} -`;
    const toSuccess = Number.isFinite(successFrame) && Number.isFinite(v.frame) ? Math.max(0, successFrame - v.frame) : null;
    const ftxt = toSuccess == null ? '-' : `${toSuccess}f`;
    const stxt = Number.isFinite(v.side) ? fmt(v.side) : '-';
    const stopTxt = Number.isFinite(v.stopRun) ? `${v.stopRun}f` : '-';
    return `${label.padEnd(10)} DIST ${fmt(v.dist)}  SIDE ${stxt}  TO-SUCCESS ${ftxt}  STOP ${stopTxt}  P ${fmt(v.px)},${fmt(v.py)}  A ${fmt(v.ax)},${fmt(v.ay)}  IN ${v.input}`;
  }

  function buildSuccessReport(ev) {
    snap(ev, 'SUCCESS');
    const t = D.trace;
    const successFrame = t.SUCCESS ? t.SUCCESS.frame : null;
    const lines = [
      'V24 SURVIVAL DIAGNOSTIC',
      '==============================',
      'RESULT     SURVIVED',
      `ATTACK     ${D.lastAttack}`,
      `STATE      ${ev ? ev._apeState : '-'}`,
      `DASH STAGE ${ev ? ev._apeDashStage : '-'}`,
      `INPUT      ${inputLabel()}`,
      `MAX STOP   ${D.comboMaxStopRun || 0}f`,
      'SIDE = distance from current dash line (tiles)',
      'TO-SUCCESS = frames remaining until D2 wall impact',
      'STOP = consecutive no-direction-input frames at snapshot',
      '',
      successReportLine('LAND', t.LAND, successFrame),
      successReportLine('APPROACH', t.APPROACH, successFrame),
      successReportLine('DASH1', t.DASH1, successFrame),
      successReportLine('V-TURN', t.VTURN, successFrame),
      successReportLine('DASH2', t.DASH2, successFrame),
      successReportLine('SUCCESS', t.SUCCESS, successFrame),
      ''
    ];
    if (D.dashLast) {
      lines.push(`LOCK       ${fmt(D.dashLast.lockX)},${fmt(D.dashLast.lockY)}`);
      lines.push(`TARGET     ${fmt(D.dashLast.targetX)},${fmt(D.dashLast.targetY)}`);
      lines.push(`REASON     D2 WALL / SURVIVED`);
    }
    lines.push('');
    lines.push('Restart viewer to retry.');
    return lines.join('\n');
  }

  function markSuccess(ev) {
    if (D.deathTransitionActive || D.deathReport || D.successReport) return;
    if (ev && D.dashLast) D.dashLast.reason = 'D2 WALL / SURVIVED';

    // ST1本番：PHASE 20の「ジャンプ＋2突進」を最後まで生存した時だけ1回加算。
    // 判定タイミングは2突進目が壁TARGETへ到達して停止した瞬間。
    if (
      ev &&
      !ev._apeComboSuccessCounted &&
      $gameMap.mapId() === ST1_MAP_ID &&
      stage1Phase() === 20
    ) {
      const current = Math.max(0, Number($gameVariables.value(ST1_COMBO_SUCCESS_VAR_ID) || 0));
      $gameVariables.setValue(ST1_COMBO_SUCCESS_VAR_ID, current + 1);
      ev._apeComboSuccessCounted = true;
      if (D.dashLast) D.dashLast.reason = `D2 WALL / SURVIVED / CLEAR ${current + 1}`;
    }

    // 通常プレイでは診断画面を出さず、そのまま攻撃を正常終了して次の行動へ戻す。
    if (!COMBO_SUCCESS_DEBUG_DISPLAY) {
      if (ev) finishAttack(ev);
      return;
    }

    if (ev) {
      ev._apeJumpShadowVisible = false;
      ev.setThrough(false);
      ev.setDirectionFix(true);
    }
    D.successReport = buildSuccessReport(ev);
  }

  function modeLabel() {
    if (ATTACK_MODE === 1) return '1 DASH';
    if (ATTACK_MODE === 2) return '2 JUMP';
    if (ATTACK_MODE === 3) return '3 JUMP→2DASH';
    return '4 JUMP→PINBALL';
  }

  function resetState(ev) {
    ev._apeState = S.idle;
    ev._apeTimer = 0;
    ev._apeChaseAge = 0;
    ev._apeChaseStepTimer = 0;
    ev._apeChasePaceTimer = 0;
    ev._apeChaseRatioCurrent = 0;
    ev._apeChaseRatioTarget = 0;
    ev._apeChaseRatioPhase = null;
    ev._apeAttackAimTimer = 0;
    ev._apeAttackAimTotal = 0;
    ev._apeNextCombo = 'dash';
    ev._apeDashTargetX = null;
    ev._apeDashTargetY = null;
    ev._apeDashVX = 0;
    ev._apeDashVY = 0;
    ev._apeDashStage = 0;
    ev._apeDashTravel = 0;
    ev._apeAttackKind = null;
    ev._apeComboSuccessCounted = false;
    ev._apeSwordPickupStarted = false;
    ev._apeChaseRecoverFromEdge = false;
    ev._apeWallRecoverPause = 0;
    ev._apeWallRecoilFrames = 0;
    ev._apeWallRecoilStepX = 0;
    ev._apeWallRecoilStepY = 0;
    if ($gameSwitches) $gameSwitches.setValue(ST1_SWORD_AVAILABLE_SWITCH_ID, false);
    ev._apePinballBounce = 0;
    ev._apePinballSpinCount = 0;
    ev._apePinballDownLean = 0;
    ev._apePinballTargetX = null;
    ev._apePinballTargetY = null;
    ev._apePinballVX = 0;
    ev._apePinballVY = 0;
    ev._apePinballStartX = null;
    ev._apePinballStartY = null;
    ev._apePinballTravel = 0;
    ev._apePinballTotalDistance = 0;
    ev._apePinballWeaveSign = 1;
    ev._apePinballLastSafeX = null;
    ev._apePinballLastSafeY = null;
    ev._apePinballCenterX = null;
    ev._apePinballCenterY = null;
    ev._apeStage1PillarArmed = true;
    ev._apeDashTurnTrigger = Infinity;
    ev._apeDashSecondLockX = null;
    ev._apeDashSecondLockY = null;
    ev._apeDashLineOriginX = null;
    ev._apeDashLineOriginY = null;
    ev._apeDashLineVX = null;
    ev._apeDashLineVY = null;
    ev._apeComboApproachStartX = null;
    ev._apeComboApproachStartY = null;
    ev._apeComboApproachTargetX = null;
    ev._apeComboApproachTargetY = null;
    ev._apeJumpTargetX = null;
    ev._apeJumpTargetY = null;
    ev._apeJumpStartX = null;
    ev._apeJumpStartY = null;
    ev._apeJumpShadowX = null;
    ev._apeJumpShadowY = null;
    ev._apeJumpShadowScale = 1.0;
    ev._apeJumpShadowVisible = false;
    ev._apeTakeoffLiftPx = 0;
    ev._apeTakeoffStartScreenY = null;
    ev._apeTakeoffDesiredScreenY = null;
    ev._apeTakeoffTargetLiftPx = 0;
    ev._apeTakeoffLockX = null;
    ev._apeTakeoffLockY = null;
    ev._apeBaseThrough = ev.isThrough();
    ev._apeBaseDirFix = ev.isDirectionFixed();
    ev._apeBaseOpacity = ev.opacity();
    ev._apePlayerStunEndPending = false;
    if (!D.deathReport && !D.successReport) D.trace = {};
    D.comboStopRun = 0;
    D.comboMaxStopRun = 0;
    restoreFlags(ev);
  }

  function restoreFlags(ev) {
    if (ev._apeBaseThrough == null) return;
    ev.setThrough(ev._apeBaseThrough);
    ev.setDirectionFix(ev._apeBaseDirFix);
    ev.setOpacity(ev._apeBaseOpacity);
  }

  function isArenaFloorRegion(regionId) {
    // ST1本番ではRegion4を「盾投げ込み候補」兼「Region1相当の通常床」として扱う。
    if ($gameMap && $gameMap.mapId() === ST1_MAP_ID && regionId === ST1_SHIELD_REGION_ID) return true;
    return regionId === REGION_FLOOR;
  }

  function region1Destination(x, y, dir) {
    const x2 = $gameMap.roundXWithDirection(x, dir);
    const y2 = $gameMap.roundYWithDirection(y, dir);
    return $gameMap.isValid(x2, y2) && isArenaFloorRegion($gameMap.regionId(x2, y2));
  }

  function tryMoveRegion1(ev, dir) {
    if (!region1Destination(ev.x, ev.y, dir)) return false;
    if (!ev.canPass(ev.x, ev.y, dir)) return false;
    ev.moveStraight(dir);
    return ev.isMovementSucceeded();
  }

  function chaseStep(ev) {
    if (ev.isMoving()) return;
    ev._apeChaseStepTimer--;
    if (ev._apeChaseStepTimer > 0) return;
    ev._apeChaseStepTimer = CHASE_STEP_INTERVAL;

    const dx = $gameMap.deltaX($gamePlayer.x, ev.x);
    const dy = $gameMap.deltaY($gamePlayer.y, ev.y);
    const hDir = dx > 0 ? 6 : (dx < 0 ? 4 : 0);
    const vDir = dy > 0 ? 2 : (dy < 0 ? 8 : 0);
    const dirs = Math.abs(dx) >= Math.abs(dy) ? [hDir, vDir] : [vDir, hDir];
    for (const dir of dirs) {
      if (dir && tryMoveRegion1(ev, dir)) return;
    }
  }

  // Map119のメッセージ／イベントによる「ゲーム上の一時停止」。
  // 通常追跡と攻撃で同じ条件を使う。MEが終わったか否かではなく、
  // メッセージが閉じてイベントが終了したかを判定するため、
  // ME終了後の手動送り待機中も大猿は停止し続ける。
  function stage1MessageEventPaused() {
    if ($gameMessage && $gameMessage.isBusy()) return true;
    if ($gameMap && $gameMap.isEventRunning && $gameMap.isEventRunning()) return true;
    return false;
  }

  function stage1NormalChasePaused() {
    if (stage1MessageEventPaused()) return true;
    if (D.shieldThrowActive) return true;
    return false;
  }

  function stage1ApeActionPaused() {
    return active() &&
      $gameMap.mapId() === ST1_MAP_ID &&
      stage1ApeAiEnabled() &&
      stage1MessageEventPaused() &&
      !D.deathTransitionActive &&
      !D.deathTitleRequested &&
      !D.deathReport &&
      !D.successReport;
  }

  function stage1ChasePointIsFloor(x, y) {
    const tx = Math.round(x);
    const ty = Math.round(y);
    return (
      $gameMap.isValid(tx, ty) &&
      isArenaFloorRegion($gameMap.regionId(tx, ty))
    );
  }


  function stage1ChasePointRegion(x, y) {
    const tx = Math.round(x);
    const ty = Math.round(y);
    if (!$gameMap.isValid(tx, ty)) return -1;
    return $gameMap.regionId(tx, ty);
  }

  function stage1ChasePointAllowed(ev, x, y) {
    const r = stage1ChasePointRegion(x, y);

    // 通常時はRegion1/4のみ。
    if (isArenaFloorRegion(r)) {
      ev._apeChaseRecoverFromEdge = false;
      return true;
    }

    // 技終了直後だけ、壁際TARGETのRegion2から床へ戻るための短い猶予を許可。
    // Region3（壁・外側）には絶対に入らない。
    if (ev._apeChaseRecoverFromEdge && r === REGION_EDGE) {
      return true;
    }

    return false;
  }

  function stage1ChaseRatioRange() {
    const phase = stage1Phase();
    if (phase === 11) return { min: apeProfile().ST1_CHASE_RATIO1_MIN, max: apeProfile().ST1_CHASE_RATIO1_MAX, key: 11 };
    if (phase === 12) return { min: apeProfile().ST1_CHASE_RATIO2_MIN, max: apeProfile().ST1_CHASE_RATIO2_MAX, key: 12 };
    return { min: apeProfile().ST1_CHASE_RATIO3_MIN, max: apeProfile().ST1_CHASE_RATIO3_MAX, key: 20 };
  }

  function stage1PlayerBaseSpeedPerFrame() {
    // ダッシュ中だけ大猿まで加速する「ゴム紐追跡」にしない。
    // サヤカの通常移動速度(moveSpeed)を基準にし、大猿は必ずその速度以下にする。
    const moveSpeed = $gamePlayer && $gamePlayer.moveSpeed ? Number($gamePlayer.moveSpeed()) : 4;
    return Math.pow(2, moveSpeed) / 256;
  }

  function stage1RefreshChasePace(ev, force) {
    const range = stage1ChaseRatioRange();

    if (force || ev._apeChaseRatioPhase !== range.key || ev._apeChasePaceTimer <= 0) {
      ev._apeChaseRatioPhase = range.key;
      ev._apeChaseRatioTarget = range.min + Math.random() * (range.max - range.min);

      if (!Number.isFinite(ev._apeChaseRatioCurrent) || ev._apeChaseRatioCurrent <= 0 ||
          ev._apeChaseRatioCurrent < range.min || ev._apeChaseRatioCurrent > range.max) {
        ev._apeChaseRatioCurrent = ev._apeChaseRatioTarget;
      }

      const span = Math.max(0, ST1_CHASE_PACE_MAX_FRAMES - ST1_CHASE_PACE_MIN_FRAMES);
      ev._apeChasePaceTimer = ST1_CHASE_PACE_MIN_FRAMES + Math.floor(Math.random() * (span + 1));
    }
  }

  function stage1NormalChaseSpeedPerFrame(ev) {
    stage1RefreshChasePace(ev, false);

    // 目標速度へ急に切り替えず、毎フレーム少しずつ寄せる。
    // これで「一定速度」と「ランダムにガクッと変速」の両方を避ける。
    ev._apeChaseRatioCurrent += (ev._apeChaseRatioTarget - ev._apeChaseRatioCurrent) * 0.08;
    ev._apeChasePaceTimer--;

    const ratio = Math.min(0.99, Math.max(0.10, ev._apeChaseRatioCurrent));
    return stage1PlayerBaseSpeedPerFrame() * ratio;
  }

  function stage1ChaseTimeFrames() {
    const phase = stage1Phase();
    if (phase === 11) return apeProfile().ST1_CHASE_TIME1_FRAMES;
    if (phase === 12) return apeProfile().ST1_CHASE_TIME2_FRAMES;
    return apeProfile().ST1_CHASE_TIME3_FRAMES;
  }

  function stage1ChaseElapsedSeconds(ev) {
    if (!ev) return 0;
    return Math.max(0, Number(ev._apeChaseAge || 0)) / 60;
  }

  function stage1ChaseRemainingSeconds(ev) {
    if (!ev) return stage1ChaseTimeFrames() / 60;
    const remain = Math.max(0, stage1ChaseTimeFrames() - Number(ev._apeChaseAge || 0));
    return remain / 60;
  }

  function stage1AttackAimFrames() {
    const phase = stage1Phase();
    if (phase === 11) return ST1_ATTACK_AIM1_FRAMES;
    if (phase === 12) return ST1_ATTACK_AIM2_FRAMES;
    return ST1_ATTACK_AIM3_FRAMES;
  }

  function stage1NearestFloorCenter(ev) {
    const cx = Math.round(ev._realX);
    const cy = Math.round(ev._realY);
    let best = null;

    // 壁衝突後だけ使う局所探索。全マップ走査はしない。
    for (let ry = -2; ry <= 2; ry++) {
      for (let rx = -2; rx <= 2; rx++) {
        const tx = cx + rx;
        const ty = cy + ry;
        if (!$gameMap.isValid(tx, ty)) continue;
        if (!isArenaFloorRegion($gameMap.regionId(tx, ty))) continue;

        const d = Math.hypot(tx - ev._realX, ty - ev._realY);
        if (!best || d < best.d) best = { x: tx, y: ty, d };
      }
    }
    return best;
  }

  function stage1UpdateWallRecoil(ev) {
    if (!ev || !Number.isFinite(ev._apeWallRecoilFrames) || ev._apeWallRecoilFrames <= 0) return false;
    if (!Number.isFinite(ev._apeWallRecoilStepX) || !Number.isFinite(ev._apeWallRecoilStepY)) {
      ev._apeWallRecoilFrames = 0;
      ev._apeWallRecoilStepX = 0;
      ev._apeWallRecoilStepY = 0;
      return false;
    }

    // 壁へ突っ込んだ向きは変えず、そのまま反動で内側へ戻す。
    ev._realX += ev._apeWallRecoilStepX;
    ev._realY += ev._apeWallRecoilStepY;
    ev._x = ev._realX;
    ev._y = ev._realY;
    ev._apeWallRecoilFrames--;

    if (ev._apeWallRecoilFrames <= 0) {
      ev._apeWallRecoilFrames = 0;
      ev._apeWallRecoilStepX = 0;
      ev._apeWallRecoilStepY = 0;

      if (stage1ChasePointIsFloor(ev._realX, ev._realY)) {
        ev._apeChaseRecoverFromEdge = false;
      }

      // 戻りきった瞬間だけ内側を向く。
      const target = stage1NearestFloorCenter(ev);
      if (target) faceTowardPoint(ev, target.x, target.y);

      // 合計0.5秒の残り時間だけ、内側を向いたまま静止。
      ev._apeWallRecoverPause = ST1_WALL_POST_RECOIL_WAIT_FRAMES;
    }

    return true;
  }

  function stage1RecoverFromWall(ev) {
    // すでに通常床へ戻っていれば復帰完了。
    if (stage1ChasePointIsFloor(ev._realX, ev._realY)) {
      ev._apeChaseRecoverFromEdge = false;
      return true;
    }

    const target = stage1NearestFloorCenter(ev);
    if (!target) {
      // 通常は発生しない安全策。床が見つからない時は追跡を暴走させない。
      return false;
    }

    const dx = target.x - ev._realX;
    const dy = target.y - ev._realY;
    const d = Math.hypot(dx, dy);

    if (d <= ST1_WALL_RECOVER_MOVE_PER_FRAME) {
      ev._realX = target.x;
      ev._realY = target.y;
      ev._x = target.x;
      ev._y = target.y;
      ev._apeChaseRecoverFromEdge = false;
      return true;
    }

    const step = ST1_WALL_RECOVER_MOVE_PER_FRAME;
    ev._realX += dx / d * step;
    ev._realY += dy / d * step;
    ev._x = ev._realX;
    ev._y = ev._realY;
    faceTowardPoint(ev, target.x, target.y);
    return false;
  }

  function stage1ContinuousChase(ev, speedScale = 1.0) {
    const dx = $gamePlayer._realX - ev._realX;
    const dy = $gamePlayer._realY - ev._realY;
    const d = Math.hypot(dx, dy);
    if (d <= 0.001) return;

    faceTowardPoint(ev, $gamePlayer._realX, $gamePlayer._realY);

    const step = Math.min(stage1NormalChaseSpeedPerFrame(ev) * Math.max(0, speedScale), d);
    const nx = ev._realX + dx / d * step;
    const ny = ev._realY + dy / d * step;

    // まず斜めを含むベクトル移動を試す。
    if (stage1ChasePointAllowed(ev, nx, ny)) {
      ev._realX = nx;
      ev._realY = ny;
      ev._x = nx;
      ev._y = ny;
      return;
    }

    // 壁際で引っかかった場合は、X/Yを別々に試して壁沿いに追跡する。
    const xOnly = ev._realX + dx / d * step;
    if (stage1ChasePointAllowed(ev, xOnly, ev._realY)) {
      ev._realX = xOnly;
      ev._x = xOnly;
    }

    const yOnly = ev._realY + dy / d * step;
    if (stage1ChasePointAllowed(ev, ev._realX, yOnly)) {
      ev._realY = yOnly;
      ev._y = yOnly;
    }
  }

  function canDetect(ev) {
    // 本番Map119では「画面内に見えているか」「8マス以内か」を索敵条件にしない。
    // アリーナ内では常にサヤカを追跡する。
    if ($gameMap && $gameMap.mapId() === ST1_MAP_ID) return true;
    return playerDistance(ev) <= DETECT_RANGE;
  }

  function beginChase(ev) {
    ev._apeState = S.chase;
    ev._apeChaseAge = 0;
    ev._apeChaseStepTimer = 0;
    ev._apeChasePaceTimer = 0;
    ev._apeAttackAimTimer = 0;
    ev._apeAttackAimTotal = 0;
    ev.setDirectionFix(false);
  }

  function chooseAttack(ev) {
    // 本番闘技場(Map119既定)では「攻撃方法」を無視し、進行フェーズ #0007 を正本にする。
    // 11=1-1: 通常ダッシュ / 12=1-2: 通常ダッシュ+柱ギミック
    // 20=3個目フェーズ: ジャンプ→二段ダッシュ / 30=4個目フェーズ: ジャンプ→回転ピンボール
    // 未定義フェーズは安全側として通常ダッシュ。
    if ($gameMap && $gameMap.mapId() === ST1_MAP_ID) {
      const phase = stage1Phase();
      if (phase === 20) return 'jumpCombo';
      if (phase === 30) return 'pinball';
      return 'dash';
    }

    // テストMapでは従来どおり「攻撃方法」1〜4を直接選択して単体テストできる。
    if (ATTACK_MODE === 1) return 'dash';
    if (ATTACK_MODE === 2) return 'jump';
    if (ATTACK_MODE === 3) return 'jumpCombo';
    return 'pinball';
  }

  function beginAttack(ev) {
    const attack = chooseAttack(ev);

    // 1回の攻撃セットごとに「回避成功加算済み」フラグを必ずリセット。
    // V44ではresetState()時にしかfalseへ戻していなかったため、
    // 1回目の成功後は2回目以降が加算されない状態になっていた。
    ev._apeComboSuccessCounted = false;

    // 本番フェーズで選ばれた攻撃種別を、その攻撃が終了するまで固定保持する。
    // ATTACK_MODE はテストMap用の選択肢なので、本番Map119の分岐には使わない。
    ev._apeAttackKind = attack;
    D.lastAttack = attack === 'jumpCombo' ? 'JUMP→2DASH' : attack === 'pinball' ? 'JUMP→PINBALL' : attack.toUpperCase();
    if (attack === 'dash') beginDashTelegraph(ev);
    else beginJumpTakeoff(ev);
  }

  function spinApe(ev) {
    ev._apePinballSpinCount = Number(ev._apePinballSpinCount || 0) + 1;
    if (ev._apePinballSpinCount % PINBALL_SPIN_INTERVAL === 0) {
      const dirs = [2, 4, 8, 6];
      const idx = Math.floor(ev._apePinballSpinCount / PINBALL_SPIN_INTERVAL) % dirs.length;
      ev.setDirection(dirs[idx]);
    }
  }

  function arenaCenterPoint() {
    if (arenaCenterPoint._cache && arenaCenterPoint._cache.mapId === $gameMap.mapId()) return arenaCenterPoint._cache.point;
    let sx = 0, sy = 0, n = 0;
    const tiles = [];
    for (let y = 0; y < $gameMap.height(); y++) {
      for (let x = 0; x < $gameMap.width(); x++) {
        if (isArenaFloorRegion($gameMap.regionId(x, y))) {
          sx += x; sy += y; n++;
          tiles.push({x, y});
        }
      }
    }
    if (!n) return { x: Math.floor($gameMap.width() / 2), y: Math.floor($gameMap.height() / 2) };
    const ax = sx / n, ay = sy / n;
    let best = tiles[0], bestD = Infinity;
    for (const t of tiles) {
      const d = (t.x - ax) * (t.x - ax) + (t.y - ay) * (t.y - ay);
      if (d < bestD) { bestD = d; best = t; }
    }
    const point = { x: best.x, y: best.y };
    arenaCenterPoint._cache = { mapId: $gameMap.mapId(), point };
    return point;
  }

  function stage1SayakaOneTileFrames() {
    // サヤカの「通常移動速度」で1マス進む時間。
    // ダッシュ状態には連動させず、演出時間が毎回ぶれないようにする。
    const moveSpeed = $gamePlayer && $gamePlayer.moveSpeed ? Number($gamePlayer.moveSpeed()) : 4;
    const tilePerFrame = Math.pow(2, moveSpeed) / 256;
    return Math.max(1, Math.round(1 / Math.max(0.0001, tilePerFrame)));
  }

  function beginPinballTelegraph(ev) {
    ev._apeState = S.pinballTelegraph;
    // 4個目の最初の「その場ぐるぐる」だけ、
    // 従来0.50秒 + サヤカが通常速度で1マス進む分だけ長くする。
    ev._apeTimer = PINBALL_TELEGRAPH_BASE_FRAMES + stage1SayakaOneTileFrames();
    ev._apePinballBounce = 0;
    ev._apePinballSpinCount = 0;
    ev._apePinballDownLean = 0;
    ev.setThrough(true);
    ev.setDirectionFix(false);
    ev.setOpacity(255);
    $gameTemp.requestBalloon(ev, 1);
    playApeSe('SE_Exclamation', 70, 110, 0);
  }

  function findPinballContinuationTarget(ev, preferredVX, preferredVY) {
    // V53正本：
    // 「壁衝突のたびに、その瞬間のサヤカ位置をロックし、その延長線上の次の壁へ飛ぶ」
    // を絶対ルールにする。
    //
    // 壁際Region2からレイを始めると、丸め誤差や壁形状によって
    // いま立っている同じ壁を0～1マス先のTARGETとして拾うことがあった。
    // そこで、レイが一度アリーナ内部（Region1/4）へ入るまでは
    // Region2/3を「現在の壁帯」として無視し、内部へ入った後に初めて
    // 次のRegion2/3を終点候補として認める。
    //
    // 方向を中央や16方向へ変えるフォールバックは行わない。
    const maxDist = Math.hypot($gameMap.width(), $gameMap.height()) + 4;
    const step = 0.02;

    let enteredInterior = false;
    let lastEdge = null;
    let lastSafe = null;

    for (let d = step; d <= maxDist; d += step) {
      const sx = ev._realX + preferredVX * d;
      const sy = ev._realY + preferredVY * d;
      const tx = Math.round(sx);
      const ty = Math.round(sy);

      if (!$gameMap.isValid(tx, ty)) {
        return enteredInterior && (lastEdge || lastSafe)
          ? { target: lastEdge || lastSafe, vx: preferredVX, vy: preferredVY }
          : null;
      }

      const r = $gameMap.regionId(tx, ty);

      if (!enteredInterior) {
        if (isArenaFloorRegion(r)) {
          enteredInterior = true;
          lastSafe = { x: sx, y: sy };
          lastEdge = null;
        }
        continue;
      }

      // 一度内部へ入った後は、次の壁だけを見る。
      if (r !== REGION_WALL) lastSafe = { x: sx, y: sy };
      if (r === REGION_EDGE) lastEdge = { x: sx, y: sy };

      if (r === REGION_WALL) {
        const target = lastEdge || lastSafe;
        return target
          ? { target, vx: preferredVX, vy: preferredVY }
          : null;
      }
    }

    const target = enteredInterior ? (lastEdge || lastSafe) : null;
    return target
      ? { target, vx: preferredVX, vy: preferredVY }
      : null;
  }

  function startPinballDash(ev) {
    clearApeBalloon(ev);
    const lockX = $gamePlayer._realX;
    const lockY = $gamePlayer._realY;
    let dx = lockX - ev._realX;
    let dy = lockY - ev._realY;
    let d = Math.hypot(dx, dy);
    if (d <= 0.05) {
      const c = arenaCenterPoint();
      dx = c.x - ev._realX;
      dy = c.y - ev._realY;
      d = Math.hypot(dx, dy);
    }
    if (d <= 0.05) { dx = 1; dy = 0; d = 1; }
    let vx = dx / d;
    let vy = dy / d;

    // V53：サヤカ方向の「次の壁」が取れなかった場合でも、
    // 中央方向・16方向・強制座標移動へ逃げない。
    // 方向仕様を壊さず、その場で短く待って次フレームに再照準する。
    const continuation = findPinballContinuationTarget(ev, vx, vy);
    if (!continuation) {
      console.warn(
        '[ST3_ChargeEnemyMock] V53 pinball target not found on player-lock ray.',
        { ax: ev._realX, ay: ev._realY, lockX, lockY, vx, vy }
      );
      ev._apeState = S.pinballWallPause;
      ev._apeTimer = 1;
      return;
    }

    vx = continuation.vx;
    vy = continuation.vy;
    const target = continuation.target;
    ev._apePinballVX = vx;
    ev._apePinballVY = vy;
    ev._apePinballStartX = ev._realX;
    ev._apePinballStartY = ev._realY;
    ev._apePinballTravel = 0;
    ev._apePinballTotalDistance = Math.max(0.0001, dist(target.x, target.y, ev._realX, ev._realY));
    // 突進ごとに最初の振れ方向を交互にする。軌道自体は中心軸の左右／上下へ大きく1〜2往復。
    ev._apePinballWeaveSign = (Number(ev._apePinballBounce || 0) % 2 === 0) ? 1 : -1;
    ev._apePinballLastSafeX = ev._realX;
    ev._apePinballLastSafeY = ev._realY;
    ev._apePinballTargetX = target.x;
    ev._apePinballTargetY = target.y;
    ev._apeState = S.pinballDash;
    ev.setThrough(true);
    ev.setDirectionFix(false);
    ev.setOpacity(255);
    D.dashLast = { lockX, lockY, targetX: target.x, targetY: target.y, reason: `PINBALL ${ev._apePinballBounce + 1}/${PINBALL_BOUNCE_COUNT}` };
    playApeSe('SE_GiantApeDash', 70, 100, 0);
  }

  function pinballHitsPlayer(ev) {
    return playerDistance(ev) <= PINBALL_HIT_RADIUS;
  }

  function currentPinballWallPauseFrames(ev) {
    // bounce=1（1回目の壁衝突）では初期値。以後、衝突回数ごとに段階短縮。
    // 例: Start=7 / Decrease=1 / Min=3 → 7,6,5,4,3,3,3...
    const bounce = Math.max(1, Number(ev._apePinballBounce || 1));
    const reduced = PINBALL_WALL_PAUSE_START_FRAMES - PINBALL_WALL_PAUSE_DECREASE_FRAMES * (bounce - 1);
    return Math.max(PINBALL_WALL_PAUSE_MIN_FRAMES, reduced);
  }

  function onPinballWallImpact(ev) {
    // TARGETはRegion2なので壁マスには入らず、床側で止まる。
    ev._apePinballBounce = Number(ev._apePinballBounce || 0) + 1;
    if (D.dashLast) D.dashLast.reason = `WALL ${ev._apePinballBounce}/${PINBALL_BOUNCE_COUNT}`;
    playApeSe('SE_GiantApeImpact', 65, 90, 0);
    $gameScreen.startShake(5, 4, 10);
    if (ev._apePinballBounce >= PINBALL_BOUNCE_COUNT) {
      beginPinballCenter(ev);
      return;
    }
    ev._apeState = S.pinballWallPause;
    // Mode4専用の段階短縮F。Mode1-3の停止時間には影響しない。
    ev._apeTimer = currentPinballWallPauseFrames(ev);
    if (ev._apeTimer <= 0) startPinballDash(ev);
  }

  function currentPinballSpeed(ev) {
    const hits = Math.max(0, Number(ev._apePinballBounce || 0));
    return apeProfile().PINBALL_SPEED + apeProfile().PINBALL_SPEED_GAIN_PER_WALL * hits;
  }

  function pinballSafeWeavePoint(cx, cy, perpX, perpY, desiredLateral) {
    const pointAt = lateral => ({
      x: cx + perpX * lateral,
      y: cy + perpY * lateral
    });

    const isSafe = p => {
      const tx = Math.round(p.x);
      const ty = Math.round(p.y);
      return (
        $gameMap.isValid(tx, ty) &&
        $gameMap.regionId(tx, ty) !== REGION_WALL
      );
    };

    const desired = pointAt(desiredLateral);
    if (isSafe(desired)) return desired;

    // 蛇行だけが壁へ食い込む場合は、中心軸へ向けて振幅を縮める。
    // 中心軸そのものはサヤカ→TARGETの正規ルートなので方向は変えない。
    const center = pointAt(0);
    if (!isSafe(center)) {
      // ここは通常発生しない。TARGET到達判定側へ任せるため中心軸を返す。
      return center;
    }

    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 8; i++) {
      const mid = (lo + hi) * 0.5;
      const p = pointAt(desiredLateral * mid);
      if (isSafe(p)) lo = mid;
      else hi = mid;
    }
    return pointAt(desiredLateral * lo);
  }

  function updatePinballDash(ev) {
    const tx = Number(ev._apePinballTargetX);
    const ty = Number(ev._apePinballTargetY);
    const sx = Number(ev._apePinballStartX);
    const sy = Number(ev._apePinballStartY);
    const total = Math.max(0.0001, Number(ev._apePinballTotalDistance || dist(tx, ty, sx, sy)));
    const speed = currentPinballSpeed(ev);
    let remainMove = speed;
    const subStep = Math.min(0.03, speed);

    // 中心軸は「突進開始時のサヤカ位置→壁」の直線のまま。
    // その軸に対して、縦突進なら左右、横突進なら上下へ最大1マス（設定値）だけ大きく振る。
    // 細かく震わせず、1回の突進につき1〜2往復だけ。
    const perpX = -ev._apePinballVY;
    const perpY = ev._apePinballVX;

    while (remainMove > 0.0001) {
      const travel = Math.min(total, Number(ev._apePinballTravel || 0) + Math.min(subStep, remainMove));
      const ratio = Math.max(0, Math.min(1, travel / total));
      const phase = Math.PI * 2 * PINBALL_WEAVE_CYCLES * ratio;
      const lateral = PINBALL_WEAVE_AMPLITUDE * Math.sin(phase) * Number(ev._apePinballWeaveSign || 1);
      const cx = sx + ev._apePinballVX * travel;
      const cy = sy + ev._apePinballVY * travel;

      // V53：
      // 蛇行は「見た目／回避軌道」であり、別の壁へ誤衝突させる判定には使わない。
      // Region3へ食い込む振幅だけ中心軸側へ自動で縮める。
      // これにより、1回の突進は必ずロック時に決めたTARGETまで走り切る。
      const safePoint = pinballSafeWeavePoint(cx, cy, perpX, perpY, lateral);
      const nx = safePoint.x;
      const ny = safePoint.y;

      ev._apePinballTravel = travel;
      ev._realX = nx;
      ev._realY = ny;
      ev._x = nx;
      ev._y = ny;
      ev._apePinballLastSafeX = nx;
      ev._apePinballLastSafeY = ny;

      if (pinballHitsPlayer(ev)) {
        if (killPlayer(ev, 'PINBALL_HIT')) return;
      }

      remainMove -= subStep;
      if (travel >= total - 0.0001) {
        ev._realX = tx; ev._realY = ty; ev._x = tx; ev._y = ty;
        onPinballWallImpact(ev);
        return;
      }
    }
    spinApe(ev);
  }

  function beginPinballCenter(ev) {
    // 保険：10回未満では中央ダウン工程へ入れない。
    if (Number(ev._apePinballBounce || 0) < PINBALL_BOUNCE_COUNT) {
      ev._apeState = S.pinballWallPause;
      ev._apeTimer = 1;
      return;
    }

    const c = arenaCenterPoint();
    ev._apePinballCenterX = c.x;
    ev._apePinballCenterY = c.y;
    ev._apeState = S.pinballCenter;
    ev.setThrough(true);
    ev.setDirectionFix(false);
    ev.setOpacity(255);
  }

  function updatePinballCenter(ev) {
    const tx = Number(ev._apePinballCenterX);
    const ty = Number(ev._apePinballCenterY);
    const dx = tx - ev._realX;
    const dy = ty - ev._realY;
    const d = Math.hypot(dx, dy);
    if (d <= PINBALL_CENTER_SPEED) {
      ev._realX = tx; ev._realY = ty; ev._x = tx; ev._y = ty;
      beginPinballDown(ev);
      return;
    }
    ev._realX += dx / d * PINBALL_CENTER_SPEED;
    ev._realY += dy / d * PINBALL_CENTER_SPEED;
    ev._x = ev._realX;
    ev._y = ev._realY;
    spinApe(ev);
  }

  function beginPinballDown(ev) {
    ev._apeState = S.pinballDown;

    // 本番Map119のPHASE30では、剣取得チャンス時間を専用設定から使用。
    // テストMapでは従来のPinballDownSecondsを維持する。
    const isStage1SwordPhase =
      $gameMap &&
      $gameMap.mapId() === ST1_MAP_ID &&
      stage1Phase() === 30;

    ev._apeTimer = isStage1SwordPhase
      ? ST1_SWORD_WINDOW_FRAMES
      : PINBALL_DOWN_FRAMES;

    ev._apeSwordWindowActive = isStage1SwordPhase;
    ev._apeSwordPickupStarted = false;

    if (isStage1SwordPhase && $gameSwitches) {
      $gameSwitches.setValue(ST1_SWORD_AVAILABLE_SWITCH_ID, true);

      // Event011は取得処理の箱として使い、イベント座標は動かさない。
      // 剣画像はSprite側で大猿の実表示矩形の中心へ描画する。
      const sword = stage1SwordEvent();
      if (sword) {
        sword.setThrough(true);
        sword.refresh();
      }
    }

    ev._apePinballDownLean = 0;
    ev.setThrough(false);
    ev.setDirectionFix(true);
    ev.setOpacity(255);
    if (D.dashLast) D.dashLast.reason = 'PINBALL COMPLETE / DOWN';
    playApeSe('SE_GiantApeImpact', 80, 80, 0);
    $gameScreen.startShake(7, 5, 22);
  }

  function segmentPointDistance(ax, ay, bx, by, px, py) {
    const vx = bx - ax;
    const vy = by - ay;
    const len2 = vx * vx + vy * vy;
    if (len2 <= 1e-8) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / len2));
    const cx = ax + vx * t;
    const cy = ay + vy * t;
    return Math.hypot(px - cx, py - cy);
  }

  function updateStage1PillarRearm(ev) {
    if (!active() || !ev) return;
    const pillars = stage1PillarEvents();
    if (pillars.length === 0) return;
    if (ev._apeStage1PillarArmed === false) {
      const d = minDistanceToStage1Pillars(ev._realX, ev._realY);
      if (d >= ST1_PILLAR_REARM_DISTANCE) ev._apeStage1PillarArmed = true;
    }
  }

  function setArmorVisualProgress(progress) {
    const armor = stage1ArmorEvent();
    if (!armor || $gameSwitches.value(ST1_ARMOR_DROP_SWITCH_ID)) return;
    armor._stage1ArmorShiftProgress = Math.max(0, Math.min(1, Number(progress || 0)));
  }

  function startArmorDrop() {
    const armor = stage1ArmorEvent();
    if (!armor || armor._stage1ArmorDropping || $gameSwitches.value(ST1_ARMOR_DROP_SWITCH_ID)) return;
    armor._stage1ArmorShiftProgress = 1;
    armor._stage1ArmorDropping = true;
    armor._stage1ArmorDropFrame = 0;
    armor._stage1ArmorDropOffsetY = 0;
  }

  function onStage1PillarImpact(ev) {
    if (!stage1PillarGimmickActive()) return false;
    if (ev._apeDashStage !== 0) return false;
    if (ev._apeStage1PillarArmed === false) return false;

    const current = Math.max(0, Number($gameVariables.value(ST1_PILLAR_HIT_VAR_ID) || 0));
    if (current >= 3) return false;
    const next = Math.min(3, current + 1);
    $gameVariables.setValue(ST1_PILLAR_HIT_VAR_ID, next);
    ev._apeStage1PillarArmed = false;

    if (next === 1) setArmorVisualProgress(0.30);
    else if (next === 2) setArmorVisualProgress(0.60);
    else {
      setArmorVisualProgress(1.00);
      startArmorDrop();
    }

    if (D.dashLast) D.dashLast.reason = `PILLAR ${next}/3`;
    playApeSe('SE_GiantApeImpact', 55, 95, 0);
    $gameScreen.startShake(4, 4, 12);
    // 柱衝突は壁衝突とは別物。既存のよろけ→復帰動作を維持する。
    beginDashStun(ev);
    return true;
  }

  function segmentIntersectsAabb(ax, ay, bx, by, minX, minY, maxX, maxY) {
    // Liang-Barsky式。高速移動でも「前フレーム→次フレーム」の線分が箱を横切れば拾う。
    const dx = bx - ax;
    const dy = by - ay;
    let t0 = 0;
    let t1 = 1;

    const clip = (p, q) => {
      if (Math.abs(p) <= 1e-10) return q >= 0;
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
      return true;
    };

    return clip(-dx, ax - minX) &&
           clip( dx, maxX - ax) &&
           clip(-dy, ay - minY) &&
           clip( dy, maxY - ay) &&
           t0 <= t1;
  }

  function stage1PillarCollisionGap(x, y) {
    const pillars = stage1PillarEvents();
    if (pillars.length === 0) return Infinity;
    let best = Infinity;
    for (const pillar of pillars) {
      const dx = Math.max(0, Math.abs(x - pillar.x) - ST1_APE_HALF_W);
      const dy = Math.max(0, Math.abs(y - pillar.y) - ST1_APE_HALF_H);
      best = Math.min(best, Math.hypot(dx, dy));
    }
    return best;
  }

  function checkStage1PillarHit(ev, nextX, nextY) {
    if (!stage1PillarGimmickActive()) return false;
    if (ev._apeDashStage !== 0 || ev._apeStage1PillarArmed === false) return false;
    const pillars = stage1PillarEvents();
    if (pillars.length === 0) return false;

    // V37：大猿は96x96px≒2x2マス。中心点半径ではなく「面積」で柱5点へ接触判定する。
    // さらに線分×AABBの掃引判定なので、高速ダッシュで1フレームに判定点を飛び越えても取りこぼさない。
    for (const pillar of pillars) {
      const minX = pillar.x - ST1_APE_HALF_W;
      const maxX = pillar.x + ST1_APE_HALF_W;
      const minY = pillar.y - ST1_APE_HALF_H;
      const maxY = pillar.y + ST1_APE_HALF_H;
      if (segmentIntersectsAabb(ev._realX, ev._realY, nextX, nextY, minX, minY, maxX, maxY)) {
        return onStage1PillarImpact(ev);
      }
    }
    return false;
  }

  function updateStage1ArmorDropEvent(ev) {
    if (!ev || ev.eventId() !== ST1_ARMOR_EVENT_ID || !ev._stage1ArmorDropping) return;
    ev._stage1ArmorDropFrame = Math.min(ST1_ARMOR_DROP_FRAMES, Number(ev._stage1ArmorDropFrame || 0) + 1);
    const t = ev._stage1ArmorDropFrame / ST1_ARMOR_DROP_FRAMES;
    // 3,8 -> 3,11。落下は少し加速する見た目。
    const eased = t * t;
    ev._stage1ArmorDropOffsetY = eased * 3;
    if (ev._stage1ArmorDropFrame >= ST1_ARMOR_DROP_FRAMES) {
      ev._stage1ArmorDropping = false;
      ev._stage1ArmorDropOffsetY = 0;
      ev._stage1ArmorShiftProgress = 0;
      ev.locate(3, 11);
      // 鎧が地面に着いた瞬間に1回だけ再生。盾着地と同じ音量補正を共用する。
      playApeSe('SE_ArmorDrop', 55, 105, 0);
      $gameSwitches.setValue(ST1_ARMOR_DROP_SWITCH_ID, true);
      ev.refresh();
    }
  }

  function syncStage1ArmorVisualFromProgress() {
    const armor = stage1ArmorEvent();
    if (!armor || $gameSwitches.value(ST1_ARMOR_DROP_SWITCH_ID) || armor._stage1ArmorDropping) return;
    const count = Math.max(0, Number($gameVariables.value(ST1_PILLAR_HIT_VAR_ID) || 0));
    armor._stage1ArmorShiftProgress = count <= 0 ? 0 : count === 1 ? 0.30 : count === 2 ? 0.60 : 1.00;
  }

  function stage1ShieldEvent() {
    return ($gameMap && $gameMap.mapId() === ST1_MAP_ID) ? $gameMap.event(ST1_SHIELD_EVENT_ID) : null;
  }

  function isTileFullyOnScreen(x, y) {
    if (!$gameMap || !$gameMap.isValid(x, y)) return false;
    const ax = $gameMap.adjustX(x);
    const ay = $gameMap.adjustY(y);
    const sw = Graphics.width / $gameMap.tileWidth();
    const sh = Graphics.height / $gameMap.tileHeight();
    // タイル中心だけではなく、1マスがほぼ画面内にある候補を採用。
    return ax >= 0 && ax < sw && ay >= 0 && ay < sh;
  }

  function visibleShieldRegionCandidates(side) {
    if (!$gameMap || $gameMap.mapId() !== ST1_MAP_ID) return [];
    const centerX = Math.floor($gameMap.width() / 2); // Map119: 0-18 -> 中央X=9
    const out = [];
    for (let y = 0; y < $gameMap.height(); y++) {
      for (let x = 0; x < $gameMap.width(); x++) {
        if ($gameMap.regionId(x, y) !== ST1_SHIELD_REGION_ID) continue;
        if (!isTileFullyOnScreen(x, y)) continue;
        if (side === 'left' && x >= centerX) continue;
        if (side === 'right' && x <= centerX) continue;
        out.push({ x, y });
      }
    }
    return out;
  }

  function chooseShieldLanding(side) {
    let usedSide = side;
    let candidates = visibleShieldRegionCandidates(usedSide);

    // 選択側に有効候補がない場合だけ反対側へフォールバック。
    if (candidates.length === 0) {
      usedSide = side === 'left' ? 'right' : 'left';
      candidates = visibleShieldRegionCandidates(usedSide);
    }
    if (candidates.length === 0) return null;

    const px = $gamePlayer._realX;
    const py = $gamePlayer._realY;
    candidates.sort((a, b) => {
      const ay = Math.abs(a.y - py);
      const by = Math.abs(b.y - py);
      if (ay !== by) return ay - by; // まずサヤカのYに最も近い
      const ad = Math.hypot(a.x - px, a.y - py);
      const bd = Math.hypot(b.x - px, b.y - py);
      return bd - ad; // 同じ高さならサヤカから実距離が遠い方
    });

    return { x: candidates[0].x, y: candidates[0].y, side: usedSide };
  }

  function resetStage1ShieldTest(ev) {
    if (!ev) return;
    ev._st1ShieldTestTriggered = false;
    ev._st1ShieldTestState = 'idle';
    ev._st1ShieldFrame = 0;
    ev._st1ShieldOffsetX = 0;
    ev._st1ShieldOffsetY = 0;
    ev._st1ShieldRotation = 0;
    ev._st1ShieldLandingX = null;
    ev._st1ShieldLandingY = null;
    ev._st1ShieldThrowSide = null;
    ev._st1ShieldStartOffsetX = 0;
    ev.setOpacity(0);
    ev.setThrough(true);
    D.shieldThrowActive = false;
    D.shieldThrowStatus = 'READY';
  }

  function beginStage1ShieldThrowTest(ev) {
    const px = Math.round($gamePlayer._realX);

    // Map119はX=0～18、中央はX=9。
    // 左寄り→右、右寄り→左、中央(X=9)→右。
    const preferredSide = px < 9 ? 'right' : px > 9 ? 'left' : 'right';
    const target = chooseShieldLanding(preferredSide);

    if (!target) {
      D.shieldThrowStatus = 'NO VISIBLE R4';
      ev._st1ShieldTestTriggered = true;
      return;
    }

    ev._st1ShieldTestTriggered = true;
    ev._st1ShieldTestState = 'waitMessage';
    ev._st1ShieldLandingX = target.x;
    ev._st1ShieldLandingY = target.y;
    ev._st1ShieldThrowSide = target.side;
    ev.setOpacity(0);
    ev.setThrough(true);

    D.shieldThrowStatus =
      `WAIT ${target.side.toUpperCase()} -> (${target.x},${target.y})`;

    if ($gameMessage && !$gameMessage.isBusy()) {
      $gameMessage.add(ST1_SHIELD_THROW_MESSAGE);
    }
  }

  function startStage1ShieldFlight(ev) {
    const tx = ev._st1ShieldLandingX;
    const ty = ev._st1ShieldLandingY;
    const side = ev._st1ShieldThrowSide || 'right';
    if (tx == null || ty == null) return;

    ev.locate(tx, ty);
    ev.setOpacity(255);
    ev.setThrough(true);
    ev._st1ShieldTestState = 'fly';
    ev._st1ShieldFrame = 0;

    // 左投げ込みはX=-1.25、右投げ込みはX=19.25のマップ外から開始。
    const startWorldX = side === 'left' ? -1.25 : 19.25;
    ev._st1ShieldStartOffsetX = startWorldX - tx;
    ev._st1ShieldOffsetX = ev._st1ShieldStartOffsetX;
    ev._st1ShieldOffsetY = -2.0;
    ev._st1ShieldRotation = 0;

    D.shieldThrowActive = true;
    D.shieldThrowStatus =
      `FLY ${side.toUpperCase()} -> (${tx},${ty})`;
  }

  function updateStage1ShieldThrowTest(ev) {
    if (!ev || $gameMap.mapId() !== ST1_MAP_ID) return;

    const clearCount = Math.max(
      0,
      Number($gameVariables.value(ST1_COMBO_SUCCESS_VAR_ID) || 0)
    );
    const ready = stage1Phase() === 20 && clearCount >= 3;

    // #0038は大猿出現専用。盾投げ込みの起動には一切使わない。
    if (!ready) {
      if (ev._st1ShieldTestTriggered || ev._st1ShieldTestState == null) {
        resetStage1ShieldTest(ev);
      }
      return;
    }

    if (!ev._st1ShieldTestTriggered) {
      beginStage1ShieldThrowTest(ev);
      return;
    }

    if (ev._st1ShieldTestState === 'waitMessage') {
      if (!$gameMessage || !$gameMessage.isBusy()) startStage1ShieldFlight(ev);
      return;
    }

    if (ev._st1ShieldTestState === 'fly') {
      const total = 42;
      ev._st1ShieldFrame = Math.min(total, ev._st1ShieldFrame + 1);
      const t = ev._st1ShieldFrame / total;
      const startOffsetX = Number(ev._st1ShieldStartOffsetX || 0);

      // 横方向は素直に前進。
      ev._st1ShieldOffsetX = startOffsetX * (1 - t);

      // 重量感のある下降軌道。
      // 着地点より2マス高い位置から入り、前半はあまり落ちず、
      // 後半ほど落下幅が大きくなる（二次曲線）。
      ev._st1ShieldOffsetY = -2.0 * (1 - t * t);

      // 回転は画像中心のみ。軌道自体は円を描かない。
      const spinDir = ev._st1ShieldThrowSide === 'right' ? -1 : 1;
      ev._st1ShieldRotation = spinDir * Math.PI * 2.5 * t;

      if (ev._st1ShieldFrame >= total) {
        ev._st1ShieldTestState = 'settle';
        ev._st1ShieldFrame = 0;
        ev._st1ShieldOffsetX = 0;
        ev._st1ShieldOffsetY = 0;
        ev._st1ShieldRotation = 0;
        D.shieldThrowStatus = `SETTLE (${ev.x},${ev.y})`;

        // 盾着地では画面を揺らさない。大猿攻撃の衝撃演出と区別する。
        playApeSe('SE_ArmorDrop', 55, 105, 0);
      }
      return;
    }

    if (ev._st1ShieldTestState === 'settle') {
      // 着地点で数Fだけ同じ見た目を保持してから通常イベント表示へ戻す。
      // 飛行用アンカー→通常アンカーの切替を同一座標で行うことで「がくっ」としたズレを防ぐ。
      const total = 4;
      ev._st1ShieldFrame = Math.min(total, ev._st1ShieldFrame + 1);
      ev._st1ShieldOffsetX = 0;
      ev._st1ShieldOffsetY = 0;
      ev._st1ShieldRotation = 0;
      if (ev._st1ShieldFrame >= total) {
        ev._st1ShieldTestState = 'landed';
        ev.setThrough(false);
        D.shieldThrowActive = false;
        D.shieldThrowStatus = `LANDED (${ev.x},${ev.y})`;
      }
    }
  }

  function beginDashTelegraph(ev) {
    ev._apeState = S.dashTelegraph;
    ev._apeTimer = DASH_TELEGRAPH_FRAMES;
    ev.setDirectionFix(true);
    $gameTemp.requestBalloon(ev, 1);
    playApeSe('SE_Exclamation', 80, 120, 0);
  }

  function findWallEdgeTarget(ev, vx, vy) {
    const maxDist = Math.hypot($gameMap.width(), $gameMap.height()) + 4;
    const step = 0.02;
    let lastEdge = null;
    let lastSafe = { x: ev._realX, y: ev._realY };
    for (let d = step; d <= maxDist; d += step) {
      const sx = ev._realX + vx * d;
      const sy = ev._realY + vy * d;
      const tx = Math.round(sx);
      const ty = Math.round(sy);
      if (!$gameMap.isValid(tx, ty)) return lastEdge || lastSafe;
      const r = $gameMap.regionId(tx, ty);
      if (r !== REGION_WALL) lastSafe = { x: sx, y: sy };
      // Region2上の「レイそのものの連続座標」を保存する。
      if (r === REGION_EDGE) lastEdge = { x: sx, y: sy };
      // Region2を斜めに飛び越える形でも、直前の安全座標を返して継続する。
      if (r === REGION_WALL) return lastEdge || lastSafe;
    }
    return lastEdge || lastSafe;
  }

  function normalizedAngleDelta(from, to) {
    let d = to - from;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function startComboDash1(ev) {
    const px = $gamePlayer._realX;
    const py = $gamePlayer._realY;
    const dx0 = px - ev._realX;
    const dy0 = py - ev._realY;
    const d0 = Math.hypot(dx0, dy0);
    if (d0 <= 0.01) { finishAttack(ev); return; }

    const ux = dx0 / d0;
    const uy = dy0 / d0;
    const side = Math.random() < 0.5 ? -1 : 1;
    const perpX = -uy;
    const perpY = ux;
    const aimX = px + perpX * COMBO_OFFSET_TILES * side;
    const aimY = py + perpY * COMBO_OFFSET_TILES * side;
    const adx = aimX - ev._realX;
    const ady = aimY - ev._realY;
    const aimDist = Math.hypot(adx, ady);
    if (aimDist <= 0.01) { finishAttack(ev); return; }
    const vx = adx / aimDist;
    const vy = ady / aimDist;
    const wall = findWallEdgeTarget(ev, vx, vy);
    if (!wall) { finishAttack(ev); return; }

    const wallDist = dist(ev._realX, ev._realY, wall.x, wall.y);
    // 壁ではなく「狙い位置を少し通過した地点」をV字の頂点にする。V41では従来より1.0マス延長。
    // ただし最低0.55マスは壁より手前に残す。
    const trigger = Math.min(
      aimDist + COMBO_TURN_PAST_TARGET + 1.0,
      Math.max(0.20, wallDist - 0.55)
    );

    ev._apeDashStage = 1;
    ev._apeDashTravel = 0;
    ev._apeDashTurnTrigger = trigger;
    ev._apeDashTargetX = wall.x;
    ev._apeDashTargetY = wall.y;
    ev._apeDashVX = vx;
    ev._apeDashVY = vy;
    ev._apeDashLineOriginX = ev._realX;
    ev._apeDashLineOriginY = ev._realY;
    ev._apeDashLineVX = vx;
    ev._apeDashLineVY = vy;
    snap(ev, 'DASH1');
    ev._apeState = S.dash;
    ev.setThrough(true);
    ev.setOpacity(255);
    clearApeBalloon(ev);
    forceFaceTowardPoint(ev, aimX, aimY, true);
    D.dashLast = { lockX: px, lockY: py, targetX: aimX, targetY: aimY, reason: `D1 OFFSET ${side > 0 ? '+' : '-'}${COMBO_OFFSET_TILES}` };
    playApeSe('SE_GiantApeDash', 85, 110, 0);
  }

  function beginComboVTurn(ev) {
    snap(ev, 'VTURN');
    // 1段目の終点をV字の頂点として、その場で2段目へ即切り替える。
    // 曲線旋回はしない。頂点到達時点のサヤカ位置を2段目の狙いとして固定する。
    ev._apeDashSecondLockX = $gamePlayer._realX;
    ev._apeDashSecondLockY = $gamePlayer._realY;
    ev._apeDashStage = 1.5;
    if (D.dashLast) D.dashLast.reason = 'V-TURN';
    startComboDash2(ev);
  }

  function startComboDash2(ev) {
    const lockX = ev._apeDashSecondLockX;
    const lockY = ev._apeDashSecondLockY;
    let dx = lockX - ev._realX;
    let dy = lockY - ev._realY;
    let d = Math.hypot(dx, dy);
    if (d <= 0.01) {
      if (killPlayer(ev, 'DASH2_POINT_BLANK')) return;
      if (charmActive()) {
        // 同位置では照準方向を定義できないため直前の突進方向を引き継ぐ。
        dx = Number(ev._apeDashVX || 0);
        dy = Number(ev._apeDashVY || 0);
        d = Math.hypot(dx, dy);
      }
      if (!charmActive() || d <= 0.01) {
        markSuccess(ev);
        return;
      }
    }
    const vx = dx / d;
    const vy = dy / d;
    const wall = findWallEdgeTarget(ev, vx, vy);
    if (!wall) { finishAttack(ev); return; }
    const wdx = wall.x - ev._realX;
    const wdy = wall.y - ev._realY;
    const wd = Math.hypot(wdx, wdy);
    ev._apeDashStage = 2;
    ev._apeDashTargetX = wall.x;
    ev._apeDashTargetY = wall.y;
    ev._apeDashVX = wdx / Math.max(0.001, wd);
    ev._apeDashVY = wdy / Math.max(0.001, wd);
    ev._apeDashLineOriginX = ev._realX;
    ev._apeDashLineOriginY = ev._realY;
    ev._apeDashLineVX = ev._apeDashVX;
    ev._apeDashLineVY = ev._apeDashVY;
    snap(ev, 'DASH2');
    ev._apeState = S.dash;
    clearApeBalloon(ev);
    // 2突進目は「ロックしたサヤカ位置」ではなく、実際に走る壁TARGET方向へ向ける。
    // これで下へ突進しているのに左を向く等の不一致を防ぐ。
    forceFaceTowardPoint(ev, wall.x, wall.y, true);
    if (D.dashLast) {
      D.dashLast.lockX = lockX;
      D.dashLast.lockY = lockY;
      D.dashLast.targetX = wall.x;
      D.dashLast.targetY = wall.y;
      D.dashLast.reason = 'D2 LOCK';
    }
    playApeSe('SE_GiantApeDash', 85, 110, 0);
  }

  function startDash(ev) {
    const lockX = $gamePlayer._realX;
    const lockY = $gamePlayer._realY;
    const dx = lockX - ev._realX;
    const dy = lockY - ev._realY;
    const d = Math.hypot(dx, dy);
    if (d <= 0.01) {
      finishAttack(ev);
      return;
    }
    const vx = dx / d;
    const vy = dy / d;
    const target = findWallEdgeTarget(ev, vx, vy);
    if (!target) {
      finishAttack(ev);
      return;
    }
    const edx = target.x - ev._realX;
    const edy = target.y - ev._realY;
    const endDist = Math.hypot(edx, edy);
    if (endDist <= 0.01) {
      finishAttack(ev);
      return;
    }
    ev._apeDashStage = 0;
    ev._apeDashTravel = 0;
    ev._apeAttackKind = null;
    ev._apeDashTargetX = target.x;
    ev._apeDashTargetY = target.y;
    ev._apeDashVX = edx / endDist;
    ev._apeDashVY = edy / endDist;
    ev._apeDashLineOriginX = ev._realX;
    ev._apeDashLineOriginY = ev._realY;
    ev._apeDashLineVX = ev._apeDashVX;
    ev._apeDashLineVY = ev._apeDashVY;
    ev._apeState = S.dash;
    ev.setThrough(true);
    ev.setOpacity(255);
    clearApeBalloon(ev);
    forceFaceTowardPoint(ev, target.x, target.y, true);
    D.dashLast = { lockX, lockY, targetX: target.x, targetY: target.y, reason: '-' };
    playApeSe('SE_GiantApeDash', 85, 110, 0);
  }

  function dashHitsPlayer(ev) {
    return playerDistance(ev) <= 0.60;
  }

  function onStandardWallImpact(ev) {
    // 1～3個目の壁衝突演出を共通化。
    // 壁TARGETへ当たった直後、突進方向は維持したまま約0.5マス反動で内側へ戻る。
    // 反動が終わった瞬間だけ内側を向き、残り時間を静止してから通常追跡へ戻す。
    const rvx = Number(ev._apeDashVX || 0);
    const rvy = Number(ev._apeDashVY || 0);
    const rd = Math.hypot(rvx, rvy) || 1.0;
    const recoilPerFrame = ST1_WALL_RECOIL_DISTANCE / ST1_WALL_RECOIL_FRAMES;

    ev._apeWallRecoilFrames = ST1_WALL_RECOIL_FRAMES;
    ev._apeWallRecoilStepX = -(rvx / rd) * recoilPerFrame;
    ev._apeWallRecoilStepY = -(rvy / rd) * recoilPerFrame;
    ev._apeWallRecoverPause = 0;

    if (D.dashLast) D.dashLast.reason = 'WALL_IMPACT';
    playApeSe('SE_GiantApeImpact', 65, 90, 0);

    // 4個目ピンボールと同じ系統の短い衝撃。
    // ただし連続衝突ではないので、1回だけ発生する。
    $gameScreen.startShake(5, 4, 10);
  }

  function updateDash(ev) {
    const tx = ev._apeDashTargetX;
    const ty = ev._apeDashTargetY;
    const remain = dist(tx, ty, ev._realX, ev._realY);

    // 複合攻撃1段目は、壁まで走り切らず狙い位置を少し通過した地点でV字に切り替える。
    if (ev._apeDashStage === 1 && ev._apeDashTravel >= ev._apeDashTurnTrigger) {
      beginComboVTurn(ev);
      return;
    }

    if (remain <= apeProfile().DASH_SPEED) {
      // 最終1ステップでも柱判定を先に行う。
      // 柱が壁際にある場合、ここを飛ばすと「見た目では当たっているのにカウントされない」状態になる。
      if (checkStage1PillarHit(ev, tx, ty)) return;
      ev._realX = tx;
      ev._realY = ty;
      ev._x = tx;
      ev._y = ty;
      if (ev._apeDashStage === 1) {
        beginComboVTurn(ev);
      } else if (ev._apeDashStage === 2) {
        // 2段目も1・2個目と同じ壁衝突演出を使用。
        // 3個目で成功していた「TARGET到達→その場で終了」の挙動は維持する。
        if (dashHitsPlayer(ev)) {
          if (!killPlayer(ev, 'DASH2_HIT')) {
            // テスト無敵中は死亡だけを無効化し、通常の壁到達・成功処理へ進める。
            onStandardWallImpact(ev);
            markSuccess(ev);
          }
        } else {
          onStandardWallImpact(ev);
          markSuccess(ev);
        }
      } else {
        // 1・2個目も3個目と同じく、壁際TARGETでそのまま停止して攻撃終了。
        // 旧処理のdashStun→recover（1マス戻る）を通さないため、
        // 壁衝突後の座標ズレ／左右壁からの見た目のはみ出しを防ぐ。
        onStandardWallImpact(ev);
        finishAttack(ev);
      }
      return;
    }
    const nextX = ev._realX + ev._apeDashVX * apeProfile().DASH_SPEED;
    const nextY = ev._realY + ev._apeDashVY * apeProfile().DASH_SPEED;
    if (checkStage1PillarHit(ev, nextX, nextY)) return;
    ev._realX = nextX;
    ev._realY = nextY;
    ev._x = ev._realX;
    ev._y = ev._realY;
    ev._apeDashTravel += apeProfile().DASH_SPEED;

    if (dashHitsPlayer(ev)) {
      killPlayer(ev, ev._apeDashStage === 2 ? 'DASH2_HIT' : 'DASH1_HIT');
    }
  }

  function beginDashStun(ev) {
    ev._apeState = S.dashStun;
    ev._apeTimer = DASH_STUN_FRAMES;
    ev.setThrough(false);
    ev.setDirectionFix(true);
    ev.setOpacity(255);
    playApeSe('SE_GiantApeImpact', 90, 100, 0);
    $gameScreen.startShake(5, 5, 20);
  }

  function beginRecover(ev) {
    const dirs = [2, 4, 6, 8];
    let best = null;
    for (const dir of dirs) {
      const x2 = $gameMap.roundXWithDirection(ev.x, dir);
      const y2 = $gameMap.roundYWithDirection(ev.y, dir);
      if (!$gameMap.isValid(x2, y2)) continue;
      if (!isArenaFloorRegion($gameMap.regionId(x2, y2))) continue;
      if (!ev.canPass(ev.x, ev.y, dir)) continue;
      const pd = dist($gamePlayer.x, $gamePlayer.y, x2, y2);
      if (!best || pd < best.pd) best = { dir, pd };
    }
    if (!best) {
      finishAttack(ev);
      return;
    }
    ev._apeState = S.recover;
    ev.setThrough(false);
    ev.setDirectionFix(false);
    ev.moveStraight(best.dir);
  }

  function faceTowardPoint(ev, tx, ty) {
    const dx = tx - ev._realX;
    const dy = ty - ev._realY;
    if (Math.abs(dx) >= Math.abs(dy)) ev.setDirection(dx >= 0 ? 6 : 4);
    else ev.setDirection(dy >= 0 ? 2 : 8);
  }

  function clearApeBalloon(ev) {
    if (!ev) return;

    // 攻撃移動開始と同時に、表示中／予約中のバルーンを終了。
    if (ev.endBalloon) ev.endBalloon();
    if (ev._balloonId != null) ev._balloonId = 0;
    if (ev._balloonPlaying != null) ev._balloonPlaying = false;
  }

  function forceFaceTowardPoint(ev, tx, ty, keepLocked = true) {
    // 突進中はdirectionFix=trueなので、そのままsetDirectionすると向きが変わらない。
    // 一度だけ方向固定を解除して実際の進行方向へ向け、直後に再固定する。
    const wasFixed = ev.isDirectionFixed ? ev.isDirectionFixed() : false;
    ev.setDirectionFix(false);
    faceTowardPoint(ev, tx, ty);
    ev.setDirectionFix(keepLocked ? true : wasFixed);
  }

  function beginJumpTakeoff(ev) {
    ev._apeState = S.jumpTakeoff;
    ev._apeTimer = JUMP_TAKEOFF_FRAMES;
    ev._apeJumpStartX = ev._realX;
    ev._apeJumpStartY = ev._realY;

    // 離陸中に狙うのは「ジャンプ開始時」のサヤカ位置。
    // ここを追尾にすると本体が空中で不自然に曲がるため、離陸軌道は一度ロックする。
    ev._apeTakeoffLockX = $gamePlayer._realX;
    ev._apeTakeoffLockY = $gamePlayer._realY;
    ev._apeJumpTargetX = ev._apeTakeoffLockX;
    ev._apeJumpTargetY = ev._apeTakeoffLockY;
    ev._apeJumpShadowX = ev._realX;
    ev._apeJumpShadowY = ev._realY;
    ev._apeJumpShadowScale = 1.0;
    ev._apeJumpShadowVisible = true;
    ev._apeTakeoffLiftPx = 0;

    faceTowardPoint(ev, ev._apeTakeoffLockX, ev._apeTakeoffLockY);

    // 画面座標を基準にする。Sprite_Characterは足元基準(anchor.y=1)。
    // カメラ追従が起きても、毎フレーム必要なliftを再計算して必ず画面外へ抜ける。
    ev._apeTakeoffStartScreenY = ev.screenY();
    ev._apeTakeoffDesiredScreenY = ev._apeTakeoffStartScreenY;
    ev._apeTakeoffTargetLiftPx = Math.max(0, ev._apeTakeoffStartScreenY + JUMP_EXIT_MARGIN_PX);
    ev.setThrough(true);
    ev.setDirectionFix(true);
    ev.setOpacity(255);
    playApeSe('SE_GiantApeJump', 85, 90, 0);
  }

  function updateJumpTakeoff(ev) {
    const elapsed = JUMP_TAKEOFF_FRAMES - ev._apeTimer;
    const t = Math.max(0, Math.min(1, elapsed / JUMP_TAKEOFF_FRAMES));

    // 本体はサヤカのジャンプ開始時位置へ向かって斜めに飛ぶ。
    // 水平方向は滑らかに加速→減速させ、空中での方向転換はしない。
    const travelT = t * t * (3 - 2 * t);
    const sx = Number(ev._apeJumpStartX ?? ev._realX);
    const sy = Number(ev._apeJumpStartY ?? ev._realY);
    const lx = Number(ev._apeTakeoffLockX ?? sx);
    const ly = Number(ev._apeTakeoffLockY ?? sy);
    ev._realX = sx + (lx - sx) * travelT;
    ev._realY = sy + (ly - sy) * travelT;
    ev._x = ev._realX;
    ev._y = ev._realY;

    // 地面の影も大猿の地面投影位置についていく。高度が上がるほど縮小する。
    ev._apeJumpShadowX = ev._realX;
    ev._apeJumpShadowY = ev._realY;

    // 上方向の見た目は画面座標で制御。固定pxではなく、現在位置とカメラ移動を含めて
    // 「画面上端の外」までに必要な量を毎フレーム算出する。
    const riseT = 1 - Math.pow(1 - t, 2.2);
    const startScreenY = Number(ev._apeTakeoffStartScreenY ?? ev.screenY());
    const endScreenY = -JUMP_EXIT_MARGIN_PX;
    const desiredScreenY = startScreenY + (endScreenY - startScreenY) * riseT;
    ev._apeTakeoffDesiredScreenY = desiredScreenY;
    const currentBaseScreenY = ev.screenY();
    const targetLift = Math.max(0, currentBaseScreenY - desiredScreenY);
    ev._apeTakeoffTargetLiftPx = targetLift;
    ev._apeTakeoffLiftPx = targetLift;

    ev._apeJumpShadowScale = 1.0 - 0.72 * riseT;

    if (checkApeBodyContactDeath(ev, 'JUMP_BODY_CONTACT')) return;

    // 消失は画面外へ抜ける直前だけ。途中で透明化して「パッと消える」見え方を避ける。
    if (t < 0.92) {
      ev.setOpacity(255);
    } else {
      const fadeT = Math.min(1, (t - 0.92) / 0.08);
      ev.setOpacity(Math.round(255 * (1 - fadeT)));
    }

    ev._apeTimer--;
    if (ev._apeTimer <= 0) {
      // 本体はロックしたサヤカ位置の地面投影点まで移動済み。
      // ここから先は現在のサヤカを影だけが追跡する。
      ev._realX = lx;
      ev._realY = ly;
      ev._x = lx;
      ev._y = ly;
      ev._apeJumpShadowX = lx;
      ev._apeJumpShadowY = ly;
      ev._apeTakeoffDesiredScreenY = -JUMP_EXIT_MARGIN_PX;
      ev._apeTakeoffTargetLiftPx = Math.max(0, ev.screenY() + JUMP_EXIT_MARGIN_PX);
      ev._apeTakeoffLiftPx = ev._apeTakeoffTargetLiftPx;
      ev.setOpacity(0);
      beginJumpApproach(ev);
    }
  }

  function beginJumpApproach(ev) {
    ev._apeState = S.jumpApproach;
    ev._apeTimer = JUMP_APPROACH_FRAMES;
    ev._apeJumpStartX = ev._realX;
    ev._apeJumpStartY = ev._realY;
    ev._apeJumpTargetX = $gamePlayer._realX;
    ev._apeJumpTargetY = $gamePlayer._realY;
    // 本体が画面外へ抜けた後は、離陸地点の影を一度完全に消す。
    // V17の斜め離陸は維持しつつ、影だけをここでリセットする。
    ev._apeJumpShadowX = null;
    ev._apeJumpShadowY = null;
    ev._apeJumpShadowScale = 0.0;
    ev._apeJumpShadowVisible = false;
    ev._apeTakeoffDesiredScreenY = -JUMP_EXIT_MARGIN_PX;
    ev._apeTakeoffTargetLiftPx = Math.max(0, ev.screenY() + JUMP_EXIT_MARGIN_PX);
    ev._apeTakeoffLiftPx = ev._apeTakeoffTargetLiftPx;
    ev.setThrough(true);
    ev.setDirectionFix(true);
    ev.setOpacity(0);
  }

  function updateJumpApproach(ev) {
    // 本体が画面外を移動している想定の区間。
    // ここでは影を出さず、離陸地点から直角に曲がる見え方を防ぐ。
    ev._apeJumpTargetX = $gamePlayer._realX;
    ev._apeJumpTargetY = $gamePlayer._realY;
    ev._apeJumpShadowVisible = false;
    ev._apeJumpShadowX = null;
    ev._apeJumpShadowY = null;
    ev._apeTimer--;
    if (ev._apeTimer <= 0) beginJumpTrack(ev);
  }

  function beginJumpTrack(ev) {
    ev._apeState = S.jumpTrack;
    ev._apeTimer = JUMP_TRACK_FRAMES;
    ev._apeJumpTargetX = $gamePlayer._realX;
    ev._apeJumpTargetY = $gamePlayer._realY;
    ev._apeJumpShadowX = ev._apeJumpTargetX;
    ev._apeJumpShadowY = ev._apeJumpTargetY;
    ev._apeJumpShadowScale = 0.35;
    ev._apeJumpShadowVisible = true;
  }

  function beginJumpEvade(ev) {
    ev._apeState = S.jumpEvade;
    ev._apeTimer = JUMP_EVADE_FRAMES;
    ev._apeJumpTargetX = $gamePlayer._realX;
    ev._apeJumpTargetY = $gamePlayer._realY;
    ev._apeJumpShadowX = ev._apeJumpTargetX;
    ev._apeJumpShadowY = ev._apeJumpTargetY;
    ev._apeJumpShadowScale = 0.60;
  }

  function beginComboPause(ev) {
    D.comboStopRun = 0;
    D.comboMaxStopRun = 0;
    ev._apeState = S.comboPause;
    ev._apeTimer = COMBO_LANDING_STOP_FRAMES;
    $gamePlayer._apeStunFrames = COMBO_LANDING_STOP_FRAMES + COMBO_APPROACH_FRAMES;
    ev.setThrough(true);
    ev.setDirectionFix(true);
    if (COMBO_LANDING_STOP_FRAMES <= 0) beginComboApproach(ev);
  }

  function beginComboApproach(ev) {
    ev._apeState = S.comboApproach;
    snap(ev, 'LAND');
    ev._apeTimer = COMBO_APPROACH_FRAMES;
    ev._apeComboApproachStartX = ev._realX;
    ev._apeComboApproachStartY = ev._realY;
    const dx = $gamePlayer._realX - ev._realX;
    const dy = $gamePlayer._realY - ev._realY;
    const d = Math.hypot(dx, dy);
    const step = Math.min(COMBO_APPROACH_TILES, Math.max(0, d - 0.35));
    if (d > 0.001) {
      ev._apeComboApproachTargetX = ev._realX + dx / d * step;
      ev._apeComboApproachTargetY = ev._realY + dy / d * step;
    } else {
      ev._apeComboApproachTargetX = ev._realX;
      ev._apeComboApproachTargetY = ev._realY;
    }
  }

  function updateComboApproach(ev) {
    const elapsed = COMBO_APPROACH_FRAMES - ev._apeTimer;
    const t = Math.max(0, Math.min(1, elapsed / COMBO_APPROACH_FRAMES));
    ev._realX = ev._apeComboApproachStartX + (ev._apeComboApproachTargetX - ev._apeComboApproachStartX) * t;
    ev._realY = ev._apeComboApproachStartY + (ev._apeComboApproachTargetY - ev._apeComboApproachStartY) * t;
    ev._x = ev._realX;
    ev._y = ev._realY;
    faceTowardPoint(ev, $gamePlayer._realX, $gamePlayer._realY);
    ev._apeTimer--;
    if (ev._apeTimer <= 0) beginComboTelegraph(ev);
  }

  function beginComboTelegraph(ev) {
    ev._apeState = S.comboTelegraph;
    snap(ev, 'APPROACH');
    ev._apeTimer = COMBO_TELEGRAPH_FRAMES;
    $gamePlayer._apeStunFrames = 0;
    ev.setDirectionFix(false);
    $gameTemp.requestBalloon(ev, 1);
    playApeSe('SE_Exclamation', 70, 120, 0);
  }

  function landJump(ev) {
    ev._apeJumpShadowVisible = false;
    ev._apeTakeoffLiftPx = 0;
    ev._x = ev._apeJumpTargetX;
    ev._y = ev._apeJumpTargetY;
    ev._realX = ev._apeJumpTargetX;
    ev._realY = ev._apeJumpTargetY;
    ev.setThrough(true);
    ev.setDirectionFix(true);
    ev.setOpacity(255);

    // 着地時は影の半径ではなく、表示されている大猿本体（96x96相当）への
    // 接触だけを死亡判定にする。影そのものには死亡判定を持たせない。
    // 致死時はkillPlayer側で専用の「ドスーン＋グチャ」を同期させるため、
    // 通常着地SEを先に重ねない。
    if (apeBodyTouchesPlayer(ev)) {
      if (killPlayer(ev, 'JUMP_LAND_BODY_CONTACT')) return;
    }

    // 非致死着地だけ従来の着地演出。
    playApeSe('SE_GiantApeImpact', 100, 85, 0);
    $gameScreen.startShake(8, 6, 28);

    const attackKind = ev._apeAttackKind || chooseAttack(ev);

    if (attackKind === 'jumpCombo') {
      beginComboPause(ev);
      return;
    }

    if (attackKind === 'pinball') {
      // Mode4では着地後すぐに回転ピンボール攻撃へ移行。
      // ジャンプ着地による長いサヤカ硬直は付けず、次の連続突進を避けるゲームにする。
      $gamePlayer._apeStunFrames = 0;
      beginPinballTelegraph(ev);
      return;
    }

    $gamePlayer._apeStunFrames = PLAYER_STUN_FRAMES;
    ev._apeState = S.jumpLandStun;
    ev._apeTimer = APE_LAND_STUN_FRAMES;
  }

  function beginJumpHunt(ev) {
    ev._apeState = S.jumpHunt;
    ev.setThrough(true);
    ev.setDirectionFix(false);
  }

  function updateJumpHunt(ev) {
    if (($gamePlayer._apeStunFrames || 0) <= 0) {
      finishAttack(ev);
      return;
    }

    const dx = $gamePlayer._realX - ev._realX;
    const dy = $gamePlayer._realY - ev._realY;
    const d = Math.hypot(dx, dy);
    if (d <= CAPTURE_DISTANCE) {
      if (killPlayer(ev, 'JUMP_CAPTURE')) return;
    }
    if (d <= 0.001) return;

    const step = Math.min(apeProfile().JUMP_HUNT_SPEED_PER_FRAME, d);
    const nx = ev._realX + dx / d * step;
    const ny = ev._realY + dy / d * step;

    // ジャンプ着地後の短い追跡はRegion1内だけに制限。
    const tx = Math.round(nx);
    const ty = Math.round(ny);
    if ($gameMap.isValid(tx, ty) && isArenaFloorRegion($gameMap.regionId(tx, ty))) {
      ev._realX = nx;
      ev._realY = ny;
      ev._x = nx;
      ev._y = ny;
    }
  }

  function finishAttack(ev) {
    ev._apeState = S.idle;
    ev._apeTimer = 0;
    ev._apeChaseAge = 0;
    ev._apeChaseStepTimer = 0;
    ev._apeAttackAimTimer = 0;
    ev._apeAttackAimTotal = 0;
    ev._apeJumpShadowVisible = false;
    ev._apeJumpShadowScale = 1.0;
    ev._apeDashLineOriginX = null;
    ev._apeDashLineOriginY = null;
    ev._apeDashLineVX = null;
    ev._apeDashLineVY = null;
    ev._apeAttackKind = null;
    ev._apeSwordWindowActive = false;
    ev._apeSwordPickupStarted = false;

    if ($gameSwitches) {
      $gameSwitches.setValue(ST1_SWORD_AVAILABLE_SWITCH_ID, false);
    }

    restoreFlags(ev);

    if ($gameMap && $gameMap.mapId() === ST1_MAP_ID) {
      // 本番Map119では壁衝突TARGETの連続座標をそのまま保持する。
      // Region2上で技が終わった場合だけ、通常追跡で床へ戻るまでRegion2移動を許可。
      const r = stage1ChasePointRegion(ev._realX, ev._realY);
      ev._apeChaseRecoverFromEdge = (r === REGION_EDGE);

      ev._x = ev._realX;
      ev._y = ev._realY;
    } else {
      // テストMapは従来通り整数マスへ戻す。
      ev._x = Math.round(ev._realX);
      ev._y = Math.round(ev._realY);
      ev._realX = ev._x;
      ev._realY = ev._y;
      ev._apeChaseRecoverFromEdge = false;
    }
  }

  function apeBodyTouchesPlayer(ev) {
    if (!ev || !$gamePlayer) return false;

    // 大猿96x96（2x2タイル）の見た目に合わせた接触判定。
    // イベント座標は足元基準なので、上方向を広めに取る。
    const dx = Math.abs($gamePlayer._realX - ev._realX);
    const dy = $gamePlayer._realY - ev._realY;
    return dx <= 0.90 && dy >= -1.55 && dy <= 0.45;
  }

  function jumpTakeoffBodyStillGrounded(ev) {
    if (!ev || !$gameMap) return false;

    // 「ジャンプ開始直後」の定義：見た目上の本体が地面から1タイル分
    // （通常48px）浮き切るまで。時間ではなく実際の描画上昇量で判定する。
    // 1タイル以上浮いた後は、地面上の内部座標がサヤカと重なっても死亡させない。
    const clearLiftPx = Math.max(1, Number($gameMap.tileHeight() || 48));
    return Number(ev._apeTakeoffLiftPx || 0) < clearLiftPx;
  }

  function apeStateHasLethalBodyContact(ev) {
    if (!ev) return false;
    const s = ev._apeState;

    // 通常追跡中は、減速・狙い・壁反動中を含めて大猿本体への接触が致死。
    if (s === S.chase) return true;

    // 実際に身体が突進している区間。
    if (s === S.dash || s === S.pinballDash) return true;

    // ジャンプ離陸直後：まだ本体が地面から1タイル以上離れていない間だけ致死。
    // 頭上へ抜けた後（jumpApproach / jumpTrack / jumpEvade）は影しかないため非致死。
    if (s === S.jumpTakeoff) return jumpTakeoffBodyStillGrounded(ev);

    // 着地そのものの接触死は landJump() で1回だけ判定する。
    // 3個目の comboPause / comboApproach / comboTelegraph は、
    // サヤカを一時拘束したうえで大猿が接近する演出なので、本体接触死を付けると回避不能になる。
    // 4個目の pinballTelegraph 等も、着地後の予備動作中は接触死を付けない。
    // 実際の攻撃移動（dash / pinballDash）に入ったら再び致死判定になる。

    return false;
  }

  function checkApeBodyContactDeath(ev, reason = 'APE_BODY_CONTACT') {
    if (!apeStateHasLethalBodyContact(ev)) return false;
    if (!apeBodyTouchesPlayer(ev)) return false;
    return !!killPlayer(ev, reason);
  }

  function classifyStage1DeathKind(ev, reason) {
    if (reason === 'JUMP_LAND_BODY_CONTACT') return 'jump';

    const s = ev ? ev._apeState : null;
    if (
      s === S.dash ||
      s === S.pinballDash ||
      reason === 'DASH1_HIT' ||
      reason === 'DASH2_HIT' ||
      reason === 'DASH2_POINT_BLANK' ||
      reason === 'PINBALL_HIT'
    ) {
      return 'runover';
    }

    // 通常追跡・ジャンプ離陸直後・着地後の捕獲などは
    // 「捕まって踏み潰される」側へ統一。
    return 'stomp';
  }

  function setupStage1DeathRunout(ev) {
    D.deathRunDone = false;
    D.deathRunDoneFrame = null;
    D.deathRunWallImpactPlayed = false;
    D.deathRunHitStopFrames = 0;
    D.deathRunBoostFrames = 0;

    let tx = null;
    let ty = null;
    let vx = 0;
    let vy = 0;
    let speed = apeProfile().DASH_SPEED;

    if (ev && ev._apeState === S.pinballDash) {
      tx = Number(ev._apePinballTargetX);
      ty = Number(ev._apePinballTargetY);
      vx = Number(ev._apePinballVX || 0);
      vy = Number(ev._apePinballVY || 0);
      speed = currentPinballSpeed(ev);
    } else if (ev) {
      tx = Number(ev._apeDashTargetX);
      ty = Number(ev._apeDashTargetY);
      vx = Number(ev._apeDashVX || 0);
      vy = Number(ev._apeDashVY || 0);
      speed = apeProfile().DASH_SPEED;
    }

    if (!Number.isFinite(tx) || !Number.isFinite(ty)) {
      const vd = Math.hypot(vx, vy);
      if (vd > 0.001 && ev) {
        vx /= vd;
        vy /= vd;
        tx = ev._realX + vx * 12;
        ty = ev._realY + vy * 12;
      } else if (ev) {
        tx = ev._realX;
        ty = ev._realY;
      }
    }

    if (ev) {
      const dx = tx - ev._realX;
      const dy = ty - ev._realY;
      const d = Math.hypot(dx, dy);
      if (d > 0.001) {
        vx = dx / d;
        vy = dy / d;
      }
    }

    D.deathRunTargetX = tx;
    D.deathRunTargetY = ty;
    D.deathRunVX = vx;
    D.deathRunVY = vy;
    D.deathRunSpeed = Math.max(0.01, Number(speed || apeProfile().DASH_SPEED));
  }

  function stage1DeathImpactFlash(alpha = 200, duration = 8) {
    if (!$gameScreen) return;
    $gameScreen.startFlash([255, 0, 0, alpha], duration);
  }

  function stage1DeathTint(level, duration = 3) {
    if (!$gameScreen) return;

    // 歩行接触死では「赤の濃さ＝踏み潰されて状態が悪化していく抽象表現」。
    // 1発ごとに段階的に濃くする。
    const stompTones = [
      [130, -58, -58, 0],
      [220, -160, -160, 0],
      [255, -255, -255, 0]
    ];

    const idx = Math.max(0, Math.min(2, Number(level || 0)));
    $gameScreen.startTint(stompTones[idx], duration);
  }

  function stage1RunoverTint(progress, duration = 2) {
    if (!$gameScreen) return;

    const t = Math.max(0, Math.min(1, Number(progress || 0)));
    const lerp = (a, b) => Math.round(a + (b - a) * t);

    // 轢いた瞬間はやや薄めの赤から入り、時間経過で
    // 既存の轢殺赤 (180, -80, -80, 0) に徐々に近づける。
    const tone = [
      lerp(130, 210),
      lerp(-58, -93),
      lerp(-58, -93),
      0
    ];
    $gameScreen.startTint(tone, duration);
  }

  function stage1StompImpact(ev, index) {
    // 1発目＝強め、2発目＝少し弱め、3発目＝最大。
    const earthVol = ST1_DEATH_STOMP_EARTH_VOLUMES[index] || 90;
    playApeSe('SE_GiantApeCrushImpact', earthVol, 80, 0);

    // 「グチャ」は3発とも同じ強さで、毎回しっかり聞かせる。
    playApeSe('SE_GiantApeCrushDamage', ST1_DEATH_STOMP_DAMAGE_VOLUME, 72, 0);

    if ($gameScreen) {
      const power = ST1_DEATH_STOMP_SHAKE_POWERS[index] || 8;
      $gameScreen.startShake(power, 6, index === 2 ? 14 : 11);
    }

    // 赤色は既存死亡演出と同じ色調。衝撃フレームに同期。
    stage1DeathImpactFlash(index === 2 ? 215 : 190, index === 2 ? 9 : 7);
    stage1DeathTint(index, 3);

    // 踏み込みの着地ポーズ。
    if (ev && ev.setPattern) ev.setPattern(1);
  }

  function updateStage1DeathApe(ev) {
    if (!ev || !D.deathTransitionActive || D.deathTitleRequested) return;

    const f = D.deathTransitionFrames;

    if (D.deathKind === 'stomp') {
      ev.setThrough(true);
      ev.setDirectionFix(true);
      ev.setOpacity(255);

      // 通常の歩行アニメ更新に任せるとSEとの同期がズレるため、
      // 死亡演出中だけ歩行グラ3パターンを手動制御する。
      ev.setWalkAnime(false);
      ev.setStepAnime(false);

      for (let i = 0; i < ST1_DEATH_STOMP_WINDUP_FRAMES.length; i++) {
        if (f === ST1_DEATH_STOMP_WINDUP_FRAMES[i] && ev.setPattern) {
          // 左→右→左と踏み込む見え方。
          ev.setPattern(i % 2 === 0 ? 0 : 2);
        }
        if (f === ST1_DEATH_STOMP_IMPACT_FRAMES[i]) {
          stage1StompImpact(ev, i);
        }
      }
      return;
    }

    if (D.deathKind === 'jump') {
      // 着地位置でそのまま重量を見せる。landJump側のSE_GiantApeImpactが「ドスーン」。
      ev.setThrough(true);
      ev.setDirectionFix(true);
      ev.setOpacity(255);
      return;
    }

    if (D.deathKind === 'runover') {
      // 岩ゴロゴロ死亡と同じ思想：
      // サヤカ死亡後も攻撃側を止めず、死亡時点の進行方向で壁TARGETまで走り切る。
      ev.setThrough(true);
      ev.setDirectionFix(true);
      ev.setOpacity(255);

      // 轢殺の赤は接触時から最後まで固定。
      // 演出の主役は「7F停止 → 強い衝撃 → 加速して走り抜ける」に絞る。
      if (D.deathRunDone) return;

      // 接触直後は7Fしっかり止めて、見て分かる『重量が乗った瞬間』を作る。
      // その後は同じ壁TARGETへ加速して走り抜ける。
      if (D.deathRunHitStopFrames > 0) {
        D.deathRunHitStopFrames--;
        return;
      }

      const tx = Number(D.deathRunTargetX);
      const ty = Number(D.deathRunTargetY);
      const dx = tx - ev._realX;
      const dy = ty - ev._realY;
      const remain = Math.hypot(dx, dy);
      let speed = Math.max(0.01, Number(D.deathRunSpeed || apeProfile().DASH_SPEED));

      // ヒットストップ直後だけ少し加速して「止まった」のではなく
      // 「身体を轢いて勢いのまま抜けた」感へ戻す。
      if (D.deathRunBoostFrames > 0) {
        speed *= ST1_DEATH_RUNOVER_BOOST_RATE;
        D.deathRunBoostFrames--;
      }

      if (!Number.isFinite(remain) || remain <= speed) {
        if (Number.isFinite(tx) && Number.isFinite(ty)) {
          ev._realX = tx;
          ev._realY = ty;
          ev._x = tx;
          ev._y = ty;
        }
        D.deathRunDone = true;
        D.deathRunDoneFrame = f;

        if (!D.deathRunWallImpactPlayed) {
          D.deathRunWallImpactPlayed = true;

          // 岩ゴロゴロ死亡と同じく、死亡後も走り切った「終点」をもう一度強く見せる。
          playApeSe('SE_GiantApeImpact', 80, 86, 0);
          if ($gameScreen) $gameScreen.startShake(6, 5, 12);
          stage1DeathImpactFlash(145, 6);
          if ($gameScreen) $gameScreen.startTint([180, -80, -80, 0], 4);
        }
        return;
      }

      const vx = dx / remain;
      const vy = dy / remain;
      ev._realX += vx * speed;
      ev._realY += vy * speed;
      ev._x = ev._realX;
      ev._y = ev._realY;
      return;
    }
  }

  function stage1DeathReadyForFade() {
    const f = D.deathTransitionFrames;

    if (D.deathKind === 'stomp') {
      return f >= ST1_DEATH_STOMP_FADE_START;
    }

    if (D.deathKind === 'jump') {
      return f >= ST1_DEATH_JUMP_FADE_START;
    }

    // 轢殺だけは固定時間で暗転しない。
    // 大猿が死亡時の壁TARGETまで実際に走り切り、
    // 壁衝突を見せてから短く余韻を置いて暗転する。
    if (D.deathKind === 'runover') {
      return (
        D.deathRunDone &&
        Number.isFinite(D.deathRunDoneFrame) &&
        f >= D.deathRunDoneFrame + ST1_DEATH_RUNOVER_POST_WALL_HOLD
      );
    }

    return f >= ST1_DEATH_JUMP_FADE_START;
  }

  function charmContextActive() {
    return active() && $gameMap.mapId() === ST1_MAP_ID && stage1ApeAiEnabled();
  }

  function charmActive() {
    return charmRemaining > 0 && charmOwner === $gamePlayer && charmContextActive();
  }

  function clearCharm() {
    charmRemaining = 0;
    charmOwner = null;
    charmNoticeFrames = 0;
  }

  function tryProtectiveCharm() {
    if (!charmContextActive()) return false;
    if (charmActive()) return true;
    const item = $dataItems[CHARM_ITEM_ID];
    if (!item || !$gameParty.hasItem(item, false)) return false;
    $gameParty.loseItem(item, 1, false);
    charmOwner = $gamePlayer;
    charmRemaining = CHARM_FRAMES;
    charmNoticeFrames = CHARM_NOTICE_FRAMES;
    if (CHARM_SE && CHARM_SE_VOLUME > 0) {
      AudioManager.playSe({name: CHARM_SE, volume: CHARM_SE_VOLUME, pitch: 100, pan: 0});
    }
    if (CHARM_ANIMATION_ID > 0 && $dataAnimations[CHARM_ANIMATION_ID]) {
      $gameTemp.requestAnimation([$gamePlayer], CHARM_ANIMATION_ID);
    }
    return true;
  }

  function killPlayer(ev, reason) {
    // ST1テスト無敵：死亡判定だけを無効化し、攻撃進行自体は止めない。
    // Map119限定かつ初期値OFFなので、本番・他マップの挙動には影響しない。
    if (stage1TestInvincible()) return false;

    // 死亡は1回だけ受理する。タイトル遷移要求後も再発火させない。
    if (
      D.deathTransitionActive ||
      D.deathTitleRequested ||
      D.deathReport ||
      D.successReport
    ) return false;
    if (tryProtectiveCharm()) return false;
    D.lastDeath = reason;

    const isStage1Production =
      $gameMap &&
      $gameMap.mapId() === ST1_MAP_ID;

    if (isStage1Production) {
      D.deathTransitionActive = true;
      D.deathTransitionFrames = 0;
      D.deathTitleRequested = false;
      D.deathRetryPrepared = false;
      D.deathFadeStarted = false;
      D.deathFadeStartFrame = null;
      D.deathKind = classifyStage1DeathKind(ev, reason);
      D.deathRunTargetX = null;
      D.deathRunTargetY = null;
      D.deathRunVX = 0;
      D.deathRunVY = 0;
      D.deathRunSpeed = 0;
      D.deathRunDone = false;
      D.deathRunWallImpactPlayed = false;

      // V69: CheckpointSystem の通常リトライへ統一。
      // prepareTitleRetry() は復元時にマップインタプリタを破棄するため、
      // Event009 が先頭から再起動してサヤカの初期移動を二重実行してしまう。
      // Game Over 画面の「リトライ」は CheckpointSystem.retry() が直接
      // 最新チェックポイントを復元するため、ここで Title Retry を準備する必要はない。
      if (
        window.CheckpointSystem &&
        typeof window.CheckpointSystem.hasCheckpoint === 'function' &&
        typeof window.CheckpointSystem.checkpointId === 'function'
      ) {
        D.deathRetryPrepared =
          !!window.CheckpointSystem.hasCheckpoint() &&
          String(window.CheckpointSystem.checkpointId() || '') === ST1_RETRY_CHECKPOINT_ID;
      } else {
        console.warn('[ST3_ChargeEnemyMock] CheckpointSystem checkpoint API is unavailable.');
      }

      if (!D.deathRetryPrepared) {
        console.warn(
          `[ST3_ChargeEnemyMock] Arena retry checkpoint is not ready. ` +
          `Event 009 must save Checkpoint ID "${ST1_RETRY_CHECKPOINT_ID}" before the gate-opening sequence.`
        );
      }

      // 共通：死亡地点からサヤカを即消す。
      // 実物を直接描かず、全画面の赤・SE・揺れで圧死／轢死を表現する。
      $gamePlayer._apeStunFrames = 0;
      $gamePlayer.setThrough(true);
      $gamePlayer.setTransparent(true);

      if (ev) {
        ev._apeJumpShadowVisible = false;
      }

      if (D.deathKind === 'stomp') {
        // 接触直後は一瞬静かにして、1発目の踏み込みへ視線を集める。
        if (ev) {
          ev.setThrough(true);
          ev.setDirectionFix(true);
          ev.setWalkAnime(false);
          ev.setStepAnime(false);
          if (ev.setPattern) ev.setPattern(1);
        }
      } else if (D.deathKind === 'jump') {
        // 一撃圧死。低い重量音＋グチャ＋強い赤を完全同期。
        playApeSe('SE_GiantApeCrushImpact', 100, 76, 0);
        playApeSe('SE_GiantApeCrushDamage', 100, 70, 0);
        if ($gameScreen) $gameScreen.startShake(11, 7, 18);
        stage1DeathImpactFlash(235, 9);
        if ($gameScreen) $gameScreen.startTint([180, -80, -80, 0], 3);
      } else {
        // 突進／ピンボール：接触時だけグチャ＋赤。
        // 大猿はここで止めず、死亡時に既に決まっていた壁TARGETまで走り切る。
        setupStage1DeathRunout(ev);

        // 接触の瞬間：7Fの明確な停止中に重量音＋グチャ＋強い揺れ＋赤を重ねる。
        // その後は1.25倍で一気に走り抜けるため、前半と後半の差をはっきり見せる。
        playApeSe('SE_GiantApeCrushImpact', 88, 76, 0);
        playApeSe('SE_GiantApeCrushDamage', 100, 72, 0);

        if ($gameScreen) {
          $gameScreen.startShake(12, 8, 14);
        }
        stage1DeathImpactFlash(225, 10);
        if ($gameScreen) $gameScreen.startTint([180, -80, -80, 0], 3);

        D.deathRunHitStopFrames = ST1_DEATH_RUNOVER_HITSTOP_FRAMES;
        D.deathRunBoostFrames = ST1_DEATH_RUNOVER_BOOST_FRAMES;
      }

      return true;
    }

    // テストMapでは従来の死亡診断を残す。
    playApeSe('Damage2', 95, 90, 0);
    $gamePlayer._apeStunFrames = 0;
    D.deathReport = buildDeathReport(ev, reason);
    if (ev) {
      ev._apeJumpShadowVisible = false;
      ev.setOpacity(0);
    }
    return true;
  }

  const _Game_Player_canMove = Game_Player.prototype.canMove;
  Game_Player.prototype.canMove = function() {
    if (active() && (D.deathTransitionActive || D.deathTitleRequested || D.deathReport || D.successReport)) return false;
    if (active() && D.shieldThrowActive) return false;
    if (active() && !charmActive() && (this._apeStunFrames || 0) > 0) return false;
    return _Game_Player_canMove.call(this);
  };

  const _Game_Player_update = Game_Player.prototype.update;
  Game_Player.prototype.update = function(sceneActive) {
    _Game_Player_update.call(this, sceneActive);
    if (charmRemaining > 0 && !charmActive()) clearCharm();
    // 大猿がメッセージ待機中なら、ジャンプ等による硬直時間も保存する。
    // 停止中に硬直だけ切れると再開後の行動条件が変わるため。
    if (active() && !stage1ApeActionPaused() && (this._apeStunFrames || 0) > 0) {
      this._apeStunFrames--;
    }
  };

  const _Game_Event_setupPage = Game_Event.prototype.setupPage;
  Game_Event.prototype.setupPage = function() {
    _Game_Event_setupPage.call(this);
    if (!active() || this.eventId() !== EVENT_ID) return;

    if ($gameMap && $gameMap.mapId() === ST1_MAP_ID) {
      // 本番Map119では、#0039がONになるまではEvent009の入場演出だけに大猿を任せる。
      // ページ更新(#0038 ON等)だけでAIを初期化・追跡開始しない。
      if (!stage1ApeAiEnabled()) {
        this._apeStage1AiActive = false;
        return;
      }

      if (!this._apeStage1AiActive) {
        resetState(this);
        this._apeStage1AiActive = true;
      }
      return;
    }

    // テストMapは従来どおり。
    if (this._apeState == null) resetState(this);
  };

  const _Game_Player_triggerAction_ApeSword = Game_Player.prototype.triggerAction;
  Game_Player.prototype.triggerAction = function() {
    if (active() && Input.isTriggered('ok') && tryStage1SwordPickup()) {
      return true;
    }
    return _Game_Player_triggerAction_ApeSword.call(this);
  };

  const _Game_Player_canPass_ApeDown = Game_Player.prototype.canPass;
  Game_Player.prototype.canPass = function(x, y, d) {
    const result = _Game_Player_canPass_ApeDown.call(this, x, y, d);
    if (!result) return false;

    // PHASE30のダウン中だけ、倒れた大猿の実表示領域を壁として扱う。
    if (
      active() &&
      stage1SwordPickupReady() &&
      $gameMap &&
      $gameMap.mapId() === ST1_MAP_ID
    ) {
      const x2 = $gameMap.roundXWithDirection(x, d);
      const y2 = $gameMap.roundYWithDirection(y, d);
      if (stage1TileInsideApeVisual(x2, y2)) return false;
    }
    return true;
  };

  const _Game_Event_canPass = Game_Event.prototype.canPass;
  Game_Event.prototype.canPass = function(x, y, d) {
    const isApe = active() && this.eventId() === EVENT_ID;
    const productionAiOwnsMovement =
      !$gameMap ||
      $gameMap.mapId() !== ST1_MAP_ID ||
      (stage1ApeAiEnabled() && this._apeStage1AiActive);

    // 本番Map119で#0039 OFF中はEvent009の入場演出が移動の正本。
    // 過去に残った_apeState(idle等)があっても、Region制限を絶対に掛けない。
    if (isApe && productionAiOwnsMovement && this._apeState) {
      const state = this._apeState;
      if (state !== S.dash && state !== S.dashTurn && state !== S.pinballDash && state !== S.pinballWallPause && state !== S.pinballCenter && state !== S.pinballDown && state !== S.pinballTelegraph && state !== S.comboPause && state !== S.comboApproach && state !== S.comboTelegraph && state !== S.jumpTakeoff && state !== S.jumpApproach && state !== S.jumpTrack && state !== S.jumpEvade && state !== S.jumpLandStun && state !== S.jumpHunt) {
        const x2 = $gameMap.roundXWithDirection(x, d);
        const y2 = $gameMap.roundYWithDirection(y, d);
        if ((state === S.idle || state === S.chase || state === S.recover) && !isArenaFloorRegion($gameMap.regionId(x2, y2))) {
          return false;
        }
      }
    }
    return _Game_Event_canPass.call(this, x, y, d);
  };

  const _Game_Event_updateSelfMovement = Game_Event.prototype.updateSelfMovement;
  Game_Event.prototype.updateSelfMovement = function() {
    const isApe = active() && this.eventId() === EVENT_ID;
    const productionAiOwnsMovement =
      !$gameMap ||
      $gameMap.mapId() !== ST1_MAP_ID ||
      (stage1ApeAiEnabled() && this._apeStage1AiActive);

    if (
      isApe &&
      productionAiOwnsMovement &&
      this._apeState &&
      this._apeState !== S.idle
    ) return;

    _Game_Event_updateSelfMovement.call(this);
  };

  // 標準の吹き出しは Game_Event とは別の Sprite_Balloon で進行する。
  // 攻撃停止中に大猿の「！」だけが消えてしまわないよう、同じ一時停止条件を使う。
  // _target は MZ標準 Sprite_Balloon.setup(targetSprite, balloonId) が保持する Sprite_Character。
  const _Sprite_Balloon_update_ApeMessagePause = Sprite_Balloon.prototype.update;
  Sprite_Balloon.prototype.update = function() {
    if (this._balloonId === 1 && stage1ApeActionPaused()) {
      const targetCharacter = this._target && this._target._character;
      const ape = $gameMap.event(EVENT_ID);
      if (ape && ape._apeStage1AiActive && targetCharacter === ape) {
        return; // _duration・frameIndex・表示位置をそのまま保持する。
      }
    }
    return _Sprite_Balloon_update_ApeMessagePause.apply(this, arguments);
  };

  const _Game_Event_update = Game_Event.prototype.update;
  Game_Event.prototype.update = function() {
    // 既存の攻撃処理より前、さらにMZ標準のイベント更新より前で停止する。
    // これにより連続座標、攻撃残り時間、予兆点滅、歩行モーション、
    // 通常追跡からの接触死亡判定がすべて同じフレームで止まる。
    // #0039 OFF中の入場／死亡演出は一時停止の対象外。
    if (
      this.eventId() === EVENT_ID &&
      this._apeStage1AiActive &&
      stage1ApeActionPaused()
    ) return;

    _Game_Event_update.call(this);

    if (active() && this.eventId() === ST1_ARMOR_EVENT_ID) updateStage1ArmorDropEvent(this);
    if (active() && this.eventId() === ST1_SHIELD_EVENT_ID) updateStage1ShieldThrowTest(this);
    if (!active() || this.eventId() !== EVENT_ID) return;

    // V56：死亡中は通常AIを止め、死亡専用モーションだけを更新する。
    // これにより通常追跡・攻撃判定の再発火は防ぎつつ、
    // 踏みモーション／轢殺の走り抜けだけ継続できる。
    if (D.deathTransitionActive) {
      updateStage1DeathApe(this);
      return;
    }
    if (
      D.deathTitleRequested ||
      D.deathReport ||
      D.successReport
    ) {
      return;
    }

    // 4個目取得後：#0041 ON + #0039 OFF は戦闘前シーンへの移行なので、
    // 通常の「#0039 OFF = AI停止」より先に処理する。
    if (stage1BattleTransitionActive()) {
      if ($gameScreen && $gameScreen.brightness() <= 0) {
        restoreStage1ApeForBattleScene(this);
      }
      return;
    }

    // 本番Map119では #0039 がONになるまでプラグインAIを完全停止。
    // Event009が大猿の入場移動ルートを実行している間は一切介入しない。
    if ($gameMap && $gameMap.mapId() === ST1_MAP_ID && !stage1ApeAiEnabled()) {
      this._apeStage1AiActive = false;
      // _apeStateは触らない。Event009の移動ルート・透明化・すり抜けをそのまま通す。
      return;
    }

    // #0039がOFF→ONになった瞬間にだけ、AI内部状態を初期化して開始。
    if ($gameMap && $gameMap.mapId() === ST1_MAP_ID) {
      if (!this._apeStage1AiActive) {
        resetState(this);
        this._apeStage1AiActive = true;
      }
    } else if (this._apeState == null) {
      resetState(this);
    }

    // 大猿の更新と同期。発動フレームは180Fのまま、次の更新から減算。
    if (charmActive()) {
      charmRemaining--;
      if (charmRemaining <= 0) {
        charmRemaining = 0;
        charmOwner = null;
      }
    }
    updateStage1PillarRearm(this);

    // 大猿本体への接触死。プレイヤー側から近づいたケースもここで拾う。
    if (checkApeBodyContactDeath(this)) return;

    // 複合攻撃中、方向入力を離していた連続時間を記録。攻略仮説『一度止まってVターンを見てから逃げる』の検証用。
    if (this._apeAttackKind === 'jumpCombo' && (this._apeState === S.comboTelegraph || this._apeState === S.dash)) {
      if ((Input.dir4 || 0) === 0) {
        D.comboStopRun++;
        D.comboMaxStopRun = Math.max(D.comboMaxStopRun, D.comboStopRun);
      } else {
        D.comboStopRun = 0;
      }
    }

    if (this._apeState === S.idle) {
      if (canDetect(this)) beginChase(this);
      return;
    }

    if (this._apeState === S.chase) {
      if ($gameMap && $gameMap.mapId() === ST1_MAP_ID) {
        // 本番：通常追跡と技サーチは完全に分離。
        // 通常時は画面内外に関係なく連続座標でサヤカへ接近し、
        // 技は追跡開始からの経過時間だけで発動する。
        if (!stage1NormalChasePaused()) {
          // 壁衝突直後：突進方向のまま内側へズズッと反動。
          // 反動中は通常追跡も技タイマーも進めない。
          if (stage1UpdateWallRecoil(this)) return;

          // 反動後：内側を向いたまま、合計0.5秒の残り時間だけ静止。
          if (this._apeWallRecoverPause > 0) {
            this._apeWallRecoverPause--;
            return;
          }

          // 反動後もRegion2に残っていた場合だけ安全復帰。
          if (this._apeChaseRecoverFromEdge) {
            stage1RecoverFromWall(this);
            return;
          }

          // 技前の「狙いを定める間」。
          // 即座に技へ切り替えず、サヤカを向きながら追跡速度を滑らかに落とす。
          if (this._apeAttackAimTimer > 0) {
            const total = Math.max(1, this._apeAttackAimTotal);
            const elapsed = Math.max(0, total - this._apeAttackAimTimer);
            const decelFrames = Math.min(total, ST1_ATTACK_DECEL_FRAMES);

            // 溜めの最初だけ0.12秒前後かけて減速。
            // その後は完全停止してサヤカへ向き、残りの溜め時間を使う。
            faceTowardPoint(this, $gamePlayer._realX, $gamePlayer._realY);
            if (elapsed < decelFrames) {
              const speedScale = Math.max(0, 1 - ((elapsed + 1) / decelFrames));
              if (speedScale > 0.001) {
                stage1ContinuousChase(this, speedScale);
                if (checkApeBodyContactDeath(this, 'CHASE_BODY_CONTACT')) return;
              }
            }

            this._apeAttackAimTimer--;
            if (this._apeAttackAimTimer <= 0) beginAttack(this);
            return;
          }

          stage1ContinuousChase(this);
          if (checkApeBodyContactDeath(this, 'CHASE_BODY_CONTACT')) return;
          this._apeChaseAge++;

          if (this._apeChaseAge >= stage1ChaseTimeFrames()) {
            const aimFrames = stage1AttackAimFrames();
            if (aimFrames <= 0) {
              beginAttack(this);
            } else {
              this._apeAttackAimTotal = aimFrames;
              this._apeAttackAimTimer = aimFrames;
              faceTowardPoint(this, $gamePlayer._realX, $gamePlayer._realY);
            }
          }
        }
      } else {
        // テストMapは従来の1マス追跡を維持。
        this._apeChaseAge++;
        chaseStep(this);
        if (this._apeChaseAge >= ATTACK_DELAY_FRAMES) beginAttack(this);
      }
      return;
    }

    if (this._apeState === S.pinballTelegraph) {
      spinApe(this);
      this._apeTimer--;
      if (this._apeTimer <= 0) startPinballDash(this);
      return;
    }

    if (this._apeState === S.pinballDash) {
      updatePinballDash(this);
      return;
    }

    if (this._apeState === S.pinballWallPause) {
      spinApe(this);
      this._apeTimer--;
      if (this._apeTimer <= 0) startPinballDash(this);
      return;
    }

    if (this._apeState === S.pinballCenter) {
      updatePinballCenter(this);
      return;
    }

    if (this._apeState === S.pinballDown) {
      this._apePinballDownLean = Math.min(1, Number(this._apePinballDownLean || 0) + 0.10);

      // 剣取得イベント開始後は復帰タイマーを止める。
      if (this._apeSwordPickupStarted) return;

      this._apeTimer--;

      // 6秒（設定値）以内に剣を取れなかった場合は復帰。
      // PHASE30はそのままなので、再びジャンプ→回転ピンボールへ入る。
      if (this._apeTimer <= 0) {
        this._apeSwordWindowActive = false;
        this._apePinballDownLean = 0;

        if ($gameSwitches) {
          $gameSwitches.setValue(ST1_SWORD_AVAILABLE_SWITCH_ID, false);
        }

        finishAttack(this);
      }
      return;
    }

    if (this._apeState === S.dashTelegraph) {
      this._apeTimer--;
      const elapsed = DASH_TELEGRAPH_FRAMES - this._apeTimer;
      const interval = Math.max(3, Math.floor(14 - 11 * (elapsed / DASH_TELEGRAPH_FRAMES)));
      this.setOpacity(Math.floor(elapsed / interval) % 2 === 0 ? 255 : 120);
      if (this._apeTimer <= 0) startDash(this);
      return;
    }

    if (this._apeState === S.dash) {
      updateDash(this);
      return;
    }

    if (this._apeState === S.comboPause) {
      this._apeTimer--;
      if (this._apeTimer <= 0) beginComboApproach(this);
      return;
    }

    if (this._apeState === S.comboApproach) {
      updateComboApproach(this);
      return;
    }

    if (this._apeState === S.comboTelegraph) {
      faceTowardPoint(this, $gamePlayer._realX, $gamePlayer._realY);
      this._apeTimer--;
      if (this._apeTimer <= 0) startComboDash1(this);
      return;
    }

    if (this._apeState === S.dashStun) {
      this._apeTimer--;
      if (this._apeTimer <= 0) beginRecover(this);
      return;
    }

    if (this._apeState === S.recover) {
      if (!this.isMoving()) finishAttack(this);
      return;
    }

    if (this._apeState === S.jumpTakeoff) {
      updateJumpTakeoff(this);
      return;
    }

    if (this._apeState === S.jumpApproach) {
      updateJumpApproach(this);
      return;
    }

    if (this._apeState === S.jumpTrack) {
      const elapsed = JUMP_TRACK_FRAMES - this._apeTimer;
      const t = Math.max(0, Math.min(1, elapsed / JUMP_TRACK_FRAMES));
      this._apeJumpTargetX = $gamePlayer._realX;
      this._apeJumpTargetY = $gamePlayer._realY;
      this._apeJumpShadowX = this._apeJumpTargetX;
      this._apeJumpShadowY = this._apeJumpTargetY;
      // 頭上へ来た後、降下の気配として0.35 -> 0.60へ拡大。
      this._apeJumpShadowScale = 0.35 + 0.25 * t;
      this._apeTimer--;
      if (this._apeTimer <= 0) beginJumpEvade(this);
      return;
    }

    if (this._apeState === S.jumpEvade) {
      const elapsed = JUMP_EVADE_FRAMES - this._apeTimer;
      const t = Math.max(0, Math.min(1, elapsed / JUMP_EVADE_FRAMES));
      // ロック後は落下が迫るほど影を大きくする。0.60 -> 1.00。
      this._apeJumpShadowScale = 0.60 + 0.40 * t;
      this._apeTimer--;
      if (this._apeTimer <= 0) landJump(this);
      return;
    }

    if (this._apeState === S.jumpLandStun) {
      this._apeTimer--;
      if (this._apeTimer <= 0) beginJumpHunt(this);
      return;
    }

    if (this._apeState === S.jumpHunt) {
      updateJumpHunt(this);
    }
  };

  const _Game_Map_setup = Game_Map.prototype.setup;
  Game_Map.prototype.setup = function(mapId) {
    clearCharm();
    _Game_Map_setup.call(this, mapId);
    if (mapId === MAP_ID) {
      const ev = this.event(EVENT_ID);
      if (ev) resetState(ev);
      if ($gamePlayer) $gamePlayer._apeStunFrames = 0;
      D.lastDeath = '-';
      D.lastAttack = '-';
      D.dashLast = null;
      D.deathReport = null;
      D.successReport = null;
      D.trace = {};
      D.comboStopRun = 0;
      D.comboMaxStopRun = 0;
      D.shieldThrowActive = false;
      D.shieldThrowStatus = 'READY';
      syncStage1ArmorVisualFromProgress();
      if (mapId === ST1_MAP_ID) resetStage1ShieldTest(this.event(ST1_SHIELD_EVENT_ID));
    }
  };

  function debugText() {
    if (!active()) return '';
    const ev = enemy();
    const playerStun = $gamePlayer ? ($gamePlayer._apeStunFrames || 0) : 0;
    const lines = [
      'V68 RUNOVER RED FIXED',
      `ATTACK ${modeLabel()}`,
      `STATE  ${ev ? ev._apeState : '-'}`,
      `LAST   ${D.lastAttack}`,
      `DEATH  ${D.lastDeath}`,
      `PLAYER ${fmt($gamePlayer._realX)},${fmt($gamePlayer._realY)} STUN ${playerStun}F`,
      `CHASE ${$gameMap && $gameMap.mapId() === ST1_MAP_ID ? 'CONTINUOUS' : 'GRID'}  PLAYERBASE=${fmt(stage1PlayerBaseSpeedPerFrame() * 60)}  RATIO=${enemy() ? fmt(enemy()._apeChaseRatioCurrent || 0) : '-'}  CHASE=${enemy() ? fmt(stage1ChaseElapsedSeconds(enemy())) : '0.00'}/${fmt(stage1ChaseTimeFrames() / 60)}s  LEFT=${enemy() ? fmt(stage1ChaseRemainingSeconds(enemy())) : fmt(stage1ChaseTimeFrames() / 60)}s  AIM=${enemy() ? enemy()._apeAttackAimTimer : 0}F  RECOIL=${enemy() ? enemy()._apeWallRecoilFrames : 0}F  WAIT=${enemy() ? enemy()._apeWallRecoverPause : 0}F  EDGE-RECOVER=${enemy() && enemy()._apeChaseRecoverFromEdge ? 'ON' : 'OFF'}  BOUNCE=${enemy() ? Number(enemy()._apePinballBounce || 0) : 0}/${PINBALL_BOUNCE_COUNT}`, 
      `APE    ${ev ? `${fmt(ev._realX)},${fmt(ev._realY)}` : '-'}`,
      `DIST   ${ev ? fmt(playerDistance(ev)) : '-'}`,
      `JUMP   APP ${JUMP_APPROACH_FRAMES}F / TRACK ${JUMP_TRACK_FRAMES}F / EVADE ${JUMP_EVADE_FRAMES}F`,
      `LAND   P-STUN ${PLAYER_STUN_FRAMES}F / A-STUN ${APE_LAND_STUN_FRAMES}F`,
      `HUNT   ${fmt(apeProfile().JUMP_HUNT_SPEED_PER_FRAME * 60)} tile/s / CAP ${fmt(CAPTURE_DISTANCE)}`,
      `PINBALL SPD ${fmt(ev ? currentPinballSpeed(ev) : apeProfile().PINBALL_SPEED)}  BASE ${fmt(apeProfile().PINBALL_SPEED)} +${fmt(apeProfile().PINBALL_SPEED_GAIN_PER_WALL)}/WALL  WALL ${ev ? (ev._apePinballBounce || 0) : 0}/${PINBALL_BOUNCE_COUNT}  PAUSE ${ev ? currentPinballWallPauseFrames(ev) : PINBALL_WALL_PAUSE_START_FRAMES}F  WEAVE ±${fmt(PINBALL_WEAVE_AMPLITUDE)} x${PINBALL_WEAVE_CYCLES}`,
      `ST1 PHASE ${stage1Phase()}  PILLAR ${$gameVariables ? $gameVariables.value(ST1_PILLAR_HIT_VAR_ID) : 0}/3  ARMOR DROP ${$gameSwitches && $gameSwitches.value(ST1_ARMOR_DROP_SWITCH_ID) ? 'ON' : 'OFF'}  HIT-EVENTS ${ST1_PILLAR_EVENT_IDS.join(',')}`,
      `2DASH CLEAR ${$gameVariables ? $gameVariables.value(ST1_COMBO_SUCCESS_VAR_ID) : 0}/3  VAR #${String(ST1_COMBO_SUCCESS_VAR_ID).padStart(4, '0')}`,
      `SWORD WINDOW ${enemy() && enemy()._apeState === S.pinballDown ? Math.max(0, Number(enemy()._apeTimer || 0) / 60).toFixed(2) + 's' : ST1_SWORD_WINDOW_SECONDS.toFixed(2) + 's'}  ACTIVE=${enemy() && enemy()._apeSwordWindowActive ? 'ON' : 'OFF'}`,
      `SWORD SW #${String(ST1_SWORD_AVAILABLE_SWITCH_ID).padStart(4, '0')} ${$gameSwitches && $gameSwitches.value(ST1_SWORD_AVAILABLE_SWITCH_ID) ? 'ON' : 'OFF'}`,
      `SWORD VISUAL EVT=${ST1_SWORD_EVENT_ID} READY=${stage1SwordPickupReady() ? 'ON' : 'OFF'} ${D.swordPickupStatus || '-'}`,
      `APE VIS ${stage1ApeVisualBounds() ? `${Math.round(stage1ApeVisualBounds().left)},${Math.round(stage1ApeVisualBounds().top)}-${Math.round(stage1ApeVisualBounds().right)},${Math.round(stage1ApeVisualBounds().bottom)}` : '-'}`,
      `BATTLE TRANSITION ${stage1BattleTransitionActive() ? 'ON' : 'OFF'}  BRIGHT=${$gameScreen ? $gameScreen.brightness() : '-'}`,
      `PILLAR GAP ${enemy() ? fmt(stage1PillarCollisionGap(enemy()._realX, enemy()._realY)) : '-'}  APE HITBOX 2.0x2.0`,
      `SHIELD ${D.shieldThrowStatus || '-'}  R4=${ST1_SHIELD_REGION_ID}  EVT=${ST1_SHIELD_EVENT_ID}  TRIGGER=#${String(ST1_COMBO_SUCCESS_VAR_ID).padStart(4, '0')}>=3`
    ];
    if (ev && ev._apeJumpTargetX != null) {
      lines.push(`J-TGT  ${fmt(ev._apeJumpTargetX)},${fmt(ev._apeJumpTargetY)} SHADOW x${fmt(ev._apeJumpShadowScale)}`);
      lines.push(`TAKEOFF LOCK ${fmt(ev._apeTakeoffLockX)},${fmt(ev._apeTakeoffLockY)}`);
      lines.push(`TAKEOFF screenY ${fmt(ev.screenY())} -> desired ${fmt(ev._apeTakeoffDesiredScreenY)} / lift ${fmt(ev._apeTakeoffLiftPx || 0)}px`);
    }
    if (D.dashLast) {
      lines.push(`D-LOCK ${fmt(D.dashLast.lockX)},${fmt(D.dashLast.lockY)}`);
      lines.push(`D-TGT  ${fmt(D.dashLast.targetX)},${fmt(D.dashLast.targetY)} ${D.dashLast.reason}`);
    }
    return lines.join('\n');
  }

  function retryDiagEventSnapshot(eventId) {
    if (!$gameMap) return null;
    const ev = $gameMap.event(eventId);
    if (!ev) return { id: eventId, exists: false };

    return {
      id: eventId,
      exists: true,
      page: Number(ev._pageIndex != null ? ev._pageIndex + 1 : 0),
      x: Number(ev.x),
      y: Number(ev.y),
      realX: Number(ev._realX),
      realY: Number(ev._realY),
      opacity: Number(ev.opacity ? ev.opacity() : ev._opacity),
      transparent: !!ev._transparent,
      through: !!ev._through,
      dir: Number(ev.direction ? ev.direction() : ev._direction),
      moving: !!(ev.isMoving && ev.isMoving()),
      state: ev._apeState != null ? String(ev._apeState) : '-'
    };
  }

  function retryDiagSignature() {
    const ape = retryDiagEventSnapshot(EVENT_ID);
    const gate = retryDiagEventSnapshot(1);
    const ev009 = retryDiagEventSnapshot(9);

    return JSON.stringify({
      s38: $gameSwitches ? !!$gameSwitches.value(38) : false,
      s39: $gameSwitches ? !!$gameSwitches.value(39) : false,
      s40: $gameSwitches ? !!$gameSwitches.value(40) : false,
      s175: $gameSwitches ? !!$gameSwitches.value(ST1_RETRY_SWITCH_ID) : false,
      ape,
      gate,
      ev009
    });
  }

  function retryDiagPushHistory(label) {
    const sig = retryDiagSignature();
    if (sig === D.retryDiagLastSignature && !label) return;
    D.retryDiagLastSignature = sig;

    const ape = retryDiagEventSnapshot(EVENT_ID);
    const gate = retryDiagEventSnapshot(1);
    const ev009 = retryDiagEventSnapshot(9);
    const frame = Number(D.retryDiagFrames || 0);

    const line =
      `${frame}F${label ? ' ' + label : ''} ` +
      `S38=${$gameSwitches && $gameSwitches.value(38) ? 1 : 0} ` +
      `S39=${$gameSwitches && $gameSwitches.value(39) ? 1 : 0} ` +
      `S40=${$gameSwitches && $gameSwitches.value(40) ? 1 : 0} ` +
      `S175=${$gameSwitches && $gameSwitches.value(ST1_RETRY_SWITCH_ID) ? 1 : 0} | ` +
      `APE P${ape && ape.exists ? ape.page : '-'} ` +
      `XY=${ape && ape.exists ? `${ape.x},${ape.y}` : '-'} ` +
      `R=${ape && ape.exists ? `${ape.realX.toFixed(2)},${ape.realY.toFixed(2)}` : '-'} ` +
      `OP=${ape && ape.exists ? ape.opacity : '-'} ` +
      `TR=${ape && ape.exists && ape.transparent ? 1 : 0} ` +
      `TH=${ape && ape.exists && ape.through ? 1 : 0} ` +
      `DIR=${ape && ape.exists ? ape.dir : '-'} ` +
      `STATE=${ape && ape.exists ? ape.state : '-'} | ` +
      `GATE P${gate && gate.exists ? gate.page : '-'} XY=${gate && gate.exists ? `${gate.x},${gate.y}` : '-'} | ` +
      `E009 P${ev009 && ev009.exists ? ev009.page : '-'}`;

    D.retryDiagHistory.push(line);
    while (D.retryDiagHistory.length > 12) D.retryDiagHistory.shift();
  }

  function retryDiagText(spriteset) {
    if (!D.retryDiagActive || !$gameMap || $gameMap.mapId() !== ST1_MAP_ID) return '';

    const ape = retryDiagEventSnapshot(EVENT_ID);
    const gate = retryDiagEventSnapshot(1);
    const ev009 = retryDiagEventSnapshot(9);
    const player = $gamePlayer;

    let spriteLine = 'SPRITE -';
    if (spriteset && spriteset._characterSprites && ape && ape.exists) {
      const ev = $gameMap.event(EVENT_ID);
      const sp = spriteset._characterSprites.find(s => s && s._character === ev);
      if (sp) {
        spriteLine =
          `SPRITE VIS=${sp.visible ? 1 : 0} OP=${Number(sp.opacity)} ` +
          `XY=${Math.round(Number(sp.x))},${Math.round(Number(sp.y))} ` +
          `ROT=${Number(sp.rotation || 0).toFixed(2)}`;
      }
    }

    const lines = [
      '=== RETRY SPAWN DIAG ===',
      `T=${(Number(D.retryDiagFrames || 0) / 60).toFixed(2)}s  MAP=${$gameMap.mapId()}`,
      `SW 38=${$gameSwitches.value(38) ? 1 : 0} 39=${$gameSwitches.value(39) ? 1 : 0} 40=${$gameSwitches.value(40) ? 1 : 0} 175=${$gameSwitches.value(ST1_RETRY_SWITCH_ID) ? 1 : 0}  AI=${stage1ApeAiEnabled() ? 'ON' : 'OFF'}`,
      `E010 P=${ape && ape.exists ? ape.page : '-'} XY=${ape && ape.exists ? `${ape.x},${ape.y}` : '-'} REAL=${ape && ape.exists ? `${ape.realX.toFixed(2)},${ape.realY.toFixed(2)}` : '-'}`,
      `     OP=${ape && ape.exists ? ape.opacity : '-'} TRANS=${ape && ape.exists && ape.transparent ? 1 : 0} THROUGH=${ape && ape.exists && ape.through ? 1 : 0} DIR=${ape && ape.exists ? ape.dir : '-'} MOV=${ape && ape.exists && ape.moving ? 1 : 0}`,
      `     STATE=${ape && ape.exists ? ape.state : '-'} REGION=${ape && ape.exists ? $gameMap.regionId(Math.round(ape.realX), Math.round(ape.realY)) : '-'}`,
      spriteLine,
      `E001 GATE P=${gate && gate.exists ? gate.page : '-'} XY=${gate && gate.exists ? `${gate.x},${gate.y}` : '-'}`,
      `E009 P=${ev009 && ev009.exists ? ev009.page : '-'}  PLAYER=${player ? `${player.x},${player.y}` : '-'}`,
      '--- CHANGES ---',
      ...D.retryDiagHistory
    ];
    return lines.join('\n');
  }

  function resetStage1TransientRuntimeAfterRetry(touchGame = true) {
    clearCharm();
    D.lastDeath = '-';
    D.deathReport = null;
    D.successReport = null;
    D.trace = {};
    D.comboStopRun = 0;
    D.comboMaxStopRun = 0;
    D.deathTransitionActive = false;
    D.deathTransitionFrames = 0;
    D.deathRetryPrepared = false;
    D.deathTitleRequested = false;
    D.deathKind = null;
    D.deathFadeStarted = false;
    D.deathFadeStartFrame = null;
    D.deathRunTargetX = null;
    D.deathRunTargetY = null;
    D.deathRunVX = 0;
    D.deathRunVY = 0;
    D.deathRunSpeed = 0;
    D.deathRunDone = false;
    D.deathRunDoneFrame = null;
    D.deathRunWallImpactPlayed = false;
    D.deathRunHitStopFrames = 0;
    D.deathRunBoostFrames = 0;
    D.dashLast = null;
    D.retryDiagActive = false;
    D.retryDiagFrames = 0;
    D.retryDiagHistory = [];
    D.retryDiagLastSignature = '';
    if (!touchGame) {
      D.lastAttack = '-';
      D.shieldThrowActive = false;
      D.shieldThrowStatus = 'READY';
    }
    if (touchGame && $gamePlayer) $gamePlayer._apeStunFrames = 0;

    // リトライ復帰では、死亡前のAI所有フラグを必ず破棄する。
    // #0039がONなら次のGame_Event.updateでresetState()から再開、
    // OFFならEvent009の入場演出を邪魔せず待機する。
    if (touchGame && $gameMap && $gameMap.mapId() === ST1_MAP_ID) {
      const ape = $gameMap.event(EVENT_ID);
      if (ape) ape._apeStage1AiActive = false;
    }
  }

  // === MGS PUBLIC HOTFIX V09 / 7.44: arena-only menu/save lock + legacy save rescue ===
  // The current production Map119 starts Event009 at (9,24) from Map120.
  // Use the chase switch instead of changing the persistent menu/save permission.
  // The checkpoint system remains untouched: normal retry uses its in-memory snapshot.
  let legacyArenaRecoveryPending = false;
  function isProductionArenaChasing() {
    return !!($gameMap && $gameSwitches &&
      ST1_MAP_ID === 119 && $gameMap.mapId() === ST1_MAP_ID &&
      $gameSwitches.value(ST1_CHASE_SWITCH_ID) && !$gameSwitches.value(40));
  }

  // V7.45: safe manual saves in normal/easy. A new save includes
  // a durable copy of the original opening checkpoint, not a new retry point.
  let arenaLoadRecord = null;
  let arenaLoading = false;
  let arenaResumePending = false;
  const arenaKey = "_mgsArenaMidV1";

  function arenaDifficultyAllowsSave() {
    const id = window.MGS_Difficulty?.get?.();
    return id === 1 || id === 2;
  }

  function arenaHasOpeningCheckpoint() {
    const cp = window.CheckpointSystem;
    return !!(cp?.exportArenaRetry && cp?.importArenaRetry &&
      cp.hasArenaRetry?.() && cp.checkpointId() === ST1_RETRY_CHECKPOINT_ID);
  }

  function arenaStableState(ignoreTransfer = false, allowPlayerMoving = false) {
    if (!isProductionArenaChasing() || !$gamePlayer || !$gameScreen || !$dataMap) return false;
    const ev = enemy();
    const armor = stage1ArmorEvent();
    const shield = stage1ShieldEvent();
    if (!ev || !armor || !shield || !ev._apeStage1AiActive || ev._erased ||
        ev._apeState !== S.chase || ![11,12,20,30].includes(stage1Phase()) ||
        $gameSwitches.value(ST1_GEAR_COMPLETE_SWITCH_ID) ||
        $gameSwitches.value(ST1_SWORD_AVAILABLE_SWITCH_ID) ||
        $gameSwitches.value(ST1_RETRY_SWITCH_ID) ||
        stage1MessageEventPaused() || D.deathTransitionActive ||
        D.deathTitleRequested || D.deathReport || D.successReport ||
        D.shieldThrowActive || armor._stage1ArmorDropping ||
        ["waitMessage","fly","settle"].includes(shield._st1ShieldTestState) ||
        (stage1Phase() === 20 && $gameVariables.value(ST1_COMBO_SUCCESS_VAR_ID) >= 3 &&
          !shield._st1ShieldTestTriggered) ||
        ev._apeAttackAimTimer > 0 || ev._apeWallRecoilFrames > 0 ||
        ev._apeWallRecoverPause > 0 || ev._apeChaseRecoverFromEdge ||
        ev._apeJumpShadowVisible || ev._apeSwordWindowActive ||
        ev.isMoveRouteForcing() || ev.isJumping() ||
        $gamePlayer._apeStunFrames > 0 || charmActive() ||
        $gamePlayer.isTransparent() || $gamePlayer.isThrough() ||
        $gamePlayer.isDirectionFixed() || $gamePlayer.isJumping() ||
        (!allowPlayerMoving && $gamePlayer.isMoving()) ||
        $gamePlayer.isMoveRouteForcing() || $gamePlayer.isInVehicle() ||
        (!ignoreTransfer && $gamePlayer.isTransferring()) ||
        $gameScreen.brightness() !== 255 || $gameScreen._shakeDuration > 0 ||
        $gameScreen.shake() !== 0 || $gameScreen._flashDuration > 0 ||
        !stage1ChasePointIsFloor(ev._realX, ev._realY)) return false;
    const distance = playerDistance(ev);
    return Number.isFinite(distance) && distance >= 3;
  }

  // Only a safe grounded chase can be normalized. Attack telegraphs,
  // airborne frames, armor/weapon effects and death visuals stay untouched.
  function normalizeArenaSaveAppearance() {
    const ev = enemy();
    ev.setOpacity(255);
    ev._apeBaseOpacity = 255;
    ev.setTransparent(false);
  }

  // MZ keeps updating the outgoing Scene_Map for its menu transition wait.
  // Freeze gameplay immediately on a permitted menu/direct-save transition,
  // including PC/mobile shortcuts, so a new attack cannot start behind it.
  const _Arena_mapStop = Scene_Map.prototype.stop;
  Scene_Map.prototype.stop = function() {
    if ((SceneManager.isNextScene(Scene_Menu) || SceneManager.isNextScene(Scene_Save)) &&
        $gameSystem?.isMenuEnabled() && arenaStableState()) {
      normalizeArenaSaveAppearance();
      this._mgsArenaMenuFreeze = true;
    }
    return _Arena_mapStop.apply(this, arguments);
  };
  const _Arena_updateMain = Scene_Map.prototype.updateMain;
  Scene_Map.prototype.updateMain = function() {
    if (this._mgsArenaMenuFreeze) return;
    return _Arena_updateMain.apply(this, arguments);
  };

  // Compare map definition, not the system-wide version ID. This allows a
  // compatible update elsewhere in the game to keep the exact arena event
  // positions. If Map119 itself changed, fall back to the old safe restart.
  function arenaMapSignature() {
    const data = JSON.stringify($dataMap);
    let h = 2166136261;
    for (let i = 0; i < data.length; i++) {
      h = Math.imul(h ^ data.charCodeAt(i), 16777619);
    }
    return data.length + ":" + (h >>> 0).toString(16);
  }

  const _Game_System_isMenuEnabled_ArenaV09 = Game_System.prototype.isMenuEnabled;
  Game_System.prototype.isMenuEnabled = function() {
    return _Game_System_isMenuEnabled_ArenaV09.apply(this, arguments) &&
      (this !== $gameSystem || !isProductionArenaChasing() ||
       (arenaDifficultyAllowsSave() && arenaHasOpeningCheckpoint() && arenaStableState(false, true)));
  };

  const _Game_System_isSaveEnabled_ArenaV09 = Game_System.prototype.isSaveEnabled;
  Game_System.prototype.isSaveEnabled = function() {
    return _Game_System_isSaveEnabled_ArenaV09.apply(this, arguments) &&
      (this !== $gameSystem || !isProductionArenaChasing() ||
       (arenaDifficultyAllowsSave() && arenaHasOpeningCheckpoint() && arenaStableState()));
  };

  // Direct save calls must obey the same gate. The difficulty transaction
  // uses makeSaveContents directly after checking its current-mode permission.
  const _Arena_saveGame = DataManager.saveGame;
  DataManager.saveGame = function(id) {
    if (isProductionArenaChasing() && (id <= 0 || !$gameSystem.isSaveEnabled())) {
      return Promise.reject(new Error("Arena save not currently permitted."));
    }
    return _Arena_saveGame.apply(this, arguments);
  };
  const _Arena_makeSaveContents = DataManager.makeSaveContents;
  DataManager.makeSaveContents = function() {
    const c = _Arena_makeSaveContents.apply(this, arguments);
    if (!arenaLoading && arenaStableState() && arenaHasOpeningCheckpoint()) {
      const retry = window.CheckpointSystem.exportArenaRetry();
      if (retry) {
        normalizeArenaSaveAppearance();
        c[arenaKey] = { version: 1, map: arenaMapSignature(), retry };
      }
    }
    return c;
  };
  const _Arena_extractSaveContents = DataManager.extractSaveContents;
  DataManager.extractSaveContents = function(c) {
    const result = _Arena_extractSaveContents.apply(this, arguments);
    arenaLoadRecord = arenaLoading ? c[arenaKey] || null : null;
    return result;
  };

  // Only the four known Map119 rewards can be undone. The acquisition self-switch
  // is set at the end of each reward event, before manual saving is available.
  // Include equipment worn from the menu, not only the inventory count.
  function recoverLegacyArenaSave() {
    if (!isProductionArenaChasing()) return false;
    const rewards = [
      [11, $dataWeapons[1]], // sword
      [12, $dataArmors[7]],  // armor
      [13, $dataArmors[1]],  // shield
      [14, $dataArmors[4]]   // helmet
    ];
    // Map181 Event046 sets switch 224 only after awarding item 61.
    const charm = $dataItems[61];
    // Validate expected production data before changing any loaded state.
    if (!$gamePlayer || !$gameParty || !$gameSelfSwitches || !$gameVariables ||
        !$gameScreen || !$gameMap._interpreter || !charm || CHARM_ITEM_ID !== 61 ||
        rewards.some(([eventId, item]) => !item || !$gameMap.event(eventId)) ||
        !$gameMap.event(9) || $gamePlayer.isInVehicle()) {
      console.warn("[ST3_ChargeEnemyMock] Arena save rescue skipped: unexpected production save layout.");
      return false;
    }

    for (const [eventId, item] of rewards) {
      if ($gameSelfSwitches.value([119, eventId, "A"]) &&
          $gameParty.hasItem(item, true)) {
        // A collected item can be in the bag or equipped. Remove exactly one.
        // No other acquired items, gold, XP or story flags are reset.
        $gameParty.loseItem(item, 1, true);
      }
    }

    // A spent arena charm is restored only for players who actually received one.
    // Never award an unearned charm or add another to an existing inventory.
    if ($gameSwitches.value(224) && $gameParty.numItems(charm) === 0) {
      $gameParty.gainItem(charm, 1, false);
    }

    // Re-arm the original opening event, not a fabricated battle/chase state.
    // #0037 and every unrelated story flag remain as saved.
    $gameSwitches.setValue(36, true);
    for (const id of [38, ST1_CHASE_SWITCH_ID, ST1_GEAR_COMPLETE_SWITCH_ID,
      ST1_ARMOR_DROP_SWITCH_ID, ST1_SWORD_AVAILABLE_SWITCH_ID, ST1_RETRY_SWITCH_ID]) {
      $gameSwitches.setValue(id, false);
    }
    for (const id of [ST1_PHASE_VAR_ID, 8, ST1_PILLAR_HIT_VAR_ID, ST1_COMBO_SUCCESS_VAR_ID]) {
      $gameVariables.setValue(id, 0);
    }
    for (const id of [9, 11, 12, 13, 14, 15]) {
      $gameSelfSwitches.setValue([119, id, "A"], false);
    }
    $gameMap._interpreter.clear();
    resetStage1TransientRuntimeAfterRetry();
    const player = $gamePlayer;
    player.setThrough(false);
    player.setTransparent(false);
    player.setDirectionFix(false);
    if (player.isMoveRouteForcing()) {
      player._moveRouteForcing = false;
      player.restoreMoveRoute();
    }
    player._jumpCount = 0;
    player._jumpPeak = 0;
    $gameScreen.clearFade();
    $gameScreen.clearFlash();
    $gameScreen.clearShake();
    // Clear saved transient map geometry by forcing genuine Map119 setup.
    // Event009 will then reproduce its original intro and ST1_ARENA checkpoint.
    player.reserveTransfer(119, 9, 24, 8, 0);
    player.requestMapReload();
    legacyArenaRecoveryPending = true;
    console.info("[ST3_ChargeEnemyMock] Loaded an interrupted arena chase; restarting the arena.");
    return true;
  }

  // Normal title Load only. Run after MZ's version-change transfer decision so
  // it cannot overwrite the recovery destination. CheckpointSystem's in-memory
  // snapshot is replaced by the original Event009 when it runs.
  // Actual Load/New Game only. Checkpoint retries continue to use the existing
  // death-return reset path, including its AI ownership recovery.
  const oldLoadApe = DataManager.loadGame;
  DataManager.loadGame = function() {
    arenaLoadRecord = null;
    arenaResumePending = false;
    arenaLoading = true;
    return Promise.resolve().then(() => oldLoadApe.apply(this, arguments)).then(result => {
      if (result !== false) resetStage1TransientRuntimeAfterRetry(false);
      else arenaLoadRecord = null;
      return result;
    }).finally(() => { arenaLoading = false; });
  };
  const oldNewGameApe = DataManager.setupNewGame;
  DataManager.setupNewGame = function() {
    arenaLoadRecord = null;
    arenaResumePending = false;
    const result = oldNewGameApe.apply(this, arguments);
    resetStage1TransientRuntimeAfterRetry(false);
    return result;
  };

  const _Scene_Load_reloadMapIfUpdated_ArenaV09 = Scene_Load.prototype.reloadMapIfUpdated;
  Scene_Load.prototype.reloadMapIfUpdated = function() {
    _Scene_Load_reloadMapIfUpdated_ArenaV09.apply(this, arguments);
    legacyArenaRecoveryPending = false;
    arenaResumePending = false;
    if (isProductionArenaChasing() && arenaLoadRecord?.version === 1) {
      // Map data is loaded asynchronously by Scene_Map.create; validate there
      // before standard performTransfer can replace the saved event objects.
      arenaResumePending = true;
    } else {
      arenaLoadRecord = null;
      recoverLegacyArenaSave();
    }
  };

  const _Arena_onMapLoaded = Scene_Map.prototype.onMapLoaded;
  Scene_Map.prototype.onMapLoaded = function() {
    if (arenaResumePending) {
      const record = arenaLoadRecord;
      arenaResumePending = false;
      arenaLoadRecord = null;
      const sameMapTransfer = !$gamePlayer.isTransferring() ||
        ($gamePlayer.newMapId() === 119 && $gamePlayer._needsMapReload);
      if (sameMapTransfer && record?.map === arenaMapSignature() &&
          arenaStableState(true) && window.CheckpointSystem?.importArenaRetry?.(record.retry)) {
        // Preserve the exact saved map/camera/continuous positions and timers.
        // Standard reload is safe to skip only for an identical Map119.
        if ($gamePlayer.isTransferring()) {
          $gamePlayer.clearTransferInfo();
          $gamePlayer._needsMapReload = false;
        }
        this._transfer = false;
        normalizeArenaSaveAppearance();
        $gameMap.requestRefresh();
      } else if (recoverLegacyArenaSave()) {
        this._transfer = true;
      }
    }
    return _Arena_onMapLoaded.apply(this, arguments);
  };

  // Never overwrite an autosave during recovery or a chase.
  const _Scene_Map_shouldAutosave_ArenaV09 = Scene_Map.prototype.shouldAutosave;
  Scene_Map.prototype.shouldAutosave = function() {
    if (isProductionArenaChasing() ||
        (legacyArenaRecoveryPending && $gameMap && $gameMap.mapId() === 119)) return false;
    return _Scene_Map_shouldAutosave_ArenaV09.apply(this, arguments);
  };
  // === END MGS PUBLIC HOTFIX V09 ===

  const _Scene_Map_start_ApeRetry = Scene_Map.prototype.start;
  Scene_Map.prototype.start = function() {
    this._mgsArenaMenuFreeze = false;
    _Scene_Map_start_ApeRetry.call(this);
    // The recovery transfer has finished; future normal autosaves keep their existing behavior.
    legacyArenaRecoveryPending = false;

    // タイトル経由のリトライでは、Checkpoint側の#0175が復元タイミング次第で
    // Scene_Map.start時にまだONでない場合がある。
    // そのため#0175だけに依存せず、死亡遷移フラグ/死亡理由が残っていれば
    // ST1マップ復帰時に必ず死亡ロックを解除する。
    const stage1RetryReturn =
      $gameMap &&
      $gameMap.mapId() === ST1_MAP_ID &&
      (
        ($gameSwitches && $gameSwitches.value(ST1_RETRY_SWITCH_ID)) ||
        D.deathTransitionActive ||
        D.deathTitleRequested ||
        D.lastDeath !== '-'
      );

    if (stage1RetryReturn) {
      resetStage1TransientRuntimeAfterRetry();
      D.retryDiagActive = RETRY_DEBUG_DISPLAY;
      D.retryDiagFrames = 0;
      D.retryDiagHistory = [];
      D.retryDiagLastSignature = '';
      retryDiagPushHistory('MAP_START_RESET');
    }
  };

  // 独立した表示専用ウィンドウ。Game_Messageやイベント実行状態を変更しない。
  function updateCharmNotice(scene) {
    const visible = charmNoticeFrames > 0 && charmContextActive() &&
      !stage1MessageEventPaused() && !D.deathTransitionActive &&
      !D.deathTitleRequested && !D.deathReport && !D.successReport;
    if (!visible) {
      charmNoticeFrames = 0;
      if (scene._apeCharmNoticeWindow) scene._apeCharmNoticeWindow.hide();
      return;
    }
    if (!scene._apeCharmNoticeWindow) {
      const width = Math.min(480, Graphics.boxWidth);
      const rect = new Rectangle(Math.floor((Graphics.boxWidth - width) / 2), 24, width, 60);
      const win = new Window_Base(rect);
      win.deactivate();
      win.contents.fontSize = 24;
      win.drawText(CHARM_NOTICE_TEXT, 0, 0, win.innerWidth, 'center');
      scene.addWindow(win);
      scene._apeCharmNoticeWindow = win;
    }
    scene._apeCharmNoticeWindow.show();
    charmNoticeFrames--;
  }

  const _Scene_Map_update_ApeDeath = Scene_Map.prototype.update;
  Scene_Map.prototype.update = function() {
    _Scene_Map_update_ApeDeath.call(this);
    updateCharmNotice(this);


    if (D.retryDiagActive && $gameMap && $gameMap.mapId() === ST1_MAP_ID) {
      D.retryDiagFrames++;
      retryDiagPushHistory('');
      // 約15秒で自動終了。ログ確認には十分で、通常プレイへ残り続けない。
      if (D.retryDiagFrames >= 900) D.retryDiagActive = false;
    }

    if (!D.deathTransitionActive || D.deathTitleRequested) return;
    if (!$gameMap || $gameMap.mapId() !== ST1_MAP_ID) return;

    D.deathTransitionFrames++;

    if (
      !D.deathFadeStarted &&
      stage1DeathReadyForFade() &&
      $gameScreen
    ) {
      D.deathFadeStarted = true;
      D.deathFadeStartFrame = D.deathTransitionFrames;
      $gameScreen.startFadeOut(ST1_DEATH_FADE_FRAMES);
    }

    const fullyDark = !$gameScreen || $gameScreen.brightness() <= 0;
    const fadeFrame = Number(D.deathFadeStartFrame);
    const titleFrame =
      (Number.isFinite(fadeFrame) ? fadeFrame : 0) +
      ST1_DEATH_FADE_FRAMES +
      ST1_DEATH_BLACK_HOLD_FRAMES;
    const normalReady =
      D.deathFadeStarted &&
      D.deathTransitionFrames >= titleFrame &&
      fullyDark;
    const safetyTimeout = D.deathTransitionFrames >= 180;

    if (normalReady || safetyTimeout) {
      // SceneManager.goto() はこの行で即座にScene_Mapを破棄するとは限らない。
      // 死亡ロックは解除せず、残ったMap更新フレームで死亡処理を再発火させない。
      // V55: 直接タイトルへ飛ばさず、MZ標準のゲームオーバー画面へ遷移する。
      // CheckpointSystem側のゲームオーバー選択UIから
      // 「リトライ」または「タイトルへ」を選択させる。
      D.deathTitleRequested = true;
      SceneManager.goto(Scene_Gameover);
    }
  };

  // 表示だけを変更し、プレイヤーの透明化・不透明度設定そのものは変更しない。
  const _Sprite_Character_updateOther_Charm = Sprite_Character.prototype.updateOther;
  Sprite_Character.prototype.updateOther = function() {
    _Sprite_Character_updateOther_Charm.call(this);
    if (this._character !== $gamePlayer || !charmActive()) return;
    const elapsed = CHARM_FRAMES - charmRemaining;
    const half = Math.floor(CHARM_FRAMES / 2);
    const phase = elapsed < half ? Math.floor(elapsed / 15) :
      Math.floor(half / 15) + Math.floor((elapsed - half) / 10);
    this.opacity = Math.round(this.opacity * (phase % 2 === 0 ? 0.50 : 0.15));
  };

  const _Sprite_Character_updatePosition_ApeJump = Sprite_Character.prototype.updatePosition;
  Sprite_Character.prototype.updatePosition = function() {
    _Sprite_Character_updatePosition_ApeJump.call(this);
    if (!active()) return;
    const ch = this._character;
    if (ch && ch.eventId && ch.eventId() === ST1_ARMOR_EVENT_ID && !$gameSwitches.value(ST1_ARMOR_DROP_SWITCH_ID)) {
      const shift = Math.max(0, Math.min(1, Number(ch._stage1ArmorShiftProgress || 0)));
      const dropY = Math.max(0, Number(ch._stage1ArmorDropOffsetY || 0));
      this.x += $gameMap.tileWidth() * shift;
      this.y += $gameMap.tileHeight() * dropY;
    }
    if (
      ch &&
      ch.eventId &&
      ch.eventId() === ST1_SWORD_EVENT_ID &&
      $gameSwitches &&
      $gameSwitches.value(ST1_SWORD_AVAILABLE_SWITCH_ID)
    ) {
      const ape = enemy();
      const b = stage1ApeVisualBounds(ape);
      if (ape && ape._apeState === S.pinballDown && b) {
        // 剣画像そのものの中心を、大猿の実表示矩形の中心へ一致させる。
        // Sprite_Character既定の足元アンカー(0.5,1.0)のままだと
        // 座標だけ中央へ置いても画像が上へずれるため、剣表示中だけ中心アンカーにする。
        this.anchor.x = 0.5;
        this.anchor.y = 0.5;
        this.x = (b.left + b.right) * 0.5;
        this.y = (b.top + b.bottom) * 0.5;
        this.z = 4;
      }
    }

    if (
      ch &&
      ch.eventId &&
      ch.eventId() === ST1_SWORD_EVENT_ID &&
      (!$gameSwitches || !$gameSwitches.value(ST1_SWORD_AVAILABLE_SWITCH_ID))
    ) {
      this.anchor.x = 0.5;
      this.anchor.y = 1.0;
    }

    if (ch && ch.eventId && ch.eventId() === ST1_SHIELD_EVENT_ID) {
      this.x += $gameMap.tileWidth() * Number(ch._st1ShieldOffsetX || 0);
      this.y += $gameMap.tileHeight() * Number(ch._st1ShieldOffsetY || 0);

      const shieldAirborne =
        ch._st1ShieldTestState === 'fly' ||
        ch._st1ShieldTestState === 'drop' ||
        ch._st1ShieldTestState === 'settle';

      if (shieldAirborne) {
        // Sprite_Characterの通常アンカーは足元(0.5,1.0)。
        // そのまま回すと盾の中心が円運動して見えるため、飛行中だけ画像中心(0.5,0.5)で回す。
        // アンカー変更による見た目の位置ズレは画像半分ぶん上へ補正する。
        this.anchor.x = 0.5;
        this.anchor.y = 0.5;
        const ph = this.patternHeight ? this.patternHeight() : 0;
        this.y -= ph * 0.5;
      } else {
        this.anchor.x = 0.5;
        this.anchor.y = 1.0;
      }
      this.rotation = Number(ch._st1ShieldRotation || 0);
    }
    if (!ch || ch !== enemy()) return;
    const lift = Number(ch._apeTakeoffLiftPx || 0);
    if (lift > 0 && ch.opacity() > 0) this.y -= lift;
    if (ch._apeState === S.pinballDown) {
      const lean = Math.max(0, Math.min(1, Number(ch._apePinballDownLean || 0)));
      this.rotation = (Math.PI / 2) * lean;
    } else if (this.rotation !== 0) {
      this.rotation = 0;
    }

    // 位置・回転・アンカー適用後の「見た目そのもの」の矩形を保存。
    // 以後の剣表示・取得・当たり判定はイベント座標ではなくこれを使う。
    if (ch._apeState === S.pinballDown && this.visible && this.opacity > 0) {
      const b = this.getBounds();
      ch._apeVisualBounds = {
        left: Number(b.x),
        top: Number(b.y),
        right: Number(b.x + b.width),
        bottom: Number(b.y + b.height)
      };
    } else {
      ch._apeVisualBounds = null;
    }
  };

  const _Spriteset_Map_createUpperLayer = Spriteset_Map.prototype.createUpperLayer;
  Spriteset_Map.prototype.createUpperLayer = function() {
    _Spriteset_Map_createUpperLayer.call(this);
    if (!active()) return;

    // 96x96の黒い影。ジャンプ中のみ表示。
    const shadowBitmap = new Bitmap(96, 96);
    shadowBitmap.drawCircle(48, 48, 40, 'rgba(0,0,0,0.62)');
    this._apeJumpShadow = new Sprite(shadowBitmap);
    this._apeJumpShadow.anchor.set(0.5, 0.5);
    this._apeJumpShadow.visible = false;
    this.addChild(this._apeJumpShadow);

    // リトライ出現診断：プラグイン設定「リトライ診断ログ表示」がONの時だけ約15秒表示。
    const retryDiagW = Math.min(Graphics.width - 16, 800);
    const retryDiagH = Math.min(Graphics.height - 16, 600);
    this._apeRetryDiagSprite = new Sprite(new Bitmap(retryDiagW, retryDiagH));
    this._apeRetryDiagSprite.x = 8;
    this._apeRetryDiagSprite.y = 8;
    this._apeRetryDiagSprite.opacity = 245;
    this._apeRetryDiagSprite.visible = false;
    this._apeRetryDiagLastText = '';
    this.addChild(this._apeRetryDiagSprite);

    if (DEBUG_DISPLAY) {
      const w = Math.min(Graphics.width - 16, 720);
      const h = Math.min(Graphics.height - 16, 420);
      this._apeDebugSprite = new Sprite(new Bitmap(w, h));
      this._apeDebugSprite.x = 8;
      this._apeDebugSprite.y = 8;
      this._apeDebugSprite.opacity = 235;
      this._apeDebugLastText = '';
      this.addChild(this._apeDebugSprite);
    }

    // 生存診断用：2段目ダッシュが壁へ到達した瞬間、白背景＋黒文字でスクショ用ログを固定表示。
    this._apeSuccessSprite = new Sprite(new Bitmap(Graphics.width, Graphics.height));
    this._apeSuccessSprite.visible = false;
    this._apeSuccessLastText = '';
    this.addChild(this._apeSuccessSprite);
  };

  const _Spriteset_Map_update = Spriteset_Map.prototype.update;
  Spriteset_Map.prototype.update = function() {
    _Spriteset_Map_update.call(this);

    if (this._apeJumpShadow) {
      const ev = enemy();
      if (ev && ev._apeJumpShadowVisible && ev._apeJumpShadowX != null && ev._apeJumpShadowY != null) {
        const tw = $gameMap.tileWidth();
        const th = $gameMap.tileHeight();
        this._apeJumpShadow.visible = true;
        this._apeJumpShadow.x = $gameMap.adjustX(ev._apeJumpShadowX) * tw + tw / 2;
        this._apeJumpShadow.y = $gameMap.adjustY(ev._apeJumpShadowY) * th + th / 2;
        const sc = Math.max(0.15, Number(ev._apeJumpShadowScale || 1.0));
        this._apeJumpShadow.scale.set(sc, sc);
      } else {
        this._apeJumpShadow.visible = false;
      }
    }

    if (this._apeSuccessSprite) {
      const successText = D.successReport || '';
      if (successText) {
        this._apeSuccessSprite.visible = true;
        if (successText !== this._apeSuccessLastText) {
          this._apeSuccessLastText = successText;
          const sb = this._apeSuccessSprite.bitmap;
          sb.clear();
          sb.fillRect(0, 0, sb.width, sb.height, '#ffffff');
          sb.fontSize = 18;
          sb.textColor = '#000000';
          sb.outlineWidth = 0;
          successText.split('\n').forEach((line, i) => sb.drawText(line, 24, 20 + i * 25, sb.width - 48, 25, 'left'));
        }
      } else {
        this._apeSuccessSprite.visible = false;
      }
    }

    if (this._apeRetryDiagSprite) {
      const diagText = retryDiagText(this);
      this._apeRetryDiagSprite.visible = !!diagText;
      if (diagText && diagText !== this._apeRetryDiagLastText) {
        this._apeRetryDiagLastText = diagText;
        const rb = this._apeRetryDiagSprite.bitmap;
        rb.clear();
        rb.fillRect(0, 0, rb.width, rb.height, 'rgba(0,0,0,0.78)');
        rb.fontSize = 14;
        rb.textColor = '#ffffff';
        rb.outlineWidth = 0;
        diagText.split('\n').forEach((line, i) => {
          rb.drawText(line, 8, 5 + i * 19, rb.width - 16, 19, 'left');
        });
      }
    }

    if (this._apeDebugSprite) {
      const text = debugText();
      if (text !== this._apeDebugLastText) {
        this._apeDebugLastText = text;
        const b = this._apeDebugSprite.bitmap;
        b.clear();
        b.fontSize = 16;
        b.textColor = '#ffffff';
        b.outlineColor = 'rgba(0,0,0,0.9)';
        b.outlineWidth = 4;
        text.split('\n').forEach((line, i) => b.drawText(line, 8, 6 + i * 22, b.width - 16, 22, 'left'));
      }
    }
  };
})();
