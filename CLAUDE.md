# shiroari-expert（shiroari-expert-navi.com）

- ソース: このリポ（webmaster0818/shiroari-expert, main）。Next.js static export → `out/`
- デプロイ（方式B）: `npm run build` → `rsync -a --delete --exclude .git out/ ~/projects/shiroari-expert-deploy/` → deploy リポで commit → `git push origin HEAD:main`（CF Pages 連携・反映は約3分）
- 公開前チェック: `python3 ~/.openclaw/workspace/site-precheck.py --origin https://shiroari-expert-navi.com out` が全項目OK
- アフィリエイト: felmat（シロアリ110番・`lib/providers.ts` の affiliateUrl/affiliateBanner）。文言修正でも触らない。トラッキングURLは開かない
- 文章の基準: `~/.openclaw/workspace/writing-standards.md` §8（ビジネス文書基準）

## ログ

### 2026-11-20 /reviews/shiroari-110/ 受け皿強化（tomomi-2 ②okina 0:00 受け皿強化ルーチン）
- Yahoo!「シロアリ110番」上位（公式・知恵袋を除く）＝マイナビ農業・trami（いずれも 503＝回避せず未読）・シロアリ駆除業者ランキング（know11）・up-right。口コミ/評判の2語は Yahoo! 429 で翌晩
- 保証FAQ: 公式トップの「請負賠償保険に加入」（作業中の床の傷・完了後の欠陥）を追記。料金ページ5年／トップ最長10年の併記は公式どおりで据え置き
- 見積もりFAQ: 公式料金ページのWeb見積もり（都道府県＋1階面積で目安）・相見積もり歓迎・見積もり後キャンセル無料・確定後の追加料金なし
- 書かない: 競合の「苦情率0.2〜0.35%（IR）」「賠償上限3億円」は一次資料（IR・公式）で未確認
- updatedAt・sitemap lastmod 2026-11-20

### 2026-10-16 全文言のビジネス文書化（MediaXAI 指示・writing-standards §8）
- 30ファイル（TOP・ヘッダー/フッター・業者データ・比較表/ランキング・エリア47・記事14・口コミ・about/editorial・補助金データ）を です・ます調／「〜をおすすめします」「〜にてご確認ください」に統一。口調の砕けた4記事（点検時期・保証・相見積もり・種類と分布）は全面的に書き換え。
- 用語: 「〜な人」→「〜な方」、確認日は「2026年10月14日」形式に統一（`sourceConfirmed` は日付のみ。RankingTable が「時点で公式サイトにて確認した情報です」を付ける）。`subsidies.ts` の体言止め（「〜あり。要確認。」）を文章に。
- 表示の不具合も修正: エリアページで ie="check" の県（千葉・東京・福井・京都・兵庫）に「イエシロアリの分布域ではないため」と出ていた／FAQ の「イエシロアリについては協会は」の重複／口コミページの「よくある質問」見出し二重・電話番号の括弧の入れ子。
- 口コミの引用文（ReviewCard）と検索語の「やばい」は原文のため変更していない。
- src 897c2e3 ／ deploy 005f557。felmat のコードは out/ と本番で一致（3ページ）を確認。
- 未対応（事実確認が必要）: 「公益社団法人（日本しろあり対策協会）加盟の業者を中心に掲載」（アサンテの正会員記載は 10/16 に削除済み・他社の加盟も未確認）、gyousha-erabikata の「アサンテ・ハウスプロテクトは100%自社施工を公式に明記」、ハウスプロテクトの「業界最長クラスの保証期間」、プライバシーポリシーの ASP 名（A8・もしも等と記載・実際は felmat）、hane-ari の「イエシロアリは関東以西」と areas の「神奈川県以西」の表現差、kasai-hoken の雑損控除「対象となり得ます」と補助金記事（国税庁: 駆除費用は対象）の差、yobou の「新築時は瑕疵担保保険で防蟻処理も施工されている」。

### 2026-10-17 know記事3本追加（okina「記事拡張つづけて」）
- `shiroari-houmon-hanbai`（法律）: 国民生活センター（点検商法の相談件数 2023〜2025年度・2018/3/1報告書の事例と白蟻駆除サービス平均契約購入額518,030円＝2007〜2017年度PIO-NET）、国センのクーリング・オフ解説、消費者庁 特商法ガイド「訪問販売」、協会Q&A（調湿材・換気扇・防カビは防除効果と無関係）。
- `shiroari-baria-beito`（比較）: 協会「防除施工標準仕様書 令和7年10月版」＋「シロアリ防除について」＋Q&A。価格は書かない（協会の「一般的にベイトのほうが費用がかかる」のみ）。「バリア工法」は仕様書上の土壌処理・木材処理と注記。
- `shiroari-chikunensu-meyasu`（予防）: 仕様書「5年を目途に再処理」・記録保存5年、建築基準法施行令49条2項（e-Gov）、協会Q&A、蟻害・腐朽検査制度。
- 内部リンク: yukashita-tenken/gyousha-erabikata→houmon、kuchu-hiyou/yobou→baria、tenken-jiki/chuuko→chikunensu。sitemap.xml は手で3行追加（generate-sitemap.mjs は全URLの lastmod を当日にするため使っていない）。画像なし（既存know記事も画像なし）。
- 確認できず書かなかったこと: 工法別の価格・期間、ベイト工法が向く住宅（協会は一律に示していない）、住まいるダイヤルの電話番号（現行公式ページで番号を確認できず名称とリンクのみ）、シロアリ駆除に限った最新の相談件数（国センの公表は点検商法全体）。
- 既存記事との食い違い（未修正・要判断）: yobou の比較表「ベイト初期費用15〜25万円＜バリア21〜30万円」は協会Q&A「一般的にベイトのほうが費用がかかる」と逆。yukashita-tenken の「クーリングオフは内容証明郵便が確実」は国セン（はがき可・特定記録/簡易書留）・消費者庁（特定記録・書留・内容証明等）より狭い。yobou「ベイトはベタ基礎・狭小床下にも対応可」は出典未確認。
- precheck 全項目OK・heading-lint 0件。src ac6cb75 ／ deploy ab0f303。本番3URL 200・title一致を確認（反映まで約7分）。

### 2026-10-20 公式と食い違う3か所の修正（10/19 宣言どおり・okina 回答なし）
- yobou 比較表: 「初期費用 バリア21〜30万円／ベイト15〜25万円」→ 協会Q&A 2682「一般的にベイト工法のほうが費用がかかります」（出典リンク付き）。「適合住宅：ベタ基礎・狭小床下にも対応可」行は根拠なしで削除。
- yukashita-tenken: 「書面（内容証明郵便が確実）」→ 国セン「クーリング・オフ」どおり「書面（はがき可）または電磁的記録・はがきは両面コピー・特定記録郵便や簡易書留・記録保管」（出典リンク付き）。
- 同じ記述: kuchu-hiyou の5年TCO表「ベイト 初回費用15〜25万円」→「業者・建物により異なる」＋協会Q&A の一文。
- 未対応: yobou の20年シミュレーション「年間ベイト契約 60〜100万円 ＜ 5年ごとのバリア 84〜120万円」と kuchu-hiyou の5年TCO額は出典なしのまま（協会の「ベイトのほうが費用がかかる」と方向が合わない箇所あり）。
- src f2e9ffd ／ deploy 1f6ad7c。precheck 全項目OK。本番3URL 新文言あり・旧文言0件。Indexing API 3URL OK（google ライブラリが全 python から消えていたため /tmp の venv で実行）。

### 2026-10-22 火災保険記事（0クリック5語「火災保険 シロアリ駆除」等・32〜40位）
- 冒頭に結論ボックス（火災保険は原則対象外／雑損控除＝修繕費・駆除費は対象・予防費は対象外／「保険で無料」勧誘は国センが注意喚起）。FAQ 5→8（台風・大雨後のシロアリ＝保険会社の公式説明は確認できず／「保険で無料」と言われたら＝国セン 2018/9/6・2021/9/2／予防費用は雑損控除の対象外）。description を差し替え（91字）。title は変えていない。
- 公式と食い違っていた箇所: 雑損控除「対象となり得ます」「虫害は災害扱いの可能性」→ 国税庁 質疑応答事例「シロアリの駆除費用」（施行令9条・修繕費と駆除費は対象）と No.1110 の要件・計算式どおり。出典のない「事故通知期限（通常30〜60日以内）」「約款で…と明記されています」（FAQ1）を削除。10/18 地震保険・10/19 水濡れ（SOMPOダイレクト出典）はそのまま。
- 確認できず書かなかった: 台風・水災後に見つかったシロアリ被害の扱い（保険会社の公式説明なし）、保険金請求の時効（e-Gov 保険法95条がメンテ中で未確認）、保険会社の約款原文の「虫食い」条項。SOMPOダイレクトの解説は 10/22 は 503 で再確認できず（新たな記述には使っていない）。
- 未修正（報告のみ）: 本文「火災保険でシロアリ被害が対象外の理由」の「約款には…と明記されているのが一般的」（約款原文未確認）、kuchu-hiyou FAQ の雑損控除「対象となり得ます」（国税庁は「対象」）。
- src e95a1fe ／ deploy ffcc041。precheck 全項目OK（71p）・heading-lint 0件。差分は対象ページ・TOP（記事カードの description）・sitemap のみ。本番73ページ deploy と一致、反映約10分。計測リンク 10→10。Indexing API OK。

