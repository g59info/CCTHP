/*:
 * @target MZ
 * @plugindesc v4.18 Map200専用：城下町ステルス（チェックポイント限定セーブ）
 * @author OpenAI
 *
 * @param AlwaysMoveCustomRoutes
 * @text 画面外でもカスタムルート移動
 * @type boolean
 * @on 継続する
 * @off 通常仕様
 * @default true
 * @desc Map200で「移動ルート：カスタム」のイベントを画面外でも動かし続けます。
 *
 * @param NormalFoundMessage
 * @text 変装なし：発見時セリフ
 * @type string
 * @default サヤカ！ 見つけたぞ！
 * @desc 服装変数 #0070=0 の時、兵士に発見された際の共通セリフです。
 *
 *
 *
 * @param WrongPostMessage1
 * @text 下位制服：発見時セリフ1
 * @type string
 * @default おい、お前どこの所属だ？
 * @desc 青服で緑兵など、自分より上位の兵士に見つかった時の1行目です。
 *
 * @param WrongPostMessage2
 * @text 下位制服：発見時セリフ2
 * @type string
 * @default 持ち場に戻れ！
 * @desc 自分より上位の兵士に見つかった時の2行目です。
 *
 * @param HigherRankGreeting1
 * @text 上位制服：話しかけた時1
 * @type string
 * @default お疲れ様です！
 * @desc 上位制服で下位兵士に話しかけた時の1行目です。
 *
 * @param HigherRankGreeting2
 * @text 上位制服：話しかけた時2
 * @type string
 * @default 異常ありません！
 * @desc 上位制服で下位兵士に話しかけた時の2行目です。
 *
 * @param BlueSide
 * @text 青兵：左右警戒マス
 * @type number
 * @min 0
 * @default 2
 *
 * @param BlueBehind
 * @text 青兵：背後警戒マス
 * @type number
 * @min 0
 * @default 0
 *
 * @param BlueForward
 * @text 青兵：前方警戒マス
 * @type number
 * @min 0
 * @default 4
 *
 * @param GreenSide
 * @text 緑兵：左右警戒マス
 * @type number
 * @min 0
 * @default 2
 *
 * @param GreenBehind
 * @text 緑兵：背後警戒マス
 * @type number
 * @min 0
 * @default 0
 *
 * @param GreenForward
 * @text 緑兵：前方警戒マス
 * @type number
 * @min 0
 * @default 4
 *
 * @param PurpleSide
 * @text 紫兵：左右警戒マス
 * @type number
 * @min 0
 * @default 2
 *
 * @param PurpleBehind
 * @text 紫兵：背後警戒マス
 * @type number
 * @min 0
 * @default 0
 *
 * @param PurpleForward
 * @text 紫兵：前方警戒マス
 * @type number
 * @min 0
 * @default 4
 *
 * @param RedSide
 * @text 赤兵：左右警戒マス
 * @type number
 * @min 0
 * @default 1
 *
 * @param RedBehind
 * @text 赤兵：背後警戒マス
 * @type number
 * @min 0
 * @default 1
 *
 * @param RedForward
 * @text 赤兵：前方警戒マス
 * @type number
 * @min 0
 * @default 6
 *
 * @param RedSafeRegionDown
 * @text 赤兵：下向き安全Region
 * @type number
 * @min 0
 * @max 255
 * @default 10
 *
 * @param RedSafeRegionLeft
 * @text 赤兵：左向き安全Region
 * @type number
 * @min 0
 * @max 255
 * @default 20
 *
 * @param RedSafeRegionRight
 * @text 赤兵：右向き安全Region
 * @type number
 * @min 0
 * @max 255
 * @default 30
 *
 * @param RedSafeRegionUp
 * @text 赤兵：上向き安全Region
 * @type number
 * @min 0
 * @max 255
 * @default 40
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
 * ■v4.18 通常服の入口セーブ範囲を縦3マスへ拡張
 * 初回入場・通常服リトライともに (1,18) / (1,19) / (1,20) を許可。
 * 範囲を離れた後の禁止維持、青・緑・紫の1マス制限は従来どおり。
 *
 * ■v4.17 チェックポイント限定セーブ
 * 入場・制服取得・捕獲リトライ後の各復帰座標でのみセーブ可能。
 * 一度離れると、同じ座標に戻っても次の制服取得／リトライまで禁止。
 * 紫制服取得時は暗転中に既存の紫チェックポイントへ座標を揃える。
 * Map200退出で制限終了。MZ標準や他プラグインによるセーブ禁止は維持。
 * セーブ制限状態はGame_Mapに保持し、ロードでも復元する。
 *
 * ■v4.16 サーチライト滑らか追従（描画のみ）
 * 光の形状を兵士の実座標に同期し、壁・安全Regionのマスクはマップ座標に固定。
 * 停止時は従来の判定マスで描画。発見判定・制服判定は変更なし。
 *
 * ■v4.15 サーチライト形状（描画のみ）
 * 根元は左右各0.5マス内側、先端左右端は0.5マス手前。
 * 先端中央は既存警戒範囲の前端に一致。後方警戒の端から描画。
 * 既存の警戒マスによるクリッピング・色・濃さ・判定を維持。
 *
 * ■v4.14 視界ライト表示
 * 現在の服装で自動発見できる兵士の警戒マスを赤いグラデーションで表示。
 * 壁・安全Region・Event030専用観測外Regionを既存判定と共通化。
 * 特殊監視・接触・会話による強制発見はライトの対象外。
 * 視界は実際の判定座標（タイル単位）に追従。枠線なし。
 *
 * 【ST2 Map200 城下町ステルス v4.18】
 *
 * ■v4.13 セーブ・ロード後のリトライ初期配置修正
 * Map200入場時に記録した兵士・子供の初期状態をセーブデータにも保存し、
 * ロード後の捕獲／リトライおよび制服取得後の巡回開始位置へ復元します。
 * 旧バージョンでMap200内に保存したセーブデータについては、
 * Map200のイベント定義から初期座標・向き・移動ルートを再構築します。
 * Event032などの巡回兵士を追跡後の位置に残しません。
 *
 * ■v4.12 Event009起床時のZzz即消去
 * Event009が発見時に寝姿から立ち姿へ切り替わる際、
 * 同兵士の再生中／予約中のZzz（フキダシID10）だけを即時消去します。
 * 他兵士のふきだし、および直後の「！」表示とSEは維持します。
 *
 * ■v4.10 びっくりマークSE
 * 通常発見時・Event025のフェイク接近時に「！」フキダシを要求した瞬間、
 * SE_Exclamation を音量80・ピッチ120・位相0で1回再生します。
 * Zzz・くしゃくしゃなどの常時フキダシには影響しません。
 *
 * ■対象
 * Map200専用です。Map135の GuardSightSystem とは独立して動作します。
 *
 *
 * ■画面外でもカスタムルート移動を継続
 * プラグインパラメータがONの場合、Map200で現在のイベントページが
 * 「移動タイプ：カスタム」のイベントは、画面から離れていても
 * 自律移動ルートを継続します。兵士だけでなく、Map200上のカスタムルート
 * イベント全体が対象です。Map200以外には影響しません。
 *
 * ■会話の表示名
 * 青兵：「青の兵士」
 * 緑兵：「緑の兵士」
 * 紫兵：「紫の兵士」
 * 赤兵：「赤の兵士」
 * 自動発見メッセージも兵士色から自動判定します。
 *
 * ■兵士の管理方法
 * Event IDではなく、イベント名の先頭で自動判定します。
 *   ST2_B_  = 青兵士
 *   ST2_BS_ = 青兵士（上下1マスで押し戻し対象）
 *   ST2_BG_ = 青兵士（左右1マスで押し戻し対象）
 *   ST2_R_  = 赤警備兵
 *   ST2_G_ = 緑兵士
 *   ST2_P_ = 紫兵士
 *
 * 役割は続く文字列で判定します。
 *   ST2_B_STEAL_...  = 制服奪取対象
 *   ST2_B_SHIFT_...  = 交代兵
 *   ST2_B_PATROL_...  = 通常の警戒・巡回兵
 *   ST2_BS_PATROL_... = BS青兵（上下1マスで押し戻し）
 *   ST2_BS_SHIFT_...  = BS青兵（上下1マスで押し戻し）
 *   ST2_BG_PATROL_... = BG青兵（左右1マスで押し戻し）
 *   ST2_BG_SHIFT_...  = BG青兵（左右1マスで押し戻し）
 *   ST2_R_PATROL_...  = 赤警備兵（推奨命名）
 *
 * ■Event009 / Event011：殴る前のふきだしループ
 * Event009「ST2_B_STEAL_酒場前」は、殴る前の1ページ目にいる間だけ
 * ふきだしアイコン「Zzz」（ID10）を繰り返し表示します。
 * Event011「ST2_G_STEAL_右下」は、殴る前の1ページ目にいる間だけ
 * ふきだしアイコン「くしゃくしゃ」（ID7）を繰り返し表示します。
 * 殴って2ページ目へ切り替わると、新しいふきだし要求は停止します。
 * 発見・会話・押し戻し等の処理中は新規ループ要求を止め、
 * 既存の「！」などのふきだし演出と競合しないようにします。
 *
 * ■Event009：発見時の起床グラフィック（v4.11）
 * 発見時は寝姿 Ch_Damage14[5] から青兵立ち姿 Ch_People05[4] に切り替えます。
 * 歩行アニメON、足踏みアニメON、向き固定OFFで追跡します。
 * 通常服で捕獲・リトライしたときは寝姿に戻し、制服奪取後の2ページ目は変更しません。
 *
 * ■Event009：寝ている青兵の起床演出
 * Event009はイベントページ側の「足踏みアニメOFF / 向き固定ON」を通常状態とします。
 * Event009自身の警戒範囲でサヤカを発見した瞬間だけ、
 * 「足踏みアニメON / 向き固定OFF」に切り替えてサヤカの方を向きます。
 * 制服奪取に成功した場合は起床処理を行いません。
 * リトライ時はイベントページがrefreshされ、通常の寝ている設定へ戻ります。
 *
 * ■青兵士の警戒範囲
 * 向きを基準に、左右・背後・前方をプラグインパラメータで設定します。
 * 初期値は 左右2 / 背後0 / 前方4。
 * 壁・通行不能タイルは視線を遮ります。
 * 青兵士は服装変数 #0070=0 の時だけサヤカを発見します。
 *
 * ■緑兵士の警戒範囲
 * 青兵士と同じ長方形＋視線遮蔽ルールを使います。
 * 左右・背後・前方は緑兵専用のプラグインパラメータで設定します。
 * 初期値は青兵士と同じ 左右2 / 背後0 / 前方4。
 * 緑兵士は服装変数 #0070 が 0 または 1 の時にサヤカを発見します。
 * #0070=2以上では通常警戒で発見しません。
 *
 * ■紫兵士の警戒範囲
 * 青・緑兵士と同じ長方形＋視線遮蔽ルールを使います。
 * 左右・背後・前方は紫兵専用のプラグインパラメータで設定します。
 * 初期値は 左右2 / 背後0 / 前方4。
 * 紫兵士は服装変数 #0070 が 0 / 1 / 2 の時にサヤカを発見します。
 * #0070=3（紫服）では通常警戒で発見しません。
 *
 * ■赤警備兵の警戒範囲
 * 向きを基準に、左右・背後・前方をプラグインパラメータで設定します。
 * 初期値は 左右1 / 背後1 / 前方6。
 * 例：赤兵が (24,7) で下向きなら X=23～25 / Y=6～13。
 * 壁・通行不能タイルは視線を遮ります。
 * 赤兵は服装 #0070 の値に関係なく必ず反応します。
 *
 * ■赤警備兵：方向別の安全Region
 * サヤカが下記Region上にいる間、その向きの赤兵からは見えません。
 *   下向き：Region 10（初期値）
 *   左向き：Region 20（初期値）
 *   右向き：Region 30（初期値）
 *   上向き：Region 40（初期値）
 * Region番号もプラグインパラメータから変更可能です。
 * 0にすると、その向きの安全Regionを無効化します。
 *
 * ■変装していない時の共通発見セリフ
 * 服装変数 #0070=0 の状態で兵士に見つかった場合、兵士の色に関係なく
 * 「！」→一拍→「サヤカ！ 見つけたぞ！」（初期値）を表示します。
 * セリフはプラグインパラメータ「変装なし：発見時セリフ」から変更できます。
 *
 *
 * ■兵士の階級リアクション
 * 通常服(#0070=0)で発見：全兵士共通「サヤカ！ 見つけたぞ！」。
 * 下位制服で上位兵士に発見：
 *   「おい、お前どこの所属だ？」
 *   「持ち場に戻れ！」
 * 上位制服で下位兵士に話しかけた場合：
 *   「お疲れ様です！」
 *   「異常ありません！」
 * （各文言はプラグインパラメータから変更可能）
 * 赤警備兵は階級とは別系統のため、変装中は従来どおり
 * 「おや？ 君の持ち場はここではないな？」→「持ち場に戻りなさい。」です。
 * SHIFT兵は、その兵士と同色の制服の時だけ交代成立します。
 *
 * ■青兵士に発見された場合
 * →操作停止のまま壁・障害物を避けて接近
 * →捕獲時 サヤカ「……っ！」→暗転してチェックポイントへ復帰。
 *
 * ■赤警備兵に見つかった場合
 * 発見時点で操作停止し、赤兵に「！」を表示して一拍置きます。
 * その後、壁・障害物を避けてサヤカへ接近します。
 *
 * 変装していない（#0070=0）場合：
 *   警備兵「サヤカを見つけたぞ！」
 *   →接近→捕獲時 サヤカ「……っ！」→暗転してチェックポイントへ復帰。
 *
 * 変装中（#0070>=1）の場合：
 *   →接近→近くで向き合ってから、
 *   警備兵「おや？ 君の持ち場はここではないな？」
 *   警備兵「持ち場に戻りなさい。」
 *   →暗転して現在のチェックポイントへ復帰。
 *
 * ■服装変数
 * 変数 #0070 ST2_城下町ステルス_服装
 *   0 = 通常服
 *   1 = 青兵士
 *   2 = 緑兵士
 *   3 = 紫兵士
 *
 * ■制服取得・着替えの順序制限
 * 青制服(ST2_B_STEAL_)は #0070=0（通常服）の時だけ奪取可能。
 * 緑制服(ST2_G_STEAL_)は #0070=1（青服）の時だけ奪取可能。
 * 紫制服への着替えは #0070=2（緑服）の時だけ許可する設計です。
 * 紫着替えイベント用に ST2TownStealth.canChangeToPurple() を公開しています。
 *
 * ■リトライ
 * Map200読込時に ST2_B_ / ST2_R_ / ST2_G_ / ST2_P_ の兵士について、
 * 位置・向き・セルフスイッチ等を自動記録します。
 * 捕獲・送還時は対象兵を「マップに入った時の状態」へ戻します。
 *
 * #0070=0：サヤカ (1,19) / 右向きから再開。
 * #0070=1：サヤカ (9,3) / 右向き、ST2_B_STEAL_ の兵士は
 *           (10,3)で倒れた状態から再開。
 *           Event 024 は (13,32) / 右向き、
 *           Event 025 は (13,6) / 右向きで再開します。
 * #0070=2以上：上記 Event 024 / 025 の再配置を維持します。
 * #0070=2：サヤカ (55,33) / 上向き、ST2_G_STEAL_ の兵士は
 *           (55,32)で倒れた状態から再開。
 *           青制服奪取済み状態も再構築します。
 * #0070=3：サヤカ (41,4) / 右向き / 紫服のまま再開。
 *           青・緑制服奪取済み状態と兵士配置の復元は #0070=2 と共通。
 *
 * ■Event025：青服時のフェイク接近演出
 * 青服(#0070=1)でプレイヤーが X14～16 / Y5～7 に入った時、
 * そのMap200滞在中に1回だけ発動します。
 * Event025 が「！」を出し、通常発見時の
 * 「サヤカ！ 見つけたぞ！」と同じ30フレーム待機後に
 * 「おい、お前！」と呼び止めます。
 * その後サヤカの上下左右いずれか隣1マスまで高速接近します。
 * 隣まで来たら一拍置いて、
 * 「あんま持ち場を離れるなよ。」
 * →「上官にどやされるからな。」を別メッセージで順に表示します。
 * その後、接近時に実際に通った経路を逆順にたどって、
 * 速度4で発動前の位置・向きへ戻ります。
 * 帰路だけはプレイヤーとの接触で止まらないよう、記録済み経路上のみ
 * 一時的にすり抜けを有効化します。
 * 捕獲・GAME OVERにはしません。目的はプレイヤーを驚かせる演出です。
 *
 * ■BS / BG兵士の押し戻し対象
 * Event IDの固定リストは使用しません。
 * ・ST2_BS_... ：兵士の上下1マスに入った時に押し戻し
 * ・ST2_BG_... ：兵士の左右1マスに入った時に押し戻し
 * どちらも同じ会話・押し戻し処理を使います。
 * 今後イベントを追加する場合も、名前を ST2_BS_... / ST2_BG_... にするだけで対象になります。
 *
 * ■BS / BG兵士の会話文はMZイベント側を正本にする
 * Event024～027の「変数 #0070 ST2_城下町ステルス_服装 >= 1」ページ1枚の中で、
 * 青・緑・紫を3本の独立した条件分岐として管理します。
 * ・#0070 === 1：青服
 * ・#0070 === 2：緑服
 * ・#0070 === 3：紫服
 * 「それ以外」は使わないため、1色の文章を編集しても他色を巻き込みません。
 * 押し戻し時も、現在の服装値に対応する独立分岐の「文章の表示」を参照します。
 * プラグイン内には会話文を重複保持しません。
 *
 * ■Event076 / Event077：子供の開始位置固定
 * Event076「NPC_城下町（道端）_子供02」と
 * Event077「NPC_城下町（道端）_子供01」は、
 * 制服取得時とリトライ時にMap200入場時の開始座標・開始方向へ戻します。
 * 現在ページがカスタム移動なら、その開始位置から移動ルート先頭へ戻します。
 * 兵士のPATROL開始位置固定と同じタイミングで再配置されます。
 *
 * ■Event030専用：Region40は観測外
 * Event030「ST2_B_PATROL_東側入り口」に限り、
 * サヤカがRegion40上にいる間は自動監視で発見しません。
 * 他の兵士には影響しません。
 * 直接話しかけた時のイベント処理には影響せず、「視界による自動発見」だけを無効化します。
 *
 * ■動いているPATROL兵の開始位置固定
 * Event名が ST2_*_PATROL_... で、現在ページの「自律移動」が
 * 「カスタム」（moveType=3）の兵士だけを対象にします。
 * 青・緑・紫の制服取得（#0070 が 0→1 / 1→2 / 2→3 など上昇）時、
 * Map200入場時に保存した開始座標・開始方向へ戻し、
 * カスタム移動ルートを先頭から再開します。
 * リトライでも同じMap200入場時の開始座標へ戻るため、
 * 制服取得時とリトライ時でPATROL兵の開始位置が一致します。
 * STEAL / SHIFT / moveType=0 の固定PATROL（BS/BG等）は対象外です。
 *
 * ■店舗前の青兵士：進入制止
 * Event 024～027 の真上／真下1マスへ、青服以上(#0070>=1)の
 * サヤカが入った瞬間に発動します。左右の隣接マスでは発動しません。
 * 兵士はサヤカの方を向いて警告し、会話後サヤカは
 * 入ってきた向きの真後ろへ向き直って1歩戻ります。
 * その後、兵士は会話前の向きへ戻ります。
 * 青服(#0070=1)と、緑・紫服(#0070>=2)で台詞を分けます。
 *
 * ■酒場前の青制服奪取：橋兵士だけの特殊監視
 * Event 009「ST2_B_STEAL_酒場前」の制服を奪う瞬間だけ、
 * Event 025 が左向きなら通常視界外でも発見扱いになります。
 *
 * ■決定ボタンから発見した時の向き
 * STEAL/SHIFT対象へ決定した結果、発見処理になった場合は、
 * 兵士がサヤカへ振り返った向きを維持したまま「！」を表示します。
 * MZ標準のイベント終了時の向き復元による「一度振り返って逆を向く」
 * 見え方を防ぎます。
 */

