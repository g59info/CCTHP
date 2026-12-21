/*:
 * @target MZ
 * @plugindesc ST1-2 酒場「布に酒を染み込ませる」ミニゲーム（吸水SE＋BGM制御・端末別操作説明 V09）
 * @author OpenAI
 *
 * @help
 * Map181用・Lv1体験だけを検証するモックです。
 *
 * 【今回の検証目的】
 * 1. 上/下/右に散った3人へ視線を動かす感覚が生まれるか
 * 2. 「グラスを置く予兆」→「監視/フェイント」の分岐が機能するか
 * 3. キヨシ接近メーターにより、予兆だけ見て安全運転する攻略が崩れるか
 * 4. マスターの継ぎ足しをBで断る第二タスクが邪魔として機能するか
 *
 * 【基本操作】
 * A（決定）長押し : 布にお酒を染み込ませる
 * B（キャンセル） : 継ぎ足しを断る
 *
 * Bを押すとサヤカに「怒り」バルーンを表示します。
 * バルーンが出ている間はA/Bとも行動できません。
 * 継ぎ足しが来ていない時にBを押しても同じ動作をするので、空打ちは時間ロスになります。
 *
 * 【監視者】
 * Event 002 : シスター
 * Event 003 : バイキング
 * Event 004 : 魔術師
 *
 * 予兆は同時に1人だけです。
 * 監視者3人はミニゲーム用ページで足踏みON固定です（プラグイン側では制御しません）。
 * 向きは3人共通で以下の状態として扱います。
 *   上向き : 通常待機。グラスを手に持って飲んでいる（テーブル上グラスは非表示）
 *   下向き : グラスをテーブルへ置いた瞬間＝予兆開始
 *   左向き : サヤカを見る＝危険
 *   右向き : サヤカと逆を見る＝フェイント
 *
 * 実グラスイベント：
 *  Event 113 : シスターグラス
 *  Event 114 : バイキンググラス
 *  Event 115 : 魔術師グラス
 *
 * 予兆は同時に1人だけです。
 * 通常時は3人ともテーブル上グラスを隠し、上向き＝グラスを手に持つ状態で待機します。
 * 選ばれた1人だけがグラスをテーブルへ置き（下向き＋対応グラス表示）、その瞬間から予兆開始です。
 * 「グラスを置く」→設定した最短～最長秒の間で毎回ランダムに待ってから、50:50で監視 / フェイントへ分岐します。
 * 分岐終了後は、いったん下向き＝デフォルト方向・グラスを持たない状態へ戻ります。
 * その短い復帰待機のあと、次の行動を抽選します。
 *   1) 残り2人のどちらかへ次の監視者を交代
 *   2) 現在の監視者が「二度見」して、もう一度必ずサヤカを見る
 * 二度見は1回だけで、フェイント方向には行きません。二度見終了後は通常待機へ戻り、
 * 次の監視者は残り2人から選ばれます。これにより「全員1回ずつ」の規則性をなくします。
 * なお、予兆前の「下向き → 監視/フェイント」は従来どおり直接切り替わります。
 *
 * 【継ぎ足し】
 * Event 005 マスターは x=5 / y=6～10 の範囲を移動速度2.5でランダムに往復します。
 * 向きはミニゲーム用画像で以下の状態として扱います。
 *   下向き : 下へ移動
 *   上向き : 上へ移動
 *   左向き : サヤカの前で停止（見た目は右向き・ボトルなし）
 *   右向き : 継ぎ足し攻撃（見た目は右向き・ボトルあり）
 *
 * 継ぎ足し候補タイミングで(5,8)へ到達すると、まず左向きで少し停止します。
 * その後、50:50で「攻撃 / 何もしない」に分岐します。
 * 攻撃なら右向き＝ボトル表示になり、その間にBを押せば拒否成功。
 * 何もしない場合はボトルを出さず、上下移動へ戻ります。
 * ボトル表示前のBは空打ち扱いで、怒りバルーン中はA/B操作不能です。
 * 間に合わなければ残量が加算されます。
 * V12では、40秒設定時にマスターの「停止→判断」機会を複数回作り、その中に実際の継ぎ足し攻撃を必ず1～2回含めます。
 * 継ぎ足し攻撃回数の最小/最大はプラグインパラメータから変更できます。
 * 残りmlに応じて攻撃抽選回数を増やす処理は、バランス相談前なのでV12ではまだ入れていません。
 *
 * 【V14 監視者抽選】
 * 「3人を1回ずつ使い切る」方式を廃止。
 * 現在の監視者が終わるタイミングで、残り2人への交代または同一人物の二度見を抽選します。
 * 二度見は必ずサヤカを見る脅威で、1回だけ発生します。
 * 初期二度見率は33.3%で、プラグインパラメータから変更できます。
 *
 * 【V15 決定キー長押しの標準2倍速を無効化】
 * 酒場ミニゲーム中は、RPGツクールMZ標準のイベント早送りを無効化します。
 * Z / Enter / Space などの決定キーを長押ししても、マップ更新が2倍速になりません。
 * A長押しによる吸収入力そのものは従来どおり有効です。
 * ミニゲーム終了後は、通常の早送り仕様へ自動的に戻ります。
 *
 * 【失敗】
 * - 監視中にAを猶予時間以上押し続ける
 * - キヨシ接近メーターが0になる
 *
 * 監視者に見つかった場合はV58から自動リトライせず、「みられた！」を保持したままMZ側へバトンタッチします。
 * キヨシ接近メーター0の失敗はV56からMZ側の登場演出へバトンタッチします。
 *
 * V52ではUI文字を通常文字描画せず、指定された画像座標のセルをそのまま表示します。
 * V11でキヨシ到着の数値時間表示を廃止し、初期値40秒の横長接近メーターへ変更しました。
 * V12ではAを有効に押している間を減少速度1.0倍、Aを押していない間を初期値2.0倍にします。
 * A未入力時倍率、接近メーターの基準秒数、幅はプラグインパラメータから変更できます。
 * V03のタイルセット切り出し方式で文字が崩れる問題を修正しています。
 *
 * 【V52 UI再設計】
 * 生成したレトロUIイメージを正本として、HUDを作り直しました。
 * 左上＝ジョッキ＋残量＋青ゲージ、右上＝キヨシ接近＋赤系ゲージ、
 * 下部＝A/Bを独立した白縁ドットパネルとして表示します。
 * ジョッキは既存の img/characters/!Ch_Door4.png を直接読み込みます。
 * UI以外のゲームロジックはV16から変更していません。
 *
 * 【V09 端末別操作説明・下部UI】
 * 操作説明はMap181 Event066 Page3の条件分岐で表示します。
 * SPは左B（ことわる）／右A（しみこませる）、PCは従来の左Z／右Xです。
 * 操作説明とHUDは共通の端末判定を使用します。
 *
 * 【V52 PC/SP操作ボタン表示】
 * 下部の操作ボタン記号は端末で出し分けます。
 * SP＝A/B、PC＝Z/X。各記号はプラグインパラメータで指定した画像座標セルをそのまま描画します。
 * プラグイン側では、その座標がA/B/Z/Xかどうかを判定しません。
 *
 * 【V52 UI文字の完全等倍描画】
 * UI文字は指定セルを24x24（セルサイズ設定値）で切り出し、同じサイズのまま描画します。
 * 拡大・縮小倍率は廃止し、Canvas/PIXIの補間もUI文字では無効化します。
 *
 * 【V52 A吸水中の汗アイコン】
 * img/characters/!Ch_Door4.png の上段2番目キャラ枠を使用します。
 * その中央列（画像全体の左から5番目）に入れた4方向の汗画像を、
 * 下→左→右→上の順でA吸水中だけサヤカ頭上へ表示します。
 * 各コマのウェイトはプラグインパラメータで個別調整できます。
 *
 * 【V55 CLEAR結果画面】
 * 残量が0mlになった瞬間に吸水処理を終了し、サヤカを通常画像へ戻します。
 * 監視者・マスターのAI更新は停止し、CLEAR時点の向き・状態を維持します。
 * 足踏みアニメは継続し、サヤカ頭上では音符バルーンをループ表示します。
 * 音符はMZ標準の頭上位置のままCLEAR枠より手前へ描画し、枠との重なりを許可します。
 * CLEARは最低180フレーム表示し、その間は決定入力を受け付けません。
 * 最低表示時間経過後、決定キーが一度離されたことを確認してから、
 * 新しい決定入力でCLEAR画面を閉じます。
 * その後、監視者・マスターを中央パターンで自然に揃えてからMZイベントへ復帰します。
 * CLEAR後のスイッチ操作・会話・退店演出はMZ側の担当とし、このV55では行いません。
 * CLEAR文字は5x7のドット文字で表示します。既存のタイル文字座標設定は変更しません。
 *
 * 【V56 キヨシ到着結果】
 * キヨシ接近メーターが0になった瞬間にミニゲーム操作と吸水を終了し、サヤカを通常画像へ戻します。
 * 監視者・マスターはその瞬間の向き・状態でAIを停止し、足踏みだけを継続します。
 * 中央に「キヨシきた！」を既存のドット文字セルで表示し、その表示はMZ側へ処理を返した後も保持します。
 * MZ側ではキヨシの登場・移動・会話などを自由に実行できます。
 * 会話演出が終わったらプラグインコマンド「結果テロップ終了」を呼ぶと、保持中のテロップ/UIを閉じます。
 * キヨシ到着時は自動リトライしません。監視者に見つかった場合の失敗処理はV55までの仕様を維持します。
 *
 * 【V57 キヨシ到着結果中の再開始防止】
 * 「キヨシきた！」結果表示を保持してMZ側へ返した後は、StartMockを再実行しても新しいミニゲームを開始しません。
 * 結果保持中に決定キーで元イベントが再起動しても、ミニゲームが再開しないよう開始ガードを追加しています。
 * 「結果テロップ終了」を呼ぶまでは、この再開始ガードを維持します。
 *
 * 【V68 CLEAR時・魔術師グラス先行復帰】
 * CLEAR成立時、Event115（魔術師グラス）だけ先に机上へ表示します。
 * その後、魔術師がマスター方向（左）を向く時も、正面へ戻る時もグラスは机上表示を維持します。
 * シスター／バイキングのグラス復帰と #0235 OFF はMZ側のフェードアウト中に行います。
 *
 * 【V67 Event066 グラス残量連動】
 * ミニゲーム中、Event066（サヤカのグラス）の画像方向を残量に連動させます。
 * HUDジョッキと同じ4段階です。
 *   下向き : 満タン（68～150ml）
 *   左向き : 60%（35～67ml）
 *   右向き : 30%（1～34ml）
 *   上向き : 空（0ml）
 * 吸水だけでなく、マスターの継ぎ足しで残量が増えた場合も表示が戻ります。
 * Event066側の「向き固定ON」は維持したまま、プラグインが必要時だけ一時解除して方向を更新します。
 *
 * 【V02 吸水SE読み込み・診断修正】
 * 音声を開始カウントダウン中に先読みし、読込完了後だけ再生します。
 * 音声読込中の短いA押下では再生待ちを繰り返し、無音状態のまま完了扱いにしません。
 * SE再生診断表示をパラメータから切替可能です（通常OFF）。
 *
 * 【V01 吸水SE追加】
 * Aで実際に残量が減っている間だけSE_ClothWaterAbsorbを再生します。
 * Aを離す・B操作中・操作不能中は即停止、再開時は吸水済み量に応じた位置から再生。
 * マスターが継ぎ足した場合は追加ml/12.5（秒）だけ音の位置を巻き戻します。
 * 例：30mlの継ぎ足しは2.4秒戻し。150mlに戻った場合は0秒から。
 * クリア・失敗・中断・リトライ・マップ離脱時は停止します。
 * 他のSE/BGM/MEには影響しません。
 * 音量はパラメータから変更できます（初期値25）。
 *
 * 【V08 BGM制御の責務整理：CLEAR後はMap181イベントが管理】
 * カウントダウン「3」からST1_BarMiniGameを標準ループ再生します。
 * CLEAR表示・サヤカ／キヨシ／マスターの会話中はBGMを継続します。
 * CLEAR後の暗転から町BGMへの切替はMap181 Event066 Page3が担当します。
 * Event066: 最後の台詞 → 30F待機 → BGMのフェードアウト2秒 →
 * 画面フェードアウト → 黒画面で残り96F待機 → 左下エリアへ移動 →
 * 画面フェードイン → ST1_CastleTownを再生。
 * V07で追加した、暗転の監視やBGM命令への介入は廃止しました。
 * 監視者発見／キヨシ到着の2秒フェードと吸水SEは変更しません。
 *
 * 【V04 ミニゲームBGM（継続仕様）】
 * カウントダウン「3」からST1_BarMiniGameを標準ループ再生。
 * 発見時・時間切れ時は2秒フェードアウト。BGMを自動で再開しません。
 *
 * 【V58 監視者発見結果】
 * 監視者に見つかった瞬間にミニゲーム操作と吸水を終了し、サヤカを通常画像へ戻します。
 * 監視者・マスターはその瞬間の向き・状態でAIを停止し、足踏みだけを継続します。
 * 中央に「みられた！」を既存のドット文字セルで表示します。
 * 見つけた監視者の頭上へMZ標準の電球バルーンを1回だけ表示し、終了後にNPCの足踏みを中央コマへ揃えてMZ側へ返します。
 * MZ側へ返した後も「みられた！」表示とNPC固定状態を保持します。
 * 見つけた監視者は、プラグインパラメータ「監視者結果の変数ID」が1以上なら、1=バイキング / 2=シスター / 3=魔術師として自動保存します。
 * MZ側ではこの変数で台詞を分岐し、マスター移動・会話・フェードアウト・GAME OVERを組みます。
 * 演出終了時はプラグインコマンド「結果テロップ終了」で保持UIを閉じます。
 * 結果保持中はStartMockを再実行してもミニゲームを再開始しません。
 *
 * @param MapId
 * @text 対象マップID
 * @type number
 * @default 181
 *
 * @param PlayerX
 * @text サヤカ固定X
 * @type number
 * @default 7
 *
 * @param PlayerY
 * @text サヤカ固定Y
 * @type number
 * @default 8
 *
 * @param SisterEventId
 * @text シスター Event ID
 * @type number
 * @default 2
 *
 * @param VikingEventId
 * @text バイキング Event ID
 * @type number
 * @default 3
 *
 * @param MageEventId
 * @text 魔術師 Event ID
 * @type number
 * @default 4
 *
 * @param SisterGlassEventId
 * @text シスターグラス Event ID
 * @type number
 * @default 113
 *
 * @param VikingGlassEventId
 * @text バイキンググラス Event ID
 * @type number
 * @default 114
 *
 * @param MageGlassEventId
 * @text 魔術師グラス Event ID
 * @type number
 * @default 115
 *
 * @param MasterEventId
 * @text マスター Event ID
 * @type number
 * @default 5
 *
 * @param PlayerGlassEventId
 * @text サヤカグラス Event ID
 * @type number
 * @default 66
 * @desc 残量に合わせて画像方向を変化させるサヤカのグラスイベントです。
 *
 * @param WatcherResultVariableId
 * @text 監視者結果の変数ID
 * @type variable
 * @default 66
 * @desc 監視者に見つかった時、変数#0066へ 1=バイキング / 2=シスター / 3=魔術師を保存します。
 *
 * @param MasterMoveSpeed
 * @text マスター移動速度
 * @type number
 * @decimals 1
 * @min 1
 * @max 6
 * @default 2.5
 *
 * @param MasterMinY
 * @text マスター移動範囲 最小Y
 * @type number
 * @default 6
 *
 * @param MasterMaxY
 * @text マスター移動範囲 最大Y
 * @type number
 * @default 10
 *
 * @param MasterPourY
 * @text マスター継ぎ足し位置Y
 * @type number
 * @default 8
 *
 * @param MeterDrainSec
 * @text 接近メーターが空になる秒数
 * @type number
 * @decimals 1
 * @min 5
 * @default 40
 *
 * @param MeterWidth
 * @text 接近メーター幅
 * @type number
 * @min 180
 * @max 420
 * @default 320
 * @param UiMugCharacterFile
 * @text UIジョッキ画像ファイル
 * @type file
 * @dir img/characters/
 * @default !Ch_Door4
 * @desc 左上の残量UIで使うジョッキ画像ファイル名です（img/characters、拡張子なし）。
 *
 * @param UiMugCharacterIndex
 * @text UIジョッキ画像キャラ番号
 * @type number
 * @min 0
 * @max 7
 * @default 2
 * @desc 4x2配置のキャラシート上で使うキャラ番号です。0=左上、3=右上、4=左下。
 *
 *
 * @param UiGlyphTilesetFile
 * @text UI文字用タイル画像
 * @type file
 * @dir img/tilesets/
 * @default Tl_Table
 * @desc 指定座標のセルを切り出す元画像です。プラグイン側では文字判定を行いません。
 *
 * @param UiGlyphCellSize
 * @text UI文字セルサイズ
 * @type number
 * @min 8
 * @max 48
 * @default 24
 * @desc 座標1マスの大きさ。Tl_Tableは24px単位を想定しています。
 *
 * @param UiGlyphSpacing
 * @text UI文字間隔
 * @type number
 * @min -8
 * @max 16
 * @default 0
 * @desc 各セルを並べる時の追加間隔(px)。
 *
 * @param LeftSlot1
 * @text 左上1文字目（の）
 * @type string
 * @default -1,-1
 * @desc 右,下 で座標指定。例 8,1。指定セルをそのまま表示します。
 *
 * @param LeftSlot2
 * @text 左上2文字目（こ）
 * @type string
 * @default -1,-1
 *
 * @param LeftSlot3
 * @text 左上3文字目（り）
 * @type string
 * @default -1,-1
 *
 * @param Digit0Slot
 * @text 残量 数字0の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit1Slot
 * @text 残量 数字1の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit2Slot
 * @text 残量 数字2の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit3Slot
 * @text 残量 数字3の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit4Slot
 * @text 残量 数字4の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit5Slot
 * @text 残量 数字5の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit6Slot
 * @text 残量 数字6の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit7Slot
 * @text 残量 数字7の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit8Slot
 * @text 残量 数字8の座標
 * @type string
 * @default -1,-1
 *
 * @param Digit9Slot
 * @text 残量 数字9の座標
 * @type string
 * @default -1,-1
 *
 * @param LeftUnit1
 * @text 左上 単位1文字目（m）
 * @type string
 * @default -1,-1
 *
 * @param LeftUnit2
 * @text 左上 単位2文字目（L）
 * @type string
 * @default -1,-1
 *
 * @param RightSlot1
 * @text 右上1文字目（キ）
 * @type string
 * @default -1,-1
 *
 * @param RightSlot2
 * @text 右上2文字目（ヨ）
 * @type string
 * @default -1,-1
 *
 * @param RightSlot3
 * @text 右上3文字目（シ）
 * @type string
 * @default -1,-1
 *
 * @param RightSlot4
 * @text 右上4文字目（く）
 * @type string
 * @default -1,-1
 *
 * @param RightSlot5
 * @text 右上5文字目（る）
 * @type string
 * @default -1,-1
 *
 * @param ALabelSlot1
 * @text A説明1文字目（し）
 * @type string
 * @default -1,-1
 *
 * @param ALabelSlot2
 * @text A説明2文字目（み）
 * @type string
 * @default -1,-1
 *
 * @param ALabelSlot3
 * @text A説明3文字目（こ）
 * @type string
 * @default -1,-1
 *
 * @param ALabelSlot4
 * @text A説明4文字目（ま）
 * @type string
 * @default -1,-1
 *
 * @param ALabelSlot5
 * @text A説明5文字目（せ）
 * @type string
 * @default -1,-1
 *
 * @param ALabelSlot6
 * @text A説明6文字目（る）
 * @type string
 * @default -1,-1
 *
 * @param BLabelSlot1
 * @text B説明1文字目（こ）
 * @type string
 * @default -1,-1
 *
 * @param BLabelSlot2
 * @text B説明2文字目（と）
 * @type string
 * @default -1,-1
 *
 * @param BLabelSlot3
 * @text B説明3文字目（わ）
 * @type string
 * @default -1,-1
 *
 * @param BLabelSlot4
 * @text B説明4文字目（る）
 * @type string
 * @default -1,-1
 *
 * @param InputButtonDisplayMode
 * @text 操作ボタン表示端末
 * @type select
 * @option 自動判定
 * @value auto
 * @option PC表示（Z/X）
 * @value pc
 * @option SP表示（A/B）
 * @value sp
 * @default auto
 * @desc 自動判定ではスマホ/タブレットはA/B、PCはZ/Xを表示します。
 *
 * @param SpButtonASlot
 * @text SP 右ボタン（A）の座標
 * @type string
 * @default -1,-1
 * @desc 右,下 で座標指定。この座標セルを右ボタン内へそのまま表示します。
 *
 * @param SpButtonBSlot
 * @text SP 左ボタン（B）の座標
 * @type string
 * @default -1,-1
 * @desc 右,下 で座標指定。この座標セルを左ボタン内へそのまま表示します。
 *
 * @param PcButtonZSlot
 * @text PC 左ボタン（Z）の座標
 * @type string
 * @default -1,-1
 * @desc 右,下 で座標指定。この座標セルを左ボタン内へそのまま表示します。
 *
 * @param PcButtonXSlot
 * @text PC 右ボタン（X）の座標
 * @type string
 * @default -1,-1
 * @desc 右,下 で座標指定。この座標セルを右ボタン内へそのまま表示します。
 *
 * @param Countdown3Slot
 * @text カウントダウン「3」の座標
 * @type string
 * @default -1,-1
 * @desc 右,下 で座標指定。開始前の「3」に使います。
 *
 * @param Countdown2Slot
 * @text カウントダウン「2」の座標
 * @type string
 * @default -1,-1
 *
 * @param Countdown1Slot
 * @text カウントダウン「1」の座標
 * @type string
 * @default -1,-1
 *
 * @param StartSlot1
 * @text スタート1文字目（ス）
 * @type string
 * @default -1,-1
 *
 * @param StartSlot2
 * @text スタート2文字目（タ）
 * @type string
 * @default -1,-1
 *
 * @param StartSlot3
 * @text スタート3文字目（ー）
 * @type string
 * @default -1,-1
 *
 * @param StartSlot4
 * @text スタート4文字目（ト）
 * @type string
 * @default -1,-1
 *
 * @param StartSlot5
 * @text スタート5文字目（！）
 * @type string
 * @default -1,-1
 *
 * @param SeenSlot1
 * @text みられた1文字目（み）
 * @type string
 * @default -1,-1
 *
 * @param SeenSlot2
 * @text みられた2文字目（ら）
 * @type string
 * @default -1,-1
 *
 * @param SeenSlot3
 * @text みられた3文字目（れ）
 * @type string
 * @default -1,-1
 *
 * @param SeenSlot4
 * @text みられた4文字目（た）
 * @type string
 * @default -1,-1
 *
 * @param SeenSlot5
 * @text みられた5文字目（！）
 * @type string
 * @default -1,-1
 *
 * @param KiyoshiCameSlot1
 * @text キヨシきた1文字目（キ）
 * @type string
 * @default -1,-1
 *
 * @param KiyoshiCameSlot2
 * @text キヨシきた2文字目（ヨ）
 * @type string
 * @default -1,-1
 *
 * @param KiyoshiCameSlot3
 * @text キヨシきた3文字目（シ）
 * @type string
 * @default -1,-1
 *
 * @param KiyoshiCameSlot4
 * @text キヨシきた4文字目（き）
 * @type string
 * @default -1,-1
 *
 * @param KiyoshiCameSlot5
 * @text キヨシきた5文字目（た）
 * @type string
 * @default -1,-1
 *
 * @param KiyoshiCameSlot6
 * @text キヨシきた6文字目（！）
 * @type string
 * @default -1,-1
 *
 * @param RefilledSlot1
 * @text つがれた1文字目（つ）
 * @type string
 * @default -1,-1
 *
 * @param RefilledSlot2
 * @text つがれた2文字目（が）
 * @type string
 * @default -1,-1
 *
 * @param RefilledSlot3
 * @text つがれた3文字目（れ）
 * @type string
 * @default -1,-1
 *
 * @param RefilledSlot4
 * @text つがれた4文字目（た）
 * @type string
 * @default -1,-1
 *
 * @param RefilledSlot5
 * @text つがれた5文字目（！）
 * @type string
 * @default -1,-1
 *
 * @param RefusedSlot1
 * @text ことわった1文字目（こ）
 * @type string
 * @default -1,-1
 *
 * @param RefusedSlot2
 * @text ことわった2文字目（と）
 * @type string
 * @default -1,-1
 *
 * @param RefusedSlot3
 * @text ことわった3文字目（わ）
 * @type string
 * @default -1,-1
 *
 * @param RefusedSlot4
 * @text ことわった4文字目（っ）
 * @type string
 * @default -1,-1
 *
 * @param RefusedSlot5
 * @text ことわった5文字目（た）
 * @type string
 * @default -1,-1
 *
 * @param RefusedSlot6
 * @text ことわった6文字目（！）
 * @type string
 * @default -1,-1
 *
 * @param CountdownDigitSec
 * @text カウント数字表示時間（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.60
 *
 * @param CountdownStartSec
 * @text 「スタート！」表示時間（秒）
 * @type number
 * @decimals 2
 * @min 0.10
 * @default 0.75
 *
 * @param IdleDrainMultiplier
 * @text A未入力時の減少倍率
 * @type number
 * @decimals 1
 * @min 1.0
 * @max 5.0
 * @default 2.0
 * @desc Aを有効に押している間=1.0倍。押していない/操作ロック中はこの倍率で接近メーターが減ります。
 *
 * @param TelegraphMinSec
 * @text 予兆時間 最短（秒）
 * @type number
 * @decimals 2
 * @min 0.05
 * @default 0.40
 * @desc グラスを置いてから振り向くまでの最短時間です。
 *
 * @param TelegraphMaxSec
 * @text 予兆時間 最長（秒）
 * @type number
 * @decimals 2
 * @min 0.05
 * @default 0.80
 * @desc グラスを置いてから振り向くまでの最長時間です。毎回この範囲でランダムになります。
 *
 * @param RecoveryDefaultSec
 * @text 監視後デフォルト待機（秒）
 * @type number
 * @decimals 2
 * @min 0.05
 * @default 0.35
 * @desc 監視/フェイント終了後、デフォルト方向・グラスなしで見せる時間です。
 *
 * @param DoubleLookChance
 * @text 二度見抽選率（%）
 * @type number
 * @decimals 1
 * @min 0
 * @max 100
 * @default 33.3
 * @desc 監視/フェイント終了後、同じ人物がもう一度必ずサヤカを見る確率です。残りは他2人へ均等配分します。
 *
 * @param AbsorbSeName
 * @text 吸水中SEファイル
 * @type file
 * @dir audio/se/
 * @default SE_ClothWaterAbsorb
 * @desc Aで有効に吸水している間だけ再生。途中停止・再開、継ぎ足しで吸水量に応じて巻き戻します。
 *
 * @param AbsorbSeVolume
 * @text 吸水中SE音量
 * @type number
 * @min 0
 * @max 100
 * @default 25
 * @desc 初期値25（小さめ）。ゲームのSE音量設定とも連動します。
 *
 * @param AbsorbSeDebug
 * @text 吸水SE診断表示
 * @type boolean
 * @on ON
 * @off OFF
 * @default false
 * @desc 吸水中の音声読み込み状態・音量・再生状態を画面左上へ表示します。テスト時だけONにしてください。
 *
 * @param MiniGameBgmName
 * @text 酒場ミニゲームBGM
 * @type file
 * @dir audio/bgm/
 * @default ST1_BarMiniGame
 * @desc カウントダウン開始時からループ再生。成功・失敗時は2秒でフェードアウトします。
 *
 * @param MiniGameBgmVolume
 * @text ミニゲームBGM音量
 * @type number
 * @min 0
 * @max 100
 * @default 40
 * @desc Map181の通常BGMと同じ初期音量40。ゲーム内のBGM音量設定も反映します。
 *
 * @param RefillAmount
 * @text 継ぎ足し量（ml）
 * @type number
 * @min 1
 * @default 30
 *
 * @param RefillFirstSec
 * @text 最初の継ぎ足し（秒後）
 * @type number
 * @decimals 1
 * @min 1
 * @default 8
 *
 * @param RefillIntervalSec
 * @text 継ぎ足し間隔（秒）
 * @type number
 * @decimals 1
 * @min 2
 * @default 12
 *
 * @param MasterPourMinCount
 * @text 実継ぎ足し 最小回数
 * @type number
 * @min 0
 * @max 10
 * @default 1
 * @desc 1回のラン中にボトルを出して実際に継ぎ足しチャレンジする最低回数です。
 *
 * @param MasterPourMaxCount
 * @text 実継ぎ足し 最大回数
 * @type number
 * @min 0
 * @max 10
 * @default 2
 * @desc 1回のラン中にボトルを出して実際に継ぎ足しチャレンジする最大回数です。
 *
 * @param SweatDownWaitFrames
 * @text 汗アニメ 下ウェイト（フレーム）
 * @type number
 * @min 1
 * @max 120
 * @default 8
 * @desc A吸水中の汗アイコン「下」コマを表示する長さです。
 *
 * @param SweatLeftWaitFrames
 * @text 汗アニメ 左ウェイト（フレーム）
 * @type number
 * @min 1
 * @max 120
 * @default 8
 * @desc A吸水中の汗アイコン「左」コマを表示する長さです。
 *
 * @param SweatRightWaitFrames
 * @text 汗アニメ 右ウェイト（フレーム）
 * @type number
 * @min 1
 * @max 120
 * @default 8
 * @desc A吸水中の汗アイコン「右」コマを表示する長さです。
 *
 * @param SweatUpWaitFrames
 * @text 汗アニメ 上ウェイト（フレーム）
 * @type number
 * @min 1
 * @max 180
 * @default 16
 * @desc A吸水中の汗アイコン「上」コマを表示する長さです。最後だけ長めに止められます。
 *
 * @param ClearMinFrames
 * @text CLEAR表示最低時間（フレーム）
 * @type number
 * @min 1
 * @max 600
 * @default 180
 * @desc 0ml到達後、CLEAR画面で決定入力を受け付けない最低フレーム数です。60fpsで180=約3秒。
 *
 * @param ShowDebug
 * @text デバッグ表示
 * @type boolean
 * @on ON
 * @off OFF
 * @default true
 *
 * @command PrepareSeamlessStart
 * @text 酒場ミニゲーム開始準備
 * @desc #0235切替前の足踏み位相を保存し、ミニゲーム用ページへ切り替わっても同じ足運びを引き継ぎます。
 *
 * @command StartMock
 * @text 酒場吸収モック開始
 * @desc Lv1モックを開始します。CLEAR／キヨシ到着／監視者発見の引き渡し完了までイベント処理を待機します。
 *
 * @command AbortMock
 * @text 酒場吸収モック中断
 * @desc 検証用。ミニゲームを中断して通常操作へ戻します。
 *
 * @command ShowPlayerResultBalloon
 * @text 結果演出サヤカバルーン
 * @desc 監視者BADなどの結果演出中、サヤカのバルーンを結果テロップより手前に表示します。
 *
 * @arg BalloonId
 * @text バルーンID
 * @type number
 * @min 1
 * @default 7
 *
 * @command EndResultNotice
 * @text 結果テロップ終了
 * @desc キヨシ到着／監視者発見後、MZ側の演出終了時に呼びます。保持中の結果テロップとミニゲームUIを閉じます。
 */

