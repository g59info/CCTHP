/*:
 * @target MZ
 * @plugindesc V56 救済魔法の難易度条件調整（V55継承）
 * @author OpenAI
 * @orderAfter BattleDefeatSequence
 * @orderAfter PANDA_BattleEndEffect
 *
 * @param ApeEffectsEnabled
 * @text 大猿・専用演出を有効化
 * @type boolean
 * @default true
 *
 * @param ApeHeavyDashSe
 * @text 強打・踏み込み SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default SE_GiantApeDash
 *
 * @param ApeHeavyDashVolume
 * @text 強打・踏み込み 音量
 * @type number
 * @min 0
 * @max 100
 * @default 35
 *
 * @param ApeHeavyDashPitch
 * @text 強打・踏み込み ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 85
 *
 * @param ApeHeavyImpactSe
 * @text 強打・着弾主音 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default SE_GiantApeImpact
 *
 * @param ApeHeavyImpactVolume
 * @text 強打・着弾主音 音量
 * @type number
 * @min 0
 * @max 100
 * @default 85
 *
 * @param ApeHeavyImpactPitch
 * @text 強打・着弾主音 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 78
 *
 * @param ApeHeavyLayerSe
 * @text 強打・着弾重ね音 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Blow3
 *
 * @param ApeHeavyLayerVolume
 * @text 強打・着弾重ね音 音量
 * @type number
 * @min 0
 * @max 100
 * @default 45
 *
 * @param ApeHeavyLayerPitch
 * @text 強打・着弾重ね音 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 78
 *
 * @param ApeComboFirstSe
 * @text 連続攻撃・1打目 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Blow1
 *
 * @param ApeComboFirstVolume
 * @text 連続攻撃・1打目 音量
 * @type number
 * @min 0
 * @max 100
 * @default 85
 *
 * @param ApeComboFirstPitch
 * @text 連続攻撃・1打目 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 110
 *
 * @param ApeComboSecondSe
 * @text 連続攻撃・2打目 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Blow3
 *
 * @param ApeComboSecondVolume
 * @text 連続攻撃・2打目 音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param ApeComboSecondPitch
 * @text 連続攻撃・2打目 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 105
 *
 * @param ApeSpinWindSe
 * @text 回転攻撃・旋風 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Wind5
 *
 * @param ApeSpinWindVolume
 * @text 回転攻撃・旋風 音量
 * @type number
 * @min 0
 * @max 100
 * @default 85
 *
 * @param ApeSpinWindPitch
 * @text 回転攻撃・旋風 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 83
 *
 * @param ApeSpinWindLayerSe
 * @text 回転攻撃・風切り重ね音 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Wind6
 *
 * @param ApeSpinWindLayerVolume
 * @text 回転攻撃・風切り重ね音 音量
 * @type number
 * @min 0
 * @max 100
 * @default 60
 *
 * @param ApeSpinWindLayerPitch
 * @text 回転攻撃・風切り重ね音 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param ApeHeavyHitScale
 * @text 強打・打撃拡大率％
 * @type number
 * @min 0
 * @max 300
 * @default 180
 *
 * @param ApeHeavyBurstScale
 * @text 強打・衝撃拡大率％
 * @type number
 * @min 0
 * @max 300
 * @default 140
 *
 * @param ApeComboFirstScale
 * @text 連続攻撃・1打目拡大率％
 * @type number
 * @min 0
 * @max 300
 * @default 115
 *
 * @param ApeComboSecondScale
 * @text 連続攻撃・2打目拡大率％
 * @type number
 * @min 0
 * @max 300
 * @default 130
 *
 * @param ApeSpinScale
 * @text 回転攻撃・旋風拡大率％
 * @type number
 * @min 0
 * @max 300
 * @default 170
 *
 * @param ApeHeavyShake
 * @text 強打・揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 9
 *
 * @param ApeComboShake
 * @text 連続攻撃・揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 3
 *
 * @param ApeSpinShake
 * @text 回転攻撃・揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 7
 *
 * @param ApeShakeSpeed
 * @text 画面揺れ速度
 * @type number
 * @min 1
 * @max 9
 * @default 9
 *
 * @param ApeShakeFrames
 * @text 画面揺れ時間(F)
 * @type number
 * @min 1
 * @max 60
 * @default 18
 *
 * @param TorturePreviewFrames
 * @text 拷問部屋・予兆切替時間(F)
 * @type number
 * @min 1
 * @max 600
 * @default 180
 *
 * @param TortureResultFrames
 * @text 旧・拷問部屋結果時間（V31以降共通60F）
 * @type number
 * @min 1
 * @max 600
 * @default 60
 *
 * @param TortureEffectsEnabled
 * @text 拷問部屋・専用演出を有効化
 * @type boolean
 * @default true
 *
 * @param TortureSweepStyle
 * @text 全体斬撃・演出タイプ
 * @type select
 * @option 軽量（V18）
 * @value light
 * @option 大型（V17）
 * @value heavy
 * @default light
 *
 * @param TortureSweepLightScale
 * @text 全体斬撃・軽量 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param TortureSweepLightShake
 * @text 全体斬撃・軽量 揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 2
 *
 * @param TortureSweepLightShakeFrames
 * @text 全体斬撃・軽量 揺れ時間(F)
 * @type number
 * @min 1
 * @max 60
 * @default 10
 *
 * @param TortureSweepWindSe
 * @text 全体斬撃・風切り SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Wind7
 *
 * @param TortureSweepWindVolume
 * @text 全体斬撃・風切り 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param TortureSweepWindPitch
 * @text 全体斬撃・風切り ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 82
 *
 * @param TortureSweepHitSe
 * @text 全体斬撃・着弾 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Slash4
 *
 * @param TortureSweepHitVolume
 * @text 全体斬撃・着弾 音量
 * @type number
 * @min 0
 * @max 100
 * @default 88
 *
 * @param TortureSweepHitPitch
 * @text 全体斬撃・着弾 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 82
 *
 * @param TortureSweepLayerSe
 * @text 全体斬撃・重ね音 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Slash3
 *
 * @param TortureSweepLayerVolume
 * @text 全体斬撃・重ね音 音量
 * @type number
 * @min 0
 * @max 100
 * @default 55
 *
 * @param TortureSweepLayerPitch
 * @text 全体斬撃・重ね音 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 90
 *
 * @param TortureLickSe
 * @text 鎌の血・吸収 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Absorb1
 *
 * @param TortureLickVolume
 * @text 鎌の血・吸収 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param TortureLickPitch
 * @text 鎌の血・吸収 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 83
 *
 * @param TortureFloorSe
 * @text 床の血・吸収 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Absorb1
 *
 * @param TortureFloorVolume
 * @text 床の血・吸収 音量
 * @type number
 * @min 0
 * @max 100
 * @default 80
 *
 * @param TortureFloorPitch
 * @text 床の血・吸収 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 85
 *
 * @param TortureDirectSe
 * @text 直接吸血・吸収 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Absorb1
 *
 * @param TortureDirectVolume
 * @text 直接吸血・吸収 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param TortureDirectPitch
 * @text 直接吸血・吸収 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 83
 *
 * @param TortureRegenUpSe
 * @text 再生力上昇 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Up2
 *
 * @param TortureRegenUpVolume
 * @text 再生力上昇 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param TortureRegenUpPitch
 * @text 再生力上昇 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param TortureAtkUpSe
 * @text 攻撃力上昇 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Up4
 *
 * @param TortureAtkUpVolume
 * @text 攻撃力上昇 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param TortureAtkUpPitch
 * @text 攻撃力上昇 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 85
 *
 * @param TortureDefUpSe
 * @text 防御力上昇 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Up2
 *
 * @param TortureDefUpVolume
 * @text 防御力上昇 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param TortureDefUpPitch
 * @text 防御力上昇 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param TortureRegenSe
 * @text 自動回復 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Recovery
 *
 * @param TortureRegenVolume
 * @text 自動回復 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param TortureRegenPitch
 * @text 自動回復 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 90
 *
 * @param TortureSweepScale
 * @text 全体斬撃 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 145
 *
 * @param TortureAbsorbScale
 * @text 吸収 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 72
 *
 * @param TortureAuraScale
 * @text 強化オーラ 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 105
 *
 * @param TortureRegenScale
 * @text 自動回復 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 115
 *
 * @param TortureBloodScale
 * @text 血液粒子 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param TortureSweepShake
 * @text 全体斬撃 揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 6
 *
 * @param TortureShakeSpeed
 * @text 全体斬撃 揺れ速度
 * @type number
 * @min 1
 * @max 9
 * @default 9
 *
 * @param TortureShakeFrames
 * @text 全体斬撃 揺れ時間(F)
 * @type number
 * @min 1
 * @max 60
 * @default 16
 *
 * @param GraveEffectsEnabled
 * @text 地下墓地・専用演出を有効化
 * @type boolean
 * @default true
 *
 * @param GravePreHitSe
 * @text 地下墓地・合体前・通常攻撃 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Blow3
 *
 * @param GravePreHitVolume
 * @text 地下墓地・合体前・通常攻撃 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param GravePreHitPitch
 * @text 地下墓地・合体前・通常攻撃 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 93
 *
 * @param GraveNormalHitSe
 * @text 地下墓地・合体後・通常攻撃と追加攻撃 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Blow3
 *
 * @param GraveNormalHitVolume
 * @text 地下墓地・合体後・通常攻撃と追加攻撃 音量
 * @type number
 * @min 0
 * @max 100
 * @default 73
 *
 * @param GraveNormalHitPitch
 * @text 地下墓地・合体後・通常攻撃と追加攻撃 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 90
 *
 * @param GraveAtkUpSe
 * @text 地下墓地・力を溜める・加速 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Up4
 *
 * @param GraveAtkUpVolume
 * @text 地下墓地・力を溜める・加速 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param GraveAtkUpPitch
 * @text 地下墓地・力を溜める・加速 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 85
 *
 * @param GraveDefUpSe
 * @text 地下墓地・身を固める SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Up2
 *
 * @param GraveDefUpVolume
 * @text 地下墓地・身を固める 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param GraveDefUpPitch
 * @text 地下墓地・身を固める ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param GraveLifeUpSe
 * @text 地下墓地・肉体の膨張 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Darkness3
 *
 * @param GraveLifeUpVolume
 * @text 地下墓地・肉体の膨張 音量
 * @type number
 * @min 0
 * @max 100
 * @default 60
 *
 * @param GraveLifeUpPitch
 * @text 地下墓地・肉体の膨張 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param GraveHealSe
 * @text 地下墓地・治癒 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Recovery
 *
 * @param GraveHealVolume
 * @text 地下墓地・治癒 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param GraveHealPitch
 * @text 地下墓地・治癒 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 90
 *
 * @param GraveRegenSe
 * @text 地下墓地・自動回復 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Recovery
 *
 * @param GraveRegenVolume
 * @text 地下墓地・自動回復 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param GraveRegenPitch
 * @text 地下墓地・自動回復 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 90
 *
 * @param GraveBleedSe
 * @text 地下墓地・裂傷 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Slash4
 *
 * @param GraveBleedVolume
 * @text 地下墓地・裂傷 音量
 * @type number
 * @min 0
 * @max 100
 * @default 78
 *
 * @param GraveBleedPitch
 * @text 地下墓地・裂傷 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 100
 *
 * @param GraveBleedLayerSe
 * @text 地下墓地・裂傷・重ね音 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Slash1
 *
 * @param GraveBleedLayerVolume
 * @text 地下墓地・裂傷・重ね音 音量
 * @type number
 * @min 0
 * @max 100
 * @default 48
 *
 * @param GraveBleedLayerPitch
 * @text 地下墓地・裂傷・重ね音 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 90
 *
 * @param GraveHeavyWindSe
 * @text 地下墓地・強撃・風切り SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Wind7
 *
 * @param GraveHeavyWindVolume
 * @text 地下墓地・強撃・風切り 音量
 * @type number
 * @min 0
 * @max 100
 * @default 55
 *
 * @param GraveHeavyWindPitch
 * @text 地下墓地・強撃・風切り ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 75
 *
 * @param GraveHeavyHitSe
 * @text 地下墓地・強撃・着弾 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Slash4
 *
 * @param GraveHeavyHitVolume
 * @text 地下墓地・強撃・着弾 音量
 * @type number
 * @min 0
 * @max 100
 * @default 85
 *
 * @param GraveHeavyHitPitch
 * @text 地下墓地・強撃・着弾 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param GraveHeavyLayerSe
 * @text 地下墓地・強撃・重ね音 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Blow2
 *
 * @param GraveHeavyLayerVolume
 * @text 地下墓地・強撃・重ね音 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param GraveHeavyLayerPitch
 * @text 地下墓地・強撃・重ね音 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param GraveFollowSe
 * @text 地下墓地・追撃 SE
 * @type file
 * @dir audio/se/
 * @require 1
 * @default Slash4
 *
 * @param GraveFollowVolume
 * @text 地下墓地・追撃 音量
 * @type number
 * @min 0
 * @max 100
 * @default 80
 *
 * @param GraveFollowPitch
 * @text 地下墓地・追撃 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 90
 *
 * @param GraveNormalScale
 * @text 地下墓地・通常打撃 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param GraveBleedScale
 * @text 地下墓地・裂傷 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param GraveHeavyScale
 * @text 地下墓地・強撃 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 120
 *
 * @param GraveFollowScale
 * @text 地下墓地・追撃 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param GraveAuraScale
 * @text 地下墓地・強化オーラ 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param GraveBloodScale
 * @text 地下墓地・血液粒子 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param GraveHealScale
 * @text 地下墓地・治癒 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param GraveRegenScale
 * @text 地下墓地・自動回復 拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 130
 *
 * @param GraveLifeGrowth
 * @text 地下墓地・肉体膨張 拡大率増加(%)
 * @type number
 * @min 0
 * @max 30
 * @default 12
 *
 * @param GraveHeavyShake
 * @text 地下墓地・強撃 揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 4
 *
 * @param GraveShakeSpeed
 * @text 地下墓地・揺れ速度
 * @type number
 * @min 1
 * @max 9
 * @default 9
 *
 * @param GraveShakeFrames
 * @text 地下墓地・揺れ時間(F)
 * @type number
 * @min 1
 * @max 60
 * @default 14
 *
 * @param PrisonEffectsEnabled
 * @text 囚人戦・専用演出を有効化
 * @type boolean
 * @default true
 *
 * @param PrisonHitSe
 * @text 囚人・通常打撃 SE
 * @type file
 * @dir audio/se/
 * @default Blow3
 *
 * @param PrisonHitVolume
 * @text 囚人・通常打撃 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param PrisonHitPitch
 * @text 囚人・通常打撃 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 93
 *
 * @param PrisonSlashSe
 * @text 囚人・斬撃・反撃 SE
 * @type file
 * @dir audio/se/
 * @default Slash4
 *
 * @param PrisonSlashVolume
 * @text 囚人・斬撃・反撃 音量
 * @type number
 * @min 0
 * @max 100
 * @default 82
 *
 * @param PrisonSlashPitch
 * @text 囚人・斬撃・反撃 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 85
 *
 * @param PrisonHealSe
 * @text 囚人・治癒・回復 SE
 * @type file
 * @dir audio/se/
 * @default Recovery
 *
 * @param PrisonHealVolume
 * @text 囚人・治癒・回復 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param PrisonHealPitch
 * @text 囚人・治癒・回復 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 90
 *
 * @param PrisonDownSe
 * @text 囚人・本人HP消費 SE
 * @type file
 * @dir audio/se/
 * @default Darkness3
 *
 * @param PrisonDownVolume
 * @text 囚人・本人HP消費 音量
 * @type number
 * @min 0
 * @max 100
 * @default 60
 *
 * @param PrisonDownPitch
 * @text 囚人・本人HP消費 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 85
 *
 * @param PrisonFlowSe
 * @text 囚人・命の分与・移動 SE
 * @type file
 * @dir audio/se/
 * @default Absorb1
 *
 * @param PrisonFlowVolume
 * @text 囚人・命の分与・移動 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param PrisonFlowPitch
 * @text 囚人・命の分与・移動 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 83
 *
 * @param PrisonForgeSe
 * @text 囚人・装備移動 SE
 * @type file
 * @dir audio/se/
 * @default Sword4
 *
 * @param PrisonForgeVolume
 * @text 囚人・装備移動 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param PrisonForgePitch
 * @text 囚人・装備移動 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param PrisonAtkSe
 * @text 囚人・受け手・攻撃力上昇 SE
 * @type file
 * @dir audio/se/
 * @default Up4
 *
 * @param PrisonAtkVolume
 * @text 囚人・受け手・攻撃力上昇 音量
 * @type number
 * @min 0
 * @max 100
 * @default 70
 *
 * @param PrisonAtkPitch
 * @text 囚人・受け手・攻撃力上昇 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 85
 *
 * @param PrisonDefSe
 * @text 囚人・受け手・防御力上昇 SE
 * @type file
 * @dir audio/se/
 * @default Up2
 *
 * @param PrisonDefVolume
 * @text 囚人・受け手・防御力上昇 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param PrisonDefPitch
 * @text 囚人・受け手・防御力上昇 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param PrisonHuntStartSe
 * @text 囚人・魔獣・出現 SE
 * @type file
 * @dir audio/se/
 * @default Darkness3
 *
 * @param PrisonHuntStartVolume
 * @text 囚人・魔獣・出現 音量
 * @type number
 * @min 0
 * @max 100
 * @default 62
 *
 * @param PrisonHuntStartPitch
 * @text 囚人・魔獣・出現 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param PrisonHuntBeastSe
 * @text 囚人・魔獣・咆哮 SE
 * @type file
 * @dir audio/se/
 * @default Monster4
 *
 * @param PrisonHuntBeastVolume
 * @text 囚人・魔獣・咆哮 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param PrisonHuntBeastPitch
 * @text 囚人・魔獣・咆哮 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 75
 *
 * @param PrisonHuntWindSe
 * @text 囚人・魔獣・風切り SE
 * @type file
 * @dir audio/se/
 * @default Wind7
 *
 * @param PrisonHuntWindVolume
 * @text 囚人・魔獣・風切り 音量
 * @type number
 * @min 0
 * @max 100
 * @default 60
 *
 * @param PrisonHuntWindPitch
 * @text 囚人・魔獣・風切り ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param PrisonHuntHitSe
 * @text 囚人・魔獣・着弾 SE
 * @type file
 * @dir audio/se/
 * @default Slash4
 *
 * @param PrisonHuntHitVolume
 * @text 囚人・魔獣・着弾 音量
 * @type number
 * @min 0
 * @max 100
 * @default 80
 *
 * @param PrisonHuntHitPitch
 * @text 囚人・魔獣・着弾 ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 85
 *
 * @param PrisonHuntLayerSe
 * @text 囚人・魔獣・着弾重ね SE
 * @type file
 * @dir audio/se/
 * @default Blow2
 *
 * @param PrisonHuntLayerVolume
 * @text 囚人・魔獣・着弾重ね 音量
 * @type number
 * @min 0
 * @max 100
 * @default 65
 *
 * @param PrisonHuntLayerPitch
 * @text 囚人・魔獣・着弾重ね ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 80
 *
 * @param PrisonHitScale
 * @text 囚人・斬撃・打撃拡大率
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param PrisonDownScale
 * @text 囚人・ダウン線拡大率
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param PrisonFlowScale
 * @text 囚人・生命力・装備移動拡大率
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param PrisonAuraScale
 * @text 囚人・強化拡大率
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param PrisonHealScale
 * @text 囚人・回復拡大率
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param PrisonBeastScale
 * @text 囚人・魔獣の影拡大率
 * @type number
 * @min 0
 * @max 300
 * @default 90
 *
 * @param PrisonHuntShake
 * @text 囚人・魔獣・揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 4
 *
 * @param PrisonHuntShakeFrames
 * @text 囚人・魔獣・揺れ時間
 * @type number
 * @min 1
 * @max 60
 * @default 18
 *
 * @param FatherEffectsEnabled
 * @text カノンパパ・専用演出を有効化
 * @type boolean
 * @default true
 *
 * @param FatherEffectScale
 * @text カノンパパ・エフェクト拡大率(%)
 * @type number
 * @min 0
 * @max 300
 * @default 100
 *
 * @param FatherSeVolume
 * @text カノンパパ・専用SE音量倍率(%)
 * @type number
 * @min 0
 * @max 150
 * @default 100
 *
 * @param FatherShake
 * @text カノンパパ・強打揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 8
 *
 * @param FatherRageShake
 * @text カノンパパ・反撃揺れ強度
 * @type number
 * @min 0
 * @max 9
 * @default 5
 *
 * @help
 * V47: 癒しの指輪（防具15）HP+2、癒しの腕輪（防具16）HP+3。
 * サヤカ・謎の男が装備中、戦闘ターン終了時に生存者のみ回復。
 * 既存のターン終了処理・HP表示を使用。HP上限を超えず、戦闘外では発動しません。
 * V46: Map132・敵グループ21のみ形態別BGMと手動送り会話を追加。
 * 戦闘BGM音量・ピッチ・パンはシステム設定を継承。変貌時は1秒フェード。
 * 戦闘後のBGMはMap132 V02側で管理し、勝利処理は既存のまま。
 * V32: 命の分与・装備生成のみ技名30F。その他はV31の表示時間を維持。
 * V31: 本編5戦の攻略結果は大猿基準の60F。通常の技名は標準待機16F。
 * 予兆はコマンド選択中、複数ページの切替・会話・演出の待機は維持。
 * 旧TortureResultFramesは互換用に残すが、V31以降は使用しない。
 * V19: 本編拷問部屋の全体斬撃は味方全員のダメージを同一フレームに表示。
 * V18: 通常斬撃はDBアニメーション6。全体斬撃は軽量/大型を選択可能。
 * V17: 拷問部屋専用の斬撃・吸収・強化・回復。SE音量0で無音、拡大率0で非表示。
 * 必須追加素材: img/animations/MGS_Torture_{Blood,Red,Blue}.png。
 * V12: Map145の拷問部屋戦のみ、予兆2行・180F切替、行動結果60F、味方の出血アイコンを表示。
 * 大猿V08の演出・検証室Map007・戦闘計算は従来どおり。
 * V08: 大猿戦（敵グループ17）の演出専用設定。回転攻撃の被弾は強打と共通。
 * SEの音量0で無音、拡大率0で該当エフェクト非表示、揺れ強度0で揺れなし。
 * 既存プラグインを上書きし、管理画面で設定してください。
 * v0.7数値設計の大猿戦をMZ標準コマンド・演出に接続する初回実装候補。
 * data/Actors, Classes, Skills, Items, Enemies, Troops.json の同梱版とセットで使用。
 * 対象：敵グループ17、Map145の敵グループ18、Map007の検証戦。Map119のアクション戦は対象外。
 * 新規スキル/アイテムは対象戦でのみ使用可。上位装備の正式割当は後工程。
 * 勝利・敗北・チェックポイントは既存処理に委譲する。
 */
// V40: main battle log timing; separate text waits from motion/damage waits.
const MGSBattleMessageTiming=Object.freeze({name:30,result:60,fusion:90,dialogue:120});
const MGSMainBattleTextActive=()=>!!(BattleManager._mgsApe||BattleManager._mgsTorture?.main||BattleManager._mgsGrave?.main||BattleManager._mgsPrison?.main||BattleManager._mgsFather?.main||BattleManager._mgsBrothers?.main);
// V44: actual equipment tiers (EquipmentDB V06). Legacy lab DB retains V43 behavior.
const MGSBattleSkillGrowth = (() => {
    const weapons = [null,"アイアンソード","スチールソード","ミスリルソード","アイアンダガー","スチールダガー","ミスリルダガー","アイアンアクス","スチールアクス"];
    const armors = [null,"バックラー","アニキの盾","アルフの盾","レザーキャップ","ミスリルサークレット","布の服","レザーベスト","ミスリルプレート","レザーバンダナ","ダークローブ","シャドウローブ","革の服","レザーアーマー","古びたローブ"];
    const rules = {"11":[1,0,{"1":1,"2":2,"3":3},[0.68,0.719,0.757]],"12":[1,3,{"7":1,"8":3},[0.52,0.548,0.576]],"13":[1,1,{"1":1,"2":2,"3":3},[0.32,0.299,0.278]],"21":[5,0,{"4":1,"5":2,"6":3},[0.35,0.395,0.438]],"22":[5,3,{"10":1,"11":3},[0.95,1.002,1.055]],"23":[5,2,{"9":2},[0.45,0.468,0.485]],"31":[4,0,{"7":1,"8":2},[1.55,1.62,1.69]],"32":[4,0,{"7":1,"8":2},[0.25,0.275,0.302]],"33":[4,3,{"12":1,"13":2},[0.3,0.335,0.37]]};
    function enabled() {
        return typeof $dataWeapons !== 'undefined' && typeof $dataArmors !== 'undefined' &&
            weapons.every((name,i)=>!i || $dataWeapons?.[i]?.name===name) &&
            armors.every((name,i)=>!i || $dataArmors?.[i]?.name===name);
    }
    function tier(actor,id) {
        const rule=rules[id];
        if(!enabled() || !rule || actor?.actorId?.()!==rule[0]) return 1;
        const eq=actor.equips()[rule[1]], table=rule[1]===0?$dataWeapons:$dataArmors;
        return eq && eq===table[eq.id] ? (rule[2][eq.id]||1) : 1;
    }
    function value(actor,id,legacy) {
        return enabled() && rules[id] && actor?.actorId?.()===rules[id][0] ? rules[id][3][tier(actor,id)-1] : legacy;
    }
    function power(actor,id,legacy) {return [11,12,31].includes(id)?value(actor,id,legacy):legacy;}
    // Test-room presets only; never changes equipment in the production maps.
    function labEquips(actorId,gear='base') {
        if(actorId===1)return gear==='upgrade'?[3,3,5,8,0]:gear==='weapon'?[3,1,4,7,0]:[1,1,4,7,0];
        if(actorId===5)return gear==='upgrade'?[6,0,9,11,0]:gear==='weapon'?[6,0,0,10,0]:[4,0,0,10,0];
        if(actorId===4)return gear==='base'?[7,0,0,12,0]:[8,0,0,gear==='upgrade'?13:12,0];
        return null;
    }
    return Object.freeze({enabled,tier,value,power,labEquips});
})();

// V45: Recovery items use the finalized Items.json IDs. Auto commands use
// distinct tokens (1001–1004) so that item IDs cannot collide with skill IDs.
const MGSRecoveryItems = (()=>{
    const specs=Object.freeze({1:{name:'包帯',hp:55,mp:0},2:{name:'救急セット',hp:110,mp:0},3:{name:'携帯食',hp:0,mp:6},4:{name:'栄養食',hp:0,mp:12}});
    const ids=Object.freeze([1,2,3,4]);
    const spec=id=>specs[id] && $dataItems?.[id]?.name===specs[id].name ? specs[id] : null;
    const valid=id=>!!spec(id);
    const token=id=>1000+id;
    const fromToken=n=>ids.includes(n-1000)?n-1000:0;
    const count=id=>valid(id)?$gameParty.numItems($dataItems[id]):0;
    return Object.freeze({ids,spec,valid,token,fromToken,count});
})();
// Standard MZ has no discard command. Prevent player-facing shop sales of
// weapons and armor without blocking equipment exchange or scripted losses.
(()=>{
    const equipment=i=>!!i&&(DataManager.isWeapon(i)||DataManager.isArmor(i));
    if(typeof Window_ShopSell!=='undefined'){
        const enabled=Window_ShopSell.prototype.isEnabled;
        Window_ShopSell.prototype.isEnabled=function(i){return !equipment(i)&&enabled.apply(this,arguments);};
    }
    if(typeof Scene_Shop!=='undefined'){
        const sell=Scene_Shop.prototype.doSell;
        Scene_Shop.prototype.doSell=function(){if(equipment(this._item))return;return sell.apply(this,arguments);};
    }
})();

// V49: Damage adjustments for the six story battles only. Modes: 1 easy, 2 normal, 3 hell.
// Rates are applied once after the original attack/defence modifiers, before HP caps and cover splits.
// Fixed HP costs, recovery, status damage and friendly fire never pass through these functions.
const MGSRescueBridge = Object.create(null);
const MGSBattleDifficulty = (() => {
    const rates = Object.freeze({
        17: {1:[140,50], 2:[110,85], 3:[100,100]},
        18: {1:[125,58], 2:[110,85], 3:[100,100]},
        19: {1:[120,70], 2:[110,85], 3:[100,100]},
        20: {1:[125,60], 2:[110,85], 3:[100,100]},
        21: {1:[140,50], 2:[115,75], 3:[100,100]},
        22: {1:[125,60], 2:[110,85], 3:[100,100]}
    });
    const mode = () => {
        const id = window.MGS_Difficulty?.get?.();
        return id === 1 || id === 2 ? id : 3;
    };
    function scale(n, percent) {
        if (percent === 100 || n <= 0) return n;
        // Match the battle core's nearest-even rounding. Preserve an existing positive hit.
        const x = n * percent / 100, f = Math.floor(x);
        return Math.max(1, x-f === .5 ? f+(f%2) : Math.round(x));
    }
    return Object.freeze({
        outgoing(troop, n) { return scale(n, rates[troop][mode()][0]); },
        incoming(troop, n, temporaryRage = false, keyAttack = false) {
            const id = mode();
            if(keyAttack && id===1 && [17,18,20,22].includes(troop))return scale(n,70);
            return scale(n, troop === 21 && temporaryRage
                ? (id === 1 ? 40 : id === 2 ? 45 : 100)
                : rates[troop][id][1]);
        }
    });
})();

(() => {
    'use strict';
    const ID = Object.freeze({troop:17, enemy:14, actor:1, job:10,
        double:11, foot:12, shield:13, heal:3, normal:41, heavy:42,
        combo:43, spin:44, dizzy:45, bandage:1, ration:3});
    const skillIds = [ID.heal,ID.double,ID.foot,ID.shield];
    const enemySkills = {normal:ID.normal,heavy:ID.heavy,combo:ID.combo,spin:ID.spin,dizzy:ID.dizzy};
    const heavyModes = ['heavy','combo','spin'];
    // Python round: nearest, ties to even. Keep every intermediate rounding point.
    function even(n) { const f=Math.floor(n), r=n-f; return r===.5 ? f+(f%2!==0?1:0) : Math.round(n); }
    function damage(atk,def,power,u) { return Math.max(1,even(Math.max(1,2*atk-def)*power*(.95+.10*u))); }
    function state() {return {turn:0,phase:1,pt:0,open:0,dizzy:false,guard:null,plan:'normal',skip:false,rewarded:false};}
    function begin(s,hp,max) {
        s.turn++; s.pt++; s.guard=null;s.skip=false;
        if(s.phase===1 && hp/max<=.72){s.phase=2;s.pt=1;}
        if(s.phase===2 && hp/max<=.34){s.phase=3;s.pt=1;}
        s.plan=(s.phase===1?['normal','heavy','normal']:
            s.phase===2?['normal','combo','normal']:['spin','dizzy','normal','normal'])[(s.pt-1)%(s.phase===3?4:3)];
    }
    function actorDamage(s,atk,def,power,u) {
        const n=damage(atk,def,power,u);
        return s.open>0?even(n*2.1):s.phase===3?even(n*.30):n;
    }
    function enemyDamage(s,atk,def,u) {
        let p={normal:.17,heavy:1.65,combo:.90,spin:1.9,dizzy:.48}[s.plan];
        if(heavyModes.includes(s.plan) && s.guard!==null)p*=.42;
        if(s.plan==='normal')p*=s.phase<3?(s.open>0?.35:1):(s.open>0?.25:1.25);
        return even(damage(atk,def,p,u)*(s.guard===null?1:s.guard));
    }
    function finishEnemy(s) {
        if(s.plan==='heavy'||s.plan==='combo')s.open=2;
        if(s.plan==='spin')s.dizzy=true;
        if(s.plan==='dizzy')s.dizzy=false;
    }
    function foot(s) { if(!s.dizzy)return false; s.open=3;s.skip=true;s.dizzy=false;return true; }
    function end(s) {s.open=Math.max(0,s.open-1);}
    function tier(a,slot) {
        // Reserved for explicitly assigned future equipment; untagged gear = baseline.
        const eq=a.equips()[slot]; const v=Number(eq?.meta?.MGSBattleTier||1);
        return v===2||v===3?v:1;
    }
    function skillValue(a,slot,values) {return Number((values[0]+(values[tier(a,slot)-1]-values[0])*.35).toFixed(3));}
    const active=()=>BattleManager._mgsApe || null;
    const managedActor=a=>a?.isActor()&&a.actorId()===ID.actor;
    const managedEnemy=a=>a?.isEnemy()&&a.enemyId()===ID.enemy;
    const isNewSkill=id=>skillIds.includes(id)||Object.values(enemySkills).includes(id);
    const isNewItem=id=>MGSRecoveryItems.valid(id);
    // V06: action results are presentation data only, not part of the battle state.
    const footResult=new WeakMap();
    const resultFrames=MGSBattleMessageTiming.result;
    if(typeof Window_BattleLog!=='undefined'){
        Window_BattleLog.prototype.mgsApeShowResult=function(text){
            this.addText(text);
            this._waitCount=resultFrames;
        };
    }
    function hp(target,amount) {target.gainHp(Math.min(target.mhp-target.hp,Math.max(-target.hp,amount)));}
    function mp(target,amount) {target.gainMp(Math.min(target.mmp-target.mp,Math.max(-target.mp,amount)));}
    const init=BattleManager.initMembers;
    BattleManager.initMembers=function(){init.apply(this,arguments);this._mgsApe=null;};
    const setup=BattleManager.setup;
    BattleManager.setup=function(troopId){
        setup.apply(this,arguments);
        if(troopId!==ID.troop)return;
        const a=$gameParty.members().find(managedActor);
        const e=$gameTroop.members().find(managedEnemy);
        // Do not reinterpret an unrelated troop/party configuration.
        if(!a||!e||$gameParty.members().length!==1||$gameTroop.members().length!==1){
            console.warn('[MGS_BattleCore] 大猿戦の編成が想定外です。専用処理を起動しません。');return;
        }
        if(a.currentClass().id!==ID.job)a.changeClass(ID.job,false);
        a.changeLevel(1,false);a.recoverAll();e.recoverAll();
        this._preemptive=false;this._surprise=false;
        this._mgsApe=state();
    };
    const startInput=BattleManager.startInput;
    BattleManager.startInput=function(){
        const s=active();if(s){const e=$gameTroop.members()[0];begin(s,e.hp,e.mhp);}
        return startInput.apply(this,arguments);
    };
    const makeEnemy=Game_Enemy.prototype.makeActions;
    Game_Enemy.prototype.makeActions=function(){
        const s=active();if(!s||!managedEnemy(this))return makeEnemy.apply(this,arguments);
        Game_Battler.prototype.makeActions.call(this);
        if(this.canMove()){
            const action=new Game_Action(this);action.setSkill(enemySkills[s.plan]);action.setTarget(0);
            this._actions=[action];
        }
        this.setActionState('waiting');
    };
    const skills=Game_Actor.prototype.skills;
    Game_Actor.prototype.skills=function(){
        if(active()&&managedActor(this))return skillIds.map(id=>$dataSkills[id]);
        return skills.apply(this,arguments);
    };
    const skillOK=Game_BattlerBase.prototype.meetsSkillConditions;
    Game_BattlerBase.prototype.meetsSkillConditions=function(skill){
        const s=active();
        if(isNewSkill(skill.id)){
            if(!s||!(managedActor(this)&&skillIds.includes(skill.id)||managedEnemy(this)&&Object.values(enemySkills).includes(skill.id)))return false;
        }else if(s&&(managedActor(this)||managedEnemy(this))&&![1,2].includes(skill.id))return false;
        return skillOK.apply(this,arguments);
    };
    const itemOK=Game_BattlerBase.prototype.meetsItemConditions;
    Game_BattlerBase.prototype.meetsItemConditions=function(item){
        const s=active();
        if(!item)return false;
        if([103,104].includes(item.id))return false; // reserved legacy records, never used by the new system
        if(s&&isNewItem(item.id)&&!managedActor(this))return false;
        if(s&&managedActor(this)&&!isNewItem(item.id))return false;
        return itemOK.apply(this,arguments);
    };
    function priority(a){
        if(a.isEnemy())return 3;
        const item=a.currentAction()?.item();
        if(!item)return 4;
        if(DataManager.isItem(item)||item.id===ID.heal)return 1;
        if(item.id===2||item.id===ID.shield)return 0;
        return 2;
    }
    const orders=BattleManager.makeActionOrders;
    BattleManager.makeActionOrders=function(){
        if(!active())return orders.apply(this,arguments);
        this._actionBattlers=[...$gameParty.battleMembers(),...$gameTroop.members()].sort((a,b)=>priority(a)-priority(b)||b.agi-a.agi||(a.isActor()&&b.isActor()?a.actorId()-b.actorId():0));
    };
    const processTurn=BattleManager.processTurn;
    BattleManager.processTurn=function(){
        if(active()?.skip&&managedEnemy(this._subject))this._subject.clearActions();
        return processTurn.apply(this,arguments);
    };
    function controlled(action){const a=action.subject(),i=action.item();return active()&&i&&((managedActor(a)&&(DataManager.isItem(i)?isNewItem(i.id):[1,2,...skillIds].includes(i.id)))||(managedEnemy(a)&&DataManager.isSkill(i)&&Object.values(enemySkills).includes(i.id)));}
    const apply=Game_Action.prototype.apply;
    Game_Action.prototype.apply=function(target){
        if(!controlled(this))return apply.apply(this,arguments);
        const s=active(),a=this.subject(),item=this.item(),id=item.id;
        a.clearResult();target.clearResult();
        if(!a.isAlive()||!target.isAlive())return; // second hit after death is skipped
        const r=target.result();r.used=true;r.success=true;r.physical=this.isPhysical();
        if(managedEnemy(a)){
            if(s.skip){r.used=false;return;}
            hp(target,-MGSBattleDifficulty.incoming(17,enemyDamage(s,a.atk,target.def,Math.random()),false,heavyModes.includes(s.plan)));
            // combo has identical per-hit power; opening is set after the enemy action (endAction).
        }else if(DataManager.isItem(item)){
            const v=MGSRecoveryItems.spec(id);if(v?.hp)hp(target,v.hp);else if(v?.mp)mp(target,v.mp);
        }else if(id===2||id===ID.shield){
            s.guard=id===2?.5:MGSBattleSkillGrowth.value(a,13,skillValue(a,1,[.32,.26,.20]));
            target.addState(2); // standard guard pose, no second numerical guard multiplier
        }else if(id===ID.heal){
            hp(target,35+7*a.level);
        }else{
            const power=id===ID.double?MGSBattleSkillGrowth.value(a,11,skillValue(a,0,[.68,.79,.90])):id===ID.foot?MGSBattleSkillGrowth.value(a,12,skillValue(a,4,[.52,.60,.68])):1;
            hp(target,-MGSBattleDifficulty.outgoing(17,actorDamage(s,a.atk,target.def,power,Math.random())));
            if(id===ID.foot){
                footResult.set(this,foot(s)?'大猿は体勢を崩した':'大猿の体勢は崩れなかった');
            }
        }
        this.updateLastTarget(target);
    };
    // Bypass MZ counter/evasion/substitution/critical only for this ruleset.
    const invoke=BattleManager.invokeAction;
    BattleManager.invokeAction=function(subject,target){
        if(!controlled(this._action))return invoke.apply(this,arguments);
        this._logWindow.push('pushBaseLine');
        this._action.apply(target);
        this._logWindow.displayActionResults(subject,target);
        subject.setLastTarget(target);
        this._logWindow.push('popBaseLine');
    };
    const endAction=BattleManager.endAction;
    BattleManager.endAction=function(){
        const s=active(),action=this._action;
        let result='';
        if(s&&this._phase==='action'){
            if(managedEnemy(this._subject)&&!s.skip){
                finishEnemy(s);
                if(s.plan==='heavy'||s.plan==='combo')result='大猿に隙ができた';
            }else if(managedActor(this._subject)&&action){
                result=footResult.get(action)||'';
                footResult.delete(action);
            }
        }
        // Native endAction clears the technique name and returns the attacker.
        // Queue the result after that boundary, then clear before the next action.
        const out=endAction.apply(this,arguments);
        if(result&&this._logWindow){
            this._logWindow.push('waitForMovement');
            this._logWindow.push('mgsApeShowResult',result);
            this._logWindow.push('clear');
        }
        return out;
    };
    const endTurn=BattleManager.endTurn;
    BattleManager.endTurn=function(){if(active())end(active());return endTurn.apply(this,arguments);};
    const rewards=BattleManager.gainRewards;
    BattleManager.gainRewards=function(){
        const ret=rewards.apply(this,arguments),s=active();
        if(s&&!s.rewarded){s.rewarded=true;const a=$gameActors.actor(ID.actor);a.changeLevel(2,true);a.recoverAll();}
        return ret;
    };
    const create=Scene_Battle.prototype.createAllWindows;
    Scene_Battle.prototype.createAllWindows=function(){
        create.apply(this,arguments);
        if(active()){
            const w=new Window_Base(new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(2,false)));
            w.hide();this.addWindow(w);this._mgsTelegraph=w;this._mgsTelegraphKey='';
        }
    };
    const visibility=Scene_Battle.prototype.updateVisibility;
    Scene_Battle.prototype.updateVisibility=function(){
        visibility.apply(this,arguments);
        const w=this._mgsTelegraph,s=active();if(!w)return;
        if(!s||!BattleManager.isInputting()||$gameMessage.isBusy()){w.hide();return;}
        // V05: the skill/item interface takes priority over the enemy preview.
        if(MGSBattlePreviewCovered(this)){w.hide();return;}
        w.y=0;
        const msg={normal:'',heavy:'大猿は腕を大きく振り上げた',combo:'大猿は両腕を振りかぶった',spin:'大猿は身体をひねっている',dizzy:'大猿は目を回している'}[s.plan]||'';
        if(!msg){w.hide();return;}
        if(this._mgsTelegraphKey!==msg){
            this._mgsTelegraphKey=msg;w.contents.clear();w.resetFontSettings();
            w.drawText(msg,0,0,w.innerWidth);
        }
        w.show();
    };
    const gauges=Window_BattleStatus.prototype.placeBasicGauges;
    Window_BattleStatus.prototype.placeBasicGauges=function(actor,x,y){
        if(!active())return gauges.apply(this,arguments);
        this.placeGauge(actor,'hp',x,y);this.placeGauge(actor,'mp',x,y+this.gaugeLineHeight());
    };
    const terminate=Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate=function(){try{return terminate.apply(this,arguments);}finally{BattleManager._mgsApe=null;}};
    // Read-only diagnostic values for acceptance tests, not save data.
    const api=Object.freeze({version:'0.4',snapshot:()=>active()?{...active()}:null, rules:Object.freeze({even,damage,state,begin,actorDamage,enemyDamage,finishEnemy,foot,end})});
    // BattleManager is shared by both plugins even when NW.js globals differ.
    BattleManager._mgsBattleCoreApi=api;
    globalThis.MGSBattleCore=api;
    if(typeof window!=='undefined')window.MGSBattleCore=api;
    console.info('[MGS_BattleCore] v0.4 ready');
})();

// P3: 拷問部屋。V08の大猿処理とは独立した戦闘別モジュール。
(() => {
'use strict';
const P=['S','M','K'], E=['A','B','C'], ACT={S:1,M:5,K:4};
const skill={attack:1,guard:2,heal:3,double:11,foot:12,shield:13,pierce:21,counter:22,cover:23,smash:31,break:32,brace:33,cut:51,lick:52,floor:53,suck:54,sweep:55,bandage:1,ration:3};
const known={S:[1,2,3,11,12,13],M:[1,2,3,21,22,23],K:[1,2,3,31,32,33]};
const names={A:'拷問官長',B:'拷問官Ａ',C:'拷問官Ｂ'};
const stats={S:[110,28,24,17,26],M:[145,30,33,22,21],K:[190,18,44,31,10],A:[450,0,34,26,14],B:[550,0,32,23,17],C:[500,0,29,26,12]};
const growth={S:[10,3,3,2,3],M:[15,8,4,3,2],K:[20,6,5,4,1]}; // Lv3の候補値（装備の正式割当は後工程）
const on=()=>BattleManager._mgsTorture||null;
const lab=()=>Utils.isOptionValid('test')&&$gameMap?.mapId()===7;
const main=()=>typeof $gameMap!=='undefined'&&$gameMap?.mapId()===145;
const key=b=>!b?null:b.isActor()?P.find(k=>ACT[k]===b.actorId()):E[b.index()];
const unit=k=>P.includes(k)?$gameActors.actor(ACT[k]):$gameTroop.members()[E.indexOf(k)];
const alive=ks=>ks.filter(k=>unit(k)?.isAlive());
const tags=k=>on().tags[k];
const even=n=>BattleManager._mgsBattleCoreApi.rules.even(n);
// V12: presentation state is separate from combat tags and snapshots.
const pendingResults=new WeakMap();
const shownBleed=new WeakMap();
const params=PluginManager.parameters('MGS_BattleCore');
const frames=(k,d)=>{const n=Number(params[k]);return params[k]!=null&&params[k]!==''&&Number.isFinite(n)?Math.max(1,Math.min(600,Math.floor(n))):d;};
const previewFrames=frames('TorturePreviewFrames',180),resultFrames=MGSBattleMessageTiming.result;
const text=(t,mainText=t)=>{const s=on();if(!s?.main){BattleManager._logWindow?.push('addText',t);return;}if(!mainText)return;let q=pendingResults.get(s);if(!q){q=[];pendingResults.set(s,q);}const msg=mainText.replace(/[！。]+$/u,'');if(!q.includes(msg))q.push(msg);};
function queueStatus(){const s=on(),l=BattleManager._logWindow;if(!s?.main||!l)return;const values=P.map(k=>[unit(k),unit(k).isAlive()&&(tags(k).bleed||0)>0]);l.push('mgsTortureShowBleed',values);}
function flushResults(){const s=on(),l=BattleManager._logWindow;if(!s?.main||!l)return;const q=pendingResults.get(s)||[];pendingResults.delete(s);if(!q.length)return;l.push('mgsPrisonWaitAnimation');l.push('waitForMovement');for(let i=0;i<q.length;i+=2)l.push('mgsTortureShowResults',q.slice(i,i+2));l.push('clear');}
if(typeof Window_BattleLog!=='undefined'){
 const lp=Window_BattleLog.prototype;
 lp.mgsTortureShowResults=function(lines){this.clear();this._lines=lines.slice(0,2);this.refresh();this._waitCount=resultFrames;};
 lp.mgsTortureShowBleed=function(values){for(const [b,v] of values)shownBleed.set(b,v);};
}

const label=k=>P.includes(k)?unit(k).name():names[k];
const lose=(k,n)=>{const b=unit(k),v=Math.min(b.hp,Math.max(0,even(n)));if(v)b.gainHp(-v);return v;};
const heal=(k,n)=>{const b=unit(k);if(b.isAlive())b.gainHp(Math.min(n,b.mhp-b.hp));};
function dmg(a,d,p=1,ignore=0){const s=on(),ta=tags(a),td=tags(d);let df=unit(d).def+(d==='C'&&td.break>0?0:(td.dfplus||0));df*=1-(td.break>0?(td.breakRate||.25):0);return Math.max(1,even(Math.max(1,2*(unit(a).atk+(ta.atkplus||0))-df*(1-ignore))*p*(.95+.10*Math.random())));}
function hite(a,d,p=1,ignore=0){if(!unit(d)?.isAlive())return 0;const n=lose(d,MGSBattleDifficulty.outgoing(18,dmg(a,d,p,ignore)));on().damage[d]=(on().damage[d]||0)+n;return n;}
// V19: Sweep presentation only; damage/cover/counter calculations stay in hitp.
let sweepHits=null;
function collectSweepHit(k,n){if(sweepHits&&n>0)sweepHits.set(k,(sweepHits.get(k)||0)+n);}
function hitp(a,d){const s=on();if(!unit(d)?.isAlive())return;let n=even(dmg(a,d,a==='A'?.24:.5)*(s.guard[d]??1));const c=s.counter[d];if(c)n=even(n*.62);n=MGSBattleDifficulty.incoming(18,n,false,a==='A');let q=0;if(s.cover===d&&d!=='M'&&unit('M').isAlive()){const part=even(n*MGSBattleSkillGrowth.value(unit('M'),23,.45));q=lose('M',part);n-=part;if(q){tags('M').bleed=3;text(`${label('M')}が${q}ダメージを肩代わりした！`,`${label('M')}がダメージを肩代わりした`);if(sweepHits)collectSweepHit('M',q);else MGSVisualHp.secondary(unit('M'),q);}}
const v=lose(d,n);if(sweepHits)collectSweepHit(d,v);if(v)tags(d).bleed=3;const cut=a==='A'?even((v+q)*.5):0;s.blade+=cut;s.blood+=v+q-cut;
if(c&&unit(d).isAlive()&&unit(a).isAlive()){if(!sweepHits)MGSVisualHp.primary(unit(a),unit(d));const r=hite(d,a,c);if(s.main)BattleManager._logWindow?.push('mgsV26ActionName','反撃');else text(`${label(d)}の反撃！ ${label(a)}に${r}ダメージ！`);MGSVisualHp.animation(unit(d),[unit(a)],-1);MGSVisualHp.secondary(unit(a),r);}}
function begin(){const s=on();s.turn++;s.ended=false;s.guard={};s.counter={};s.cover=null;s.skip={};s.damage={};s.plan={};s.commands=null;s.regenEvent=null;s.feedEvent=null;const ps=alive(P);if(!ps.length)return;E.forEach((k,i)=>{const t=tags(k);delete t.interruptible;if(!unit(k).isAlive())return;let m;if(k==='A')m=s.turn%3===2?'cut':s.turn%3===0&&s.blade>0?'lick':'windup';else{const c=(s.turn+(k==='B'?0:1))%3;m=c===1?'cut':c===0&&ps.some(p=>tags(p).bleed>0)?'suck':s.blood>0?'floor':'cut';}const plan={mode:m};if(m==='floor'||m==='lick')t.interruptible=true;if(m==='suck')plan.target=ps.filter(p=>tags(p).bleed>0).sort((a,b)=>unit(b).hp/unit(b).mhp-unit(a).hp/unit(a).mhp)[0];if(m==='cut'){if(k==='A')plan.targets=ps.slice();else plan.target=ps[(s.turn-1+i)%ps.length];}s.plan[k]=plan;});}
function feed(k,m,d){const s=on(),t=tags(k),interrupted=(s.damage[k]||0)>0;if(m==='lick'){const n=even(Math.min(s.blade,90)*(interrupted?.05:1));s.blade-=n;const gain=Math.floor(n*.85);s.regenBase+=gain;s.feedEvent={intake:n,interrupted,gain,base:s.regenBase};MGSTortureEffects.feed(unit(k),m,null,n,gain,'regen');text(`${label(k)}は鎌の血をなめた。`,n===0?`${label(k)}は血を吸えなかった`:null);if(gain>0)text(`${label(k)}の再生力が増した！`);return;}let n=0,full=false;if(m==='suck'){if(unit(d)?.isAlive()&&tags(d).bleed>0)n=lose(d,35+20*Math.min(1,t.feeds||0));full=n>0;}else{n=even(Math.min(s.blood,90)*(interrupted?.05:1));s.blood-=n;full=n>0&&!interrupted;}const stat=k==='B'?'atkplus':'dfplus',f=t.feeds||0,g=Math.floor(n*(k==='B'?.5+1.8*f:.8+1*f));t[stat]=(t[stat]||0)+g;if(full)t.feeds=f+1;MGSTortureEffects.feed(unit(k),m,m==='suck'?unit(d):null,n,g,k==='B'?'atk':'def');text(n?`${label(k)}は血を吸い、${k==='B'?'力':'身体の硬さ'}を増した！`:`${label(k)}は血を吸えなかった。`,g>0?(k==='B'?`${label(k)}の力が増した`:`${label(k)}の身体が硬化した`):n===0?`${label(k)}は血を吸えなかった`:null);}
// Independent per-battle PRNG: no regeneration draw consumes the damage RNG.
function regenDraw(s){let x=s.regenRng>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;s.regenRng=x>>>0;return s.regenRng/4294967296;}
function finish(){const s=on();if(!s||!s.turn||s.ended)return;s.ended=true;
// V52: decisive victory is not a new turn-end tick. Never apply post-victory bleeding.
if(!alive(E).length){flushResults();return;}
for(const k of alive(P)){const t=tags(k);if(t.bleed>0){const n=lose(k,Math.max(3,even(unit(k).mhp*.045)));t.bleed--;s.blood+=n;text(`${label(k)}は出血で${n}ダメージ。`,null);MGSVisualHp.secondary(unit(k),n);}if(t.brace>0&&!--t.brace)delete t.dfplus;}for(const k of alive(E))if(tags(k).break>0)tags(k).break--;if(unit('A').isAlive()&&alive(P).length&&s.regenBase>0){const rolled=Math.max(1,even(s.regenBase*(.96+.08*regenDraw(s))));const b=unit('A'),before=b.hp;heal('A',rolled);const actual=b.hp-before;s.regenEvent={base:s.regenBase,rolled,actual,hp_before:before,hp_after:b.hp};if(actual>0){MGSTortureEffects.regen(b);MGSRecoveryVisual.queue(b,actual);text(`${label('A')}は再生によりHPが${actual}回復した！`,`${label('A')}の傷が再生した`);}}queueStatus();flushResults();}
const init=BattleManager.initMembers;BattleManager.initMembers=function(){init.apply(this,arguments);this._mgsTorture=null;};
const setup=BattleManager.setup;BattleManager.setup=function(id){setup.apply(this,arguments);if(id!==18||(!lab()&&!main()))return;const a=$gameParty.battleMembers().map(key);const e=$gameTroop.members().map(x=>x.enemyId());if(a.length!==3||!P.every(k=>a.includes(k))||e.join()!=='15,16,16')return;this._mgsTorture={...(main()?{main:true}:{}),turn:0,ended:true,tags:Object.fromEntries([...P,...E].map(k=>[k,{}])),plan:{},blood:0,blade:0,regenBase:0,regenRng:(Math.floor(Math.random()*4294967296)>>>0)||0x6d2b79f5,regenEvent:null,feedEvent:null,guard:{},counter:{},skip:{},damage:{},cover:null,rewarded:false};for(const k of P){unit(k).changeLevel(2,false);unit(k).recoverAll();shownBleed.delete(unit(k));}for(const k of E)unit(k).recoverAll();this._preemptive=false;this._surprise=false;};
// V09: 検証室は従来の固定値。本編の味方は実際の職業・装備、敵はV11の個体別能力値。
const param=Game_BattlerBase.prototype.param;Game_BattlerBase.prototype.param=function(i){if(on()&&stats[key(this)]&&[0,1,2,3,6].includes(i)){const k=key(this),j=[0,1,2,3,6].indexOf(i);if(on().main&&P.includes(k))return param.apply(this,arguments);return stats[k][j]+(P.includes(k)?Math.max(0,this.level-2)*growth[k][j]:0);}return param.apply(this,arguments);};
const ename=Game_Enemy.prototype.name;Game_Enemy.prototype.name=function(){return on()&&E.includes(key(this))?names[key(this)]:ename.apply(this,arguments);};
const input=BattleManager.startInput;BattleManager.startInput=function(){if(on())begin();return input.apply(this,arguments);};
const make=Game_Enemy.prototype.makeActions;Game_Enemy.prototype.makeActions=function(){if(!on())return make.apply(this,arguments);Game_Battler.prototype.makeActions.call(this);const p=on().plan[key(this)];if(p&&p.mode!=='windup'&&this.canMove()){const a=new Game_Action(this);a.setSkill(key(this)==='A'&&p.mode==='cut'?skill.sweep:skill[p.mode]);a.setTarget(p.target?unit(p.target).index():this.index());this._actions=[a];}this.setActionState('waiting');};
const sk=Game_Actor.prototype.skills;Game_Actor.prototype.skills=function(){return on()&&known[key(this)]?known[key(this)].filter(i=>i>2).map(i=>$dataSkills[i]):sk.apply(this,arguments);};
const types=Game_Actor.prototype.skillTypes;Game_Actor.prototype.skillTypes=function(){return on()&&known[key(this)]?[2]:types.apply(this,arguments);};
const valid=Game_BattlerBase.prototype.meetsSkillConditions;Game_BattlerBase.prototype.meetsSkillConditions=function(i){if(on()){const k=key(this);return !!i&&(known[k]?.includes(i.id)||E.includes(k)&&[51,52,53,54,55].includes(i.id))&&this.meetsUsableItemConditions(i)&&this.canPaySkillCost(i);}if([21,22,23,31,32,33,51,52,53,54,55].includes(i.id))return false;return valid.apply(this,arguments);};
const items=Game_BattlerBase.prototype.meetsItemConditions;Game_BattlerBase.prototype.meetsItemConditions=function(i){if(on())return P.includes(key(this))&&!!i&&MGSRecoveryItems.valid(i.id)&&this.meetsUsableItemConditions(i)&&$gameParty.hasItem(i);return items.apply(this,arguments);};
function priority(a){if(a.isEnemy())return 3;const i=a.currentAction()?.item();if(!i)return 4;if(DataManager.isItem(i)||i.id===3)return 1;if([2,13,22,23,33].includes(i.id))return 0;return 2;}
const orders=BattleManager.makeActionOrders;BattleManager.makeActionOrders=function(){if(!on())return orders.apply(this,arguments);this._actionBattlers=[...$gameParty.battleMembers(),...$gameTroop.members()].sort((a,b)=>priority(a)-priority(b)||(a.isEnemy()&&b.isEnemy()?b.index()-a.index():b.agi-a.agi||key(a).localeCompare(key(b))));};
const turn=BattleManager.processTurn;BattleManager.processTurn=function(){if(on()&&this._subject?.isEnemy()&&on().skip[key(this._subject)])this._subject.clearActions();return turn.apply(this,arguments);};
const target=Game_Action.prototype.targetsForAlive;Game_Action.prototype.targetsForAlive=function(u){if(on()&&this.subject().isEnemy()&&[51,54].includes(this.item()?.id)){const p=on().plan[key(this.subject())];if(p.mode==='suck')return [unit(p.target)];const live=alive(P);return [unit(unit(p.target).isAlive()?p.target:live[(on().turn-1)%live.length])].filter(Boolean);}return target.apply(this,arguments);};
const apply=Game_Action.prototype.apply;Game_Action.prototype.apply=function(b){if(!on())return apply.apply(this,arguments);const s=on(),a=key(this.subject()),d=key(b),i=this.item(),id=i.id;this.subject().clearResult();b.clearResult();if(!unit(a).isAlive()||!b.isAlive())return;const r=b.result();r.used=true;r.success=true;r.physical=this.isPhysical();if(E.includes(a)){const p=s.plan[a];if(s.skip[a])return;if(p.mode==='cut')hitp(a,d);else feed(a,p.mode,p.target);}
else if(DataManager.isItem(i)){const v=MGSRecoveryItems.spec(id);if(v?.hp){heal(d,v.hp);delete tags(d).bleed;}else if(v?.mp)b.gainMp(Math.min(v.mp,b.mmp-b.mp));}
else if(id===2||id===13)s.guard[a]=id===2?.5:MGSBattleSkillGrowth.value(unit(a),13,.32);
else if(id===22)s.counter[a]=MGSBattleSkillGrowth.value(unit(a),22,.95);
else if(id===23){if(d!==a)s.cover=d;else s.guard[a]=.5;}
else if(id===33){tags(a).dfplus=even(unit(a).def*MGSBattleSkillGrowth.value(unit(a),33,.30));tags(a).brace=3;}
else if(id===3){heal(d,49);delete tags(d).bleed;}
else{const p=MGSBattleSkillGrowth.power(unit(a),id,{11:.68,12:.52,21:1.08,31:1.55,32:.85}[id]??1);hite(a,d,p,id===21?MGSBattleSkillGrowth.value(unit(a),21,.35):0);if(id===12&&tags(d).interruptible){s.skip[d]=true;text(`${label(d)}の体勢が崩れた！`,`${label(d)}は体勢を崩した`);}else if(id===12&&s.main)text('',`${label(d)}の体勢は崩れなかった`);if(id===32){tags(d).break=3;tags(d).breakRate=MGSBattleSkillGrowth.value(unit(a),32,.25);text(`${label(d)}の防御が崩れた！`);}}this.updateLastTarget(b);};
const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){if(!on())return invoke.apply(this,arguments);
 const l=this._logWindow,act=this._action;
 // Native updateAction has already shifted the first target. Consume the rest
 // in the same order, once, keeping the original Game_Action.apply path.
 if(on().main&&key(a)==='A'&&act?.item()?.id===skill.sweep&&Array.isArray(this._targets)&&Array.isArray(l?._methods)&&l._spriteset?.findTargetSprite&&$gameParty.inBattle()){
  const first=l._methods.length,hits=new Map();sweepHits=hits;
  try{let target=b;while(target){act.apply(target);a.setLastTarget(target);target=this._targets.shift();}}finally{sweepHits=null;}
  // Counters are calculated in their old order, but shown after the shared impact.
  // Move the entire HP-timeline-aware group (including its animation wait) ahead
  // of the queued counter effects. One entry per actor also combines cover damage.
  const entries=P.filter(k=>hits.has(k)).map(k=>[unit(k),hits.get(k)]);
  if(entries.length){
   const after=l._methods.length;
   l.push('mgsV19SweepDamage',entries);
   const group=l._methods.splice(after);
   l._methods.splice(first,0,...group);
   for(const [actor] of entries)if(actor.isDead()){
    const state=$dataStates[actor.deathStateId()];if(state?.message1)text(state.message1.format(actor.name()));
   }
  }
  queueStatus();return;
 }
 l.push('pushBaseLine');act.apply(b);l.displayActionResults(a,b);a.setLastTarget(b);l.push('popBaseLine');queueStatus();};
const actionEnd=BattleManager.endAction;BattleManager.endAction=function(){const out=actionEnd.apply(this,arguments);flushResults();return out;};
const end=BattleManager.endTurn;BattleManager.endTurn=function(){if(on())finish();return end.apply(this,arguments);};
const check=BattleManager.checkBattleEnd;BattleManager.checkBattleEnd=function(){if(on()&&this._phase&&($gameParty.isAllDead()||$gameTroop.isAllDead()))finish();return check.apply(this,arguments);};
const regen=Game_Battler.prototype.regenerateAll;Game_Battler.prototype.regenerateAll=function(){if(!on())return regen.apply(this,arguments);};
const reward=BattleManager.gainRewards;BattleManager.gainRewards=function(){if(!on())return reward.apply(this,arguments);const s=on();if(!s.rewarded){s.rewarded=true;for(const k of P){s.tags[k]={};shownBleed.delete(unit(k));unit(k).changeLevel(3,false);unit(k).recoverAll();}}};
const create=Scene_Battle.prototype.createAllWindows;Scene_Battle.prototype.createAllWindows=function(){create.apply(this,arguments);if(on()){const w=new Window_Base(new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(on().main?2:4,false)));w.hide();this.addWindow(w);this._mgsTorturePreview=w;}};
const vis=Scene_Battle.prototype.updateVisibility;Scene_Battle.prototype.updateVisibility=function(){vis.apply(this,arguments);const w=this._mgsTorturePreview,s=on();if(!w)return;if(!s||!BattleManager.isInputting()||$gameMessage.isBusy()){w.hide();return;}if(MGSBattlePreviewCovered(this)){w.hide();return;}w.y=0;if(s.main){
 if(BattleManager._logWindow?.isBusy()){w.hide();return;}
 const lines=alive(E).map(k=>{const p=s.plan[k],n=label(k);if(!p)return '';switch(p.mode){case 'windup':return s.turn%3===1?`${n}は大鎌を振りかぶった`:`${n}はじっとしている`;case 'cut':return k==='A'?`${n}は大鎌を構えている`:`${n}は${label(p.target)}を睨んでいる`;case 'lick':return `${n}は鎌を口に近づけている`;case 'floor':return `${n}は床の血に顔を近づけている`;case 'suck':return p.target?`${n}は${label(p.target)}の傷口を見つめている`:`${n}は血を求めている`;default:return '';}}).filter(Boolean);
 if(!lines.length){w.hide();return;}
 const hash=s.turn+'|'+lines.join('|');if(w._mgsV12Key!==hash){w._mgsV12Key=hash;w._mgsV12Tick=0;w._mgsV12Page=-1;}
 const pages=Math.ceil(lines.length/2),page=pages>1?Math.floor(w._mgsV12Tick/previewFrames)%pages:0;
 if(w._mgsV12Page!==page){w._mgsV12Page=page;w.contents.clear();w.resetFontSettings();lines.slice(page*2,page*2+2).forEach((l,i)=>w.drawText(l,0,i*w.lineHeight(),w.innerWidth));}
 if(pages>1)w._mgsV12Tick=(w._mgsV12Tick+1)%(pages*previewFrames);w.show();return;
}const debug=!s.main&&(typeof MGSBattleLab==='undefined'||MGSBattleLab.isDebug());const lines=[`${debug?'床の血 '+s.blood+'　鎌の血 '+s.blade+'　':''}出血：${alive(P).filter(k=>tags(k).bleed>0).map(k=>label(k)).join('・')||'なし'}`,...alive(E).map(k=>{const p=s.plan[k],t=tags(k);return `${label(k)}：${p?.mode==='windup'?(s.turn%3===1?'大鎌を振りかぶる':'鎌に血がなく待機'):p?.mode==='cut'?(k==='A'?'全体斬撃の構え':label(p.target)+'に斬撃の構え'):p?.mode==='suck'?label(p.target)+'の傷を狙う':p?.mode==='lick'?'鎌を口に近づける':'床の血に顔を近づける'}${k==='A'&&s.regenBase?' / 再生'+(debug?' +'+s.regenBase:''):''}${t.atkplus?' / 力増大'+(debug?' +'+t.atkplus:''):''}${t.dfplus?' / 硬化'+(debug?' +'+t.dfplus:'')+(t.break>0?'（解除中）':''):''}`;})];const hash=lines.join('|');if(w._key!==hash){w._key=hash;w.contents.clear();w.resetFontSettings();lines.forEach((l,i)=>w.drawText(l,0,i*w.lineHeight(),w.innerWidth));}w.show();};
// V13: Use the existing lower battle-status portrait icon slot (IconSet index 12).
// Bleed remains a presentation-only tag; no state/trait changes.
const bleedIconIndex=12;
const showBleedIcon=b=>!!(on()?.main&&!on().rewarded&&b?.isActor()&&P.includes(key(b))&&shownBleed.get(b)&&MGSVisualHp.value(b)>0);
const allIcons=Game_BattlerBase.prototype.allIcons;
Game_BattlerBase.prototype.allIcons=function(){const icons=allIcons.apply(this,arguments);return showBleedIcon(this)&&!icons.includes(bleedIconIndex)?icons.concat(bleedIconIndex):icons;};
if(typeof Sprite_StateIcon!=='undefined'){
 const update=Sprite_StateIcon.prototype.update;
 Sprite_StateIcon.prototype.update=function(){const out=update.apply(this,arguments),b=this._battler,show=showBleedIcon(b);
  if(show!==!!this._mgsV13BleedVisible||show&&this._mgsV13BleedBattler!==b){this._mgsV13BleedVisible=show;this._mgsV13BleedBattler=show?b:null;this.updateIcon();if(show)this._iconIndex=bleedIconIndex;this.updateFrame();this._animationCount=0;}
  return out;
 };
}
if(typeof Window_BattleActor!=='undefined'){
 const enabled=Window_BattleActor.prototype.isCurrentItemEnabled;
 Window_BattleActor.prototype.isCurrentItemEnabled=function(){if(on()){const a=BattleManager.inputtingAction(),t=this.actor(this.index());if(!t?.isAlive()||a?.item()?.id===23&&t===a.subject())return false;}return enabled.apply(this,arguments);};
}
const gauges=Window_BattleStatus.prototype.placeBasicGauges;Window_BattleStatus.prototype.placeBasicGauges=function(a,x,y){if(!on())return gauges.apply(this,arguments);this.placeGauge(a,'hp',x,y);this.placeGauge(a,'mp',x,y+this.gaugeLineHeight());};
const term=Scene_Battle.prototype.terminate;Scene_Battle.prototype.terminate=function(){try{return term.apply(this,arguments);}finally{BattleManager._mgsTorture=null;}};
function snapshot(){if(!on())return null;const s=on();return JSON.parse(JSON.stringify({...s,party:Object.fromEntries(P.map(k=>[k,{hp:unit(k).hp,mp:unit(k).mp,maxHp:unit(k).mhp,maxMp:unit(k).mmp,atk:unit(k).atk,def:unit(k).def,level:unit(k).level}])),enemies:Object.fromEntries(E.map(k=>[k,{hp:unit(k).hp,maxHp:unit(k).mhp,atk:unit(k).atk,def:unit(k).def}]))}));}
function choose(mode,miss=false){const s=on(),ps=alive(P),es=alive(E),order=mode==='alt'||mode==='alt_miss'?'BCA':mode==='a_first'?'ABC':mode==='a_first_alt'||mode==='a_first_alt_miss'?'ACB':'CBA',main=[...order].find(k=>es.includes(k)),cmd={};if(!main)return cmd;const rate=k=>unit(k).hp/unit(k).mhp;const attack=(k,t,save)=>{const id={S:11,M:21,K:31}[k];return [unit(k).mp>=({S:3,M:3,K:4}[k]+save)?id:1,t];};if(mode==='blind'){const w=ps.slice().sort((a,b)=>rate(a)-rate(b))[0];if(rate(w)<.55){const h=ps.filter(k=>unit(k).mp>=4).sort((a,b)=>unit(b).mp-unit(a).mp)[0];if(h)cmd[h]=[3,w];}for(const k of ps)if(!cmd[k])cmd[k]=attack(k,main,0);return cmd;}
const direct=Object.values(s.plan).filter(p=>p.mode==='suck').map(p=>p.target),inc={S:0,M:0,K:0};for(const k of es){const p=s.plan[k];if(p.mode==='cut')for(const d of k==='A'?ps:[p.target])inc[d]+=Math.max(1,2*(unit(k).atk+(tags(k).atkplus||0))-unit(d).def)*(k==='A'?.24:.5);}
for(const k of ps.slice().sort((a,b)=>rate(a)-rate(b))){if(direct.includes(k)||unit(k).hp-inc[k]<.32*unit(k).mhp||rate(k)<.48){const cand=ps.filter(p=>!cmd[p]&&unit(p).mp>=4).sort((a,b)=>Number(b!=='K')-Number(a!=='K')||Number(b!=='S')-Number(a!=='S')||unit(b).mp-unit(a).mp);if(cand.length)cmd[cand[0]]=[3,k];else if(inc[k]>0&&!cmd[k])cmd[k]=[2,k];}}
for(const k of ['B','C','A']){if(k===main||!['floor','lick'].includes(s.plan[k]?.mode))continue;const c=ps.filter(p=>!cmd[p]).sort((a,b)=>unit(a).atk-unit(b).atk);if(c.length<2)break;cmd[c[0]]=[c[0]==='S'&&unit('S').mp>=7&&k!=='A'?12:1,k];}
for(const k of ps){if(cmd[k])continue;cmd[k]=k==='K'&&unit(k).mp>=7&&!tags(main).break&&unit(main).hp>100?[32,main]:attack(k,main,k==='K'?4:8);}
if(unit('C').isAlive()&&(tags('C').dfplus||0)>=20&&unit('K').isAlive()&&cmd.K){const [id,t]=cmd.K;if(t==='B'&&[31,32].includes(id)&&unit('K').mp<11)cmd.K=[1,'B'];if(t==='C'&&[1,31,32].includes(id)&&!tags('C').break&&unit('K').mp>=3)cmd.K=[32,'C'];}
if(['smart_miss','alt_miss','a_first_alt_miss'].includes(mode)&&!miss&&s.turn>=2){for(const k of Object.keys(cmd)){if([2,3,12,13,22,23].includes(cmd[k][0])){cmd[k]=[1,es[0]];s.missed=true;break;}}}return cmd;}
BattleManager._mgsTortureApi=Object.freeze({version:'V11',snapshot,choose,skill,actorKey:key,unit,active:on});
})();

// V13: queued HP recovery presentation, shared by the lab enemy regeneration paths.
const MGSRecoveryVisual=(()=>{
    if(typeof Window_BattleLog!=="undefined"){
        Window_BattleLog.prototype.mgsEnemyRecovery=function(b,amount){
            if(!b||amount<=0)return;
            b.clearResult();const r=b.result();r.used=true;r.success=true;r.hpAffected=true;r.hpDamage=-amount;
            this.popupDamage(b);this.performRecovery(b);this.wait();
        };
    }
    return Object.freeze({queue(b,amount){if(amount>0)BattleManager._logWindow?.push('mgsEnemyRecovery',b,amount);}});
})();
// V15: Graveyard lab module. Every-turn regeneration with variance; V14 combat otherwise retained.
(()=>{
'use strict';
const P=['S','M','K'], E=['atk1','atk2','def1','def2','hp','regen','extra','status'], ACT={S:1,M:5,K:4};
const traits={atk1:'攻撃力',atk2:'攻撃力',def1:'防御力',def2:'防御力',hp:'生命力',regen:'再生',extra:'追加行動',status:'出血'};
const stats={S:[120,31,27,19,29],M:[160,38,37,25,23],K:[210,24,49,35,11]};
const next={S:[130,35,30,21,32],M:[175,43,41,28,25],K:[230,27,54,39,12]};
const known={S:[1,2,3,11,12,13],M:[1,2,3,21,22,23],K:[1,2,3,31,32,33]};
const on=()=>BattleManager._mgsGrave||null;
const lab=()=>Utils.isOptionValid('test')&&$gameMap?.mapId()===7;
const main=()=>typeof $gameMap!=='undefined'&&$gameMap?.mapId()===147;
const key=b=>!b?null:b.isActor()?P.find(k=>ACT[k]===b.actorId()):on()?.host===b.index()&&on()?.phase===2?'fusion':E[b.index()];
const unit=k=>P.includes(k)?$gameActors.actor(ACT[k]):$gameTroop.members()[k==='fusion'?on()?.host:E.indexOf(k)];
const alive=ks=>ks.filter(k=>unit(k)?.isAlive());
const es=()=>alive(on().phase===1?E:['fusion']);
const tags=k=>on().tags[k];
const even=n=>BattleManager._mgsBattleCoreApi.rules.even(n);
// V22: main graveyard display state, separate from the lab/combat state.
const results=new WeakMap(),shownBleed=new WeakMap();
const text=(t,mainText=t)=>{const s=on();if(!s?.main){BattleManager._logWindow?.push('addText',t);return;}if(!mainText)return;let q=results.get(s);if(!q){q=[];results.set(s,q);}const msg=mainText.replace(/[！。]+$/u,'');if(!q.includes(msg))q.push(msg);};
function flushResults(){const s=on(),l=BattleManager._logWindow;if(!s?.main||!l)return;const q=results.get(s)||[];results.delete(s);if(!q.length)return;l.push('mgsPrisonWaitAnimation');l.push('waitForMovement');for(let i=0;i<q.length;i+=2)l.push('mgsGraveV22Narration',q.slice(i,i+2));l.push('clear');}
function queueStatus(){const s=on(),l=BattleManager._logWindow;if(!s?.main||!l)return;l.push('mgsGraveV22Bleed',P.map(k=>[unit(k),unit(k).isAlive()&&(tags(k).bleed||0)>0]));}
function fusionText(t,mainText){if(on().main)BattleManager._logWindow?.push('mgsGraveV22FusionText',mainText);else text(t);}
if(typeof Window_BattleLog!=='undefined'){
 const lp=Window_BattleLog.prototype;
 lp.mgsGraveV22Narration=function(lines){this._lines=lines.slice(0,2);this.refresh();this._waitCount=MGSBattleMessageTiming.result;};
 lp.mgsGraveV22FusionText=function(line){this._lines=[line];this.refresh();this._waitCount=MGSBattleMessageTiming.fusion;};
 lp.mgsGraveV22Bleed=function(values){for(const [b,v] of values)shownBleed.set(b,v);};
}
const label=k=>P.includes(k)?unit(k).name():k==='fusion'?($dataEnemies[30]?.name||'救われぬ者たち'):ename.call(unit(k));
const rate=k=>unit(k).hp/unit(k).mhp;
const weak=()=>alive(P).sort((a,b)=>rate(a)-rate(b))[0];
const lose=(k,n)=>{const b=unit(k),v=Math.min(b.hp,Math.max(0,even(n)));if(v)b.gainHp(-v);return v;};
const heal=(k,n)=>{const b=unit(k);if(!b.isAlive())return 0;const v=Math.min(n,b.mhp-b.hp);if(v>0)b.gainHp(v);return v;};
const normalPower=()=>[.25,.30,.47][on().fused.filter(k=>k.startsWith('atk')).length];
const heavyPower=()=>1.65;
const randomParty=()=>{const ps=alive(P);return ps[Math.floor(Math.random()*ps.length)];};
const healTarget=()=>es().filter(k=>unit(k).hp<unit(k).mhp).sort((a,b)=>rate(a)-rate(b))[0]||'regen';
const preSkill=k=>{const t=on().pt;if(k==='status')return 70;if(t===1){if(k.startsWith('atk'))return 65;if(k.startsWith('def'))return 66;if(k==='hp')return 67;if(k==='regen')return 68;if(k==='extra')return 69;}if(k==='regen'&&t===3)return 68;return 61;};
function fusionStats(keys){return [700+65*keys.length+130*Number(keys.includes('hp')),0,38+6*keys.filter(k=>k.startsWith('atk')).length,24+7*keys.filter(k=>k.startsWith('def')).length,15];}
function dmg(a,d,p=1,ignore=0){const t=tags(d);const df=(unit(d).def+(t.dfplus||0))*(1-(t.break>0?(t.breakRate||.25):0));return Math.max(1,even(Math.max(1,2*unit(a).atk-df*(1-ignore))*p*(.95+Math.random()*.10)));}
function hite(a,d,p=1,ignore=0){if(unit(d)?.isAlive())return lose(d,MGSBattleDifficulty.outgoing(19,dmg(a,d,p,ignore)));return 0;}
function hitp(a,d,p,bleed=false,follow=false){const s=on();if(!unit(a)?.isAlive()||!unit(d)?.isAlive())return;let n=even(dmg(a,d,p)*(s.guard[d]??1));const c=s.counter[d];if(c)n=even(n*.62);n=MGSBattleDifficulty.incoming(19,n);if(s.cover===d&&d!=='M'&&unit('M').isAlive()){const part=even(n*MGSBattleSkillGrowth.value(unit('M'),23,.45)),q=lose('M',part);n-=part;if(q&&bleed)tags('M').bleed=3;if(q){text(`${label('M')}が${q}ダメージを肩代わりした！`,`${label('M')}がダメージを肩代わりした`);MGSVisualHp.secondary(unit('M'),q);}}const v=lose(d,n);if(v&&bleed)tags(d).bleed=3;if(follow)MGSVisualHp.secondary(unit(d),v);if(c&&unit(d).isAlive()&&unit(a).isAlive()){if(!follow)MGSVisualHp.primary(unit(a),unit(d));const r=hite(d,a,c);if(s.main)BattleManager._logWindow?.push('mgsV26ActionName','反撃');else text(`${label(d)}の反撃！ ${r}ダメージ！`);MGSVisualHp.animation(unit(d),[unit(a)],-1);MGSVisualHp.secondary(unit(a),r);}}
function begin(){const s=on();s.turn++;s.pt++;s.ended=false;s.guard={};s.counter={};s.cover=null;s.enemyOrder=null;s.regenDone=false;s.regenRoll=0;s.regenActual=0;s.plan={};const ps=alive(P);if(!ps.length)return;if(s.phase===1){for(const k of es())s.plan[k]=preSkill(k);return;}const heavy=s.pt%3===2;s.plan={fusion:heavy?'heavy':'normal',target:heavy?weak():null,normalHits:heavy?0:2,extra:s.fused.includes('extra')&&s.pt%2===1,regen:s.fused.includes('regen')};s.hitTargets=[];}
function fuse(){const s=on(),keys=es();if(s.phase!==1||!keys.length||!alive(P).length)return;
 const bs=keys.map(unit),host=bs[0],log=BattleManager._logWindow,visual=typeof Window_BattleLog!=='undefined'&&log instanceof Window_BattleLog&&!!log._spriteset;
 if(visual)for(const b of bs)b._mgsV41FusionHold=true;
 s.fused=keys.slice();s.prekill=8-keys.length;s.host=E.indexOf(keys[0]);s.fusionStats=fusionStats(keys);for(const k of keys.slice(1)){const b=unit(k);b.setHp(0);b.hide();}s.phase=2;s.pt=0;s.tags.fusion={};unit('fusion').recoverAll();
 if(visual){fusionText('生き残った者たちが集まっていく','死者が集まっていく');log.push('mgsV41Gather',bs);log.push('waitForMovement');fusionText('ひとつに','ひとつに');log.push('mgsV41Glow',bs);log.push('mgsV41Reveal',bs,host);log.push('mgsV41Pause',5);log.push('mgsV41Impact');log.push('mgsV41Pause',19);fusionText(`${label('fusion')}が あらわれた！`,`${label('fusion')}があらわれた`);if(s.main)log.push('clear');else log.push('mgsV41Pause',30);}
 else{host._mgsV41FusionImage=true;text(`${label('fusion')}が あらわれた！`,`${label('fusion')}があらわれた`);}
}
function finish(){const s=on();if(!s||!s.turn||s.ended)return;s.ended=true;
// V52: victory takes priority over fusion/end-turn bleeding, not over live phase changes.
if(!es().length){flushResults();return;}
if(s.phase===1&&s.pt>=3)fuse();for(const k of alive(P)){const t=tags(k);if(t.bleed>0){const n=lose(k,Math.max(3,even(unit(k).mhp*.045)));t.bleed--;text(`${label(k)}は出血で${n}ダメージ。`,null);if(s.main)MGSVisualHp.secondary(unit(k),n);}if(t.brace>0&&!--t.brace)delete t.dfplus;}for(const k of es())if(tags(k).break>0)tags(k).break--;queueStatus();flushResults();if(s.main)BattleManager._logWindow?.push('clear');}
const setup=BattleManager.setup;BattleManager.setup=function(id){this._mgsGrave=null;setup.apply(this,arguments);if(id!==19||(!lab()&&!main())||!$dataEnemies[30]?.battlerName)return;const party=$gameParty.battleMembers().map(b=>b.actorId());if((main()?(party.length!==3||!P.every(k=>party.includes(ACT[k]))):party.join()!=='1,5,4')||$gameTroop.members().map(b=>b.enemyId()).join()!=='20,20,18,18,19,19,17,17')return;this._mgsGrave={...(main()?{main:true}:{}),turn:0,pt:0,phase:1,ended:true,host:null,fused:[],prekill:null,tags:Object.fromEntries([...P,...E,'fusion'].map(k=>[k,{}])),plan:{},guard:{},counter:{},cover:null,rewarded:false};for(const k of P){unit(k).changeLevel(3,false);unit(k).recoverAll();shownBleed.delete(unit(k));}for(const k of E)unit(k).recoverAll();this._preemptive=false;this._surprise=false;};
const param=Game_BattlerBase.prototype.param;Game_BattlerBase.prototype.param=function(i){if(on()&&[0,1,2,3,6].includes(i)){const k=key(this);if(on().main&&P.includes(k))return param.apply(this,arguments);const v=P.includes(k)?(this.level>=4?next[k]:stats[k]):k==='fusion'?on().fusionStats:E.includes(k)?[210+(tags(k).preHp||0),0,21+(tags(k).preAtk||0),16+(tags(k).preDef||0),12]:null;if(v)return v[[0,1,2,3,6].indexOf(i)];}return param.apply(this,arguments);};
const ename=Game_Enemy.prototype.name;Game_Enemy.prototype.name=function(){return on()&&key(this)?label(key(this)):ename.apply(this,arguments);};

// V42: unified visual anchor (feet) and glow offset for Map007 troop 19.
const fusionPosition=Object.freeze({x:300,y:410,glowOffsetY:-60});
const fusionName=Game_Enemy.prototype.battlerName,fusionHue=Game_Enemy.prototype.battlerHue;
Game_Enemy.prototype.battlerName=function(){return on()&&this._mgsV41FusionImage&&$dataEnemies[30]?.battlerName?$dataEnemies[30].battlerName:fusionName.apply(this,arguments);};
Game_Enemy.prototype.battlerHue=function(){return on()&&this._mgsV41FusionImage&&$dataEnemies[30]?.battlerName?$dataEnemies[30].battlerHue:fusionHue.apply(this,arguments);};
if(typeof Sprite_Enemy!=='undefined'&&Sprite_Enemy.prototype.setupEffect){
 const effect=Sprite_Enemy.prototype.setupEffect;Sprite_Enemy.prototype.setupEffect=function(){
  if(on()&&this._enemy?._mgsV41FusionHold){if(this._appeared&&this._enemy.isEffectRequested()){this.startEffect(this._enemy.effectType());this._enemy.clearEffect();}return;}
  return effect.apply(this,arguments);
 };
}
if(typeof Window_BattleLog!=='undefined'){
 const lp=Window_BattleLog.prototype;
 lp.mgsV41Gather=function(bs){for(const b of bs){const sp=this._spriteset?.findTargetSprite(b);if(!sp)continue;b.clearEffect();sp._effectType=null;sp._effectDuration=0;sp._appeared=true;sp.revertToNormal();sp.startMove(fusionPosition.x-sp._homeX,fusionPosition.y-sp._homeY,30);}};
 lp.mgsV41Glow=function(bs){
  const field=this._spriteset?._battleField;let light=null;
  if(field&&typeof Bitmap!=='undefined'&&typeof Sprite!=='undefined'){
   const bm=new Bitmap(320,320),ctx=bm.context;
   const grad=ctx.createRadialGradient(160,160,0,160,160,160);
   grad.addColorStop(0,'rgba(255,255,255,1)');grad.addColorStop(.25,'rgba(255,248,221,.95)');grad.addColorStop(.6,'rgba(188,170,241,.55)');grad.addColorStop(1,'rgba(255,255,255,0)');
   ctx.fillStyle=grad;ctx.fillRect(0,0,320,320);bm.baseTexture.update();light=new Sprite(bm);light.anchor.set(.5);light.x=fusionPosition.x;light.y=fusionPosition.y+fusionPosition.glowOffsetY;light.scale.set(.25);light.opacity=0;field.addChild(light);
  }
  this._mgsV41Glow={bs,frame:0,light};this.setWaitMode('mgsV41Glow');
 };
 lp.mgsV41Reveal=function(bs,host){
  // Swap at the white peak; keep the original logical host and its stats.
  $gameScreen.startFlash([255,255,255,255],15);
  for(const b of bs){delete b._mgsV41FusionHold;b.clearEffect();const sp=this._spriteset?.findTargetSprite(b);if(b!==host){if(sp){sp._effectType=null;sp._effectDuration=0;sp._appeared=false;sp.opacity=0;sp.setBlendColor([0,0,0,0]);}continue;}
   b._mgsV41FusionImage=true;if(sp){sp._effectType=null;sp._effectDuration=0;sp._offsetX=sp._targetOffsetX=0;sp._offsetY=sp._targetOffsetY=0;sp._movementDuration=0;sp.setHome(fusionPosition.x,fusionPosition.y);sp.updateBitmap();sp.updateFrame();sp._appeared=true;sp.revertToNormal();}
  }
  AudioManager.playSe({name:'Flash2',volume:80,pitch:110,pan:0});
 };
 lp.mgsV41Pause=function(n){this._mgsV41Frames=n;this.setWaitMode('mgsV41Frames');};
 lp.mgsV41Impact=function(){$gameScreen.startShake(5,5,19);AudioManager.playSe({name:'Explosion2',volume:80,pitch:85,pan:0});};
 const wait=lp.updateWaitMode;lp.updateWaitMode=function(){
  if(this._waitMode==='mgsV41Frames'){if(this._mgsV41Frames-->0)return true;this._waitMode='';return false;}
  if(this._waitMode==='mgsV41Glow'){const st=this._mgsV41Glow;const t=++st.frame;for(const b of st.bs){const sp=this._spriteset?.findTargetSprite(b);if(sp)sp.setBlendColor([255,255,255,Math.round(255*Math.min(1,t/15))]);}if(st.light){const p=Math.min(1,t/22);st.light.opacity=Math.round(255*p);st.light.scale.set(.25+.75*p);}if(t>=15)$gameScreen.startFlash([255,255,255,Math.round(255*Math.min(1,(t-14)/8))],2);if(t<22)return true;if(st.light){const bm=st.light.bitmap;st.light.parent?.removeChild(st.light);st.light.bitmap=null;st.light.destroy();bm.destroy();}this._mgsV41Glow=null;this._waitMode='';return false;}
  return wait.apply(this,arguments);
 };
}

const input=BattleManager.startInput;BattleManager.startInput=function(){if(on())begin();return input.apply(this,arguments);};
const make=Game_Enemy.prototype.makeActions;Game_Enemy.prototype.makeActions=function(){if(!on())return make.apply(this,arguments);Game_Battler.prototype.makeActions.call(this);const s=on(),k=key(this);this._actions=[];if(this.canMove()&&this.isAlive()){const add=(id,t)=>{const a=new Game_Action(this);a.setSkill(id);a.setTarget(t?unit(t).index():0);this._actions.push(a);};if(s.phase===1){add(s.plan[k],null);if(k==='extra'&&tags(k).preExtra)add(61,null);}else if(k==='fusion'){if(s.plan.fusion==='heavy')add(63,s.plan.target);else for(let j=0;j<s.plan.normalHits;j++)add(62,null);if(s.plan.extra)add(64,null);}}this.setActionState('waiting');};
const sk=Game_Actor.prototype.skills;Game_Actor.prototype.skills=function(){return on()&&known[key(this)]?known[key(this)].filter(i=>i>2).map(i=>$dataSkills[i]):sk.apply(this,arguments);};
const types=Game_Actor.prototype.skillTypes;Game_Actor.prototype.skillTypes=function(){return on()&&known[key(this)]?[2]:types.apply(this,arguments);};
const valid=Game_BattlerBase.prototype.meetsSkillConditions;Game_BattlerBase.prototype.meetsSkillConditions=function(i){if(on()){const k=key(this);return !!i&&(known[k]?.includes(i.id)||this.isEnemy()&&[61,62,63,64,65,66,67,68,69,70].includes(i.id))&&this.meetsUsableItemConditions(i)&&this.canPaySkillCost(i);}return valid.apply(this,arguments);};
const items=Game_BattlerBase.prototype.meetsItemConditions;Game_BattlerBase.prototype.meetsItemConditions=function(i){if(on())return P.includes(key(this))&&!!i&&MGSRecoveryItems.valid(i.id)&&this.meetsUsableItemConditions(i)&&$gameParty.hasItem(i);return items.apply(this,arguments);};
function priority(a){if(a.isEnemy())return 3;const i=a.currentAction()?.item();if(!i)return 4;if(DataManager.isItem(i)||i.id===3)return 1;if([2,13,22,23,33].includes(i.id))return 0;return 2;}
const orders=BattleManager.makeActionOrders;BattleManager.makeActionOrders=function(){if(!on())return orders.apply(this,arguments);this._actionBattlers=[...$gameParty.battleMembers(),...$gameTroop.members()].sort((a,b)=>priority(a)-priority(b)||(a.isEnemy()&&b.isEnemy()?a.index()-b.index():b.agi-a.agi||key(a).localeCompare(key(b))));};
const turn=BattleManager.processTurn;BattleManager.processTurn=function(){const s=on(),b=this._subject;if(s&&b){const k=key(b);if(b.isActor()&&tags(k)?.stagger===s.turn){const hadAction=!!b.currentAction();b.clearActions();if(!s.main||hadAction){text(`${label(k)}は体勢を崩して動けない！`,`${label(k)}は体勢を崩して動けない`);flushResults();}}if(b.isEnemy()&&b.isAlive()&&b.currentAction()){if(s.phase===1&&!s.enemyOrder)s.enemyOrder=es();if(s.phase===2&&s.plan.regen&&!s.regenDone){s.regenDone=true;s.regenRoll=even(28*(.96+Math.random()*.08));const n=heal('fusion',s.regenRoll);s.regenActual=n;if(n)MGSGraveEffects.regen(unit('fusion'));MGSRecoveryVisual.queue(unit('fusion'),n);if(n){text(`${label('fusion')}はHPが${n}回復した！`,`${label('fusion')}の傷が再生した`);flushResults();}}}}return turn.apply(this,arguments);};
const target=Game_Action.prototype.targetsForAlive;Game_Action.prototype.targetsForAlive=function(u){const s=on();if(s&&this.subject().isEnemy()){const ps=alive(P),k=key(this.subject()),id=this.item()?.id;if(id===68)return [unit(healTarget())];if(id>=65&&id<=69)return [this.subject()];if(!ps.length)return [];let t;if(id===61||id===70)t=ps[((s.enemyOrder||es()).indexOf(k)+s.turn-1)%ps.length];else {t=id===63?s.plan.target:randomParty();if(!ps.includes(t))t=weak();s.hitTargets.push({id,target:t});}return [unit(t)].filter(Boolean);}return target.apply(this,arguments);};
const apply=Game_Action.prototype.apply;Game_Action.prototype.apply=function(b){const s=on();if(!s)return apply.apply(this,arguments);const a=key(this.subject()),d=key(b),i=this.item(),id=i.id;this.subject().clearResult();b.clearResult();if(!unit(a)?.isAlive()||!b.isAlive())return;const r=b.result();r.used=true;r.success=true;r.physical=this.isPhysical();if(this.subject().isEnemy()){if(id>=65&&id<=69){const t=tags(a);if(id===65)t.preAtk=7;if(id===66)t.preDef=5;if(id===67){t.preHp=20;heal(a,20);}if(id===68){const n=heal(d,25);if(n)text(`${label(d)}の傷が塞がっていく`,`${label(d)}の傷が塞がっていく`);}if(id===69)t.preExtra=true;this.updateLastTarget(b);return;}const heavy=id===63;hitp(a,d,{61:a==='extra'?.38:.56,70:.56,62:normalPower(),63:heavyPower(),64:.50}[id],s.phase===1?a==='status':s.fused.includes('status')&&heavy);if(heavy&&(s.guard[d]??1)>=1){if(b.isAlive()){tags(d).stagger=s.turn+1;text(`${label(d)}の体勢が崩れた！`,`${label(d)}は体勢を崩した`);}const other=alive(P).sort((a,b)=>rate(a)-rate(b)).find(k=>k!==d);if(other){MGSVisualHp.primary(unit(a),b);if(s.main)BattleManager._logWindow?.push('mgsGraveV22Narration',['追撃']);else text(`${label('fusion')}の追撃！`);if(!MGSGraveEffects.follow(unit(other)))MGSVisualHp.animation(unit(a),[unit(other)],this.item().animationId);hitp(a,other,1.45,false,true);}}}
else if(DataManager.isItem(i)){const v=MGSRecoveryItems.spec(id);if(v?.hp){heal(d,v.hp);delete tags(d).bleed;}else if(v?.mp)b.gainMp(Math.min(v.mp,b.mmp-b.mp));}else if(id===2||id===13)s.guard[a]=id===2?.5:MGSBattleSkillGrowth.value(unit(a),13,.32);else if(id===22)s.counter[a]=MGSBattleSkillGrowth.value(unit(a),22,.95);else if(id===23){if(d!==a)s.cover=d;else s.guard[a]=.5;}else if(id===33){tags(a).dfplus=even(unit(a).def*MGSBattleSkillGrowth.value(unit(a),33,.30));tags(a).brace=3;}else if(id===3){heal(d,56);delete tags(d).bleed;}else{hite(a,d,MGSBattleSkillGrowth.power(unit(a),id,{11:.68,12:.52,21:1.08,31:1.55,32:.85}[id]??1),id===21?MGSBattleSkillGrowth.value(unit(a),21,.35):0);if(id===32){tags(d).break=3;tags(d).breakRate=MGSBattleSkillGrowth.value(unit(a),32,.25);text(`${label(d)}の防御が崩れた！`);}}this.updateLastTarget(b);};
const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){if(!on())return invoke.apply(this,arguments);this._logWindow.push('pushBaseLine');this._action.apply(b);this._logWindow.displayActionResults(a,b);a.setLastTarget(b);this._logWindow.push('popBaseLine');queueStatus();};
const actionEnd=BattleManager.endAction;BattleManager.endAction=function(){const out=actionEnd.apply(this,arguments);flushResults();return out;};
const end=BattleManager.endTurn;BattleManager.endTurn=function(){if(on())finish();return end.apply(this,arguments);};
const check=BattleManager.checkBattleEnd;BattleManager.checkBattleEnd=function(){if(on()&&this._phase&&($gameParty.isAllDead()||$gameTroop.isAllDead()))finish();return check.apply(this,arguments);};
const regen=Game_Battler.prototype.regenerateAll;Game_Battler.prototype.regenerateAll=function(){if(!on())return regen.apply(this,arguments);};
const reward=BattleManager.gainRewards;BattleManager.gainRewards=function(){if(!on())return reward.apply(this,arguments);if(!on().rewarded){on().rewarded=true;for(const k of P){on().tags[k]={};shownBleed.delete(unit(k));unit(k).changeLevel(4,false);unit(k).recoverAll();}}};
const term=Scene_Battle.prototype.terminate;Scene_Battle.prototype.terminate=function(){try{return term.apply(this,arguments);}finally{BattleManager._mgsGrave=null;}};
const create=Scene_Battle.prototype.createAllWindows;Scene_Battle.prototype.createAllWindows=function(){create.apply(this,arguments);if(on()){if(typeof ImageManager!=='undefined'){const n=$dataEnemies[30].battlerName;if($gameSystem.isSideView())ImageManager.loadSvEnemy(n);else ImageManager.loadEnemy(n);}const w=new Window_Base(new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(on().main?2:3,false)));w.hide();this.addWindow(w);this._mgsGravePreview=w;}};
const vis=Scene_Battle.prototype.updateVisibility;Scene_Battle.prototype.updateVisibility=function(){vis.apply(this,arguments);const w=this._mgsGravePreview,s=on();if(!w)return;if(!s||!BattleManager.isInputting()||$gameMessage.isBusy()){w.hide();return;}if(MGSBattlePreviewCovered(this)||(s.main&&BattleManager._logWindow?.isBusy?.())){w.hide();return;}w.y=0;const lines=s.phase===1?['魔族たちの様子が少しずつ変わっていく。']:[s.plan.fusion==='heavy'?`${label('fusion')}は${label(s.plan.target)}を睨み、腕を振り上げた`:`${label('fusion')}は不気味に身を揺らしている`,s.plan.regen?`${label('fusion')}の傷口が蠢いている`:''];if(s.main)for(let i=0;i<lines.length;i++)lines[i]=lines[i].replace(/[！。]+$/u,'');const hash=lines.join('|');if(w._key!==hash){w._key=hash;w.contents.clear();w.resetFontSettings();lines.forEach((l,i)=>w.drawText(l,0,i*w.lineHeight(),w.innerWidth));}w.show();};
if(typeof Window_BattleActor!=='undefined'){const enabled=Window_BattleActor.prototype.isCurrentItemEnabled;Window_BattleActor.prototype.isCurrentItemEnabled=function(){if(on()){const a=BattleManager.inputtingAction(),t=this.actor(this.index());if(!t?.isAlive()||a?.item()?.id===23&&t===a.subject())return false;}return enabled.apply(this,arguments);};}
// Same existing portrait-slot icon as the successful torture battle. Stagger icon pending asset choice.
const showBleed=b=>!!(on()?.main&&!on().rewarded&&b?.isActor()&&P.includes(key(b))&&shownBleed.get(b)&&MGSVisualHp.value(b)>0);
const allIcons=Game_BattlerBase.prototype.allIcons;
Game_BattlerBase.prototype.allIcons=function(){const icons=allIcons.apply(this,arguments);return showBleed(this)&&!icons.includes(12)?icons.concat(12):icons;};
if(typeof Sprite_StateIcon!=='undefined'){
 const update=Sprite_StateIcon.prototype.update;
 Sprite_StateIcon.prototype.update=function(){const out=update.apply(this,arguments),b=this._battler,show=showBleed(b);if(show!==!!this._mgsGraveV22Bleed||show&&this._mgsGraveV22Battler!==b){this._mgsGraveV22Bleed=show;this._mgsGraveV22Battler=show?b:null;this.updateIcon();if(show)this._iconIndex=12;this.updateFrame();this._animationCount=0;}return out;};
}
const gauges=Window_BattleStatus.prototype.placeBasicGauges;Window_BattleStatus.prototype.placeBasicGauges=function(a,x,y){if(!on())return gauges.apply(this,arguments);this.placeGauge(a,'hp',x,y);this.placeGauge(a,'mp',x,y+this.gaugeLineHeight());};
function snapshot(){const s=on();if(!s)return null;return JSON.parse(JSON.stringify({...s,party:Object.fromEntries(P.map(k=>[k,{hp:unit(k).hp,mp:unit(k).mp,maxHp:unit(k).mhp,maxMp:unit(k).mmp,atk:unit(k).atk,def:unit(k).def,level:unit(k).level}])),enemies:Object.fromEntries((s.phase===1?E:['fusion']).map(k=>[k,{hp:unit(k).hp,maxHp:unit(k).mhp,atk:unit(k).atk,def:unit(k).def}]))}));}
function choose(mode,miss=false){const s=on(),ps=alive(P),en=es(),cmd={};if(!en.length||!ps.length)return cmd;const head=mode==='safe'?['extra','atk1','regen']:mode==='grave_atk'?['atk1','atk2','regen']:mode==='grave_regen'?['atk1','atk2','extra']:['extra','regen','atk1'];const order=[...head,...E.filter(k=>!head.includes(k))],main=s.phase===1?order.find(k=>en.includes(k)):'fusion';const attack=(k,reserve=0)=>[unit(k).mp>={S:3,M:3,K:4}[k]+reserve?{S:11,M:21,K:31}[k]:1,main];const w=weak();
if(mode==='blind'){const h=ps.filter(k=>unit(k).mp>=4).sort((a,b)=>unit(b).mp-unit(a).mp)[0];if(rate(w)<.55&&h)cmd[h]=[3,w];for(const k of ps)if(!cmd[k])cmd[k]=attack(k);return cmd;}
if(s.phase===1){if(mode==='safe'&&s.pt===3&&en.length<=6){const h=ps.filter(k=>unit(k).mp>=4&&k!==w).sort((a,b)=>unit(b).mp-unit(a).mp)[0];if(rate(w)<.9&&h)cmd[h]=[3,w];for(const k of ps)if(!cmd[k])cmd[k]=[2,k];return cmd;}if(rate(w)<.32){const h=ps.filter(k=>unit(k).mp>=4).sort((a,b)=>Number(b!=='K')-Number(a!=='K')||unit(b).mp-unit(a).mp)[0];if(h)cmd[h]=[3,w];}for(const k of ps)if(!cmd[k])cmd[k]=attack(k,8);return cmd;}
const inc={S:0,M:0,K:0},heavy=s.plan.fusion==='heavy';
for(const k of ps){const raw=Math.max(1,2*unit('fusion').atk-unit(k).def)*1.05;inc[k]=raw*((heavy?(s.plan.target===k?heavyPower():0):2*normalPower())+(s.plan.extra?.5:0));}
// Public heavy tell; ordinary attacks only estimated by worst-case concentration, never inspect future targets.
for(const k of ps){if(heavy&&s.plan.target===k||inc[k]>unit(k).hp*.85&&rate(k)<.55){cmd[k]=[k==='S'&&heavy&&unit(k).mp>=3&&inc[k]>.85*unit(k).hp?13:2,k];inc[k]*=cmd[k][0]===13?.32:.5;}}
for(const k of ps.slice().sort((a,b)=>(unit(a).hp-inc[a])/unit(a).mhp-(unit(b).hp-inc[b])/unit(b).mhp)){if(rate(k)<.60||unit(k).hp-inc[k]<.22*unit(k).mhp||tags(k).bleed&&rate(k)<.75){const h=ps.filter(q=>!cmd[q]&&unit(q).mp>=4).sort((a,b)=>Number(a==='K')-Number(b==='K')||unit(b).mp-unit(a).mp)[0];if(h)cmd[h]=[3,k];}}
for(const k of ps)if(!cmd[k])cmd[k]=k==='K'&&unit(k).mp>=7&&!tags('fusion').break&&unit('fusion').hp>180?[32,main]:attack(k,k==='K'?8:k==='M'?20:16);
if(mode==='smart_miss'&&!miss&&s.turn>=2){const k=Object.keys(cmd).find(k=>[2,3,12,13,22,23].includes(cmd[k][0]));if(k){cmd[k]=[1,main];s.missed=true;}}return cmd;}
BattleManager._mgsGraveApi=Object.freeze({version:'V42',snapshot,choose,actorKey:key,unit,active:on,fusionStats});
})();
// V24: Prisoners — Map007 lab and Map148 main battle. Lab V22 combat preserved.
(()=>{
'use strict';
const P=['S','M','K'],E=['leader','punk','smith','merchant','hunter'],ACT={S:1,M:5,K:4};
// Confirmed visual mapping: 21 leader (orc), 22 punk (goblin), 23 merchant (flower), 24 hunter (vampire), 25 smith (basilisk).
const IDX={leader:0,punk:1,smith:4,merchant:2,hunter:3};
const ST={S:[130,35,30,21,32],M:[175,43,41,28,25],K:[230,27,54,39,12],leader:[450,0,39,30,14],punk:[340,0,34,23,17],smith:[460,45,47,24,12],merchant:[220,50,25,18,19],hunter:[430,45,44,22,20]};
const NEXT={S:[140,39,33,23,35],M:[190,48,45,31,27],K:[250,30,59,43,13]};
const known={S:[1,2,3,11,12,13],M:[1,2,3,21,22,23],K:[1,2,3,31,32,33]};
const modes={normal:72,heal:73,supply:74,forge:75,heavy:76,hunt:77,recover:78,wait:79};
const on=()=>BattleManager._mgsPrison||null,lab=()=>Utils.isOptionValid('test')&&$gameMap?.mapId()===7;
const main=()=>typeof $gameMap!=='undefined'&&$gameMap?.mapId()===148;
const unit=k=>P.includes(k)?$gameActors.actor(ACT[k]):$gameTroop.members()[IDX[k]];
const key=b=>!b?null:b.isActor()?P.find(k=>ACT[k]===b.actorId()):E.find(k=>IDX[k]===b.index());
const alive=ks=>ks.filter(k=>unit(k)?.isAlive()), rate=k=>unit(k).hp/unit(k).mhp, weak=()=>alive(P).sort((a,b)=>rate(a)-rate(b))[0];
const label=k=>P.includes(k)?unit(k).name():unit(k).originalName();
const tag=k=>on().tags[k], even=n=>BattleManager._mgsBattleCoreApi.rules.even(n), text=t=>BattleManager._logWindow?.push('addText',t);
function event(type,detail){on().events.push({type,...detail});}
function lose(k,n){const b=unit(k),v=Math.min(b.hp,Math.max(0,even(n)));if(v)b.gainHp(-v);return v;}
function sideCollapse(k){if(unit(k).isDead())BattleManager._logWindow?.push('performCollapse',unit(k));}
// Queue explicit amounts, rather than relying on a mutable result overwritten by a reaction.
function showDamage(k,n,describe=true,deferCollapse=false){if(n<=0)return;const b=unit(k);BattleManager._logWindow?.push('mgsPrisonCounterDamage',b,n);if(describe)text(`${label(k)}は${n}のダメージを受けた！`);if(!deferCollapse)sideCollapse(k);}
function showAttack(a,targets,id=-1){if(targets.length)BattleManager._logWindow?.push('showAnimation',unit(a),targets.map(unit),id);}
function heal(k,n,mp=0,visual=true){const b=unit(k);if(!b.isAlive())return [0,0];const h=Math.min(n,b.mhp-b.hp),m=Math.min(mp,b.mmp-b.mp);if(h)b.gainHp(h);if(m)b.gainMp(m);if(visual&&E.includes(k))MGSRecoveryVisual.queue(b,h);return [h,m];}
function damage(a,d,p=1,ignore=0){const df=(unit(d).def+(P.includes(d)?tag(d).dfplus||0:0))*(tag(d).break>0?1-(tag(d).breakRate||.25):1);return Math.max(1,even(Math.max(1,2*unit(a).atk-df*(1-ignore))*p*(.95+Math.random()*.10)));}
function recipient(d){return d!=='leader'&&E.includes(d)&&unit(d)?.isAlive()&&unit('leader').isAlive()?'leader':d;}
function coverStart(d){const b=unit('leader'),target=unit(d);BattleManager._logWindow?.push('mgsPrisonCoverMove',b,target);BattleManager._logWindow?.push('waitForMovement');text(on().main?`${label('leader')}が${label(d)}をかばった`:`${label('leader')}が${label(d)}の前に出た！`);}
function coverEnd(){BattleManager._logWindow?.push('mgsPrisonCoverReturn',unit('leader'));BattleManager._logWindow?.push('waitForMovement');}
function waitDamage(keys){BattleManager._logWindow?.push('mgsPrisonWaitDamage',keys.map(unit));}
function waitAnimation(){BattleManager._logWindow?.push('mgsPrisonWaitAnimation');}
function varyHeal(n){return n+Math.floor(Math.random()*7)-3;}
let coveredAction=null;
function finishCover(a,act){if(!coveredAction||coveredAction.action!==act)return;coveredAction=null;waitDamage(['leader']);retaliate(a,act);coverEnd();}

function hite(a,d,p=1,ignore=0){if(!unit(d)?.isAlive())return 0;return lose(d,MGSBattleDifficulty.outgoing(20,damage(a,d,p,ignore)));}
let lastCounterAction=null;function retaliate(a,act){if(!unit('leader').isAlive()||!unit(a)?.isAlive()||act&&lastCounterAction===act)return;if(act)lastCounterAction=act;const v=lose(a,MGSBattleDifficulty.incoming(20,even(damage('leader',a,COUNTER)*(on().guard[a]??1))));event('retaliation',{target:a,amount:v});text(`${label('leader')}の反撃！`);if(!MGSPrisonEffects.counter(unit(a)))showAttack('leader',[a],$dataSystem.optSideView&&$dataAnimations?.[1]?1:-1);waitAnimation();showDamage(a,v);waitDamage([a]);}
function coverEvent(d,n){event('cover',{target:d,recipient:'leader',amount:n,protectedDamage:0});}
function offensive(action){return action?.subject()?.isActor()&&DataManager.isSkill(action.item())&&[1,11,12,21,31,32].includes(action.item()?.id);}
// Front-view enemy sprites use the standard Sprite_Battler offset movement. The log waits before impact and after return.
if(typeof Window_BattleLog!=='undefined'){
 const start=Window_BattleLog.prototype.startAction;
 Window_BattleLog.prototype.startAction=function(subject,action,targets){
  if(!on())return start?.apply(this,arguments);
  const hunt=subject.isEnemy()&&action.item()?.id===77;
  if(!offensive(action)&&!hunt)return start?.apply(this,arguments);
  this.push('performActionStart',subject,action);this.push('waitForMovement');this.push('performAction',subject,action);this.displayAction(subject,action.item());
  // The actual skill executes ONCE on the hunter. Only the visual targets are the party.
  if(hunt){this.push('showAnimation',subject,alive(P).map(unit),$dataAnimations?.[102]?102:-1);this.push('mgsPrisonWaitAnimation');}
 };
 Window_BattleLog.prototype.mgsPrisonCoverMove=function(b,target){const spr=this._spriteset?.findTargetSprite(b),t=this._spriteset?.findTargetSprite(target);if(!spr||!t)return;const parent=spr.parent;if(parent&&parent===t.parent){spr._mgsPrisonLayer=parent.getChildIndex(spr);parent.setChildIndex(spr,parent.children.length-1);}spr.startMove(t.x-spr._homeX+($dataSystem.optSideView?30:0),t.y-spr._homeY+($dataSystem.optSideView?8:24),8);};
 Window_BattleLog.prototype.mgsPrisonCoverReturn=function(b){const spr=this._spriteset?.findTargetSprite(b);if(spr)spr.startMove(0,0,8);};
 function renderDamage(log,b,n){if(!b||!n)return;b.clearResult();const r=b.result();r.used=true;r.success=true;r.hpAffected=true;r.hpDamage=n;const spr=log._spriteset?.findTargetSprite(b);if(spr?.createDamageSprite){spr.createDamageSprite();b.clearDamagePopup();b.clearResult();}else log.popupDamage(b);log.performDamage(b);}
 Window_BattleLog.prototype.mgsPrisonCounterDamage=function(b,n){renderDamage(this,b,n);this.wait();};
 Window_BattleLog.prototype.mgsPrisonWaitDamage=function(bs){this._mgsPrisonWaitBattlers=bs;this.setWaitMode('mgsPrisonDamage');};
 Window_BattleLog.prototype.mgsPrisonWaitAnimation=function(){this.setWaitMode('mgsPrisonAnimation');};
 const waitMode=Window_BattleLog.prototype.updateWaitMode;
 Window_BattleLog.prototype.updateWaitMode=function(){if(this._waitMode==='mgsPrisonDamage'){const waiting=(this._mgsPrisonWaitBattlers||[]).some(b=>{const spr=this._spriteset?.findTargetSprite(b);return !!spr&&(b.isDamagePopupRequested?.()||spr._damages?.length>0);});if(!waiting){this._waitMode='';this._mgsPrisonWaitBattlers=null;}return waiting;}if(this._waitMode==='mgsPrisonAnimation'){const waiting=!!(this._spriteset?.isAnimationPlaying?.()||$gameTemp?._animationQueue?.length);if(!waiting)this._waitMode='';return waiting;}return waitMode?.apply(this,arguments)||false;};
 Window_BattleLog.prototype.mgsPrisonKnockback=function(bs){for(const b of bs){const spr=this._spriteset?.findTargetSprite(b);if(!spr)continue;spr._mgsPrisonKnockback={x:spr._offsetX||0,y:spr._offsetY||0};spr.startMove(spr._mgsPrisonKnockback.x+24,spr._mgsPrisonKnockback.y,6);}};
 Window_BattleLog.prototype.mgsPrisonBatchDamage=function(entries){for(const [b,n] of entries)renderDamage(this,b,n);};
 Window_BattleLog.prototype.mgsPrisonKnockReturn=function(bs){for(const b of bs){const spr=this._spriteset?.findTargetSprite(b),home=spr?._mgsPrisonKnockback;if(!home)continue;spr.startMove(home.x,home.y,8);}};
 Window_BattleLog.prototype.mgsPrisonSacrificeAnimation=function(b,id,head){const anim=$dataAnimations?.[id],ss=this._spriteset;if(!anim||!ss?.findTargetSprite(b))return;if(head&&anim.frames&&ss.createAnimationSprite){ss.createAnimationSprite([b],{...anim,position:0},false,ss.animationBaseDelay());}else this.showAnimation(b,[b],id);};
 Window_BattleLog.prototype.mgsPrisonRaisePosition=function(b){const spr=this._spriteset?.findTargetSprite(b);if(!spr)return;b.clearEffect();spr._appeared=false;spr._effectType=null;spr._effectDuration=0;spr.opacity=0;spr.startMove(0,0,0);};
 Window_BattleLog.prototype.mgsPrisonReveal=function(b){delete b._mgsPrisonRaiseHold;const spr=this._spriteset?.findTargetSprite(b);if(!spr)return;spr.startEffect('appear');spr.opacity=0;};
 Window_BattleLog.prototype.mgsPrisonKnockUnlock=function(bs){for(const b of bs){const spr=this._spriteset?.findTargetSprite(b);if(spr)delete spr._mgsPrisonKnockback;}};

}
if(typeof Sprite_Actor!=='undefined'){const pos=Sprite_Actor.prototype.updateTargetPosition;Sprite_Actor.prototype.updateTargetPosition=function(){if(!this._mgsPrisonKnockback)return pos.apply(this,arguments);};}
// Combat revival remains synchronous. Only the sprite's automatic appearance is held until Raise finishes.
if(typeof Sprite_Enemy!=='undefined'&&Sprite_Enemy.prototype.setupEffect){const setupEffect=Sprite_Enemy.prototype.setupEffect;Sprite_Enemy.prototype.setupEffect=function(){if(on()&&this._enemy?._mgsPrisonRaiseHold){if(this._appeared&&this._enemy.isEffectRequested()){this.startEffect(this._enemy.effectType());this._enemy.clearEffect();}return;}return setupEffect.apply(this,arguments);};}
if(typeof Sprite_Enemy!=='undefined'){const moveEnd=Sprite_Enemy.prototype.onMoveEnd;Sprite_Enemy.prototype.onMoveEnd=function(){moveEnd.apply(this,arguments);if(this._mgsPrisonLayer!=null&&this._targetOffsetX===0&&this._targetOffsetY===0){if(this.parent)this.parent.setChildIndex(this,Math.min(this._mgsPrisonLayer,this.parent.children.length-1));delete this._mgsPrisonLayer;}};}

const HEAVY=1.25,HUNT=0.62,COUNTER=0.6,FORGE_ATK=6,FORGE_DEF=4,FORGE_COST=45,NORMAL=0.4;
function hitp(a,d,mode){const s=on();if(!unit(a).isAlive()||!unit(d)?.isAlive())return;const magic=mode==='hunt',big=mode==='heavy'||magic,c=!magic&&s.counter[d];let p=mode==='heavy'?HEAVY:magic?HUNT:a==='punk'?NORMAL+.03:NORMAL;if(a==='hunter'&&mode==='normal'&&tag(a).recoverTurn===s.turn){p*=0.2;if(!s.main)text(`${label(a)}は魔獣を呼び出した疲れが残っている`);}if(big){tag(a).recoverTurn=s.turn+1;const defended=!!s.guard[d]||!!c;const count=tag(a).unanswered||0;if(defended)tag(a).unanswered=0;else{p*=1.25*(1+count);tag(a).unanswered=count+1;}event('big',{actor:a,target:d,mode,defended,power:p});}let n=even(damage(a,d,p)*(s.guard[d]??1));if(c)n=even(n*.62);n=MGSBattleDifficulty.incoming(20,n,false,mode==='heavy'||mode==='hunt');if(s.cover===d&&d!=='M'&&unit('M').isAlive()){const q=lose('M',even(n*MGSBattleSkillGrowth.value(unit('M'),23,.45)));n-=q;if(q){text(`${label('M')}が${q}ダメージを肩代わりした！`);showDamage('M',q,false);}}const actual=lose(d,n);event('hit',{actor:a,target:d,amount:actual,mode});showDamage(d,actual);if(c&&unit(d).isAlive()&&unit(a).isAlive()){const real=recipient(a),covered=real!==a;if(covered)coverStart(a);text(`${label(d)}の反撃！`);showAttack(d,[real]);const r=hite(d,real,c);if(covered)coverEvent(a,r);showDamage(real,r);if(covered){waitDamage(['leader']);retaliate(d,null);coverEnd();}}}
function planMode(k){const b=unit(k),s=on();if(k==='merchant')return 'supply';if(k==='punk')return 'normal';if(k==='smith'||k==='hunter'){if(k==='smith'&&tag(k).recoverTurn===s.turn)return 'recover';if(k==='smith'){if(b.mp>=9&&b.hp>0&&alive(['hunter','leader']).length)return 'forge';}else if(s.turn%3===0&&b.mp>=9&&b.hp>14)return 'hunt';}return 'normal';}
function begin(){const s=on();s.turn++;s.ended=false;s.guard={};s.counter={};s.cover=null;s.skip={};s.events=[];s.plan={};s.reviveChecked=false;const ps=alive(P);if(!ps.length)return;for(const k of alive(E)){const mode=planMode(k);s.plan[k]={mode,target:['heavy','hunt'].includes(mode)?weak():ps[(s.turn-1+E.indexOf(k))%ps.length]};}}
function revive(){const s=on();if(s.revived||!unit('punk').isAlive()||unit('leader').isAlive())return;s.revived=true;const p=unit('punk'),b=unit('leader'),log=BattleManager._logWindow;const cost=lose('punk',p.hp);if(log?._spriteset?.findTargetSprite?.(b))b._mgsPrisonRaiseHold=true;b.revive();b.setHp(even(b.mhp*.55));event('revive',{cost,hp:b.hp});if(s.main){log?.push('mgsV26ClearLines');log?.push('waitForEffect');log?.push('mgsV55SacrificePause',60);}log?.push('mgsPrisonSacrificeAnimation',p,67,true);if(s.main)log?.push('mgsV26SacrificeLine',`${label('punk')}「アニキ… イキロ…」`);else text(`${label('punk')}「アニキ… イキロ…」`);waitAnimation();if(s.main)log?.push('mgsV26ClearLines');log?.push('performCollapse',p);log?.push('waitForEffect');if(s.main)log?.push('mgsV55SacrificePause',30);log?.push('mgsPrisonRaisePosition',b);log?.push('waitForMovement');log?.push('mgsPrisonSacrificeAnimation',b,46,false);waitAnimation();log?.push('mgsPrisonReveal',b);log?.push('waitForEffect');if(s.main)log?.push('mgsV55SacrificePause',45);if(s.main)log?.push('mgsV26SacrificeLine',`${label('leader')}「…スマネェ。」`);else text(`${label('leader')}「…スマネェ。」`);if(s.main){log?.push('mgsV26ClearLines');log?.push('mgsV55SacrificePause',30);}MGSRecoveryVisual.queue(b,b.hp);waitDamage(['leader']);}
function supply(){const m=unit('merchant');const candidates=alive(E).filter(k=>k!=='merchant'&&(unit(k).mhp-unit(k).hp>15||unit(k).mmp-unit(k).mp>6)).sort((a,b)=>rate(a)-rate(b));if(m.mp<10||!candidates.length)return;const d=candidates[0];m.gainMp(-10);const cost=lose('merchant',44);const fx=MGSPrisonEffects.donor(unit('merchant'));showDamage('merchant',cost,false,fx);MGSPrisonEffects.transfer(unit('merchant'),unit(d),'supply');const rolled=d==='leader'?varyHeal(60):60;const [hp,mp]=heal(d,rolled,10);on().supplies++;event('supply',{target:d,cost,hp,mp,rolled,dead:!m.isAlive()});if(on().main){BattleManager._logWindow?.push('mgsV26ClearLines');BattleManager._logWindow?.push('mgsV26ResultPage',[`${label('merchant')}は自らの命を削り、`,`${label(d)}に力を分け与えた`]);}else text(`${label('merchant')}は自分の命を削り、${label(d)}に力を分け与えた`);if(mp)text(`${label(d)}のMPが${mp}回復した！`);if(!m.isAlive()){if(fx)sideCollapse('merchant');text(`${label('merchant')}は力尽きた`);}}
function finish(){const s=on();if(!s||!s.turn||s.ended)return;s.ended=true;for(const k of alive([...P,...E])){const t=tag(k);if(t.break>0)t.break--;if(t.brace>0&&!--t.brace)delete t.dfplus;}if(alive(P).length)revive();}
const setup=BattleManager.setup;BattleManager.setup=function(id){this._mgsPrison=null;coveredAction=null;lastCounterAction=null;setup.apply(this,arguments);if(id!==20||(!lab()&&!main()))return;const party=$gameParty.battleMembers().map(b=>b.actorId());if((main()?(party.length!==3||!P.every(k=>party.includes(ACT[k]))):party.join()!=='1,5,4')||$gameTroop.members().map(b=>b.enemyId()).join()!=='21,22,23,24,25')return;this._mgsPrison={...(main()?{main:true}:{}),turn:0,ended:true,tags:Object.fromEntries([...P,...E].map(k=>[k,{}])),plan:{},guard:{},counter:{},cover:null,skip:{},events:[],revived:false,supplies:0,rewarded:false};for(const k of P){unit(k).changeLevel(4,false);unit(k).recoverAll();}for(const k of E)unit(k).recoverAll();this._preemptive=false;this._surprise=false;};
const param=Game_BattlerBase.prototype.param;Game_BattlerBase.prototype.param=function(i){if(on()&&[0,1,2,3,6].includes(i)){const k=key(this);if(on().main&&P.includes(k))return param.apply(this,arguments);const v=P.includes(k)&&this.level>=5?NEXT[k]:ST[k];if(v){const t=tag(k);return v[[0,1,2,3,6].indexOf(i)]+(i===2?t.atkplus||0:i===3&&E.includes(k)?t.dfplus||0:0);}}return param.apply(this,arguments);};
const ename=Game_Enemy.prototype.name;Game_Enemy.prototype.name=function(){return on()&&E.includes(key(this))?label(key(this)):ename.apply(this,arguments);};
const input=BattleManager.startInput;BattleManager.startInput=function(){if(on())begin();return input.apply(this,arguments);};
const make=Game_Enemy.prototype.makeActions;Game_Enemy.prototype.makeActions=function(){if(!on())return make.apply(this,arguments);Game_Battler.prototype.makeActions.call(this);this._actions=[];const p=on().plan[key(this)];if(p&&this.canMove()){const a=new Game_Action(this);a.setSkill(modes[p.mode]);a.setTarget(0);this._actions=[a];}this.setActionState('waiting');};
const sk=Game_Actor.prototype.skills;Game_Actor.prototype.skills=function(){return on()&&known[key(this)]?known[key(this)].filter(i=>i>2).map(i=>$dataSkills[i]):sk.apply(this,arguments);};
const types=Game_Actor.prototype.skillTypes;Game_Actor.prototype.skillTypes=function(){return on()&&known[key(this)]?[2]:types.apply(this,arguments);};
const valid=Game_BattlerBase.prototype.meetsSkillConditions;Game_BattlerBase.prototype.meetsSkillConditions=function(i){if(on())return !!i&&(known[key(this)]?.includes(i.id)||this.isEnemy()&&Object.values(modes).includes(i.id))&&this.meetsUsableItemConditions(i)&&this.canPaySkillCost(i);return valid.apply(this,arguments);};
const items=Game_BattlerBase.prototype.meetsItemConditions;Game_BattlerBase.prototype.meetsItemConditions=function(i){if(on())return P.includes(key(this))&&!!i&&MGSRecoveryItems.valid(i.id)&&this.meetsUsableItemConditions(i)&&$gameParty.hasItem(i);return items.apply(this,arguments);};
function priority(a){if(a.isEnemy())return 3;const i=a.currentAction()?.item();if(!i)return 4;if(DataManager.isItem(i)||i.id===3)return 1;if([2,13,22,23,33].includes(i.id))return 0;return 2;}
const ORDER=['merchant','punk','smith','hunter','leader'];const orders=BattleManager.makeActionOrders;BattleManager.makeActionOrders=function(){if(!on())return orders.apply(this,arguments);this._actionBattlers=[...$gameParty.battleMembers(),...$gameTroop.members()].sort((a,b)=>priority(a)-priority(b)||(a.isEnemy()&&b.isEnemy()?ORDER.indexOf(key(a))-ORDER.indexOf(key(b)):b.agi-a.agi));};
const turn=BattleManager.processTurn;BattleManager.processTurn=function(){const s=on(),b=this._subject;if(s&&b?.isEnemy()){const k=key(b);if(!s.reviveChecked){s.reviveChecked=true;revive();}if(!b.isAlive()||s.skip[k])b.clearActions();else if(b.currentAction()){let mode=s.plan[k]?.mode||'wait';if(k==='punk')mode=unit('leader').isAlive()&&rate('leader')<.8?'heal':'normal';if(k==='merchant'&&(b.mp<10||!alive(E).some(q=>q!==k&&(unit(q).mhp-unit(q).hp>15||unit(q).mmp-unit(q).mp>6))))mode='normal';if(mode==='forge'&&(b.mp<9||!alive(['hunter','leader']).length)||mode==='hunt'&&(b.mp<9||b.hp<=14))mode='normal';b.currentAction().setSkill(modes[mode]);}}return turn.apply(this,arguments);};
const target=Game_Action.prototype.targetsForAlive;Game_Action.prototype.targetsForAlive=function(u){if(on()&&this.subject().isEnemy()){const id=this.item()?.id,k=key(this.subject());if(id===73)return [unit('leader')];if([74,75,77,78,79].includes(id))return [this.subject()];const t=on().plan[k]?.target,ps=alive(P);return [unit(ps.includes(t)?t:weak())].filter(Boolean);}return target.apply(this,arguments);};
const apply=Game_Action.prototype.apply;Game_Action.prototype.apply=function(b){if(!on())return apply.apply(this,arguments);const s=on(),a=key(this.subject()),d=key(b),i=this.item(),id=i.id;this.subject().clearResult();b.clearResult();if(!unit(a)?.isAlive()||!b.isAlive())return;const r=b.result();r.used=true;r.success=true;r.physical=this.isPhysical();if(E.includes(a)){if(id===74)supply();else if(id===73){MGSPrisonEffects.heal(unit('leader'));const rolled=varyHeal(30),[hp]=heal('leader',rolled,0,true);event('punkHeal',{hp,rolled});text(`${label(a)}は${label('leader')}の傷を塞いだ`);}else if(id===75){const order=['hunter','leader'],d=order.filter(k=>unit(k).isAlive()).sort((x,y)=>(tag(x).gear||0)-(tag(y).gear||0))[0];if(d){unit(a).gainMp(-9);const cost=lose(a,FORGE_COST);tag(d).gear=(tag(d).gear||0)+1;tag(d).atkplus=(tag(d).atkplus||0)+FORGE_ATK;tag(d).dfplus=(tag(d).dfplus||0)+FORGE_DEF;event('forge',{target:d,cost,atk:tag(d).atkplus,def:tag(d).dfplus});const fx=MGSPrisonEffects.donor(unit(a));showDamage(a,cost,false,fx);MGSPrisonEffects.transfer(unit(a),unit(d),'forge');if(s.main){BattleManager._logWindow?.push('mgsV26ClearLines');BattleManager._logWindow?.push('mgsV26ResultPage',[`${label(a)}は自らの肉体から装備を生み出した`,`${label(d)}が装備を身につけた`]);}else{text(`${label(a)}は自らの肉体から装備を生み出した！`);text(`${label(d)}が装備を身につけた！`);}if(fx)sideCollapse(a);else if($dataAnimations?.[56])showAttack(a,[d],56);}}else if(id===77){unit(a).gainMp(-9);const cost=lose(a,14);tag(a).recoverTurn=s.turn+1;const victims=alive(P),hits={};const add=(k,n)=>{hits[k]=(hits[k]||0)+n;};for(const q of victims){let n=MGSBattleDifficulty.incoming(20,even(damage(a,q,HUNT)*(s.guard[q]??1)),false,true);if(s.cover===q&&q!=='M'&&unit('M').isAlive()){const share=lose('M',even(n*MGSBattleSkillGrowth.value(unit('M'),23,.45)));n-=share;if(share){text(`${label('M')}が${share}ダメージを肩代わりした！`);add('M',share);}}const v=lose(q,n);event('hit',{actor:a,target:q,amount:v,mode:'hunt'});add(q,v);}const bs=victims.map(unit),log=BattleManager._logWindow;log?.push('mgsPrisonKnockback',bs);log?.push('waitForMovement');log?.push('mgsPrisonBatchDamage',Object.entries(hits).filter(([,n])=>n>0).map(([k,n])=>[unit(k),n]));for(const [k,n] of Object.entries(hits))if(n)text(`${label(k)}は${n}のダメージを受けた！`);log?.push('mgsPrisonWaitDamage',bs);log?.push('mgsPrisonKnockReturn',bs);log?.push('waitForMovement');log?.push('mgsPrisonKnockUnlock',bs);for(const k of victims)sideCollapse(k);showDamage(a,cost,false);}else if(id===72||id===76)hitp(a,d,id===76?'heavy':'normal');}else if(DataManager.isItem(i)){const v=MGSRecoveryItems.spec(id);if(v?.hp)heal(d,v.hp,0,false);else if(v?.mp)b.gainMp(Math.min(v.mp,b.mmp-b.mp));}else if(id===2||id===13)s.guard[a]=id===2?.5:MGSBattleSkillGrowth.value(unit(a),13,.32);else if(id===22)s.counter[a]=MGSBattleSkillGrowth.value(unit(a),22,.95);else if(id===23){if(d!==a)s.cover=d;else s.guard[a]=.5;}else if(id===33){tag(a).dfplus=even(unit(a).def*MGSBattleSkillGrowth.value(unit(a),33,.30));tag(a).brace=3;}else if(id===3)heal(d,63,0,false);else{hite(a,d,MGSBattleSkillGrowth.power(unit(a),id,{11:.68,12:.52,21:1.08,31:1.55,32:.85}[id]??1),id===21?MGSBattleSkillGrowth.value(unit(a),21,.35):0);if(id===12&&['supply','forge','heavy','hunt'].includes(s.plan[d]?.mode)&&unit(d).isAlive()){s.skip[d]=true;if(['heavy','hunt'].includes(s.plan[d].mode))tag(d).unanswered=0;event('interrupt',{target:d});text(`${label(d)}の体勢が崩れた！`);}if(id===32){tag(d).break=3;tag(d).breakRate=MGSBattleSkillGrowth.value(unit(a),32,.25);text(`${label(d)}の防御が崩れた！`);}}this.updateLastTarget(b);};
const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){if(!on())return invoke.apply(this,arguments);const act=this._action;this._logWindow.push('pushBaseLine');const attack=offensive(act)&&b.isEnemy(),d=key(b),actual=attack?recipient(d):d,real=attack?unit(actual):b,covered=attack&&actual!==d;if(covered&&coveredAction?.action!==act){coveredAction={action:act};coverStart(d);}if(attack&&real.isAlive()){this._logWindow.push('showAnimation',a,[real],act.item().animationId);waitAnimation();}const hp=real.hp;act.apply(real);if(covered)coverEvent(d,hp-real.hp);if(attack)showDamage(actual,hp-real.hp);else if(!a.isEnemy()||![72,73,74,75,76,77].includes(act.item()?.id))this._logWindow.displayActionResults(a,real);if(coveredAction?.action===act&&(!unit('leader').isAlive()||!this._targets?.length))finishCover(key(a),act);a.setLastTarget(b);this._logWindow.push('popBaseLine');};
const end=BattleManager.endTurn;BattleManager.endTurn=function(){if(on())finish();return end.apply(this,arguments);};
const check=BattleManager.checkBattleEnd;BattleManager.checkBattleEnd=function(){if(on()&&this._phase&&($gameParty.isAllDead()||$gameTroop.isAllDead()))finish();return check.apply(this,arguments);};
const regen=Game_Battler.prototype.regenerateAll;Game_Battler.prototype.regenerateAll=function(){if(!on())return regen.apply(this,arguments);};
const reward=BattleManager.gainRewards;BattleManager.gainRewards=function(){if(!on())return reward.apply(this,arguments);if(!on().rewarded){on().rewarded=true;for(const k of P){on().tags[k]={};unit(k).changeLevel(5,false);unit(k).recoverAll();}}};
const term=Scene_Battle.prototype.terminate;Scene_Battle.prototype.terminate=function(){try{return term.apply(this,arguments);}finally{BattleManager._mgsPrison=null;}};
const create=Scene_Battle.prototype.createAllWindows;Scene_Battle.prototype.createAllWindows=function(){create.apply(this,arguments);if(on()){const w=new Window_Base(new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(on().main?2:3,false)));w.hide();this.addWindow(w);this._mgsPrisonPreview=w;}};
const vis=Scene_Battle.prototype.updateVisibility;Scene_Battle.prototype.updateVisibility=function(){vis.apply(this,arguments);const w=this._mgsPrisonPreview,s=on();if(!w)return;if(!s||!BattleManager.isInputting()||$gameMessage.isBusy()){w.hide();return;}if(MGSBattlePreviewCovered(this)){w.hide();return;}w.y=0;const lines=[...alive(E).filter(k=>['heavy','hunt'].includes(s.plan[k]?.mode)).map(k=>k==='hunter'?`${label(k)}の周囲に魔獣の影が集まっている`:`${label(k)}は${label(s.plan[k].target)}を睨み、武器を振り上げた`)];if(s.main){for(let i=0;i<lines.length;i++)lines[i]=lines[i].replace(/[！。]+$/u,'');if(unit('hunter')?.isAlive()&&tag('hunter').recoverTurn===s.turn)lines.push(`${label('hunter')}は疲弊している`);}if(!lines.length){w.hide();return;}const hash=lines.join('|');if(w._key!==hash){w._key=hash;w.contents.clear();w.resetFontSettings();lines.forEach((l,i)=>w.drawText(l,0,i*w.lineHeight(),w.innerWidth));}w.show();};
if(typeof Window_BattleActor!=='undefined'){const enabled=Window_BattleActor.prototype.isCurrentItemEnabled;Window_BattleActor.prototype.isCurrentItemEnabled=function(){if(on()){const a=BattleManager.inputtingAction(),t=this.actor(this.index());if(!t?.isAlive()||a?.item()?.id===23&&t===a.subject())return false;}return enabled.apply(this,arguments);};}
const gauges=Window_BattleStatus.prototype.placeBasicGauges;Window_BattleStatus.prototype.placeBasicGauges=function(a,x,y){if(!on())return gauges.apply(this,arguments);this.placeGauge(a,'hp',x,y);this.placeGauge(a,'mp',x,y+this.gaugeLineHeight());};
function snapshot(){const s=on();if(!s)return null;return JSON.parse(JSON.stringify({...s,party:Object.fromEntries(P.map(k=>[k,{hp:unit(k).hp,mp:unit(k).mp,maxHp:unit(k).mhp,maxMp:unit(k).mmp,atk:unit(k).atk,def:unit(k).def,level:unit(k).level}])),enemies:Object.fromEntries(E.map(k=>[k,{hp:unit(k).hp,mp:unit(k).mp,maxHp:unit(k).mhp,maxMp:unit(k).mmp,atk:unit(k).atk,def:unit(k).def}]))}));}
function choose(mode,miss=false){const s=on(),ps=alive(P),es=alive(E),cmd={};if(!ps.length||!es.length)return cmd;
const order=mode==='prison_smith'?['leader','smith','hunter','merchant','punk']:mode==='prison_hunter'?['leader','hunter','smith','merchant','punk']:mode==='prison_punk'?['leader','merchant','hunter','smith','punk']:mode==='prison_leader'?['leader','hunter','smith','merchant','punk']:['leader','hunter','smith','merchant','punk'];let main=order.find(k=>es.includes(k));
if(mode==='blind'||['prison_risk','cover_only','cover_once'].includes(mode)&&s.turn<=(mode==='cover_once'?1:2))main=['hunter','merchant','smith','punk','leader'].find(k=>es.includes(k));
const atk=(k,reserve=0)=>[unit(k).mp>={S:3,M:3,K:4}[k]+reserve?{S:11,M:21,K:31}[k]:1,main];const w=weak();
if(mode==='blind'){const h=ps.filter(k=>unit(k).mp>=4).sort((a,b)=>unit(b).mp-unit(a).mp)[0];if(rate(w)<.55&&h)cmd[h]=[3,w];for(const k of ps)if(!cmd[k])cmd[k]=atk(k);return cmd;}
const incoming={S:0,M:0,K:0};const heavy=[];let aoe=false;
for(const k of es){const m=s.plan[k]?.mode;if(m==='hunt'){aoe=true;for(const q of ps)incoming[q]+=Math.max(1,2*unit(k).atk-unit(q).def)*HUNT*1.10;}
else if(m==='heavy'){const d=s.plan[k].target;incoming[d]+=Math.max(1,2*unit(k).atk-unit(d).def)*HEAVY*1.05;heavy.push(d);}
else if(m==='normal')for(const q of ps)incoming[q]+=Math.max(1,2*unit(k).atk-unit(q).def)*(NORMAL+.03)*.65;}
if(aoe&&!unit('leader').isAlive()&&!['prison_risk','nofoot'].includes(mode)&&ps.includes('S')&&unit('S').mp>=3){cmd.S=[12,'hunter'];for(const q of ps)incoming[q]=Math.max(0,incoming[q]-Math.max(1,2*unit('hunter').atk-unit(q).def)*HUNT*1.10);aoe=false;}
for(const d of ps)if(!cmd[d]&&(heavy.includes(d)||aoe&&(mode!=='prison_leader'||s.turn!==6)&&incoming[d]>unit(d).hp*.78)){cmd[d]=[d==='S'&&unit(d).mp>=7?13:2,d];incoming[d]*=cmd[d][0]===13?.32:.5;}
for(const d of ps.slice().sort((a,b)=>(unit(a).hp-incoming[a])/unit(a).mhp-(unit(b).hp-incoming[b])/unit(b).mhp)){if(rate(d)<.42||unit(d).hp-incoming[d]<unit(d).mhp*.16){let h=ps.filter(k=>!cmd[k]&&unit(k).mp>=4).sort((a,b)=>unit(a).atk-unit(b).atk)[0];if(!h&&rate(d)<.35)h=ps.filter(k=>unit(k).mp>=4&&cmd[k]?.[0]===2&&k!==d&&unit(k).hp>incoming[k]*2).sort((a,b)=>unit(a).atk-unit(b).atk)[0];if(h)cmd[h]=[3,d];}}
for(const k of ps)if(!cmd[k])cmd[k]=k==='K'&&unit(k).mp>=7&&!tag(recipient(main)).break&&unit(recipient(main)).hp>130?[32,main]:atk(k,k==='K'?4:k==='M'?10:12);
return cmd;}
BattleManager._mgsPrisonApi=Object.freeze({version:'V22',snapshot,choose,actorKey:key,unit,active:on});
})();

// V29: Father — Map007 lab and Map132 main. Preserve V27 numerical rules and production equipment.
(()=>{
'use strict';
const P=['S','M'], ACT={S:1,M:5}, E=['father','father2','phantom'];
const ST=[[990,57,29,1.005,85],[1030,58,29,.998,85],[1030,60,29,.995,85],[1095,61,34,1,85],[1095,62,34,.995,85],[1200,75,35,1,85]];
const HATE=[0,10,25,45,70,100];
const STATS={base:{S:[140,39,33,23,35],M:[190,48,45,31,27]},weapon:{S:[140,39,36,23,35],M:[190,48,48,31,27]},upgrade:{S:[149,41,36,25,36],M:[200,50,48,33,28]}};
const NEXT={S:[150,46,36,25,38],M:[205,56,49,34,29]}; // Lv6 preview, V0.7 common progression.
const known={S:[1,2,3,11,12,13],M:[1,2,3,21,22,23]}, MODES={smash:81,break:82,self:83,focus:84,grief:85,rage:84};
const on=()=>BattleManager._mgsFather||null, lab=()=>Utils.isOptionValid('test')&&$gameMap?.mapId()===7;
const main=()=>typeof $gameMap!=='undefined'&&$gameMap?.mapId()===132;
const unit=k=>P.includes(k)?$gameActors.actor(ACT[k]):$gameTroop.members()[k==='phantom'?1:0];
const key=b=>!b?null:b.isActor()?P.find(k=>ACT[k]===b.actorId()):b.index()===1?'phantom':on()?.phase===1?'father':'father2';
const alive=ks=>ks.filter(k=>unit(k)?.isAlive()), rate=k=>unit(k).hp/unit(k).mhp, weak=()=>alive(P).sort((a,b)=>rate(a)-rate(b))[0];
const even=n=>BattleManager._mgsBattleCoreApi.rules.even(n);
// V31: main father narration uses isolated 60F pages, not native 16F addText.
// Ordinary damage narration still follows the existing V04 suppression path.
const text=t=>{const l=BattleManager._logWindow;if(!l)return;if(!on()?.main||/^.+は[0-9]+のダメージを受けた！$/.test(t)){l.push('addText',t);return;}l.push('mgsV31FatherResultPage',[t.replace(/[！。…]+$/u,'')]);l.push('mgsV31FatherClearPage');};
const label=k=>P.includes(k)?unit(k).name():k==='phantom'?($dataEnemies[31]?.name||'カノンの幻影'):k==='father2'?($dataEnemies[27]?.name||'変わり果てた仲間'):($dataEnemies[26]?.name||'カノンパパ');
const boss=()=>on().phase===1?'father':'father2', activePhantom=()=>on().summoned&&unit('phantom').isAlive();
const stats=()=>ST[Math.min(5,on().count)], tags=k=>on().tags[k];
const event=(type,detail={})=>on().events.push({type,...detail});
// V27 visual queue: no random draws or modifications to combat resolution.
const queue=(...args)=>BattleManager._logWindow?.push(...args);
const speak=(t,speaker)=>speaker===undefined?queue('mgsFatherSpeak',t):queue('mgsFatherSpeak',t,speaker);
// V46: main father BGM only. Reuse the system battle BGM mix, not its file name.
function playFatherBgm(phase){
 const bgm=$gameSystem.battleBgm();
 AudioManager.playBgm({...bgm,name:phase===1?'ST2_KanonPapaBattle_Phase1':'ST2_KanonPapaBattle_Phase2'},0);
}
// V47: independent BGM-path buffer permits overlap without replacing the active BGM.
let fatherWaveBuffer=null;
function stopFatherWave(){if(fatherWaveBuffer){fatherWaveBuffer.destroy();fatherWaveBuffer=null;}}
function prepareFatherWave(){stopFatherWave();fatherWaveBuffer=AudioManager.createBuffer('bgm/','ST2_HarborWaves');}
function startFatherWave(){
 if(!fatherWaveBuffer)prepareFatherWave();
 const bgm=$gameSystem.battleBgm();
 AudioManager.updateBufferParameters(fatherWaveBuffer,AudioManager.bgmVolume,{volume:bgm.volume*.65,pitch:100,pan:0});
 fatherWaveBuffer.play(true,0);fatherWaveBuffer.fadeIn(2);
}
const playBattleBgm=BattleManager.playBattleBgm;
BattleManager.playBattleBgm=function(){
 if(!on()?.main)return playBattleBgm.apply(this,arguments);
 playFatherBgm(on().phase);AudioManager.stopBgs();if(on().phase===1)prepareFatherWave();
};
const pause=n=>queue('mgsFatherPause',n);
const waitD=b=>queue('mgsPrisonWaitDamage',[b]);
const anim=(b,id)=>{queue('showAnimation',b,[b],id);queue('mgsPrisonWaitAnimation');};
const hasSprite=b=>!!BattleManager._logWindow?._spriteset?.findTargetSprite?.(b);
function hold(b,mode){if(hasSprite(b))b._mgsFatherVisualHold=mode;}
// V55: keep the initial battle command/telegraph hidden until the final
// native opening dialogue window has completely closed. No extra fixed wait.
function intro(){
 speak('もう…いいんだ…。だから…た…のむ……。');
 if(on().main)queue('mgsFatherSpeak','ひと…お…もいに、ころ…してくれ……。','カノンパパ',true);
 else speak('ひと…お…もいに、ころ…してくれ……。');
}
function transformVisual(b){waitD(b);if(on().main){queue('mgsV47FatherCrossfade');pause(120);queue('mgsV46FatherStopBgm');}else pause(60);speak('…あ…りが……と…な…。');pause(60);speak('カ……ノン……。');pause(120);queue('mgsFatherPulse',1);pause(30);speak('……ッ！');speak('ぐ……ぉぉおおおぉッ……！！');pause(30);queue('mgsFatherPulse',2);speak('ア……。');speak('ア゛……ア゛ァ……！！');pause(30);if(on().main){queue('mgsV31FatherClearPage');speak('もう……やだ……。','サヤカ');speak('サヤカ！！ 構えろ！！','謎の男');speak('……これ以上、苦しませるな。','謎の男');}queue('mgsFatherFlash');queue('mgsFatherTransform',b);if(on().main)queue('mgsV46FatherPhase2Bgm');queue('mgsFatherFlashWait');}
function summonVisual(b){anim(b,46);queue('mgsFatherFade',b,true);queue('waitForEffect');text('カノンの幻影が現れた');}
function vanishVisual(b,bossBattler,natural){waitD(bossBattler);anim(b,54);queue('mgsFatherFade',b,false);queue('waitForEffect');if(natural){text('カノンの幻影が消えた');pause(45);MGSFatherEffects.status(bossBattler,'grief');text(`${label('father2')}はその場にうなだれた`);}}
function lose(k,n){const b=unit(k),v=Math.min(b.hp,Math.max(0,even(n)));if(v)b.gainHp(-v);return v;}
function heal(k,n,mp=0,visual=true){const b=unit(k);if(!b.isAlive())return [0,0];const h=Math.min(n,b.mhp-b.hp),m=Math.min(mp,b.mmp-b.mp);if(h){b.gainHp(h);if(visual)MGSRecoveryVisual.queue(b,h);}if(m){b.gainMp(m);text(`${label(k)}のMPが${m}回復した！`);}return [h,m];}
function damage(a,d,p=1,ignore=0){const df=unit(d).def*(tags(d).break>0?.75:1);return Math.max(1,even(Math.max(1,2*unit(a).atk-df*(1-ignore))*p*(.95+Math.random()*(1.05-.95))));}
function popup(k,n){if(n<=0)return;const b=unit(k);BattleManager._logWindow?.push('mgsPrisonCounterDamage',b,n);text(`${label(k)}は${n}のダメージを受けた！`);if(b.isDead()&&!(on().phase===1&&k==='father'))BattleManager._logWindow?.push('performCollapse',b);}
function hite(a,d,p=1,ignore=0,action=null){const s=on();if(!unit(d)?.isAlive())return 0;let n=damage(a,d,p,ignore);if(s.phase===2&&d==='father2'){if(activePhantom())n=even(n*.38);if(s.grief)n=even(n*1.8);else if(s.rage)n=even(n*.42);n=MGSBattleDifficulty.outgoing(21,n);}const v=lose(d,n);event('hit',{actor:a,target:d,amount:v});popup(d,v);
 if(s.phase===1&&v>0&&(!action||!s.counted.has(action))){if(action)s.counted.add(action);s.count++;s.hate=HATE[Math.min(5,s.count)];event('hate',{count:s.count,rate:s.hate});if(s.count<=5){MGSFatherEffects.status(unit(d),s.count===5?'hateMax':'hate');text(s.count===1?'カノンパパの目に憎悪が宿った':s.count===5?'カノンパパの中で憎悪が爆発した':'カノンパパの中で憎悪が膨らんでいく');}}
 else if(s.phase===2&&d==='phantom'&&v){s.rage=Math.max(s.rage,unit(d).isAlive()?3:99);s.nextfocus=a;s.phantomHit=true;if(!unit(d).isAlive())s.phantomKilled=true;if(action)s.phantomCounterAction=action;}
 else if(s.phase===2&&d==='father2'&&v&&a!==s.focus)s.nextfocus=a;
 return v;}
function hitp(a,d,p,visual=null){const s=on();if(!unit(a)?.isAlive()||!unit(d)?.isAlive())return;const c=s.counter[d];if(s.phase===2){if(!MGSFatherEffects.hit(unit(d),visual||'focus'))MGSVisualHp.animation(unit(a),[unit(d)],$dataSkills[84]?.animationId??-1);p*=stats()[3];if(s.guard[d]||c)p*=1.4;}if(s.phase===1)MGSFatherEffects.hit(unit(d),s.plan==='smash'?'smash':'break');let n=even(damage(a,d,p)*(s.guard[d]??1));if(c)n=even(n*.62);n=MGSBattleDifficulty.incoming(21,n,s.phase===2&&s.rage>0&&s.rage<90);if(s.cover===d&&d!=='M'&&unit('M').isAlive()){const part=even(n*MGSBattleSkillGrowth.value(unit('M'),23,s.gear==='upgrade'?.485:.45)),q=lose('M',part);n-=part;if(q){s.coverHits++;event('cover',{target:d,amount:q});text(`${label('M')}が${q}ダメージを肩代わりした！`);popup('M',q);}}const v=lose(d,n);event('hit',{actor:a,target:d,amount:v});popup(d,v);if(c&&unit(d).isAlive()&&unit(a).isAlive()){if(s.main)BattleManager._logWindow?.push('mgsV26ActionName','反撃');else text(`${label(d)}の反撃！`);BattleManager._logWindow?.push('showAnimation',unit(d),[unit(a)],-1);MGSVisualHp.waitAnimation();hite(d,a,c);}}
function phantomCounter(a,action){const s=on();if(s.phantomCounterAction!==action)return;s.phantomCounterAction=null;if(s.phase!==2||!unit('father2').isAlive()||!unit(a)?.isAlive())return;s.counterThisTurn=true;event('rage',{turns:s.rage,target:a});waitD(unit('phantom'));MGSFatherEffects.status(unit('father2'),'rage');text(`${label('father2')}が激昂した`);queue('mgsV31FatherClearPage');queue(s.main?'mgsV26ActionName':'addText','反撃');queue('mgsV04EnemyForward',unit('father2'));queue('waitForMovement');event('phantomCounter',{target:a,power:2.05});hitp('father2',a,2.05,'rage');queue('mgsV04EnemyReturn',unit('father2'));queue('waitForMovement');queue('mgsV31FatherClearPage');}
function begin(){const s=on();s.turn++;s.pt++;s.ended=false;s.guard={};s.counter={};s.cover=null;s.nextfocus=null;s.events=[];s.enemyDone=false;s.counterThisTurn=false;s.phantomCounterAction=null;if(!alive(P).length)return;
 if(s.phase===1){if(s.pt===1)intro();s.focus=s.pt%4===1||s.pt%4===2?'S':'M';s.plan=s.pt%2===0?'self':s.pt%4===3?'break':'smash';return;}
 if(!s.summoned&&rate('father2')<=.63){s.summoned=true;s.phantomAge=0;const f=unit('phantom');hold(f,'hidden');f.appear();f.recoverAll();event('summon');summonVisual(f);}
 if(!unit(s.focus).isAlive()){s.focus=alive(P)[0];s.streak=0;}s.plan=s.grief?'grief':s.rage?'rage':'focus';}
function transition(){const s=on();if(s.phase===1&&unit('father').isDead()&&alive(P).length){s.phase=2;s.pt=0;s.focus='S';s.phase1Turns=s.turn;s.phase1PartyHp=P.reduce((n,k)=>n+unit(k).hp,0);const b=unit('father2');b.clearActions();hold(b,'transform');b.transform(27);b.recoverAll();b.clearEffect?.();b.clearResult();event('transform',{count:s.count,hate:s.hate,stats:stats().slice()});transformVisual(b);text('カノンパパの肉体が変貌した！');if(s.hate===100)text('憎悪がその全身を覆っている');}
 else if(s.phase===2&&unit('father2').isDead()&&activePhantom()){const f=unit('phantom');hold(f,'visible');lose('phantom',f.hp);f.hide();event('phantomEnd');vanishVisual(f,unit('father2'),false);}}
function enemy(){const s=on(),a=boss();if(s.enemyDone||!unit(a).isAlive()||!alive(P).length)return;s.enemyDone=true;if(s.phase===1){if(s.plan==='self'){const i=s.selfHits.length,range=[[80,90],[120,130],[150,160]][i],roll=range?range[0]+Math.floor(Math.random()*(range[1]-range[0]+1)):unit(a).hp;const v=lose(a,roll);s.selfHits.push(v);event('self',{amount:v,roll});MGSFatherEffects.hit(unit(a),'self');popup(a,v);text('カノンパパは自らの体を傷つけた');if(unit(a).isAlive()&&(i===1||i===2)){waitD(unit(a));if(i===1){speak('はや…く……。');speak('おれ…じゃ……なくなる……。');}else{speak('は…や……。ひ…。');speak('コロ……シ…テ…。');}}}else{const d=unit(s.focus).isAlive()?s.focus:weak();s.phase1EnemyHits++;hitp(a,d,s.plan==='smash'?1.15:.85);if(s.plan==='break'&&unit(d).isAlive()&&!s.guard[d]){tags(d).break=3;MGSFatherEffects.status(unit(d),'down');text(`${label(d)}の防御が崩れた！`);}}return;}
 const active=activePhantom();if(active){s.phantomAge++;const [v]=heal(a,stats()[4],0,false);event('phantomHeal',{amount:v,age:s.phantomAge});queue('showAnimation',unit('phantom'),[unit(a)],38);queue('mgsPrisonWaitAnimation');if(v>0){queue('mgsFatherRecovery',unit(a),v);waitD(unit(a));}text(`カノンの幻影が${label('father2')}を癒やした`);}
 if(s.grief){s.grief--;}else if(!s.counterThisTurn){queue('mgsV04EnemyForward',unit(a));queue('waitForMovement');const d=unit(s.focus).isAlive()?s.focus:weak();const power=Math.min(1.65,.76+.29*s.streak)*(s.rage?2.05:1)*(active?1.16:1);hitp(a,d,power*(s.guard[d]||s.counter[d]? .68:1.05),s.rage?'rage':'focus');if(s.rage||s.streak>=2){if(unit(a).isAlive()&&unit(d).isAlive())waitD(unit(d));hitp(a,d,s.rage?1.05:.54,s.rage?'rageFollow':'follow');}queue('mgsV04EnemyReturn',unit(a));queue('waitForMovement');s.streak++;}if(s.plan!=='grief'&&s.nextfocus&&s.nextfocus!==s.focus){s.focus=s.nextfocus;s.streak=0;s.switches++;event('focus',{target:s.focus});text(`${label('father2')}は${label(s.focus)}へ向き直った！`);}
 if(s.rage&&s.rage<90)s.rage--;if(active&&s.phantomAge>=3){const f=unit('phantom');hold(f,'visible');lose('phantom',f.hp);f.hide();s.grief=2;s.rage=0;s.natural=true;event('natural');waitD(unit('S'));waitD(unit('M'));vanishVisual(f,unit(a),true);}}
function finish(){const s=on();if(!s||s.ended||!s.turn)return;transition();s.ended=true;for(const k of alive(P))if(tags(k).break>0)tags(k).break--;}
// Use the existing lab's real skills, but never change production troop data.
let selectedGear='base';
const setup=BattleManager.setup;BattleManager.setup=function(id){this._mgsFather=null;setup.apply(this,arguments);if(id!==21||(!lab()&&!main()))return;const party=$gameParty.battleMembers().map(b=>b.actorId());if((main()?(party.length!==2||!P.every(k=>party.includes(ACT[k]))):party.join()!=='1,5')||$gameTroop.members().map(b=>b.enemyId()).join()!=='26'||!$dataEnemies[27]?.battlerName||!$dataEnemies[31]?.battlerName)return;
 const f=new Game_Enemy(31,115,220);f.hide();$gameTroop._enemies.push(f);this._mgsFather={...(main()?{main:true}:{}),turn:0,pt:0,phase:1,count:0,hate:0,focus:'S',streak:0,nextfocus:null,gear:main()?'base':selectedGear,plan:'smash',guard:{},counter:{},cover:null,tags:{S:{},M:{},father:{},father2:{},phantom:{}},summoned:false,phantomAge:0,rage:0,grief:0,natural:false,phantomHit:false,phantomKilled:false,selfHits:[],phase1EnemyHits:0,phase1Turns:0,phase1PartyHp:0,coverHits:0,switches:0,events:[],ended:true,rewarded:false,counted:new WeakSet()};for(const k of P){unit(k).changeLevel(5,false);unit(k).recoverAll();}unit('father').recoverAll();f.recoverAll();f.hide();this._preemptive=false;this._surprise=false;};
const troop=Game_Troop.prototype.troop;Game_Troop.prototype.troop=function(){const t=troop.apply(this,arguments);return on()&&this._troopId===21?{...t,pages:on().main?t.pages.filter(p=>p.conditions.turnValid&&p.conditions.turnA===0&&p.conditions.turnB===0&&!p.conditions.enemyValid&&!p.conditions.actorValid&&!p.conditions.switchValid&&!p.conditions.turnEnding).map(p=>({...p,list:p.list.filter(c=>c.code!==333)})):[]}:t;};
const param=Game_BattlerBase.prototype.param;Game_BattlerBase.prototype.param=function(i){if(on()&&[0,1,2,3,6].includes(i)){const k=key(this);if(on().main&&P.includes(k))return param.apply(this,arguments);const v=P.includes(k)?(this.level>=6?NEXT[k]:STATS[on().gear][k]):k==='father'?[700,0,43,26,11]:k==='father2'?[stats()[0],0,stats()[1],stats()[2],14]:k==='phantom'?[90,0,0,10,25]:null;if(v)return v[[0,1,2,3,6].indexOf(i)];}return param.apply(this,arguments);};
const ename=Game_Enemy.prototype.name;Game_Enemy.prototype.name=function(){return on()?label(key(this)):ename.apply(this,arguments);};
const input=BattleManager.startInput;BattleManager.startInput=function(){if(on())begin();return input.apply(this,arguments);};
const make=Game_Enemy.prototype.makeActions;Game_Enemy.prototype.makeActions=function(){if(!on())return make.apply(this,arguments);Game_Battler.prototype.makeActions.call(this);this._actions=[];if(this.index()===0&&this.canMove()){const a=new Game_Action(this);a.setSkill(MODES[on().plan]);a.setTarget(0);this._actions=[a];}this.setActionState('waiting');};
const sk=Game_Actor.prototype.skills;Game_Actor.prototype.skills=function(){return on()&&known[key(this)]?known[key(this)].filter(i=>i>2).map(i=>$dataSkills[i]):sk.apply(this,arguments);};
const types=Game_Actor.prototype.skillTypes;Game_Actor.prototype.skillTypes=function(){return on()&&known[key(this)]?[2]:types.apply(this,arguments);};
const valid=Game_BattlerBase.prototype.meetsSkillConditions;Game_BattlerBase.prototype.meetsSkillConditions=function(i){if(on())return !!i&&(known[key(this)]?.includes(i.id)||this.isEnemy()&&Object.values(MODES).includes(i.id))&&this.meetsUsableItemConditions(i)&&this.canPaySkillCost(i);return valid.apply(this,arguments);};
const items=Game_BattlerBase.prototype.meetsItemConditions;Game_BattlerBase.prototype.meetsItemConditions=function(i){if(on())return P.includes(key(this))&&!!i&&MGSRecoveryItems.valid(i.id)&&this.meetsUsableItemConditions(i)&&$gameParty.hasItem(i);return items.apply(this,arguments);};
function priority(a){if(a.isEnemy())return 3;const i=a.currentAction()?.item();if(!i)return 4;if(DataManager.isItem(i)||i.id===3)return 1;if([2,13,22,23].includes(i.id))return 0;return 2;}
const orders=BattleManager.makeActionOrders;BattleManager.makeActionOrders=function(){if(!on())return orders.apply(this,arguments);this._actionBattlers=[...$gameParty.battleMembers(),unit(boss())].sort((a,b)=>priority(a)-priority(b)||b.agi-a.agi);};
const turn=BattleManager.processTurn;BattleManager.processTurn=function(){const s=on(),b=this._subject;if(s&&b?.isActor()&&DataManager.isSkill(b.currentAction()?.item())&&[1,11,12,21].includes(b.currentAction()?.item()?.id)&&!unit(boss()).isAlive())b.clearActions();return turn.apply(this,arguments);};
const target=Game_Action.prototype.targetsForAlive;Game_Action.prototype.targetsForAlive=function(u){if(on()&&this.subject().isEnemy()){const s=on();if([83,85].includes(this.item()?.id))return [this.subject()];const t=unit(s.focus).isAlive()?s.focus:weak();return t?[unit(t)]:[];}return target.apply(this,arguments);};
const apply=Game_Action.prototype.apply;Game_Action.prototype.apply=function(b){const s=on();if(!s)return apply.apply(this,arguments);const a=key(this.subject()),d=key(b),i=this.item(),id=i.id;this.subject().clearResult();b.clearResult();if(!unit(a)?.isAlive()||!b.isAlive())return;if(this.subject().isEnemy())enemy();else if(DataManager.isItem(i)){const v=MGSRecoveryItems.spec(id);if(v)heal(d,v.hp,v.mp);}else if(id===2||id===13)s.guard[a]=id===2?.5:MGSBattleSkillGrowth.value(unit(a),13,s.gear==='upgrade'?.278:.32);else if(id===22)s.counter[a]=MGSBattleSkillGrowth.value(unit(a),22,s.gear==='upgrade'?1.055:.95);else if(id===23){if(d!==a)s.cover=d;else s.guard[a]=.5;}else if(id===3)heal(d,70);else if(unit(boss()).isAlive()){const high=s.gear!=='base';hite(a,d,MGSBattleSkillGrowth.power(unit(a),id,{11:high?.757:.68,12:s.gear==='upgrade'?.576:.52,21:1.08}[id]??1),id===21?MGSBattleSkillGrowth.value(unit(a),21,high?.438:.35):0,this);}this.updateLastTarget(b);};
const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){if(!on())return invoke.apply(this,arguments);this._logWindow.push('pushBaseLine');this._action.apply(b);if(a.isActor()&&this._targets.length===0)phantomCounter(key(a),this._action);a.setLastTarget(b);this._logWindow.push('popBaseLine');};
const end=BattleManager.endTurn;BattleManager.endTurn=function(){if(on())finish();return end.apply(this,arguments);};
const check=BattleManager.checkBattleEnd;BattleManager.checkBattleEnd=function(){if(on()&&this._phase){if($gameParty.isAllDead())finish();else if(unit(boss()).isDead()){if(on().phase===1)return false;finish();}}return check.apply(this,arguments);};
const regen=Game_Battler.prototype.regenerateAll;Game_Battler.prototype.regenerateAll=function(){if(!on())return regen.apply(this,arguments);};
const reward=BattleManager.gainRewards;BattleManager.gainRewards=function(){if(!on())return reward.apply(this,arguments);if(!on().rewarded){on().rewarded=true;for(const k of P){on().tags[k]={};unit(k).changeLevel(6,false);unit(k).recoverAll();}}};
// Prevent unused original troop loot from appearing in the lab victory UI.
const rewards=BattleManager.makeRewards;BattleManager.makeRewards=function(){if(!on())return rewards.apply(this,arguments);this._rewards={gold:0,exp:0,items:[]};};
const term=Scene_Battle.prototype.terminate;Scene_Battle.prototype.terminate=function(){try{return term.apply(this,arguments);}finally{stopFatherWave();BattleManager._mgsFather=null;}};
if(typeof Window_BattleLog!=='undefined'){
 const lp=Window_BattleLog.prototype;
 lp.mgsV31FatherResultPage=function(lines){this._lines=lines.slice(0,2);this.refresh();this._waitCount=MGSBattleMessageTiming.result;};
 lp.mgsV31FatherClearPage=function(){this._lines=[];this.refresh();};
 lp.mgsFatherSpeak=function(t,speaker='カノンパパ',introEnd=false){$gameMessage.setFaceImage('',0);$gameMessage.setSpeakerName(speaker);$gameMessage.setBackground(0);$gameMessage.setPositionType(2);$gameMessage.add(t);this.setWaitMode(introEnd?'mgsFatherIntroMessage':'mgsFatherMessage');
  if(introEnd&&on()?.main&&SceneManager._scene instanceof Scene_Battle)SceneManager._scene._mgsFatherIntroUiPending=true;
 };
 // Queue audio commands rather than playing immediately when combat state changes.
 lp.mgsV47FatherCrossfade=function(){if(on()?.main){startFatherWave();AudioManager.fadeOutBgm(2);}};
 lp.mgsV46FatherStopBgm=function(){if(on()?.main)AudioManager.stopBgm();};
 lp.mgsV46FatherPhase2Bgm=function(){if(on()?.main&&on().phase===2){stopFatherWave();playFatherBgm(2);}};
 lp.mgsFatherPause=function(n){this._mgsFatherFrames=globalThis.MGSBattleLab?.fatherFast?.()?Math.min(n,6):n;this.setWaitMode('mgsFatherFrames');};
 const wait=lp.updateWaitMode;lp.updateWaitMode=function(){if(this._waitMode==='mgsFatherMessage'||this._waitMode==='mgsFatherIntroMessage'){
  if($gameMessage.isBusy())return true;
  if(this._waitMode==='mgsFatherIntroMessage'){
   const w=SceneManager._scene?._messageWindow;
   if(w?.isClosed&&!w.isClosed())return true;
  }
  this._waitMode='';return false;
 }if(this._waitMode==='mgsFatherFrames'){if(this._mgsFatherFrames-->0)return true;this._waitMode='';return false;}return wait.apply(this,arguments);};
 // V48: synchronize the approved V05-A SE with the existing visuals without adding waits.
 const v48FatherUpdate=lp.update;
 lp.update=function(){
  if(this._mgsV48FatherHeartbeatFrames>0){
   if(!on()?.main)this._mgsV48FatherHeartbeatFrames=0;
   else if(--this._mgsV48FatherHeartbeatFrames===0)AudioManager.playSe({name:'SE_HeavyPunchImpact_LV0',volume:42,pitch:90,pan:0});
  }
  return v48FatherUpdate.apply(this,arguments);
 };
 lp.mgsFatherPulse=function(n){
  $gameScreen.startFlash([160,25,25,100],24);$gameScreen.startShake(n===1?2:5,5,n===1?24:45);
  if(on()?.main){
   if(n===1){AudioManager.playSe({name:'SE_HeavyPunchImpact_LV0',volume:70,pitch:72,pan:0});this._mgsV48FatherHeartbeatFrames=12;}
   else if(n===2)AudioManager.playSe({name:'SE_BodyMutation',volume:69,pitch:100,pan:0});
  }
 };
 lp.mgsFatherFlash=function(){$gameScreen.startFlash([255,255,255,255],60);if(on()?.main)AudioManager.playSe({name:'SE_TransformationFlash',volume:80,pitch:100,pan:0});};
 lp.mgsFatherFlashWait=function(){this._mgsFatherFrames=60;this.setWaitMode('mgsFatherFrames');};
 lp.mgsFatherTransform=function(b){delete b._mgsFatherVisualHold;const sp=this._spriteset?.findTargetSprite(b);if(sp){sp._effectType=null;sp._effectDuration=0;sp.updateBitmap();sp._appeared=true;sp.revertToNormal();}};
 lp.mgsFatherFade=function(b,appear){delete b._mgsFatherVisualHold;const sp=this._spriteset?.findTargetSprite(b);if(sp){b.clearEffect();sp.startEffect(appear?'appear':'disappear');if(appear)sp.opacity=0;}};
 lp.mgsFatherRecovery=function(b,n){if(n<=0)return;b.clearResult();const r=b.result();r.used=true;r.success=true;r.hpAffected=true;r.hpDamage=-n;const sp=this._spriteset?.findTargetSprite(b);if(sp?.createDamageSprite){sp.createDamageSprite();b.clearDamagePopup();b.clearResult();}else this.popupDamage(b);this.performRecovery(b);this.wait();};
}
if(typeof Sprite_Enemy!=='undefined'){
 const bitmap=Sprite_Enemy.prototype.updateBitmap; if(bitmap)Sprite_Enemy.prototype.updateBitmap=function(){if(on()&&this._enemy?._mgsFatherVisualHold==='transform')return;return bitmap.apply(this,arguments);};
 const effect=Sprite_Enemy.prototype.setupEffect; if(effect)Sprite_Enemy.prototype.setupEffect=function(){const h=on()&&this._enemy?._mgsFatherVisualHold;if(h){if(h==='transform'&&this._appeared&&this._enemy.isEffectRequested()){this.startEffect(this._enemy.effectType());this._enemy.clearEffect();}return;}return effect.apply(this,arguments);};
}
// Input must not open during queued dialogue or the summon sequence (startInput queues both).
// V56: V55 real capture showed status opening 1F before input and sliding
// from idle-center x=96 while visible. Position it while closed; start all
// initial command UI windows together using their native 8F opening.
const statusVisibility=Scene_Battle.prototype.updateStatusWindowVisibility;
if(statusVisibility)Scene_Battle.prototype.updateStatusWindowVisibility=function(){
 if(this._mgsFatherIntroUiPending&&on()?.main&&on().phase===1){
  this._statusWindow.close();
  this._statusWindow.x=this.statusWindowRect().x;
  return;
 }
 return statusVisibility.apply(this,arguments);
};
for(const name of ['startPartyCommandSelection','startActorCommandSelection']){
 const select=Scene_Battle.prototype[name];
 if(!select)continue;
 Scene_Battle.prototype[name]=function(){
  if(this._mgsFatherIntroUiPending&&on()?.main&&on().phase===1){
   this._mgsFatherIntroUiPending=false;
   this._statusWindow.x=this.statusWindowRect().x;
   this._statusWindow.open();
   const w=this._mgsFatherPreview;
   if(w){w.openness=0;w.open();}
  }
  return select.apply(this,arguments);
 };
}
const inputVisibility=Scene_Battle.prototype.updateInputWindowVisibility;
if(inputVisibility)Scene_Battle.prototype.updateInputWindowVisibility=function(){if(on()&&BattleManager._logWindow?.isBusy()){this.closeCommandWindows();this.hideSubInputWindows();return;}return inputVisibility.apply(this,arguments);};
const create=Scene_Battle.prototype.createAllWindows;Scene_Battle.prototype.createAllWindows=function(){create.apply(this,arguments);if(on()){const name=$dataEnemies[27].battlerName;if(typeof ImageManager!=='undefined'){if($gameSystem.isSideView())ImageManager.loadSvEnemy(name);else ImageManager.loadEnemy(name);}const w=new Window_Base(new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(on().main?2:3,false)));w.hide();this.addWindow(w);this._mgsFatherPreview=w;}};
const vis=Scene_Battle.prototype.updateVisibility;Scene_Battle.prototype.updateVisibility=function(){vis.apply(this,arguments);const w=this._mgsFatherPreview,s=on();if(!w)return;if(!s||!BattleManager.isInputting()||$gameMessage.isBusy()||BattleManager._logWindow?.isBusy()){w.hide();return;}if(MGSBattlePreviewCovered(this)){w.hide();return;}w.y=0;const lines=[s.plan==='self'?'カノンパパは自分の腕を押さえている':s.plan==='grief'?`${label(boss())}はうなだれている`:`${label(boss())}は${label(s.focus)}を睨んでいる`];if(activePhantom())lines.push('カノンの幻影が寄り添っている');const hash=lines.join('|');if(w._key!==hash){w._key=hash;w.contents.clear();w.resetFontSettings();lines.forEach((l,i)=>w.drawText(l,0,i*w.lineHeight(),w.innerWidth));}w.show();};
if(typeof Window_BattleActor!=='undefined'){const enabled=Window_BattleActor.prototype.isCurrentItemEnabled;Window_BattleActor.prototype.isCurrentItemEnabled=function(){if(on()){const a=BattleManager.inputtingAction(),t=this.actor(this.index());if(!t?.isAlive()||a?.item()?.id===23&&t===a.subject())return false;}return enabled.apply(this,arguments);};}
const gauges=Window_BattleStatus.prototype.placeBasicGauges;Window_BattleStatus.prototype.placeBasicGauges=function(a,x,y){if(!on())return gauges.apply(this,arguments);this.placeGauge(a,'hp',x,y);this.placeGauge(a,'mp',x,y+this.gaugeLineHeight());};
function snapshot(){const s=on();if(!s)return null;const data=k=>{const b=unit(k);return {hp:b.hp,mp:b.mp,maxHp:b.mhp,maxMp:b.mmp,atk:b.atk,def:b.def,level:b.level};};return JSON.parse(JSON.stringify({...s,counted:undefined,party:Object.fromEntries(P.map(k=>[k,data(k)])),enemies:Object.fromEntries([boss(),...(s.summoned?['phantom']:[])].map(k=>[k,data(k)]))}));}
function choose(mode){const s=on(),ps=alive(P),w=weak(),cmd={};if(!w||!unit(boss()).isAlive())return cmd;const m=/^father_(\d+)(?:_(safe|smart|counter|cover)_(early|self)_(normal|skill))?$/.exec(mode),wanted=m?Number(m[1]):0,policy=m?(m[2]||'safe'):mode.replace(/^father_/,'');const timing=m?.[3]||'early',attack=m?.[4]||'normal';const offense=(k,t,reserve=8,skill=true)=>[skill&&unit(k).mp>=reserve+3?(k==='S'?11:21):1,t];const defense=(k,prefer=true)=>[k==='S'&&prefer&&unit(k).mp>=7?13:2,k];const active=activePhantom(),d=unit(s.focus).isAlive()?s.focus:w;
 if(policy==='blind'){if(rate(w)<.55){const hs=ps.filter(k=>unit(k).mp>=4).sort((a,b)=>unit(b).mp-unit(a).mp);if(hs.length)cmd[hs[0]]=[3,w];}for(const k of ps)if(!cmd[k])cmd[k]=offense(k,boss(),0);return cmd;}
 if(s.phase===1){if(s.plan==='self'){for(const k of ps)cmd[k]=rate(k)<.78&&unit(k).mp>=4?[3,k]:[2,k];}else{for(const k of ps)cmd[k]=defense(k,false);for(const k of ps)if(k!==d&&rate(w)<.78&&unit(k).mp>=4)cmd[k]=[3,w];}if(s.count<wanted&&(timing==='early'||s.plan==='self')){let left=wanted-s.count;for(const k of ps){if(left--<=0)break;cmd[k]=attack==='normal'?[1,'father']:offense(k,'father',0);}}return cmd;}
 if(active&&policy==='kill')return Object.fromEntries(ps.map(k=>[k,offense(k,'phantom',0)]));if(policy==='noswitch'&&!s.grief)return Object.fromEntries(ps.map(k=>[k,rate(k)<.55&&unit(k).mp>=4?[3,k]:k===s.focus?offense(k,'father2',4):[2,k]]));if(s.grief)return Object.fromEntries(ps.map(k=>[k,offense(k,'father2',0)]));
 const other=ps.find(k=>k!==d);cmd[d]=defense(d,false);if(other){if((rate(w)<(policy==='safe'?.72:.62)&&unit(other).mp>=4&&s.streak===0)||(rate(d)<.55&&unit(other).mp>=4&&s.streak<2))cmd[other]=[3,w];else cmd[other]=offense(other,'father2',active?12:4,!active);if(policy==='cover'&&d==='S'&&rate(d)<.55&&s.streak>=1&&unit(other).mp>=7&&rate(other)>.60)cmd[other]=[23,'S'];if(w===other&&rate(w)<.32&&unit(d).mp>=4&&s.streak===0&&rate(d)>.80&&cmd[other][0]!==3)cmd[d]=[3,w];else if(d==='S'&&s.streak>=1&&unit(d).mp>=7)cmd[d]=defense(d);else if(d==='M'&&s.streak>=1&&unit(d).mp>=7&&policy==='counter')cmd[d]=[22,d];}
 if(policy==='cover'&&ps.length===2){if(s.focus==='S'&&s.streak===0&&!s.coverHits&&unit('M').mp>=7&&rate('M')>.65){cmd.S=[2,'S'];cmd.M=[23,'S'];}else if(cmd.M?.[0]===23){cmd.M=offense('M','father2',4,!active);if(unit('S').mp>=4&&rate('S')>.55&&s.streak===0)cmd.S=[3,'S'];}}return cmd;}
MGSRescueBridge.fatherFinish=()=>{if(on()?.phase===2)transition();};
BattleManager._mgsFatherApi=Object.freeze({version:'V27',active:on,snapshot,unit,actorKey:key,choose,setGear:g=>{if(lab()&&STATS[g]){selectedGear=g;return true;}return false;},gear:()=>selectedGear,resetGear:()=>{selectedGear='base';}});
})();
// Main V35: enable the validated brothers module on Map149; keep Map007 lab settings.
(()=>{
'use strict';
const P=['S','M'],E=['B','D'],ACT={S:1,M:5},N=[...P,...E];
const C=Object.freeze({hpB:600,hpD:520,power:.12,defPower:.08,down:.04,regenRate:.01,extra:.05,status:.55,normalB:.36,normalD:.29,soloB:.33,soloD:.36,cloneB:.19,soloCloneB:.22,cloneD:.23,coat:.9,steal:.65,mug:.90,poison:.05,bleed:.03,debuff:.2,extraHp:.005,bonus:.55,heal:70});
const ST={base:{S:[150,54,36,25,38],M:[205,64,49,34,29]},weapon:{S:[150,54,39,25,38],M:[205,64,52,34,29]},upgrade:{S:[159,56,39,27,39],M:[215,66,52,36,30]}};
const KNOWN={S:[1,2,3,11,12,13],M:[1,2,3,21,22,23]},STATUS=['poison','paralysis','confusion','bleed','atkdown','defdown'],SN={poison:'毒',paralysis:'麻痺',confusion:'混乱',bleed:'出血',atkdown:'攻撃力低下',defdown:'防御力低下'},BN=['攻撃力','防御力','自動回復力','行動回数'];
let gear='base';const on=()=>BattleManager._mgsBrothers||null,lab=()=>Utils.isOptionValid('test')&&$gameMap?.mapId()===7;
const main=()=>typeof $gameMap!=='undefined'&&$gameMap?.mapId()===149;
const unit=k=>P.includes(k)?$gameActors.actor(ACT[k]):E.includes(k)?$gameTroop.members()[E.indexOf(k)]:null;
const key=b=>!b?null:b.isActor()?P.find(k=>ACT[k]===b.actorId()):b._mgsV33Owner|| (b.index()===0?'B':b.index()===1?'D':null);
const alive=ks=>ks.filter(k=>unit(k)?.isAlive()),rate=k=>unit(k).hp/unit(k).mhp, label=k=>unit(k).name(),even=n=>BattleManager._mgsBattleCoreApi.rules.even(n),q=(...x)=>BattleManager._logWindow?.push(...x),text=t=>{if(!on()?.main||/^.+は[0-9]+のダメージを受けた！$/.test(t))return q('addText',t);if(/『.*』/u.test(t)){q('mgsV31FatherClearPage');q('mgsV39BrothersDialogue',t);return q('mgsV31FatherClearPage');}q('mgsV31FatherResultPage',[t.replace(/[！。…]+$/u,'')]);q('mgsV31FatherClearPage');},event=(type,d={})=>on().events.push({type,...d});
// Main V37: presentation-only helpers. The Map007 lab retains its original diagnostics.
const mainPage=(...lines)=>{q('mgsV31FatherResultPage',lines);q('mgsV31FatherClearPage');};
const narrate=(old,...lines)=>{if(on()?.main){if(lines.length)mainPage(...lines);}else text(old);};
const actionName=name=>{if(on()?.main){q('mgsV31FatherClearPage');q('mgsV26ActionName',name);}else text(name);};
const clearName=()=>{if(on()?.main)q('mgsV31FatherClearPage');};
const visual=k=>E.includes(k)&&slots(k).length?slots(k).slice():[unit(k)];
const count=id=>$gameParty.numItems($dataItems[id]),pick=a=>a[Math.floor(Math.random()*a.length)],other=(ps,k)=>ps.find(x=>x!==k)||k,has=(k,t)=>!!on().status[k]?.[t];
const slots=k=>on().groups[k],decoys=k=>$gameTroop.members().filter(b=>b._mgsV33Owner===k),isDecoy=b=>!!b?._mgsV30Decoy;
function layout(k){const s=on();q('mgsV30Layout',slots(k).slice(),unit(k),s.solo,s.positionsFor[k].size);q('waitForMovement');}
function cloneSet(k,n,upgrade=false){const s=on(),old=visual(k);s.groups[k]=[];s.positions[k]=new Map();const real=Math.floor(Math.random()*n),ds=decoys(k);for(let i=0,j=0;i<n;i++)slots(k).push(i===real?unit(k):ds[j++]);slots(k).forEach((b,i)=>s.positions[k].set(b,i));s.positionsFor[k]=new Map(s.positions[k]);for(const b of ds){if(slots(k).includes(b)){b.recoverAll();b.appear();}else b.hide();}s.lastClone[k]=s.turn;event(upgrade?'cloneUpgrade':'cloneSpawn',{actor:k,count:n});if(on().main){if(!upgrade)actionName('分身');}else text(`${label(k)}が${n}体に分身した！`);if(!upgrade){q('showAnimation',unit('D'),old,34);q('mgsPrisonWaitAnimation');}layout(k);if(on().main)mainPage(`${label(k)}が${n}体に分身した`);}
function vanish(b){const s=on(),k=key(b),i=slots(k).indexOf(b);if(i<0||!isDecoy(b))return;const pos=s.positions[k].get(b);slots(k).splice(i,1);s.positions[k].delete(b);b.hide();collapseClones([b]);event('cloneVanish',{actor:k,slot:pos,index:b.index()});if(slots(k).length===1)clearClones(k,true);}
function collapseClones(bs){if(!bs.length)return;q('mgsV32CollapseClones',bs.slice());q('waitForEffect');q('mgsV32FinishCollapse',bs.slice());}
function clearClones(k,silent=false){const s=on();if(!slots(k).length)return;const removed=slots(k).filter(isDecoy);s.groups[k]=[];s.positions[k].clear();s.positionsFor[k].clear();s.lastClone[k]=s.turn;for(const b of decoys(k))b.hide();if(!silent)text('分身が消えた！');collapseClones(removed);if(unit(k).isAlive())layout(k);}

function stats(k){const s=on(),v=P.includes(k)?(s.main?[0,1,2,3,6].map(i=>param.call(unit(k),i)):ST[s.gear][k]):k==='B'?[C.hpB,0,s.solo==='B'?74:64,36,15]:[C.hpD,45,s.solo==='D'?64:54,29,37],b=s.buffs[k];return [v[0],v[1],v[2]*Math.max(.1,1+C.power*b[0]-C.down*b[1])*(has(k,'atkdown')?1-C.debuff:1),v[3]*Math.max(.1,1+C.defPower*b[1]-C.down*b[0])*(has(k,'defdown')?1-C.debuff:1),v[4]*Math.max(.1,1-C.down*b[2])];}
function damage(a,d,mul,ignore=0){const x=stats(a),y=stats(d);return Math.max(1,even(Math.max(1,2*x[2]-y[3]*(1-ignore))*mul*(.95+.1*Math.random())));}
function lose(k,n,mask=false){const b=unit(k),v=Math.min(b.hp,Math.max(0,even(n)));if(v){const vs=mask?visual(k):[b];b.gainHp(-v);if(vs.length>1)q('mgsV30GroupHp',vs,v);else q('mgsPrisonCounterDamage',b,v);text(`${label(k)}は${v}のダメージを受けた！`);q('mgsPrisonWaitDamage',vs);if(b.isDead()){if(k==='D'&&unit('B').isAlive()&&!on().solo){text(`${label('D')}『……兄ちゃん……。』`);narrate(`${label('D')}は倒れ際、${label('B')}に最後の術を放った！`,`${label('D')}は最後の力を振り絞った`);event('lastCloneGift',{actor:'D',target:'B'});anim(unit('D'),visual('B'),34);}else if(k==='B'&&unit('D').isAlive()&&!on().solo){text(`${label('B')}『ディズ…逃げろ…！』`);}q('performCollapse',b);if(E.includes(k)){q('waitForEffect');clearClones(k,true);}}}return v;}
function heal(k,n,reason=""){const b=unit(k);if(!b?.isAlive())return 0;const v=Math.max(0,Math.min(n,b.mhp-b.hp));if(v){const vs=visual(k);if(on().main&&reason==='薬の効果で')q('mgsV38Regen',vs);b.gainHp(v);if(vs.length>1)q('mgsV30GroupHp',vs,-v);else MGSRecoveryVisual.queue(b,v);narrate(`${label(k)}のHPが${reason}${v}回復した！`);q('mgsPrisonWaitDamage',vs);}return v;}
function mpHeal(k,n){const b=unit(k),v=Math.max(0,Math.min(n,b.mmp-b.mp));if(v){b.gainMp(v);text(`${label(k)}のMPが${v}回復した！`);}return v;}
function anim(a,bs,id){q('showAnimation',a,bs,id);q('mgsPrisonWaitAnimation');}
function selectedSlot(act,d){const s=on();if(s.lastClone[d]!==act._mgsV35Epoch&&act._mgsV35Position!==undefined&&slots(d).length){return slots(d).find(b=>s.positions[d].get(b)===act._mgsV35Position)||null;}return act._mgsV30Slot??null;}
function phit(a,d,mul=1,ignore=0,slot=null,id=1){const s=on();if(!unit(a)?.isAlive()||!unit(d)?.isAlive())return 0;let b=unit(d);if(E.includes(d)&&slots(d).length){b=slots(d).includes(slot)?slot:pick(slots(d));const pos=s.positions[d].get(b);if(isDecoy(b)){anim(unit(a),[b],id===12?37:-1);q('mgsV30Miss',b);narrate('スカッ！');q('mgsPrisonWaitDamage',[b]);event('cloneMiss',{actor:a,target:d,slot:pos});vanish(b);return 0;}event('cloneBreak',{actor:a,target:d,slot:pos});anim(unit(a),[b],id===12?37:-1);const v=lose(d,MGSBattleDifficulty.outgoing(22,damage(a,d,mul,ignore)));clearClones(d);event('hit',{actor:a,target:d,amount:v,id});return v;}
 anim(unit(a),[b],id===12?37:-1);const v=lose(d,MGSBattleDifficulty.outgoing(22,damage(a,d,mul,ignore)));event('hit',{actor:a,target:d,amount:v,id});return v;}
function theft(d,body=null){const s=on();if(!unit('D').isAlive()||!unit(d).isAlive())return;const available=MGSRecoveryItems.ids.filter(id=>count(id)>0);if(!available.length)return;if(on().main&&!s.mug)actionName('ぬすむ');if(s.guard[d]){if(s.main)q('mgsV38Blocked',unit(d));event('stealBlocked',{target:d});text(`${label(d)}は持ち物を守った！`);return;}if(Math.random()>=(s.mug?C.mug:C.steal)){if(!s.mug)clearName();return;}const id=pick(available);$gameParty.loseItem($dataItems[id],1);const es=alive(E),v=MGSRecoveryItems.spec(id),total=v.hp||v.mp,values=es.map((_,i)=>Math.floor(total/es.length)+(i===es.length-1?total%es.length:0));if(s.main)q('mgsV38Steal',unit(d),body||unit('D'),$dataItems[id].iconIndex);if(s.main)mainPage(`${label('D')}が${$dataItems[id].name}を${s.mug?'奪った':'盗んだ'}`,es.length===2?'二人で分け合った':`${label('D')}は${$dataItems[id].name}を使った`);else{text(`${label('D')}が${$dataItems[id].name}を${s.mug?'ぶんどった':'盗んだ'}！`);text(es.length===2?'二人で分けて使った！':`${label('D')}はその場で使った！`);}anim(unit('D'),es.flatMap(visual),38);const actual=es.map((k,i)=>v.hp?heal(k,values[i]):mpHeal(k,values[i]));event('steal',{id,targets:es,values,actual,mug:s.mug});}
function statusApply(d){const s=on(),k=pick(STATUS);s.pending[d][k]=k==='bleed'?999:3;event('statusApply',{target:d,status:k});const id={poison:61,paralysis:66,confusion:65,bleed:0,atkdown:59,defdown:59}[k];if(id)anim(unit('B'),[unit(d)],id);else if(s.main)q('mgsV38Particles',unit(d),'#e83a47',true);if(s.main)queueIcons(d);narrate(`${label(d)}は${SN[k]}状態になった！（次ターンから有効）`,`${label(d)}${{poison:'は毒に侵された',paralysis:'は麻痺した',confusion:'は混乱した',bleed:'は出血した',atkdown:'の攻撃力が低下した',defdown:'の防御力が低下した'}[k]}`);}
function emul(a){return slots(a).length>1?(a==='B'?(on().solo?C.soloCloneB:C.cloneB):C.cloneD):on().solo?(a==='B'?C.soloB:C.soloD):(a==='B'?C.normalB:C.normalD);}
function ehit(a,d,coat,factor,body=null,first=true){const s=on();if(!unit(a).isAlive()||!unit(d)?.isAlive())return;const bs=body?[body]:visual(a);if(s.main){if(first){if(coat)actionName('薬刃');else if(a==='D'&&s.mug)actionName('ぶんどる');else if(factor<1)actionName('追撃');else clearName();}}else{if(coat)text(`${label(a)}はナイフに薬を塗った！`);if(coat)text('薬刃');else if(a==='D'&&s.mug)text('ぶんどる攻撃');else if(factor<1)text('追撃');}q('mgsV30Lunge',bs,22);q('waitForMovement');if(s.main&&coat)q('mgsV38Particles',unit(d),'#a67ad2',false);anim(body||unit(a),[unit(d)],coat?14:6);
 let n=even(damage(a,d,emul(a)*(coat?C.coat:1)*factor)*(s.guard[d]??1));const counter=s.counter.has(d);if(counter)n=even(n*.62);n=MGSBattleDifficulty.incoming(22,Math.max(1,n),false,coat||slots(a).length>1||factor<1);if(s.cover===d&&d==='S'&&unit('M').isAlive()){const share=lose('M',even(n*MGSBattleSkillGrowth.value(unit('M'),23,.45)));n-=share;event('cover',{target:d,amount:share});if(share)narrate(`${label('M')}がダメージを肩代わりした！`,`${label('M')}が${label(d)}をかばった`);}const v=lose(d,n);event('hit',{actor:a,target:d,amount:v,coat,factor,body:body?.index()??unit(a).index()});q('mgsV30Lunge',bs,0);q('waitForMovement');if(v&&unit(d).isAlive()&&coat&&!s.volleyCoat){s.volleyCoat=true;if(Math.random()<C.status)statusApply(d);}if(v&&a==='D'&&s.theftEnabled&&!s.volleyStolen){s.volleyStolen=true;theft(d,body);}if(v&&counter&&unit(d).isAlive()&&unit(a).isAlive()){if(s.main)actionName('反撃');else text(`${label(d)}の反撃！`);phit(d,a,MGSBattleSkillGrowth.value(unit(d),22,.95),0,null,22);clearName();}}
function drug(){const s=on(),es=alive(E);if(s.main)actionName('服薬');else{text(`${label('B')}は薬を飲んだ！`);if(es.length===2)text(`${label('D')}も薬を飲んだ！`);}anim(unit('B'),es.flatMap(visual),56);for(const a of es){const r=Math.random(),k=s.restrictedDrug?(r<.5?0:1):r<(1-C.extra)/3?0:r<(1-C.extra)*2/3?1:r<1-C.extra?2:3;s.buffs[a][k]++;event('drug',{actor:a,kind:k,stacks:s.buffs[a].slice()});if(s.main)q('mgsV38Aura',visual(a),k,false);if(s.main)mainPage(`${label(a)}の${['攻撃力が上がった','防御力が上がった','再生力が増した','動きが速くなった'][k]}`,`${label(a)}の${['防御力が低下した','攻撃力が低下した','動きが鈍くなった','身体が蝕まれる'][k]}`);else{text(`${label(a)}の${BN[k]}が上がった！`);text(`${label(a)}の${['防御力がわずかに低下した。','攻撃力がわずかに低下した。','敏捷性がわずかに低下した。','身体に負担がかかり始めた。'][k]}`);}}}
function begin(){const s=on();s.turn++;s.ended=false;s.events=[];s.guard={};s.counter=new Set();s.cover=null;s.stop={};s.done={};const es=alive(E),ps=alive(P);s.rageEntry=false;let entry=false;if(es.length===1&&!s.solo){s.solo=es[0];s.pt=0;entry=true;event('solo',{actor:s.solo,buffs:s.buffs[s.solo].slice()});if(s.solo==='B'){cloneSet('B',6,true);s.rageEntry=true;if(s.main){q('mgsV38Aura',visual('B'),0,true);mainPage(`${label('B')}は激昂した`);}else{text(`${label('B')}は激昂した！`);anim(unit('B'),visual('B'),57);}}else{text(`${label('D')}『に…兄ちゃん！！』`);anim(unit('D'),visual('D'),34);cloneSet('D',6,true);if(s.main){q('mgsV38Aura',visual('D'),0,true);mainPage(`${label('D')}は激昂した`);}else{text(`${label('D')}は激昂した！`);anim(unit('D'),visual('D'),57);}unit('D').gainMp(-Math.min(3,unit('D').mp));}}s.pt++;s.focus=ps[(s.turn-1)%Math.max(1,ps.length)]||'S';s.target={B:s.solo?s.focus:other(ps,s.focus),D:s.focus};const p4=(s.pt-1)%4+1,p3=(s.pt-1)%3+1;s.drink=es.includes('B')&&(s.solo==='B'?s.pt%2===0:p4===1||p4===3);s.restrictedDrug=!s.solo&&p4===1;s.coat=es.includes('B')&&(s.solo==='B'?s.pt%2===0:p4===4);s.spawn=es.includes('D')&&(s.solo==='D'?p3===1:p4===2);s.spawnDone=entry&&s.solo==='D';if(s.spawn&&!s.spawnDone){if(!s.solo&&unit('B').isAlive())cloneSet('B',3);cloneSet('D',s.solo==='D'?6:3);s.spawnDone=true;unit('D').gainMp(-Math.min(3,unit('D').mp));}s.mug=es.includes('D')&&!s.solo&&p4===4;s.theftEnabled=es.includes('D')&&(s.solo==='D'?p3===3:p4===1||p4===4);s.baseBudget={};s.budget={};for(const a of es){s.baseBudget[a]=a==='B'&&s.solo==='B'?2:1;s.budget[a]=s.baseBudget[a]+s.buffs[a][3];}s.mode=s.drink?'drug':s.coat?'coat':s.spawn?'clone':'normal';}
function actionCost(a){const s=on();return Number(a==='B'&&s.drink)+Number(a==='D'&&s.spawn&&!s.solo);}
function cloneAttackReduction(a){const s=on();return Number(a==='B'&&s.solo==='B'&&!s.drink&&slots(a).length>1);}
function actionCount(a){return Math.max(0,on().budget[a]-actionCost(a)-cloneAttackReduction(a));}
function enemy(a){const s=on();if(s.done[a]||!unit(a).isAlive()||!alive(P).length)return;s.done[a]=true;let n=actionCount(a),base=Math.max(0,s.baseBudget[a]-actionCost(a)-cloneAttackReduction(a));if(a==='B'&&s.drink)drug();if(a==='D'&&s.spawn&&!s.spawnDone){if(unit('B').isAlive())cloneSet('B',3);cloneSet('D',s.solo==='D'?6:3);s.spawnDone=true;unit(a).gainMp(-Math.min(3,unit(a).mp));}if(a==='B'&&s.stop[a]&&s.coat){n=Math.max(0,n-1);base=Math.max(0,base-1);narrate(`${label(a)}は体勢を崩し、薬物攻撃を妨害された！`,`${label(a)}の体勢が崩れた`);event('coatInterrupted',{actor:a});}for(let j=0;j<n;j++){if(!unit(a).isAlive()||!alive(P).length)break;const bodies=visual(a);s.volleyStolen=false;s.volleyCoat=false;for(let i=0;i<bodies.length;i++){const body=bodies[i],ps=alive(P);if(!unit(a).isAlive()||!ps.length)break;if(isDecoy(body)&&!slots(a).includes(body))continue;let d=ps.includes(s.target[a])?s.target[a]:ps[0];if((j+i)%2&&ps.length>1)d=other(ps,d);ehit(a,d,a==='B'&&s.coat,j<base?1:C.bonus,body,i===0);}clearName();}}

function finish(){const s=on();if(!s||s.ended||!s.turn)return;s.ended=true;if(!alive(P).length||!alive(E).length)return;for(const k of alive(P)){let n=0;if(has(k,'poison'))n+=Math.max(1,even(unit(k).mhp*C.poison));if(has(k,'bleed'))n+=Math.max(1,even(unit(k).mhp*C.bleed));if(n){narrate(`${label(k)}は${[has(k,'poison')?'毒':'',has(k,'bleed')?'出血':''].filter(Boolean).join('と')}に苦しんでいる`);if(s.main&&has(k,'poison'))q('mgsV38Dot',[unit(k)]);event('dot',{actor:k,amount:lose(k,n)});}for(const t of Object.keys(s.status[k]))if(t!=='bleed'&&--s.status[k][t]<=0){delete s.status[k][t];if(!s.pending[k][t])narrate(`${label(k)}の${SN[t]}が治った！`,t==='atkdown'?`${label(k)}の攻撃力が元に戻った`:t==='defdown'?`${label(k)}の防御力が元に戻った`:`${label(k)}の${SN[t]}が治った`);}Object.assign(s.status[k],s.pending[k]);s.pending[k]={};if(s.main)queueIcons(k);}for(const k of alive(E))if(s.buffs[k][3]){narrate(`${label(k)}の身体に薬の負担がかかっている`);if(s.main)q('mgsV38Dot',visual(k));event('drugCost',{actor:k,amount:lose(k,Math.max(1,even(unit(k).mhp*C.extraHp*s.buffs[k][3])),true)});}for(const k of alive(E)){if(!alive(P).length)break;const stacks=s.buffs[k][2];if(!stacks)continue;const amount=Math.max(1,even(unit(k).mhp*C.regenRate*stacks));const actual=heal(k,amount,"薬の効果で");event('drugRegen',{actor:k,stacks,amount,actual});}}
const setup=BattleManager.setup;BattleManager.setup=function(id){this._mgsBrothers=null;setup.apply(this,arguments);if(id!==22||(!lab()&&!main()))return;const party=$gameParty.battleMembers().map(b=>b.actorId());if((main()?(party.length!==2||!P.every(k=>party.includes(ACT[k]))):party.join()!=='1,5')||$gameTroop.members().map(b=>b.enemyId()).join()!=='28,29')return;this._mgsBrothers={...(main()?{main:true}:{}),turn:0,pt:0,solo:null,focus:'S',target:{},mode:'normal',gear:main()?'base':gear,events:[],guard:{},counter:new Set(),cover:null,stop:{},done:{},buffs:Object.fromEntries(N.map(k=>[k,[0,0,0,0]])),status:Object.fromEntries(N.map(k=>[k,{}])),pending:Object.fromEntries(N.map(k=>[k,{}])),groups:{B:[],D:[]},positions:{B:new Map(),D:new Map()},positionsFor:{B:new Map(),D:new Map()},known:new Set(),lastClone:{B:-100,D:-100},rageEntry:false,budget:{},baseBudget:{},drink:false,coat:false,spawn:false,spawnDone:false,mug:false,ended:true,rewarded:false};for(const k of E)for(let i=0;i<5;i++){const b=new Game_Enemy(unit(k).enemyId(),unit(k).screenX(),unit(k).screenY());b._mgsV30Decoy=true;b._mgsV33Owner=k;b.hide();$gameTroop._enemies.push(b);}for(const k of P){unit(k).changeLevel(6,false);unit(k).recoverAll();shownIcons.delete(unit(k));}for(const k of E)unit(k).recoverAll();this._preemptive=false;this._surprise=false;};
const troop=Game_Troop.prototype.troop;Game_Troop.prototype.troop=function(){const t=troop.apply(this,arguments);return on()&&!on().main&&this._troopId===22?{...t,pages:[]}:t;};
const param=Game_BattlerBase.prototype.param;Game_BattlerBase.prototype.param=function(i){if(on()&&[0,1,2,3,6].includes(i)){const k=key(this);if(N.includes(k))return even(stats(k)[[0,1,2,3,6].indexOf(i)]);}return param.apply(this,arguments);};
const input=BattleManager.startInput;BattleManager.startInput=function(){if(on())begin();return input.apply(this,arguments);};
const make=Game_Enemy.prototype.makeActions;Game_Enemy.prototype.makeActions=function(){if(!on())return make.apply(this,arguments);this.clearActions();if(!isDecoy(this)&&this.isAlive()){const a=new Game_Action(this);a.setSkill(41);a.setTarget(0);this._actions=[a];}this.setActionState('waiting');};
const makeActor=Game_Actor.prototype.makeActions;Game_Actor.prototype.makeActions=function(){makeActor.apply(this,arguments);if(!on()||!P.includes(key(this)))return;const k=key(this);if(has(k,'paralysis')){this.clearActions();this.setActionState('waiting');text(`${label(k)}は麻痺して動けない！`);}else if(has(k,'confusion')&&this.isAlive()){const a=new Game_Action(this);a.setAttack();this._actions=[a];this.setActionState('waiting');}};
const canInput=Game_BattlerBase.prototype.canInput;Game_BattlerBase.prototype.canInput=function(){const k=on()?key(this):null;return !(P.includes(k)&&(has(k,'paralysis')||has(k,'confusion')))&&canInput.apply(this,arguments);};
const sk=Game_Actor.prototype.skills;Game_Actor.prototype.skills=function(){return on()&&KNOWN[key(this)]?KNOWN[key(this)].filter(i=>i>2).map(i=>$dataSkills[i]):sk.apply(this,arguments);};
const types=Game_Actor.prototype.skillTypes;Game_Actor.prototype.skillTypes=function(){return on()&&KNOWN[key(this)]?[2]:types.apply(this,arguments);};
const valid=Game_BattlerBase.prototype.meetsSkillConditions;Game_BattlerBase.prototype.meetsSkillConditions=function(i){if(on())return !!i&&(KNOWN[key(this)]?.includes(i.id)||this.isEnemy()&&!isDecoy(this)&&i.id===41)&&this.meetsUsableItemConditions(i)&&this.canPaySkillCost(i);return valid.apply(this,arguments);};
const items=Game_BattlerBase.prototype.meetsItemConditions;Game_BattlerBase.prototype.meetsItemConditions=function(i){if(on())return P.includes(key(this))&&!!i&&MGSRecoveryItems.valid(i.id)&&this.meetsUsableItemConditions(i)&&$gameParty.hasItem(i);return items.apply(this,arguments);};
function priority(a){if(a.isEnemy())return on().pt===1&&on().solo?3:2;const i=a.currentAction()?.item();if(!i)return 3;if(DataManager.isItem(i)||i.id===3)return 1;if([2,13,22,23].includes(i.id))return 0;return 2;}
const orders=BattleManager.makeActionOrders;BattleManager.makeActionOrders=function(){if(!on())return orders.apply(this,arguments);this._actionBattlers=[...alive(P).map(unit),...alive(E).map(unit)].sort((a,b)=>priority(a)-priority(b)||stats(key(b))[4]-stats(key(a))[4]||N.indexOf(key(a))-N.indexOf(key(b)));};
const targetSet=Game_Action.prototype.setTarget;Game_Action.prototype.setTarget=function(i){targetSet.apply(this,arguments);if(on()&&this.subject()?.isActor()&&this.item()&&this.isForOpponent()){const b=$gameTroop.members()[i];this._mgsV30Slot=E.includes(key(b))&&slots(key(b)).includes(b)?b:null;this._mgsV30Target=key(b);this._mgsV35Position=on().positions[key(b)]?.get(b);this._mgsV35Epoch=on().lastClone[key(b)];}};
const makeTargets=Game_Action.prototype.makeTargets;Game_Action.prototype.makeTargets=function(){if(!on())return makeTargets.apply(this,arguments);const a=key(this.subject());if(E.includes(a))return alive(P).length?[unit(on().target[a])?.isAlive()?unit(on().target[a]):unit(alive(P)[0])]:[];if(has(a,'confusion')){const ts=alive(N).filter(k=>k!==a);return ts.length?[unit(pick(ts))]:[];}if(this.isForOpponent()){let d=this._mgsV30Target||key($gameTroop.members()[this._targetIndex]);if(!alive(E).includes(d))d=alive(E)[0];if(!d)return [];return this.repeatTargets([unit(d)]);}return makeTargets.apply(this,arguments);};
const apply=Game_Action.prototype.apply;Game_Action.prototype.apply=function(b){const s=on();if(!s)return apply.apply(this,arguments);const a=key(this.subject()),d=key(b),i=this.item(),id=i.id;this.subject().clearResult();b.clearResult();if(!unit(a)?.isAlive()||!alive(P).length||!alive(E).length)return;if(E.includes(a)){enemy(a);return;}if(!b.isAlive())return;
 if(has(a,'confusion')){text(`${label(a)}は混乱している！`);event('confusedAction',{actor:a,target:d});if(E.includes(d))phit(a,d,1);else{anim(unit(a),[unit(d)],-1);event('friendlyFire',{actor:a,target:d,amount:lose(d,Math.max(1,even(damage(a,d,1)*(s.guard[d]??1))))});}return;}
 if(DataManager.isItem(i)){const v=MGSRecoveryItems.spec(id);if(v?.hp){heal(d,v.hp);if(s.status[d]?.bleed||s.pending[d]?.bleed){delete s.status[d].bleed;delete s.pending[d].bleed;if(s.main)queueIcons(d);text(`${label(d)}の出血が止まった！`);event('stopBleed',{target:d});}}else if(v?.mp)mpHeal(d,v.mp);}else if(id===2||id===13)s.guard[a]=id===2?.5:MGSBattleSkillGrowth.value(unit(a),13,.32);else if(id===22)s.counter.add(a);else if(id===23){if(d!==a)s.cover=d;else s.guard[a]=.5;}else if(id===3){heal(d,C.heal);if(s.status[d].bleed||s.pending[d].bleed){delete s.status[d].bleed;delete s.pending[d].bleed;if(s.main)queueIcons(d);text(`${label(d)}の出血が止まった！`);event('stopBleed',{target:d});}}else{const v=phit(a,d,MGSBattleSkillGrowth.power(unit(a),id,{11:.68,12:.52,21:1.08}[id]??1),id===21?MGSBattleSkillGrowth.value(unit(a),21,.35):0,E.includes(d)?selectedSlot(this,d):null,id);if(v&&id===12&&d==='B'&&s.coat&&!s.done.B&&unit(d).isAlive()){s.stop.B=true;event('interrupt',{target:d});}}this.updateLastTarget(b);};
const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){if(!on())return invoke.apply(this,arguments);this._logWindow.push('pushBaseLine');this._action.apply(b);a.setLastTarget(b);this._logWindow.push('popBaseLine');};
const end=BattleManager.endTurn;BattleManager.endTurn=function(){if(on())finish();return end.apply(this,arguments);};
const check=BattleManager.checkBattleEnd;BattleManager.checkBattleEnd=function(){if(on()&&this._phase&&($gameParty.isAllDead()||!alive(E).length))finish();return check.apply(this,arguments);};
const regen=Game_Battler.prototype.regenerateAll;Game_Battler.prototype.regenerateAll=function(){if(!on())return regen.apply(this,arguments);};
const reward=BattleManager.gainRewards;BattleManager.gainRewards=function(){if(!on())return reward.apply(this,arguments);if(!on().rewarded){on().rewarded=true;for(const k of P){on().status[k]={};on().pending[k]={};shownIcons.delete(unit(k));unit(k).recoverAll();}}};
const rewards=BattleManager.makeRewards;BattleManager.makeRewards=function(){if(!on())return rewards.apply(this,arguments);this._rewards={gold:0,exp:0,items:[]};};
const term=Scene_Battle.prototype.terminate;Scene_Battle.prototype.terminate=function(){try{return term.apply(this,arguments);}finally{BattleManager._mgsBrothers=null;}};
function fitSprite(sp){if(sp._mgsV31NativeScale)sp.scale.set(...sp._mgsV31NativeScale);}
// All visual effects run from the queued log, not from future battle state.
if(typeof Window_BattleLog!=='undefined'){
 const start=Window_BattleLog.prototype.startAction;Window_BattleLog.prototype.startAction=function(subject,action,targets){if(!on()||!subject.isEnemy()&&(!DataManager.isSkill(action.item())||![1,11,12,21].includes(action.item()?.id)))return start.apply(this,arguments);if(subject.isEnemy())return;this.push('performActionStart',subject,action);this.push('waitForMovement');this.push('performAction',subject,action);this.displayAction(subject,action.item());};
 Window_BattleLog.prototype.mgsV30GroupHp=function(bs,n){for(const b of bs){b.clearResult();const r=b.result();r.used=true;r.success=true;r.hpAffected=true;r.hpDamage=n;const spr=this._spriteset?.findTargetSprite(b);if(spr?.createDamageSprite){spr.createDamageSprite();b.clearDamagePopup();b.clearResult();}else this.popupDamage(b);}if(typeof SoundManager!=='undefined'){if(n<0)SoundManager.playRecovery();else SoundManager.playEnemyDamage();}this.wait();};
 Window_BattleLog.prototype.mgsV30Miss=function(b){b.clearResult();const r=b.result();r.used=true;r.missed=true;const spr=this._spriteset?.findTargetSprite(b);if(spr?.createDamageSprite){spr.createDamageSprite();b.clearDamagePopup();b.clearResult();}else this.popupDamage(b);if(typeof SoundManager!=='undefined')SoundManager.playMiss();this.wait();};
 Window_BattleLog.prototype.mgsV30Lunge=function(bs,dx){for(const b of bs){const spr=this._spriteset?.findTargetSprite(b);if(spr)spr.startMove(dx,0,6);}};
 Window_BattleLog.prototype.mgsV32CollapseClones=function(bs){let played=false;for(const b of bs){const sp=this._spriteset?.findTargetSprite(b);if(!sp||!sp._mgsV30Visual)continue;sp._mgsV32Collapsing=true;sp.visible=true;sp.startEffect('collapse');played=true;}if(played)SoundManager.playEnemyCollapse();};
 Window_BattleLog.prototype.mgsV32FinishCollapse=function(bs){for(const b of bs){const sp=this._spriteset?.findTargetSprite(b);if(!sp)continue;sp._mgsV32Collapsing=false;sp._mgsV30Visual=false;sp.visible=false;sp.opacity=0;sp._effectType=null;sp._effectDuration=0;sp._appeared=false;}};
 Window_BattleLog.prototype.mgsV30Layout=function(bs,real,solo,formationSize){const ss=this._spriteset;if(!ss)return;const n=bs.length;const realSp=ss.findTargetSprite(real);if(realSp&&!realSp._mgsV30BaseScale)realSp._mgsV30BaseScale=[realSp.scale.x,realSp.scale.y];const base=realSp?._mgsV30BaseScale||[1,1];for(const b of [real,...decoys(key(real))]){const sp=ss.findTargetSprite(b);if(!sp)continue;const i=bs.indexOf(b);if(i<0&&b!==real){sp._mgsV30Visual=false;sp.opacity=0;sp._effectType=null;sp._effectDuration=0;sp._appeared=false;continue;}if(!n){const x=solo?280:real.screenX(),y=solo?326:real.screenY();const ox=sp._homeX+(sp._offsetX||0),oy=sp._homeY+(sp._offsetY||0);sp._offsetX=sp._targetOffsetX=ox-x;sp._offsetY=sp._targetOffsetY=oy-y;sp._movementDuration=0;sp.setHome(x,y);if(ox!==x||oy!==y)sp.startMove(0,0,8);sp.scale.set(...base);sp._mgsV30Visual=true;sp._mgsV30Fit=null;sp._mgsV31NativeScale=null;continue;}const singleRow=formationSize===3&&!solo;const x=(singleRow?real.screenX():280)+(i%3-1)*180,y=singleRow?real.screenY():i<3?219:432;sp._offsetX=sp._offsetY=sp._targetOffsetX=sp._targetOffsetY=sp._movementDuration=0;sp.setHome(x,y);sp._mgsV31NativeScale=base.slice();sp._mgsV30Fit=n;fitSprite(sp);sp._mgsV30Visual=true;sp._appeared=true;sp._effectType=null;sp._effectDuration=0;sp.opacity=255;sp.blendMode=0;sp._mgsV32Collapsing=false;sp.setBlendColor([0,0,0,0]);sp._stateIconSprite.visible=false;}const en=ss._enemySprites;if(en?.length&&en[0]?.parent){const parent=en[0].parent,group=en.filter(sp=>sp.parent===parent);if(group.length&&parent.getChildIndex&&parent.setChildIndex){const ix=group.map(sp=>parent.getChildIndex(sp)).sort((a,b)=>a-b),sorted=group.slice().sort((a,b)=>(a._homeY??a.y)-(b._homeY??b.y)||(a._homeX??a.x)-(b._homeX??b.x));for(let j=0;j<sorted.length;j++)parent.setChildIndex(sorted[j],ix[j]);}}this.wait();};
}
if(typeof Sprite_Enemy!=='undefined'){
 const effect=Sprite_Enemy.prototype.setupEffect;Sprite_Enemy.prototype.setupEffect=function(){if(on()&&isDecoy(this._enemy)){this._enemy.clearEffect();return;}return effect.apply(this,arguments);};
 const up=Sprite_Enemy.prototype.update;Sprite_Enemy.prototype.update=function(){up.apply(this,arguments);if(on()&&isDecoy(this._enemy)){if(this._mgsV32Collapsing){this.visible=true;}else{this.visible=!!this._mgsV30Visual;this.opacity=this._mgsV30Visual?255:0;}}if(on()&&E.includes(key(this._enemy))){fitSprite(this);if(this._stateIconSprite)this._stateIconSprite.visible=false;}};
}
if(typeof Window_BattleEnemy!=='undefined'){
 const refresh=Window_BattleEnemy.prototype.refresh;Window_BattleEnemy.prototype.refresh=function(){if(!on())return refresh.apply(this,arguments);this._enemies=alive(E).flatMap(visual);Window_Selectable.prototype.refresh.call(this);};
 const draw=Window_BattleEnemy.prototype.drawItem;Window_BattleEnemy.prototype.drawItem=function(i){if(!on())return draw.apply(this,arguments);this.resetTextColor();const b=this._enemies[i],r=this.itemLineRect(i),k=key(b),slot=slots(k).indexOf(b);this.drawText(slot>=0?`${label(k)} ${(on().positions[k].get(b)??slot)+1}`:b.name(),r.x,r.y,r.width);};
}
const shownIcons=new WeakMap(),iconMap={poison:2,paralysis:9,confusion:6,bleed:12,atkdown:50,defdown:51};
function queueIcons(k){const s=on();if(s?.main)q('mgsV38Icons',unit(k),Object.keys({...s.status[k],...s.pending[k]}));}
if(typeof Window_BattleLog!=='undefined')Window_BattleLog.prototype.mgsV38Icons=function(b,keys){shownIcons.set(b,keys);};
const icons=Game_BattlerBase.prototype.allIcons;Game_BattlerBase.prototype.allIcons=function(){const orig=icons.apply(this,arguments),k=on()?key(this):null;if(!P.includes(k))return orig;if(on().main){if(MGSVisualHp.value(this)<=0)return orig;return [...new Set([...orig,...(shownIcons.get(this)||[]).map(t=>iconMap[t]).filter(i=>i!==undefined)])];}return orig.concat(Object.keys(on().status[k]).filter(t=>t!=='bleed').map(t=>iconMap[t]).filter(i=>i!==undefined));};
if(typeof Sprite_StateIcon!=='undefined'){const upd=Sprite_StateIcon.prototype.update;Sprite_StateIcon.prototype.update=function(){const out=upd.apply(this,arguments),b=this._battler;if(on()?.main&&b?.isActor()&&P.includes(key(b))){const hash=b.allIcons().join(',');if(this._mgsV38Battler!==b||this._mgsV38Hash!==hash){this._mgsV38Battler=b;this._mgsV38Hash=hash;this._animationIndex=0;this._iconIndex=b.allIcons()[0]||0;this.updateFrame();this._animationCount=0;}}else{this._mgsV38Battler=null;this._mgsV38Hash=undefined;}return out;};}

function plannedBodies(a){const s=on();if(s.spawn&&!s.spawnDone&&!s.done.D){if(a==='D')return s.solo==='D'?6:3;if(a==='B'&&stats('D')[4]>stats('B')[4])return 3;}return Math.max(1,slots(a).length);}
function previewLines(){const s=on(),line=[];for(const a of alive(E)){const special=[];if(a==='B'&&s.rageEntry)special.push('激昂');if(a==='B'&&s.drink)special.push('服薬');if(a==='B'&&s.coat)special.push('薬刃');if(a==='D'&&s.spawn)special.push(s.solo?'分身':'兄弟分身');if(a==='D'&&s.theftEnabled)special.push(s.mug?'ぶんどる':'ぬすむ');const n=actionCount(a),b=plannedBodies(a);line.push(`${label(a)}：${special.length?special.join('・')+'／':''}${n>0?(b>1?`${b}体×${n}回攻撃`:n===1?label(s.target[a])+'を狙う':`${n}回攻撃`):'攻撃なし'}`);}return line;}
function mainPreviewLines(){const s=on(),lines=[];if(unit('B').isAlive()&&s.coat)lines.push(`${label('B')}はナイフに薬をたらした`);if(unit('D').isAlive()&&s.theftEnabled)lines.push(`${label('D')}は何かを狙っている`);return lines;}
function preview(){return previewLines().join('　');}
function detail(){const s=on();return alive(E).map(a=>{const b=s.buffs[a];return `${label(a)} 強化 攻${b[0]} 防${b[1]} 再${b[2]} 追撃${b[3]}`;}).join('　');}
function statusText(){const s=on();return alive(P).map(k=>`${label(k)}：${Object.entries(s.status[k]).map(([t,v])=>SN[t]+(t==='bleed'?'':v)).join('・')||'異常なし'}`).join('　');}
const iv=Scene_Battle.prototype.updateInputWindowVisibility;if(iv)Scene_Battle.prototype.updateInputWindowVisibility=function(){if(on()&&BattleManager._logWindow?.isBusy()){this.closeCommandWindows();this.hideSubInputWindows();return;}return iv.apply(this,arguments);};
const create=Scene_Battle.prototype.createAllWindows;Scene_Battle.prototype.createAllWindows=function(){create.apply(this,arguments);if(on()){const w=new Window_Base(new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(on().main?2:3,false)));w.hide();this.addWindow(w);this._mgsBrothersPreview=w;}};
const vis=Scene_Battle.prototype.updateVisibility;Scene_Battle.prototype.updateVisibility=function(){vis.apply(this,arguments);const w=this._mgsBrothersPreview,s=on();if(!w)return;if(!s||!BattleManager.isInputting()||$gameMessage.isBusy()||BattleManager._logWindow?.isBusy()||MGSBattlePreviewCovered(this)){w.hide();return;}const lines=s.main?mainPreviewLines():[preview(),detail(),statusText()];if(!lines.length){w.hide();return;}const hash=lines.join('|');if(w._key!==hash){w._key=hash;w.contents.clear();w.resetFontSettings();lines.forEach((l,i)=>w.drawText(l,0,i*w.lineHeight(),w.innerWidth));}w.show();};
function snapshot(){const s=on();if(!s)return null;const info=k=>{const b=unit(k);return {hp:b.hp,mp:b.mp,maxHp:b.mhp,maxMp:b.mmp,atk:stats(k)[2],def:stats(k)[3],agi:stats(k)[4],level:b.isActor()?b.level:undefined};};return {turn:s.turn,pt:s.pt,solo:s.solo,mode:s.mode,focus:s.focus,actual:s.focus,gear:s.gear,party:Object.fromEntries(P.map(k=>[k,info(k)])),enemies:Object.fromEntries(E.map(k=>[k,info(k)])),items:Object.fromEntries(MGSRecoveryItems.ids.map(id=>[id,count(id)])),events:s.events.slice(),buffs:JSON.parse(JSON.stringify(s.buffs)),status:JSON.parse(JSON.stringify(s.status)),pending:JSON.parse(JSON.stringify(s.pending)),clones:slots('B').length+slots('D').length,cloneGroups:{B:slots('B').length,D:slots('D').length},known:[...s.known].sort((a,b)=>a-b),planned:{rageEntry:s.rageEntry,drink:s.drink,restrictedDrug:s.restrictedDrug,theftEnabled:s.theftEnabled,coat:s.coat,spawn:s.spawn,spawnDone:s.spawnDone,mug:s.mug,budget:{...s.budget},target:{...s.target}},ended:s.ended};}
function targetIndex(k,slot){return E.includes(k)&&slots(k).length?slots(k)[slot??0].index():unit(k).index();}
function choose(mode,missed=false){const s=on(),ps=alive(P),es=alive(E),cmd={};if(!ps.length||!es.length)return cmd;
 const baseMain=mode.includes('brother')?'B':'D',main=es.includes(baseMain)?baseMain:es[0],blind=mode.includes('blind'),safe=mode.includes('guard'),hoard=mode.includes('loot'),items=mode.includes('items'),ignoreClones=mode.includes('ignoreclones'),blocked=new Set(ps.filter(k=>has(k,'paralysis')||has(k,'confusion'))),free=()=>ps.filter(k=>!cmd[k]&&!blocked.has(k));
 const danger=a=>actionCount(a)*Math.max(1,slots(a).length-1)*emul(a)*stats(a)[2],cloned=es.filter(a=>slots(a).length).sort((a,b)=>danger(b)-danger(a));
 const target=(!blind&&!ignoreClones&&cloned.length&&!mode.includes('focus'))?cloned[0]:main;
 const off=k=>[unit(k).mp>=(mode.includes('reserve')?(s.solo?8:26):(s.solo?11:16))?(k==='S'?11:21):1,target];
 const threat={S:0,M:0},hits={S:0,M:0},raw={S:0,M:0},stealTarget=s.target.D;
 if(!blind){for(const a of es){const n=actionCount(a),standard=Math.max(0,s.baseBudget[a]-actionCost(a)-cloneAttackReduction(a));for(let j=0;j<n;j++){for(let i=0;i<plannedBodies(a);i++){const d=(j+i)%2?other(ps,s.target[a]):s.target[a],v=Math.max(1,2*stats(a)[2]-stats(d)[3])*emul(a)*(a==='B'&&s.coat?C.coat:1)*(j<standard?1:C.bonus);raw[d]+=v;threat[d]+=v*(a===target&&slots(a).length&&!ignoreClones&&!safe?.65:1);hits[d]++;}}}
 for(const d of ps.slice().sort((a,b)=>(unit(a).hp-threat[a])/unit(a).mhp-(unit(b).hp-threat[b])/unit(b).mhp)){const b=unit(d),missing=b.mhp-b.hp;const urgent=b.hp-threat[d]<b.mhp*(safe?.40:.22)||has(d,'bleed')&&rate(d)<.82;if(!urgent||missing<(has(d,'bleed')?15:38))continue;if(slots(target).length>1&&free().length===1&&rate(d)>.3)continue;const f=free(),cand=f.filter(a=>unit(a).mp>=4).sort((a,b)=>unit(b).mp-unit(a).mp);if(items&&count(1)&&!has(d,'bleed')&&missing>=45&&f.length&&!Object.values(cmd).some(x=>x[0]===1001))cmd[f.sort((a,b)=>unit(b).mp-unit(a).mp)[0]]=[1001,d];else if(cand.length)cmd[cand[0]]=[3,d];else if(items&&count(1)&&f.length&&!Object.values(cmd).some(x=>x[0]===1001))cmd[f[0]]=[1001,d];}
 if(s.coat&&!s.done.B&&(!mode.includes('focus')||main==='B')&&free().includes('S')&&unit('S').mp>=6&&(!slots('D').length||target==='B'||mode.includes('stopB'))&&!mode.includes('nofoot'))cmd.S=[12,'B'];
 if(free().includes('M')&&hits.M>0&&unit('M').mp>=9&&raw.M>35&&s.solo==='B'&&!mode.includes('nocounter')&&!safe&&!(s.coat&&cmd.S?.[0]===12))cmd.M=[22,'M'];
 for(const a of free()){const b=unit(a),projected=b.hp+Object.values(cmd).filter(x=>[3,1001].includes(x[0])&&x[1]===a).reduce((n,x)=>n+(x[0]===3?C.heal:55),0);const protect=stealTarget===a&&MGSRecoveryItems.ids.reduce((n,id)=>n+count(id),0)>0&&!hoard&&(!items&&MGSRecoveryItems.ids.reduce((n,id)=>n+count(id),0)>=3);if(threat[a]/Math.max(1,Math.min(b.mhp,projected))>(safe?.63:.90)||protect)cmd[a]=[a==='S'&&b.mp>=6?13:2,a];}
 if(items&&count(3)){for(const d of ps.slice().sort((a,b)=>unit(a).mp/unit(a).mmp-unit(b).mp/unit(b).mmp)){const f=free();if(unit(d).mmp-unit(d).mp>=6&&f.length&&unit(d).mp<=10){cmd[f[0]]=[1003,d];break;}}}
 if(mode.includes('miss')&&!missed&&s.turn>=3){const a=ps.find(k=>cmd[k]&&[2,3,12,13,22,23,1001].includes(cmd[k][0]));if(a){delete cmd[a];Object.defineProperty(cmd,'missed',{value:true,enumerable:false});}}
 }
 if(!mode.includes('noentryheal')&&!blind&&!s.solo&&es.length===2&&main===target&&!slots(main).length&&unit(main).hp<145){for(const d of ps.filter(k=>rate(k)<.80).sort((a,b)=>rate(a)-rate(b))){const f=ps.filter(a=>!blocked.has(a)&&unit(a).mp>=4&&(!cmd[a]||![3,1001].includes(cmd[a][0]))).sort((a,b)=>unit(b).mp-unit(a).mp);if(f.length&&!Object.values(cmd).some(x=>[3,1001].includes(x[0])&&x[1]===d))cmd[f[0]]=[3,d];}}for(const a of free())cmd[a]=off(a);
 if(!blind&&!ignoreClones&&slots(target).length){if(s.solo&&slots(target).length>1&&ps.length===2&&!blocked.has('S')&&unit('S').mp>=3&&(rate('S')>.42||cmd.M?.[0]===3&&cmd.M?.[1]==='S')){cmd.S=[11,target];}const atk=ps.filter(a=>cmd[a]&&[1,11,21].includes(cmd[a][0]));for(const a of atk)cmd[a][1]=target;if(!atk.length&&ps.length===2&&!blocked.has('S')&&(!blocked.has('M')||rate('S')>.35)&&!([22].includes(cmd.M?.[0])&&hits.M>0)){cmd.S=off('S');if(unit('S').mp>=3)cmd.S[0]=11;}}
 if(ignoreClones){for(const a of ps)if(cmd[a]&&E.includes(cmd[a][1]))cmd[a][2]=0;return cmd;}
 const available=Object.fromEntries(es.map(k=>[k,slots(k).map((_,i)=>i)]));for(const a of ps){const k=cmd[a]?.[1];if(!E.includes(k)||!slots(k).length)continue;const opts=available[k].length?available[k]:slots(k).map((_,i)=>i),i=pick(opts);cmd[a][2]=i;available[k]=available[k].filter(x=>x!==i);}return cmd;}

MGSRescueBridge.brothersFinish=()=>{if(on())for(const k of E)clearClones(k,true);};
BattleManager._mgsBrothersApi=Object.freeze({version:'V40',active:on,snapshot,unit,actorKey:key,choose,preview,targetIndex,setGear:g=>{if(lab()&&ST[g]){gear=g;return true;}return false;},gear:()=>gear,resetGear:()=>{gear='base';}});
})();


// V37 presentation timeline. Logical HP/MP, actions, RNG and battle results remain unchanged.
// Snapshots travel with the existing battle-log queue, not a parallel combat engine.
const MGSVisualHp=(()=>{
'use strict';
let states=new Map(),currentInvoke=null;let nativeResults=null;
const active=()=>!!(BattleManager._mgsApe||BattleManager._mgsTorture||BattleManager._mgsGrave||BattleManager._mgsPrison||BattleManager._mgsFather||BattleManager._mgsBrothers);
const logReady=()=>{const l=BattleManager._logWindow;return typeof Window_BattleLog!=='undefined'&&l instanceof Window_BattleLog&&Array.isArray(l._methods)&&l._spriteset&&$gameParty?.inBattle()&&active()?l:null;};
function tracked(b){return b&&typeof b.hp==='number'&&typeof b.mhp==='number';}
function capture(b,before){if(!tracked(b)||before.hp===b.hp&&before.max===b.mhp)return;let st=states.get(b);if(!st){st={hp:before.hp,max:before.max,dirty:false,queued:0};states.set(b,st);}st.dirty=true;}
function record(b){const st=states.get(b);if(!st?.dirty)return null;st.dirty=false;st.queued++;return {b,hp:b.hp,max:b.mhp};}
function present(list){for(const {b,hp,max} of list||[]){const st=states.get(b);if(!st)continue;st.hp=hp;st.max=max;st.queued--;if(!st.queued&&!st.dirty)states.delete(b);}}
function atImpact(b){const l=logReady();if(!l||!states.get(b)?.dirty)return;l.push('mgsV37HpOnly',b);}
function flush(){const l=logReady();if(!l)return;for(const [b,st] of states)if(st.dirty)atImpact(b);}
function animation(a,targets,id){const l=logReady();if(l){l.push('showAnimation',a,targets,id);l.push('mgsPrisonWaitAnimation');}}
function waitAnimation(){logReady()?.push('mgsPrisonWaitAnimation');}
function secondary(b,n){const l=logReady();if(l&&n>0){l.push('mgsPrisonCounterDamage',b,n);if(b.isDead())l.push('performCollapse',b);}}
function primary(a,b){const l=logReady(),c=currentInvoke;if(!l||!nativeResults||!c||c.subject!==a||c.target!==b||c.early)return;c.early=true;nativeResults.call(l,a,b);}

if(typeof Window_BattleLog!=='undefined'&&typeof Window_BattleLog.prototype.push==='function'&&typeof Window_BattleLog.prototype.callNextMethod==='function'){
 const lp=Window_BattleLog.prototype;
 nativeResults=lp.displayActionResults;
 if(nativeResults)lp.displayActionResults=function(a,b){const c=currentInvoke;if(c?.early&&c.subject===a&&c.target===b)return;return nativeResults.apply(this,arguments);};
 // Observe logical changes without changing their timing, values or side effects.
 for(const name of ['setHp','recoverAll','revive']){const fn=Game_BattlerBase.prototype[name];if(!fn)continue;Game_BattlerBase.prototype[name]=function(){const l=logReady(),before=l&&tracked(this)?{hp:this.hp,max:this.mhp}:null;const out=fn.apply(this,arguments);if(before)capture(this,before);return out;};}
 const setup=BattleManager.setup;BattleManager.setup=function(){states.clear();const out=setup.apply(this,arguments);states.clear();return out;};
 const term=Scene_Battle.prototype.terminate;Scene_Battle.prototype.terminate=function(){try{return term.apply(this,arguments);}finally{states.clear();}};
 // Fallback for HP changes with no popup (fusion, victory recovery, self-sacrifice, etc.).
 for(const name of ['invokeAction','processTurn','startInput','endTurn','checkBattleEnd','gainRewards']){const fn=BattleManager[name];if(!fn)continue;BattleManager[name]=function(){const out=fn.apply(this,arguments);flush();return out;};}
 const push=lp.push;lp.push=function(name,...args){
  const l=logReady();if(l!==this)return push.call(this,name,...args);
  let bs=[];
  if(['popupDamage','mgsPrisonCounterDamage','mgsEnemyRecovery','mgsFatherRecovery','mgsV37HpOnly','mgsFatherTransform','mgsFatherFade','performCollapse'].includes(name))bs=[args[0]];
  else if(name==='mgsV30GroupHp'||name==='mgsV41Reveal')bs=args[0]||[];
  else if(name==='mgsPrisonBatchDamage'||name==='mgsV19SweepDamage')bs=(args[0]||[]).map(e=>e[0]);
  const frames=[...new Set(bs)].map(record).filter(Boolean);
  const result=name==='popupDamage'&&frames.length&&args[0]?.result?Object.fromEntries(Object.entries(args[0].result()).map(([k,v])=>[k,Array.isArray(v)?v.slice():v])):null;
  const out=push.call(this,name,...args),method=this._methods[this._methods.length-1];if(frames.length)method.mgsV37Hp=frames;if(result)method.mgsV37Result=result;
  return out;
 };
 lp.mgsV37HpOnly=function(){};
 const call=lp.callNextMethod;lp.callNextMethod=function(){
  const method=this._methods[0];
  if(method?.mgsV37Hp)present(method.mgsV37Hp);
  if(method?.mgsV37Result)Object.assign(method.params[0].result(),method.mgsV37Result);
  const out=call.apply(this,arguments);
  // V55: consume a native actor HP popup in the same update as its HP snapshot.
  // Existing batch/explicit popups and non-HP popups retain their old paths.
  const b=method?.name==='popupDamage'&&method.mgsV37Hp?.length?method.params[0]:null;
  if(b?.isActor?.()&&b.isDamagePopupRequested?.()){
   const spr=this._spriteset?.findTargetSprite?.(b);
   if(spr?.setupDamagePopup)spr.setupDamagePopup();
  }
  return out;
 };
 // Standard MZ repeats use one animation for the whole target list. For a true
 // repeated single-target attack, enqueue each animation at its own invokeAction.
 // AoE and the prison/brothers custom choreography keep their existing paths.
 const start=lp.startAction;lp.startAction=function(subject,action,targets){
  const custom=BattleManager._mgsPrison||BattleManager._mgsBrothers;
  const repeated=logReady()===this&&!custom&&targets.length>1&&targets.every(b=>b===targets[0])&&action.item()?.repeats>1;
  const fatherVolley=logReady()===this&&BattleManager._mgsFather?.phase===2&&subject.isEnemy()&&action.item()?.id===84;
  if(repeated||fatherVolley){if(repeated)action._mgsV37RepeatAnimation=true;this.push('performActionStart',subject,action);this.push('waitForMovement');this.push('performAction',subject,action);this.displayAction(subject,action.item());return;}
  return start.apply(this,arguments);
 };
 const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){
  if(logReady()&&this._action?._mgsV37RepeatAnimation&&a.isAlive()&&b.isAlive())animation(a,[b],this._action.item().animationId);
  const prior=currentInvoke;currentInvoke={subject:a,target:b,early:false};try{return invoke.apply(this,arguments);}finally{currentInvoke=prior;}
 };
 // Non-repeated native animation may still be playing when MZ invokes the action.
 // Wait at the existing damage/recovery display boundary, not at calculation time.
 const queued=lp.push;lp.push=function(name,...args){
  if(logReady()===this&&['popupDamage','mgsPrisonCounterDamage','mgsEnemyRecovery','mgsFatherRecovery','mgsPrisonBatchDamage','mgsV19SweepDamage','mgsV30GroupHp','mgsV37HpOnly'].includes(name)){
   // This also handles repeated attacks and keeps simultaneous batch hits together.
   const last=this._methods[this._methods.length-1];if(last?.name!=='mgsPrisonWaitAnimation')queued.call(this,'mgsPrisonWaitAnimation');
  }
  return queued.call(this,name,...args);
 };
 if(typeof Sprite_Gauge!=='undefined'){
  const value=Sprite_Gauge.prototype.currentValue,max=Sprite_Gauge.prototype.currentMaxValue,color=Sprite_Gauge.prototype.valueColor;
  Sprite_Gauge.prototype.currentValue=function(){const st=this._statusType==='hp'&&states.get(this._battler);return st?st.hp:value.apply(this,arguments);};
  Sprite_Gauge.prototype.currentMaxValue=function(){const st=this._statusType==='hp'&&states.get(this._battler);return st?st.max:max.apply(this,arguments);};
  if(color)Sprite_Gauge.prototype.valueColor=function(){const st=this._statusType==='hp'&&states.get(this._battler);return st?(st.hp===0?ColorManager.deathColor():st.hp<st.max/4?ColorManager.crisisColor():ColorManager.normalColor()):color.apply(this,arguments);};
 }
 // V39: The KO icon belongs to the presented HP timeline, never to future logical HP.
 // Only the sprite is affected; state/trait queries, action order and death checks are untouched.
 if(typeof Sprite_StateIcon!=='undefined'){
  const ip=Sprite_StateIcon.prototype,updateIcon=ip.updateIcon,update=ip.update;
  function shownDead(b){return (states.get(b)?.hp??b.hp)<=0;}
  function deathIcon(b){return $dataStates[b.deathStateId()]?.iconIndex||0;}
  ip.updateIcon=function(){const b=this._battler;if(!active()||!b?.isActor())return updateIcon.apply(this,arguments);
   const dead=shownDead(b);if(dead){this._animationIndex=0;this._iconIndex=deathIcon(b);return;}
   const out=updateIcon.apply(this,arguments);if(this._iconIndex===deathIcon(b)){
    const icons=b.allIcons().filter(i=>i!==deathIcon(b));this._animationIndex=0;this._iconIndex=icons[0]||0;
   }return out;
  };
  ip.update=function(){const out=update.apply(this,arguments),b=this._battler;if(active()&&b?.isActor()){
   const dead=shownDead(b);if(this._mgsV39IconBattler!==b||this._mgsV39ShownDead!==dead||(!dead&&deathIcon(b)>0&&this._iconIndex===deathIcon(b))){
    this._mgsV39IconBattler=b;this._mgsV39ShownDead=dead;this.updateIcon();this.updateFrame();this._animationCount=0;
   }
  }else{this._mgsV39IconBattler=null;this._mgsV39ShownDead=undefined;}return out;};
 }
 if(typeof Sprite_Actor!=='undefined'){
  const motion=Sprite_Actor.prototype.refreshMotion;if(motion)Sprite_Actor.prototype.refreshMotion=function(){const st=states.get(this._actor);if(st&&st.hp>0&&this._actor.isDead()){this.startMotion(st.hp<st.max/4?'dying':'wait');return;}return motion.apply(this,arguments);};
 }
}
return Object.freeze({atImpact,animation,waitAnimation,secondary,primary,value:b=>states.get(b)?.hp??b.hp,
rescuePresentNow(bs){present([...new Set(bs)].map(record).filter(Boolean));}});
})();

// V42: Hide TP in the managed battle status window only; no TP logic changes.
(()=>{
 'use strict';
 const states={17:'_mgsApe',18:'_mgsTorture',19:'_mgsGrave',20:'_mgsPrison',21:'_mgsFather',22:'_mgsBrothers'};
 const managed=()=>{const id=typeof $gameTroop!=='undefined'&&$gameTroop?.troop()?.id;return !!(states[id]&&BattleManager[states[id]]);};
 const gauges=Window_BattleStatus.prototype.placeBasicGauges;
 Window_BattleStatus.prototype.placeBasicGauges=function(a,x,y){if(!managed())return gauges.apply(this,arguments);this.placeGauge(a,'hp',x,y);this.placeGauge(a,'mp',x,y+this.gaugeLineHeight());};
 const gaugeY=Window_BattleStatus.prototype.basicGaugesY;
 if(gaugeY)Window_BattleStatus.prototype.basicGaugesY=function(rect){if(!managed())return gaugeY.apply(this,arguments);return rect.y+rect.height-this.extraHeight()-this.gaugeLineHeight()*2;};
})();


// V43: Display terminology only. Database IDs and battle calculations stay intact.
(()=>{
 'use strict';
 const onLoad=DataManager.onLoad;
 DataManager.onLoad=function(object){
  const result=onLoad.apply(this,arguments);
  if(object===$dataSystem && object.skillTypes?.[2]==='必殺技')object.skillTypes[2]='スキル';
  if(object===$dataSkills){
   const messages={62:['融合魔族の攻撃','%1の攻撃！'],63:['融合魔族の強撃','%1の強撃！'],64:['融合魔族の追加攻撃','%1の追加攻撃！']};
   for(const [id,[name,message]] of Object.entries(messages))if(object[id]?.name===name)object[id].message1=message;
   const counter=object[22];
   if(counter?.name==='カウンター' && counter.description==='物理攻撃を軽減し、最初の一撃に反撃する。')counter.description='そのターン中、物理攻撃を軽減し、反撃する。';
  }
  return result;
 };
})();

// Fixed amounts for the standard menu/ordinary battles; managed battles use their own handlers above.
(()=>{
    const hp=Game_Action.prototype.itemEffectRecoverHp,mp=Game_Action.prototype.itemEffectRecoverMp;
    Game_Action.prototype.itemEffectRecoverHp=function(target,effect){
        const v=this.isItem()&&MGSRecoveryItems.spec(this.item()?.id);
        if(!v?.hp)return hp.apply(this,arguments);
        if(target.isAlive()&&target.hp<target.mhp){target.gainHp(Math.min(v.hp,target.mhp-target.hp));this.makeSuccess(target);}
    };
    Game_Action.prototype.itemEffectRecoverMp=function(target,effect){
        const v=this.isItem()&&MGSRecoveryItems.spec(this.item()?.id);
        if(!v?.mp)return mp.apply(this,arguments);
        if(target.isAlive()&&target.mp<target.mmp){target.gainMp(Math.min(v.mp,target.mmp-target.mp));this.makeSuccess(target);}
    };
})();

// Main battle V04: presentation only; applies to the six managed rulesets.
(()=>{
    'use strict';
    if(typeof Window_BattleLog==='undefined')return;
    const lp=Window_BattleLog.prototype;
    const managed=()=>!!(BattleManager._mgsApe||BattleManager._mgsTorture||BattleManager._mgsGrave||BattleManager._mgsPrison||BattleManager._mgsFather||BattleManager._mgsBrothers);
    // Explicit skill IDs: contact attacks, not the DB hit-type alone. 84 has
    // its own volley boundary; brothers use their existing per-body lunge.
    const physical=new Set([41,42,43,44,45,51,54,55,61,62,63,64,70,72,76,81,82,84]);
    const normal=new Set([1,2,41,61,62,72]);
    const stationaryNarration=new Set([78,79,85]);
    const offsets=new WeakMap();
    const sprite=(log,b)=>log._spriteset?.findTargetSprite?.(b);
    lp.mgsV04EnemyForward=function(b){
        if(!b?.isEnemy?.())return;
        const sp=sprite(this,b);
        if(!sp||offsets.has(sp))return;
        const x=sp._offsetX||0,y=sp._offsetY||0;
        offsets.set(sp,{x,y});
        sp.startMove(x+48,y,12);
    };
    lp.mgsV04EnemyReturn=function(b){
        const sp=sprite(this,b),home=sp&&offsets.get(sp);
        if(!home)return;
        offsets.delete(sp);
        sp.startMove(home.x,home.y,12);
    };
    const start=lp.performActionStart;
    if(start)lp.performActionStart=function(subject,action){
        const out=start.apply(this,arguments);
        const item=action?.item?.();
        if(!managed()||!subject?.isEnemy?.()||BattleManager._mgsBrothers||!DataManager.isSkill(item)||!physical.has(item.id)||!sprite(this,subject))return out;
        // The native enemy whiten is the old action cue. Replace it only
        // for physical attacks, preserving damage blink and other effects.
        if(subject.effectType?.()==='whiten')subject.clearEffect();
        if(item.id!==84){
            this.mgsV04EnemyForward(subject);
            this._mgsV04StepSubject=subject;
        }
        return out;
    };
    const end=lp.endAction;
    if(end)lp.endAction=function(subject){
        if(this._mgsV04StepSubject===subject){
            this._mgsV04StepSubject=null;
            this.push('mgsV04EnemyReturn',subject);
            this.push('waitForMovement');
        }
        return end.apply(this,arguments);
    };
    const display=lp.displayAction;
    if(display)lp.displayAction=function(subject,item){
        if(!managed()||!item)return display.apply(this,arguments);
        if(DataManager.isSkill(item)&&stationaryNarration.has(item.id))return display.apply(this,arguments);
        if(DataManager.isSkill(item)&&normal.has(item.id))this.push('wait');
        else if(item.name){if(MGSMainBattleTextActive())this.push('mgsV26ActionName',item.name);else this.push('addText',item.name);}
        else this.push('wait');
    };
    // Hide ordinary HP damage narration, not state/bleed/cover/KO cues.
    // Keep native hit/recovery motions and the old log wait duration.
    const hp=lp.displayHpDamage;
    if(hp)lp.displayHpDamage=function(target){
        if(!managed()||!target.result().hpAffected||target.result().hpDamage<=0)return hp.apply(this,arguments);
        if(!target.result().drain)this.push('performDamage',target);
        this.push('wait');
    };
    // The three custom damage paths enqueue the same plain damage sentence.
    // Replace only that sentence with the original wait, leaving its popup,
    // HP timeline, and other queued methods in place.
    const push=lp.push;
    lp.push=function(name,...args){
        if(managed()&&name==='addText'&&typeof args[0]==='string'&&/^.+は[0-9]+のダメージを受けた！$/.test(args[0]))return push.call(this,'wait');
        if(BattleManager._mgsApe&&name==='addText'&&typeof args[0]==='string')args[0]=args[0].replace(/[！。]+$/u,'');
        return push.call(this,name,...args);
    };
})();

// Main battle V05: preview visibility only. The engine processes input after
// updateVisibility, so close the preview again after input on the same frame.
function MGSBattlePreviewCovered(scene){
    return !!(scene._helpWindow?.visible||scene._skillWindow?.visible||scene._itemWindow?.visible);
}
(()=>{
    const update=Scene_Battle.prototype.update;
    if(!update)return;
    const names=['_mgsTelegraph','_mgsTorturePreview','_mgsGravePreview','_mgsPrisonPreview','_mgsFatherPreview','_mgsBrothersPreview'];
    Scene_Battle.prototype.update=function(){
        const out=update.apply(this,arguments);
        if(MGSBattlePreviewCovered(this))for(const name of names)this[name]?.hide();
        return out;
    };
})();


// Main battle V08: accepted ape preview effects; presentation only.
(()=>{
    'use strict';
    const p=PluginManager.parameters('MGS_BattleCore');
    if(p.ApeEffectsEnabled==='false')return;
    const lp=Window_BattleLog.prototype;
    const num=(k,d,min,max)=>{const v=p['Ape'+k];const n=v==null||v===''?d:Number(v);return Number.isFinite(n)?Math.max(min,Math.min(max,n)):d;};
    const se=(k,name,volume,pitch)=>({name:p['Ape'+k+'Se']??name,volume:num(k+'Volume',volume,0,100),pitch:num(k+'Pitch',pitch,50,150),pan:0});
    const sounds={dash:se('HeavyDash','SE_GiantApeDash',35,85),impact:se('HeavyImpact','SE_GiantApeImpact',85,78),layer:se('HeavyLayer','Blow3',45,78),first:se('ComboFirst','Blow1',85,110),second:se('ComboSecond','Blow3',90,105),wind:se('SpinWind','Wind5',85,83),windLayer:se('SpinWindLayer','Wind6',60,80)};
    const scale=(k,d)=>num(k+'Scale',d,0,300)/100;
    const shake={42:num('HeavyShake',9,0,9),43:num('ComboShake',3,0,9),44:num('SpinShake',7,0,9)};
    const play=k=>{const s=sounds[k];if(s?.name&&s.volume>0)AudioManager.playSe({...s});};
    const special=(a,act)=>!!BattleManager._mgsApe&&a?.isEnemy?.()&&a.enemyId()===14&&[42,43,44].includes(act?.item?.()?.id);
    const counts=new WeakMap();
    // Clone only the approved MV cells, never edit the shared animation DB.
    // Disable embedded SE/flash: each accepted SE and shake is scheduled explicitly.
    function effect(log,b,id,first,count,rate,mul){
        if(mul<=0)return null;
        const ss=log._spriteset,base=$dataAnimations[id];
        if(!base?.frames||!ss?.findTargetSprite?.(b))return null;
        const frames=base.frames.slice(first,first+count).map(f=>f.map(c=>{
            const v=c.slice();v[1]*=mul;v[2]*=mul;v[3]*=mul;return v;
        }));
        if(!frames.length)return null;
        const data={...base,frames,timings:[]};
        // Direct creation keeps the cropped animation local to this battle.
        // Pass actor mirroring back to the engine to reproduce the preview orientation.
        ss.createAnimationSprite([b],data,!!ss.animationShouldMirror(b),0);
        const sprite=ss.lastAnimationSprite();
        sprite._rate=rate;sprite.setupDuration();
        return sprite;
    }
    lp.mgsApeV08Wait=function(frames){this._waitCount=Math.max(0,frames|0);};
    lp.mgsApeV08Sound=function(k){play(k);};
    lp.mgsApeV08Wind=function(b){effect(this,b,89,0,16,3,scale('Spin',170));play('wind');};
    lp.mgsApeV08HitVisual=function(b,id,n){
        const combo=id===43;
        const sprites=[];
        sprites.push(effect(this,b,1,0,5,4,combo?scale(n===0?'ComboFirst':'ComboSecond',n===0?115:130):scale('HeavyHit',180)));
        if(!combo)sprites.push(effect(this,b,26,20,5,4,scale('HeavyBurst',140)));
        // Wait for the first visible cell, including cold-load time, before impact.
        this._mgsApeV08HitSprites=sprites.filter(Boolean);
        this.setWaitMode('mgsApeV08Impact');
    };
    const waitMode=lp.updateWaitMode;
    lp.updateWaitMode=function(){
        if(this._waitMode==='mgsApeV08Impact'){
            const waiting=(this._mgsApeV08HitSprites||[]).some(s=>s.isPlaying()&&(!s.isReady()||s._duration>s._animation.frames.length*s._rate-4));
            if(!waiting){this._waitMode='';this._mgsApeV08HitSprites=null;}
            return waiting;
        }
        return waitMode.apply(this,arguments);
    };
    lp.mgsApeV08Impact=function(id,n){
        if(id===43)play(n===0?'first':'second');else{play('impact');play('layer');}
        if(shake[id]>0)$gameScreen.startShake(shake[id],num('ShakeSpeed',9,1,9),num('ShakeFrames',18,1,60));
    };
    lp.mgsApeV08NativeDamage=function(b){
        // Preserve MZ damage motion, but do not layer the default actor damage SE.
        const old=SoundManager.playActorDamage;SoundManager.playActorDamage=()=>{};
        try{this.performDamage(b);}finally{SoundManager.playActorDamage=old;}
    };
    lp.mgsApeV08NoWait=function(){};
    const start=lp.startAction;
    lp.startAction=function(a,act,targets){
        if(!special(a,act))return start.apply(this,arguments);
        counts.set(act,0);
        // Same native action/movement/name path; omit only default enemy attack SE/animation.
        this.push('performActionStart',a,act);this.push('waitForMovement');
        this.push('performAction',a,act);this.displayAction(a,act.item());
    };
    const invoke=BattleManager.invokeAction;
    BattleManager.invokeAction=function(a,b){
        const act=this._action,l=this._logWindow;
        if(!special(a,act)||!a.isAlive()||!b.isAlive()||this._mgsApe.skip||!l?._spriteset?.findTargetSprite?.(b))return invoke.apply(this,arguments);
        const id=act.item().id,n=counts.get(act)||0;counts.set(act,n+1);
        if(id===42){l.push('mgsApeV08Sound','dash');l.push('mgsApeV08Wait',10);}
        if(id===44){l.push('mgsApeV08Wind',a);l.push('mgsApeV08Wait',15);l.push('mgsApeV08Sound','windLayer');l.push('mgsApeV08Wait',19);}
        l.push('mgsApeV08HitVisual',b,id,n);l.push('mgsApeV08Impact',id,n);
        const before=l._methods.length;
        const out=invoke.apply(this,arguments);
        // V37 still captures HP/results. Only its full-animation waits for this
        // hit are replaced: the impact boundary above has already synchronized them.
        for(const m of l._methods.slice(before)){
            if(m.name==='mgsPrisonWaitAnimation')m.name='mgsApeV08NoWait';
            if(m.name==='performDamage'&&m.params[0]===b)m.name='mgsApeV08NativeDamage';
        }
        // Native log/popup waits remain; do not overlap the next hit or return.
        l.push('mgsPrisonWaitAnimation');
        return out;
    };
})();

// V12: native battle log presentation for the main torture battle only.
(()=>{
 'use strict';
 const active=()=>!!BattleManager._mgsTorture?.main;
 const lp=Window_BattleLog.prototype;
 const display=lp.displayAction;
 lp.displayAction=function(subject,item){if(active()&&DataManager.isSkill(item)&&item.id===51){this.push('wait');return;}return display.apply(this,arguments);};
 const hp=lp.displayHpDamage;
 lp.displayHpDamage=function(target){if(!active()||!target.result().hpAffected)return hp.apply(this,arguments);const r=target.result();if(r.hpDamage>0&&!r.drain)this.push('performDamage',target);if(r.hpDamage<0)this.push('performRecovery',target);this.push('wait');};
 const mp=lp.displayMpDamage;
 lp.displayMpDamage=function(target){if(!active())return mp.apply(this,arguments);if(target.isAlive()&&target.result().mpDamage!==0){if(target.result().mpDamage<0)this.push('performRecovery',target);this.push('wait');}};
 const tp=lp.displayTpDamage;
 lp.displayTpDamage=function(target){if(!active())return tp.apply(this,arguments);};
 const push=lp.push;
 lp.push=function(name,...args){if(active()&&name==='addText'&&typeof args[0]==='string')args[0]=args[0].replace(/[！。]+$/u,'');return push.call(this,name,...args);};
 // Bound displayed lines without mutating native baseline stacks or silently dropping queued result pages.
 const refresh=lp.refresh;
 lp.refresh=function(){if(!active()||!this._lines||this._lines.length<=2)return refresh.apply(this,arguments);const lines=this._lines;this._lines=lines.slice(-2);try{return refresh.apply(this,arguments);}finally{this._lines=lines;}};
 const rect=Scene_Battle.prototype.logWindowRect;
 Scene_Battle.prototype.logWindowRect=function(){if(!active())return rect.apply(this,arguments);return new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(2,false));};
})();

// V14: Both vertical and horizontal inputs select an ally during battle.
// Delegate to the existing horizontal navigation, preserving repeat/wrap,
// selection highlighting, sound and target validation. Other windows unchanged.
(()=>{
    'use strict';
    const p=Window_BattleActor.prototype;
    p.cursorDown=function(wrap){return this.cursorRight(wrap);};
    p.cursorUp=function(wrap){return this.cursorLeft(wrap);};
})();

// V17: Accepted torture mock V03; visual-only, main Map145 only.
const MGSTortureEffects=(()=>{
 'use strict';
 const p=PluginManager.parameters('MGS_BattleCore');
 const active=()=>p.TortureEffectsEnabled!=='false'&&!!BattleManager._mgsTorture?.main;
 const ready=l=>active()&&!!l?._spriteset?.findTargetSprite&&!!l._spriteset._effectsContainer;
 const num=(k,d,min,max)=>{const v=p['Torture'+k],n=v==null||v===''?d:Number(v);return Number.isFinite(n)?Math.max(min,Math.min(max,n)):d;};
 const se=(k,n,v,r)=>({name:p['Torture'+k+'Se']??n,volume:num(k+'Volume',v,0,100),pitch:num(k+'Pitch',r,50,150),pan:0});
 const sounds={wind:se('SweepWind','Wind7',65,82),hit:se('SweepHit','Slash4',88,82),layer:se('SweepLayer','Slash3',55,90),lick:se('Lick','Absorb1',70,83),floor:se('Floor','Absorb1',80,85),suck:se('Direct','Absorb1',70,83),regenUp:se('RegenUp','Up2',65,80),atk:se('AtkUp','Up4',70,85),def:se('DefUp','Up2',65,80),regen:se('Regen','Recovery',70,90)};
 const play=k=>{const s=sounds[k];if(s?.name&&s.volume>0)AudioManager.playSe({...s});};
 const scale=(k,d)=>num(k+'Scale',d,0,300)/100;
 const light=()=>p.TortureSweepStyle!=='heavy';
 const lp=Window_BattleLog.prototype,clamp=x=>Math.max(0,Math.min(1,x));
 const sprite=(l,b)=>l._spriteset?.findTargetSprite?.(b);
 // Coordinates in the existing effects container; never rotate or tint battlers.
 function point(l,b){const sp=sprite(l,b);if(!sp)return null;const c=l._spriteset._effectsContainer;const v=sp.parent===c?{x:sp.x,y:sp.y}:c.toLocal(sp.parent.toGlobal(new PIXI.Point(sp.x,sp.y)));return {x:v.x,y:v.y,h:sp.mainSprite?.().height||sp.height||64};}
 function effect(l,b,id,count,rate,mul,name,position,dy=0){
  const ss=l._spriteset,base=$dataAnimations[id];if(!mul||!base?.frames||!sprite(l,b))return null;
  const frames=base.frames.slice(0,count).map(f=>f.map(c=>{const v=c.slice();v[1]*=mul;v[2]=v[2]*mul+dy;v[3]*=mul;return v;}));
  if(!frames.length)return null;
  const data={...base,frames,timings:[],position:position??base.position};if(name)data.animation1Name=name;
  ss.createAnimationSprite([b],data,!!ss.animationShouldMirror(b),0);const sp=ss.lastAnimationSprite();sp._rate=rate;sp.setupDuration();return sp;
 }
 // A local animated overlay for the approved pixel particles. No gameplay RNG.
 function overlay(l,duration,draw,events={}){
  if(!ready(l))return null;
  const bmp=new Bitmap(Graphics.width||816,Graphics.height||624);bmp.smooth=false;
  const sp=new Sprite(bmp),parent=l._spriteset._effectsContainer;let t=0;
  sp._mgsDone=false;sp.update=function(){if(sp._mgsDone)return;bmp.clear();if(events[t])events[t]();draw(bmp,t);t++;if(t>duration){sp._mgsDone=true;parent.removeChild(sp);sp.destroy({children:true,texture:false,baseTexture:false});bmp.destroy();}};
  parent.addChild(sp);return sp;
 }
 function rect(b,x,y,w,h,col){b.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)),col);}
 function dot(b,x,y,n){const z=scale('Blood',100);if(!z)return;n=Math.max(2,n*z);rect(b,x,y,n,n,'#6f1024');rect(b,x+1,y+1,n-2,n-2,'#e83a47');if(n>=6)rect(b,x+1,y+1,2,2,'#ff8082');}
 function waitOverlay(l,sp,anim=[]){l._mgsV17Wait={sp,anim:anim.filter(Boolean)};l.setWaitMode('mgsV17Effect');}
 const wait=lp.updateWaitMode;lp.updateWaitMode=function(){if(this._waitMode==='mgsV17Effect'){const q=this._mgsV17Wait,waiting=!!q&&((q.sp&&!q.sp._mgsDone)||q.anim.some(s=>s.isPlaying()));if(!waiting){this._mgsV17Wait=null;this._waitMode='';}return waiting;}return wait.apply(this,arguments);};
 lp.mgsV17SweepWind=function(){play('wind');this._waitCount=light()?12:22;};
 lp.mgsV17Sweep=function(bs){if(!ready(this))return;const a=bs.map(b=>light()?effect(this,b,7,8,2,scale('SweepLight',100),null,1):effect(this,b,29,9,3,scale('Sweep',145),null,1));this._mgsV17SweepSprites=a.filter(Boolean);this.setWaitMode('mgsV17SweepReady');};
 const wait2=lp.updateWaitMode;lp.updateWaitMode=function(){if(this._waitMode==='mgsV17SweepReady'){const waiting=(this._mgsV17SweepSprites||[]).some(s=>s.isPlaying()&&(!s.isReady()||s._duration>s._animation.frames.length*s._rate-5));if(!waiting){this._waitMode='';this._mgsV17SweepSprites=null;}return waiting;}return wait2.apply(this,arguments);};
 lp.mgsV17SweepHit=function(bs){play('hit');play('layer');const sh=light()?num('SweepLightShake',2,0,9):num('SweepShake',6,0,9);if(sh)$gameScreen.startShake(sh,num('ShakeSpeed',9,1,9),light()?num('SweepLightShakeFrames',10,1,60):num('ShakeFrames',16,1,60));const duration=light()?10:16;overlay(this,duration,(bmp,t)=>{for(const b of bs){const a=point(this,b);if(!a)continue;for(let i=0;i<(light()?4:8);i++)dot(bmp,a.x+(i%4-1.5)*t*1.25,a.y-a.h/2+(i*13%31-15)*t/16,light()?3:4);}});};
 lp.mgsV17Flow=function(b,mode,target){if(!ready(this))return;const l=this,hit=mode==='lick'?58:mode==='floor'?55:52,particles=mode==='suck'?19:18;
  const pos=()=>{const a=point(l,b);if(!a)return null;const to=[a.x+(mode==='floor'?10:0),a.y-a.h*.76];let from;
   if(mode==='lick')from=[a.x+36,a.y-a.h*.39];else if(mode==='floor')from=[a.x+62,a.y+19];else{const t=point(l,target);if(!t)return null;from=[t.x-10,t.y-t.h/2];}return {from,to};};
  const events={};events[mode==='lick'?23:mode==='floor'?13:6]=()=>play(mode);
  events[hit-20]=()=>effect(l,b,60,7,4,scale('Absorb',72),'MGS_Torture_Blood',1,-20);
  const sp=overlay(l,hit+8,(bmp,t)=>{const q=pos();if(!q)return;const {from,to}=q,curve=mode==='lick'?12:mode==='floor'?30:26,n=mode==='suck'?19:particles;
   if(mode==='floor'&&t<hit){const f=1-clamp(t/hit);for(let i=0;i<19*f;i++)dot(bmp,from[0]+i*37%63-31,from[1]+i*11%16-8,4);}
   if(mode==='lick'&&t<40)for(let i=0;i<8*(1-t/40);i++)dot(bmp,from[0]+i%3*5,from[1]+i*3,4);
   for(let i=0;i<n;i++){const x=(t-i*1.6)/(hit-n*1.6);if(x<0||x>1)continue;const j=Math.sin(i*2.7+x*5)*9*Math.sin(x*Math.PI);dot(bmp,from[0]+(to[0]-from[0])*x+j,from[1]+(to[1]-from[1])*x-Math.sin(x*Math.PI)*curve+j*.5,4+2*(i%3));}
  },events);waitOverlay(l,sp);};
 lp.mgsV17Aura=function(b,kind){if(!ready(this))return;const l=this,red=kind!=='def',z=scale('Aura',105);play(kind==='regen'?'regenUp':kind);
  const a=effect(l,b,57,10,4,z,red?'MGS_Torture_Red':'MGS_Torture_Blue',2,-28);
  const sp=z?overlay(l,38,(bmp,t)=>{const v=point(l,b);if(!v)return;const ctx=bmp.context;ctx.save();ctx.globalAlpha=Math.sin(Math.PI*clamp(t/38))*.7;for(let i=0;i<14;i++){const ang=i*2.39;rect(bmp,v.x+Math.cos(ang)*(28+12*Math.sin(t*.13+i))*z,v.y-((t*2.5+i*13)%118)*z, (3+i%2*2)*z,(9+i%3*3)*z,red?'#e64042':'#559dff');}ctx.restore();}):null;waitOverlay(l,sp,[a]);};
 lp.mgsV17Regen=function(b){if(!ready(this))return;const a=effect(this,b,38,14,3,scale('Regen',115),null,1);play('regen');waitOverlay(this,null,[a]);};
 const special=(b,action)=>active()&&b?.isEnemy?.()&&[52,53,54,55].includes(action?.item?.()?.id);
 const start=lp.startAction;lp.startAction=function(b,act,targets){
  // MZ's negative animation ID on enemy skills plays only a sound, not a sprite animation.
  // Restore the actual slash without modifying DB or the original action/motion queue.
  if(BattleManager._mgsTorture?.main&&b?.isEnemy?.()&&act?.item?.()?.id===51&&$dataAnimations[6]&&Array.isArray(this._methods)){
   const first=this._methods.length,out=start.apply(this,arguments);
   for(const m of this._methods.slice(first))if(m.name==='showAnimation'&&m.params[0]===b&&m.params[2]===-1)m.params[2]=6;
   return out;
  }
  if(!ready(this)||!special(b,act))return start.apply(this,arguments);this.push('performActionStart',b,act);this.push('waitForMovement');this.push('performAction',b,act);this.displayAction(b,act.item());if(act.item().id===55){this.push('mgsV17SweepWind');this.push('mgsV17Sweep',targets.slice());this.push('mgsV17SweepHit',targets.slice());}};
 // Queue only successful intake/strengthening. Direct-drain aura is deferred until after its own damage popup.
 const pending=new WeakMap();
 function feed(b,m,d,n,g,kind){const l=BattleManager._logWindow;if(!ready(l)||!(n>0))return;l.push('mgsV17Flow',b,m,d);if(g>0){if(m==='suck')pending.set(l,[b,kind]);else l.push('mgsV17Aura',b,kind);}}
 function regen(b){const l=BattleManager._logWindow;if(ready(l))l.push('mgsV17Regen',b);}
 const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){const l=this._logWindow,act=this._action;if(!ready(l)||!special(a,act))return invoke.apply(this,arguments);const start=l._methods.length,id=act.item().id;pending.delete(l);const out=invoke.apply(this,arguments);const methods=l._methods.slice(start);
  // The old native hit sound would layer an unapproved SE; keep the damage motion.
  if(id===55||id===54)for(const m of methods)if(m.name==='performDamage'&&m.params[0]===b)m.name='mgsV17NativeDamage';
  const aura=pending.get(l);pending.delete(l);if(aura)l.push('mgsV17Aura',...aura);return out;};
 lp.mgsV17NativeDamage=function(b){const old=SoundManager.playActorDamage;SoundManager.playActorDamage=()=>{};try{this.performDamage(b);}finally{SoundManager.playActorDamage=old;}};
 // One log method creates all damage sprites and HP impacts in one update.
 // Reuse the existing batch renderer; suppress duplicate actor SE only when
 // the approved sweep sound is enabled. No individual damage waits.
 lp.mgsV19SweepDamage=function(entries){
  const old=SoundManager.playActorDamage;if(ready(this))SoundManager.playActorDamage=()=>{};
  try{this.mgsPrisonBatchDamage(entries);}finally{SoundManager.playActorDamage=old;}
  for(const [b] of entries)if(b.isDead())this.performCollapse(b);
  this.wait();
 };
 const rec=lp.mgsEnemyRecovery;lp.mgsEnemyRecovery=function(b,n){if(!ready(this)||!b?.isEnemy?.()||b.index()!==0)return rec.apply(this,arguments);const old=SoundManager.playRecovery;SoundManager.playRecovery=()=>{};try{return rec.apply(this,arguments);}finally{SoundManager.playRecovery=old;}};
 return Object.freeze({feed,regen});
})();

// V22: main graveyard native log presentation only.
(()=>{
 'use strict';
 const active=()=>!!BattleManager._mgsGrave?.main;
 const lp=Window_BattleLog.prototype;
 const display=lp.displayAction;
 lp.displayAction=function(subject,item){if(active()&&DataManager.isSkill(item)&&[63,64].includes(item.id)){if(item.id===63)this.push('mgsV26ActionName','強撃');else this.push('wait');return;}return display.apply(this,arguments);};
 const hp=lp.displayHpDamage;
 lp.displayHpDamage=function(target){if(!active()||!target.result().hpAffected)return hp.apply(this,arguments);const r=target.result();if(r.hpDamage>0&&!r.drain)this.push('performDamage',target);if(r.hpDamage<0)this.push('performRecovery',target);this.push('wait');};
 const mp=lp.displayMpDamage;
 lp.displayMpDamage=function(target){if(!active())return mp.apply(this,arguments);if(target.isAlive()&&target.result().mpDamage!==0){if(target.result().mpDamage<0)this.push('performRecovery',target);this.push('wait');}};
 const tp=lp.displayTpDamage;
 lp.displayTpDamage=function(target){if(!active())return tp.apply(this,arguments);};
 const push=lp.push;
 lp.push=function(name,...args){if(active()&&name==='addText'&&typeof args[0]==='string')args[0]=args[0].replace(/[！。]+$/u,'');return push.call(this,name,...args);};
 const refresh=lp.refresh;
 lp.refresh=function(){if(!active()||!this._lines||this._lines.length<=2)return refresh.apply(this,arguments);const lines=this._lines;this._lines=lines.slice(-2);try{return refresh.apply(this,arguments);}finally{this._lines=lines;}};
 const rect=Scene_Battle.prototype.logWindowRect;
 Scene_Battle.prototype.logWindowRect=function(){if(!active())return rect.apply(this,arguments);return new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(2,false));};
})();

// V23: accepted graveyard mock V02, main Map147 only. Presentation, no combat RNG.
const MGSGraveEffects=(()=>{
 'use strict';
 const p=PluginManager.parameters('MGS_BattleCore'),lp=Window_BattleLog.prototype;
 const active=()=>!!BattleManager._mgsGrave?.main&&p.GraveEffectsEnabled!=='false';
 const ready=l=>active()&&!!l?._spriteset?.findTargetSprite&&!!l._spriteset._effectsContainer;
 const num=(k,d,min,max)=>{const v=p['Grave'+k],n=v==null||v===''?d:Number(v);return Number.isFinite(n)?Math.max(min,Math.min(max,n)):d;};
 const se=(k,n,v,r)=>({name:p['Grave'+k+'Se']??n,volume:num(k+'Volume',v,0,100),pitch:num(k+'Pitch',r,50,150),pan:0});
 const sounds={pre:se('PreHit','Blow3',70,93),normal:se('NormalHit','Blow3',73,90),atk:se('AtkUp','Up4',70,85),def:se('DefUp','Up2',65,80),life:se('LifeUp','Darkness3',60,80),heal:se('Heal','Recovery',65,90),regen:se('Regen','Recovery',70,90),bleed:se('Bleed','Slash4',78,100),bleedLayer:se('BleedLayer','Slash1',48,90),wind:se('HeavyWind','Wind7',55,75),heavy:se('HeavyHit','Slash4',85,80),heavyLayer:se('HeavyLayer','Blow2',65,80),follow:se('Follow','Slash4',80,90)};
 const play=k=>{const s=sounds[k==='speed'?'atk':k];if(s?.name&&s.volume>0)AudioManager.playSe({...s});};
 const scale=(k,d=100)=>num(k+'Scale',d,0,300)/100,clamp=x=>Math.max(0,Math.min(1,x));
 const sprite=(l,b)=>l._spriteset?.findTargetSprite?.(b);
 function point(l,b){const sp=sprite(l,b);if(!sp)return null;const c=l._spriteset._effectsContainer;const v=sp.parent===c?{x:sp.x,y:sp.y}:c.toLocal(sp.parent.toGlobal(new PIXI.Point(sp.x,sp.y)));return {x:v.x,y:v.y,h:sp.mainSprite?.().height||sp.height||64};}
 function effect(l,b,id,rate,mul,name,dy=0){const ss=l._spriteset,base=$dataAnimations[id];if(!mul||!base?.frames||!sprite(l,b))return null;const frames=base.frames.map(f=>f.map(c=>{const v=c.slice();v[1]*=mul;v[2]=v[2]*mul+dy;v[3]*=mul;return v;}));const data={...base,frames,timings:[],position:1};if(name)data.animation1Name=name;ss.createAnimationSprite([b],data,!!ss.animationShouldMirror(b),0);const sp=ss.lastAnimationSprite();sp._rate=rate;sp.setupDuration();return sp;}
 function overlay(l,duration,draw,done=()=>{}){if(!ready(l))return null;const bmp=new Bitmap(Graphics.width||816,Graphics.height||624);bmp.smooth=false;const sp=new Sprite(bmp),parent=l._spriteset._effectsContainer;let t=0;sp._mgsDone=false;sp.update=function(){if(sp._mgsDone)return;bmp.clear();draw(bmp,t++);if(t>duration){done();sp._mgsDone=true;parent.removeChild(sp);sp.destroy({children:true,texture:false,baseTexture:false});bmp.destroy();}};parent.addChild(sp);return sp;}
 function rect(b,x,y,w,h,col){b.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)),col);}
 function wait(l,mode,anim=[],sp=null){l._mgsV23Wait={anim:anim.filter(Boolean),sp};l.setWaitMode(mode);}
 const update=lp.updateWaitMode;lp.updateWaitMode=function(){if(['mgsV23Ready','mgsV23Effect'].includes(this._waitMode)){const q=this._mgsV23Wait;const first=this._waitMode==='mgsV23Ready';const busy=!!q&&(q.sp&&!q.sp._mgsDone||q.anim.some(s=>s.isPlaying()&&(!first||!s.isReady()||s._duration>s._animation.frames.length*s._rate-4)));if(!busy){this._mgsV23Wait=null;this._waitMode='';}return !!busy;}return update.apply(this,arguments);};
 lp.mgsV23Wind=function(){play('wind');this._waitCount=15;};
 lp.mgsV23HitVisual=function(b,kind){if(!ready(this))return;const slash=['bleed','heavy','follow'].includes(kind);const z=kind==='heavy'?scale('Heavy',120):kind==='follow'?scale('Follow'):kind==='bleed'?scale('Bleed'):scale('Normal');const a=effect(this,b,slash?7:1,4,z);wait(this,'mgsV23Ready',[a]);};
 lp.mgsV23Impact=function(b,kind){if(!ready(this))return;play(kind);if(kind==='heavy'){play('heavyLayer');const sh=num('HeavyShake',4,0,9);if(sh)$gameScreen.startShake(sh,num('ShakeSpeed',9,1,9),num('ShakeFrames',14,1,60));}if(kind==='bleed'){const l=this,z=scale('Blood');overlay(l,16,(bmp,t)=>{if(t===12)play('bleedLayer');if(!z)return;const a=point(l,b);if(!a)return;for(let i=0;i<7;i++){const x=a.x+(i%4-1.5)*t*1.2*z,y=a.y-a.h*.5+(i*13%31-15)*t/16*z;rect(bmp,x,y,4*z,4*z,'#6f1024');rect(bmp,x+z,y+z,2*z,2*z,'#e83a47');}});}};
 lp.mgsV23Aura=function(b,kind){if(!ready(this))return;const l=this,z=scale('Aura'),a=point(l,b);if(!a)return;const colors={atk:'#e64042',def:'#559dff',life:'#c06bdf',speed:'#f0c46a'},asset={atk:'Red',def:'Blue',life:'Life',speed:'Speed'};play(kind);const anim=effect(l,b,57,4,z,'MGS_Grave_'+asset[kind],0);const target=sprite(l,b),baseX=target.scale.x,baseY=target.scale.y;const grow=kind==='life'?num('LifeGrowth',12,0,30)/100:0;
  const sp=overlay(l,40,(bmp,t)=>{const v=point(l,b);if(!v)return;const pulse=Math.sin(Math.PI*clamp(t/40));if(grow)target.scale.set(baseX*(1+grow*pulse),baseY*(1+grow*pulse));if(!z)return;const ctx=bmp.context;ctx.save();ctx.globalAlpha=pulse*.8;for(let i=0;i<18;i++){const ang=i*2.39,x=v.x+Math.cos(ang)*(26+12*Math.sin(t*.13+i))*z,y=v.y-((t*2.8+i*13)%Math.max(1,v.h));rect(bmp,x,y,(3+i%2*2)*z,(kind==='speed'?3:8+i%3*3)*z,colors[kind]);if(kind==='speed')rect(bmp,x-18*z,y,16*z,2*z,colors[kind]);}ctx.restore();},()=>{if(grow)target.scale.set(baseX,baseY);});wait(l,'mgsV23Effect',[anim],sp);};
 lp.mgsV23Heal=function(b,kind){if(!ready(this))return;const a=effect(this,b,38,3,scale(kind==='regen'?'Regen':'Heal',kind==='regen'?130:100));play(kind);wait(this,'mgsV23Effect',[a]);};
 lp.mgsV23NativeDamage=function(b){const old=SoundManager.playActorDamage;SoundManager.playActorDamage=()=>{};try{this.performDamage(b);}finally{SoundManager.playActorDamage=old;}};
 lp.mgsV23NativeRecovery=function(b){const old=SoundManager.playRecovery;SoundManager.playRecovery=()=>{};try{this.performRecovery(b);}finally{SoundManager.playRecovery=old;}};
 lp.mgsV23Secondary=function(b,n){const old=SoundManager.playActorDamage;SoundManager.playActorDamage=()=>{};try{this.mgsPrisonCounterDamage(b,n);}finally{SoundManager.playActorDamage=old;}};
 lp.mgsV23NoWait=function(){};
 const special=(a,act)=>active()&&a?.isEnemy?.()&&act?.item?.()?.id>=61&&act.item().id<=70;
 const start=lp.startAction;lp.startAction=function(a,act,targets){if(!ready(this)||!special(a,act))return start.apply(this,arguments);this.push('performActionStart',a,act);this.push('waitForMovement');this.push('performAction',a,act);this.displayAction(a,act.item());};
 const hit=(l,b,kind)=>{if(kind==='heavy')l.push('mgsV23Wind');l.push('mgsV23HitVisual',b,kind);l.push('mgsV23Impact',b,kind);};
 const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){const l=this._logWindow,act=this._action;if(!ready(l)||!special(a,act)||!a.isAlive()||!b.isAlive())return invoke.apply(this,arguments);const id=act.item().id,kind={61:'pre',62:'normal',63:'heavy',64:'normal',70:'bleed'}[id],buff={65:'atk',66:'def',67:'life',69:'speed'}[id];if(kind)hit(l,b,kind);else if(buff)l.push('mgsV23Aura',b,buff);else if(id===68)l.push('mgsV23Heal',b,'heal');
  const before=l._methods.length,out=invoke.apply(this,arguments);let followTarget=null,primaryPopup=false;for(const m of l._methods.slice(before)){if(m.name==='mgsV23HitVisual'&&m.params[1]==='follow')followTarget=m.params[0];if(m.name==='popupDamage'&&m.params[0]===b)primaryPopup=true;if(kind&&m.name==='mgsPrisonWaitAnimation'&&!followTarget&&!primaryPopup)m.name='mgsV23NoWait';if(kind&&m.name==='performDamage'&&m.params[0]===b)m.name='mgsV23NativeDamage';if(followTarget&&m.name==='mgsPrisonCounterDamage'&&m.params[0]===followTarget){m.name='mgsV23Secondary';followTarget=null;}if((id===67||id===68)&&m.name==='performRecovery'&&m.params[0]===b)m.name='mgsV23NativeRecovery';}if(kind)l.push('mgsPrisonWaitAnimation');return out;};
 function follow(b){const l=BattleManager._logWindow;if(!ready(l))return false;l.push('mgsPrisonWaitAnimation');hit(l,b,'follow');return true;}
 function regen(b){const l=BattleManager._logWindow;if(ready(l))l.push('mgsV23Heal',b,'regen');}
 const rec=lp.mgsEnemyRecovery;lp.mgsEnemyRecovery=function(b,n){if(!ready(this)||!b?.isEnemy?.())return rec.apply(this,arguments);const old=SoundManager.playRecovery;SoundManager.playRecovery=()=>{};try{return rec.apply(this,arguments);}finally{SoundManager.playRecovery=old;}};
 return Object.freeze({follow,regen});
})();


// V26: main Map148 prisoners — display only. No DB or lab changes.
(()=>{
 'use strict';
 const active=()=>!!BattleManager._mgsPrison?.main;
 const lp=Window_BattleLog.prototype;
 // Replace visible lines without touching the engine's baseline stack.
 lp.mgsV26ClearLines=function(){this._lines=[];this.refresh();};
 lp.mgsV26ResultPage=function(lines){this._lines=lines.slice(0,2);this.refresh();this._waitCount=MGSBattleMessageTiming.result;};
 lp.mgsV26SacrificeLine=function(line){this._lines=[line];this.refresh();this._waitCount=180;};
 lp.mgsV55SacrificePause=function(frames){this._waitCount=frames;};
 // V40: common dialogue hold, keeping separate queued dialogue methods.
 lp.mgsV39BrothersDialogue=function(line){this._lines=[line];this.refresh();this._waitCount=MGSBattleMessageTiming.dialogue;};
 lp.mgsV26ActionName=function(line){this._lines=[line];this.refresh();this._waitCount=MGSBattleMessageTiming.name;};
 lp.mgsV32SupportActionName=function(line){this._lines=[line];this.refresh();this._waitCount=MGSBattleMessageTiming.name;};
 const display=lp.displayAction;
 lp.displayAction=function(subject,item){
  if(!active()||!item)return display.apply(this,arguments);
  this.push('mgsV26ClearLines');
  if(DataManager.isSkill(item)){
   if([1,2,72,78,79].includes(item.id)){this.push('wait');return;}
   if(item.id===74||item.id===75){this.push('mgsV32SupportActionName',item.id===74?'命の分与':'装備生成');return;}
   if(item.id===77){this.push('mgsV26ActionName','魔獣の襲撃');return;}
  }
  if(item.name)this.push('mgsV26ActionName',item.name);else this.push('wait');
 };
 const push=lp.push;
 lp.push=function(name,...args){
  if(active()&&name==='addText'&&typeof args[0]==='string'){
   const line=args[0];
   if(/^.+は[0-9]+のダメージを受けた！$/.test(line))return push.call(this,'wait');
   if(/^.+の反撃！$/.test(line))return this.push('mgsV26ActionName','反撃');
   return push.call(this,'mgsV26ResultPage',[line.replace(/[！。]+$/u,'')]);
  }
  return push.call(this,name,...args);
 };
 const hp=lp.displayHpDamage;
 lp.displayHpDamage=function(target){if(!active()||!target.result().hpAffected)return hp.apply(this,arguments);const r=target.result();if(r.hpDamage>0&&!r.drain)this.push('performDamage',target);if(r.hpDamage<0)this.push('performRecovery',target);this.push('wait');};
 const mp=lp.displayMpDamage;
 lp.displayMpDamage=function(target){if(!active())return mp.apply(this,arguments);if(target.isAlive()&&target.result().mpDamage!==0){if(target.result().mpDamage<0)this.push('performRecovery',target);this.push('wait');}};
 const tp=lp.displayTpDamage;
 lp.displayTpDamage=function(target){if(!active())return tp.apply(this,arguments);};
 const rect=Scene_Battle.prototype.logWindowRect;
 Scene_Battle.prototype.logWindowRect=function(){if(!active())return rect.apply(this,arguments);return new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(2,false));};
 const refresh=lp.refresh;
 lp.refresh=function(){if(!active()||!this._lines||this._lines.length<=2)return refresh.apply(this,arguments);const lines=this._lines;this._lines=lines.slice(-2);try{return refresh.apply(this,arguments);}finally{this._lines=lines;}};
 const visibility=Scene_Battle.prototype.updateVisibility;
 Scene_Battle.prototype.updateVisibility=function(){const out=visibility.apply(this,arguments);const l=this._logWindow;if(active()&&BattleManager.isInputting()&&l?._lines?.length&&!l.isBusy?.())l.clear();return out;};
})();

// V27: accepted prisoners mock V04. Main Map148 only. Presentation has no gameplay RNG.
const MGSPrisonEffects=(()=>{
 'use strict';
 const p=PluginManager.parameters('MGS_BattleCore'),lp=Window_BattleLog.prototype;
 const active=()=>!!BattleManager._mgsPrison?.main&&p.PrisonEffectsEnabled!=='false';
 const ready=l=>active()&&!!l?._spriteset?.findTargetSprite&&!!l._spriteset._effectsContainer;
 const log=()=>BattleManager._logWindow;
 const num=(k,d,min,max)=>{const v=p['Prison'+k],n=v==null||v===''?d:Number(v);return Number.isFinite(n)?Math.max(min,Math.min(max,n)):d;};
 const se=(k,n,v,r)=>({name:p['Prison'+k+'Se']??n,volume:num(k+'Volume',v,0,100),pitch:num(k+'Pitch',r,50,150),pan:0});
 const sounds={hit:se('Hit','Blow3',70,93),slash:se('Slash','Slash4',82,85),heal:se('Heal','Recovery',65,90),down:se('Down','Darkness3',60,85),flow:se('Flow','Absorb1',65,83),forge:se('Forge','Sword4',65,80),atk:se('Atk','Up4',70,85),def:se('Def','Up2',65,80),huntStart:se('HuntStart','Darkness3',62,80),huntBeast:se('HuntBeast','Monster4',65,75),huntWind:se('HuntWind','Wind7',60,80),huntHit:se('HuntHit','Slash4',80,85),huntLayer:se('HuntLayer','Blow2',65,80)};
 const play=k=>{const s=sounds[k];if(s?.name&&s.volume>0)AudioManager.playSe({...s});};
 const scale=(k,d=100)=>num(k+'Scale',d,0,300)/100,clamp=x=>Math.max(0,Math.min(1,x));
 function sprite(l,b){return l._spriteset?.findTargetSprite?.(b);}
 function point(l,b){const sp=sprite(l,b);if(!sp)return null;const c=l._spriteset._effectsContainer;const v=sp.parent===c?{x:sp.x,y:sp.y}:c.toLocal(sp.parent.toGlobal(new PIXI.Point(sp.x,sp.y)));const h=sp.mainSprite?.().height||sp.height||64;return {x:v.x,y:v.y,h,cy:v.y-h/2};}
 function effect(l,b,id,mul=1,name){const ss=l._spriteset,base=$dataAnimations[id];if(!mul||!base?.frames||!sprite(l,b))return null;const frames=base.frames.map(f=>f.map(c=>{const v=c.slice();v[1]*=mul;v[2]*=mul;v[3]*=mul;return v;}));const data={...base,frames,timings:[],position:1};if(name)data.animation1Name=name;ss.createAnimationSprite([b],data,false,0);return ss.lastAnimationSprite();}
 function overlay(l,duration,draw,events={},assets=[]){if(!ready(l))return null;const bmp=new Bitmap(Graphics.width||816,Graphics.height||624);bmp.smooth=false;const sp=new Sprite(bmp),parent=l._spriteset._effectsContainer;let t=0;sp._mgsDone=false;sp.update=function(){if(sp._mgsDone)return;if(assets.some(a=>!a.isReady()))return;bmp.clear();if(events[t])events[t]();draw(bmp,t);if(++t>duration){sp._mgsDone=true;parent.removeChild(sp);sp.destroy({children:true,texture:false,baseTexture:false});bmp.destroy();}};parent.addChild(sp);return sp;}
 function rect(b,x,y,w,h,col){b.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)),col);}
 function wait(l,sp,anim=[]){l._mgsV27Wait={sp,anim:anim.filter(Boolean)};l.setWaitMode('mgsV27Effect');}
 const update=lp.updateWaitMode;lp.updateWaitMode=function(){if(this._waitMode==='mgsV27Effect'){const q=this._mgsV27Wait,waiting=!!q&&((q.sp&&!q.sp._mgsDone)||q.anim.some(s=>s.isPlaying()));if(!waiting){this._mgsV27Wait=null;this._waitMode='';}return waiting;}return update.apply(this,arguments);};
 lp.mgsV27Hit=function(b,kind){if(!ready(this))return;const a=effect(this,b,kind==='slash'?6:1,scale('Hit'));play(kind);wait(this,null,[a]);};
 lp.mgsV27Down=function(b){if(!ready(this))return;const l=this,z=scale('Down');play('down');overlay(l,40,(bmp,t)=>{const v=point(l,b);if(!v||!z)return;const p=clamp(t/40),ctx=bmp.context;ctx.save();ctx.globalAlpha=Math.sin(Math.PI*p)*.85;ctx.strokeStyle='#8d5cd8';ctx.lineWidth=3*z;ctx.lineCap='round';for(let i=0;i<12;i++){const ox=((i-5.5)*7+Math.sin(i*1.9+t*.08)*2)*z,top=v.cy+v.h*.35-v.h*.52+(i%3)*6*z+p*10*z,len=(12+i%4*4)*z;ctx.beginPath();ctx.moveTo(v.x+ox,top);ctx.lineTo(v.x+ox,top+len);ctx.stroke();if(i%2===0){ctx.beginPath();ctx.moveTo(v.x+ox-4*z,top+4*z);ctx.lineTo(v.x+ox-z,top+7*z);ctx.moveTo(v.x+ox+4*z,top+4*z);ctx.lineTo(v.x+ox+z,top+7*z);ctx.stroke();}}ctx.restore();bmp._baseTexture.update();});this._waitCount=4;};
 lp.mgsV27Flow=function(a,b,kind){if(!ready(this))return;const l=this,z=scale('Flow'),icons=kind==='forge'?ImageManager.loadSystem('IconSet'):null;const duration=kind==='forge'?33:40;const sp=overlay(l,duration,(bmp,t)=>{const v=point(l,a),w=point(l,b);if(!v||!w||!z)return;if(kind==='forge'){const q=clamp(t/33),x=v.x+(w.x-v.x)*q,y=v.cy+(w.cy-v.cy)*q-28*Math.sin(q*Math.PI);for(const [id,dx,dy] of [[97,0,0],[129,25,-7]])bmp.blt(icons,id%16*32,Math.floor(id/16)*32,32,32,Math.round(x+dx*z-16*z),Math.round(y+dy*z-16*z),32*z,32*z);}else{for(let i=0;i<16;i++){const q=(t-i*1.4)/17;if(q<0||q>1)continue;const x=v.x+(w.x-v.x)*q,y=v.cy+(w.cy-v.cy)*q-Math.sin(q*Math.PI)*(12+i%5*6);rect(bmp,x,y,(4+i%3*2)*z,(4+i%3*2)*z,'#59c66b');rect(bmp,x+z,y+z,2*z,2*z,'#eb9da9');}}},{0:()=>play(kind==='forge'?'forge':'flow')},icons?[icons]:[]);wait(l,sp);};
 lp.mgsV27Aura=function(b){if(!ready(this))return;const l=this,z=scale('Aura');play('atk');play('def');const anim=[effect(l,b,57,z,'MGS_Prison_Red'),effect(l,b,57,z,'MGS_Prison_Blue')];const sp=overlay(l,40,(bmp,t)=>{const v=point(l,b);if(!v||!z)return;const ctx=bmp.context;ctx.save();ctx.globalAlpha=Math.sin(Math.PI*clamp(t/40))*.8;for(let j=0;j<2;j++)for(let i=0;i<18;i++){const ang=i*2.39,x=v.x+(j?9:-9)*z+Math.cos(ang)*(26+12*Math.sin(t*.13+i))*z,y=v.y-((t*2.8+i*13)%Math.max(1,v.h));rect(bmp,x,y,(3+i%2*2)*z,(8+i%3*3)*z,j?'#559dff':'#e64042');}ctx.restore();});wait(l,sp,anim);};
 lp.mgsV27Heal=function(b){if(!ready(this))return;play('heal');const a=effect(this,b,38,scale('Heal'));wait(this,null,[a]);};
 lp.mgsV27Hunt=function(a,bs){if(!ready(this))return;const l=this,z=scale('Beast',90),im=ImageManager.loadAnimation('MGS_Prison_Beast');const sp=overlay(l,46,(bmp,t)=>{const v=point(l,a);if(!v||!z)return;for(let i=0;i<bs.length;i++){const d=t-8-i*3;if(d<0||d>38)continue;const q=clamp(d/38),w=point(l,bs[i]);if(!w)continue;const x=v.x+(w.x-v.x)*q,y=v.cy+(w.cy-v.cy)*q;const ctx=bmp.context;ctx.save();ctx.globalAlpha=Math.sin(Math.PI*q)*.88;bmp.blt(im,0,0,im.width,im.height,Math.round(x-im.width*z/2),Math.round(y-im.height*z/2),im.width*z,im.height*z);ctx.restore();}},{0:()=>play('huntStart'),16:()=>play('huntBeast'),30:()=>play('huntWind')},[im]);wait(l,sp);};
 lp.mgsV27HuntImpact=function(bs){if(!ready(this))return;play('huntHit');play('huntLayer');const sh=num('HuntShake',4,0,9);if(sh)$gameScreen.startShake(sh,9,num('HuntShakeFrames',18,1,60));const a=bs.map(b=>effect(this,b,7,.85*scale('Hit')));wait(this,null,a);};
 // Only override enemy actions that have approved bespoke visuals. Keep party, cover and resurrection choreography.
 const start=lp.startAction;lp.startAction=function(a,act,targets){const id=act?.item?.()?.id;if(!ready(this)||!a?.isEnemy?.()||![72,73,74,75,76,77].includes(id))return start.apply(this,arguments);this.push('performActionStart',a,act);this.push('waitForMovement');this.push('performAction',a,act);this.displayAction(a,act.item());if(id===72||id===76){for(const b of targets)this.push('mgsV27Hit',b,a.index()===1?'slash':'hit');}else if(id===77){const bs=$gameParty.battleMembers().filter(b=>b.isAlive());this.push('mgsV27Hunt',a,bs);this.push('mgsV27HuntImpact',bs);}};
 // Suppress duplicate native recovery/damage sounds for these already-scored visuals, keeping the actual motion and popups.
 const counterDamage=lp.mgsPrisonCounterDamage;lp.mgsPrisonCounterDamage=function(b,n){if(!ready(this)||!this._mgsV27MuteDamage)return counterDamage.apply(this,arguments);const old=SoundManager.playActorDamage;SoundManager.playActorDamage=()=>{};try{return counterDamage.apply(this,arguments);}finally{SoundManager.playActorDamage=old;}};
 lp.mgsV27ScoredDamage=function(b,n){this._mgsV27MuteDamage=true;try{this.mgsPrisonCounterDamage(b,n);}finally{this._mgsV27MuteDamage=false;}};
 lp.mgsV27Batch=function(entries){const old=SoundManager.playActorDamage;SoundManager.playActorDamage=()=>{};try{this.mgsPrisonBatchDamage(entries);}finally{SoundManager.playActorDamage=old;}};
 lp.mgsV27ScoredRecovery=function(b,n){const old=SoundManager.playRecovery;SoundManager.playRecovery=()=>{};try{this.mgsEnemyRecovery(b,n);}finally{SoundManager.playRecovery=old;}};
 const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){const l=this._logWindow,act=this._action,id=act?.item?.()?.id;if(!ready(l)||!a?.isEnemy?.()||![72,73,74,75,76,77].includes(id))return invoke.apply(this,arguments);const start=l._methods.length,out=invoke.apply(this,arguments);for(const m of l._methods.slice(start)){if(m.name==='mgsPrisonCounterDamage'&&((id===72||id===76)&&m.params[0]?.isActor?.()||[74,75].includes(id)&&m.params[0]===a))m.name='mgsV27ScoredDamage';if(id===77&&m.name==='mgsPrisonBatchDamage')m.name='mgsV27Batch';if([73,74].includes(id)&&m.name==='mgsEnemyRecovery')m.name='mgsV27ScoredRecovery';}return out;};
 function queue(name,...args){const l=log();if(!ready(l))return false;l.push(name,...args);return true;}
 return Object.freeze({donor:b=>queue('mgsV27Down',b),transfer(a,b,kind){if(!queue('mgsV27Flow',a,b,kind))return false;queue(kind==='forge'?'mgsV27Aura':'mgsV27Heal',b);return true;},heal:b=>queue('mgsV27Heal',b),counter:b=>queue('mgsV27Hit',b,'slash')});
})();

// V33: main father presentation. Preserve all battle math, dialogue and special animation waits.
(()=>{
 'use strict';
 const active=()=>!!BattleManager._mgsFather?.main;
 const lp=Window_BattleLog.prototype,display=lp.displayAction;
 lp.displayAction=function(subject,item){
  if(!active()||!item)return display.apply(this,arguments);
  this.push('mgsV31FatherClearPage');
  if(DataManager.isSkill(item)&&[1,2,83,85].includes(item.id)){this.push('wait');return;}
  return display.apply(this,arguments);
 };
 const rect=Scene_Battle.prototype.logWindowRect;
 Scene_Battle.prototype.logWindowRect=function(){if(!active())return rect.apply(this,arguments);return new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(2,false));};
 const refresh=lp.refresh;
 lp.refresh=function(){if(!active()||!this._lines||this._lines.length<=2)return refresh.apply(this,arguments);const lines=this._lines;this._lines=lines.slice(-2);try{return refresh.apply(this,arguments);}finally{this._lines=lines;}};
 const visibility=Scene_Battle.prototype.updateVisibility;
 Scene_Battle.prototype.updateVisibility=function(){const l=this._logWindow;if(active()&&BattleManager.isInputting()&&l?._lines?.length&&!l.isBusy?.()&&!$gameMessage.isBusy())l.mgsV31FatherClearPage();return visibility.apply(this,arguments);};
})();

// V34: approved Kanon Papa mock V01, with one immediate counter per damaging phantom-target action.
const MGSFatherEffects=(()=>{
 'use strict';
 const p=PluginManager.parameters('MGS_BattleCore'),lp=Window_BattleLog.prototype;
 const ready=l=>!!BattleManager._mgsFather?.main&&p.FatherEffectsEnabled!=='false'&&!!l?._spriteset?.findTargetSprite&&!!l._spriteset._effectsContainer;
 const number=(k,d,min,max)=>{const v=p['Father'+k],n=v==null||v===''?d:Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):d;};
 const scale=()=>number('EffectScale',100,0,300)/100, clamp=x=>Math.max(0,Math.min(1,x));
 const se=(name,volume,pitch)=>{const v=Math.min(100,Math.round(volume*number('SeVolume',100,0,150)/100));if(v)AudioManager.playSe({name,volume:v,pitch,pan:0});};
 const sprite=(l,b)=>l._spriteset?.findTargetSprite?.(b);
 function point(l,b){const sp=sprite(l,b);if(!sp)return null;const c=l._spriteset._effectsContainer,v=sp.parent===c?{x:sp.x,y:sp.y}:c.toLocal(sp.parent.toGlobal(new PIXI.Point(sp.x,sp.y)));return {x:v.x,y:v.y,h:sp.mainSprite?.().height||sp.height||64};}
 function effect(l,b,id,mul,first=0,count=99,name=null){const base=$dataAnimations[id],ss=l._spriteset,z=mul*scale();if(!base?.frames||!z||!sprite(l,b))return null;const frames=base.frames.slice(first,first+count).map(f=>f.map(c=>{const v=c.slice();v[1]*=z;v[2]*=z;v[3]*=z;return v;}));if(!frames.length)return null;const data={...base,frames,timings:[],position:1};if(name)data.animation1Name=name;ss.createAnimationSprite([b],data,!!ss.animationShouldMirror(b),0);const sp=ss.lastAnimationSprite();sp._rate=4;sp.setupDuration();return sp;}
 function overlay(l,duration,draw){const bmp=new Bitmap(Graphics.width||816,Graphics.height||624),sp=new Sprite(bmp),parent=l._spriteset._effectsContainer;let t=0;bmp.smooth=false;sp.update=function(){if(sp._mgsDone)return;bmp.clear();draw(bmp,t++);if(t>duration){sp._mgsDone=true;parent.removeChild(sp);sp.destroy({children:true,texture:false,baseTexture:false});bmp.destroy();}};parent.addChild(sp);return sp;}
 lp.mgsV34HitVisual=function(b,kind){if(!ready(this))return;const a=kind==='smash'?[effect(this,b,1,1.8,0,5),effect(this,b,26,1.4,20,5)]:[effect(this,b,kind==='self'?6:7,kind==='self'?1.1:kind.startsWith('rage')?1.35:kind==='follow'?1.15:1.05)];this._mgsV34HitSprites=a.filter(Boolean);this.setWaitMode('mgsV34HitReady');};
 const wait=lp.updateWaitMode;lp.updateWaitMode=function(){if(this._waitMode==='mgsV34HitReady'){const busy=(this._mgsV34HitSprites||[]).some(s=>s.isPlaying()&&(!s.isReady()||s._duration>s._animation.frames.length*s._rate-4));if(!busy){this._mgsV34HitSprites=null;this._waitMode='';}return busy;}return wait.apply(this,arguments);};
 lp.mgsV34Impact=function(kind){if(!ready(this))return;let sh=0;if(kind==='smash'){se('SE_GiantApeImpact',78,78);se('Blow3',45,78);sh=number('Shake',8,0,9);}else if(kind==='self')se('Slash1',70,80);else if(kind==='rage'){se('Slash4',85,82);sh=number('RageShake',5,0,9);}else if(kind==='rageFollow'){se('Slash3',85,75);sh=number('RageShake',5,0,9);}else if(kind==='follow')se('Slash3',85,85);else se('Slash4',80,90);if(sh)$gameScreen.startShake(sh,9,16);};
 lp.mgsV34Status=function(b,kind){if(!ready(this))return;const l=this,z=scale();if(kind==='down'||kind==='grief'){se('Down2',72,90);if(!z)return;overlay(l,40,(bmp,t)=>{const v=point(l,b);if(!v)return;const ctx=bmp.context,q=clamp(t/40);ctx.save();ctx.globalAlpha=Math.sin(Math.PI*q)*.85;ctx.strokeStyle='#8d5cd8';ctx.lineWidth=3*z;ctx.lineCap='round';for(let i=0;i<12;i++){const x=v.x+((i-5.5)*7+Math.sin(i*1.9+t*.08)*2)*z,top=v.y-v.h*.52+(i%3)*6*z+q*10*z,len=(12+i%4*4)*z;ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(x,top+len);ctx.stroke();if(i%2===0){ctx.beginPath();ctx.moveTo(x-4*z,top+4*z);ctx.lineTo(x-z,top+7*z);ctx.moveTo(x+4*z,top+4*z);ctx.lineTo(x+z,top+7*z);ctx.stroke();}}ctx.restore();bmp._baseTexture.update();});return;}
  if(kind==='hate')se('Up4',65,85);else se('Darkness3',kind==='rage'?75:65,75);if(kind==='hateMax')$gameScreen.startFlash([230,64,66,38],24);
  if(!z)return;effect(l,b,57,1,0,10,'MGS_Prison_Red');overlay(l,kind==='hateMax'?53:40,(bmp,t)=>{const v=point(l,b);if(!v)return;if(kind==='hateMax'&&t===13){effect(l,b,57,1,0,10,'MGS_Prison_Red');se('Up4',80,75);}const ctx=bmp.context;ctx.save();for(let j=0;j<(kind==='hateMax'?2:1);j++){const d=t-j*13;if(d<0||d>40)continue;ctx.globalAlpha=Math.sin(Math.PI*clamp(d/40))*.8;for(let i=0;i<18;i++){const ang=i*2.39,x=v.x+j*20*z+Math.cos(ang)*(26+12*Math.sin(d*.13+i))*z,y=v.y-((d*2.8+i*13)%Math.max(1,v.h));bmp.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round((3+i%2*2)*z)),Math.max(1,Math.round((8+i%3*3)*z)),'#e64042');}}ctx.restore();});};
 lp.mgsV34NoWait=function(){};
 lp.mgsV34ScoredDamage=function(b,n){const old=SoundManager.playActorDamage;SoundManager.playActorDamage=()=>{};try{this.mgsPrisonCounterDamage(b,n);}finally{SoundManager.playActorDamage=old;}};
 // Queued damage keeps its V37 HP snapshot: rename methods, never replace the objects.
 const invoke=BattleManager.invokeAction;BattleManager.invokeAction=function(a,b){const l=this._logWindow;if(!ready(l))return invoke.apply(this,arguments);const i=l._methods.length,out=invoke.apply(this,arguments);let scored=false;for(let j=i;j<l._methods.length;j++){const m=l._methods[j];if(m.name==='mgsV34Impact')scored=true;else if(['showAnimation','mgsV04EnemyReturn','mgsV34Status','mgsFatherSpeak'].includes(m.name))scored=false;else if(scored&&m.name==='mgsPrisonCounterDamage'){if(l._methods[j-1]?.name==='mgsPrisonWaitAnimation')l._methods[j-1].name='mgsV34NoWait';m.name='mgsV34ScoredDamage';}}return out;};
 const start=lp.startAction;lp.startAction=function(a,act,targets){const s=BattleManager._mgsFather,id=act?.item?.()?.id;if(s&&a?.isEnemy?.()&&id===84&&s.counterThisTurn)return; // only phantom healing/aging remains, no false attack cue
  if(!ready(this)||!a?.isEnemy?.()||![81,82,83,84,85].includes(id))return start.apply(this,arguments);this.push('performActionStart',a,act);this.push('waitForMovement');this.push('performAction',a,act);this.displayAction(a,act.item());};
 const q=(name,...args)=>{const l=BattleManager._logWindow;if(!ready(l))return false;l.push(name,...args);return true;};
 return Object.freeze({hit(b,kind){if(!q('mgsV34HitVisual',b,kind))return false;q('mgsV34Impact',kind);return true;},status:(b,kind)=>q('mgsV34Status',b,kind)});
})();


// Main V35: cap brothers log at two lines, clear stale results at input.
(()=>{
 'use strict';
 const active=()=>!!BattleManager._mgsBrothers?.main,lp=Window_BattleLog.prototype;
 // Match the existing main-battle technique name and recovery display paths.
 const display=lp.displayAction;lp.displayAction=function(subject,item){if(!active()||!item)return display.apply(this,arguments);this.push('mgsV31FatherClearPage');if(DataManager.isSkill(item)&&[1,2,41].includes(item.id)){this.push('wait');return;}if(item.name)this.push('mgsV26ActionName',item.name);else this.push('wait');};
 const rect=Scene_Battle.prototype.logWindowRect;
 Scene_Battle.prototype.logWindowRect=function(){return active()?new Rectangle(0,0,Graphics.boxWidth,this.calcWindowHeight(2,false)):rect.apply(this,arguments);};
 const refresh=lp.refresh;lp.refresh=function(){if(!active()||!this._lines||this._lines.length<=2)return refresh.apply(this,arguments);const lines=this._lines;this._lines=lines.slice(-2);try{return refresh.apply(this,arguments);}finally{this._lines=lines;}};
 const vis=Scene_Battle.prototype.updateVisibility;Scene_Battle.prototype.updateVisibility=function(){const l=this._logWindow;if(active()&&BattleManager.isInputting()&&l?._lines?.length&&!l.isBusy?.()&&!$gameMessage.isBusy())l.mgsV31FatherClearPage();return vis.apply(this,arguments);};
})();

// Main V38: accepted Brothers effects mock V05; visual-only queue methods.
(()=>{
 'use strict';
 const lp=Window_BattleLog.prototype,active=()=>!!BattleManager._mgsBrothers?.main;
 const ready=l=>active()&&!!l?._spriteset?.findTargetSprite&&!!l._spriteset._effectsContainer;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const se=(name,volume,pitch=100)=>AudioManager.playSe({name,volume,pitch,pan:0});
 const sprite=(l,b)=>l._spriteset?.findTargetSprite?.(b);
 function point(l,b){const sp=sprite(l,b);if(!sp?.parent)return null;const c=l._spriteset._effectsContainer,v=sp.parent===c?{x:sp.x,y:sp.y}:c.toLocal(sp.parent.toGlobal(new PIXI.Point(sp.x,sp.y)));const h=sp.mainSprite?.().height||sp.height||64;return {x:v.x,y:v.y,h,cy:v.y-h/2};}
 function effect(l,b,id,name=null,mul=1){const base=$dataAnimations[id],ss=l._spriteset;if(!base?.frames||!sprite(l,b))return null;const frames=base.frames.map(f=>f.map(c=>{const v=c.slice();v[1]*=mul;v[2]*=mul;v[3]*=mul;return v;}));const data={...base,frames,timings:[],position:1};if(name)data.animation1Name=name;ss.createAnimationSprite([b],data,!!ss.animationShouldMirror(b),0);return ss.lastAnimationSprite();}
 function overlay(l,duration,draw,events={},assets=[]){if(!ready(l))return null;const parent=l._spriteset._effectsContainer,bmp=new Bitmap(Graphics.width||816,Graphics.height||624),sp=new Sprite(bmp);let t=0;bmp.smooth=false;sp._mgsDone=false;sp.update=function(){if(sp._mgsDone)return;if(assets.some(a=>!a.isReady()))return;bmp.clear();events[t]?.();draw(bmp,t);bmp._baseTexture.update();if(++t>duration){sp._mgsDone=true;parent.removeChild(sp);sp.destroy({children:true,texture:false,baseTexture:false});bmp.destroy();}};parent.addChild(sp);return sp;}
 function wait(l,sp,anim=[]){l._mgsV38Wait={sp,anim:anim.filter(Boolean)};l.setWaitMode('mgsV38Effect');}
 const update=lp.updateWaitMode;lp.updateWaitMode=function(){if(this._waitMode!=='mgsV38Effect')return update.apply(this,arguments);const q=this._mgsV38Wait,busy=!!q&&(q.sp&&!q.sp._mgsDone||q.anim.some(a=>a.isPlaying()));if(!busy){this._mgsV38Wait=null;this._waitMode='';}return !!busy;};
 function ring(bmp,x,y,t){if(t<0||t>=24)return;const c=bmp.context;c.save();c.globalAlpha=Math.sin(Math.PI*t/24);c.strokeStyle='#f4f0d1';c.lineWidth=3;c.beginPath();c.arc(x,y,12+t*.65,0,Math.PI*2);c.stroke();c.restore();}
 function aura(bmp,v,t,kind,down){const c=bmp.context,color=['#e64042','#559dff','#c06bdf','#f0c46a'][kind],p=clamp(t/40);c.save();c.globalAlpha=Math.sin(Math.PI*p)*.8;for(let i=0;i<18;i++){const ang=i*2.39,x=v.x+Math.cos(ang)*(26+12*Math.sin(t*.13+i)),y=v.y-((t*2.8+i*13)%Math.max(1,v.h));bmp.fillRect(Math.round(x),Math.round(y),3+i%2*2,kind===3?3:8+i%3*3,color);if(kind===3)bmp.fillRect(Math.round(x-18),Math.round(y),16,2,color);}if(down){c.globalAlpha=Math.sin(Math.PI*p)*.85;c.strokeStyle='#8d5cd8';c.lineWidth=3;c.lineCap='round';for(let i=0;i<12;i++){const x=v.x+(i-5.5)*7+Math.sin(i*1.9+t*.08)*2,y=v.y-10-v.h*.52+i%3*6+p*10,len=12+i%4*4;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+len);c.stroke();if(i%2===0){c.beginPath();c.moveTo(x-4,y+4);c.lineTo(x-1,y+7);c.moveTo(x+4,y+4);c.lineTo(x+1,y+7);c.stroke();}}}c.restore();}
 lp.mgsV38Aura=function(bs,kind,rage){if(!ready(this))return;const l=this,asset=['Red','Blue','Life','Speed'][kind],targets=bs.filter(b=>sprite(l,b));if(rage)se('Darkness3',75,75);else{const [name,vol,pitch]=[['Up4',70,85],['Up2',65,80],['Darkness3',60,80],['Up4',70,85]][kind];se(name,vol,pitch);se('Down2',50,90);}const anim=targets.map(b=>effect(l,b,57,'MGS_Grave_'+asset));const sp=overlay(l,40,(bmp,t)=>{for(const b of targets){const v=point(l,b);if(v)aura(bmp,v,t,kind,!rage);}});if(!rage)wait(l,sp,anim);};
 lp.mgsV38Particles=function(b,color,bleed){if(!ready(this))return;const l=this;if(bleed)se('Slash1',80,100);const sp=overlay(l,24,(bmp,t)=>{const v=point(l,b);if(!v)return;const c=bmp.context;c.save();c.globalAlpha=1-t/24;for(let i=0;i<8;i++){const a=i*2.39;bmp.fillRect(Math.round(v.x+Math.cos(a)*t*1.2),Math.round(v.cy+Math.sin(a)*t*.8),4,4,color);}c.restore();});if(bleed)wait(l,sp);};
 lp.mgsV38Steal=function(from,to,index){if(!ready(this))return;const l=this,im=ImageManager.loadSystem('IconSet');const sp=overlay(l,35,(bmp,t)=>{const a=point(l,from),b=point(l,to);if(!a||!b)return;ring(bmp,a.x,a.cy,t);const p=clamp(t/35),x=a.x+(b.x-a.x)*p,y=a.cy+(b.cy-a.cy)*p-45*Math.sin(p*Math.PI),w=ImageManager.iconWidth,h=ImageManager.iconHeight;if(Number.isInteger(index)&&index>=0)bmp.blt(im,index%16*w,Math.floor(index/16)*h,w,h,Math.round(x-w/2),Math.round(y-h/2));},{0:()=>se('SE_ClothPullOff',75,115),35:()=>se('SE_StolenItemCatch',45,100)},[im]);wait(l,sp);};
 lp.mgsV38Blocked=function(b){if(!ready(this))return;const l=this,sp=overlay(l,24,(bmp,t)=>{const v=point(l,b);if(v)ring(bmp,v.x-20,v.cy,t);},{0:()=>se('SE_Evasion',80,100)});wait(l,sp);};
 // DOT uses the same poison SE for both drug side effects and poison itself.
 // Keep existing HP timeline/popups, suppress just the redundant standard damage sound.
 lp.mgsV38Dot=function(bs){if(!ready(this))return;this._mgsV38DotTargets=bs.slice();se('Poison',80,100);for(const b of bs){const sp=sprite(this,b);if(sp)sp.setBlendColor([232,48,48,112]);}const l=this;overlay(l,14,(bmp,t)=>{for(const b of bs){const sp=sprite(l,b);if(sp)sp.setBlendColor([232,48,48,Math.round(112*(1-t/14))]);}});};
 function muteDamage(l,fn,args){const actor=SoundManager.playActorDamage,enemy=SoundManager.playEnemyDamage;SoundManager.playActorDamage=SoundManager.playEnemyDamage=()=>{};try{return fn.apply(l,args);}finally{SoundManager.playActorDamage=actor;SoundManager.playEnemyDamage=enemy;}}
 const single=lp.mgsPrisonCounterDamage;lp.mgsPrisonCounterDamage=function(b,n){if(!active()||!this._mgsV38DotTargets?.includes(b))return single.apply(this,arguments);this._mgsV38DotTargets=null;return muteDamage(this,single,arguments);};
 const group=lp.mgsV30GroupHp;lp.mgsV30GroupHp=function(bs,n){if(active()&&n>0&&this._mgsV38DotTargets?.some(b=>bs.includes(b))){this._mgsV38DotTargets=null;return muteDamage(this,group,arguments);}if(active()&&n<0&&this._mgsV38RegenTargets?.some(b=>bs.includes(b))){this._mgsV38RegenTargets=null;const old=SoundManager.playRecovery;SoundManager.playRecovery=()=>{};try{return group.apply(this,arguments);}finally{SoundManager.playRecovery=old;}}return group.apply(this,arguments);};
 lp.mgsV38Regen=function(bs){if(!ready(this))return;this._mgsV38RegenTargets=bs.slice();se('Recovery',70,90);wait(this,null,bs.map(b=>effect(this,b,38,null,1.15)));};
 const rec=lp.mgsEnemyRecovery;lp.mgsEnemyRecovery=function(b,n){if(!active()||!this._mgsV38RegenTargets?.includes(b))return rec.apply(this,arguments);this._mgsV38RegenTargets=null;const old=SoundManager.playRecovery;SoundManager.playRecovery=()=>{};try{return rec.apply(this,arguments);}finally{SoundManager.playRecovery=old;}};
})();

// V40: final main-battle text boundary. Native status/KO/counter text has a
// 60F hold; native non-text waits (movement, numeric popups etc.) stay intact.
(()=>{
 'use strict';
 const lp=Window_BattleLog.prototype,active=MGSMainBattleTextActive;
 const titles=new Set(['mgsV26ActionName','mgsV32SupportActionName']);
 const speed=lp.messageSpeed;
 lp.messageSpeed=function(){return active()&&this._mgsV40TextWrite?MGSBattleMessageTiming.result:speed.apply(this,arguments);};
 const add=lp.addText;
 lp.addText=function(text){if(!active())return add.apply(this,arguments);const old=this._mgsV40TextWrite;this._mgsV40TextWrite=true;try{const out=add.apply(this,arguments);this._waitCount=MGSBattleMessageTiming.result;return out;}finally{this._mgsV40TextWrite=old;}};
 // Every title uses its own hold and then clears before the queued effect.
 // Do not clear the native baseline stack or discard HP timeline metadata.
 const push=lp.push;
 lp.push=function(name,...args){const out=push.call(this,name,...args);if(active()&&titles.has(name))push.call(this,'mgsV26ClearLines');return out;};
 // MZ's native path queues showAnimation before displayAction. For titles
 // only, put that same animation after the title/clear pair. Custom attack
 // choreography (which already queues its effect later) is unchanged.
 const start=lp.startAction;
 lp.startAction=function(subject,action,targets){const n=this._methods.length,out=start.apply(this,arguments);if(!active())return out;const ms=this._methods;const i=ms.findIndex((m,j)=>j>=n&&titles.has(m.name));if(i>n&&ms[i+1]?.name==='mgsV26ClearLines'){let j=i-1;while(j>=n&&['mgsV26ClearLines','mgsV31FatherClearPage'].includes(ms[j].name))j--;if(j>=n&&ms[j].name==='showAnimation'){const [anim]=ms.splice(j,1);ms.splice(i+1,0,anim);}}return out;};
 // Native waitForNewLine and displayCurrentState otherwise add a second
 // default 16F text-only delay, after the line's explicit 60F hold.
 const newline=lp.waitForNewLine;
 lp.waitForNewLine=function(){if(!active())return newline.apply(this,arguments);};
 const current=lp.displayCurrentState;
 lp.displayCurrentState=function(subject){const n=this._methods.length,out=current.apply(this,arguments);if(active()){const ms=this._methods;if(ms.length===n+3&&['addText','mgsV26ResultPage'].includes(ms[n].name)&&ms[n+1].name==='wait'&&ms[n+2].name==='clear')ms.splice(n+1,1);}return out;};
})();

// Main V44: skill presentation only. Reuse the exact equipment growth rules
// used by damage calculation. Never rename the shared database skill object.
(()=>{
 'use strict';
 const list=Window_SkillList.prototype;
 const idsByActor={1:[11,12,13],5:[21,22,23],4:[31,32,33]};
 const draw=list.drawItemName;
 list.drawItemName=function(item,x,y,width){
    const ids=idsByActor[this._actor?.actorId?.()];
    if(MGSBattleSkillGrowth.enabled()&&ids?.includes(item?.id)&&item===$dataSkills[item.id]){
        const level=MGSBattleSkillGrowth.tier(this._actor,item.id);
        return draw.call(this,{...item,name:`${item.name} Lv.${level}`},x,y,width);
    }
    return draw.apply(this,arguments);
 };
 // The custom battle engines expose these skills only inside their battles.
 // In the menu show them for reference; retain the existing canUse checks.
 const make=list.makeItemList;
 list.makeItemList=function(){
    make.apply(this,arguments);
    const ids=idsByActor[this._actor?.actorId?.()];
    if(!MGSBattleSkillGrowth.enabled()||!ids||$gameParty.inBattle())return;
    for(const id of [...ids,3]){
        const skill=$dataSkills[id];
        if(this.includes(skill)&&!this._data.includes(skill))this._data.push(skill);
    }
    this._data.sort((a,b)=>a.id-b.id);
 };
})();


// V47: fixed accessory HP recovery after the existing end-of-turn mechanics.
(()=>{
    'use strict';
    const specs=Object.freeze({15:{name:'癒しの指輪',hp:2},16:{name:'癒しの腕輪',hp:3}});
    function amount(actor){
        if(!actor.isAlive() || ![1,5].includes(actor.actorId()))return 0;
        const eq=actor.equips().find(item=>item?.etypeId===5);
        const spec=specs[eq?.id];
        if(!spec || eq!==$dataArmors?.[eq.id] || eq.name!==spec.name)return 0;
        return Math.max(0,Math.min(spec.hp,actor.mhp-actor.hp));
    }
    const endTurn=BattleManager.endTurn;
    BattleManager.endTurn=function(){
        const wasTurnEnd=this._phase==='turnEnd';
        const out=endTurn.apply(this,arguments);
        // Command battles only. No healing after a decisive victory or defeat.
        if(wasTurnEnd || this._phase!=='turnEnd' || this.isTpb() ||
            !$gameParty.inBattle() || $gameParty.isAllDead() || $gameTroop.isAllDead())return out;
        for(const actor of $gameParty.battleMembers()){
            const n=amount(actor);
            if(n<=0)continue;
            // setHp preserves the previous action result; the existing recovery
            // log supplies its own result at presentation time and records HP.
            const log=this._logWindow;
            if(log)log.push('mgsPrisonWaitDamage',[actor]);
            actor.setHp(actor.hp+n);
            MGSRecoveryVisual.queue(actor,n);
            if(log)log.push('mgsPrisonWaitDamage',[actor]);
        }
        return out;
    };
})();

// V54: first-father impact -> native narration 60F; preserve V53 close pause and synchronized KO.
// A rescue action is resolved once, on a battle-log timeline. No forced victory,
// event flags, scene transfers, or storage writes are made by this feature.
(()=>{
    "use strict";
    const KEY="_mgsRescueV1";
    const battles={
        17:{map:119,state:"_mgsApe",skills:[92]},
        18:{map:145,state:"_mgsTorture",skills:[93]},
        19:{map:147,state:"_mgsGrave",skills:[94]},
        20:{map:148,state:"_mgsPrison",skills:[95]},
        21:{map:132,state:"_mgsFather",skills:[96]},
        22:{map:149,state:"_mgsBrothers",skills:[97,98]}
    };
    // Approved SE preview V03: B/B/A/B/D/A/A. Frame cues at 60 fps.
    const specs={"92":{"animation":106,"impact":61,"end":144,"cues":[["Thunder8",21,58,100],["Thunder7",59,65,100]]},"93":{"animation":107,"impact":61,"end":162,"cues":[["Fire6",30,58,100],["Explosion3",59,48,100]]},"94":{"animation":108,"impact":78,"end":174,"cues":[["Ice6",33,50,100],["Ice10",52,63,100]]},"95":{"animation":109,"impact":64,"end":162,"cues":[["Earth5",23,55,100],["SE_GiantRockImpact",59,30,100]]},"96":{"animation":110,"impact":101,"end":186,"cues":[["Saint5",25,55,100],["Saint7",86,58,100],["Magic1",89,48,100],["Explosion2",101,59,100]]},"97":{"animation":111,"impact":84,"end":322,"cues":[["Darkness4",26,51,100],["Darkness8",44,52,100],["Darkness4",180,51,100],["Darkness8",198,52,100]]},"98":{"animation":112,"impact":108,"end":210,"cues":[["Saint4",22,53,100],["Saint9",108,60,100],["Explosion2",108,37,100]]}};
    const rescueSkill=i=>!!i&&i.id>=92&&i.id<=98&&DataManager.isSkill(i);
    const sayaka=b=>!!b?.isActor?.()&&b.actorId()===1;
    function info(){
        const id=$gameTroop?.troop?.()?.id, cfg=battles[id], state=cfg&&BattleManager[cfg.state];
        return state&&$gameMap?.mapId()===cfg.map&&(id===17||state.main)&&!BattleManager.isBattleTest()
            ?{id,cfg,state}:null;
    }
    function ledger(system=$gameSystem){
        if(!system)return {};
        const v=system[KEY];
        if(!v||typeof v!=="object"||Array.isArray(v))system[KEY]={};
        return system[KEY];
    }
    function entry(id,system=$gameSystem){
        const v=ledger(system)[id];
        return {losses:Number.isSafeInteger(v?.losses)&&v.losses>0?Math.min(999,v.losses):0,
            reflected:id===22&&v?.reflected===true};
    }
    function threshold(){
        const d=window.MGS_Difficulty?.get?.();
        // V56: easy 1 loss, normal 3 losses, hell never unlocks.
        return d===1?1:d===2?3:Infinity;
    }
    function unlocked(b){
        const f=info();
        if(!f||!$gameParty?.inBattle()||!sayaka(b))return [];
        const e=entry(f.id);
        // Check the difficulty before the reflection flag as well. Keep the ledger intact.
        if(e.losses<threshold())return [];
        if(f.id===22&&e.reflected)return [97,98];
        return [f.cfg.skills[0]];
    }
    function allowed(b,i){
        return rescueSkill(i)&&unlocked(b).includes(i.id)&&b.mp>0&&
            b.meetsUsableItemConditions(i)&&!b.isConfused()&&!(info()?.id===22&&(info().state.status.S?.paralysis||info().state.status.S?.confusion))&&!b.isSkillSealed(i.id)&&!b.isSkillTypeSealed(i.stypeId);
    }
    const addSkills=Game_Actor.prototype.skills;
    Game_Actor.prototype.skills=function(){
        const list=addSkills.apply(this,arguments);
        return [...list,...unlocked(this).map(id=>$dataSkills[id]).filter(i=>i&&!list.includes(i))];
    };
    const skillConditions=Game_BattlerBase.prototype.meetsSkillConditions;
    Game_BattlerBase.prototype.meetsSkillConditions=function(i){
        if(rescueSkill(i))return allowed(this,i);
        return skillConditions.apply(this,arguments);
    };
    const mpCost=Game_BattlerBase.prototype.skillMpCost;
    Game_BattlerBase.prototype.skillMpCost=function(i){
        return rescueSkill(i)?Math.max(1,this.mp):mpCost.apply(this,arguments);
    };
    const isValid=Game_Action.prototype.isValid;
    Game_Action.prototype.isValid=function(){
        return rescueSkill(this.item())?allowed(this.subject(),this.item()):isValid.apply(this,arguments);
    };
    // Direct target invocations cannot accidentally execute a rescue skill as
    // an ordinary damage formula or enter one of the custom cover branches.
    const apply=Game_Action.prototype.apply;
    Game_Action.prototype.apply=function(target){
        if(rescueSkill(this.item()))return;
        return apply.apply(this,arguments);
    };
    const setup=BattleManager.setup;
    BattleManager.setup=function(){
        this._mgsRescueCounted=false;
        this._mgsRescueReflected=false;
        const result=setup.apply(this,arguments),f=info();
        // Preload only this encounter's approved animation sheets. MZ handles encryption.
        if(f)for(const id of f.cfg.skills){
            preload(specs[id].animation);
            if(id===94)preload(114);
            if(id===96)preload(113);
        }
        return result;
    };
    const defeat=BattleManager.processDefeat;
    BattleManager.processDefeat=function(){
        const f=info();
        if(f&&!this._canLose&&!this._mgsRescueCounted&&$gameParty.isAllDead()){
            this._mgsRescueCounted=true;
            const e=entry(f.id);e.losses=Math.min(999,e.losses+1);
            if(f.id===22&&this._mgsRescueReflected)e.reflected=true;
            ledger()[f.id]=e;
        }
        return defeat.apply(this,arguments);
    };
    const victory=BattleManager.processVictory;
    BattleManager.processVictory=function(){
        const f=info();
        if(f&&$gameTroop.isAllDead()&&!$gameParty.isAllDead())delete ledger()[f.id];
        return victory.apply(this,arguments);
    };
    const orders=BattleManager.makeActionOrders;
    BattleManager.makeActionOrders=function(){
        const r=orders.apply(this,arguments);
        if(info()&&Array.isArray(this._actionBattlers)){
            const i=this._actionBattlers.findIndex(a=>sayaka(a)&&allowed(a,a.currentAction()?.item()));
            if(i>0)this._actionBattlers.unshift(this._actionBattlers.splice(i,1)[0]);
        }
        return r;
    };
    const start=BattleManager.startAction;
    BattleManager.startAction=function(){
        const a=this._subject,x=a?.currentAction(),i=x?.item();
        if(!rescueSkill(i))return start.apply(this,arguments);
        if(!allowed(a,i))return; // forced/invalid rescue must never fall through
        this._phase="action";this._action=x;this._targets=[];
        a.cancelMotionRefresh();
        a.useItem(i); // exact dynamic cost; no recovery until normal victory
        x.applyGlobal();
        const l=this._logWindow;
        l.push("performActionStart",a,x);
        l.push("waitForMovement");
        l.push("performAction",a,x);
        l.push("mgsRescueTimeline",a,i.id);
    };
    // Native MV animations are kept silent; play each approved cue once per cast
    // regardless of the number of enemies (or decoys) on screen.
    function preload(id){
        const a=$dataAnimations?.[id];
        if(!a)return [];
        return [a.animation1Name,a.animation2Name].filter(Boolean).map(n=>ImageManager.loadAnimation(n)).filter(Boolean);
    }
    const enemies=()=> $gameTroop.aliveMembers();
    const allies=()=> $gameParty.battleMembers().filter(b=>b.isAlive());
    const line=(l,v)=>{l._lines=Array.isArray(v)?v:[v];l.refresh?.();};
    function dialogue(l,t,message,speaker=""){
        // Same native message window as the father's existing transformation dialogue.
        // Keep the rescue log busy and freeze the effects timeline until this page closes.
        line(l,[]);
        t.awaitingMessage=true;
        $gameMessage.setFaceImage("",0);
        $gameMessage.setSpeakerName(speaker);
        $gameMessage.setBackground(0);
        $gameMessage.setPositionType(2);
        $gameMessage.add(message);
    }
    function show(l,targets,animation){
        // Request separately in the same frame, avoiding MZ's per-target delay and duplicate SE.
        for(const b of targets)$gameTemp.requestAnimation([b],animation,false);
    }
    function se(cue){
        AudioManager.playSe({name:cue[0],volume:cue[2],pitch:cue[3],pan:0});
    }
    function hits(l,targets,amount){
        // Measure every target first. Then set all HP before presentation or battle-end checks.
        const list=targets.filter(b=>b?.isAlive()).map(b=>[b,amount(b),b.hp]);
        for(const [b,n] of list)b.setHp(Math.max(0,b.hp-n));
        MGSVisualHp.rescuePresentNow(list.map(e=>e[0]));
        const keepActor=SoundManager.playActorDamage,keepEnemy=SoundManager.playEnemyDamage;
        SoundManager.playActorDamage=()=>{};SoundManager.playEnemyDamage=()=>{};
        try{l.mgsPrisonBatchDamage(list.filter(e=>e[1]>0).map(e=>[e[0],e[1]]));}
        finally{SoundManager.playActorDamage=keepActor;SoundManager.playEnemyDamage=keepEnemy;}
        for(const [b] of list)if(b.isDead())l.performCollapse(b);
    }
    const shake=power=>$gameScreen?.startShake(power,8,12);
    function impact(l,t){
        const f=info();if(!f||t.impacted)return;
        t.impacted=true;
        if(t.id===97)return; // attack fails completely; every enemy remains intact
        if(t.id===96&&t.firstFather){
            const b=BattleManager._mgsFatherApi.unit("father");
            hits(l,[b],b=>Math.max(0,b.hp-1));shake(5);return;
        }
        if(t.id===96){
            hits(l,[BattleManager._mgsFatherApi.unit("father2")],b=>b.hp);
        }else if(t.id===98){
            // Real bodies only; no sibling transformation/last-clone gift.
            hits(l,["B","D"].map(k=>BattleManager._mgsBrothersApi.unit(k)),b=>b.hp);
        }else hits(l,enemies(),b=>b.hp);
        // The rescue is decisive. Do not run bleed/regen/revival after the
        // simultaneous lethal hit. Father's existing phantom cleanup is separate.
        if(f.id!==21)f.state.ended=true;
        shake(t.id===96||t.id===98||t.id===95?8:5);
    }
    function counter(l,t){
        if(t.countered)return;t.countered=true;
        const f=info();if(!f)return;
        const targets=allies();
        hits(l,targets,()=>999);
        // The caster is still "acting" until endAction. MZ otherwise chooses
        // the walk motion even when her HP/state already indicate death.
        // End that action pose on this same impact frame, for dead allies only.
        t.counterVictims=targets.filter(b=>b.isDead());
        for(const b of t.counterVictims)b.setActionState("done");
        shake(t.firstFather?9:7);
        f.state.ended=true;
        if(t.id===97)BattleManager._mgsRescueReflected=true;
    }
    function finish(l,t){
        const f=info();
        if(f&&t.id===96&&!t.firstFather)MGSRescueBridge.fatherFinish();
        if(f&&t.id===98)MGSRescueBridge.brothersFinish();
        if(f&&t.id===96&&!t.firstFather)f.state.ended=true;
        l._lines=[];l.refresh?.();
        l.push("waitForEffect");
        l._mgsRescueTimeline=null;l._waitMode="";
    }
    // The caster steps back after setActionState("done"). MZ's onMoveEnd
    // refresh would interrupt her 36F damage pose after only ~12F.
    // Hold only these KO victims' native damage motion until its normal end.
    // All movement, non-counter motions, and the final dead pose remain native.
    const refreshCounterMotion=Sprite_Actor.prototype.refreshMotion;
    if(refreshCounterMotion)Sprite_Actor.prototype.refreshMotion=function(){
        const t=BattleManager._logWindow?._mgsRescueTimeline,b=this._actor;
        if(t?.countered&&t.counterVictims?.includes(b)&&b.isDead()&&
           this._motion===Sprite_Actor.MOTIONS.damage&&
           (this._pattern<2||this._motionCount<this.motionSpeed()))return;
        return refreshCounterMotion.apply(this,arguments);
    };
    const lp=Window_BattleLog.prototype;
    const lead=8; // native MZ base delay before the first MV cell appears
    lp.mgsRescueTimeline=function(subject,id){
        const f=info();if(!f||!specs[id])return;
        const spec=specs[id],firstFather=id===96&&f.state.phase===1;
        const animation=id===94&&f.state.phase===2?114:spec.animation;
        const targets=id===96?[BattleManager._mgsFatherApi.unit(firstFather?"father":"father2")]:enemies();
        this._mgsRescueTimeline={subject,id,spec,firstFather,animation,targets,
            bitmaps:[...preload(animation),...(firstFather?preload(113):[])],
            loading:0,frame:-lead,started:false,impacted:false,countered:false,awaitingMessage:false};
        line(this,$dataSkills[id].name);this.setWaitMode("mgsRescueTimeline");
    };
    const updateWait=lp.updateWaitMode;
    lp.updateWaitMode=function(){
        if(this._waitMode!=="mgsRescueTimeline")return updateWait.apply(this,arguments);
        const t=this._mgsRescueTimeline;
        if(!t||!info()){this._mgsRescueTimeline=null;this._waitMode="";return false;}
        if(t.awaitingMessage){
            if($gameMessage.isBusy())return true;
            // Father's sad narration: wait for the actual closing animation too.
            // Brothers keep the accepted existing page-to-page timing.
            const w=SceneManager._scene?._messageWindow;
            if(t.firstFather&&w?.isClosed&&!w.isClosed())return true;
            t.awaitingMessage=false;
        }
        if(!t.started){
            // Wait for the actual bitmaps rather than letting sound lead a cold decode.
            if(t.bitmaps.some(b=>b.isReady&&!b.isReady())&&t.loading++<300)return true;
            t.started=true;show(this,t.targets,t.animation);
        }
        const f=t.frame++,id=t.id, spec=t.spec;
        for(const c of spec.cues)if(c[1]===f)se(c);
        if(f===spec.impact)impact(this,t);
        if(t.firstFather){
            if(f===161)dialogue(this,t,"カノンパパは悲しそうな顔でサヤカを見つめている");
            // Frames 162..191: 30F silence after the message window closes.
            if(f===192){show(this,allies().slice(0,1),113);line(this,"悲しみの強打");}
            if(f===200){for(const c of [["SE_GiantRockImpact",200,30,100],["Blow3",200,55,100]])se(c);counter(this,t);}
        }else if(id===97){
            // V57: same 60F impact-to-dialogue pause as first-form Father.
            // No damage on first impact; preserve all relative reflected SE/KO cues.
            const firstPage=spec.impact+60;
            if(f===firstPage)dialogue(this,t,"なんとも心地よい空気だな。","ディズ");
            if(f===firstPage+1)dialogue(this,t,"お前たちに礼をくれてやろう。","フォズ");
            if(f===firstPage+2){show(this,allies(),spec.animation);line(this,"跳ね返る悪意");}
            if(f===firstPage+94)counter(this,t);
        }
        const end=t.firstFather?284:spec.end;
        if(f>=end){finish(this,t);return false;}
        return true;
    };
})();