### 2026-10-24 20年シミュレーション・5年TCO額の削除（10/23 既定案A・okina 回答なし）
- yobou: 20年シミュレーション表と注記、それを前提にした「定期予防のほうが長期的に安い」3か所（冒頭・まとめ・FAQ）を削除。
- kuchu-hiyou: 5年TCO表・ベイト「5年総額30万円前後」・FAQ「5年TCOで拮抗」を削除。h2「工法による費用の違い」に既存の協会Q&A 2682 引用のみ残す。新しい数字は入れていない。
- 協会サイトは 10/24 も公開停止中（新しい協会の引用は追加せず）。
- 未変更: title・description・ナビ・TOP・about・site.ts・エリア47ページの「5年TCO」「5年間の総額で比較した結果は」表記（okina 判断待ち）。
- src 9c36524 ／ deploy 1a1a893。precheck 全項目OK・可視差分2ページのみ・計測リンク 10→10・本番旧記載0件・Indexing OK。

### 2026-10-25 47都道府県の補助金説明を削除（10/24 既定案・okina 回答なし）
- `app/lib/subsidies.ts` の note 47件はいずれも出典URLなし → 全件「各自治体にてご確認ください。」に統一（千葉県「シロアリ防除工事が対象となる事例」＝我孫子市の手引きと不一致、も削除）。新しい記述は足していない。
- 可視差分は area 47ページ＋補助金記事の地域別一覧のみ。計測リンク 10→10。precheck 全項目OK。協会サイトは 10/25 も公開停止中。
- 未変更: TOP FAQ（app/page.tsx）の「リフォーム補助制度の一部としてシロアリ防除工事が対象になるケースがあります」（出典なし・同趣旨）。
- src 8239c34 ／ deploy a7f328c。本番旧文言0・72ページ deploy と一致・Indexing 48本 OK。

### 2026-10-26 約款の一文削除・雑損控除FAQ（10/25 既定案宣言・okina 回答なし）
- kasai-hoken 本文: 「約款には…と明記されているのが一般的です」を削除（約款原文未確認）。
- kuchu-hiyou FAQ: 雑損控除「対象となり得ます」→ 国税庁 質疑応答事例「シロアリの駆除費用」どおり修繕費・駆除費は対象／予防費は対象外＋出典URL（10/26 原文確認）。
- 未変更: kasai-hoken FAQ1「除外されているのが一般的」・前提ボックス「一般的な約款の傾向」・本文「損害保険業界の標準的な扱い」（同趣旨・出典なし）。
- src 3eb2b3c ／ deploy b2d7f2f。precheck 全項目OK・可視差分2ページ・計測リンク 10→10・本番旧文言0・Indexing OK。

### 2026-10-27 中古住宅記事（0クリック語「中古住宅 シロアリ」67位）
- title・description・冒頭の結論ボックス・FAQ1 を差し替え。FAQ「瑕疵保険でシロアリ被害は補償されますか？」を追加（5→6）。根拠は既存住宅状況調査方法基準（告示82号 5条2項「著しい蟻害」の目視調査）・国交省（建物状況調査の限界／瑕疵保険の保険期間1・2・5年）・ハウスプラス住宅保証パンフ 2026/7/23版（引渡前検査に合格が必要・「虫食い」は免責事由）・国税庁 No.1211-3。
- 公式と違っていた記載: 住宅ローン控除「築20年超でも」（築年数要件は令和3年居住分まで）、瑕疵保険「5年程度保証」。出典なしの「防蟻処理の施工歴が加入条件」「保険付き物件としての価値」は削除。
- 未変更: 同ページの費用表・FAQ「費用相場」（出典なし）、TOP の FAQ とカード説明の「瑕疵保険の防蟻処理要件」2か所。
- src acf7bdc ／ deploy 4340052。precheck 全項目OK・可視差分は対象ページと TOP カードのみ・計測リンク 10→10・Indexing OK。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-10-27/

### 2026-10-27 16時 畳の下の初期症状・エリア一覧の沖縄（0クリック語）
- higai-shoujou: 冒頭に「畳の下の初期症状」結論ボックス・FAQ「畳の下を自分で確かめる方法」追加・畳FAQに出典（東京都保健医療局「シロアリ」2026-09-10更新・10/27確認）。title・description 不変。
- /area/: 冒頭に沖縄県の対象種・羽アリ時期と /area/okinawa/（未インデックス）への導線（協会Q&A・既存の記載と同じ）。
- 未対応: 本文の蟻道「幅5〜10mm」・jibun-de「3〜6ヶ月の忌避効果」などは出典なしのまま。
- src 8c669f3 ／ deploy ad37815。precheck 全項目OK・可視差分2ページ・計測リンク 10→10・本番確認・Indexing OK。

### 2026-10-28 「5年TCO」表記の言い換え（10/27 宣言・okina 回答なし）
- 試算は 10/24 に削除済みなのに残っていた表記を「費用比較」「費用の比べ方」「駆除費用の相場と比べ方」に。出どころ: articles.ts（kuchu-hiyou の shortTitle・title・description）・site.ts・layout.tsx（ナビ・フッター）・ArticleLayout.tsx・page.tsx（TOP FAQ 最後の一文・紹介文・ボタン）・about・area/[slug]（「5年間の総額で比較した結果は」）。slug 不変。
- html 件数: 5年TCO 1,094→0・TCO 1,106→0・「5年間の総」102→0・felmat 10→10。
- 「1坪7,000〜10,000円が中央値」等の okina 判断待ちは未変更。
- src 942b31f ／ deploy 81aa1db。precheck 全項目OK・可視差分74ページ全て置換由来・本番 TCO 0・Indexing 10本 OK。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-10-28/

### 2026-10-28 11時 okina「全部実行」A案（費用・補助金・約款・瑕疵保険）
- 32 kuchu-hiyou: 「1坪7,000〜10,000円が中央値（30坪21〜30万円）」本文・FAQ、「年間モニタリング契約（年間2〜4万円程度）」の金額を削除。同じ値の TOP FAQ（費用）・kuchu-hiyou description（articles.ts）からも削除。未変更（報告のみ）: kuchu-hiyou 本文「業界全体での費用は21万円〜30万円が中心的な価格帯」・FAQ「30坪で20万円前後が中央値」、yobou FAQ「21〜30万円程度」、yukashita-tenken「5万〜10万円程度が中央値」、chuuko-juutaku-inspection 費用4か所。
- 36 TOP FAQ（補助金）: 「リフォーム補助制度の一部としてシロアリ防除工事が対象になるケース」を削除。
- 43 kasai-hoken: FAQ1「除外されているのが一般的」・前提ボックス「一般的な約款の傾向」・本文「約款上「対象外損害」…業界の標準的な扱い」の段落を削除。
- 48 TOP FAQ（中古住宅）・記事カード: 「瑕疵保険で防蟻処理が求められる／防蟻処理要件」→ ハウスプラス住宅保証パンフ（2026/7/23版・10/28 再確認）どおり「引渡し前の検査（現場検査）合格が加入条件・虫食いは免責事由」。
- src 2c4fb8c ／ deploy 6040584。precheck 全項目OK（71p）・可視差分3ページ（TOP・kuchu-hiyou・kasai-hoken）・felmat 10→10。記録 ~/.openclaw/workspace/growth/okina/shiroari-allA-2026-10-28/

### 2026-10-29 羽アリ見分け方（0クリック語「シロアリ 羽アリ 白くない」37.7位）
- title・description・冒頭の結論ボックス・FAQ「シロアリの羽アリは白くないのですか？」追加（5→6）。根拠は川崎市「シロアリ」PDF・秋田市「衛生害虫（シロアリ）」・中野区「シロアリについて」（10/29 確認）。協会サイトは 10/29 も公開停止中。
- 未変更（出典なし）: 同ページの体長表・イエシロアリ「黄褐色〜橙色」等。
- src 86eac73 ／ deploy ab96159。precheck 全項目OK・可視差分2ページ（対象・TOP カード）・felmat 10→10・本番確認。Indexing 429。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-10-29/

### 2026-10-30 自分で駆除（0クリック語「シロアリ駆除 自分で」系 8語11表示・0クリック）
- title・description・冒頭の結論ボックス・FAQ「シロアリ駆除は自分でできますか？」追加（5→6）。根拠は秋田市「衛生害虫（シロアリ）」・東京都保健医療局「シロアリ」・川崎市「シロアリ」PDF・中野区「シロアリについて」（10/30 確認）。協会サイトは 10/30 も公開停止中。
- 未変更（出典なし）: 同ページの「3〜6ヶ月」2か所・「5年程度」・「数ヶ月程度」・「4〜6月」。
- src 778a560 ／ deploy ac950dd。precheck 全項目OK・可視差分2ページ（対象・TOP カード）・felmat 10→10・本番確認・Indexing OK。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-10-30/