(() => {
    "use strict";

    const pluginName = "ST1_1_2_BarDrinkMock";
    // MGS difficulty: 1=優しい, 2=普通, 3=地獄.
    const timerForDifficulty = () => ({1:60,2:50}[window.MGS_Difficulty?.get?.()] ?? CFG.timerSec);
    const params = PluginManager.parameters(pluginName);

    function clampAbsorbSeVolume(raw) {
        const n = Number(raw ?? 25);
        return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 25;
    }

    const CFG = {
        mapId: Number(params.MapId || 181),
        playerX: Number(params.PlayerX || 7),
        playerY: Number(params.PlayerY || 8),
        sisterId: Number(params.SisterEventId || 2),
        vikingId: Number(params.VikingEventId || 3),
        mageId: Number(params.MageEventId || 4),
        sisterGlassId: Number(params.SisterGlassEventId || 113),
        vikingGlassId: Number(params.VikingGlassEventId || 114),
        mageGlassId: Number(params.MageGlassEventId || 115),
        masterId: Number(params.MasterEventId || 5),
        playerGlassId: Number(params.PlayerGlassEventId || 66),
        // V61: ST1-3正本。既存設定が0のままでも監視者結果は変数#0066へ保存する。
        watcherResultVariableId: Number(params.WatcherResultVariableId || 0) > 0
            ? Number(params.WatcherResultVariableId)
            : 66,
        masterMoveSpeed: Number(params.MasterMoveSpeed || 2.5),
        masterMinY: Number(params.MasterMinY || 6),
        masterMaxY: Number(params.MasterMaxY || 10),
        masterPourY: Number(params.MasterPourY || 8),
        timerSec: Number(params.MeterDrainSec || 40),
        meterWidth: Number(params.MeterWidth || 320),
        uiMugCharacterFile: String(params.UiMugCharacterFile || "!Ch_Door4").replace(/^.*[\\/]/, "").replace(/\.png$/i, ""),
        uiMugCharacterIndex: Number(params.UiMugCharacterIndex ?? 2),
        uiGlyphTilesetFile: String(params.UiGlyphTilesetFile || "Tl_Table").replace(/^.*[\\/]/, "").replace(/\.png$/i, ""),
        uiGlyphCellSize: Math.max(1, Number(params.UiGlyphCellSize || 24)),
        uiGlyphSpacing: Number(params.UiGlyphSpacing || 0),
        inputButtonDisplayMode: String(params.InputButtonDisplayMode || "auto").toLowerCase(),
        uiSlots: {
            leftPrefix: [params.LeftSlot1, params.LeftSlot2, params.LeftSlot3],
            digits: [params.Digit0Slot, params.Digit1Slot, params.Digit2Slot, params.Digit3Slot, params.Digit4Slot,
                     params.Digit5Slot, params.Digit6Slot, params.Digit7Slot, params.Digit8Slot, params.Digit9Slot],
            leftUnit: [params.LeftUnit1, params.LeftUnit2],
            rightLabel: [params.RightSlot1, params.RightSlot2, params.RightSlot3, params.RightSlot4, params.RightSlot5],
            aLabel: [params.ALabelSlot1, params.ALabelSlot2, params.ALabelSlot3, params.ALabelSlot4, params.ALabelSlot5, params.ALabelSlot6],
            bLabel: [params.BLabelSlot1, params.BLabelSlot2, params.BLabelSlot3, params.BLabelSlot4],
            spButtonA: params.SpButtonASlot,
            spButtonB: params.SpButtonBSlot,
            pcButtonZ: params.PcButtonZSlot,
            pcButtonX: params.PcButtonXSlot,
            countdown3: params.Countdown3Slot,
            countdown2: params.Countdown2Slot,
            countdown1: params.Countdown1Slot,
            startLabel: [params.StartSlot1, params.StartSlot2, params.StartSlot3, params.StartSlot4, params.StartSlot5],
            seenLabel: [params.SeenSlot1, params.SeenSlot2, params.SeenSlot3, params.SeenSlot4, params.SeenSlot5],
            kiyoshiCameLabel: [params.KiyoshiCameSlot1, params.KiyoshiCameSlot2, params.KiyoshiCameSlot3, params.KiyoshiCameSlot4, params.KiyoshiCameSlot5, params.KiyoshiCameSlot6],
            refilledLabel: [params.RefilledSlot1, params.RefilledSlot2, params.RefilledSlot3, params.RefilledSlot4, params.RefilledSlot5],
            refusedLabel: [params.RefusedSlot1, params.RefusedSlot2, params.RefusedSlot3, params.RefusedSlot4, params.RefusedSlot5, params.RefusedSlot6]
        },
        countdownDigitSec: Math.max(0.1, Number(params.CountdownDigitSec || 0.60)),
        countdownStartSec: Math.max(0.1, Number(params.CountdownStartSec || 0.75)),
        idleDrainMultiplier: Math.max(1, Number(params.IdleDrainMultiplier || 2.0)),
        telegraphMinSec: Math.max(0.05, Number(params.TelegraphMinSec || 0.40)),
        telegraphMaxSec: Math.max(0.05, Number(params.TelegraphMaxSec || 0.80)),
        recoveryDefaultSec: Math.max(0.05, Number(params.RecoveryDefaultSec || 0.35)),
        doubleLookChance: Math.max(0, Math.min(1, Number(params.DoubleLookChance ?? 33.3) / 100)),
        refillAmount: Number(params.RefillAmount || 30),
        refillFirstSec: Number(params.RefillFirstSec || 8),
        refillIntervalSec: Number(params.RefillIntervalSec || 12),
        masterPourMinCount: Math.max(0, Number(params.MasterPourMinCount ?? 1)),
        masterPourMaxCount: Math.max(0, Number(params.MasterPourMaxCount ?? 2)),
        sweatDownWaitFrames: Math.max(1, Number(params.SweatDownWaitFrames || 8)),
        sweatLeftWaitFrames: Math.max(1, Number(params.SweatLeftWaitFrames || 8)),
        sweatRightWaitFrames: Math.max(1, Number(params.SweatRightWaitFrames || 8)),
        sweatUpWaitFrames: Math.max(1, Number(params.SweatUpWaitFrames || 16)),
        clearMinFrames: Math.max(1, Math.floor(Number(params.ClearMinFrames || 180))),
        showDebug: String(params.ShowDebug || "true") === "true",

        absorbPerSec: 12.5,       // 純吸収12秒で150ml
        absorbSeName: String(params.AbsorbSeName ?? 'SE_ClothWaterAbsorb').trim().replace(/\.ogg$/i, ''),
        absorbSeVolume: clampAbsorbSeVolume(params.AbsorbSeVolume),
        absorbSeDebug: String(params.AbsorbSeDebug || 'false') === 'true',
        miniGameBgmName: String(params.MiniGameBgmName ?? 'ST1_BarMiniGame').trim().replace(/\.ogg$/i, ''),
        miniGameBgmVolume: Math.max(0, Math.min(100, Number(params.MiniGameBgmVolume ?? 40) || 0)),
        branchSec: 0.90,          // 監視/フェイント状態の継続
        graceSec: 0.30,           // 見られてからAを離す隠し猶予
        gapMinSec: 1.15,          // 次の予兆までの最短安全時間
        gapMaxSec: 2.05,
        masterStareSec: 0.85,     // (5,8)でボトルなしのままサヤカを見る時間
        refillWindowSec: 1.70,    // ボトル表示後のB猶予
        masterPauseMinSec: 0.20,  // ランダム移動の立ち止まり
        masterPauseMaxSec: 0.65,
        failFreezeSec: 0.95,
        actionLockMaxSec: 1.60,   // バルーン取得失敗時の保険
        angerBalloonId: 5
    };

    const DIR = { DOWN: 2, LEFT: 4, RIGHT: 6, UP: 8 };
    const WATCHER_KEYS = ["sister", "viking", "mage"];

    const UI_CENTER_X = 432; // 8,6 と 9,6 の境目を中央通知系UIの横方向基準に使用
    const UI_CENTER_Y = 240; // 実機確認ベースで中央通知系UIを2マス分上へ補正
    const CLEAR_PANEL_W = 230;
    const CLEAR_PANEL_H = 72;
    const CLEAR_PANEL_TOP = Math.floor(UI_CENTER_Y - (CLEAR_PANEL_H / 2));
    const KIYOSHI_UI_CHARACTER_FILE = "Ch_Actor3";
    const KIYOSHI_UI_CHARACTER_INDEX = 0; // 左上
    const BUTTON_GLYPH_OFFSET_X = -1; // ボタン内の文字を見た目上の中心へ寄せる微調整
    const BUTTON_GLYPH_OFFSET_Y = 1;
    const PLAYER_MINIGAME_CHARACTER_FILE = "Ch_People28";
    const PLAYER_MINIGAME_CHARACTER_INDEX = 1; // 上段の左から2固まり目（中央フレームが画像全体の左から5番目）
    const SWEAT_CHARACTER_FILE = "!Ch_Door4";
    const SWEAT_CHARACTER_INDEX = 1; // 上段2番目のキャラ枠。中央列が画像全体の左から5番目。
    const SWEAT_PATTERN_INDEX = 1;   // 各向きの中央フレームを使用。
    const CLEAR_BALLOON_ID = 3;      // MZ標準の音符バルーン。
    const WATCHER_FOUND_BALLOON_ID = 9; // MZ標準の電球バルーン。
    const MINIGAME_VISUAL_SWITCH_ID = 235; // ST1-3_酒場_ミニゲーム演出中
    const KIYOSHI_SCENE_SWITCH_ID = 241; // ST1-3_酒場_キヨシ演出中

    const DEF = {
        sister: { id: () => CFG.sisterId, label: "SISTER" },
        viking: { id: () => CFG.vikingId, label: "VIKING" },
        mage:   { id: () => CFG.mageId,   label: "MAGE" },
        master: { id: () => CFG.masterId, label: "MASTER" }
    };

    const GLASS_DEF = {
        sister: { id: () => CFG.sisterGlassId },
        viking: { id: () => CFG.vikingGlassId },
        mage:   { id: () => CFG.mageGlassId }
    };

    function clamp(v, min, max) {
        return Math.max(min, Math.min(max, v));
    }

    function shuffle(array) {
        const a = array.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }


    class Sprite_BarDrinkHud extends Sprite {
        constructor(manager) {
            super(new Bitmap(Graphics.boxWidth, Graphics.boxHeight));
            this._manager = manager;
            // UI文字はドット等倍前提。PIXI側でも補間を無効化する。
            this.bitmap.smooth = false;
            this._lastKey = "";
            this._mugBitmap = null;
            this._mugBitmapLoaded = false;
            this._glyphBitmap = null;
            this._glyphBitmapLoaded = false;
            this._kiyoshiBitmap = null;
            this._kiyoshiBitmapLoaded = false;
            this._loadMugBitmap();
            this._loadGlyphBitmap();
            this._loadKiyoshiBitmap();
        }

        _parseGlyphCoord(raw) {
            const m = String(raw ?? "").trim().match(/^(-?\d+)\s*,\s*(-?\d+)$/);
            if (!m) return null;
            const col = Number(m[1]);
            const row = Number(m[2]);
            if (!Number.isFinite(col) || !Number.isFinite(row) || col < 0 || row < 0) return null;
            return { col, row };
        }

        _loadGlyphBitmap() {
            this._glyphBitmapLoaded = false;
            if (!CFG.uiGlyphTilesetFile) return;
            this._glyphBitmap = ImageManager.loadTileset(CFG.uiGlyphTilesetFile);
            if (this._glyphBitmap) {
                this._glyphBitmap.smooth = false;
                this._glyphBitmap.addLoadListener(() => {
                    this._glyphBitmap.smooth = false;
                    this._glyphBitmapLoaded = true;
                    this._lastKey = "";
                    this.refresh();
                });
            }
        }

        _glyphDrawSize() {
            const cell = CFG.uiGlyphCellSize;
            return {
                cell,
                w: cell,
                h: cell,
                spacing: CFG.uiGlyphSpacing
            };
        }

        _drawCoordCell(rawCoord, x, y) {
            if (!this._glyphBitmap || !this._glyphBitmapLoaded) return false;
            const coord = this._parseGlyphCoord(rawCoord);
            if (!coord) return false;
            const bmp = this._glyphBitmap;
            const size = this._glyphDrawSize();
            const sx = coord.col * size.cell;
            const sy = coord.row * size.cell;
            if (sx + size.cell > bmp.width || sy + size.cell > bmp.height) return false;
            const dst = this.bitmap;
            const ctx = dst.context || dst._context;
            const prevSmoothing = ctx ? ctx.imageSmoothingEnabled : undefined;
            if (ctx) ctx.imageSmoothingEnabled = false;
            // 24x24 → 24x24。拡大・縮小なしで、そのまま転写する。
            dst.blt(bmp, sx, sy, size.cell, size.cell, x, y);
            if (ctx && prevSmoothing !== undefined) ctx.imageSmoothingEnabled = prevSmoothing;
            return true;
        }

        _drawCoordSequence(coords, x, y) {
            const size = this._glyphDrawSize();
            let dx = x;
            for (const rawCoord of coords) {
                this._drawCoordCell(rawCoord, dx, y);
                dx += size.w + size.spacing;
            }
            return dx;
        }

        _coordSequenceWidth(coords) {
            const size = this._glyphDrawSize();
            const count = Array.isArray(coords) ? coords.length : 0;
            if (count <= 0) return 0;
            return count * size.w + Math.max(0, count - 1) * size.spacing;
        }

        // V55: CLEAR専用の5x7ドット文字。
        // 既存のTl_Table座標パラメータには触れず、結果表示だけを独立したドット文字にする。
        _drawClearPixelWord(centerX, topY) {
            const patterns = {
                C: ["11111", "10000", "10000", "10000", "10000", "10000", "11111"],
                L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
                E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
                A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
                R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"]
            };
            const word = "CLEAR";
            const dot = 5;
            const gap = 5;
            const glyphW = 5 * dot;
            const glyphH = 7 * dot;
            const totalW = word.length * glyphW + (word.length - 1) * gap;
            let x = Math.floor(centerX - totalW / 2);
            const y = Math.floor(topY);
            const color = "#fffdf4";
            for (const ch of word) {
                const rows = patterns[ch];
                for (let row = 0; row < rows.length; row++) {
                    for (let col = 0; col < rows[row].length; col++) {
                        if (rows[row][col] === "1") {
                            this.bitmap.fillRect(x + col * dot, y + row * dot, dot, dot, color);
                        }
                    }
                }
                x += glyphW + gap;
            }
            return { width: totalW, height: glyphH };
        }

        _drawCountdownOverlay() {
            const m = this._manager;
            if (!m.isCountdownActive()) return;
            let coords = null;
            if (m.countdownPhase === 0) coords = [CFG.uiSlots.countdown3];
            else if (m.countdownPhase === 1) coords = [CFG.uiSlots.countdown2];
            else if (m.countdownPhase === 2) coords = [CFG.uiSlots.countdown1];
            else if (m.countdownPhase === 3) coords = CFG.uiSlots.startLabel;
            if (!coords) return;
            const w = Math.max(80, this._coordSequenceWidth(coords) + 32);
            const h = 56;
            const x = Math.floor(UI_CENTER_X - (w / 2));
            const y = Math.floor(UI_CENTER_Y - (h / 2));
            this._drawPixelPanel(x, y, w, h, true);
            const textX = x + Math.floor((w - this._coordSequenceWidth(coords)) / 2);
            this._drawCoordSequence(coords, textX, y + 16);
        }

        _drawAmountSlots(value, x, y) {
            const size = this._glyphDrawSize();
            let dx = x;
            const digits = String(Math.max(0, Math.floor(Number(value) || 0)));
            for (const digitChar of digits) {
                const index = Number(digitChar);
                const rawCoord = CFG.uiSlots.digits[index];
                this._drawCoordCell(rawCoord, dx, y);
                dx += size.w + size.spacing;
            }
            return dx;
        }

        _loadMugBitmap() {
            if (!CFG.uiMugCharacterFile) return;
            this._mugBitmapLoaded = false;
            this._mugBitmap = ImageManager.loadCharacter(CFG.uiMugCharacterFile);
            if (this._mugBitmap) {
                this._mugBitmap.addLoadListener(() => {
                    this._mugBitmapLoaded = true;
                    this._lastKey = "";
                    this.refresh();
                });
            }
        }

        _loadKiyoshiBitmap() {
            this._kiyoshiBitmapLoaded = false;
            this._kiyoshiBitmap = ImageManager.loadCharacter(KIYOSHI_UI_CHARACTER_FILE);
            if (this._kiyoshiBitmap) {
                this._kiyoshiBitmap.smooth = false;
                this._kiyoshiBitmap.addLoadListener(() => {
                    this._kiyoshiBitmap.smooth = false;
                    this._kiyoshiBitmapLoaded = true;
                    this._lastKey = "";
                    this.refresh();
                });
            }
        }

        _kiyoshiPatternIndex() {
            const m = this._manager;
            if (!m || !m.active || m.isCountdownActive()) return 1;
            const fast = m.currentDrainMultiplier > 1.0;
            const fps = 60;
            const stepFrames = fast ? 8 : 16;
            const seq = [0, 1, 2, 1];
            const tick = Math.floor(Graphics.frameCount / stepFrames) % seq.length;
            return seq[tick];
        }

        _drawKiyoshiIcon(x, y) {
            if (!this._kiyoshiBitmap || !this._kiyoshiBitmapLoaded) return false;
            const bmp = this._kiyoshiBitmap;
            const big = ImageManager.isBigCharacter(KIYOSHI_UI_CHARACTER_FILE);
            const pw = big ? bmp.width / 3 : bmp.width / 12;
            const ph = big ? bmp.height / 4 : bmp.height / 8;
            const index = KIYOSHI_UI_CHARACTER_INDEX;
            const blockX = big ? 0 : (index % 4) * 3;
            const blockY = big ? 0 : Math.floor(index / 4) * 4;
            const pattern = this._kiyoshiPatternIndex();
            const directionRow = 0; // 下向き
            const sx = (blockX + pattern) * pw;
            const sy = (blockY + directionRow) * ph;
            const dst = this.bitmap;
            const ctx = dst.context || dst._context;
            const prevSmoothing = ctx ? ctx.imageSmoothingEnabled : undefined;
            if (ctx) ctx.imageSmoothingEnabled = false;
            dst.blt(bmp, sx, sy, pw, ph, x, y, pw, ph);
            if (ctx && prevSmoothing !== undefined) ctx.imageSmoothingEnabled = prevSmoothing;
            return true;
        }

        update() {
            super.update();
            const m = this._manager;
            const key = [
                m.active, m.remainingInt(), Math.ceil(m.timeLeft * 10),
                m.actionLocked, m.refillState, Math.ceil(m.noticeElapsed * 10), m.noticeText, m.noticeType,
                m.countdownPhase, Math.ceil(m.countdownElapsed * 10),
                m.clearPhase, m.kiyoshiResultPhase,
                Math.round((m.currentDrainMultiplier || 1) * 10), this._kiyoshiPatternIndex()
            ].join("|");
            if (key !== this._lastKey) {
                this._lastKey = key;
                this.refresh();
            }
        }

        _drawPixelPanel(x, y, w, h, enabled = true) {
            const b = this.bitmap;
            const border = enabled ? "#f0ede2" : "#918f89";
            const bg = enabled ? "#151a1f" : "#24272a";
            const inner = enabled ? "#31363b" : "#3a3d40";

            // 外枠（角4pxカット）
            b.fillRect(x + 4, y, w - 8, h, border);
            b.fillRect(x, y + 4, w, h - 8, border);

            // 内側の黒面
            b.fillRect(x + 7, y + 3, w - 14, h - 6, bg);
            b.fillRect(x + 3, y + 7, w - 6, h - 14, bg);

            // 内側の細い装飾ライン
            b.fillRect(x + 9, y + 7, w - 18, 2, inner);
            b.fillRect(x + 9, y + h - 9, w - 18, 2, inner);
            b.fillRect(x + 7, y + 9, 2, h - 18, inner);
            b.fillRect(x + w - 9, y + 9, 2, h - 18, inner);

            // 四隅のドット飾り
            const dot = enabled ? "#fffaf0" : "#aaa7a0";
            b.fillRect(x + 7, y + 7, 3, 3, dot);
            b.fillRect(x + w - 10, y + 7, 3, 3, dot);
            b.fillRect(x + 7, y + h - 10, 3, 3, dot);
            b.fillRect(x + w - 10, y + h - 10, 3, 3, dot);
        }

        _drawPixelMeter(x, y, w, h, ratio, fillColor, segmented = false) {
            const b = this.bitmap;
            const r = clamp(ratio, 0, 1);
            b.fillRect(x, y, w, h, "#f0ede2");
            b.fillRect(x + 3, y + 3, w - 6, h - 6, "#0a0c0e");
            const innerX = x + 5;
            const innerY = y + 5;
            const innerW = Math.max(0, w - 10);
            const innerH = Math.max(0, h - 10);
            const fillW = Math.floor(innerW * r);
            if (fillW <= 0) return;

            if (!segmented) {
                b.fillRect(innerX, innerY, fillW, innerH, fillColor);
                if (innerH >= 5) b.fillRect(innerX, innerY, fillW, 2, "rgba(255,255,255,0.24)");
                return;
            }

            const segmentW = 13;
            const gap = 3;
            let px = innerX;
            const limit = innerX + fillW;
            while (px < limit) {
                const sw = Math.min(segmentW, limit - px);
                if (sw > 0) b.fillRect(px, innerY, sw, innerH, fillColor);
                px += segmentW + gap;
            }
        }

        _useSpButtonDisplay() {
            return this._manager.usesSpButtonDisplay();
        }

        _drawPixelButton(rawCoord, x, y, color, enabled = true) {
            const b = this.bitmap;
            const border = enabled ? "#f4efe4" : "#8d8a84";
            const fill = enabled ? color : "#55585b";
            const size = 34;

            // 白い八角形外枠
            b.fillRect(x + 5, y, size - 10, size, border);
            b.fillRect(x, y + 5, size, size - 10, border);
            // 色付き八角形
            b.fillRect(x + 7, y + 3, size - 14, size - 6, fill);
            b.fillRect(x + 3, y + 7, size - 6, size - 14, fill);

            // ボタン記号も文字認識はせず、指定された座標セルをそのまま表示する。
            const glyphSize = this._glyphDrawSize();
            const gx = x + Math.floor((size - glyphSize.w) / 2) + BUTTON_GLYPH_OFFSET_X;
            const gy = y + Math.floor((size - glyphSize.h) / 2) + BUTTON_GLYPH_OFFSET_Y;
            this._drawCoordCell(rawCoord, gx, gy);
        }

        _drawBottomActionGroup(panelX, panelY, panelW, panelH, buttonCoord, labelCoords, color, enabled = true) {
            const buttonSize = 34;
            const buttonX = panelX + 11;
            const labelX = panelX + 58;
            const buttonY = panelY + Math.floor((panelH - buttonSize) / 2);
            const labelH = this._glyphDrawSize().h;
            const labelY = panelY + Math.floor((panelH - labelH) / 2);

            // 横位置はV43以前の配置を維持し、縦方向だけ各枠の中央へ合わせる。
            this._drawPixelButton(buttonCoord, buttonX, buttonY, color, enabled);
            this._drawCoordSequence(labelCoords, labelX, labelY);
        }

        _drawMugIcon(x, y) {
            if (!this._mugBitmap || !this._mugBitmapLoaded) return false;
            const bitmap = this._mugBitmap;
            const charIndex = Math.max(0, Math.min(7, Number(CFG.uiMugCharacterIndex || 0)));
            const big = ImageManager.isBigCharacter(CFG.uiMugCharacterFile);
            const pw = bitmap.width / (big ? 3 : 12);
            const ph = bitmap.height / (big ? 4 : 8);
            const blockX = big ? 0 : (charIndex % 4) * 3;
            const blockY = big ? 0 : Math.floor(charIndex / 4) * 4;
            let dirRow = 0;
            const ratio = clamp(this._manager.remaining / 150, 0, 1);

            // !Ch_Door4 のジョッキ：下=満タン / 左=60% / 右=30% / 上=空
            if (ratio <= 0) dirRow = 3;       // 上向き：空
            else if (ratio <= 0.34) dirRow = 2; // 右向き：30%
            else if (ratio <= 0.67) dirRow = 1; // 左向き：60%
            else dirRow = 0;                    // 下向き：満タン

            const sx = (blockX + 1) * pw; // 各方向の中央パターン
            const sy = (blockY + dirRow) * ph;
            // 元素材が48x48なので等倍描画。ドットを崩さない。
            this.bitmap.blt(bitmap, sx, sy, pw, ph, x, y, pw, ph);
            return true;
        }

        refresh() {
            const m = this._manager;
            const b = this.bitmap;
            b.clear();
            if (!m.shouldShowHud()) return;

            b.fontFace = $gameSystem.mainFontFace();
            b.outlineColor = "rgba(0,0,0,0.90)";
            b.outlineWidth = 3;

            // ── 左上：生成イメージを正本にした残量パネル ──
            const leftX = 144;
            const topY = 10;
            const leftW = 285;
            const topH = 78;
            this._drawPixelPanel(leftX, topY, leftW, topH, true);
            this._drawMugIcon(leftX + 11, topY + 15);

            const glyphY = topY + 14;
            let textX = this._drawCoordSequence(CFG.uiSlots.leftPrefix, leftX + 70, glyphY);
            textX += Math.round(this._glyphDrawSize().w * 0.35);
            textX = this._drawAmountSlots(m.remainingInt(), textX, glyphY);
            textX += Math.round(this._glyphDrawSize().w * 0.20);
            this._drawCoordSequence(CFG.uiSlots.leftUnit, textX, glyphY);
            this._drawPixelMeter(
                leftX + 70,
                topY + 47,
                leftW - 86,
                18,
                clamp(m.remaining / 150, 0, 1),
                "#2577ee",
                false
            );

            // ── 右上：独立したキヨシ接近パネル ──
            const rightW = 285;
            const rightH = 78;
            const rightX = 435;
            const rightY = 10;
            this._drawPixelPanel(rightX, rightY, rightW, rightH, true);
            this._drawKiyoshiIcon(rightX + 13, rightY + 15);
            this._drawCoordSequence(CFG.uiSlots.rightLabel, rightX + 70, rightY + 14);

            const approachRatio = m.meterRatio();
            const dangerColor = approachRatio <= 0.25 ? "#ff3d25" : approachRatio <= 0.50 ? "#ff6a1e" : "#32c759";
            this._drawPixelMeter(
                rightX + 70,
                rightY + 47,
                rightW - 86,
                18,
                approachRatio,
                dangerColor,
                true
            );

            // ── 下：A/Bを別々の独立パネルにする ──
            // V62: 監視者BADでMZ側の会話へ返った瞬間から、
            // 下部Z/X（SPではA/B）UIだけを非表示にする。
            const hideBottomActionUi =
                m.watcherResultPhase === "mz" ||
                m.kiyoshiResultPhase === "mz";
            if (!hideBottomActionUi) {
                const enabled = !m.actionLocked && !m.failed && !m.isClearResultActive();
                const bottomH = 58;
                const aW = 237;
                const bW = 237;
                // 下UIは x=4 タイル（4*48=192px）から10マス分=480pxで固定配置。
                // PC: ZUI / XUI、SP: BUI / AUI（中央空白6px）。
                const layoutStartX = 4 * 48;
                const edgeBlank = 0;
                const middleBlank = 6;
                const bottomY = Graphics.boxHeight - bottomH - 18;
                const ax = layoutStartX + edgeBlank;
                const bx = ax + aW + middleBlank;

                this._drawPixelPanel(ax, bottomY, aW, bottomH, enabled);
                this._drawPixelPanel(bx, bottomY, bW, bottomH, enabled);

                const spButtons = this._useSpButtonDisplay();
                if (spButtons) {
                    this._drawBottomActionGroup(ax, bottomY, aW, bottomH, CFG.uiSlots.spButtonB, CFG.uiSlots.bLabel, "#d93a2f", enabled);
                    this._drawBottomActionGroup(bx, bottomY, bW, bottomH, CFG.uiSlots.spButtonA, CFG.uiSlots.aLabel, "#236fe8", enabled);
                } else {
                    this._drawBottomActionGroup(ax, bottomY, aW, bottomH, CFG.uiSlots.pcButtonZ, CFG.uiSlots.aLabel, "#236fe8", enabled);
                    this._drawBottomActionGroup(bx, bottomY, bW, bottomH, CFG.uiSlots.pcButtonX, CFG.uiSlots.bLabel, "#d93a2f", enabled);
                }
            }

            // ── 一時通知も同じレトロ枠へ統一 ──
            if ((m.noticeElapsed > 0 || m.isResultNoticeActive()) && m.noticeText) {
                let coords = null;
                if (m.noticeType === "seen") coords = CFG.uiSlots.seenLabel;
                else if (m.noticeType === "kiyoshiCame") coords = CFG.uiSlots.kiyoshiCameLabel;
                else if (m.noticeType === "refilled") coords = CFG.uiSlots.refilledLabel;
                else if (m.noticeType === "refused") coords = CFG.uiSlots.refusedLabel;
                const useGlyph = Array.isArray(coords);
                const nw = useGlyph ? Math.max(154, this._coordSequenceWidth(coords) + 34) : 330;
                const nh = 46;
                const nx = Math.floor(UI_CENTER_X - (nw / 2));
                const ny = Math.floor(UI_CENTER_Y - (nh / 2));
                this._drawPixelPanel(nx, ny, nw, nh, true);
                if (useGlyph) {
                    const tx = nx + Math.floor((nw - this._coordSequenceWidth(coords)) / 2);
                    this._drawCoordSequence(coords, tx, ny + 11);
                } else {
                    b.fontSize = 20;
                    b.textColor = "#fffdf4";
                    b.drawText(m.noticeText, nx + 14, ny + 9, nw - 28, 28, "center");
                }
            }

            if (m.isClearDisplayActive()) {
                const cw = CLEAR_PANEL_W;
                const ch = CLEAR_PANEL_H;
                const cx = Math.floor(UI_CENTER_X - (cw / 2));
                const cy = CLEAR_PANEL_TOP;
                this._drawPixelPanel(cx, cy, cw, ch, true);
                this._drawClearPixelWord(UI_CENTER_X, cy + 18);
            }

            this._drawCountdownOverlay();
        }
    }

    class Sprite_BarDrinkDebug extends Sprite {
        constructor(manager) {
            super(new Bitmap(320, 200));
            this._manager = manager;
            this.x = 8;
            this.y = 72;
            this._tick = 0;
        }

        update() {
            super.update();
            this.visible = CFG.showDebug && this._manager.active;
            if (!this.visible) return;
            this._tick++;
            if (this._tick % 3 === 0) this.refresh();
        }

        _drawMugIcon(x, y, size) {
            if (!this._mugBitmap || !this._mugBitmapLoaded) return false;
            const bitmap = this._mugBitmap;
            const charIndex = Math.max(0, Math.min(7, Number(CFG.uiMugCharacterIndex || 0)));
            const big = ImageManager.isBigCharacter(CFG.uiMugCharacterFile);
            const pw = bitmap.width / (big ? 3 : 12);
            const ph = bitmap.height / (big ? 4 : 8);
            const blockX = big ? 0 : (charIndex % 4) * 3;
            const blockY = big ? 0 : Math.floor(charIndex / 4) * 4;
            let dirRow = 0;
            const ratio = this._manager.remaining / 150;
            // 下=満タン, 左=60%, 右=30%, 上=空
            if (ratio <= 0) dirRow = 3; // up
            else if (ratio <= 0.34) dirRow = 2; // right
            else if (ratio <= 0.67) dirRow = 1; // left
            else dirRow = 0; // down
            const sx = (blockX + 1) * pw; // 中央フレーム
            const sy = (blockY + dirRow) * ph;
            this.bitmap.blt(bitmap, sx, sy, pw, ph, x, y, size, size);
            return true;
        }

        refresh() {
            const m = this._manager;
            const b = this.bitmap;
            b.clear();
            b.paintOpacity = 150;
            b.fillRect(0, 0, 320, 200, "#000000");
            b.paintOpacity = 255;
            b.fontSize = 17;
            b.textColor = "#ffffff";
            const lines = [
                "BAR MOCK V57 / LV1",
                `METER ${m.timeLeft.toFixed(1)} x${m.currentDrainMultiplier.toFixed(1)}  TOTAL ${m.playElapsed.toFixed(1)}`,
                `ML ${m.remaining.toFixed(1)}  HOLD ${m.holdElapsed.toFixed(1)}`,
                `CUE ${m.scheduleState.toUpperCase()} ${m.currentWho || "-"}  T${m.telegraphTarget.toFixed(2)} NEXT ${m._queuedWatcher || "-"}`,
                `BRANCH ${m.currentBranch || "-"}  DET ${m.detectElapsed.toFixed(2)}`,
                `MASTER Y${m.masterY()} ${m.refillState.toUpperCase()}  NEXT ${Number.isFinite(m.nextRefillAt) ? Math.max(0, m.nextRefillAt - m.playElapsed).toFixed(1) : "-"}`,
                `POUR ${m.refillAttackStarted}/${m.refillAttackTarget}  LOCK ${m.actionLocked ? "ON" : "OFF"}  MISS ${m.missCount}`,
                `CLEAR ${m.clearPhase.toUpperCase()}  F${m.clearFrames}/${CFG.clearMinFrames}  REL ${m.clearReleaseReady ? "OK" : "WAIT"}`
            ];
            lines.forEach((line, i) => b.drawText(line, 7, 4 + i * 24, 306, 22, "left"));
        }
    }

    class Sprite_BarDrinkSweatIcon extends Sprite {
        constructor(manager) {
            super();
            this._manager = manager;
            this._frameIndex = 0;
            this._waitCount = 0;
            this._bitmapReady = false;
            this.anchor.set(0.5, 1.0);
            this.x = 0;
            this.y = -48;
            this.visible = false;
            this.bitmap = ImageManager.loadCharacter(SWEAT_CHARACTER_FILE);
            if (this.bitmap) {
                this.bitmap.smooth = false;
                this.bitmap.addLoadListener(() => {
                    this.bitmap.smooth = false;
                    this._bitmapReady = true;
                    this._refreshSweatFrame();
                });
            }
        }

        update() {
            super.update();
            const active = !!(this._manager && this._manager.isPlayerAbsorbingVisual());
            this.visible = active;
            if (!active) {
                this._frameIndex = 0;
                this._waitCount = 0;
                this._refreshSweatFrame();
                return;
            }

            const waits = [
                CFG.sweatDownWaitFrames,
                CFG.sweatLeftWaitFrames,
                CFG.sweatRightWaitFrames,
                CFG.sweatUpWaitFrames
            ];
            this._waitCount += 1;
            if (this._waitCount >= waits[this._frameIndex]) {
                this._waitCount = 0;
                this._frameIndex = (this._frameIndex + 1) % 4;
                this._refreshSweatFrame();
            }
        }

        _refreshSweatFrame() {
            if (!this.bitmap || !this._bitmapReady) return;
            const big = ImageManager.isBigCharacter(SWEAT_CHARACTER_FILE);
            const pw = this.bitmap.width / (big ? 3 : 12);
            const ph = this.bitmap.height / (big ? 4 : 8);
            const blockX = big ? 0 : (SWEAT_CHARACTER_INDEX % 4) * 3;
            const blockY = big ? 0 : Math.floor(SWEAT_CHARACTER_INDEX / 4) * 4;
            const directionRow = this._frameIndex; // 下→左→右→上 = 0→1→2→3
            const sx = (blockX + SWEAT_PATTERN_INDEX) * pw;
            const sy = (blockY + directionRow) * ph;
            this.setFrame(sx, sy, pw, ph);
        }
    }

    class BarDrinkMockManager {
        usesSpButtonDisplay() {
            if (CFG.inputButtonDisplayMode === "sp") return true;
            if (CFG.inputButtonDisplayMode === "pc") return false;
            if (typeof Utils !== "undefined" && typeof Utils.isMobileDevice === "function") {
                return !!Utils.isMobileDevice();
            }
            if (typeof navigator !== "undefined") {
                return /Android|iPhone|iPad|iPod|Mobile/i.test(String(navigator.userAgent || ""));
            }
            return false;
        }

        constructor() {
            this.active = false;
            this.failed = false;
            this.remaining = 150;
            this._timerSec = timerForDifficulty();
            this.timeLeft = this._timerSec;
            this.playElapsed = 0;
            this.holdElapsed = 0;
            this.detectElapsed = 0;
            this.watchRiskLatched = false; // 同一の連続監視中に一度でも吸水したか
            this.currentDrainMultiplier = 1;
            this.missCount = 0;

            this.scheduleState = "gap";
            this.scheduleElapsed = 0;
            this.gapTarget = 1.5;
            this.currentWho = "";
            this.currentBranch = "";
            this.branchElapsed = 0;
            this.telegraphTarget = 0.60;
            this._queuedWatcher = "";
            this._doubleLookUsed = false;
            this._branchBag = [];

            this.refillState = "wander";
            this.refillElapsed = 0;
            this.nextRefillAt = CFG.refillFirstSec;
            this.refillDeadline = 0;
            this.refillArmed = false;
            this.masterTargetY = null;
            this.masterPauseElapsed = 0;
            this._masterOriginal = null;
            this._refillPlan = [];
            this._refillPlanIndex = 0;
            this._currentMasterDecision = "fake";
            this.refillAttackTarget = 0;
            this.refillAttackStarted = 0;
            this.currentDrainMultiplier = 1;

            this.actionLocked = false;
            this.actionLockElapsed = 0;
            this.actionBalloonSeen = false;
            this.awaitARelease = true;

            this.failElapsed = 0;
            this.failReason = "";
            this.noticeText = "";
            this.noticeElapsed = 0;
            this.noticeType = "";
            this.countdownPhase = 0;
            this.countdownElapsed = 0;

            this.clearPhase = "none";
            this.clearFrames = 0;
            this.clearReleaseReady = false;
            this._clearBalloonQueued = false;
            this._clearBalloonSprite = null;
            this._clearBalloonTarget = null;
            this._handoffPatternStates = {};
            this._handoffLatched = new Set();
            // V66: CLEAR表示中だけ、マスターを(5,8)へ自然に戻す。
            this._clearMasterReturning = false;

            // V56: キヨシ到着結果。
            // handoff = NPCの足踏みを中央コマへ揃えてMZへ返す待機中
            // mz      = MZ側演出中。「キヨシきた！」表示とNPC固定だけを保持
            this.kiyoshiResultPhase = "none";

            // V58: 監視者発見結果。
            // balloon = 見つけた監視者の電球バルーン1回を待つ
            // handoff = NPCの足踏みを中央コマへ揃えてMZへ返す待機中
            // mz      = MZ側演出中。「みられた！」表示とNPC固定だけを保持
            this.watcherResultPhase = "none";
            this.detectedWatcherKey = "";
            this._watcherBalloonSeen = false;
            this._watcherBalloonElapsed = 0;

            this._original = {};
            this._glassOriginal = {};
            this._safeDirs = {};
            this._watchDirs = {};
            this._fakeDirs = {};

            this._hud = null;
            this._debug = null;
            // V62: HUDより手前に出す結果演出用サヤカバルーン
            this._resultPlayerBalloonSprite = null;
            this._resultPlayerBalloonTarget = null;
            this._sweat = null;
            this._lastNow = 0;
            // V01: 専用の音声バッファ。通常SEの再生／停止に干渉しない。
            this._absorbSeBuffer = null;
            this._absorbSePlaying = false;
            this._absorbSeLoadErrorReported = false;
            this._absorbSeDebugSprite = null;

            // V59: 通常酒場 → ミニゲーム用ページ切替時の足踏み位相だけを引き継ぐ。
            // ゲームルール・監視ロジック・方向ルールには触れない。
            this._seamlessStartArmed = false;
            this._seamlessPatternSnapshot = {};
            this._seamlessPendingEventIds = new Set();
        }

        // V04: BGMはMZ標準のplayBgm（OGGを全区間ループ）で管理する。
        _playMiniGameBgm() {
            if (!CFG.miniGameBgmName) return;
            AudioManager.playBgm({
                name: CFG.miniGameBgmName,
                volume: CFG.miniGameBgmVolume,
                pitch: 100,
                pan: 0
            }, 0);
        }

        _fadeMiniGameBgm() {
            // 同一マップ上の別のBGMをフェードさせない。
            const current = AudioManager._currentBgm;
            if (current && current.name === CFG.miniGameBgmName) {
                AudioManager.fadeOutBgm(2);
            }
        }

        // SEは独立WebAudioバッファを使い、既存のSE再生や音量には干渉しない。
        // 再生位置は必ず残量から計算するため、継ぎ足しも正しい秒数へ戻る。
        _absorbSeOffset() {
            return Math.max(0, Math.min(12, (150 - this.remaining) / CFG.absorbPerSec));
        }

        _preloadAbsorbSe() {
            if (!CFG.absorbSeName || this._absorbSeBuffer) return;
            this._absorbSeBuffer = AudioManager.createBuffer('se/', CFG.absorbSeName);
            this._absorbSeLoadErrorReported = false;
        }

        _stopAbsorbSe() {
            // 読み込み途中のバッファではplay()しないため、読み込み完了通知を消さない。
            if (this._absorbSePlaying && this._absorbSeBuffer) {
                this._absorbSeBuffer.stop();
            }
            this._absorbSePlaying = false;
        }

        _updateAbsorbSe(absorbing) {
            if (!CFG.absorbSeName || CFG.absorbSeVolume <= 0 || !absorbing) {
                this._stopAbsorbSe();
                return;
            }
            this._preloadAbsorbSe();
            const audio = this._absorbSeBuffer;
            if (!audio) return;
            if (typeof audio.isError === 'function' && audio.isError()) {
                if (!this._absorbSeLoadErrorReported) {
                    this._absorbSeLoadErrorReported = true;
                    console.warn(`[BarDrinkMock V02] 吸水SE読み込み失敗: ${CFG.absorbSeName}.ogg / .m4a （audio/se/ を確認）`);
                }
                return;
            }
            // WebAudio.play()に読込中の予約を任せると、Aを離してstopした際に
            // 読込完了リスナーが削除され、音が鳴らないことがある。
            // 必ず読込後にplayし、読み込み中は毎フレーム待機する。
            if (typeof audio.isReady === 'function' && !audio.isReady()) return;
            if (this._absorbSePlaying) {
                // 途中で再生が自然終了した場合も再開可能にする。
                if (typeof audio.isPlaying !== 'function' || audio.isPlaying()) return;
                this._absorbSePlaying = false;
            }
            AudioManager.updateBufferParameters(audio, AudioManager.seVolume, {
                name: CFG.absorbSeName,
                volume: CFG.absorbSeVolume,
                pitch: 100,
                pan: 0
            });
            audio.play(false, this._absorbSeOffset());
            this._absorbSePlaying = true;
        }

        _attachAbsorbSeDebug(scene) {
            if (!CFG.absorbSeDebug || !scene || this._absorbSeDebugSprite) return;
            const sprite = new Sprite(new Bitmap(510, 62));
            sprite.x = 3;
            sprite.y = 4;
            sprite.z = 999;
            this._absorbSeDebugSprite = sprite;
            scene.addChild(sprite);
        }

        _updateAbsorbSeDebug() {
            if (!CFG.absorbSeDebug) return;
            const sprite = this._absorbSeDebugSprite;
            if (!sprite || !sprite.bitmap) return;
            const audio = this._absorbSeBuffer;
            const ready = audio && typeof audio.isReady === 'function' && audio.isReady();
            const error = audio && typeof audio.isError === 'function' && audio.isError();
            const live = audio && typeof audio.isPlaying === 'function' && audio.isPlaying();
            const status = error ? 'LOAD ERROR' : ready ? 'READY' : audio ? 'LOADING' : 'NO BUFFER';
            const text = `ABSORB SE ${status} / ${live ? 'PLAY' : 'STOP'} / ${this.active ? 'MINIGAME' : 'INACTIVE'}`;
            const text2 = `${CFG.absorbSeName}  VOL:${CFG.absorbSeVolume} MIX:${AudioManager.seVolume} POS:${this._absorbSeOffset().toFixed(2)}s`;
            sprite.bitmap.clear();
            sprite.bitmap.fillRect(0, 0, 510, 62, 'rgba(0,0,0,0.80)');
            sprite.bitmap.fontSize = 16;
            sprite.bitmap.textColor = error ? '#ff8888' : '#ffffff';
            sprite.bitmap.drawText(text, 6, 2, 498, 26);
            sprite.bitmap.drawText(text2, 6, 29, 498, 26);
        }

        _detachAbsorbSeDebug() {
            const sprite = this._absorbSeDebugSprite;
            if (sprite && sprite.parent) sprite.parent.removeChild(sprite);
            if (sprite && typeof sprite.destroy === 'function') {
                sprite.destroy({children:true, texture:false, baseTexture:false});
            }
            this._absorbSeDebugSprite = null;
        }

        prepareSeamlessStart() {
            if ($gameMap.mapId() !== CFG.mapId) return;
            this._seamlessPatternSnapshot = {};
            this._seamlessPendingEventIds = new Set();

            const ids = [CFG.sisterId, CFG.vikingId, CFG.mageId, CFG.masterId];
            for (const id of ids) {
                const ev = $gameMap.event(Number(id));
                if (!ev) continue;
                this._seamlessPatternSnapshot[Number(id)] = {
                    rawPattern: Number(ev._pattern ?? 1),
                    animationCount: Number(ev._animationCount ?? 0)
                };
                this._seamlessPendingEventIds.add(Number(id));
            }
            this._seamlessStartArmed = this._seamlessPendingEventIds.size > 0;
        }

        shouldPreserveSeamlessPattern(eventId) {
            return !!(
                this._seamlessStartArmed &&
                this._seamlessPendingEventIds.has(Number(eventId))
            );
        }

        restoreSeamlessPatternAfterPageSetup(ev) {
            if (!ev) return;
            const id = Number(ev.eventId());
            const snap = this._seamlessPatternSnapshot[id];
            if (snap) {
                ev._pattern = snap.rawPattern;
                ev._animationCount = snap.animationCount;
            }

            // StartMockが既に開始済みなら、既存仕様の初期方向だけを再適用する。
            // 方向・ゲーム内容は従来仕様のまま。
            if (this.active) {
                if (id === CFG.sisterId) ev.setDirection(this.safeDirection("sister"));
                else if (id === CFG.vikingId) ev.setDirection(this.safeDirection("viking"));
                else if (id === CFG.mageId) ev.setDirection(this.safeDirection("mage"));
                else if (id === CFG.masterId) ev.setDirection(DIR.LEFT);
            }

            this._seamlessPendingEventIds.delete(id);
            if (this._seamlessPendingEventIds.size <= 0) {
                this._seamlessStartArmed = false;
                this._seamlessPatternSnapshot = {};
            }
        }

        start() {
            if (this.active) return;
            // V58: キヨシ到着／監視者発見の結果をMZ側で保持している間は、
            // 元イベントが決定キーで再起動してもミニゲームを再開始しない。
            if (this.isResultNoticeActive()) {
                return;
            }
            if ($gameMap.mapId() !== CFG.mapId) {
                SoundManager.playBuzzer();
                console.warn(`[BarDrinkMock] 対象外マップ: ${$gameMap.mapId()}`);
                return;
            }
            this.active = true;
            this._captureOriginalStates();
            $gamePlayer.locate(CFG.playerX, CFG.playerY);
            this._prepareDirections();

            // V60:
            // 初回開始では、通常酒場の見た目を3・2・1・START中まで維持する。
            // ミニゲーム用ページ(#0235)・向き・グラス・マスター初期位置・サヤカ用画像は
            // カウントダウン終了の瞬間にだけ既存仕様へ切り替える。
            this._resetRun(true, true);
            // 「3」のカウントダウンが出始めるタイミングからBGMを切り替える。
            this._playMiniGameBgm();
            this._attachSprites();
            this._lastNow = performance.now();
        }

        abort() {
            if (!this.active) {
                if (this.isResultNoticeActive()) this.endResultNotice();
                return;
            }
            this._finish(false);
        }

        _resetRun(resetMiss, deferInitialVisualSetup = false) {
            this._stopAbsorbSe();
            this._preloadAbsorbSe();
            if (resetMiss) this.missCount = 0;
            this.failed = false;
            this.failElapsed = 0;
            this.failReason = "";
            this.remaining = 150;
            this._timerSec = timerForDifficulty();
            this.timeLeft = this._timerSec;
            this.playElapsed = 0;
            this.holdElapsed = 0;
            this.detectElapsed = 0;
            this.watchRiskLatched = false;
            this.awaitARelease = true;
            this.noticeText = "";
            this.noticeElapsed = 0;
            this.noticeType = "";
            this.countdownPhase = 0;
            this.countdownElapsed = CFG.countdownDigitSec;
            this.clearPhase = "none";
            this.clearFrames = 0;
            this.clearReleaseReady = false;
            this._clearBalloonQueued = false;
            this._clearBalloonSprite = null;
            this._clearBalloonTarget = null;
            this._handoffPatternStates = {};
            this._handoffLatched = new Set();
            // V66: CLEAR表示中だけ、マスターを(5,8)へ自然に戻す。
            this._clearMasterReturning = false;
            this.kiyoshiResultPhase = "none";
            this.watcherResultPhase = "none";
            if ($gameSwitches) $gameSwitches.setValue(KIYOSHI_SCENE_SWITCH_ID, false);
            this.detectedWatcherKey = "";
            this._watcherBalloonSeen = false;
            this._watcherBalloonElapsed = 0;
            if (CFG.watcherResultVariableId > 0 && $gameVariables) {
                $gameVariables.setValue(CFG.watcherResultVariableId, 0);
            }
            this._cancelActionLock();
            this._resetWatchSchedule();
            this._resetRefill();

            // V60: 初回開始だけ、視覚状態の初期化をカウントダウン終了まで遅延。
            // リトライ時は従来どおり即座に既存の初期状態へ戻す。
            this._initialVisualSetupDeferred = !!deferInitialVisualSetup;
            if (!this._initialVisualSetupDeferred) {
                this._setAllSafe();
                this._hideAllGlasses();
                this._restoreMasterPositionForRetry();
                this._applyMiniGamePlayerVisual();
            }
        }

        isCountdownActive() {
            return this.countdownPhase >= 0 && this.countdownPhase <= 3;
        }

        _updateCountdown(dt) {
            this.countdownElapsed = Math.max(0, this.countdownElapsed - dt);
            if (this.countdownElapsed > 0) return;
            this.countdownPhase += 1;
            if (this.countdownPhase <= 2) {
                this.countdownElapsed = CFG.countdownDigitSec;
            } else if (this.countdownPhase === 3) {
                this.countdownElapsed = CFG.countdownStartSec;
            } else {
                this.countdownElapsed = 0;
                this._commitInitialMiniGameVisuals();
            }
        }

        _commitInitialMiniGameVisuals() {
            if (!this._initialVisualSetupDeferred) return;
            this._initialVisualSetupDeferred = false;

            // ページ切替直前の足踏み位相をその場で取得する。
            // これにより、カウントダウン開始時ではなく「実際に切り替わる瞬間」のコマを引き継ぐ。
            this.prepareSeamlessStart();

            // ミニゲーム開始の瞬間にだけ #0235 をON。
            // ゲーム本体のルール・監視ロジック・抽選には一切変更なし。
            if (!$gameSwitches.value(MINIGAME_VISUAL_SWITCH_ID)) {
                $gameSwitches.setValue(MINIGAME_VISUAL_SWITCH_ID, true);
                // requestRefresh待ちの1フレームを作らず、その場でページを更新する。
                if ($gameMap && typeof $gameMap.refresh === "function") {
                    $gameMap.refresh();
                }
            }

            // ここから先はV58までと同じミニゲーム初期状態。
            this._setAllSafe();
            this._hideAllGlasses();
            this._restoreMasterPositionForRetry();
            this._applyMiniGamePlayerVisual();
        }

        _applyMiniGamePlayerVisual() {
            if (!this.active) return;
            if (typeof $gamePlayer.setImage === "function") {
                if ($gamePlayer.characterName() !== PLAYER_MINIGAME_CHARACTER_FILE || $gamePlayer.characterIndex() !== PLAYER_MINIGAME_CHARACTER_INDEX) {
                    $gamePlayer.setImage(PLAYER_MINIGAME_CHARACTER_FILE, PLAYER_MINIGAME_CHARACTER_INDEX);
                }
            }
            if (typeof $gamePlayer.setDirectionFix === "function") {
                $gamePlayer.setDirectionFix(false);
            }
            const targetDir = this.isPlayerAbsorbingVisual() ? DIR.RIGHT : DIR.LEFT;
            if ($gamePlayer.direction() !== targetDir) {
                $gamePlayer.setDirection(targetDir);
            }
        }

        update() {
            this._updatePlayerResultBalloon();
            if (!this.active) {
                this._stopAbsorbSe();
                return;
            }
            const now = performance.now();
            let dt = this._lastNow > 0 ? (now - this._lastNow) / 1000 : 1 / 60;
            this._lastNow = now;
            dt = clamp(dt, 0, 0.05);

            // V67: 残量に応じてEvent066のグラス画像を同期。
            // CLEAR/失敗結果への分岐より先に行い、0ml到達も即座に空表示へ反映する。
            this._syncPlayerGlassVisual();

            if (this.isClearResultActive()) {
                this._stopAbsorbSe();
                this._updateClearResult();
                return;
            }

            if (this.kiyoshiResultPhase === "handoff") {
                this._stopAbsorbSe();
                this._updateKiyoshiHandoff();
                return;
            }

            if (this.watcherResultPhase === "balloon" || this.watcherResultPhase === "handoff") {
                this._stopAbsorbSe();
                this._updateWatcherResult(dt);
                return;
            }

            if (!this.isCountdownActive()) {
                this._applyMiniGamePlayerVisual();
            }

            if (this.noticeElapsed > 0) {
                this.noticeElapsed = Math.max(0, this.noticeElapsed - dt);
                if (this.noticeElapsed <= 0) {
                    this.noticeText = "";
                    this.noticeType = "";
                }
            }

            if (this.failed) {
                this._stopAbsorbSe();
                this._updateFail(dt);
                return;
            }

            if (this.isCountdownActive()) {
                this._stopAbsorbSe();
                this._updateCountdown(dt);
                return;
            }

            this.playElapsed += dt;
            // Aを「有効に」押している間だけ減少速度1.0倍。
            // A未入力・開始直後のリリース待ち・Bバルーン等の操作ロック中は設定倍率で減少する。
            const effectiveAHold = !this.awaitARelease && !this.actionLocked && Input.isPressed("ok");
            this.currentDrainMultiplier = effectiveAHold ? 1.0 : CFG.idleDrainMultiplier;
            this.timeLeft -= dt * this.currentDrainMultiplier;
            if (this.timeLeft <= 0) {
                this.timeLeft = 0;
                this._fail("キヨシきた！");
                return;
            }

            this._updateActionLock(dt);
            this._updateWatchSchedule(dt);
            this._updateRefill(dt);

            const watching = this._isAnyoneWatching();

            // V52: 監視が途切れた時点で、その「1検知」の蓄積と再押下リスクをリセットする。
            // Aを離しただけではリセットしない。
            if (!watching) {
                this.detectElapsed = 0;
                this.watchRiskLatched = false;
            }

            if (this.awaitARelease) {
                this._stopAbsorbSe();
                if (!Input.isPressed("ok")) this.awaitARelease = false;
                return;
            }

            if (this.actionLocked) {
                this._stopAbsorbSe();
                return;
            }

            if (Input.isTriggered("cancel")) {
                this._stopAbsorbSe();
                this._doRejectAction();
                return;
            }

            const holding = Input.isPressed("ok");

            // 同じ連続監視中に一度でも吸水してからAを離し、
            // もう一度Aを押した場合は、その瞬間に「みられた！」。
            if (watching && Input.isTriggered("ok") && this.watchRiskLatched) {
                this._stopAbsorbSe();
                this._fail("みられた！");
                return;
            }

            if (holding) {
                this.holdElapsed += dt;
                this.remaining -= CFG.absorbPerSec * dt;
                this.remaining = Math.max(0, this.remaining);
                this._updateAbsorbSe(true);
                if (watching) {
                    this.watchRiskLatched = true;
                    this.detectElapsed += dt;
                }
                if (this.detectElapsed >= CFG.graceSec) {
                    this._fail("みられた！");
                    return;
                }
                if (this.remaining <= 0) this._clear();
            } else {
                this._stopAbsorbSe();
            }
            // Aを離しても、監視が続いている間は detectElapsed / watchRiskLatched を保持する。
        }

        _resetWatchSchedule() {
            this.scheduleState = "gap";
            this.scheduleElapsed = 0;
            this.gapTarget = this._randomGap();
            this.currentWho = "";
            this.currentBranch = "";
            this.branchElapsed = 0;
            this.telegraphTarget = 0.60;
            this._queuedWatcher = "";
            this._doubleLookUsed = false;
            this._branchBag = [];
        }

        _randomTelegraph() {
            const min = Math.min(CFG.telegraphMinSec, CFG.telegraphMaxSec);
            const max = Math.max(CFG.telegraphMinSec, CFG.telegraphMaxSec);
            return min + Math.random() * (max - min);
        }

        _randomGap() {
            return CFG.gapMinSec + Math.random() * (CFG.gapMaxSec - CFG.gapMinSec);
        }

        _randomWatcherExcluding(excludeKey) {
            const candidates = WATCHER_KEYS.filter(key => key !== excludeKey);
            if (candidates.length === 0) return WATCHER_KEYS[Math.floor(Math.random() * WATCHER_KEYS.length)];
            return candidates[Math.floor(Math.random() * candidates.length)];
        }

        _nextWatcher() {
            if (this._queuedWatcher) {
                const next = this._queuedWatcher;
                this._queuedWatcher = "";
                return next;
            }
            return WATCHER_KEYS[Math.floor(Math.random() * WATCHER_KEYS.length)];
        }

        _chooseAfterBranchOutcome() {
            // 直前と同じ人物が通常ローテーションで連続しないようにする。
            // 同じ人物が続く唯一のケースは「二度見」抽選に当たった時。
            if (Math.random() < CFG.doubleLookChance) {
                return { type: "doubleLook", watcher: this.currentWho };
            }
            return { type: "nextWatcher", watcher: this._randomWatcherExcluding(this.currentWho) };
        }

        _nextBranch() {
            if (this._branchBag.length === 0) {
                this._branchBag = shuffle(["watch", "watch", "watch", "fake", "fake", "fake"]);
            }
            return this._branchBag.pop();
        }

        _updateWatchSchedule(dt) {
            this.scheduleElapsed += dt;

            if (this.scheduleState === "gap") {
                if (this.scheduleElapsed >= this.gapTarget) {
                    this.currentWho = this._nextWatcher();
                    this.currentBranch = "";

                    // ここが予兆開始。
                    // 通常時は全員が上向き＝グラスを手に持ち、テーブル上グラスは非表示。
                    // 選ばれた1人だけが下向きになってグラスを置き、対応グラスを表示する。
                    this._showGlass(this.currentWho);
                    const ev = this.eventFor(this.currentWho);
                    if (ev) {
                        ev.setDirectionFix(false);
                        ev.setDirection(DIR.DOWN);
                    }
                    this.scheduleState = "telegraph";
                    this.scheduleElapsed = 0;
                    this.telegraphTarget = this._randomTelegraph();
                }
                return;
            }

            if (this.scheduleState === "telegraph") {
                if (this.scheduleElapsed >= this.telegraphTarget) {
                    this.currentBranch = this._nextBranch();
                    this.scheduleState = "branch";
                    this.scheduleElapsed = 0;
                    const ev = this.eventFor(this.currentWho);
                    if (ev) {
                        ev.setDirectionFix(false);
                        ev.setDirection(this.currentBranch === "watch"
                            ? this.watchDirection(this.currentWho)
                            : this.fakeDirection(this.currentWho));
                    }
                }
                return;
            }

            if (this.scheduleState === "branch") {
                if (this.scheduleElapsed >= CFG.branchSec) {
                    // 脅威が去ったことを見せるため、即座にグラス持ちへ戻さない。
                    // まずデフォルト方向・グラスなし（下向き）へ戻す。
                    // テーブル上グラスはそのまま表示しておく。
                    const ev = this.eventFor(this.currentWho);
                    if (ev) {
                        ev.setDirectionFix(false);
                        ev.setDirection(DIR.DOWN);
                    }
                    this.scheduleState = "recover";
                    this.scheduleElapsed = 0;
                }
                return;
            }

            if (this.scheduleState === "recover") {
                if (this.scheduleElapsed >= CFG.recoveryDefaultSec) {
                    const outcome = this._chooseAfterBranchOutcome();
                    if (outcome.type === "doubleLook") {
                        // 「もう終わった」と思わせたあと、同じ人物が必ずサヤカを二度見する。
                        // 二度見は安全フェイントにはならず、必ず脅威。
                        const ev = this.eventFor(this.currentWho);
                        if (ev) {
                            ev.setDirectionFix(false);
                            ev.setDirection(this.watchDirection(this.currentWho));
                        }
                        this.currentBranch = "doubleWatch";
                        this._doubleLookUsed = true;
                        this.scheduleState = "doubleLook";
                        this.scheduleElapsed = 0;
                        return;
                    }

                    // 通常終了。現在の人物はグラスを持つ待機へ戻り、
                    // 次は必ず残り2人のどちらかへ交代する。
                    this._hideGlass(this.currentWho);
                    this._setSafe(this.currentWho);
                    this._queuedWatcher = outcome.watcher;
                    this.scheduleState = "gap";
                    this.scheduleElapsed = 0;
                    this.gapTarget = this._randomGap();
                    this.currentWho = "";
                    this.currentBranch = "";
                    this._doubleLookUsed = false;
                }
                return;
            }

            if (this.scheduleState === "doubleLook") {
                if (this.scheduleElapsed >= CFG.branchSec) {
                    // 二度見終了後も、一度デフォルト方向・グラスなしへ戻して脅威終了を明示する。
                    const ev = this.eventFor(this.currentWho);
                    if (ev) {
                        ev.setDirectionFix(false);
                        ev.setDirection(DIR.DOWN);
                    }
                    this.scheduleState = "doubleRecover";
                    this.scheduleElapsed = 0;
                }
                return;
            }

            if (this.scheduleState === "doubleRecover") {
                if (this.scheduleElapsed >= CFG.recoveryDefaultSec) {
                    // 二度見は1回で終了。ここでは再抽選しない。
                    // グラスを持つ通常待機へ戻してから、次は残り2人のどちらかへ交代する。
                    const finishedWho = this.currentWho;
                    this._hideGlass(finishedWho);
                    this._setSafe(finishedWho);
                    this._queuedWatcher = this._randomWatcherExcluding(finishedWho);
                    this.scheduleState = "gap";
                    this.scheduleElapsed = 0;
                    this.gapTarget = this._randomGap();
                    this.currentWho = "";
                    this.currentBranch = "";
                    this._doubleLookUsed = false;
                }
                return;
            }
        }

        _resetRefill() {
            this.refillState = "wander";
            this.refillElapsed = 0;
            this.refillDeadline = 0;
            this.refillArmed = false;
            this.masterTargetY = null;
            this.masterPauseElapsed = 0;
            this._currentMasterDecision = "fake";
            this.refillAttackStarted = 0;
            this._buildRefillPlan();
            this._refillPlanIndex = 0;
            this._syncNextRefillAt();
            const master = this.eventFor("master");
            if (master) {
                master.setDirectionFix(false);
                master.setMoveSpeed(CFG.masterMoveSpeed);
                if (this._masterOriginal) {
                    master.setThrough(this._masterOriginal.through);
                }
            }
        }

        _buildRefillPlan() {
            const interval = Math.max(0.5, CFG.refillIntervalSec);
            // 最後の候補が「停止→ボトル表示→B猶予」まで収まるように少し余白を取る。
            const safety = CFG.masterStareSec + CFG.refillWindowSec + 2.0;
            const latest = Math.max(0.5, this._timerSec - safety);
            const first = clamp(CFG.refillFirstSec, 0.5, latest);
            const times = [];
            for (let t = first; t <= latest + 0.0001; t += interval) {
                times.push(t);
                if (times.length >= 32) break;
            }
            if (times.length === 0) times.push(Math.max(0.5, Math.min(first, this._timerSec * 0.5)));

            const minCfg = Math.floor(Math.min(CFG.masterPourMinCount, CFG.masterPourMaxCount));
            const maxCfg = Math.floor(Math.max(CFG.masterPourMinCount, CFG.masterPourMaxCount));
            const minAttack = clamp(minCfg, 0, times.length);
            const maxAttack = clamp(maxCfg, minAttack, times.length);
            this.refillAttackTarget = minAttack + Math.floor(Math.random() * (maxAttack - minAttack + 1));

            // 候補回数そのものは従来の「最初の継ぎ足し / 継ぎ足し間隔」で作り、
            // その中に実攻撃を必ず指定回数だけ混ぜる。残りはフェイント。
            const decisions = Array(times.length).fill("fake");
            const indices = shuffle(times.map((_, i) => i));
            for (let i = 0; i < this.refillAttackTarget; i++) {
                decisions[indices[i]] = "attack";
            }

            // 1回だけの実攻撃が最後の候補に偏ると、早期クリア時に体験しにくい。
            // そのため1回設定では、可能なら前半2枠のどちらかへ寄せる。
            if (this.refillAttackTarget === 1 && times.length >= 3) {
                const attackIndex = decisions.indexOf("attack");
                if (attackIndex >= 2) {
                    decisions[attackIndex] = "fake";
                    decisions[Math.floor(Math.random() * 2)] = "attack";
                }
            }

            this._refillPlan = times.map((at, i) => ({ at, decision: decisions[i] }));
        }

        _syncNextRefillAt() {
            const entry = this._refillPlan[this._refillPlanIndex];
            this.nextRefillAt = entry ? entry.at : Infinity;
        }

        _updateRefill(dt) {
            const master = this.eventFor("master");
            if (!master) return;

            if (this.refillState === "wander") {
                if (!this.refillArmed && this.playElapsed >= this.nextRefillAt) {
                    this.refillArmed = true;
                }
                this._updateMasterWander(master, dt);
                return;
            }

            // (5,8)でボトルなしのままサヤカを見る。ここではまだB不要。
            if (this.refillState === "stare") {
                this.refillElapsed -= dt;
                if (this.refillElapsed <= 0) {
                    const decision = this._currentMasterDecision;
                    if (decision === "attack") {
                        this._beginPour();
                    } else {
                        this.noticeText = "";
                        this.noticeElapsed = 0;
                        this._resumeMasterWander();
                    }
                }
                return;
            }

            // ボトル表示＝継ぎ足し確定。ここで初めてBが有効。
            if (this.refillState === "pour") {
                this.refillDeadline -= dt;
                if (this.refillDeadline <= 0) this._applyRefillPenalty();
                return;
            }

            if (this.refillState === "denied") {
                if (!this.actionLocked) this._resumeMasterWander();
                return;
            }

            if (this.refillState === "penaltyWait") {
                this.refillElapsed -= dt;
                if (this.refillElapsed <= 0) this._resumeMasterWander();
            }
        }

        _updateMasterWander(master, dt) {
            master.setMoveSpeed(CFG.masterMoveSpeed);
            master.setDirectionFix(false);

            // 継ぎ足し候補が予約済みで(5,8)に着いたら、まずボトルなしで停止してサヤカを見る。
            if (!master.isMoving() && this.refillArmed && master.x === 5 && master.y === CFG.masterPourY) {
                this._beginMasterStare();
                return;
            }

            if (master.isMoving()) return;

            if (this.masterPauseElapsed > 0) {
                this.masterPauseElapsed = Math.max(0, this.masterPauseElapsed - dt);
                return;
            }

            if (master.x !== 5) {
                master.locate(5, clamp(master.y, CFG.masterMinY, CFG.masterMaxY));
                this.masterTargetY = null;
            }

            if (this.masterTargetY === null || master.y === this.masterTargetY) {
                this.masterTargetY = this._pickMasterTargetY(master.y);
                this.masterPauseElapsed = CFG.masterPauseMinSec +
                    Math.random() * (CFG.masterPauseMaxSec - CFG.masterPauseMinSec);
                return;
            }

            const dir = this.masterTargetY > master.y ? DIR.DOWN : DIR.UP;
            master.moveStraight(dir);
            if (!master.isMoving()) {
                // 通行不可などで止まった場合は別の目的地を選び直す。
                this.masterTargetY = null;
                this.masterPauseElapsed = 0.20;
            }
        }

        _pickMasterTargetY(currentY) {
            const minY = Math.min(CFG.masterMinY, CFG.masterMaxY);
            const maxY = Math.max(CFG.masterMinY, CFG.masterMaxY);
            const candidates = [];
            for (let y = minY; y <= maxY; y++) {
                if (y !== currentY) candidates.push(y);
            }
            if (candidates.length === 0) return currentY;
            return candidates[Math.floor(Math.random() * candidates.length)];
        }

        _beginMasterStare() {
            const master = this.eventFor("master");
            if (!master) return;
            const entry = this._refillPlan[this._refillPlanIndex];
            this._currentMasterDecision = entry ? entry.decision : "fake";
            this._refillPlanIndex++;
            this._syncNextRefillAt();
            this.refillArmed = false;
            this.refillState = "stare";
            this.refillElapsed = CFG.masterStareSec;
            this.refillDeadline = 0;
            this.masterTargetY = null;
            this.masterPauseElapsed = 0;
            master.setDirectionFix(false);
            // 左向きフレーム＝見た目は右向きでサヤカを見る・ボトルなし。
            master.setDirection(DIR.LEFT);
        }

        _beginPour() {
            const master = this.eventFor("master");
            if (!master) return;
            this.refillState = "pour";
            this.refillAttackStarted++;
            this.refillDeadline = CFG.refillWindowSec;
            this.refillElapsed = 0;
            this.masterTargetY = null;
            this.masterPauseElapsed = 0;
            master.setDirectionFix(false);
            // 右向きフレーム＝見た目はサヤカ方向のまま、ボトルを持つ。これがB合図。
            master.setDirection(DIR.RIGHT);
        }

        _applyRefillPenalty() {
            this.remaining = Math.min(150, this.remaining + CFG.refillAmount);
            // 現在の再生位置を保持せず、増えた残量に対応する位置から次回再生。
            this._stopAbsorbSe();
            this._syncPlayerGlassVisual();
            this.noticeText = "つがれた！";
            this.noticeElapsed = 1.10;
            this.noticeType = "refilled";
            SoundManager.playCancel();
            this.refillState = "penaltyWait";
            this.refillElapsed = 0.45;
        }

        _resumeMasterWander() {
            const master = this.eventFor("master");
            if (master) {
                master.setDirectionFix(false);
                master.setMoveSpeed(CFG.masterMoveSpeed);
                if (this._masterOriginal) master.setThrough(this._masterOriginal.through);
            }
            this.refillState = "wander";
            this.refillDeadline = 0;
            this.refillElapsed = 0;
            this.masterTargetY = null;
            this.masterPauseElapsed = 0.30;
            this._syncNextRefillAt();
        }

        _doRejectAction() {
            const activeRefill = this.refillState === "pour";
            if (activeRefill) {
                this.refillState = "denied";
                this.noticeText = "ことわった！";
                this.noticeElapsed = 0.85;
                this.noticeType = "refused";
                SoundManager.playOk();
            }
            this._beginActionLock();
        }

        _beginActionLock() {
            this.actionLocked = true;
            this.actionLockElapsed = 0;
            this.actionBalloonSeen = false;
            this.awaitARelease = true;
            $gameTemp.requestBalloon($gamePlayer, CFG.angerBalloonId);
        }

        _updateActionLock(dt) {
            if (!this.actionLocked) return;
            this.actionLockElapsed += dt;
            const playing = typeof $gamePlayer.isBalloonPlaying === "function"
                ? $gamePlayer.isBalloonPlaying()
                : false;
            if (playing) this.actionBalloonSeen = true;
            if ((this.actionBalloonSeen && !playing) || this.actionLockElapsed >= CFG.actionLockMaxSec) {
                this.actionLocked = false;
                this.actionLockElapsed = 0;
                this.actionBalloonSeen = false;
            }
        }

        _cancelActionLock() {
            this.actionLocked = false;
            this.actionLockElapsed = 0;
            this.actionBalloonSeen = false;
        }

        _isAnyoneWatching() {
            for (const key of WATCHER_KEYS) {
                const ev = this.eventFor(key);
                if (ev && ev.direction() === this.watchDirection(key)) return true;
            }
            return false;
        }

        _prepareDirections() {
            // ミニゲーム用キャラ画像の共通ルール。位置からの自動計算はしない。
            for (const key of WATCHER_KEYS) {
                this._safeDirs[key] = DIR.UP;
                this._watchDirs[key] = DIR.LEFT;
                this._fakeDirs[key] = DIR.RIGHT;
            }
        }

        safeDirection(key) {
            return this._safeDirs[key] || DIR.UP;
        }

        watchDirection(key) {
            return this._watchDirs[key] || DIR.DOWN;
        }

        fakeDirection(key) {
            return this._fakeDirs[key] || this.safeDirection(key);
        }

        _setSafe(key) {
            const ev = this.eventFor(key);
            if (!ev) return;
            ev.setDirectionFix(false);
            ev.setDirection(this.safeDirection(key));
        }

        _setAllSafe() {
            for (const key of WATCHER_KEYS) this._setSafe(key);
        }

        glassEventFor(key) {
            const def = GLASS_DEF[key];
            if (!def) return null;
            const id = Number(def.id());
            return id > 0 ? $gameMap.event(id) : null;
        }

        _showGlass(key) {
            const ev = this.glassEventFor(key);
            if (ev) ev.setTransparent(false);
        }

        _hideGlass(key) {
            const ev = this.glassEventFor(key);
            if (ev) ev.setTransparent(true);
        }

        _hideAllGlasses() {
            for (const key of WATCHER_KEYS) this._hideGlass(key);
        }

        // V67: HUDジョッキと同じ残量4段階を、Event066の実グラスにも反映する。
        _playerGlassEvent() {
            if (!$gameMap || $gameMap.mapId() !== CFG.mapId) return null;
            const id = Number(CFG.playerGlassId || 0);
            return id > 0 ? $gameMap.event(id) : null;
        }

        _playerGlassDirectionForRemaining() {
            const ratio = clamp(this.remaining / 150, 0, 1);
            if (ratio <= 0) return DIR.UP;       // 空
            if (ratio <= 0.34) return DIR.RIGHT; // 30%
            if (ratio <= 0.67) return DIR.LEFT;  // 60%
            return DIR.DOWN;                     // 満タン
        }

        _syncPlayerGlassVisual() {
            const ev = this._playerGlassEvent();
            if (!ev) return;
            const targetDir = this._playerGlassDirectionForRemaining();
            if (ev.direction() === targetDir) return;

            // Event066は誤接触対策で「向き固定ON」。
            // 意図した残量更新時だけ一時的に解除して画像方向を切り替え、元へ戻す。
            const wasFixed = typeof ev.isDirectionFixed === "function"
                ? ev.isDirectionFixed()
                : !!ev._directionFix;
            ev.setDirectionFix(false);
            ev.setDirection(targetDir);
            ev.setDirectionFix(wasFixed);
        }

        _showAllGlasses() {
            for (const key of WATCHER_KEYS) this._showGlass(key);
        }

        eventFor(key) {
            const def = DEF[key];
            if (!def) return null;
            const id = Number(def.id());
            return id > 0 ? $gameMap.event(id) : null;
        }

        _captureOriginalStates() {
            this._original = {};
            for (const key of [...WATCHER_KEYS, "master"]) {
                const ev = this.eventFor(key);
                if (!ev) continue;
                this._original[key] = {
                    x: ev.x,
                    y: ev.y,
                    direction: ev.direction(),
                    directionFix: ev.isDirectionFixed(),
                    through: ev.isThrough(),
                    moveSpeed: Number(ev._moveSpeed || 4)
                };
            }
            this._masterOriginal = this._original.master || null;

            this._glassOriginal = {};
            for (const key of WATCHER_KEYS) {
                const ev = this.glassEventFor(key);
                if (!ev) continue;
                this._glassOriginal[key] = {
                    transparent: typeof ev.isTransparent === "function" ? ev.isTransparent() : !!ev._transparent
                };
            }

            this._original.player = {
                characterName: $gamePlayer.characterName(),
                characterIndex: $gamePlayer.characterIndex(),
                direction: $gamePlayer.direction(),
                directionFix: $gamePlayer.isDirectionFixed ? $gamePlayer.isDirectionFixed() : false
            };
        }

        _restoreMasterPositionForRetry() {
            const master = this.eventFor("master");
            if (!master || !this._masterOriginal) return;
            master.locate(this._masterOriginal.x, this._masterOriginal.y);
            master.setThrough(this._masterOriginal.through);
            master.setMoveSpeed(CFG.masterMoveSpeed);
            master.setDirectionFix(false);
            master.setDirection(DIR.LEFT);
            master.setDirectionFix(this._masterOriginal.directionFix);
        }

        _restoreOriginalStates() {
            for (const [key, s] of Object.entries(this._original)) {
                const ev = this.eventFor(key);
                if (!ev) continue;
                ev.locate(s.x, s.y);
                ev.setThrough(s.through);
                if (typeof ev.setMoveSpeed === "function") ev.setMoveSpeed(s.moveSpeed);
                ev.setDirectionFix(false);
                ev.setDirection(s.direction);
                ev.setDirectionFix(s.directionFix);
            }
            for (const [key, s] of Object.entries(this._glassOriginal)) {
                const ev = this.glassEventFor(key);
                if (ev) ev.setTransparent(!!s.transparent);
            }

            const ps = this._original.player;
            if (ps) {
                if (typeof $gamePlayer.setImage === "function") {
                    $gamePlayer.setImage(ps.characterName, ps.characterIndex);
                }
                if (typeof $gamePlayer.setDirectionFix === "function") {
                    $gamePlayer.setDirectionFix(false);
                    $gamePlayer.setDirection(ps.direction);
                    $gamePlayer.setDirectionFix(ps.directionFix);
                } else {
                    $gamePlayer.setDirection(ps.direction);
                }
            }
        }

        _fail(reason) {
            if (this.failed) return;
            this._stopAbsorbSe();
            if (reason === "キヨシきた！") {
                this._beginKiyoshiResult();
                return;
            }
            if (reason === "見られた！" || reason === "みられた！") {
                this._beginWatcherResult();
                return;
            }

            this.failed = true;
            this.failReason = reason;
            this.failElapsed = CFG.failFreezeSec;
            this.missCount++;
            this.detectElapsed = 0;
            this.noticeText = reason;
            this.noticeElapsed = CFG.failFreezeSec;
            this.noticeType = "";
            SoundManager.playBuzzer();
            $gameScreen.startFlash([255, 0, 0, 150], 18);
        }

        _watcherSeeingPlayer() {
            for (const key of WATCHER_KEYS) {
                const ev = this.eventFor(key);
                if (ev && ev.direction() === this.watchDirection(key)) return key;
            }
            return WATCHER_KEYS.includes(this.currentWho) ? this.currentWho : "";
        }

        _watcherResultCode(key) {
            if (key === "viking") return 1;
            if (key === "sister") return 2;
            if (key === "mage") return 3;
            return 0;
        }

        _beginWatcherResult() {
            if (this.failed || this.watcherResultPhase !== "none") return;
            this._stopAbsorbSe();

            const watcherKey = this._watcherSeeingPlayer();
            this.failed = true;
            this.failReason = "みられた！";
            this.failElapsed = 0;
            this.missCount++;
            this.detectElapsed = 0;
            this.watchRiskLatched = false;
            this.currentDrainMultiplier = 1;
            this.awaitARelease = true;
            this._cancelActionLock();

            this.detectedWatcherKey = watcherKey;
            const resultCode = this._watcherResultCode(watcherKey);
            if (CFG.watcherResultVariableId > 0 && $gameVariables) {
                $gameVariables.setValue(CFG.watcherResultVariableId, resultCode);
            }

            // 見つかった瞬間から結果テロップを保持する。
            this.noticeText = "みられた！";
            this.noticeElapsed = 0;
            this.noticeType = "seen";

            // 吸水用サヤカ画像はこの瞬間に終了。NPC/グラスは現在の見た目をそのまま保持する。
            this._restorePlayerForClear();

            // まず見つけた監視者に電球を1回だけ表示し、終わってからMZへの引き渡し準備へ進む。
            this.watcherResultPhase = "balloon";
            this._watcherBalloonSeen = false;
            this._watcherBalloonElapsed = 0;
            const watcher = watcherKey ? this.eventFor(watcherKey) : null;
            if (watcher) {
                $gameTemp.requestBalloon(watcher, WATCHER_FOUND_BALLOON_ID);
            }
            // 電球の表示要求と同時に2秒フェードを開始する。
            this._fadeMiniGameBgm();

            if (this._hud) this._hud.refresh();
            // 発見SEはシステムのブザーと同じ音量・ピッチ・位相で再生する。
            // 発見時のみ差し替え、他のブザーSEは維持する。
            AudioManager.playStaticSe({ ...$dataSystem.sounds[3], name: "SE_Discovery" });
            $gameScreen.startFlash([255, 0, 0, 150], 18);
        }

        _updateWatcherResult(dt) {
            if (this.watcherResultPhase === "balloon") {
                this._watcherBalloonElapsed += dt;
                const watcher = this.detectedWatcherKey ? this.eventFor(this.detectedWatcherKey) : null;
                const playing = watcher && typeof watcher.isBalloonPlaying === "function"
                    ? watcher.isBalloonPlaying()
                    : false;
                if (playing) this._watcherBalloonSeen = true;

                // バルーンを一度確認して、その再生が終わった時点で引き渡し準備へ。
                // 画像取得などで再生検知できない場合だけ2秒でフォールバックする。
                if ((this._watcherBalloonSeen && !playing) || this._watcherBalloonElapsed >= 2.0 || !watcher) {
                    this._beginWatcherHandoff();
                }
                return;
            }

            if (this.watcherResultPhase === "handoff") {
                this._updateWatcherHandoff();
            }
        }

        _beginWatcherHandoff() {
            if (this.watcherResultPhase !== "balloon") return;
            this.watcherResultPhase = "handoff";
            this._handoffPatternStates = {};
            this._handoffLatched = new Set();
            for (const key of [...WATCHER_KEYS, "master"]) {
                const ev = this.eventFor(key);
                if (!ev) continue;
                this._handoffPatternStates[key] = {
                    stepAnime: typeof ev.hasStepAnime === "function" ? ev.hasStepAnime() : !!ev._stepAnime
                };
            }
            if (this._hud) this._hud.refresh();
        }

        _updateWatcherHandoff() {
            const keys = [...WATCHER_KEYS, "master"];
            for (const key of keys) {
                if (this._handoffLatched.has(key)) continue;
                const ev = this.eventFor(key);
                if (!ev) {
                    this._handoffLatched.add(key);
                    continue;
                }

                const state = this._handoffPatternStates[key];
                const stepAnime = state ? state.stepAnime : false;
                if (!stepAnime) {
                    this._handoffLatched.add(key);
                    continue;
                }

                const pattern = typeof ev.pattern === "function" ? ev.pattern() : ev._pattern;
                const moving = typeof ev.isMoving === "function" ? ev.isMoving() : false;
                if (!moving && pattern === 1) {
                    if (typeof ev.setStepAnime === "function") ev.setStepAnime(false);
                    if (typeof ev.setPattern === "function") ev.setPattern(1);
                    ev._animationCount = 0;
                    this._handoffLatched.add(key);
                }
            }

            if (this._handoffLatched.size >= keys.length) {
                this._finishWatcherHandoff();
            }
        }

        _finishWatcherHandoff() {
            for (const key of [...WATCHER_KEYS, "master"]) {
                const ev = this.eventFor(key);
                const state = this._handoffPatternStates[key];
                if (!ev || !state) continue;
                if (typeof ev.setPattern === "function") ev.setPattern(1);
                ev._animationCount = 0;
                if (typeof ev.setStepAnime === "function") ev.setStepAnime(!!state.stepAnime);
            }

            // MZ側へ処理を返す。ただしHUDと「みられた！」、NPC固定状態は保持。
            this.watcherResultPhase = "mz";
            this.active = false;
            this._lastNow = 0;
            this._handoffPatternStates = {};
            this._handoffLatched = new Set();
            this._detachNonHudSprites();
            if (this._hud) this._hud.refresh();
        }

        _beginKiyoshiResult() {
            if (this.failed || this.kiyoshiResultPhase !== "none") return;
            this._stopAbsorbSe();

            this.failed = true;
            this.failReason = "キヨシきた！";
            this.failElapsed = 0;
            this.missCount++;
            this.detectElapsed = 0;
            this.watchRiskLatched = false;
            this.currentDrainMultiplier = 1;
            this.awaitARelease = true;
            this._cancelActionLock();

            // 0秒になった瞬間から結果テロップを保持する。
            // noticeElapsedには頼らず、kiyoshiResultPhaseで表示を維持する。
            this.noticeText = "キヨシきた！";
            this.noticeElapsed = 0;
            this.noticeType = "kiyoshiCame";
            // 時間切れ結果の表示開始に合わせて2秒フェード。
            this._fadeMiniGameBgm();

            // 吸水用サヤカ画像はこの瞬間に終了。NPC/グラスは現在の見た目をそのまま保持する。
            this._restorePlayerForClear();

            // CLEARと同じ考え方で、MZへ渡す直前に足踏みの中央コマへ揃える。
            this.kiyoshiResultPhase = "handoff";
            this._handoffPatternStates = {};
            this._handoffLatched = new Set();
            for (const key of [...WATCHER_KEYS, "master"]) {
                const ev = this.eventFor(key);
                if (!ev) continue;
                this._handoffPatternStates[key] = {
                    stepAnime: typeof ev.hasStepAnime === "function" ? ev.hasStepAnime() : !!ev._stepAnime
                };
            }

            if (this._hud) this._hud.refresh();
            SoundManager.playBuzzer();
            $gameScreen.startFlash([255, 0, 0, 150], 18);
        }

        _updateKiyoshiHandoff() {
            const keys = [...WATCHER_KEYS, "master"];
            for (const key of keys) {
                if (this._handoffLatched.has(key)) continue;
                const ev = this.eventFor(key);
                if (!ev) {
                    this._handoffLatched.add(key);
                    continue;
                }

                const state = this._handoffPatternStates[key];
                const stepAnime = state ? state.stepAnime : false;
                if (!stepAnime) {
                    this._handoffLatched.add(key);
                    continue;
                }

                const pattern = typeof ev.pattern === "function" ? ev.pattern() : ev._pattern;
                const moving = typeof ev.isMoving === "function" ? ev.isMoving() : false;
                if (!moving && pattern === 1) {
                    if (typeof ev.setStepAnime === "function") ev.setStepAnime(false);
                    if (typeof ev.setPattern === "function") ev.setPattern(1);
                    ev._animationCount = 0;
                    this._handoffLatched.add(key);
                }
            }

            if (this._handoffLatched.size >= keys.length) {
                this._finishKiyoshiHandoff();
            }
        }

        _finishKiyoshiHandoff() {
            for (const key of [...WATCHER_KEYS, "master"]) {
                const ev = this.eventFor(key);
                const state = this._handoffPatternStates[key];
                if (!ev || !state) continue;
                if (typeof ev.setPattern === "function") ev.setPattern(1);
                ev._animationCount = 0;
                if (typeof ev.setStepAnime === "function") ev.setStepAnime(!!state.stepAnime);
            }

            // MZ側へ処理を返す。ただしHUDと「キヨシきた！」は保持。
            this.kiyoshiResultPhase = "mz";
            if ($gameSwitches) $gameSwitches.setValue(KIYOSHI_SCENE_SWITCH_ID, true);
            this.active = false;
            this._lastNow = 0;
            this._handoffPatternStates = {};
            this._handoffLatched = new Set();
            this._detachNonHudSprites();
            if (this._hud) this._hud.refresh();
        }

        endResultNotice() {
            if (!this.isResultNoticeActive()) return;
            this._stopAbsorbSe();
            this._stopPlayerResultBalloon();
            this.noticeText = "";
            this.noticeElapsed = 0;
            this.noticeType = "";
            this.kiyoshiResultPhase = "none";
            this.watcherResultPhase = "none";
            if ($gameSwitches) $gameSwitches.setValue(KIYOSHI_SCENE_SWITCH_ID, false);
            this.detectedWatcherKey = "";
            this._watcherBalloonSeen = false;
            this._watcherBalloonElapsed = 0;
            this.failed = false;
            this.failReason = "";
            this._detachSprites();
            this._lastNow = 0;
        }

        isKiyoshiResultNoticeActive() {
            return this.kiyoshiResultPhase === "handoff" || this.kiyoshiResultPhase === "mz";
        }

        isWatcherResultNoticeActive() {
            return this.watcherResultPhase === "balloon" || this.watcherResultPhase === "handoff" || this.watcherResultPhase === "mz";
        }

        isResultNoticeActive() {
            return this.isKiyoshiResultNoticeActive() || this.isWatcherResultNoticeActive();
        }

        shouldShowHud() {
            return this.active || this.isResultNoticeActive();
        }

        shouldFreezeManagedEvents() {
            return this.active || this.isResultNoticeActive();
        }

        _updateFail(dt) {
            this.failElapsed -= dt;
            if (this.failElapsed > 0) return;
            this._resetRun(false);
        }

        _clear() {
            if (this.clearPhase !== "none") return;
            this._stopAbsorbSe();
            this.remaining = 0;
            this._syncPlayerGlassVisual();

            // V70:
            // 魔術師のグラス復帰はCLEAR成立直後には行わない。
            // MZ側の「あれでよかったのか？」直前、左を向く瞬間に
            // Event115表示＋魔術師画像切替を同期させる。
            this.clearPhase = "display";
            this.clearFrames = 0;
            this.clearReleaseReady = false;
            this.detectElapsed = 0;
            this.watchRiskLatched = false;
            this.currentDrainMultiplier = 1;
            this.awaitARelease = true;
            this._cancelActionLock();
            this.noticeText = "";
            this.noticeElapsed = 0;
            this.noticeType = "";
            this._restorePlayerForClear();
            this._requestClearBalloon();

            // V66:
            // CLEAR表示の最低3秒を、次の会話位置への自然な準備時間として使う。
            // ミニゲーム中のAI仕様は変更せず、CLEAR成立後だけマスターを(5,8)へ戻す。
            this._clearMasterReturning = true;
            const clearMaster = this.eventFor("master");
            if (clearMaster) {
                clearMaster.setDirectionFix(false);
                clearMaster.setMoveSpeed(CFG.masterMoveSpeed);
            }

            if (this._hud) this._hud.refresh();
            SoundManager.playOk();
        }

        isClearResultActive() {
            return this.clearPhase === "display" || this.clearPhase === "handoff";
        }

        isClearDisplayActive() {
            return this.clearPhase === "display";
        }

        _updateClearResult() {
            if (this.clearPhase === "display") {
                this.clearFrames += 1;
                this._updateClearMasterReturn();

                if (this.clearFrames >= CFG.clearMinFrames) {
                    if (!Input.isPressed("ok")) {
                        this.clearReleaseReady = true;
                    }
                    if (this.clearReleaseReady && Input.isTriggered("ok")) {
                        this._beginClearHandoff();
                        return;
                    }
                }

                this._updateClearBalloonLoop();
                return;
            }

            if (this.clearPhase === "handoff") {
                this._updateClearHandoff();
            }
        }

        _updateClearMasterReturn() {
            if (!this._clearMasterReturning) return;

            const master = this.eventFor("master");
            if (!master) {
                this._clearMasterReturning = false;
                return;
            }

            // 既に移動中なら、その1歩を最後まで終えてから次を判断する。
            if (typeof master.isMoving === "function" && master.isMoving()) return;

            // ミニゲーム中のマスターはx=5固定なので、Yだけ8へ戻す。
            if (master.y < CFG.masterPourY) {
                master.moveStraight(DIR.DOWN);
                return;
            }
            if (master.y > CFG.masterPourY) {
                master.moveStraight(DIR.UP);
                return;
            }

            // (5,8)到着。CLEAR後はボトルなし画像の左向きで待機。
            master.setDirection(DIR.LEFT);
            this._clearMasterReturning = false;
        }

        _restorePlayerForClear() {
            const ps = this._original.player;
            if (!ps) return;
            if (typeof $gamePlayer.setImage === "function") {
                $gamePlayer.setImage(ps.characterName, ps.characterIndex);
            }
            if (typeof $gamePlayer.setDirectionFix === "function") {
                $gamePlayer.setDirectionFix(false);
            }
            $gamePlayer.setDirection(DIR.LEFT);
            if (typeof $gamePlayer.setPattern === "function") {
                $gamePlayer.setPattern(1);
            }
            if (typeof $gamePlayer.setDirectionFix === "function") {
                $gamePlayer.setDirectionFix(ps.directionFix);
            }
        }

        showPlayerResultBalloon(balloonId) {
            this._stopPlayerResultBalloon();

            const scene = SceneManager._scene;
            if (!(scene instanceof Scene_Map)) return;
            const spriteset = scene._spriteset;
            const playerSprite = spriteset && Array.isArray(spriteset._characterSprites)
                ? spriteset._characterSprites.find(sprite => sprite && sprite._character === $gamePlayer)
                : null;
            if (!playerSprite) return;

            const global = typeof playerSprite.getGlobalPosition === "function"
                ? playerSprite.getGlobalPosition()
                : { x: playerSprite.x, y: playerSprite.y };

            this._resultPlayerBalloonTarget = {
                x: global.x,
                y: global.y,
                height: Math.max(1, Number(playerSprite.height || 48))
            };

            const balloon = new Sprite_Balloon();
            balloon.setup(this._resultPlayerBalloonTarget, Math.max(1, Number(balloonId || 7)));
            // Scene直下へ後から追加し、「みられた！」HUDより手前に描画する。
            scene.addChild(balloon);
            this._resultPlayerBalloonSprite = balloon;
        }

        _updatePlayerResultBalloon() {
            const sprite = this._resultPlayerBalloonSprite;
            const target = this._resultPlayerBalloonTarget;
            if (!sprite || !target) return;

            const scene = SceneManager._scene;
            const spriteset = scene && scene._spriteset;
            const playerSprite = spriteset && Array.isArray(spriteset._characterSprites)
                ? spriteset._characterSprites.find(s => s && s._character === $gamePlayer)
                : null;

            // 表示中はサヤカへ追従。
            if (playerSprite) {
                const global = typeof playerSprite.getGlobalPosition === "function"
                    ? playerSprite.getGlobalPosition()
                    : { x: playerSprite.x, y: playerSprite.y };
                target.x = global.x;
                target.y = global.y;
                target.height = Math.max(1, Number(playerSprite.height || 48));
            }

            // MZ標準バルーンと同じく、アニメーション終了後に自動消去。
            if (typeof sprite.isPlaying === "function" && !sprite.isPlaying()) {
                this._stopPlayerResultBalloon();
            }
        }

        _stopPlayerResultBalloon() {
            const sprite = this._resultPlayerBalloonSprite;
            if (sprite && sprite.parent) sprite.parent.removeChild(sprite);
            if (sprite && typeof sprite.destroy === "function") {
                sprite.destroy({ children: true, texture: false, baseTexture: false });
            }
            this._resultPlayerBalloonSprite = null;
            this._resultPlayerBalloonTarget = null;
        }

        _requestClearBalloon() {
            if (!this.isClearDisplayActive() || this._clearBalloonSprite) return;
            const scene = SceneManager._scene;
            if (!(scene instanceof Scene_Map)) return;
            const spriteset = scene._spriteset;
            const playerSprite = spriteset && Array.isArray(spriteset._characterSprites)
                ? spriteset._characterSprites.find(sprite => sprite && sprite._character === $gamePlayer)
                : null;
            if (!playerSprite) return;

            // V55: CLEAR用の音符だけはScene直下へ置き、CLEAR枠より手前に描画する。
            // 座標はMZ標準の「サヤカ頭上」をそのまま使い、枠との重なりを許可する。
            const global = typeof playerSprite.getGlobalPosition === "function"
                ? playerSprite.getGlobalPosition()
                : { x: playerSprite.x, y: playerSprite.y };
            this._clearBalloonTarget = {
                x: global.x,
                y: global.y,
                height: Math.max(1, Number(playerSprite.height || 48))
            };
            const balloon = new Sprite_Balloon();
            balloon.setup(this._clearBalloonTarget, CLEAR_BALLOON_ID);
            scene.addChild(balloon);
            this._clearBalloonSprite = balloon;
        }

        _updateClearBalloonLoop() {
            const sprite = this._clearBalloonSprite;
            if (sprite && this._clearBalloonTarget) {
                const scene = SceneManager._scene;
                const spriteset = scene && scene._spriteset;
                const playerSprite = spriteset && Array.isArray(spriteset._characterSprites)
                    ? spriteset._characterSprites.find(s => s && s._character === $gamePlayer)
                    : null;
                if (playerSprite) {
                    const global = typeof playerSprite.getGlobalPosition === "function"
                        ? playerSprite.getGlobalPosition()
                        : { x: playerSprite.x, y: playerSprite.y };
                    this._clearBalloonTarget.x = global.x;
                    this._clearBalloonTarget.y = global.y;
                    this._clearBalloonTarget.height = Math.max(1, Number(playerSprite.height || 48));
                }
            }

            if (!sprite || (typeof sprite.isPlaying === "function" && !sprite.isPlaying())) {
                this._stopClearBalloon();
                if (this.isClearDisplayActive()) this._requestClearBalloon();
            }
        }

        _stopClearBalloon() {
            this._clearBalloonQueued = false;
            const sprite = this._clearBalloonSprite;
            if (sprite && sprite.parent) sprite.parent.removeChild(sprite);
            if (sprite && typeof sprite.destroy === "function") {
                sprite.destroy({ children: true, texture: false, baseTexture: false });
            }
            this._clearBalloonSprite = null;
            this._clearBalloonTarget = null;
        }

        _beginClearHandoff() {
            if (this.clearPhase !== "display") return;

            // 最低表示時間内に通常は到着済みだが、念のためCLEAR解除時にも最終状態を保証。
            const master = this.eventFor("master");
            if (master && !master.isMoving() && master.y === CFG.masterPourY) {
                master.setDirection(DIR.LEFT);
                this._clearMasterReturning = false;
            }

            this.clearPhase = "handoff";
            this._stopClearBalloon();
            this._handoffPatternStates = {};
            this._handoffLatched = new Set();
            for (const key of [...WATCHER_KEYS, "master"]) {
                const ev = this.eventFor(key);
                if (!ev) continue;
                this._handoffPatternStates[key] = {
                    stepAnime: typeof ev.hasStepAnime === "function" ? ev.hasStepAnime() : !!ev._stepAnime
                };
            }
            if (this._hud) this._hud.refresh();
        }

        _updateClearHandoff() {
            const keys = [...WATCHER_KEYS, "master"];
            for (const key of keys) {
                if (this._handoffLatched.has(key)) continue;
                const ev = this.eventFor(key);
                if (!ev) {
                    this._handoffLatched.add(key);
                    continue;
                }

                const state = this._handoffPatternStates[key];
                const stepAnime = state ? state.stepAnime : false;
                if (!stepAnime) {
                    this._handoffLatched.add(key);
                    continue;
                }

                // CLEAR表示が最低3秒あるため、マスターの既存1歩は通常ここまでに完了する。
                // MZ側ページ切替で中央コマへ戻ってもガクつかないよう、自然に中央コマへ来た瞬間だけラッチする。
                const pattern = typeof ev.pattern === "function" ? ev.pattern() : ev._pattern;
                const moving = typeof ev.isMoving === "function" ? ev.isMoving() : false;
                if (!moving && pattern === 1) {
                    if (typeof ev.setStepAnime === "function") ev.setStepAnime(false);
                    if (typeof ev.setPattern === "function") ev.setPattern(1);
                    // MZ側へ渡した直後に別コマへ進まないよう、中央コマのカウントも揃える。
                    ev._animationCount = 0;
                    this._handoffLatched.add(key);
                }
            }

            if (this._handoffLatched.size >= keys.length) {
                this._finishClearHandoff();
            }
        }

        _finishClearHandoff() {
            this._stopAbsorbSe();
            for (const key of [...WATCHER_KEYS, "master"]) {
                const ev = this.eventFor(key);
                const state = this._handoffPatternStates[key];
                if (!ev || !state) continue;
                if (typeof ev.setPattern === "function") ev.setPattern(1);
                ev._animationCount = 0;
                if (typeof ev.setStepAnime === "function") ev.setStepAnime(!!state.stepAnime);
            }
            this._detachSprites();
            this.clearPhase = "none";
            this.kiyoshiResultPhase = "none";
            this.watcherResultPhase = "none";
            this.detectedWatcherKey = "";
            this.active = false;
            this.failed = false;
            this._lastNow = 0;
            this._handoffPatternStates = {};
            this._handoffLatched = new Set();
            this._clearMasterReturning = false;
        }

        _finish(cleared) {
            this._stopAbsorbSe();
            // 強制中断時もミニゲームBGMを残さない。
            this._fadeMiniGameBgm();
            if (this.isClearResultActive()) this._stopClearBalloon();
            this._restoreOriginalStates();
            this._detachSprites();
            this.clearPhase = "none";
            this.kiyoshiResultPhase = "none";
            this.watcherResultPhase = "none";
            this.detectedWatcherKey = "";
            this.noticeText = "";
            this.noticeElapsed = 0;
            this.noticeType = "";
            this.active = false;
            this.failed = false;
            this._lastNow = 0;
            if (cleared) $gamePlayer.setDirection(DIR.LEFT);
        }

        _attachSprites() {
            this._detachSprites();
            const scene = SceneManager._scene;
            if (!(scene instanceof Scene_Map)) return;

            const spriteset = scene._spriteset;
            const playerSprite = spriteset && Array.isArray(spriteset._characterSprites)
                ? spriteset._characterSprites.find(sprite => sprite && sprite._character === $gamePlayer)
                : null;
            if (playerSprite) {
                this._sweat = new Sprite_BarDrinkSweatIcon(this);
                playerSprite.addChild(this._sweat);
            }

            this._hud = new Sprite_BarDrinkHud(this);
            scene.addChild(this._hud);
            this._debug = new Sprite_BarDrinkDebug(this);
            scene.addChild(this._debug);
            this._attachAbsorbSeDebug(scene);
        }

        _detachNonHudSprites() {
            for (const s of [this._sweat, this._debug]) {
                if (s && s.parent) s.parent.removeChild(s);
                if (s && typeof s.destroy === "function") {
                    s.destroy({ children: true, texture: false, baseTexture: false });
                }
            }
            this._sweat = null;
            this._debug = null;
        }

        _detachSprites() {
            this._detachAbsorbSeDebug();
            for (const s of [this._sweat, this._hud, this._debug]) {
                if (s && s.parent) s.parent.removeChild(s);
                if (s) s.destroy({ children: true, texture: false, baseTexture: false });
            }
            this._sweat = null;
            this._hud = null;
            this._debug = null;
        }

        masterY() {
            const master = this.eventFor("master");
            return master ? master.y : "-";
        }

        meterRatio() {
            const total = Math.max(0.001, this._timerSec);
            return clamp(this.timeLeft / total, 0, 1);
        }

        isPlayerAbsorbingVisual() {
            return !!(
                this.active &&
                !this.failed &&
                !this.isClearResultActive() &&
                !this.isCountdownActive() &&
                !this.awaitARelease &&
                !this.actionLocked &&
                Input.isPressed("ok")
            );
        }

        remainingInt() {
            return Math.max(0, Math.ceil(this.remaining));
        }

        isManagedEventId(eventId) {
            return [
                CFG.sisterId, CFG.vikingId, CFG.mageId, CFG.masterId,
                CFG.sisterGlassId, CFG.vikingGlassId, CFG.mageGlassId
            ].includes(Number(eventId));
        }
    }

    let BarDrinkMock = new BarDrinkMockManager();
    // Only transient manager fields are discarded. Do not call abort()/finish()
    // on a restored map: these also manipulate events and switches.
    function resetBarSession() {
        BarDrinkMock._stopAbsorbSe();
        BarDrinkMock = new BarDrinkMockManager();
        window.BarDrinkMock = BarDrinkMock;
    }
    const oldExtractBar = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function() {
        const result = oldExtractBar.apply(this, arguments);
        resetBarSession();
        return result;
    };
    const oldNewGameBar = DataManager.setupNewGame;
    DataManager.setupNewGame = function() {
        const result = oldNewGameBar.apply(this, arguments);
        resetBarSession();
        return result;
    };

    // V60: #0235で通常ページ→ミニゲーム用ページへ切り替わる瞬間に、
    // 足踏みアニメの「今のコマ」とアニメーション進行度だけを引き継ぐ。
    // これによりページ切替による中央コマへのリセット感を抑える。
    const _Game_Event_setupPageSettings_BarDrinkV60 = Game_Event.prototype.setupPageSettings;
    Game_Event.prototype.setupPageSettings = function() {
        const preserve = BarDrinkMock.shouldPreserveSeamlessPattern(this.eventId());
        _Game_Event_setupPageSettings_BarDrinkV60.call(this);
        if (preserve) {
            BarDrinkMock.restoreSeamlessPatternAfterPageSetup(this);
        }
    };

    PluginManager.registerCommand(pluginName, "PrepareSeamlessStart", function() {
        BarDrinkMock.prepareSeamlessStart();
    });

    PluginManager.registerCommand(pluginName, "StartMock", function() {
        BarDrinkMock.start();
        if (BarDrinkMock.active) this.setWaitMode("barDrinkMock");
    });

    PluginManager.registerCommand(pluginName, "AbortMock", function() {
        BarDrinkMock.abort();
    });

    PluginManager.registerCommand(pluginName, "ShowPlayerResultBalloon", function(args) {
        BarDrinkMock.showPlayerResultBalloon(Number(args.BalloonId || 7));
    });

    PluginManager.registerCommand(pluginName, "EndResultNotice", function() {
        BarDrinkMock.endResultNotice();
    });

    const _Game_Player_canMove = Game_Player.prototype.canMove;
    Game_Player.prototype.canMove = function() {
        if (BarDrinkMock.active) return false;
        return _Game_Player_canMove.call(this);
    };

    // V53: Aで実際に吸水している間だけ、サヤカの表示を左へ6px寄せる。
    // マップ座標・当たり判定・監視判定には一切影響させない。
    const _Sprite_Character_updatePosition = Sprite_Character.prototype.updatePosition;
    Sprite_Character.prototype.updatePosition = function() {
        _Sprite_Character_updatePosition.call(this);
        if (this._character === $gamePlayer && BarDrinkMock.isPlayerAbsorbingVisual()) {
            this.x -= 6;
        }
    };

    const _Scene_Map_isMenuEnabled = Scene_Map.prototype.isMenuEnabled;
    Scene_Map.prototype.isMenuEnabled = function() {
        if (BarDrinkMock.active) return false;
        return _Scene_Map_isMenuEnabled.call(this);
    };

    const _Game_Interpreter_updateWaitMode = Game_Interpreter.prototype.updateWaitMode;
    Game_Interpreter.prototype.updateWaitMode = function() {
        if (this._waitMode === "barDrinkMock") {
            if (BarDrinkMock.active) return true;
            this._waitMode = "";
            return false;
        }
        return _Game_Interpreter_updateWaitMode.call(this);
    };

    const _Game_Event_updateSelfMovement = Game_Event.prototype.updateSelfMovement;
    Game_Event.prototype.updateSelfMovement = function() {
        if (BarDrinkMock.shouldFreezeManagedEvents() && $gameMap.mapId() === CFG.mapId && BarDrinkMock.isManagedEventId(this.eventId())) {
            return;
        }
        _Game_Event_updateSelfMovement.call(this);
    };

    // V15: ミニゲーム中だけ、MZ標準の「決定キー長押しによるイベント早送り」を無効化。
    // A（ok）長押しはミニゲーム入力としてそのまま BarDrinkMock.update() 側で使用する。
    const _Scene_Map_isFastForward = Scene_Map.prototype.isFastForward;
    Scene_Map.prototype.isFastForward = function() {
        if (BarDrinkMock.active) return false;
        return _Scene_Map_isFastForward.call(this);
    };

    const _Scene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);
        BarDrinkMock.update();
        BarDrinkMock._updateAbsorbSeDebug();
    };

    const _Scene_Map_start = Scene_Map.prototype.start;
    Scene_Map.prototype.start = function() {
        _Scene_Map_start.call(this);
        if (BarDrinkMock.shouldShowHud()) BarDrinkMock._attachSprites();
    };

    const _Scene_Map_terminate_BarAbsorbSE = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        BarDrinkMock._stopAbsorbSe();
        BarDrinkMock._detachAbsorbSeDebug();
        _Scene_Map_terminate_BarAbsorbSE.call(this);
    };

    window.BarDrinkMock = BarDrinkMock;
})();