(() => {
"use strict";

const MAP_ID = 200;
const OUTFIT_VARIABLE_ID = 70;
const GUARD_NAME_RE = /^ST2_(BS|BG|[BRGP])_/i;
const ROLE_NAME_RE = /^ST2_(BS|BG|[BRGP])_(STEAL|SHIFT|PATROL)_/i;

const pluginName = "ST2_Map200_TownStealth";
const params = PluginManager.parameters(pluginName);
const NORMAL_FOUND_MESSAGE = String(params.NormalFoundMessage ?? "サヤカ！ 見つけたぞ！");
const WRONG_POST_MESSAGE_1 = String(params.WrongPostMessage1 ?? "おい、お前どこの所属だ？");
const WRONG_POST_MESSAGE_2 = String(params.WrongPostMessage2 ?? "持ち場に戻れ！");
const HIGHER_RANK_GREETING_1 = String(params.HigherRankGreeting1 ?? "お疲れ様です！");
const HIGHER_RANK_GREETING_2 = String(params.HigherRankGreeting2 ?? "異常ありません！");
const ALWAYS_MOVE_CUSTOM_ROUTES = String(params.AlwaysMoveCustomRoutes || "true") !== "false";
const BLUE_SIDE = Math.max(0, Number(params.BlueSide ?? 2));
const BLUE_BEHIND = Math.max(0, Number(params.BlueBehind ?? 0));
const BLUE_FORWARD = Math.max(0, Number(params.BlueForward ?? 4));
const GREEN_SIDE = Math.max(0, Number(params.GreenSide ?? 2));
const GREEN_BEHIND = Math.max(0, Number(params.GreenBehind ?? 0));
const GREEN_FORWARD = Math.max(0, Number(params.GreenForward ?? 4));
const PURPLE_SIDE = Math.max(0, Number(params.PurpleSide ?? 2));
const PURPLE_BEHIND = Math.max(0, Number(params.PurpleBehind ?? 0));
const PURPLE_FORWARD = Math.max(0, Number(params.PurpleForward ?? 4));
const RED_SIDE = Math.max(0, Number(params.RedSide || 1));
const RED_BEHIND = Math.max(0, Number(params.RedBehind || 1));
const RED_FORWARD = Math.max(0, Number(params.RedForward || 6));
const RED_SAFE_REGION = {
    2: Math.max(0, Number(params.RedSafeRegionDown || 10)),
    4: Math.max(0, Number(params.RedSafeRegionLeft || 20)),
    6: Math.max(0, Number(params.RedSafeRegionRight || 30)),
    8: Math.max(0, Number(params.RedSafeRegionUp || 40))
};

// Eventごとの個別「観測外Region」。
// 現在は Event030 のみ：サヤカがRegion40上にいる間、Event030の自動監視では発見しない。
const EVENT_SPECIFIC_BLIND_REGION = new Map([
    [30, 40]
]);

const ALERT_PAUSE_FRAMES = 30;
const RED_ALERT_PAUSE_FRAMES = 72;
const CHASE_SPEED = 5;
const FADE_FRAMES = 30;

const INITIAL_RETRY = { x: 1, y: 19, dir: 6 };
const BLUE_CHECKPOINT = {
    playerX: 9,
    playerY: 3,
    playerDir: 6,
    stolenGuardX: 10,
    stolenGuardY: 3
};

const GREEN_CHECKPOINT = {
    playerX: 55,
    playerY: 33,
    playerDir: 8,
    stolenGuardX: 55,
    stolenGuardY: 32
};

const PURPLE_CHECKPOINT = {
    playerX: 41,
    playerY: 4,
    playerDir: 6
};

// v4.17: チェックポイントごとのセーブ制限。座標の正本は既存の復帰定義。
const SAVE_GATE_FIELD = "_st2TownStealthSaveGate";

function atSaveCheckpoint(rank = outfitRank()) {
    // 通常服のみ、入口の縦3マスを共通のセーブ可能範囲とする。
    if (rank === 0) {
        return !!$gamePlayer && $gamePlayer.x === INITIAL_RETRY.x &&
            Math.abs($gamePlayer.y - INITIAL_RETRY.y) <= 1;
    }
    const cp = [INITIAL_RETRY, BLUE_CHECKPOINT, GREEN_CHECKPOINT, PURPLE_CHECKPOINT][rank];
    return !!cp && !!$gamePlayer &&
        $gamePlayer.x === (cp.playerX ?? cp.x) &&
        $gamePlayer.y === (cp.playerY ?? cp.y);
}

function armCheckpointSave(rank = outfitRank()) {
    if (!onTargetMap()) return;
    $gameMap[SAVE_GATE_FIELD] = { rank, departed: false };
}

function checkpointSaveGate() {
    if (!onTargetMap()) return null;
    const rank = outfitRank();
    // v4.16以前のセーブ：現在の服装の復帰座標にいる場合のみ初期許可。
    // 新しいセーブではGame_Mapに保存された状態をそのまま使う。
    if (!$gameMap[SAVE_GATE_FIELD]) {
        $gameMap[SAVE_GATE_FIELD] = { rank, departed: !atSaveCheckpoint(rank) };
    }
    return $gameMap[SAVE_GATE_FIELD];
}

function recordCheckpointDeparture() {
    const gate = checkpointSaveGate();
    if (gate && gate.rank === outfitRank() && !atSaveCheckpoint(gate.rank)) {
        gate.departed = true;
    }
}

function checkpointSaveAllowed() {
    if (!onTargetMap()) return true;
    const gate = checkpointSaveGate();
    return !!gate && gate.rank === outfitRank() && !gate.departed &&
        atSaveCheckpoint(gate.rank) && !isInputLocked() &&
        !$gameMap.isEventRunning() && !($gameMessage && $gameMessage.isBusy());
}

const BLUE_POST_STEAL_RETRY_GUARDS = [
    { eventId: 24, x: 13, y: 32, dir: 6 },
    { eventId: 25, x: 13, y: 6, dir: 6 }
];

const BLUE_025_SURPRISE_GUARD_ID = 25;
const BLUE_025_SURPRISE_MIN_X = 14;
const BLUE_025_SURPRISE_MAX_X = 16;
const BLUE_025_SURPRISE_MIN_Y = 5;
const BLUE_025_SURPRISE_MAX_Y = 7;
const BLUE_025_SURPRISE_MESSAGE_1 = "おい、お前！";
const BLUE_025_SURPRISE_MESSAGE_2 = "あんま持ち場を離れるなよ。";
const BLUE_025_SURPRISE_MESSAGE_3 = "上官にどやされるからな。";
const BLUE_025_SURPRISE_SECOND_MESSAGE_PAUSE = 30;

// 酒場前の青制服奪取だけに適用する特殊な見張り関係。
// Event IDには依存せず、確定したイベント名で関連付ける。
// 橋の交代兵が左向きの瞬間は、通常の長方形視界外でも制服奪取を目撃する。
const BLUE_STEAL_TARGET_NAME = "ST2_B_STEAL_酒場前";
const BLUE_STEAL_WATCHER_EVENT_ID = 25;
const BLUE_STEAL_WATCHER_DIRECTION = 4; // 左

const COLOR_RANK = { blue: 1, green: 2, purple: 3 };
const SELF_SWITCHES = ["A", "B", "C", "D"];
// 交代成功で消えた兵士だけは、リトライ時に復活させない。
// 対象を名前・Event ID・必要な服装ランクで限定し、その他の兵士は従来どおり復元する。
const COMPLETED_SHIFT_GUARDS = new Map([
    [12, { name: "ST2_G_SHIFT_宿舎前", minRank: 2 }],
    [13, { name: "ST2_P_SHIFT_占い館前", minRank: 3 }]
]);
const EXTRA_RESET_EVENT_IDS = [76, 77];
const AMBIENT_BALLOON_CONFIG = new Map([
    [9, 10],  // Zzz
    [11, 7]   // くしゃくしゃ
]);
const AMBIENT_BALLOON_INTERVAL_FRAMES = 76;
const EPS = 1e-9;

let guardSnapshots = new Map();
let extraResetSnapshots = new Map();
// Map200の入場時状態はGame_Map上のJSON互換データにも保持する。
// Game_MapはMZのセーブデータに含まれるため、ロード時に再利用できる。
const SNAPSHOT_FIELD = "_st2TownStealthEntryState";
const SNAPSHOT_FORMAT = 1;
let snapshotOwner = null;
let normalActorGraphic = null;
let capture = null;
let blueStoreBlock = null;
let lastStablePlayerTileKey = null;
let blue025Surprise = null;
let blue025SurpriseDone = false;
let lastBlue025SurprisePlayerTileKey = null;
let ambientBalloonTimers = new Map();

function onTargetMap() {
    return !!$gameMap && $gameMap.mapId() === MAP_ID;
}

function eventData(event) {
    return event && event.event ? event.event() : null;
}

function eventName(event) {
    const data = eventData(event);
    return data ? String(data.name || "") : "";
}

function isGuard(event) {
    if (!event || event._erased) return false;
    return GUARD_NAME_RE.test(eventName(event));
}

function guardColor(event) {
    const m = eventName(event).match(GUARD_NAME_RE);
    if (!m) return null;
    switch (m[1].toUpperCase()) {
        case "B":
        case "BS":
        case "BG": return "blue";
        case "R": return "red";
        case "G": return "green";
        case "P": return "purple";
        default: return null;
    }
}

function guardRole(event) {
    const m = eventName(event).match(ROLE_NAME_RE);
    return m ? m[2].toLowerCase() : null;
}

function storeBlockAxis(event) {
    if (!event || event._erased) return null;
    const name = eventName(event);
    if (/^ST2_BS_/i.test(name)) return "vertical";
    if (/^ST2_BG_/i.test(name)) return "horizontal";
    return null;
}

function findGuardByRole(color, role) {
    return guards().find(event => guardColor(event) === color && guardRole(event) === role) || null;
}

function findGuardByName(name) {
    const targetName = String(name || "");
    return guards().find(event => eventName(event) === targetName) || null;
}

function outfitRank() {
    return Number($gameVariables.value(OUTFIT_VARIABLE_ID) || 0);
}

function guardCanDetectPlayer(event) {
    const color = guardColor(event);
    if (color === "red") return true;
    const rank = COLOR_RANK[color] || 99;
    return outfitRank() < rank;
}

function guardIsVisuallyActive(event) {
    if (!event || event._erased || !event.page()) return false;
    if (event.isTransparent && event.isTransparent()) return false;
    const hasCharacter = !!(event.characterName && event.characterName());
    const hasTile = !!(event.tileId && event.tileId() > 0);
    return hasCharacter || hasTile;
}

function reverseDir(d) {
    return 10 - d;
}

function canCrossEdge(x, y, d) {
    const x2 = $gameMap.roundXWithDirection(x, d);
    const y2 = $gameMap.roundYWithDirection(y, d);
    return $gameMap.isValid(x2, y2) &&
           $gameMap.isPassable(x, y, d) &&
           $gameMap.isPassable(x2, y2, reverseDir(d));
}

// Map135版で実績のある「通行判定ベースの視線遮蔽」をMap200専用に流用。
function hasLOS(x0, y0, x1, y1) {
    if (x0 === x1 && y0 === y1) return true;

    const dx = x1 - x0;
    const dy = y1 - y0;
    const sx = Math.sign(dx);
    const sy = Math.sign(dy);
    const ax = Math.abs(dx);
    const ay = Math.abs(dy);
    const dirX = sx > 0 ? 6 : 4;
    const dirY = sy > 0 ? 2 : 8;

    let x = x0;
    let y = y0;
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

function insideDirectionalVision(event, sideRange, behindRange, forwardRange, x = $gamePlayer.x, y = $gamePlayer.y) {
    const dx = $gameMap.deltaX(x, event.x);
    const dy = $gameMap.deltaY(y, event.y);
    let forward = 0;
    let side = 0;

    switch (event.direction()) {
        case 2: forward = dy;  side = dx; break;
        case 4: forward = -dx; side = dy; break;
        case 6: forward = dx;  side = dy; break;
        case 8: forward = -dy; side = dx; break;
        default: return false;
    }

    return forward >= -behindRange &&
           forward <= forwardRange &&
           Math.abs(side) <= sideRange;
}

function insideBlueVision(event, x = $gamePlayer.x, y = $gamePlayer.y) {
    return insideDirectionalVision(event, BLUE_SIDE, BLUE_BEHIND, BLUE_FORWARD, x, y);
}

function insideGreenVision(event, x = $gamePlayer.x, y = $gamePlayer.y) {
    return insideDirectionalVision(event, GREEN_SIDE, GREEN_BEHIND, GREEN_FORWARD, x, y);
}

function insidePurpleVision(event, x = $gamePlayer.x, y = $gamePlayer.y) {
    return insideDirectionalVision(event, PURPLE_SIDE, PURPLE_BEHIND, PURPLE_FORWARD, x, y);
}

function insideRedVision(event, x = $gamePlayer.x, y = $gamePlayer.y) {
    const dx = $gameMap.deltaX(x, event.x);
    const dy = $gameMap.deltaY(y, event.y);
    let forward = 0;
    let side = 0;

    switch (event.direction()) {
        case 2: forward = dy;  side = dx; break;
        case 4: forward = -dx; side = dy; break;
        case 6: forward = dx;  side = dy; break;
        case 8: forward = -dy; side = dx; break;
        default: return false;
    }

    return forward >= -RED_BEHIND &&
           forward <= RED_FORWARD &&
           Math.abs(side) <= RED_SIDE;
}

function playerInRedSafeRegion(event, x = $gamePlayer.x, y = $gamePlayer.y) {
    if (!event) return false;
    const regionId = Number(RED_SAFE_REGION[event.direction()] || 0);
    if (regionId <= 0) return false;
    return $gameMap.regionId(x, y) === regionId;
}

function playerInEventSpecificBlindRegion(event, x = $gamePlayer.x, y = $gamePlayer.y) {
    if (!event) return false;
    const regionId = Number(EVENT_SPECIFIC_BLIND_REGION.get(event.eventId()) || 0);
    if (regionId <= 0) return false;
    return $gameMap.regionId(x, y) === regionId;
}

function detects(event, x = $gamePlayer.x, y = $gamePlayer.y) {
    if (!guardIsVisuallyActive(event)) return false;
    if (!guardCanDetectPlayer(event)) return false;
    if (playerInEventSpecificBlindRegion(event, x, y)) return false;

    const color = guardColor(event);
    if (color === "blue") {
        return insideBlueVision(event, x, y) &&
               hasLOS(event.x, event.y, x, y);
    }

    if (color === "green") {
        return insideGreenVision(event, x, y) &&
               hasLOS(event.x, event.y, x, y);
    }

    if (color === "purple") {
        return insidePurpleVision(event, x, y) &&
               hasLOS(event.x, event.y, x, y);
    }

    if (color === "red") {
        if (playerInRedSafeRegion(event, x, y)) return false;
        return insideRedVision(event, x, y) &&
               hasLOS(event.x, event.y, x, y);
    }

    return false;
}

function guards() {
    if (!onTargetMap()) return [];
    return $gameMap.events().filter(isGuard);
}

function findDetectingGuard(excludeEventId = 0) {
    const excludeId = Number(excludeEventId || 0);
    const found = guards().filter(event => {
        if (excludeId > 0 && event.eventId() === excludeId) return false;
        return detects(event);
    });
    if (!found.length) return null;
    found.sort((a, b) => {
        const da = Math.abs(a.x - $gamePlayer.x) + Math.abs(a.y - $gamePlayer.y);
        const db = Math.abs(b.x - $gamePlayer.x) + Math.abs(b.y - $gamePlayer.y);
        return da - db || a.eventId() - b.eventId();
    });
    return found[0];
}

// 決定ボタンでイベントを起動すると、MZ標準処理ではイベントがプレイヤーへ振り向く。
// STEAL判定では、その自動振り向き後ではなく「話しかける直前の向き」を使う。
function directionBeforeInteraction(event) {
    if (!event) return 0;
    if (event._locked && Number(event._prelockDirection || 0) > 0) {
        return Number(event._prelockDirection);
    }
    return event.direction();
}

function isBehind(event) {
    if (!event) return false;
    const px = $gamePlayer.x;
    const py = $gamePlayer.y;
    switch (directionBeforeInteraction(event)) {
        case 2: return px === event.x && py === event.y - 1;
        case 4: return px === event.x + 1 && py === event.y;
        case 6: return px === event.x - 1 && py === event.y;
        case 8: return px === event.x && py === event.y + 1;
        default: return false;
    }
}

function isBlueStealWatchedByEvent025() {
    if (!onTargetMap()) return false;
    const watcher = $gameMap.event(BLUE_STEAL_WATCHER_EVENT_ID);
    if (!watcher || watcher._erased || !watcher.page()) return false;

    // Event 025 の現在向きだけを、この特殊監視の成立条件にする。
    // 通常視界・距離・LOS・服装判定は使わない。
    return watcher.direction() === BLUE_STEAL_WATCHER_DIRECTION;
}

function specialStealWatcher(target) {
    if (!target || target.eventId() !== 9) return null;
    if (!isBlueStealWatchedByEvent025()) return null;
    return $gameMap.event(BLUE_STEAL_WATCHER_EVENT_ID);
}

function stealFailureDetector(target) {
    // 特殊な見張り条件を先に評価し、成立時は必ず橋兵士を発見者にする。
    const special = specialStealWatcher(target);
    if (special) return special;

    // 通常の青兵士視界。奪取対象自身だけは目撃者から除外する。
    return findDetectingGuard(target ? target.eventId() : 0);
}

function requiredOutfitRankForSteal(target) {
    // 制服は必ず一段ずつ取得する。
    // 青: 通常服(0) -> 青(1) / 緑: 青(1) -> 緑(2) / 紫STEALを将来使う場合: 緑(2) -> 紫(3)
    switch (guardColor(target)) {
        case "blue": return 0;
        case "green": return 1;
        case "purple": return 2;
        default: return null;
    }
}

function canChangeToOutfit(targetRank) {
    if (!onTargetMap() || capture) return false;
    const rank = Number(targetRank);
    if (!Number.isFinite(rank) || rank < 1) return false;
    return outfitRank() === rank - 1;
}

function canChangeToPurple() {
    return canChangeToOutfit(3);
}

function canStealFrom(eventId) {
    if (!onTargetMap() || capture) return false;
    const target = $gameMap.event(eventId);
    if (!target) return false;

    // Event 009 の青服奪取だけは、Event 025 が左向きなら
    // 攻撃処理へ入る前に必ず失敗扱いにする。
    if (target.eventId() === 9 && isBlueStealWatchedByEvent025()) return false;

    if (!isBehind(target)) return false;

    // 制服取得順序を固定。
    // 青は通常服だけ、緑は青服だけ。将来紫STEALを使う場合も緑服だけ。
    const requiredRank = requiredOutfitRankForSteal(target);
    if (requiredRank !== null && outfitRank() !== requiredRank) return false;

    // 決定ボタンで対象が振り向いても、背後判定は話しかける直前の向きを使う。
    // その上で、橋兵士の左向き特殊監視＋通常視界の両方を確認する。
    return !stealFailureDetector(target);
}

function guardSpeakerName(color) {
    switch (String(color || "").toLowerCase()) {
        case "blue": return "青の兵士";
        case "green": return "緑の兵士";
        case "purple": return "紫の兵士";
        case "red": return "赤の兵士";
        default: return "兵士";
    }
}

function showHigherRankGreeting(eventId = 0) {
    if (!onTargetMap() || capture) return false;
    const event = Number(eventId || 0) > 0 ? $gameMap.event(Number(eventId)) : null;
    const color = event ? guardColor(event) : null;
    $gameMessage.setSpeakerName(guardSpeakerName(color));
    $gameMessage.add(HIGHER_RANK_GREETING_1);
    $gameMessage.add(HIGHER_RANK_GREETING_2);
    return true;
}

function requestExclamation(event) {
    if (!event || !$gameTemp) return;
    $gameTemp.requestBalloon(event, 1);
    AudioManager.playSe({ name: "SE_Exclamation", volume: 80, pitch: 120, pan: 0 });
}

function clearEvent009SleepingBalloon(event) {
    // Event009のZzz（ID10）のみを対象に、未描画キューと描画中の両方を停止。
    // 直後に要求する「！」や、Event011の常時フキダシには触れない。
    ambientBalloonTimers.delete(event.eventId());

    if ($gameTemp && Array.isArray($gameTemp._balloonQueue)) {
        $gameTemp._balloonQueue = $gameTemp._balloonQueue.filter(request =>
            !(request.target === event && request.balloonId === 10)
        );
    }

    const scene = SceneManager._scene;
    const spriteset = scene && scene._spriteset;
    if (!spriteset || !Array.isArray(spriteset._balloonSprites)) return;
    for (const balloon of spriteset._balloonSprites.slice()) {
        if (balloon._balloonId === 10 && balloon._target && balloon._target._character === event) {
            spriteset.removeBalloon(balloon);
        }
    }
}

function wakeSleepingBlueGuardOnDetection(event) {
    // Event009だけ発見時に寝姿を解除し、他の青兵と同じ立ち姿で追跡させる。
    if (!event || event.eventId() !== 9 || eventName(event) !== "ST2_B_STEAL_酒場前") return;
    clearEvent009SleepingBalloon(event);
    event.setImage("Ch_People05", 4);
    event.setPattern(1);
    event.setWalkAnime(true);
    event.setStepAnime(true);
    event.setDirectionFix(false);
}

function restoreSleepingBlueGuardAfterRetry(event) {
    // MZのrefresh()はイベントページが同じ場合、グラフィックを再設定しない。
    // 発見後に立ち姿へ切り替わったEvent009を、通常服のリトライでは寝姿に戻す。
    if (!event || event.eventId() !== 9 || eventName(event) !== "ST2_B_STEAL_酒場前") return;
    if (event._pageIndex !== 0) return; // 制服取得後の倒れた画像（2ページ目）は維持
    const page = event.page();
    if (!page || !page.image) return;
    event.setImage(page.image.characterName, page.image.characterIndex);
    event.setPattern(page.image.pattern);
    event.setWalkAnime(page.walkAnime);
    event.setStepAnime(page.stepAnime);
    event.setDirectionFix(page.directionFix);
}

function startDetection(event) {
    if (!onTargetMap() || capture || !event) return false;
    const color = guardColor(event);
    const detectedOutfitRank = outfitRank();
    capture = {
        guardId: event.eventId(),
        guardColor: color,
        detectedOutfitRank,
        phase: color === "red" ? "red_alert_wait" : "alert_wait",
        timer: color === "red" ? RED_ALERT_PAUSE_FRAMES : ALERT_PAUSE_FRAMES,
        messageIssued: false,
        stalled: 0
    };

    // Event009だけは、発見した瞬間に「寝ている状態」から起床させる。
    // 向き固定を解除してから振り向くことで、サヤカの方を向ける。
    wakeSleepingBlueGuardOnDetection(event);

    // 発見者はまずサヤカの方へ振り返ってから「！」を出す。
    event.turnTowardCharacter($gamePlayer);

    // 決定ボタンで起動したイベントは、MZ標準の unlock() で
    // イベント開始前の向きへ戻される。発見処理へ入った場合だけ
    // その復元を無効化し、振り返った向きを「！」表示中も維持する。
    // 背後判定自体は canStealFrom() 実行時点で _prelockDirection を
    // 参照済みなので、ここで0にしても奪取判定には影響しない。
    if (event._locked && Number(event._prelockDirection || 0) > 0) {
        event._prelockDirection = 0;
    }

    requestExclamation(event);
    return true;
}

function forceDetect(eventId) {
    if (!onTargetMap() || capture) return false;
    const event = $gameMap.event(Number(eventId));
    if (!event) return false;
    return startDetection(event);
}

function forceRelevantDetection(fallbackEventId) {
    if (!onTargetMap() || capture) return false;

    const target = $gameMap.event(Number(fallbackEventId));
    const detector = target ? stealFailureDetector(target) : findDetectingGuard();
    if (detector) return startDetection(detector);

    // 背後以外からSTEAL対象へ決定した場合など、目撃者がいない失敗は
    // 従来どおり対象兵本人が発見者になる。
    return forceDetect(fallbackEventId);
}

// ランタイムの一時状態だけをクリアする。リトライに必要な正本スナップショットとは別管理。
function clearTemporaryState() {
    capture = null;
    blueStoreBlock = null;
    lastStablePlayerTileKey = null;
    blue025Surprise = null;
    blue025SurpriseDone = false;
    lastBlue025SurprisePlayerTileKey = null;
    ambientBalloonTimers = new Map();
}

// 保存可能なプレーンデータに変換してGame_Mapへ記録。
// セーブ前の兵士が巡回中でも、ここにある「Map200入場時」の配置は変わらない。
function persistEntrySnapshots() {
    if (!onTargetMap()) return;
    $gameMap[SNAPSHOT_FIELD] = {
        format: SNAPSHOT_FORMAT,
        mapId: MAP_ID,
        guards: [...guardSnapshots.entries()].map(([id, snap]) => [id, {
            ...snap,
            selfSwitches: { ...snap.selfSwitches }
        }]),
        extraEvents: [...extraResetSnapshots.entries()].map(([id, snap]) => [id, { ...snap }]),
        normalActorGraphic: normalActorGraphic ? { ...normalActorGraphic } : null
    };
    snapshotOwner = $gameMap;
}

function restorePersistedSnapshots(data) {
    if (!data || data.format !== SNAPSHOT_FORMAT || data.mapId !== MAP_ID ||
        !Array.isArray(data.guards) || !Array.isArray(data.extraEvents) ||
        data.guards.length === 0) return false;

    // マップ編集で巡回兵が追加・削除された場合、旧スナップショットを流用しない。
    const mapGuardDefinitions = ($dataMap && $dataMap.events || []).filter(
        e => e && GUARD_NAME_RE.test(String(e.name || ""))
    );
    if (data.guards.length !== mapGuardDefinitions.length) return false;

    const restoredGuards = new Map();
    for (const entry of data.guards) {
        if (!Array.isArray(entry) || entry.length !== 2) return false;
        const id = Number(entry[0]);
        const snap = entry[1];
        if (!Number.isInteger(id) || !snap || typeof snap !== "object" ||
            !Number.isFinite(snap.x) || !Number.isFinite(snap.y) ||
            !snap.selfSwitches) return false;
        const event = $gameMap.event(id);
        // セーブ後にマップを編集してイベントID/名称が変わった場合は流用しない。
        const definition = $dataMap && $dataMap.events && $dataMap.events[id];
        if (!event || !GUARD_NAME_RE.test(eventName(event)) ||
            !definition || definition.x !== snap.x || definition.y !== snap.y) return false;
        restoredGuards.set(id, {
            ...snap,
            selfSwitches: { ...snap.selfSwitches }
        });
    }

    const restoredExtra = new Map();
    for (const entry of data.extraEvents) {
        if (!Array.isArray(entry) || entry.length !== 2) return false;
        const id = Number(entry[0]);
        const snap = entry[1];
        if (!Number.isInteger(id) || !snap || typeof snap !== "object" ||
            !Number.isFinite(snap.x) || !Number.isFinite(snap.y)) return false;
        const definition = $dataMap && $dataMap.events && $dataMap.events[id];
        if (!$gameMap.event(id) || !definition ||
            definition.x !== snap.x || definition.y !== snap.y) return false;
        restoredExtra.set(id, { ...snap });
    }

    guardSnapshots = restoredGuards;
    extraResetSnapshots = restoredExtra;
    normalActorGraphic = data.normalActorGraphic ? { ...data.normalActorGraphic } : null;
    return true;
}

// v4.12以前のセーブには入場時スナップショットが存在しない。
// ロード済みのGame_Event.x/yは巡回途中の座標かもしれないので、絶対にそこから記録しない。
// $dataMapのイベント定義（エディタ上の開始座標）を復帰先の正本とする。
function rebuildSnapshotsFromMapData() {
    guardSnapshots = new Map();
    extraResetSnapshots = new Map();
    normalActorGraphic = null;
    if (!$dataMap || !Array.isArray($dataMap.events)) return false;

    for (const data of $dataMap.events) {
        if (!data || !GUARD_NAME_RE.test(String(data.name || ""))) continue;
        const event = $gameMap.event(data.id);
        if (!event) continue;
        const page = event.page() || (data.pages && data.pages[0]);
        const image = page && page.image;
        const selfSwitches = {};
        for (const letter of SELF_SWITCHES) {
            selfSwitches[letter] = !!$gameSelfSwitches.value([MAP_ID, data.id, letter]);
        }
        guardSnapshots.set(data.id, {
            x: data.x,
            y: data.y,
            direction: image ? image.direction : 2,
            moveSpeed: page ? page.moveSpeed : 3,
            moveFrequency: page ? page.moveFrequency : 3,
            through: page ? !!page.through : false,
            transparent: false,
            opacity: 255,
            blendMode: 0,
            selfSwitches
        });
    }

    for (const id of EXTRA_RESET_EVENT_IDS) {
        const data = $dataMap.events[id];
        const event = $gameMap.event(id);
        if (!data || !event) continue;
        const page = event.page() || (data.pages && data.pages[0]);
        const image = page && page.image;
        extraResetSnapshots.set(id, {
            x: data.x,
            y: data.y,
            direction: image ? image.direction : 2,
            moveSpeed: page ? page.moveSpeed : 3,
            moveFrequency: page ? page.moveFrequency : 3
        });
    }

    const actor = $gameActors.actor(1);
    if (actor && outfitRank() === 0) {
        normalActorGraphic = {
            characterName: actor.characterName(),
            characterIndex: actor.characterIndex()
        };
    }
    return guardSnapshots.size > 0;
}

// ロード後はGame_Map.setup()を通らない場合がある。
// Game_Mapインスタンスの切り替わりを検知し、保存済みの入場状態を復元する。
function ensureEntrySnapshots() {
    if (!onTargetMap() || (snapshotOwner === $gameMap && guardSnapshots.size > 0)) return;
    clearTemporaryState();
    guardSnapshots = new Map();
    extraResetSnapshots = new Map();
    normalActorGraphic = null;

    if (!restorePersistedSnapshots($gameMap[SNAPSHOT_FIELD])) {
        // 旧セーブ互換: 巡回後の現在座標ではなくMap200の配置データから組み立てる。
        if (!rebuildSnapshotsFromMapData()) return;
        persistEntrySnapshots();
    } else {
        snapshotOwner = $gameMap;
    }
}

function snapshotExtraResetEvents() {
    extraResetSnapshots = new Map();

    for (const id of EXTRA_RESET_EVENT_IDS) {
        const event = $gameMap.event(id);
        if (!event) continue;

        extraResetSnapshots.set(id, {
            x: event.x,
            y: event.y,
            direction: event.direction(),
            moveSpeed: event.moveSpeed(),
            moveFrequency: event.moveFrequency()
        });
    }
}

function snapshotGuards() {
    guardSnapshots = new Map();
    for (const event of guards()) {
        const id = event.eventId();
        const selfSwitches = {};
        for (const letter of SELF_SWITCHES) {
            selfSwitches[letter] = !!$gameSelfSwitches.value([MAP_ID, id, letter]);
        }
        guardSnapshots.set(id, {
            x: event.x,
            y: event.y,
            direction: event.direction(),
            moveSpeed: event.moveSpeed(),
            moveFrequency: event.moveFrequency(),
            through: event.isThrough(),
            transparent: event.isTransparent(),
            opacity: event.opacity(),
            blendMode: event.blendMode(),
            selfSwitches
        });
    }

    const actor = $gameActors.actor(1);
    if (actor && outfitRank() === 0) {
        normalActorGraphic = {
            characterName: actor.characterName(),
            characterIndex: actor.characterIndex()
        };
    }
}

function restoreGuardToSnapshot(event, snap) {
    if (!event || !snap) return;
    const id = event.eventId();

    // 交代済みの進行フラグだけ保持する（AがOFFなら従来どおり初期値へ）。
    const completedShift = COMPLETED_SHIFT_GUARDS.get(id);
    const preserveShiftA = !!completedShift &&
        eventName(event) === completedShift.name &&
        outfitRank() >= completedShift.minRank &&
        !!$gameSelfSwitches.value([MAP_ID, id, "A"]);

    for (const letter of SELF_SWITCHES) {
        const restored = letter === "A" && preserveShiftA ? true : !!snap.selfSwitches[letter];
        $gameSelfSwitches.setValue([MAP_ID, id, letter], restored);
    }

    event.refresh();
    event.locate(snap.x, snap.y);
    event.setDirection(snap.direction);
    event.setMoveSpeed(snap.moveSpeed);
    event.setMoveFrequency(snap.moveFrequency);
    event.setThrough(snap.through);
    event.setTransparent(snap.transparent);
    event.setOpacity(snap.opacity);
    event.setBlendMode(snap.blendMode);

    // 強制移動・待機を捨て、現在ページの自律移動を先頭から再開。
    restartCurrentPageMoveRoute(event);
    restoreSleepingBlueGuardAfterRetry(event);
}

function restartCurrentPageMoveRoute(event) {
    if (!event) return;
    event._moveRouteForcing = false;
    event._originalMoveRoute = null;
    event._originalMoveRouteIndex = 0;
    event._moveRouteIndex = 0;
    event._waitCount = 0;
    event._stopCount = 0;
    if (event.page() && event.page().moveRoute) {
        event._moveRoute = event.page().moveRoute;
    }
}

function isMovingPatrolGuard(event) {
    if (!event || event._erased || !event.page()) return false;
    if (guardRole(event) !== "patrol") return false;
    return Number(event.page().moveType || 0) === 3;
}

// 制服取得時に、実際に動いている PATROL 兵だけを
// Map200入場時に保存した開始座標・開始方向へ戻し、
// 現在ページのカスタム移動ルートを先頭から再開する。
// STEAL / SHIFT / moveType=0 の固定PATROL（BS/BG等）は対象外。
function resetMovingPatrolGuardsToStart() {
    if (!onTargetMap()) return;
    ensureEntrySnapshots();

    for (const [id, snap] of guardSnapshots.entries()) {
        const event = $gameMap.event(id);
        if (!event) continue;

        // 服装変数変更後の現在ページを先に反映。
        event.refresh();

        if (!isMovingPatrolGuard(event)) continue;

        event.locate(snap.x, snap.y);
        event.setDirection(snap.direction);
        event.setMoveSpeed(snap.moveSpeed);
        event.setMoveFrequency(snap.moveFrequency);
        restartCurrentPageMoveRoute(event);
    }
}

function resetExtraEventsToStart() {
    if (!onTargetMap()) return;
    ensureEntrySnapshots();

    for (const [id, snap] of extraResetSnapshots.entries()) {
        const event = $gameMap.event(id);
        if (!event) continue;

        event.refresh();
        event.locate(snap.x, snap.y);
        event.setDirection(snap.direction);
        event.setMoveSpeed(snap.moveSpeed);
        event.setMoveFrequency(snap.moveFrequency);

        // 現在ページがカスタム移動なら、開始位置から移動ルート先頭へ戻す。
        if (event.page() && Number(event.page().moveType || 0) === 3) {
            restartCurrentPageMoveRoute(event);
        }
    }
}

function restoreAllGuards() {
    for (const [id, snap] of guardSnapshots.entries()) {
        restoreGuardToSnapshot($gameMap.event(id), snap);
    }
}

function restorePlayerGraphic(rank) {
    const actor = $gameActors.actor(1);
    if (!actor) return;

    if (rank >= 3) {
        actor.setCharacterImage("Ch_People05", 5);
    } else if (rank >= 2) {
        actor.setCharacterImage("Ch_People05", 6);
    } else if (rank >= 1) {
        actor.setCharacterImage("Ch_People05", 4);
    } else if (normalActorGraphic) {
        actor.setCharacterImage(normalActorGraphic.characterName, normalActorGraphic.characterIndex);
    }
    $gamePlayer.refresh();
}

function restoreBluePostStealRetryGuards() {
    for (const data of BLUE_POST_STEAL_RETRY_GUARDS) {
        const event = $gameMap.event(data.eventId);
        if (!event) continue;
        event.refresh();
        event.locate(data.x, data.y);
        event.setDirection(data.dir);
    }
}

function resetToCheckpoint() {
    if (!onTargetMap()) return;
    ensureEntrySnapshots();

    restoreAllGuards();
    resetExtraEventsToStart();

    const rank = outfitRank();
    restorePlayerGraphic(rank);

    if (rank >= 1) {
        restoreBluePostStealRetryGuards();
    }

    if (rank >= 2) {
        const blueKnocked = findGuardByRole("blue", "steal");
        if (blueKnocked) {
            blueKnocked.refresh();
            blueKnocked.locate(BLUE_CHECKPOINT.stolenGuardX, BLUE_CHECKPOINT.stolenGuardY);
        }

        const greenKnocked = findGuardByRole("green", "steal");
        if (greenKnocked) {
            greenKnocked.refresh();
            greenKnocked.locate(GREEN_CHECKPOINT.stolenGuardX, GREEN_CHECKPOINT.stolenGuardY);
        }

        const checkpoint = rank >= 3 ? PURPLE_CHECKPOINT : GREEN_CHECKPOINT;
        $gamePlayer.locate(checkpoint.playerX, checkpoint.playerY);
        $gamePlayer.setDirection(checkpoint.playerDir);
    } else if (rank >= 1) {
        const blueKnocked = findGuardByRole("blue", "steal");
        if (blueKnocked) {
            blueKnocked.refresh();
            blueKnocked.locate(BLUE_CHECKPOINT.stolenGuardX, BLUE_CHECKPOINT.stolenGuardY);
        }
        $gamePlayer.locate(BLUE_CHECKPOINT.playerX, BLUE_CHECKPOINT.playerY);
        $gamePlayer.setDirection(BLUE_CHECKPOINT.playerDir);
    } else {
        $gamePlayer.locate(INITIAL_RETRY.x, INITIAL_RETRY.y);
        $gamePlayer.setDirection(INITIAL_RETRY.dir);
    }

    blueStoreBlock = null;
    lastStablePlayerTileKey = playerTileKey();
    // 捕獲リトライによる既存の復帰処理完了後だけ再解禁。
    armCheckpointSave(rank);
}

function beginChase() {
    const guard = $gameMap.event(capture.guardId);
    if (!guard) {
        capture = null;
        return;
    }
    guard.setMoveSpeed(CHASE_SPEED);
    guard.setMoveFrequency(6);
    capture.pendingMoveDir = 0;
    capture.phase = "chase";
}

function beginCaughtMessage(guard) {
    capture.phase = "caught_message";
    capture.messageIssued = true;

    if (guard) {
        guard.turnTowardCharacter($gamePlayer);
        $gamePlayer.turnTowardCharacter(guard);
    }

    if (capture.guardColor === "red" && Number(capture.detectedOutfitRank || 0) >= 1) {
        $gameMessage.setSpeakerName("赤の兵士");
        $gameMessage.add("おや？ 君の持ち場はここではないな？");
        $gameMessage.add("持ち場に戻りなさい。");
    } else {
        $gameMessage.setSpeakerName("サヤカ");
        $gameMessage.add("……っ！");
    }
}

function updateChase() {
    const guard = $gameMap.event(capture.guardId);
    if (!guard) {
        capture = null;
        return;
    }

    const dist = Math.abs(guard.x - $gamePlayer.x) + Math.abs(guard.y - $gamePlayer.y);
    if (dist <= 1) {
        capture.pendingMoveDir = 0;
        // 捕獲成立時は、最後に必ずサヤカの方向へ向き直してから台詞へ。
        guard.turnTowardCharacter($gamePlayer);
        beginCaughtMessage(guard);
        return;
    }

    if (guard.isMoving()) return;

    // 直前フレームで「次に進む方向」へ向きを変えた場合は、
    // その向きが1フレーム描画されてから実際の1歩を開始する。
    // これにより、高速追跡でも「上を向いたまま横へ滑る」ように見えるのを防ぐ。
    if (Number(capture.pendingMoveDir || 0) > 0) {
        const pendingDir = Number(capture.pendingMoveDir);
        capture.pendingMoveDir = 0;
        guard.moveStraight(pendingDir);
        capture.stalled = 0;
        return;
    }

    const dir = guard.findDirectionTo($gamePlayer.x, $gamePlayer.y);
    if (dir > 0) {
        if (guard.direction() !== dir) {
            // 移動と同フレームに向きを変えるのではなく、先に向きを確定して1フレーム見せる。
            guard.setDirection(dir);
            capture.pendingMoveDir = dir;
            return;
        }

        guard.moveStraight(dir);
        capture.stalled = 0;
    } else {
        capture.pendingMoveDir = 0;
        capture.stalled++;
        // 操作はロック済み。経路が一時的に塞がれていても毎フレーム再探索する。
    }
}

function updateCapture() {
    if (!capture) return;

    switch (capture.phase) {
        case "red_alert_wait":
            if (capture.timer > 0) {
                capture.timer--;
                return;
            }
            if (Number(capture.detectedOutfitRank || 0) === 0) {
                $gameMessage.setSpeakerName("赤の兵士");
                $gameMessage.add(NORMAL_FOUND_MESSAGE);
                capture.phase = "red_found_message";
                capture.messageIssued = true;
            } else {
                beginChase();
            }
            return;

        case "red_found_message":
            if ($gameMessage.isBusy()) return;
            beginChase();
            return;

        case "alert_wait":
            if (capture.timer > 0) {
                capture.timer--;
                return;
            }
            $gameMessage.setSpeakerName(guardSpeakerName(capture.guardColor));
            if (Number(capture.detectedOutfitRank || 0) === 0) {
                $gameMessage.add(NORMAL_FOUND_MESSAGE);
            } else {
                $gameMessage.add(WRONG_POST_MESSAGE_1);
                $gameMessage.add(WRONG_POST_MESSAGE_2);
            }
            capture.phase = "alert_message";
            capture.messageIssued = true;
            return;

        case "alert_message":
            if ($gameMessage.isBusy()) return;
            beginChase();
            return;

        case "chase":
            updateChase();
            return;

        case "caught_message":
            if ($gameMessage.isBusy()) return;
            $gameScreen.startFadeOut(FADE_FRAMES);
            capture.phase = "fade_out";
            capture.timer = FADE_FRAMES;
            return;

        case "fade_out":
            if (capture.timer > 0) {
                capture.timer--;
                return;
            }
            resetToCheckpoint();
            $gameScreen.startFadeIn(FADE_FRAMES);
            capture.phase = "fade_in";
            capture.timer = FADE_FRAMES;
            return;

        case "fade_in":
            if (capture.timer > 0) {
                capture.timer--;
                return;
            }
            capture = null;
            return;
    }
}

function inBlue025SurpriseArea() {
    return $gamePlayer.x >= BLUE_025_SURPRISE_MIN_X &&
           $gamePlayer.x <= BLUE_025_SURPRISE_MAX_X &&
           $gamePlayer.y >= BLUE_025_SURPRISE_MIN_Y &&
           $gamePlayer.y <= BLUE_025_SURPRISE_MAX_Y;
}

function blue025SurpriseDistance(guard) {
    return Math.abs(guard.x - $gamePlayer.x) + Math.abs(guard.y - $gamePlayer.y);
}

function recordBlue025SurpriseTrail(guard) {
    if (!blue025Surprise || !guard) return;
    const trail = blue025Surprise.trail;
    const last = trail[trail.length - 1];
    if (!last || last.x !== guard.x || last.y !== guard.y) {
        trail.push({ x: guard.x, y: guard.y });
    }
}

function blue025ReturnStep(guard) {
    if (!blue025Surprise || !guard) return false;
    const index = blue025Surprise.returnIndex;
    if (index < 0) return false;

    const target = blue025Surprise.trail[index];
    if (!target) return false;

    if (guard.x === target.x && guard.y === target.y) {
        blue025Surprise.returnIndex--;
        return true;
    }

    const dx = target.x - guard.x;
    const dy = target.y - guard.y;
    let dir = 0;
    if (dx === 1 && dy === 0) dir = 6;
    else if (dx === -1 && dy === 0) dir = 4;
    else if (dx === 0 && dy === 1) dir = 2;
    else if (dx === 0 && dy === -1) dir = 8;
    else {
        // 記録済み経路が連続していない場合は、1つ前の実通過地点へ直接復帰せず、
        // 安全のため最短経路で1歩だけ進める。
        dir = guard.findDirectionTo(target.x, target.y);
    }

    if (dir <= 0) return false;
    guard.setDirection(dir);
    guard.moveStraight(dir);
    return true;
}

function blue025MoveTowardTarget(guard, targetX, targetY) {
    if (!guard || guard.isMoving()) return false;

    if (Number(blue025Surprise.pendingMoveDir || 0) > 0) {
        const pendingDir = Number(blue025Surprise.pendingMoveDir);
        blue025Surprise.pendingMoveDir = 0;
        guard.moveStraight(pendingDir);
        return true;
    }

    const dir = guard.findDirectionTo(targetX, targetY);
    if (dir <= 0) return false;

    if (guard.direction() !== dir) {
        guard.setDirection(dir);
        blue025Surprise.pendingMoveDir = dir;
        return true;
    }

    guard.moveStraight(dir);
    return true;
}

function startBlue025Surprise() {
    if (!onTargetMap() || blue025SurpriseDone || blue025Surprise || capture || blueStoreBlock) return false;
    if (outfitRank() !== 1) return false;

    const guard = $gameMap.event(BLUE_025_SURPRISE_GUARD_ID);
    if (!guard || !guardIsVisuallyActive(guard)) return false;

    blue025SurpriseDone = true;
    blue025Surprise = {
        guardId: guard.eventId(),
        originX: guard.x,
        originY: guard.y,
        originDirection: guard.direction(),
        originMoveSpeed: guard.moveSpeed(),
        originMoveFrequency: guard.moveFrequency(),
        originThrough: guard.isThrough(),
        trail: [{ x: guard.x, y: guard.y }],
        returnIndex: -1,
        phase: "alert_wait",
        timer: ALERT_PAUSE_FRAMES
    };

    // ① 通常発見時と同じタイミング：
    // 「！」を出して30フレーム待ってから「おい、お前！」
    guard.turnTowardCharacter($gamePlayer);
    requestExclamation(guard);
    return true;
}

function updateBlue025Surprise() {
    if (!blue025Surprise) return;

    const guard = $gameMap.event(blue025Surprise.guardId);
    if (!guard) {
        blue025Surprise = null;
        return;
    }

    switch (blue025Surprise.phase) {
        case "alert_wait":
            // 通常の青兵発見時「サヤカ！ 見つけたぞ！」と同じ30F待機。
            if (blue025Surprise.timer > 0) {
                blue025Surprise.timer--;
                return;
            }

            $gameMessage.setSpeakerName("兵士");
            $gameMessage.add(BLUE_025_SURPRISE_MESSAGE_1);
            blue025Surprise.phase = "message1";
            return;

        case "message1":
            if ($gameMessage.isBusy()) return;

            // ② 「おい、お前！」の後、サヤカの隣1マスまで接近。
            guard.setMoveSpeed(CHASE_SPEED);
            guard.setMoveFrequency(6);
            blue025Surprise.phase = "approach";
            return;

        case "approach": {
            if (guard.isMoving()) return;
            recordBlue025SurpriseTrail(guard);

            const dist = blue025SurpriseDistance(guard);

            // マンハッタン距離1 = サヤカの上下左右いずれか隣のマス。
            if (dist === 1) {
                guard.turnTowardCharacter($gamePlayer);
                blue025Surprise.phase = "pause_before_message2";
                blue025Surprise.timer = BLUE_025_SURPRISE_SECOND_MESSAGE_PAUSE;
                return;
            }

            const dir = guard.findDirectionTo($gamePlayer.x, $gamePlayer.y);
            if (dir > 0) {
                guard.setDirection(dir);
                guard.moveStraight(dir);
            }
            return;
        }

        case "pause_before_message2":
            // ③ 隣まで来てから一拍置く。
            if (blue025Surprise.timer > 0) {
                blue025Surprise.timer--;
                return;
            }

            guard.turnTowardCharacter($gamePlayer);
            $gameMessage.setSpeakerName("兵士");
            $gameMessage.add(BLUE_025_SURPRISE_MESSAGE_2);
            blue025Surprise.phase = "message2a";
            return;

        case "message2a":
            if ($gameMessage.isBusy()) return;

            $gameMessage.setSpeakerName("兵士");
            $gameMessage.add(BLUE_025_SURPRISE_MESSAGE_3);
            blue025Surprise.phase = "message2b";
            return;

        case "message2b":
            if ($gameMessage.isBusy()) return;

            // ④ 接近時の実通過経路を逆順に戻る。
            recordBlue025SurpriseTrail(guard);
            blue025Surprise.returnIndex = blue025Surprise.trail.length - 2;

            // 戻りだけ速度4。
            guard.setMoveSpeed(4);
            guard.setThrough(true);

            blue025Surprise.phase = "return";
            return;

        case "return":
            if (guard.isMoving()) return;

            if (blue025Surprise.returnIndex >= 0) {
                blue025ReturnStep(guard);
                return;
            }

            if (guard.x === blue025Surprise.originX && guard.y === blue025Surprise.originY) {
                guard.setThrough(blue025Surprise.originThrough);
                guard.setMoveSpeed(blue025Surprise.originMoveSpeed);
                guard.setMoveFrequency(blue025Surprise.originMoveFrequency);
                guard.setDirection(blue025Surprise.originDirection);
                blue025Surprise = null;
                lastStablePlayerTileKey = playerTileKey();
                return;
            }

            // 保険：通常は記録経路の逆再生で元位置へ戻る。
            guard.locate(blue025Surprise.originX, blue025Surprise.originY);
            guard.setThrough(blue025Surprise.originThrough);
            guard.setMoveSpeed(blue025Surprise.originMoveSpeed);
            guard.setMoveFrequency(blue025Surprise.originMoveFrequency);
            guard.setDirection(blue025Surprise.originDirection);
            blue025Surprise = null;
            lastStablePlayerTileKey = playerTileKey();
            return;
    }
}

function updateBlue025SurpriseDetection() {
    if (!onTargetMap() || blue025SurpriseDone || blue025Surprise || capture || blueStoreBlock) return false;
    if (outfitRank() !== 1) return false;
    if ($gameMap.isEventRunning()) return false;
    if ($gameMessage && $gameMessage.isBusy()) return false;
    if ($gamePlayer.isMoving()) return false;

    const currentKey = `${$gamePlayer.x},${$gamePlayer.y}`;

    if (lastBlue025SurprisePlayerTileKey === null) {
        lastBlue025SurprisePlayerTileKey = currentKey;
        return false;
    }

    if (currentKey === lastBlue025SurprisePlayerTileKey) return false;
    lastBlue025SurprisePlayerTileKey = currentKey;

    if (!inBlue025SurpriseArea()) return false;
    return startBlue025Surprise();
}

function playerTileKey() {
    if (!$gamePlayer) return "";
    return `${$gamePlayer.x},${$gamePlayer.y}`;
}

function adjacentStoreBlockGuard() {
    if (!onTargetMap() || outfitRank() < 1) return null;

    // Event IDではなくイベント名で自動判定。
    // BS = 上下1マス / BG = 左右1マス。
    for (const event of $gameMap.events()) {
        const axis = storeBlockAxis(event);
        if (!axis) continue;
        if (!guardIsVisuallyActive(event)) continue;

        if (axis === "vertical") {
            if ($gamePlayer.x !== event.x) continue;
            if (Math.abs($gamePlayer.y - event.y) !== 1) continue;
            return event;
        }

        if (axis === "horizontal") {
            if ($gamePlayer.y !== event.y) continue;
            if (Math.abs($gamePlayer.x - event.x) !== 1) continue;
            return event;
        }
    }
    return null;
}

function bsConversationPage(event) {
    const data = eventData(event);
    if (!data || !Array.isArray(data.pages)) return null;

    // ページ番号には依存せず、
    // 「変数 #0070 ST2_城下町ステルス_服装 >= 1」の会話ページを正本として探す。
    return data.pages.find(page => {
        const c = page && page.conditions;
        return !!c &&
               c.variableValid === true &&
               Number(c.variableId) === OUTFIT_VARIABLE_ID &&
               Number(c.variableValue) === 1;
    }) || null;
}

function bsConversationFromEventPage(event, rank) {
    const page = bsConversationPage(event);
    if (!page || !Array.isArray(page.list)) return null;

    const list = page.list;
    const targetScript = `$gameVariables.value(70) === ${Number(rank)}`;

    // 青・緑・紫は「それ以外」を使わず、同一ページ内の独立条件分岐。
    // 現在の服装値と一致する分岐だけを探す。
    let conditionIndex = -1;
    let endIndex = -1;

    for (let i = 0; i < list.length; i++) {
        const command = list[i];
        if (!command || command.code !== 111 || !Array.isArray(command.parameters)) continue;

        const script = String(command.parameters[1] || "").trim();
        if (script === targetScript) {
            conditionIndex = i;
            break;
        }
    }

    if (conditionIndex < 0) return null;

    const conditionIndent = Number(list[conditionIndex].indent || 0);
    for (let i = conditionIndex + 1; i < list.length; i++) {
        const command = list[i];
        if (!command) continue;
        if (command.code === 412 && Number(command.indent || 0) === conditionIndent) {
            endIndex = i;
            break;
        }
    }

    if (endIndex < 0) return null;

    const lines = [];
    let speakerName = "兵士";

    for (let i = conditionIndex + 1; i < endIndex; i++) {
        const command = list[i];
        if (!command) continue;

        if (command.code === 101 && Array.isArray(command.parameters)) {
            const name = String(command.parameters[4] || "");
            if (name) speakerName = name;
        }

        if (command.code === 401 && Array.isArray(command.parameters)) {
            lines.push(String(command.parameters[0] || ""));
        }
    }

    if (lines.length === 0) return null;
    return { speakerName, lines };
}

function startBlueStoreBlock(event) {
    if (!event || blueStoreBlock || capture) return false;

    let guardFaceDir = event.direction();
    if ($gamePlayer.x < event.x) {
        guardFaceDir = 4;
    } else if ($gamePlayer.x > event.x) {
        guardFaceDir = 6;
    } else if ($gamePlayer.y < event.y) {
        guardFaceDir = 8;
    } else if ($gamePlayer.y > event.y) {
        guardFaceDir = 2;
    }

    const playerEntryDirection = $gamePlayer.direction();
    const pushBackDir = reverseDir(playerEntryDirection);
    const originalDirection = event.direction();

    blueStoreBlock = {
        guardId: event.eventId(),
        originalDirection,
        pushBackDir,
        phase: "message"
    };

    // ① 兵士がサヤカの方を向いて警告。
    event.setDirection(guardFaceDir);

    const conversation = bsConversationFromEventPage(event, outfitRank());
    if (!conversation) {
        // 正本ページが見つからない場合は、古い固定文へ戻さず処理自体を開始しない。
        // これにより会話文の二重管理を発生させない。
        blueStoreBlock = null;
        event.setDirection(originalDirection);
        return false;
    }

    $gameMessage.setSpeakerName(conversation.speakerName);
    for (const line of conversation.lines) {
        $gameMessage.add(line);
    }
    return true;
}

function updateBlueStoreBlock() {
    if (!blueStoreBlock) return;

    const guard = $gameMap.event(blueStoreBlock.guardId);
    if (!guard) {
        blueStoreBlock = null;
        lastStablePlayerTileKey = playerTileKey();
        return;
    }

    switch (blueStoreBlock.phase) {
        case "message":
            if ($gameMessage && $gameMessage.isBusy()) return;

            // ② 会話後、サヤカは入ってきた向きの真後ろへ向き直って1歩戻る。
            $gamePlayer.setDirection(blueStoreBlock.pushBackDir);
            $gamePlayer.moveStraight(blueStoreBlock.pushBackDir);
            blueStoreBlock.phase = "push_wait";
            return;

        case "push_wait":
            if ($gamePlayer.isMoving()) return;

            // ③ 兵士は会話前の向きへ戻る。
            guard.setDirection(blueStoreBlock.originalDirection);
            blueStoreBlock = null;
            lastStablePlayerTileKey = playerTileKey();
            return;
    }
}

function updateBlueStoreBlockDetection() {
    if (!onTargetMap() || capture || blueStoreBlock) return false;
    if (outfitRank() < 1) return false;
    if ($gameMap.isEventRunning()) return false;
    if ($gameMessage && $gameMessage.isBusy()) return false;
    if ($gamePlayer.isMoving()) return false;

    const currentKey = playerTileKey();

    // 初回フレームやリトライ直後は、現在地を基準点として記録するだけ。
    if (lastStablePlayerTileKey === null) {
        lastStablePlayerTileKey = currentKey;
        return false;
    }

    // 「隣に居続ける」ではなく、「そのマスへ入った瞬間」だけ発動。
    if (currentKey === lastStablePlayerTileKey) return false;
    lastStablePlayerTileKey = currentKey;

    const guard = adjacentStoreBlockGuard();
    return guard ? startBlueStoreBlock(guard) : false;
}

function ambientBalloonShouldLoop(event) {
    if (!event || event._erased || !event.page()) return false;
    if (!AMBIENT_BALLOON_CONFIG.has(event.eventId())) return false;

    // 009 / 011 とも「殴る前」は1ページ目（pageIndex 0）。
    // 殴って制服変数が上がると2ページ目へ切り替わるため、その時点で停止。
    return Number(event._pageIndex) === 0;
}

function updateAmbientBalloons() {
    if (!onTargetMap()) return;

    // 発見・特殊接近・押し戻し・通常イベント・メッセージ中は、
    // 「！」等の別ふきだしと競合しないよう新規要求を出さない。
    if (capture || blue025Surprise || blueStoreBlock) return;
    if ($gameMap.isEventRunning()) return;
    if ($gameMessage && $gameMessage.isBusy()) return;

    for (const [eventId, balloonId] of AMBIENT_BALLOON_CONFIG.entries()) {
        const event = $gameMap.event(eventId);

        if (!ambientBalloonShouldLoop(event)) {
            ambientBalloonTimers.delete(eventId);
            continue;
        }

        let timer = Number(ambientBalloonTimers.get(eventId) || 0);
        if (timer <= 0) {
            if ($gameTemp) $gameTemp.requestBalloon(event, balloonId);
            timer = AMBIENT_BALLOON_INTERVAL_FRAMES;
        } else {
            timer -= 1;
        }
        ambientBalloonTimers.set(eventId, timer);
    }
}

function updateDetection() {
    if (!onTargetMap() || capture) return;
    if ($gameMap.isEventRunning()) return;
    if ($gameMessage && $gameMessage.isBusy()) return;

    const detector = findDetectingGuard();
    if (detector) startDetection(detector);
}

function update() {
    if (!onTargetMap()) return;
    ensureEntrySnapshots();

    if (capture) {
        updateCapture();
        return;
    }

    if (blue025Surprise) {
        updateBlue025Surprise();
        return;
    }

    if (blueStoreBlock) {
        updateBlueStoreBlock();
        return;
    }

    if (updateBlue025SurpriseDetection()) return;
    if (updateBlueStoreBlockDetection()) return;
    updateDetection();
    if (capture) return;
    updateAmbientBalloons();
}

function isInputLocked() {
    return onTargetMap() && (!!capture || !!blue025Surprise || !!blueStoreBlock);
}

const API = {
    outfitRank,
    isBlueStealWatchedByEvent025,
    canStealFrom,
    canChangeToOutfit,
    canChangeToPurple,
    showHigherRankGreeting,
    forceDetect,
    forceRelevantDetection,
    resetMovingPatrolGuardsToStart,
    resetExtraEventsToStart,
    resetToCheckpoint,
    isInputLocked
};
globalThis.ST2TownStealth = API;

// 制服取得（#0070 のランク上昇）時は、動いているPATROL兵を
// リトライ時と同じ「Map200入場時の開始座標」へ戻す。
// 同じ値の再代入・ランク下降では発動しない。
const _Game_Variables_setValue_ST2TownStealth = Game_Variables.prototype.setValue;
Game_Variables.prototype.setValue = function(variableId, value) {
    const watchOutfit = Number(variableId) === OUTFIT_VARIABLE_ID;
    const beforeRank = watchOutfit ? Number(this.value(variableId) || 0) : 0;

    _Game_Variables_setValue_ST2TownStealth.call(this, variableId, value);

    if (!watchOutfit || !globalThis.$gameMap || !onTargetMap()) return;

    const afterRank = Number(this.value(variableId) || 0);
    if (afterRank > beforeRank && afterRank >= 1 && afterRank <= 3) {
        ambientBalloonTimers.clear();
        resetMovingPatrolGuardsToStart();
        resetExtraEventsToStart();
        // 青・緑はMap200側の既存イベントが直後に復帰座標へ移す。
        // 紫は着替え元の立ち位置が異なる場合だけ、暗転中に既存CPへ揃える。
        if (afterRank === 3 && !atSaveCheckpoint(3)) {
            $gamePlayer.locate(PURPLE_CHECKPOINT.playerX, PURPLE_CHECKPOINT.playerY);
            $gamePlayer.setDirection(PURPLE_CHECKPOINT.playerDir);
        }
        armCheckpointSave(afterRank);
    }
};

// --- Map setup: ST2_B_/ST2_BS_/ST2_R_/ST2_G_/ST2_P_ events on Map200 are the canonical initial guard state. ---
const _Game_Map_setup = Game_Map.prototype.setup;
Game_Map.prototype.setup = function(mapId) {
    _Game_Map_setup.call(this, mapId);
    clearTemporaryState();
    guardSnapshots = new Map();
    extraResetSnapshots = new Map();
    normalActorGraphic = null;
    snapshotOwner = null;
    this[SNAPSHOT_FIELD] = null;
    this[SAVE_GATE_FIELD] = null;
    if (mapId === MAP_ID) {
        armCheckpointSave();
        snapshotGuards();
        snapshotExtraResetEvents();
        persistEntrySnapshots();
    }
};

const _Game_Map_update = Game_Map.prototype.update;
Game_Map.prototype.update = function(sceneActive) {
    _Game_Map_update.call(this, sceneActive);
    update();
};

// 実際に1歩動いた時点で離脱を記録（方向転換や壁への入力は含まない）。
const _ST2SaveGate_increaseSteps = Game_Player.prototype.increaseSteps;
Game_Player.prototype.increaseSteps = function() {
    _ST2SaveGate_increaseSteps.call(this);
    if (onTargetMap()) recordCheckpointDeparture();
};

// 位置を直接変更する処理も検知。制服取得イベントの途中は既存の座標移動を待つ。
const _ST2SaveGate_playerUpdate = Game_Player.prototype.update;
Game_Player.prototype.update = function(sceneActive) {
    _ST2SaveGate_playerUpdate.call(this, sceneActive);
    if (onTargetMap() && !$gameMap.isEventRunning() && !isInputLocked()) {
        recordCheckpointDeparture();
    }
};

// メニュー／Sキー／スマホSELECTの共通判定に追加。標準のセーブ許可設定は上書きしない。
const _ST2SaveGate_isSaveEnabled = Game_System.prototype.isSaveEnabled;
Game_System.prototype.isSaveEnabled = function() {
    return _ST2SaveGate_isSaveEnabled.call(this) && checkpointSaveAllowed();
};

// Detection/capture = failure confirmed, so player input is locked immediately.
const _Game_Player_canMove = Game_Player.prototype.canMove;
Game_Player.prototype.canMove = function() {
    if (isInputLocked()) return false;
    return _Game_Player_canMove.call(this);
};

// RPG Maker MZ normally pauses autonomous movement when an event is far outside the screen.
// On Map200, keep every current-page custom movement route (moveType 3) running offscreen.
// This is intentionally Map200-only so other maps keep the engine's standard behavior.
const _Game_Event_isNearTheScreen = Game_Event.prototype.isNearTheScreen;
Game_Event.prototype.isNearTheScreen = function() {
    if (ALWAYS_MOVE_CUSTOM_ROUTES && onTargetMap() && this.page() && this._moveType === 3) {
        return true;
    }
    return _Game_Event_isNearTheScreen.call(this);
};

// Freeze autonomous guard patrol while a capture sequence or message is active.
const _Game_Event_updateSelfMovement = Game_Event.prototype.updateSelfMovement;
Game_Event.prototype.updateSelfMovement = function() {
    if (onTargetMap() && isGuard(this)) {
        if (capture || blue025Surprise || blueStoreBlock || ($gameMessage && $gameMessage.isBusy())) return;
    }
    _Game_Event_updateSelfMovement.call(this);
};


// v4.14: 描画のみ。判定は既存の detects() を座標指定で共有する。
const VISION_ENABLED = String(params.VisionLightEnabled ?? "true") !== "false";
const visionHex = String(params.VisionLightColor ?? "#FF3030");
const VISION_COLOR = /^#[0-9a-f]{6}$/i.test(visionHex) ? visionHex : "#FF3030";
const visionOpacity = Number(params.VisionLightOpacity ?? 45);
const VISION_ALPHA = Math.max(0, Math.min(100, Number.isFinite(visionOpacity) ? visionOpacity : 45)) / 100;
const VISION_RGB = [1, 3, 5].map(i => parseInt(VISION_COLOR.slice(i, i + 2), 16)).join(",");
function visionRanges(event) {
    switch (guardColor(event)) {
        case "blue": return [BLUE_SIDE, BLUE_BEHIND, BLUE_FORWARD];
        case "green": return [GREEN_SIDE, GREEN_BEHIND, GREEN_FORWARD];
        case "purple": return [PURPLE_SIDE, PURPLE_BEHIND, PURPLE_FORWARD];
        case "red": return [RED_SIDE, RED_BEHIND, RED_FORWARD];
        default: return [0, 0, 0];
    }
}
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
    if (!spriteset._st2VisionLights) return;
    for (const sprite of spriteset._st2VisionLights.values()) disposeVisionSprite(sprite);
    spriteset._st2VisionLights.clear();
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
    // 移動時は光だけ実座標に追従。壁・安全Regionのマスクはマップ上に固定。
    ctx.beginPath();
    for (let y = top; y <= bottom; y++) {
        for (let x = left; x <= right; x++) {
            const visible = moving
                ? !playerInEventSpecificBlindRegion(event, x, y) &&
                  !(guardColor(event) === "red" && playerInRedSafeRegion(event, x, y)) &&
                  visionMovingLOS(rx, ry, x, y)
                : detects(event, x, y);
            if (visible) ctx.rect((x - left) * tw, (y - top) * th, tw, th);
        }
    }
    // 遮蔽マスクの内側に、実座標基準の光を描画する。
    ctx.save();
    ctx.clip();
    const [side, behind] = visionRanges(event);
    const half = Math.floor(side) + 0.5;
    const rear = Math.floor(behind) + 0.5;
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
    if (!VISION_ENABLED || !VISION_ALPHA || !onTargetMap() || !spriteset._tilemap) {
        clearVisionLights(spriteset);
        return;
    }
    const lights = spriteset._st2VisionLights ||= new Map();
    const tw = $gameMap.tileWidth(), th = $gameMap.tileHeight();
    const active = new Set();
    // タイル画像イベントが通行判定を変えた場合も再描画する。
    const tileSignature = $gameMap.events().filter(e => !e._erased && e.isTile()).map(e =>
        `${e.eventId()}:${e.x}:${e.y}:${e.tileId()}`).join(";");
    for (const event of guards()) {
        if (!guardIsVisuallyActive(event) || !guardCanDetectPlayer(event)) continue;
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
        const key = `${event.x}:${event.y}:${rx}:${ry}:${event.direction()}:${guardColor(event)}:${tw}:${th}:${tileSignature}`;
        if (sprite._st2VisionKey !== key) {
            paintVisionLight(sprite, event, bounds, tw, th, forward, rx, ry);
            sprite._st2VisionKey = key;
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
const _ST2VisionSpritesetUpdate = Spriteset_Map.prototype.update;
Spriteset_Map.prototype.update = function() {
    _ST2VisionSpritesetUpdate.call(this);
    updateVisionLights(this);
};
const _ST2VisionSpritesetDestroy = Spriteset_Map.prototype.destroy;
Spriteset_Map.prototype.destroy = function(options) {
    clearVisionLights(this);
    _ST2VisionSpritesetDestroy.call(this, options);
};

})();