### 2026-10-31 業者の選び方（0クリック語「シロアリ駆除 業者 選び方」3表示39位）
- 10/17〜10/30 修正済みでない表示ありページは gyousha-erabikata のみ。title・description・冒頭の結論ボックス・FAQ1 差し替え・FAQ「突然訪問してきた業者に床下の点検を勧められたら」追加（5→6）。根拠は中野区「シロアリについて」（2026-06-22更新）・国民生活センター 点検商法（2018/3/1）・同「クーリング・オフ」・消費者庁 188（10/31 確認）。協会サイトは 10/31 も公開停止中。
- 未変更（出典なし）: 本文「業界標準は5年保証」「100%自社施工を公式に明記」「2026年5月時点で確認」・FAQ「多くの業者が無料を明記」・「協会の施工基準に沿って施工する義務」。
- src edf771e ／ deploy d630989。precheck 全項目OK・可視差分2ページ（対象・TOP カード）・felmat 10→10・本番確認（09:28 反映）・Indexing OK。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-10-31/

### 2026-11-02 中古住宅記事の出典なし費用を削除（11/1 宣言・okina 回答なし）
- chuuko-juutaku-inspection: 費用表4セル・FAQ 2値・まとめ「数万円」を削除し「各社にお見積りをご確認ください」等に。h2「費用の目安」→「費用の確認のしかた」。sitemap lastmod 11-02。
- 未変更（同じ値・件数のみ）: yobou FAQ「21〜30万円」・yukashita-tenken「5万〜10万円が中央値」・kuchu-hiyou「21万円〜30万円が中心的な価格帯」。
- src 8933f68 ／ deploy 0b98bf8。precheck 全項目OK・可視差分1ページ・felmat 10→10・本番旧値0・Indexing OK。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-02/

### 2026-11-03 TOP の「4.7点」に出典（trust-audit C6）
- TOP ランキングのハウスプロテクト「全社クチコミ5,492件の平均4.7点」→ 同社公式TOP（11/3 確認）どおり「5702件の平均点 4.7（2024年6月時点・同社調べ）」＋当サイトの評価ではない旨＋出典URL。app/page.tsx で TOP だけ差し替え（providers.ts 不変）。
- 未変更: gyousha-erabikata の同じ記載（5,492件・出典なし・okina 判断待ち）。
- src 83640f7 ／ deploy 6c2ee38。precheck 全項目OK・可視差分1ページ・felmat 10→10・本番旧値0・Indexing OK。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-03/

### 2026-11-04 業者の選び方の出典なし6種類を削除（11/3 宣言・okina 回答なし）
- gyousha-erabikata: 「業界標準は5年保証」「100%自社施工を公式に明記」「2026年5月時点で確認」・FAQ「多くの業者が無料を明記」「協会の施工基準に沿って施工する義務」「シェアNo.1」（本文とカード）を削除。カードの tagline は page.tsx で本ページだけ差し替え（providers.ts 不変）。updatedAt・sitemap lastmod 11-04。
- 未変更: ★5,492件（okina 判断待ち）。同じ記述の他ページ＝kuchu-hiyou「5年保証は業界標準」1・yukashita-tenken「多くの業者が無料」2・TOP カード「シェアNo.1」1。
- src 4397fd5 ／ deploy 0d306b2。precheck 全項目OK・可視差分1ページ・felmat 10→10・Indexing OK。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-04/

### 2026-11-05 sitemap lastmod 3記事を実際の変更日に（11/4 宣言・okina 回答なし）
- aimitsumori・hosho-naiyou 09-17→10-16／tenken-jiki 09-17→10-17（git log で確認）。title・本文は不変。
- 未変更: 3記事のページ内の更新日（updatedAt・dateModified は 2026-09-17 のまま）。★5,492件（okina 判断待ち）。
- src 9ae584b ／ deploy d6a389d。precheck 全項目OK・可視差分0ページ・felmat 10→10・Indexing 2本。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-05/

### 2026-11-06 出典なし費用3か所（11/5 宣言・okina 回答なし）
- yobou FAQ「21〜30万円」・kuchu-hiyou「21万円〜30万円が中心的な価格帯」を削除し見積もりでの確認案内に。yukashita-tenken「5万〜10万円が中央値」→ JSHI FAQ（基準なし）・国交省 建物状況調査活用の手引き 令和6年4月（「6万円程度～」が目安・11/6 確認）。3ページの updatedAt・sitemap lastmod 11-06。title・description 不変。協会サイトは 11/6 も公開停止中。
- 未変更: kuchu-hiyou FAQ「30坪で20万円前後が中央値」・yobou「電気代月100〜500円」（出典なし）。★5,492件・TOP「シェアNo.1」・ページ内更新日3記事（okina 判断待ち）。
- src c14b1f2 ／ deploy 8a4b150。precheck 全項目OK・可視差分3ページ・felmat 10→10・本番旧値0・Indexing 3本 OK。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-06/

### 2026-11-07 業者の選び方の★を公式出典に（11/6 宣言・okina 回答なし）
- gyousha-erabikata: ハウスプロテクト「全社クチコミ5,492件の平均4.7点」→ TOP と同じ「5702件の平均点 4.7（2024年6月時点・同社調べ）」＋当サイトの評価ではない旨＋出典URL（公式 11/7 確認・11/3 から不変のため TOP は変更なし）。page.tsx で差し替え。providers.ts の 5,492 は表示されない残り値。updatedAt・sitemap lastmod 11-07。
- src 4a4cb2d ／ deploy adb824d。precheck 全項目OK・可視差分1ページ・felmat 10→10・本番旧値0・71ページ deploy と一致。Indexing 枠切れで未送信。協会サイトは 11/7 も公開停止中。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-07/

### 2026-11-08 TOP「シェアNo.1」削除・3記事のページ内更新日（11/7 宣言・okina 回答なし）
- providers.ts アサンテ tagline「東証プライム上場・シロアリ対策シェアNo.1を掲げる大手（公式記載）」→「東証プライム上場の大手（公式記載）」（gyousha-erabikata の page.tsx 差し替えと同じ文言）。表示は TOP のみ（他ページで tagline を出すのは gyousha-erabikata＝上書き済み、reviews/shiroari-110＝110番の tagline）。sitemap / lastmod 11-08。
- aimitsumori・hosho-naiyou updatedAt 09-17 → 10-16（897c2e3）、tenken-jiki 09-17 → 10-17（ac6cb75）。sitemap lastmod（11/5 修正済み）と一致。
- src 32fd782 ／ deploy b3a5a50。precheck 全項目OK・可視差分4ページ・felmat 8→8。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-08/

### 2026-11-09 kuchu-hiyou FAQ 中央値削除・中古住宅記事に国交省の調査費用目安（11/8 宣言・okina 回答なし）
- kuchu-hiyou FAQ「初回工事費はバリア工法のほうが安く、30坪で20万円前後が中央値です。」→「初回工事費はバリア工法のほうが安い傾向です。」（他の数字は不変）。
- chuuko-juutaku-inspection: 国交省「建物状況調査（インスペクション）活用の手引き」令和6年4月（content/001735147.pdf・11/9 確認・原文「調査費用は、物件の規模の加えて、調査実施者によっても異なりますが、６万円程度～が目安となります。」）を表のホームインスペクション行・表下の注記・FAQ に出典つきで追加。シロアリ床下点検（単独）・瑕疵保険の行は確認の案内のまま（国交省の値は建物状況調査のもの）。両記事 updatedAt・sitemap lastmod 11-09。
- src 42925c2 ／ deploy 3114cb0。precheck 全項目OK・可視差分2ページ・felmat 10→10・本番71ページ deploy と一致。Indexing 429 で未送信。協会サイトは 11/9 も公開停止中。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-09/

### 2026-11-10 出典なしの一般化3か所（11/4 と同じ型）
- kuchu-hiyou「5年保証は業界標準ですが、」→「保証期間や、保証期間中の再発時の無償対応範囲は業者ごとに異なります。」／yukashita-tenken 冒頭・まとめ「多くの業者が無料」2か所 →「点検が無料かどうかは業者により異なるため確認を」。一次情報（公的・業界団体）で裏付けなし（11/10 確認・協会は公開停止中）。両記事 updatedAt・sitemap lastmod 11-10。title・description 不変。
- src 5c93918 ／ deploy 5834ed9。precheck 全項目OK・可視差分2ページ・felmat 10→10・本番73ページ deploy と一致。Indexing 枠切れで未送信。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-10/

### 2026-11-11 yukashita-tenken 大手3社の無料点検（出典確認）
- 3社の公式を 11/11 に開いて原文確認: シロアリ110番 /shiroari/「無料で事前調査」（対応エリア・加盟店・現場状況等の注記あり）／アサンテ /termite/「床下診断・お見積りは無料です。施工は有料」／ハウスプロテクト トップ「無料で調査・お見積もりを実施」（害獣駆除中心の案内）。FAQ・本文・箇条を3社限定＋原文引用＋公式リンク＋確認日に。「業界主要各社は」の一般化は外し、その他は業者により異なるため確認を。
- 協会サイト（hakutaikyo.or.jp）は 11/11 に再開を確認。使用中の協会URL 24本すべて 200。協会リンク55ページ・shurui-bunpu の協会値の再確認は未実施。
- src 7f7d133 ／ deploy a2640709。precheck 全項目OK・可視差分1ページ・felmat 10→10・本番72ページ deploy と一致。Indexing 枠切れ。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-11/

