# OpenSea Pack RipsとCourtyard：パック開封モデルの比較

## 要点

両社は同じビジネスをしているわけではない。OpenSea Pack RipsはCollector Cryptの上流発行（Underlying Issuance）をフロントエンドに載せたホワイトラベル流通であり、46パックすべてが共通の **75/20/4/1** の確率、**100%買戻し**、パック価格比 **91.5〜92.7%** のマシン期待値（EV）で統一されている。在庫、カストディ、配送履行、買戻しはいずれもCCと第三者LP側にある。対するCourtyardは完全自己運営のVending Machine（自動販売機型）で、自らカードを保有・査定・配送し、買戻しは **FMVの約84.6%**、二次市場の売り手手数料は **6%**、実物償還にも対応するアセットヘビー型だ。プレイヤー視点では、OpenSeaは還元が均一な代わりに上限が低く（最低 **0.915倍**）、Courtyardは分散が大きい（最高 **1.085倍** だが、上位85パックの中央値は **0.866倍**）。OpenSeaの堀は集客と集約であり、Courtyardの堀は金庫、在庫、履行体制にある。

---

## 2つのビジネス：ホワイトラベル流通 vs 自営金庫

**OpenSeaの「自前」はフロントエンドまでで、在庫には踏み込んでいない。** Pack Ripsの各画面には「Powered by Collector Crypt」と明記され、OpenSeaのコレクティブルFAQでも、グレーディング、真贋鑑定、保険、カストディ、実物償還はすべて発行プラットフォーム側が担い、OpenSea自身は実物カードを保管・発送しないとしている。さらにCCの利用規約は買戻しの相手方を独立した第三者LPと定め、CC自身はcounterparty・dealer・market makerではないと明記している。要するにOpenSeaはCCが供給する完成品を販売しており、負っているのはカード価格や在庫のリスクではなく、チャネルとブランドのリスクだ。[OpenSea Packページ](https://opensea.io/trading-cards/packs/eospoke25) [OpenSea Collectibles](https://opensea.io/trading-cards) [Collector Crypt TOS](https://collectorcrypt.com/terms-of-service)

**Courtyardはその逆で、自ら発行体・金庫・買戻し主体・履行主体を兼ねる。** CourtyardのVending Machineは自社在庫からパックを組成し、カードを自社金庫で無料保険付き保管する。プレイヤーは即時買戻し、Courtyardマーケットプレイスでの転売、実物配送のいずれかを選べ、公式もvault・marketplace・vending machineを一体の垂直統合プロダクトと位置付けている。DeFiLlamaにおけるCourtyardのProtocolRevenue（プロトコル純収益）の定義が「NFT買戻し支出を差し引いた純収益」となっているのも、自己運営モデルならではの口径である。[Courtyard About](https://courtyard.io/about) [Courtyard Vending Machine](https://courtyard.io/vending-machine) [DeFiLlama Courtyard](https://api.llama.fi/summary/fees/courtyard)

| 項目 | OpenSea Pack Rips | Courtyard Vending Machine |
|---|---|---|
| 役割 | CCのホワイトラベルUI（非保有・非保管・非配送） | 自営発行体（自社金庫・在庫・買戻し・配送） |
| 開始／規模 | 2026-12-04／46パック／主要7カテゴリ／25〜1,000ドル | 2021年開始／2026年1〜11月に1,200万パック／253パック追跡／10超カテゴリ／2〜10,000ドル |
| チェーン | Solana（CC） | Polygon |
| 確率／構成 | 全46パック共通で75/20/4/1、1枚／パック | パックごとに異なり、第三者が開封サンプルから推計 |
| 現金還元率 | 0.915〜0.927倍（中央値0.920倍） | 上位85パック中央値0.866倍（最高1.085倍） |
| 買戻し | insured valueの100%（相手方は第三者LP） | FMVの約84.6〜89%（Courtyard自前提示、2026年9月は3.8%が提示なし） |
| 二次流通／実物償還 | OpenSea二次手数料1%、償還はCCが履行 | マーケットプレイス売り手手数料6%、自社金庫から配送（送料・関税等） |
| 資本／在庫リスク | 低資本（CCと第三者LPが負担） | 高資本（Courtyard自身が負担） |

*現金還元率の定義：OpenSeaはマシンEV／価格×100%買戻し、Courtyardは第三者観測の現金買戻しEV／価格（買戻し割引織り込み済み）。評価基準（insured value対FMV）が異なるため、比較は方向性の目安にとどまる。*

**この構造差がその後のあらゆる違いを決めている。** 在庫がCC側にあるためOpenSeaはSKUを素早く増やせる一方、Courtyardはパックを1つ追加するたびに在庫・保険・買戻し資本を拘束される。OpenSeaはアセットライトな流通業者であり、Courtyardはアセットヘビーな事業者だ。

## 確率と還元：一律8%マージン vs パック別値付け

**OpenSeaはパック開封を標準化SKUに仕上げた。** 全46パックが1枚入り、確率は75% common／20% uncommon／4% rare／1% epic、100%買戻しで揃っており、価格帯は25〜1,000ドルでも確率構造は完全に同一である。Collector Crypt公開マシンデータの2026-12-06スナップショットによると、46パックのEV／価格は **0.915〜0.927倍**、中央値は **0.920倍** に収まる。プレイヤー側に埋め込まれたエッジ（Embedded Edge）は **約7.3〜8.5%**、中央値 **8.0%** となる。[Collector Crypt マシンデータ](https://gacha.collectorcrypt.com/api/machines) [OpenSea Packページ](https://opensea.io/trading-cards/packs/eospoke25)

**「100% buyback」は「100%還元」を意味しない。** OpenSeaの100%はCCの **insured value** に対する買戻し率だが、パック内カードの期待insured value自体がパック価格の92%にとどまるため、プレイヤーの期待現金還元率は **92%** である。計算式は次の通りだ。

`現金還元率 = (カード価値 / パック価格) × 買戻し率`

OpenSeaは `0.92 × 100% = 0.92` となる。マージンを買戻し手数料ではなくパック価格／EV側に組み込む設計は、現金化の滑らかさでは優れる反面、「100% buyback」が「適正価格」と誤解されやすい。100ドルのOpenSeaパックはマシンEV 92.20ドル、100%買戻しで期待現金92.20ドル、プレイヤー側−7.8%となる。

**Courtyardはパック開封をロングテール棚として設計している。** PullValueはCourtyardの **253パック**・**345,916回** の開封を追跡している。無料ランキングはEV順が既定で、解析可能な上位 **85パック** の現金還元率中央値は **0.866倍**、最高は **1.085倍**、1.0倍超は **85パック中6パック** にすぎない。EV上位に偏った標本であるため、全パックの中央値はさらに低くなる。つまりOpenSeaで最も低いパック（**0.915倍**）でも、Courtyard上位85パックの中央値（**0.866倍**）を上回る。[PullValue ランキング](https://pullvalue.io/)

**それでもCourtyardの分散の大きさが商品力になっている。** 均一確率ではなくパック別の在庫・目玉カード（chase card）で値付けしており、2026年には10,000ドルのCosmic Packから60,000ドルのShining Mewtwo、2,500ドルのLegend Packから87,000ドルのRolex Daytonaが出た例がある。Diamond (Spicy) の **1.085倍** やWildcard Ultraの **1.060倍** のように第三者標本でプラス期待値に見えるパックも一部あるが、標本数は481回／138回にとどまりCAUTION表記が付いている。安定した裁定機会というより、在庫や販促による局所的なミスプライシングに近い。[Courtyard Unwrapped 2026](https://courtyard.io/blog/post/courtyard-unwrapped-2026) [PullValue Diamond](https://pullvalue.io/packs/pokemon-diamond-spicy)

**核心は分母の違いにある。** Courtyardの買戻し率はFMVの約84.6%、OpenSeaはinsured valueの100%だが、Courtyardはパック内FMV EVがパック価格を上回る設計もあり（Diamondは1,279ドル／999ドル＝**1.28倍**、Platinumは571ドル／500ドル＝**1.14倍**）、そこから買戻し時に85〜89%へ割り引く。一方のOpenSeaは最初からinsured valueが0.92倍で、買戻し割引を取らない。前者はカード評価額を厚く見せて流動性で徴収し、後者はカード評価額の段階で先に徴収して流動性を無料にしている。[Courtyard Buyback Help](https://help.courtyard.io/en/articles/11955231-understanding-buyback-offers) [PullValue Buyback](https://pullvalue.io/learn/courtyard-buyback-explained)

**透明性の向きも対照的だ。** OpenSea／CCはライブ在庫、厳密な確率、マシンEVを公開するのに対し、Courtyardは開封履歴と目玉カードは公開しても全在庫は開示せず、第三者が開封標本からEVを逆算する形になる。OpenSeaのパックはリアルタイム監査可能、Courtyardのパックは事後監査型である。[PullValue Platinum](https://pullvalue.io/packs/pokemon-platinum-pack)

## 流動性と相手方：100%買戻し vs 三段階の出口

**OpenSeaの流動性は「ボタン1つ」に集約されている。** 開封後はinsured valueの100%で即座に売り戻すか、OpenSea二次市場に1%手数料で出品するか、CC経由で実物償還できる。買戻しの相手方はCCやOpenSeaではなく第三者LPであり、CCの利用規約上もCCは取引当事者ではない。つまり100%買戻しが機能し続けるかはプラットフォームの保証ではなくLP資金次第である。[OpenSea Fee](https://support.opensea.io/en/articles/8867091-what-fees-do-i-pay-on-opensea) [Collector Crypt TOS](https://collectorcrypt.com/terms-of-service)

**Courtyardの流動性は「三段階の出口」で構成される。** 第一段階の即時買戻しはCourtyard自らがFMVの約84.6%で提示し、提示を見送る場合もある（2026年9月は開封の約3.8%がオファーなし）。第二段階のマーケットプレイスは売り手手数料6%で、FMV通りに売れれば手取り約94%と買戻しより有利だが買い手待ちが必要になる。第三段階の実物償還はカード価値を丸ごと保持できる代わりに送料と税（米国で約16ドル、海外は輸入税等も発生）がかかる。3段階すべてをCourtyardが運営・引き受けるため、買値提示リスク（bid risk）と履行リスクを自社で負う。[Courtyard Buyback Help](https://help.courtyard.io/en/articles/11955231-understanding-buyback-offers) [PullValue Buyback](https://pullvalue.io/learn/courtyard-buyback-explained) [Courtyard About](https://courtyard.io/about)

**「100% vs 84.6%」の正しい読み方：**

- OpenSea：`100% × 0.92 = 92%` の現金還元。
- Courtyard：`FMV EV／価格（パック別）× 84.6%` の現金還元（上位85パック中央値は **0.866倍**）。

したがってOpenSeaの100%は「低めの評価基準に対する全額流動性」、Courtyardの84.6%は「高めの評価基準に対する割引流動性」である。プレイヤーから見れば、前者は予測しやすく、後者はパック選びと出口選択次第で上限を狙える。

**手数料体系も異なる。** OpenSeaの標準料率はプライマリードロップ **10%**、二次NFT売買 **1%**、Courtyardはマーケットプレイス売り手 **6%**、買い手 **0%** だ。Pack Ripsの実際の配分条件は非開示のため10%をそのまま当てはめることはできないが、プレイヤー側エッジが約8%で安定している点から、OpenSea／CCは個別の買戻し手数料ではなくパック価格／EVに収益を織り込んでいると分かる。一方Courtyardはパック価格差、6%売り手手数料、買戻し割引に収益を分散させている。[OpenSea Fee](https://support.opensea.io/en/articles/8867091-what-fees-do-i-pay-on-opensea) [Courtyard About](https://courtyard.io/about)

**ここに両社最大のリスク差がある。** OpenSeaは買戻しをLPに外注して自らマーケットメイクを行わないのに対し、Courtyardは自社でマーケットメイクを行い買戻し提示と在庫をバランスシート内に抱える。強気相場ではCourtyardの買戻しが堀になるが、弱気相場では在庫と資本の重荷に変わる。一方、OpenSeaの100%買戻しはLPが引いた局面で「ボタンはあっても厚みがない」状態になり得る。

## 規模と堀：アグリゲーター vs サプライヤー

**Courtyardの規模は実績に裏打ちされているが資本集約的だ。** 2026-01-01から2026-11-23にかけて **1,200万パック** が開封され、PullValueは **253パック** を追跡している。カテゴリはPokémon、One Piece、スポーツから時計、スニーカー、コミック、硬貨、未開封ブースターなど10超へ広がり、価格帯も **2ドル** の未鑑定カードから **10,000ドル** のCosmic Packまで幅広い。2021年から積み上げた金庫・鑑定・保険・履行の基盤は短期間では複製できない。[Courtyard Unwrapped 2026](https://courtyard.io/blog/post/courtyard-unwrapped-2026) [Courtyard Vending Machine](https://courtyard.io/vending-machine)

**OpenSeaの規模は在庫ではなくトラフィックだ。** Pack Ripsは2026-12-04に公開されたばかりで、現在は **46パック**・主要7カテゴリ・25〜1,000ドル、実績は2日分しかなく単独の出来高やリピート率はまだ測れない。ただしOpenSeaのコレクティブル市場はすでにCourtyard、Dyli、Beezie、CC、Phygitalsの出品を集約しており、Pack RipsはCC供給による初のサイト内パック開封プロダクトにすぎない。OpenSeaの本来の立ち位置は自営の胴元ではなく **アグリゲーター** だ。[OpenSea Collectibles](https://opensea.io/trading-cards) [FF News](https://ffnews.com/news/opensea-launches-trading-card-pack-ripping-2b2d0691)

**規模比較では統計基準に注意が要る。** 2026-12-06時点のDeFiLlamaでは、30日FeesはCollector Cryptが **634万ドル**（買戻し控除後、OpenSeaやJupiterなど接続フロントを含む）、Courtyardが **195万ドル**（Fees口径のため買戻し控除前）となっている。単純な横比較はできないものの、CC陣営の高単価とCourtyardの高回転という性格差は読み取れる。年1,200万パックはCourtyardの高頻度需要を示し、OpenSea／CCの25〜1,000ドル帯と一律8%マージンは高単価の卸モデルに近い。[DeFiLlama Collector Crypt](https://api.llama.fi/summary/fees/collector-crypt) [DeFiLlama Courtyard](https://api.llama.fi/summary/fees/courtyard)

**ゆえに両社の堀も異なる。** OpenSeaの堀は需要集約、ブランド、モバイル導線、1%の二次市場にあるが、供給は握っておらず、CCのPartner APIは同じマシン機能を他フロントにも開放できるため独占ではない。Courtyardの堀は金庫、在庫、鑑定、保険、履行、ネイティブ市場にあり、模倣コストが高い反面、資本拘束とカード価格リスクも重い。[Collector Crypt Partner API](https://docs.collectorcrypt.com/gacha/api#adopting-a-machine)

**さらに両社は協調と競争（co-opetition）の関係にある。** OpenSeaがCourtyardのカードを集約する一方、CourtyardはPack Ripsの競合でもある。CourtyardのカードがOpenSeaの1%二次市場に並べばCourtyardの6%売り手手数料は価格比較に晒されるため、Courtyardは手数料ではなく金庫・履行・ネイティブ流動性へ堀を移す必要がある。逆にOpenSeaのPack RipsがCC単一供給のままなら、マーケットプレイス本体よりはるかに狭いホワイトラベル店頭にとどまる。

## 結論

**OpenSea Pack Ripsはバランスシート商品ではなく流通商品だ。** CCの在庫と第三者LPの買戻しを使い、46の標準SKU、一律75/20/4/1、100%買戻し、8%の埋め込みエッジで開封体験をアセットライトな集客事業に仕立てた。拡張性・監査性・在庫不要が強みである一方、CCへの供給依存、差別化の薄さ、固定8%マージンによるリピート制約が弱みになる。OpenSeaにとって最適解は自ら胴元になるのではなく、アグリゲーターのままPack Ripsを顧客獲得・維持ツールとして使うことだ。

**Courtyardは堀が深い自営マーチャントだが、バランスシート上のリスクも大きい。** 自社金庫・在庫・買戻し・履行を基盤に、年1,200万パック・253パック・10超カテゴリの高頻度ロングテール棚を築いた。供給支配力、償還体験、ネイティブ流動性が強みである一方、資本集約性、買戻しの提示リスク（bid risk）、カード価格の時価評価（mark-to-market）、そしてOpenSeaの1%二次市場に対する6%手数料の比較圧力が弱点となる。

**プレイヤーの選択は目的に応じて分かれる。** 予測しやすい即時流動性を重視するならOpenSeaの0.92倍が明快だ。より高い上振れを狙い、パック選別や二次売却・実物償還まで使いこなすならCourtyardの方が分散は大きいが、典型的なパックの現金還元率は低い（上位85パック中央値0.866倍）。見るべきは100%対84.6%の買戻し率ではなく、`カード価値／パック価格 × 買戻し率` の現金還元率である。

**最終判断として、OpenSeaは自営の胴元ではなくアグリゲーターに徹すべきであり、Courtyardは手数料率ではなく金庫・履行・ネイティブ流動性に堀を移すべきだ。プレイヤーにとってOpenSeaのパックは流動性を買う商品、Courtyardのパックは選択権を買う商品である。**