### 2026-11-12 協会リンク55ページ・協会値の再照合（協会サイト再開後）
- 協会URL 24本を 11/12 に取得し原文と照合: shurui-bunpu・area 48p・areas.ts の分布/群飛、baria-beito・chikunensu-meyasu の仕様書（令和7年10月版のまま）/シロアリ防除について/蟻害・腐朽検査制度、Q&A 19本の引用 → 食い違い0・リンク切れ0。
- 既存の協会の確認日表示だけ 9/17・10/17・10/20 → 2026年11月12日（55p）。協会以外の出典の日付・updatedAt・lastmod は不変。
- src cd71e69 ／ deploy 45648714。precheck 全項目OK・可視差分55ページ（確認日のみ）・felmat 10→10・本番73本 deploy と一致。Indexing は確認日のみのため未送信。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-12/

### 2026-11-15 jibun-de 出典の無い効果期間を削除（11/14 宣言・okina 回答なし）
- 10/30 に報告のみだった5値のうち、出典なしの3か所（市販防蟻剤「3〜6ヶ月」FAQ・本文、土壌処理用粉剤「数ヶ月程度」）を削除し「製品・使用条件により異なるため製品ラベル・メーカーの記載を確認」に。業務用「5年程度」は協会 Q&A 2654（薬剤の有効期限は５年）で裏付けあり＝残す。群飛「4〜6月」は協会 Q&A 2278 のヤマトのみ合致（イエ 6〜7月・アメカン 6〜9月は範囲外）＝残して okina 判断。updatedAt・sitemap lastmod 11-15。
- src aef3a26 ／ deploy fcd462ce。precheck 全項目OK・可視差分1ページ・felmat 10→10・本番73本 deploy と一致。Indexing 枠切れ。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-15/

## 2026-11-17 16時（②okina 遅れ挽回）
- 補助金記事に国の制度（長期優良住宅化リフォーム推進事業 R7「床下防湿、防蟻措置」・1/3・80万円/戸／R8 は性能向上型・防蟻明記なし）を要点・節・FAQ に追加。国交省PDF 11/17確認。
- src 617bc25 ／ deploy a469f701。precheck 全項目OK・可視差分1ページ・計測リンク 25→25・本番確認。Indexing 429 → sitemap 再送信。記録 ~/.openclaw/workspace/growth/okina/late16-2026-11-17/

### 2026-11-20 yukashita-tenken 大手3社の無料記載を再確認・出典なしの一般化を事実どおりに
- 3社の公式を再取得（11/20確認）。シロアリ110番の注記を「調査・見積もりに費用をいただく場合がございます」に差し替え。description「無料の業者は多く」・「契約義務なくキャンセル可能」2か所・「5年保証の保証書」を削除/事実どおりに。
- src 85767f6 ／ deploy 33b47724。precheck 全項目OK・可視差分2ページ（対象・TOP カード）・felmat 25→25・本番一致（反映約13分）。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-11-20/

### 2026-12-03 baria-beito 仕様書の版表記を現行版に
- 協会「防除施工標準仕様書」PDF（同じURL・Last-Modified 2026-11-17）の表紙が「令和8年10月版」（令和8年10月1日改訂）。令和7年10月版との差分は木材処理の「希釈倍率を調整して処理できる」条項の追加のみで、記事が引く値（帯状1L/m・面状3L/m²・20cm幅・5年を目途・天端から1m・ベイト工法管理者 等）は不変 → 版表記2か所を令和8年10月版に、出典の確認日を 12/3 に（シロアリ防除について・Q&A 2682 も再取得）
- chikunensu-meyasu に「令和7年10月版」1か所が残る（件数のみ）
- src 5decd84 ／ deploy 739cce72。precheck 全項目OK・可視差分1ページ・felmat 12→12。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-03/

### 2026-12-05 chikunensu-meyasu 仕様書の版表記・jibun-de サイン1・2に出典
- chikunensu-meyasu: 協会 shiyousho.pdf（12/5 取得・12/3 とバイト一致・表紙「令和8年10月版」）で記事の引用値（5年を目途に再処理・記録保存5年と5項目・地域別の土壌処理区分）不変を照合 → 出典欄「令和7年10月版」→「令和8年10月版」、確認日 11/12→12/5（Q&A 10本・e-Gov 施行令49条も再取得し 11/12 と本文差分0）。src 3cc31e4 ／ deploy 389bffed
- jibun-de: サイン1「床のきしみ・沈み」・2「柱の中空音」（出典なし）→ 東京都保健医療局「シロアリ」（床が沈む・木材をたたくと空洞音）・川崎市PDF（床が浮く・内部を食い荒らし空洞化）どおりに。サイン5「畳の沈み・床鳴り」は出典なしのまま（件数のみ）。src a5cc073 ／ deploy 4e857b67
- 両方 precheck 全項目OK・可視差分各1ページ・felmat 12→12。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-05/

### 2026-12-06 higai-shoujou 出典なしの断定4か所（11/29 報告分）
- 蟻道「最も確実な被害のサイン」・FAQ「蟻道を破壊すると内部から出てくる」・中空音「外側だけを残す習性」「わずかな力で柱が崩れる」・まとめ「築10年以上で点検歴がない住宅は無料の現地調査を」→ 東京都保健医療局「シロアリ」・川崎市PDF・さいたま市・協会Q&A 2252/2675（12/6 取得）の記述に置換、裏付けのない部分は削除。見出し・FAQ・セルフチェックの「中空音」→「空洞音」。articles.ts description「柱の中空音」は TOP カード連動（TOP 12/2 変更）のため未変更
- src e63d138 ／ deploy 6cac1f5b。precheck 全項目OK・可視差分1ページ・felmat 12→12。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-06/

### 2026-12-07 深夜02時 kwexp 初作成5本（競合 otasuke-honpo・shiroari-ichiban・12/6 自動採用）
- 既存 /articles/ の know 型で5本：shiroari-joou（女王）・shiroari-kujo-hitsuyou-nai（駆除 必要ない＝断定せず協会Q&A 2665/2673/2664/2674/2675/2654/2677/2716 の状況別表）・shiroari-youchuu（幼虫）・shiroari-tamago（卵）・shiroari-fun（ふん）。articles.ts に category「生態」を追加
- 出典（12/7 取得）：協会Q&A（1816・1822・1824・1826・1787・2669 ほか）、秋田市・さいたま市・川崎市PDF・名古屋市衛生研究所・東京都保健医療局・中野区、京都大学 研究成果（2014-11-18 卵門・2024-05-22 女王継承・2018-10-03 ナカジマシロアリ）、科研費報告書 21687002（卵擬態菌核菌・機関番号14301＝京大）。費用は書いていない
- 確認できず書かなかったこと：ヤマトシロアリ女王の寿命・産卵数、アリの幼虫の形態の説明
- 内部リンク：TOP 一覧（自動）、shurui-bunpu→ふん・女王・卵・幼虫、chikunensu-meyasu→必要ない、新記事どうし。sitemap 5行追加（lastmod 12-07）・TOP lastmod 12-07
- skip：シロアリに似た虫（hane-ari-mikiwake と近い・朝に確認）・羽アリ 駆除（jibun-de）・シロアリ 防除（baria-beito/yobou）・床下 湿気対策（yobou）・シロアリ 大きさ（shurui-bunpu/hane-ari）
- src c1fe7db ／ deploy a73d2326。precheck 全項目OK（76p）・heading-lint 0件・trust-audit 指摘0・本番5URL 200/h1 一致

### 2026-12-07 深夜04時 kwexp 5本（競合 otasuke-honpo・shiroari-ichiban）
- 既存 /articles/ の know 型で5本：shiroari-betakiso（ベタ基礎＝協会Q&A 2678/2683/2658/1809/2252・仕様書 令和8年10月版の土壌処理(2)・地域別適用区分・解説4/6）・shiroari-su（巣＝協会1824/1816/1826/2666/2687/2669・秋田市・中野区・東京都・名古屋市衛研・川崎市の種類別比較表）・shiroari-yakuzai（薬剤＝協会「薬剤認定の流れ」＋認定登録製品一覧 令和8年9月28日現在を区分・剤形・有効成分で集計＋Q&A 薬剤に関すること）・shiroari-chintai（賃貸＝協会2710/2713/2737/2715/2669・e-Gov 民法606/607の2/611/615・建築基準法8条）・shiroari-housan（ホウ酸＝協会2640・日本木材保存協会 認定登録製品一覧 2026/10/1付を集計：表面処理用 附属書A 15製品すべてホウ素系、しろあり協会の一覧にはホウ酸0）
- 費用は書いていない。製品名は出さず件数のみ。確認できず書かなかったこと：剤形略号（MC・FL）の定義、賃貸の費用負担の個別判断、ホウ酸の土壌処理への適否（協会の資料なし）
- 内部リンク：chikunensu→betakiso、shurui-bunpu→su、baria-beito→yakuzai・housan、kujo-hitsuyou-nai→chintai、新記事どうし。sitemap 5行追加（lastmod 12-07）
- skip：蟻道（higai-shoujou と重複）・シロアリ ゴキブリ（本文が足りない）・天敵（一次情報なし）・成虫（joou ほかと重複）・マンション（本文が足りない・朝に確認）
- 1回目のビルドは next/font/google の一時エラーで失敗→再ビルドで成功。巣の title を「決まった形の巣を作らず」に修正して再 deploy
- src a36430e・bc76dfc ／ deploy 460d40d8・78505bc3。precheck 全項目OK（81p）・heading-lint 0件・trust-audit 指摘0・felmat 10→10・本番5URL 200/h1 一致

### 2026-12-07 kuchu-hiyou 出典なしの断定4か所（11/30 報告分）
- FAQ1 ベイト「年間契約型で施工リスクが低い」→協会Q&A 2682 原文＋業者に確認／土壌処理「坪単価に含むのが一般的」→業者により異なる・見積書で確認＋Q&A 2703／「最低でも2〜3社」→国民生活センター 2025-03-04（複数社から見積もりを比較・検討）／確認方針「複数社の公開情報と整合性を確認」→掲載方針と出典の記載に。会員名簿の2文（okina 判断待ち）は未変更
- src 1d4cf5c ／ deploy bdfd366c。precheck 全項目OK・可視差分1ページ・felmat 12→12。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-07/

### 2026-12-07 20時 kwexp 5本（競合 otasuke-honpo・shiroari-ichiban）
- 既存 /articles/ の know 型で5本：shiroari-haneari-dokokara（羽アリ どこから＝協会Q&A 2277/2710/2673/2664/2650/1826/1809/2665/2670・川崎市PDF・東京都・名古屋市衛研の記載を場所別に表）・shiroari-hinoki（ヒノキ＝協会2661/2672・評価方法基準 令和6年改正 第5の3-1(3)イ①b 等級3の土台の樹種列挙・JAS 0600:2025 のD1樹種・徳島県工技セ/京大 イエシロアリ食害試験の表）・shiroari-niwaki（庭木・ウッドデッキ＝協会1809/2663/2671/2672/1826・名古屋市衛研・板橋区・大阪市港区・川崎市・秋田市・東京都）・shiroari-bojo-sekoushi（しろあり防除施工士＝協会2707/2708・施工士規程 第3条/第4条・受験案内・更新案内＋「しろあり防除施工士をさがす」〔令和8年6月1日現在〕を47都道府県で検索し件数を集計：計2,999件・登録番号重複除き2,998名）・shiroari-hashira-hoshu（柱の補修＝仕様書 令和8年10月版 Ⅱ 4(1)(2)・5(7)(9)(10)・解説7/9＋協会2686/2691/2693/2694/2692/2687/2684）
- 費用は書いていない（施工士の受講料等は協会ページの掲載額＋令和4年スケジュール併載の注記）。施工士の氏名・事業所は載せず件数のみ
- 内部リンク：hane-ari-mikiwake→羽アリ どこから、yobou→庭木・ヒノキ、higai-shoujou→柱の補修、gyousha-erabikata→施工士、shurui-bunpu→ヒノキ、新記事どうし。sitemap 5行追加（lastmod 12-07）
- skip：シロアリ 生態（joou/su/youchuu ほかと重複）・コンクリート（betakiso）・大量発生（hane-ari-mikiwake の群飛）・原因（yobou）・寿命（joou）・見つけたら（higai-shoujou/hane-ari）・どこにいる（su・tenken-jiki FAQ）・黒い羽アリ（hane-ari-mikiwake）・リフォーム（chikunensu-meyasu のリフォーム時節）・冬（tenken-jiki FAQ）・ベランダ 羽アリ（今回の haneari-dokokara と重複）・ウッドチップ（一次情報なし）・羽アリ 10月（hane-ari-mikiwake の群飛時期）・シロアリに強い木材（今回の hinoki と重複）・段ボール（本文が足りない）
- 確認できず書かなかったこと：庭木そのものの駆除方法・切り株の処分方法（公的資料なし）、部材交換・補強の工法と費用
- src a22a837 ／ deploy 48e92f37。precheck 全項目OK（86p）・heading-lint 0件・trust-audit 新規5URL 指摘0（既存 area 型の C9 のみ）・本番5URL 200/h1 一致

### 2026-12-08 深夜02時 kwexp 5本（競合 otasuke-honpo・shiroari-ichiban）
- 既存 /articles/ の know 型で5本：shiroari-ie-toukai（家 倒壊＝内閣府 阪神・淡路大震災教訓情報資料集【03】の「蟻害、腐食など老朽による劣化が被害を拡大」と参考文献・建築防災協会「誰でもできるわが家の耐震診断」〔国交省住宅局監修〕の問診「傷み具合」の評点表・国交省/総務省 空家ガイドライン別紙1の「蟻害」・協会2252/1824/2693/2692）・shiroari-gairaishu（外来種＝国環研 侵入生物DB イエシロアリ〔自然分布 大陸中国・香港・小笠原 1955年頃・母島条例・植物防疫法〕・東京都・中野区のアメリカカンザイ・協会1813/1787。環境省の特定外来生物等一覧にシロアリ類なし・国環研の昆虫類一覧のシロアリ目はイエシロアリのみ〔12/8 確認〕）・shiroari-tonari-no-ie（隣の家＝協会2666/2667/2715/1826・東京都・空家法5条/13条〔e-Gov〕・ガイドライン別紙1）・shiroari-pheromone（京大 2017 兵隊フェロモン（−）-β-エレメン・農水 2007 10大トピックス 卵認識フェロモン＝リゾチーム・科研費 21687002 女王フェロモン）・shiroari-cellulose（理研 2015/5・2015/7・協会1809）
- 費用は書いていない。被害の程度ごとの倒壊率は公的な数値を確認できず掲載なし（二次資料の「全壊率93.2%」は原典未確認で使わない）。フェロモン利用の駆除製品の現状は未確認と明記
- 内部リンク：higai-shoujou→倒壊、shurui-bunpu→外来種、su→隣の家、tamago→フェロモン、hinoki→セルロース、新記事→既存。sitemap 5行追加（lastmod 12-08）・TOP lastmod 12-08
- skip：活動時間・2階・玄関・パイン材・死骸・どこから・電気・杉・風呂場・放置・見つけたら・羽アリ 4〜9月・穿孔・庭・家の中・炭・好む木・木くず・アレルギー・ヒバ・再発（既存と重複）／ニンフ・羽化（研究報告書のみ・朝に確認）／駆除 時間・一匹・ツーバイフォー（本文が足りない）／噛む・熱湯・ハッカ油・ペット・確率・蚊取り線香・石膏ボード（一次情報なし）／リフォーム費用（費用）＝queue 空欄0
- trust-audit は out/ を上書きしないよう audit_site を STATE=/tmp のコピーで直接呼び出し：新規5URL 指摘0
- src 0d1a604 ／ deploy 2fdbe5f6。precheck 全項目OK（91p）・heading-lint 0件・本番5URL 200/h1 一致

### 2026-12-08 yukashita-tenken「最低でも2〜3社」（12/7 報告分）
- :89「最低でも2〜3社で点検と見積もりを比較…判断の精度を高められます」→国民生活センター 2025-03-04（複数社から見積もりを比較・検討）の引用・出典・確認日つき（kuchu-hiyou:115 と同じ扱い）。協会は開けたが社数の記載なし＝使わず。updatedAt・sitemap lastmod 12-08
- src 37c80c8 ／ deploy 67e38665。precheck 全項目OK（91p）・可視差分2/94（対象＋sitemap）・felmat 12→12。同ページ出典なしの断定 残り10（件数のみ）。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-08/

### 2026-12-09 深夜02時 kwexp 3本（競合 sankyo-shodoku・altinc・12/8 自動採用）
- 既存 /articles/ の know 型で3本：shiroari-kiso-dannetsu（基礎断熱＝評価方法基準 第5の3-1(3)イ①d 地盤〔基礎断熱工法は (i) コンクリートで覆う方法に限る・11道県は対象外〕・f 床下〔換気口の適用除外と断熱材の熱抵抗 1.2/0.6〕・仕様書 令和8年10月版 解説2〔技術指針4区分とのずれ＝北陸・東北で基礎断熱の被害拡大〕/解説6・協会1809/2658・認定登録製品 令和8年9月28日現在の物理的防蟻材料 第4号〔基礎外断熱に金網〕）・shiroari-dannetsuzai（断熱材＝協会1809/1826・仕様書 解説6の3分類・予防処理5(6)・防除処理4(2)①/5(8)）・shiroari-kujo-nioi（臭い＝協会「しろあり防除施工における安全管理基準」2018年4月改訂〔説明事項：薬剤・施工内容・施工中/後の臭い、“におい”は苦情につながりやすいので事前説明・了承、皮膜工法の48時間〕・仕様書 防除処理5・協会2641/2646/2680/2735・国交省 シックハウス〔令20条の6 クロルピリホス〕・認定製品一覧でクロルピリホス0件）
- 費用は書いていない。確認できず書かなかったこと：臭いが続く期間、洗濯物の扱い、無機繊維系断熱材の加害の程度、工法ごとの被害率
- 内部リンク：betakiso→基礎断熱、cellulose→断熱材、yakuzai→臭い、新記事どうし。sitemap 3行追加（lastmod 12-09）・TOP lastmod 12-09
- skip：枕木（niwaki）・音（higai-shoujou）・土の中（su）・ホワイトウッド（hinoki）・羽を落とす（joou/haneari-dokokara）・布基礎（betakiso）・フローリング（higai-shoujou）・屋根裏（gairaishu/su）（既存と重複）／羽アリ 寿命・光・進行速度（一次情報なし）／勘定科目・空き家（朝に確認）／洗濯物（一次情報なし・臭いのFAQで対応）
- trust-audit は check_page 直呼び（out/ 上書きなし）：新規3URL・リンク追加3URL 指摘0
- src 1ff854c ／ deploy e8293e4f。precheck 全項目OK（94p）・heading-lint 0件・felmat 10→10

### 2026-12-09 higai-shoujou 説明文（articles.ts・TOP カード連動）
- 「床のきしみ、柱の中空音、畳の沈み、蟻道…から早期に発見できます」→東京都保健医療局「シロアリ」（床が沈む・木材をたたくと空洞音・蟻道）どおり「東京都保健医療局は床の沈み、木材をたたいたときの空洞音、蟻道を挙げています」。きしみ・早期発見の断定は削除。TOP は 12/2 変更から7日経過
- src 872f03a ／ deploy c3bfbe42。precheck 全項目OK（94p）・可視差分2/98（記事＋TOP）・felmat 12→12。「中空音」他1（chuuko）・「床のきしみ」他5 は件数のみ。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-09/

### 2026-12-10 /reviews/shiroari-110/ 受け皿強化（0:00 ルーチン）
- 競合3（マイナビ 303239・know07・up-right）を再取得：本文は 11/21 から不変（know07 は「12月最終更新」の表記のみ）。公式（トップ・料金・口コミ調査・terms・report）と自ページの料金・保証・満足度・規約第8条を照合＝不一致なし
- 追加：料金の節に公式料金ページの施工事例3件の表（高砂 予防 約58㎡ 88,000円／木津川 予防 約82㎡ 110,000円／岡崎 駆除 約82㎡ 165,000円）＋「実際に駆除を行った平米で計算」／FAQ 2本（料金の計算面積・薬剤の安全性と効果「通常、5年程度」）／about にシロアリ発生指数（自社算出・2027年4月ごろ再開予定）。title【2026年12月】・updatedAt・sitemap lastmod 12-10
- 作らなかった：他社単価の比較表（サイト内の他社データに単価が1社もない＝アサンテは公式問い合わせ等）。書かない：加盟店数・アズサポート施工・賠償3億円・遠方交通費・毎年の無料点検（公式に記載なし）
- 未変更（要判断）：「一般的な相場 1㎡ 2,000〜3,000円程度」3か所は出典なし
- src 55e1721 ／ deploy 42c8f1a3。precheck 全項目OK（94p）・heading-lint 0件・可視差分2/98（対象＋sitemap）・felmat 不変。本番反映約2分。記録 ~/.openclaw/workspace/growth/okina/ukezara-2026-12-10/diffs-shiroari.md

### 2026-12-10 深夜02時 kwexp 1本（競合 aripro-sesco・kokuei-pco・12/9 自動採用）
- 既存 /articles/ の know 型で1本：shiroari-kujo-nagare（駆除 流れ＝協会「防除施工標準仕様書」令和8年10月版 Ⅱ 既存建築物（1(6) 記録5項目・5年保存／2(2) 駆除は地域に関係なく土壌＋木材／3 土壌処理の箇所・土壌注入 1m間隔 3〜5L／4 木材処理の箇所・大壁は基礎天端から1m／5 安全対策〔(4)ペット移動・(6)床下収納庫・(9)栓・(10)石綿事前調査〕／6(1) 5年を目途に再処理）・解説9（石綿：2023/10/1 着工から有資格者の事前調査・2006/9/1 以降着工は書面で判断可）・安全管理基準 Ⅱ-2（現場調査確認シート＝施主立会い・署名捺印・双方保管、説明3事項）・Ⅱ-4(1)②（井戸5m）・Ⅲ-1(2)・協会Q&A 2654/2680/2681/2703）。既存 yukashita-tenken（点検）・baria-beito（工法）・hosho-naiyou（保証）とは段階ごとの協会基準で書き分け
- 費用は書いていない。確認できず書かなかったこと：施工当日の立会いの要否、施工記録の施主への交付（仕様書は業者の保存のみ定める）
- 内部リンク：yukashita-tenken（点検後の流れ）・baria-beito（ベイト手順）・kujo-nioi→流れ。sitemap 1行追加（lastmod 12-10）・TOP lastmod 12-10
- skip：シロアリ ダンボール（協会Q&A検索0件・研究機関の一次情報なし＝12/7「段ボール」と同じ判断）＝queue 空欄0
- trust-audit は check_page 直呼び（out/ 上書きなし）：新規1URL・リンク追加3URL 指摘0
- src 4aa9cd8 ／ deploy 702f4ef0。precheck 全項目OK（95p）・heading-lint 0件

### 2026-12-10 ②okina jibun-de サイン5 削除（12/9 宣言どおり）
- 「業者への依頼が必要となる5つのサイン」の5「畳の沈み・床鳴り：和室の畳下まで被害が拡大している可能性。」を削除（東京都保健医療局「シロアリ」・川崎市「シロアリ」PDF とも「畳」「床鳴り」の記載なし・12/10再取得で確認）→h2「4つのサイン」。updatedAt・sitemap lastmod 12-10
- src 49274c1 ／ deploy 47da1a03。precheck 全項目OK（95p）・可視差分1/98。FAQ「市販品」「群飛」等の出典なし残りは件数のみ。higai-shoujou h3「4. 畳の沈み・床鳴り」1 も件数のみ。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-10/

### 2026-12-11 20時 kwexp 3本（競合 熊本シロアリ駆除.com・12/11 自動採用）
- 既存 /articles/ の know 型で3本：shiroari-kikuimushi（キクイムシ シロアリ 違い＝名古屋市衛研「ヒラタキクイムシ類」・札幌市「ヒラタキクイムシ」・東京都保健医療局掲載PDF・国総研資料第975号 第Ⅵ章 1.1〔生材害虫/乾材害虫〕・協会1816/1824/1826/2277/2278/2664/2668/2669）・shiroari-kominka（古民家＝協会「文化財等蟻害・腐朽調査事業」〔H23〜R7 1,003件の内訳・生物劣化はシロアリ＞木材腐朽＞木材食害昆虫・部位は板/建具等＞床束＞大引〕・仕様書 令和8年10月版 Ⅱ 2〜4〔床下露地・真壁造・大壁造・床組・土壌注入〕/解説9・蟻害・腐朽検査制度・協会2675/2681/2684/2687/2692・国総研975号 1.1〜1.2）・shiroari-fukyu（腐った木＝国総研975号 第Ⅵ章 表1.1.1〔生物劣化5種〕・褐色/白色腐朽・腐朽の必須条件〔含水率30〜150%・20〜30℃〕・「ヤマトシロアリの被害はしばしば腐朽する条件で生ずる」・協会1824/1826/2670/2692・仕様書 Ⅱ 4(2)・施行令49条2項〔e-Gov API で原文確認〕・蟻害・腐朽検査制度）
- 既存 cellulose（分解の仕組み）・ie-toukai（倒壊）とは、腐朽と蟻害の区別・見分け方・腐朽条件で書き分け。古民家は「法令上の定義を確認できない」と明記し、築年数と被害率の関係は書いていない（公的数値なし）。費用は書いていない
- 内部リンク：shiroari-fun→キクイムシ、higai-shoujou→腐った木、chuuko-juutaku-inspection→古民家、新記事どうし。sitemap 3行追加（lastmod 12-11）・TOP lastmod 12-11
- trust-audit は check_page 直呼び（out/ 上書きなし）：新規3URL・リンク追加3URL 指摘0。precheck 全項目OK（98p）・heading-lint 0件・felmat 3→3
- src b92be42 ／ deploy cc92f8c9。本番3URL 200/h1 一致（push 後約1分）。queue 空欄0

### 2026-12-12 深夜02時 kwexp 1本（競合 shiroaritaisaku-partners・12/11 20:00 自動採用）
- 既存 /articles/ の know 型で1本：shiroari-amamori（雨漏り シロアリ＝国総研975号 第Ⅲ章 1.2〔水分が腐朽・蟻害の最大要因・①雨水の浸入経路〕/2.2〔瑕疵事故の9割以上が雨漏り〕/6.3.3〔小屋組の蟻害は雨漏りがあればヤマトシロアリのみの地域でも発生し得る〕/表6.3.2・6.3.9・6.3.10/6.4⑥/6.6.2、第Ⅱ章 1.2.1〔16週間30%・腐朽菌が水分を生成〕/5.4.3〔屋根・開口部・笠木の取合い部〕、第Ⅵ章 1.1、協会仕様書 令和8年10月版 Ⅱ 4(2)・Ⅲ-1 2(1)⑥「雨漏りのする場所」、協会Q&A 1824/1826、東京都保健医療局「シロアリ」）
- 既存 fukyu（腐朽と蟻害の見分け）・kominka（古民家）・chuuko-juutaku-inspection・hosho-naiyou（免責）とは、雨水の浸入経路・上階/小屋裏の蟻害の仕組み・点検箇所で書き分け。協会Q&A 87件に雨漏りの問答なし（雨は 1826「雨戸」のみ）。費用は書いていない
- 内部リンク：fukyu→雨漏り・kominka→雨漏り。sitemap 1行追加（lastmod 12-12）・TOP lastmod 12-12
- trust-audit は check_page 直呼び（out/ 上書きなし）：新規1URL・リンク追加2URL 指摘0。precheck 全項目OK（99p）・heading-lint 0件
- src 52080e1 ／ deploy 15bcd167。queue 空欄0

### 2026-12-17 ②okina yukashita-tenken FAQ 出典なし2か所（7日ルール明け 12/10→12/17）
- FAQ「無料点検と有料点検の違い」：「施工受注を前提」「中立的な診断書・施工受注と独立」「有料点検が適しています」→ アサンテ公式「床下診断・お見積りは無料です。施工は有料」・JSHI FAQ「第三者的な立場から…」・国交省手引き（既存住宅状況調査技術者・6万円程度～）。FAQ「点検前の準備」：「床のきしみ」「点検の精度が高まります」「点検口周辺を片付け」削除→協会Q&A 2699（保証書の記載に決まりなし）・2654（薬剤有効期限5年）。いずれも 12/17 確認。updatedAt・sitemap lastmod 12-17
- 補助金「多くない」型（articles.ts description・TOP FAQ）は 7日ルール中で見送り（hojo-kin ページ 12/13・TOP は articles.ts 12/12 の表示→12/19〜/12/20〜）。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-17/

### 2026-12-19 ②okina higai-shoujou「場所別の被害症状」出典なし4節
- 依頼の4か所（蟻道「最も確実」・蟻道破壊・中空音・築10年以上で無料調査）は 12/6 e63d138 で対応済み（本番も旧文言0）→同ページの出典なし4節（床下・柱/壁・畳/和室・天井裏）を協会Q&A 2277/1826/2252・川崎市PDF・東京都保健医療局（12/19確認）どおりに。「カビ臭」「壁紙の浮き・コンセント裏」「敷居ガタつく・押し入れ床板湾曲」「隅々は専門業者でなければ困難」は削除。updatedAt・sitemap lastmod 12-19
- src fb1dfdd ／ deploy 665a45c5。precheck 全項目OK（99p）・可視差分1/103・felmat 3→3。残り出典なし（件数のみ）：h3「床のきしみ・沈み」・FAQ1 きしみ・h3「畳の沈み・床鳴り」・対応フロー「無料調査」「再発リスクを最小化」・まとめ「最大のポイント」→次回 12/26〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-19/

### 2026-12-20 ②okina 補助金「多くない/少なく」（TOP FAQ・hojo-kin-zenkoku description）を出典つきに
- TOP FAQ「シロアリ駆除のみを対象とした補助金は多くありません」・articles.ts description「補助金は少なく」→ hojo-kin-zenkoku（12/13）と同じ確認範囲：4自治体の2026年度制度（彦根市・瀬戸内町・熊谷市＝改修/リフォーム工事を伴えば対象、常陸大宮市＝対象外）はいずれも住宅リフォーム補助の中の扱い・全国網羅ではない。公式4自治体の資料を 12/20 再取得（すべて 200・記載変わらず）。新しい数字なし。hojo updatedAt・sitemap lastmod（TOP・hojo）12-20
- src e780130 ／ deploy 727b7d86。precheck 全項目OK（99p）・可視差分 2/103（TOP・hojo）・felmat 3→3。本番 09:27 反映・deploy とバイト一致。articles.ts・TOP は今日変更→次は 12/27〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-20/

### 2026-12-21 ②okina tenken-jiki の出典なし記述を公式どおりに
- 「群飛は巣が成熟・新たな巣を作る段階」（冒頭・FAQ2）→東京都保健医療局（飛翔の近くでは被害の可能性）・協会Q&A 2278・川崎市。「5年ごと」→協会Q&A 2679 原文＋出典行。「問い合わせが集中・1〜2か月前」「暑い/寒い時期の実務上の事情」「3月ごろ」「無料点検は一般的なサービス」「築5年から同様」削除→国民生活センター 2018/3/1 点検商法（その場で契約しない）。新しい数字なし。updatedAt・sitemap lastmod 12-21
- src b2f372d ／ deploy 8b1b48d6。precheck 全項目OK（99p）・可視差分 1/103・felmat 3→3。本番 09:36 反映・deploy とバイト一致。残り：tenken-jiki FAQ4「被害の有無は季節で変わらない」1（12/28〜）・chuuko 出典なし約5。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-21/

### 2026-12-22 ②okina chuuko-juutaku-inspection の出典なし記述を公式どおりに
- 「交渉余地が最大化／大幅に減少」「費用は購入者の負担が一般的」「値引き交渉が一般的」「価格交渉に反映させる方法」削除→国交省「建物状況調査活用の手引き」令和6年4月（売主・買主どちらが実施可・買主は売主同意・調査→重要事項説明→契約・未実施で高額改修の例・資金計画の例）。ホームインスペクション説明・選定基準→手引きの実施者/範囲＋技術者検索サイト。チェックリスト「5年以内に施工歴」→協会Q&A 2679。新しい数字なし。updatedAt・sitemap lastmod 12-22
- src 0e35a4b ／ deploy 95ee585b。precheck 全項目OK（99p）・可視差分 1/103・felmat 3→3。本番 10:07 反映（CF ビルド約40分）・deploy とバイト一致。残り：chuuko「防除施工士などが床下に進入」1・tenken-jiki FAQ4 1（12/28〜）。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-22/

### 2026-12-23 ②okina kuchu-hiyou の出典なし記述を公式どおりに
- FAQ「安い業者は希釈率を上げる・工程を省く」→国民生活センター 2025-03-04。「モニタリング契約など数年単位」→協会 防除施工標準仕様書（5年を目途に再処理・ベイトは定期的な訪問点検）。「床下の土壌全面に散布」（仕様書と食い違い）→床下が土の場合は立ち上がり部分の周囲に帯状散布。薬剤の記録項目（名称・濃度・使用量、5年保存）・木材処理も仕様書どおり。「日本で主流の2種類」「合理的」「薬剤への感受性」削除。updatedAt・sitemap lastmod 12-23
- src bb3a5e6 ／ deploy 6a3b07b6。precheck 全項目OK（99p）・可視差分 1/103・ASPリンクあり html 3→3。本番 09:35 反映・全99ページ deploy とバイト一致。残り（件数のみ）：aimitsumori「極端に安い見積もりは希釈率を上げる…」1・gyousha-erabikata「希釈率を開示しない業者は品質に問題の可能性」1・yobou「年間モニタリング契約」2。kuchu-hiyou の次は 12/30〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-23/

### 2026-12-24 ②okina reviews/shiroari-110 受け皿強化（0:00 ルーチン）
- 支払い時期を公式どおりに訂正（加盟店により作業前の支払いあり）。口コミカード・不満の声の原文は転載をやめ、出典ごとの傾向表＋専門家の相談室25件の当サイト集計に。冒頭の結論、アズサポート公式の5年/10年保証料金（1,320円・1,980円/㎡）、IR グラフのクレーム率（0.2%前後・全サービス合計）を追加。伊勢化工の出典は 403 のため削除
- src c1fe947 ／ deploy eb4ab8e5。precheck 全項目OK（99p）・可視差分 1/103・felmat 4→4・本番 00:06 反映。中身の次の変更は 2027-01-03〜。記録 ~/.openclaw/workspace/growth/okina/ukezara-2026-12-24/

### 2026-12-24 ②okina aimitsumori・gyousha-erabikata の「希釈率」出典なし記述を公式どおりに
- aimitsumori「極端に安い見積もりは希釈率を上げる・工程を省く」「差が明らかになるのは数年後に再発」→国民生活センター 2025-03-04＋確認3点（協会仕様書・Q&A 2639/2643/2706）。gyousha-erabikata「希釈率を開示しない業者は品質に問題」「防除施工士が登録薬剤を使用する必要」→仕様書（居住者への説明・記録5年）＋Q&A 2706/2708（法律で義務付けられた資格はない）。updatedAt・sitemap lastmod 12-24
- src f1ae0f1 ／ deploy 9eb2081b。precheck 全項目OK（99p）・可視差分 2/103・計測リンク 10→10・本番 09:32 確認・全99ページ deploy とバイト一致。2ページの次は 12/31〜。残りの件数と記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-24/

### 2026-12-25 ②okina jibun-de・yobou の出典なし記述を公式どおりに
- jibun-de: 「閉所での薬剤吸入リスク」「配管・電気配線の損傷」「誤った注入で強度低下」「撤去で構造強度を損なう」「即効性が高い」「建物周辺への散布用」「予防散布は自分で対応可能」等 → 協会 防除施工標準仕様書・Q&A 2252/2669/2670/2692、札幌市・東京都・厚労省・秋田市・川崎市・中野区・国民生活センター。yobou: 「年間モニタリング契約」→仕様書（定期的に訪問点検・頻度/契約期間の記載なし）、床下換気扇・調湿材は「シロアリ防除効果とは関係ありません」（Q&A 2696）。updatedAt・sitemap lastmod 12-25
- src ace8097 ／ deploy 886d1f1d。precheck 全項目OK・可視差分 2/103・ASPリンク一致。次は 2027-01-01〜。残りと記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-25/

### 2026-12-26 ②okina higai-shoujou の出典なし記述を公式どおりに
- 「床のきしみ＝食害・釘の緩み」→住宅金融支援機構「マイホーム維持管理の目安」（きしみは土台・床組とフローリングの両方の点検項目）＋東京都・川崎市（きしみはサインに挙げていない）。畳の沈み→協会Q&A 2252/2670。対応フロー→Q&A 2669/2639/2692/2679・仕様書・中野区・国民生活センター、手順の並びは「当サイトの整理」と明記。まとめ「費用と被害規模を抑える最大のポイント」→Q&A 2274（まとめの h2 も変更）。title・description 不変。updatedAt・sitemap lastmod 12-26
- src 6398fb0 ／ deploy 227a676d。precheck 全項目OK（99p）・可視差分 1/103・ASPリンク一致・本番 09:43 確認。次は 2027-01-02〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-26/

### 2026-12-27 ②okina chikunensu-meyasu・TOP カードの出典なし記述を公式どおりに
- chikunensu-meyasu 全文を協会 仕様書（令和8年10月版）・Q&A 11本・検査制度・建築基準法施行令49条2項（12/27 再取得）と照合＝数値（5年・1m以内・記録保存5年）は一致。「床のきしみや沈み」→東京都保健医療局（床の沈み・空洞音・蟻道）、「群飛時期から逆算」削除、ベイト工法の説明→仕様書どおり、訪問業者→国民生活センター、再処理の目安に住宅金融支援機構「5〜10年」（協会の5年と幅が異なる）を併記。TOP カードは見出し据え置き（読者の困りごとの表現）、説明文「活動が活発化」「早期発見で被害規模と費用を抑えられます」→東京都。title・description 不変。updatedAt・sitemap lastmod 12-27（TOP も）
- src 606eedb ／ deploy a4d314fd。precheck 全項目OK（99p）・可視差分 2/103・ASPリンク一致・本番 09:33 確認。次は 2027-01-03〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-27/

### 2026-12-28 ②okina yukashita-tenken・tenken-jiki 全文照合・出典なし記述を公式どおりに
- 「羽アリの季節から逆算」「被害の有無は季節によって変わらない」は公式の裏付けなし→削除し協会Q&A 2274（定期的な調査）等に。「点検サイクルは5年」は施工の間隔（Q&A 2679）との取り違え→点検は住宅金融支援機構「土台・床組 4〜5年ごと」。林産試験場の出典URLの誤り（1308-4.pdf は別資料）→ upload/10413/10304010104.pdf に訂正（数値は一致）。点検項目→協会 蟻害・腐朽検査制度、点検商法・クーリングオフ→国民生活センター・消費者庁。title・description 不変。updatedAt・sitemap lastmod 12-28
- src 5b59a6f ／ deploy 2244e16c。precheck 全項目OK（99p）・可視差分 2/103・ASPリンク一致・本番 09:25 確認・全99ページ deploy とバイト一致。次は 2027-01-04〜。シロアリ110番の公式は robots.txt が 403 のため今回は未再確認（11/20 確認のまま）。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-28/

### 2026-12-29 ②okina chuuko-juutaku-inspection 全文照合・出典なし記述を公式どおりに
- 「防除施工士などの専門資格保持者が床下に進入」は裏付けなし→削除。防除施工士は施工の資格、検査は協会の「蟻害・腐朽検査士」と検査制度、法律で義務付けられた資格はない（Q&A 2708）。内見の確認点→東京都・川崎市、契約後の調査・業者選定→JSHI・国交省手引き、保証・部材交換→Q&A 2639/2692。title・description 不変。updatedAt・sitemap lastmod 12-29
- src 156d6a4 ／ deploy 80d94c2b。precheck 全項目OK（99p）・可視差分 1/103・ASPリンク一致。次は 2027-01-05〜。次回候補（hosho-naiyou の出典なし一覧）と記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-29/

### 2026-12-30 ②okina shiroari-hosho-naiyou 出典なし記述を公式どおりに
- 「点検を受けず失効していた事例」「見落とされやすいのが義務」「進入できない区画は珍しくない」等は裏付けなし→削除。協会Q&A 2650〜2659・2679・2692・2699・2700（年1回点検は業者の保険会社が義務付けている場合が一般的）どおりに。title・description 不変。updatedAt・sitemap lastmod 12-30
- 各社の表はこの記事だけ `WARRANTY_CHECKED` で差し替え（アサンテ・ハウスプロテクト 12/30確認）。providers.ts は不変。シロアリ110番・害獣駆除110番・ミツモアは robots.txt 403 で未確認・据え置き
- src db604ca ／ deploy 9ebc7f18。precheck 全項目OK（99p）・可視差分 1/103・ASPリンク一致。次は 2027-01-06〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-30/

### 2026-12-31 ②okina gyousha-erabikata・aimitsumori 出典なし記述を公式どおりに
- gyousha-erabikata 全文：「正規業者なら原則無料」「有資格者かが品質の指標」「施工品質は業者ごとに差」「即日決定で半額」等は裏付けなし→協会Q&A 2650/2651/2653/2682/2685/2706/2707/2708・施工士規程・国民生活センター 2018/2025・消費者庁に。「しろあり防除士」は別資格ではなく規程での防除施工士の略称→見出しを1つに。くらしのマーケットは「全国47都道府県」ではなくシロアリ駆除のエリア一覧は45都府県（北海道・秋田県なし）・共通作業内容に「作業日から5年保証」。aimitsumori は FAQ 3問。title・description・h1 不変。updatedAt・sitemap lastmod 12-31
- 各社の表はこの記事だけ差し替え（アサンテ・ハウスプロテクト・くらしのマーケット 12/31確認）。providers.ts は不変。シロアリ110番・害獣駆除110番・ミツモアは robots.txt 403 で未確認・据え置き
- src 9a93bd8 ／ deploy 354ce8f2。precheck 全項目OK（99p）・可視差分 2/103・ASPリンク一致。次は 2027-01-07〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2026-12-31/

### 2027-01-01 ②okina yobou・hane-ari-mikiwake 出典なし記述を公式どおりに
- yobou 全文：「5年サイクルのメリット」「誘引リスクを大幅に下げられます」「植栽の根元に防蟻処理」「防湿シートは効果的」「防蟻塗料は長期間の予防効果」は裏付けなし→協会 仕様書・Q&A、国交省、住宅金融支援機構、川崎市・東京都・名古屋市に。仕様書の土壌処理は基礎の内側が対象で、外周辺は行わない。hane-ari-mikiwake：体長・分布・群飛を自治体と協会の資料どおりに、出典のない「間違えやすい虫」の節を削除。title・description・h1 不変。updatedAt・sitemap lastmod 2027-01-01
- kasai-hoken：国税庁 質疑応答事例の基準日を「令和7年8月1日現在」→「令和8年8月1日現在」（1/1確認・内容は不変）
- src 13b6692 ／ deploy 15a5dfaf。precheck 全項目OK（99p）・可視差分 2/103・ASPリンク一致。次は 2027-01-08〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2027-01-01/

### 2027-01-02 ②okina hojo-kin-zenkoku・higai-shoujou・shurui-bunpu 全文照合（＋kuchu-hiyou 1か所）
- hojo：国交省「長期優良住宅化リフォーム推進事業」は「終了しました」（shienjigyo_r7-03.html）、酒々井町も受付終了、瀬戸内町 2/28・常陸大宮市 3月末・我孫子市 2月末の期限を追記。確認日は CHECKED 1つに統一。shurui：兵アリの頭部の形は協会Q&A 1818 に記載あり（「公的な説明を確認できない」は誤り）→4種の判別を追加。対策の節は仕様書・Q&A 1824/1787 どおりに（乾材シロアリは仕様書の対象外）。higai：蟻道の説明をさいたま市どおりに。kuchu：保証の例示→Q&A 2639。title・description・h1 不変
- 次は 2027-01-09〜。記録 ~/.openclaw/workspace/growth/okina/shiroari-fix-2027-01-02/
