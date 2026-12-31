import type { Metadata } from "next";
import { ArticleLayout } from "../../components/ArticleLayout";
import { ComparisonTable } from "../../components/ComparisonTable";
import { RankingTable } from "../../components/RankingTable";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { PROVIDERS, getTopProviders } from "../../lib/providers";
import { getArticle } from "../../lib/articles";

const meta = getArticle("shiroari-gyousha-erabikata")!;

export const metadata: Metadata = {
  alternates: { canonical: "/articles/shiroari-gyousha-erabikata/" },
  title: meta.title,
  description: meta.description,
};

const faqs: FaqItem[] = [
  {
    question: "シロアリ駆除業者はどう選べばよいですか？",
    answer:
      "中野区「シロアリについて」は、駆除や防除の工法は業者によって異なるため、ご自宅の状態や被害状況に応じて複数の業者から見積もりを取り、内容を比較して納得できる業者を選ぶこと、依頼するときは最終的にかかる費用と施工後の保証期間を必ず事前に確認することを挙げています。外来種のアメリカカンザイシロアリには対応していない業者もあるため、その可能性がある場合は対応の可否もご確認ください。相談は無料でも、駆除・防除を依頼すると費用は自己負担です。",
  },
  {
    question: "突然訪問してきた業者に床下の点検を勧められたらどうすればよいですか？",
    answer:
      "国民生活センターは、住宅の床下や屋根を「無料で点検します」と訪問して不安をあおる点検商法について、「点検させてほしい」と訪問してくる業者には応対しない、点検する場合も結果を冷静に確認して業者の話をうのみにしない、その場で契約しない、契約書の内容をしっかり確認する、と注意を呼びかけています（2018年3月1日公表）。訪問販売で契約した場合は、申込書面または契約書面のいずれか早いほうを受け取った日から8日間はクーリング・オフができ、書面（はがき可）または電磁的記録で通知します（国民生活センター「クーリング・オフ」）。困ったときは消費者ホットライン188にご相談ください。",
  },
  {
    question: "ランキングの基準は何ですか？",
    answer:
      "公式サイトで確認できる「対応エリアの広さ」「保証期間とその内容」「自社施工か紹介かの施工方式」「企業としての施工実績の公開」を基準に編集部が独自に評価しています。広告主の意向で順位を変更することはありません。",
  },
  {
    question: "全国どこからでも頼める業者はありますか？",
    answer:
      "全国47都道府県に対応すると公式サイトに記載しているのは、シロアリ110番（2026年10月14日確認）とミツモア（2026年5月28日確認）です。シロアリ110番は、地域により対応する加盟店が異なります。くらしのマーケットのシロアリ駆除のページで選べるエリアは、北海道と秋田県を除く45都府県です（2026年12月31日確認）。お住まいの地域に対応しているかは、各社の公式サイトでご確認ください。",
  },
  {
    question: "見積もりに納得できなかった場合はキャンセルできますか？",
    answer:
      "本記事で紹介している6社のうち、現地調査（事前調査・床下診断）と見積もりを無料と公式サイトに明記しているのは、シロアリ110番・害獣駆除110番（2026年11月23日確認）と、アサンテ・ハウスプロテクト（2026年12月31日確認）です。シロアリ110番は、見積もりを確認したうえでキャンセルしても料金はかからないと明記しています（対応エリア・加盟店・現場状況等により記載どおりに対応できない場合があるとの注記つき）。くらしのマーケットは、成立した予約をキャンセルした場合にキャンセル料が発生する場合があると利用規約に記載しています（2026年12月31日確認）。キャンセル料の扱いは、契約や予約の前にご確認ください。",
  },
  {
    question: "防除施工士の資格は重要ですか？",
    answer:
      "しろあり防除施工士は、公益社団法人日本しろあり対策協会が昭和39年に創設した、シロアリの防除施工を行う技術者の資格制度です。協会は、しろあり防除施工士は必要な知識を有し、防除施工標準仕様書に沿って安全かつ確実な防除施工を行うと説明しています。協会の規程では登録は3年間有効（初回は3年6か月）で、更新するには期間満了前に協会の講習を受ける必要があります。国家資格ではなく、シロアリ駆除に法律で義務付けられた資格も特にありません。協会サイトの「しろあり防除施工士をさがす」では、情報公開を希望した施工士を検索できます（いずれも日本しろあり対策協会、2026年12月31日確認）。",
  },
];

const ASANTE_AREAS = "28都府県・77拠点（公式記載）。拠点のない地域があります";
const ASANTE_WARRANTY =
  "5年間保証。保証期間中にシロアリが再発した場合は無料で再施工。年1回の無料点検つき。保証書は希望者のみに発行";
const HOUSE_PROTECT_WARRANTY =
  "害獣駆除の案内に「安心の10年保証」と記載（保証期間は築年数や施工内容などで変動）。公式トップページにシロアリの保証の記載はなく、内容は現場調査時に確認";

export default function Page() {
  // 2026-11-04: 「シェアNo.1」を本ページから外す（11/3 宣言）。providers.ts は TOP でも使うので変えない。
  // 2026-11-07: ハウスプロテクトの「4.7点」を TOP と同じ公式出典・件数に（11/6 宣言）。公式TOP を 2026-11-07 に確認（5702件・4.7・2024年6月時点で不変）。
  // 2026-12-01: 公式の件数表示が 5,702→5,775件に変わっていた（公式TOP 2026-12-01確認）。件数は変動するため外し、平均点と出典のみに。
  // 2026-12-31: 公式を読み直した3社（アサンテ・ハウスプロテクト・くらしのマーケット）の表記をこの記事だけ差し替え。
  //   シロアリ110番・害獣駆除110番・ミツモアは robots.txt が 403 で公式を開けず、前回確認日のまま据え置き。
  const top = getTopProviders().map((p) => {
    if (p.slug === "asante") {
      return {
        ...p,
        tagline: "東証プライム上場の大手（公式記載）",
        features: [
          "28都府県・77拠点（公式記載）",
          "床下診断・見積もりは無料、施工は有料（公式記載）",
          "5年間の保証制度。保証期間中に再発した場合は無料で再施工、年1回の無料点検つき（公式記載）",
        ],
        areas: ASANTE_AREAS,
        fee: "公式問い合わせ（床下診断・見積もりは無料）",
        warranty: ASANTE_WARRANTY,
        recommendedFor: "上場企業による運営と、年1回の無料点検がつく5年間の保証を重視する方",
        sourceConfirmed: "2026年12月31日",
      };
    }
    if (p.slug === "house-protect") {
      return {
        ...p,
        warranty: HOUSE_PROTECT_WARRANTY,
        sourceConfirmed: "2026年12月31日",
        features: p.features.map((f) =>
          f.startsWith("全社クチコミ")
            ? "公式サイトに、ハウスプロテクト全社のクチコミの平均点は4.7と掲載されています（2024年6月時点・同社調べ／当サイトによる評価ではありません。クチコミ件数は公式サイトの表示が変わるため記載していません）。出典：https://house-protect.net/（2026年12月31日確認）"
            : f,
        ),
      };
    }
    return p;
  });
  const rows = PROVIDERS.map((p) => {
    if (p.slug === "asante") return { ...p, areas: ASANTE_AREAS, warranty: ASANTE_WARRANTY };
    if (p.slug === "house-protect") return { ...p, warranty: HOUSE_PROTECT_WARRANTY };
    if (p.slug === "curama") {
      return {
        ...p,
        areas: "シロアリ駆除のページで選べるエリアは45都府県（北海道・秋田県を除く）。事業者ごとに対応地域は異なる",
        warranty: "シロアリ駆除の全サービス共通の作業内容に「作業日から5年保証」と記載。保証の範囲は予約前に事業者へ確認",
      };
    }
    return p;
  });
  return (
    <ArticleLayout meta={meta} updatedAt="2026-12-31">
      <FaqJsonLd items={faqs} />
      <p>
        シロアリ駆除業者を選ぶときは、<strong>複数の業者から見積もりを取り、施工方法・最終的な費用・保証の範囲を契約前に比べる</strong>ことが大切です。日本しろあり対策協会の会員かどうかも、確認できる項目の一つです。本記事では、公式サイトで運営会社を確認できる主要6社を、編集部が独自基準で比較しました。
      </p>

      <div className="notice-box">
        <p className="font-bold text-primary-dark mb-1">結論：複数の業者から見積もりを取り、最終的な費用と保証期間を契約前に確認して選んでください</p>
        <ul className="text-sm leading-relaxed mb-0">
          <li><strong>見積もりを比べる</strong>：駆除や防除の工法は業者によって異なります。ご自宅の状態や被害状況に応じて複数の業者から見積もりを取り、内容を比較して納得できる業者を選んでください（<a href="https://www.city.tokyo-nakano.lg.jp/kenko_hukushi/pet-eisei/pet-doubutsu/shiroari.html" target="_blank" rel="noopener noreferrer">中野区「シロアリについて」</a>）。</li>
          <li><strong>費用と保証期間を事前に確認</strong>：依頼するときは、最終的にかかる費用と施工後の保証期間を必ず事前に確認してください。相談は無料でも、駆除・防除を依頼すると費用は自己負担です（中野区）。</li>
          <li><strong>対応できる種類を確認</strong>：外来種のアメリカカンザイシロアリには対応していない業者もあります（中野区）。</li>
          <li><strong>訪問してきた業者とはその場で契約しない</strong>：「無料で点検します」と訪問して不安をあおる点検商法について、国民生活センターは応対しない・その場で契約しない・契約書の内容を確認するよう呼びかけています（<a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">国民生活センター 2018年3月1日公表</a>）。訪問販売の契約は8日間のクーリング・オフができます（<a href="https://www.kokusen.go.jp/soudan_now/data/coolingoff.html" target="_blank" rel="noopener noreferrer">国民生活センター「クーリング・オフ」</a>）。</li>
        </ul>
      </div>

      <div className="notice-box">
        <p className="font-bold text-primary-dark mb-1">この記事の確認方針</p>
        <p className="text-sm leading-relaxed mb-0">
          料金・対応エリア・保証内容は各社の公式サイトの記載をもとにまとめ、推測値は使用していません。公式サイトを確認した日は業者ごとに異なるため、日付を記載しています。最新情報は各業者の公式サイトでご確認ください。
        </p>
      </div>

      <h2>シロアリ駆除業者おすすめランキング</h2>
      <p>
        対応エリア・保証・施工方式をもとに編集部が選んだ上位3社をまず紹介します。続いて主要6社の比較表を掲載していますので、お住まいの地域や重視する条件に合わせてお選びください。
      </p>

      <div className="not-prose my-6">
        <RankingTable providers={top} />
      </div>

      <h2>主要6社 比較一覧表</h2>
      <p>
        6社を、対応エリア・保証・電話受付の観点でまとめました。シロアリ防除の施工会社（アサンテ）、害獣駆除が中心の業者（ハウスプロテクト・シロアリは公式の施工事例に掲載）、加盟店や出店・登録事業者が施工するサービス（シロアリ110番・害獣駆除110番・くらしのマーケット・ミツモア）を含みます。
      </p>
      <div className="not-prose my-6">
        <ComparisonTable providers={rows} />
      </div>
      <p>
        表の内容を公式サイトで確認した日は、アサンテ・ハウスプロテクト・くらしのマーケットが2026年12月31日、シロアリ110番が2026年10月14日、害獣駆除110番・ミツモアが2026年5月28日です。
      </p>

      <h2>業者選びで確認すべき6つのポイント</h2>
      <h3>1. 公益社団法人日本しろあり対策協会の加盟有無</h3>
      <p>
        同協会は、しろあり防除施工士の資格、防除施工標準仕様書、薬剤の認定を扱う団体です。協会は、会員は必ずしろあり防除施工士の資格を保有して施工にあたっていると回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2708.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「駆除の資格」</a>）。会員かどうかは、協会の<a href="https://www.hakutaikyo.or.jp/meibo" target="_blank" rel="noopener noreferrer">会員名簿</a>で都道府県ごとに確認できます。
      </p>
      <h3>2. しろあり防除施工士の資格保持者</h3>
      <p>
        しろあり防除施工士は協会が認定する資格で、国家資格ではありません（<a href="https://www.hakutaikyo.or.jp/faq/2707.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「資格の種類」</a>）。協会の<a href="https://www.hakutaikyo.or.jp/contents/uploads/sekoshikitei.pdf" target="_blank" rel="noopener noreferrer">しろあり防除施工士規程</a>では「防除士」と略して呼ばれています。同じ規程は、施工士は協会の認定薬剤を使い仕様書に従って施工すること、施工士証を携帯し、関係人の請求があったときは提示することを定めています。訪問した担当者が施工士を名乗る場合は、施工士証の提示を依頼してください。協会の資格制度と都道府県別の公開登録者数は<a href="/articles/shiroari-bojo-sekoushi/">しろあり防除施工士とは</a>でご説明しています。
      </p>
      <h3>3. 自社施工か、紹介・加盟店経由か</h3>
      <p>
        シロアリ110番は加盟店が、くらしのマーケット・ミツモアは出店・登録している事業者が施工します。ハウスプロテクトは、自社で広告から施工までを一貫して行っており「中間マージン無し」と公式サイトに明記しています（<a href="https://house-protect.net/" target="_blank" rel="noopener noreferrer">ハウスプロテクト公式</a>、2026年12月31日確認）。加盟店や出店事業者が施工する場合は、実際に施工する会社の名称と、どの会社が保証するかを契約前に確認してください。
      </p>
      <h3>4. 保証期間と再発時の無償対応範囲</h3>
      <p>
        保証の内容は業者によって異なり、協会で統一したルールはありません（<a href="https://www.hakutaikyo.or.jp/faq/2650.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「床上の保証」</a>・<a href="https://www.hakutaikyo.or.jp/faq/2651.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「部分施工の保証」</a>）。協会は、再発したシロアリを駆除することまでが保証内容の場合もあり、修復費用まで責任を負う場合は上限金額が記載されていると回答しています（<a href="https://www.hakutaikyo.or.jp/faq/2653.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「再発時の責任の範囲」</a>）。保証期間とあわせて、再発時に何が無償になるのかを契約前に書面で確認してください。
      </p>
      <h3>5. 工法の選択肢（バリア／ベイト）</h3>
      <p>
        協会は、薬剤の散布施工とベイト工法のどちらも、協会の仕様書を守って施工すれば効果があるとし、メリットとデメリットを業者によく聞くよう案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2685.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「ベイト工法と散布施工」</a>）。一般的にはベイト工法のほうが費用がかかります（<a href="https://www.hakutaikyo.or.jp/faq/2682.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「工法の違い」</a>）。施工方法は通常業者が決めるため、希望がある場合は業者に相談し、説明に納得できなければ他の業者とも比べてください（<a href="https://www.hakutaikyo.or.jp/faq/2706.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「施工方法の説明」</a>）。
      </p>
      <h3>6. 現地調査と書面見積もりの無料対応</h3>
      <p>
        現地調査や見積もりが無料かどうかは、業者ごとに確認してください。アサンテは「床下診断・お見積りは無料です。施工は有料」（<a href="https://www.asante.co.jp/termite/t05.html" target="_blank" rel="noopener noreferrer">アサンテ公式</a>）、ハウスプロテクトは無料で調査・見積もりを実施と記載しています（いずれも2026年12月31日確認）。国民生活センターは、害虫駆除の作業内容や料金は住宅の大きさや構造、害虫の発生状況によって異なり、広告に表示された料金で依頼できるとは限らないと説明しています（<a href="https://www.kokusen.go.jp/news/data/n-20250304_1.html" target="_blank" rel="noopener noreferrer">国民生活センター 2025年3月4日公表</a>・相談事例はゴキブリ駆除）。契約の前に、作業内容と最終的な費用を<strong>書面の見積もり</strong>で確認してください。
      </p>

      <h2>状況別の選び方</h2>
      <h3>地方にお住まいで地元業者の選択肢が少ない場合</h3>
      <p>
        <strong>シロアリ110番</strong>は、全国47都道府県の加盟店ネットワークと24時間365日の電話受付を公式サイトに記載しています（2026年10月14日確認）。対応する加盟店は地域により異なるため、施工する会社の名称と保証の内容を見積もりの段階で確認してください。
      </p>
      <h3>上場企業による運営を重視する場合</h3>
      <p>
        <strong>アサンテ</strong>は東証プライム上場の会社です。5年間の保証制度があり、保証期間中にシロアリが再発した場合の無料の再施工と、年1回の無料点検を案内しています（<a href="https://www.asante.co.jp/termite/t06.html" target="_blank" rel="noopener noreferrer">アサンテ公式「保証とアフターサービス」</a>、2026年12月31日確認）。
      </p>
      <h3>料金を比較してから判断する場合</h3>
      <p>
        <strong>くらしのマーケット</strong>は、出店している事業者を料金と口コミで比較できます。シロアリ駆除では、表示料金に含まれる共通の作業内容として、被害状況の確認と説明、薬品の塗布や噴射、作業日から5年保証などを挙げています（<a href="https://curama.jp/pest/termite/" target="_blank" rel="noopener noreferrer">くらしのマーケット「シロアリ駆除」</a>、2026年12月31日確認）。<strong>ミツモア</strong>は、最大5社から見積もりを取得できるサービスです（2026年5月28日確認）。料金を比べるときは、施工する面積・工法・保証の範囲がそろっているかを確認してください。
      </p>

      <h2>避けるべき業者の特徴</h2>
      <ul>
        <li><strong>極端に安い料金を広告に表示している業者</strong>。国民生活センターは、害虫駆除で、広告等で提示された料金と異なる高額な請求を作業後に受けた事例が多くみられるとして、極端に安い価格の表示に注意を呼びかけています（<a href="https://www.kokusen.go.jp/news/data/n-20250304_1.html" target="_blank" rel="noopener noreferrer">国民生活センター 2025年3月4日公表</a>・相談事例はゴキブリ駆除）。</li>
        <li><strong>会社名や勧誘の目的を告げない訪問業者</strong>。訪問販売では、勧誘の前に事業者の氏名（名称）や契約の勧誘が目的であることを告げること、契約時に事業者の名称・住所・電話番号、法人なら代表者の氏名などを記載した書面を渡すことが、特定商取引法で定められています（<a href="https://www.no-trouble.caa.go.jp/what/doortodoorsales/" target="_blank" rel="noopener noreferrer">消費者庁「特定商取引法ガイド」訪問販売</a>、2026年12月31日確認）。</li>
        <li><strong>その場での契約を急がせる業者</strong>。国民生活センターには、訪問販売で外壁のひびを指摘され「今なら安くできる」と急がされて契約したという相談が寄せられています（<a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">国民生活センター 2018年3月1日公表</a>）。不安をあおるなどしてその場で契約をさせようとし、他の事業者と比較・検討する機会を奪うような事業者とは契約しないよう呼びかけています（<a href="https://www.kokusen.go.jp/news/data/n-20250304_1.html" target="_blank" rel="noopener noreferrer">国民生活センター 2025年3月4日公表</a>）。</li>
        <li><strong>使用する薬剤や施工方法を説明しない業者</strong>。日本しろあり対策協会の仕様書は、居住者に施工内容・使用薬剤などを十分に説明してから施工すること、薬剤の名称・濃度・使用量などを記録して5年間保存することを定めています（<a href="https://www.hakutaikyo.or.jp/boujo/files/shiyousho.pdf" target="_blank" rel="noopener noreferrer">日本しろあり対策協会「防除施工標準仕様書」</a>）。協会は、施工方法の説明に納得できなければ他の業者を呼んで比べたほうがよいと案内しています（<a href="https://www.hakutaikyo.or.jp/faq/2706.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「施工方法の説明」</a>）。なお、仕様書は協会の基準で、シロアリ駆除に法律で義務付けられた資格はありません（<a href="https://www.hakutaikyo.or.jp/faq/2708.html" target="_blank" rel="noopener noreferrer">協会Q&amp;A「駆除の資格」</a>）。いずれも2026年12月31日確認。</li>
        <li><strong>「無料で点検します」と突然訪問してくる業者</strong>。点検のあとに不安をあおり、不要不急の工事などを契約させる「点検商法」の相談が寄せられています。国民生活センターは、「点検させてほしい」と訪問してくる業者には応対しないよう助言しています（<a href="https://www.kokusen.go.jp/news/data/n-20180301_1.html" target="_blank" rel="noopener noreferrer">国民生活センター 2018年3月1日公表</a>）。</li>
      </ul>
      <p>
        訪問販売で契約してしまった場合の対処とクーリング・オフの手順は
        <a href="/articles/shiroari-houmon-hanbai/">シロアリ駆除の訪問販売トラブルと対処</a>でご説明しています。
      </p>

      <h2>契約前のチェックリスト</h2>
      <p>本記事で紹介した公的機関と協会の案内をもとに、当サイトが整理した確認項目です。</p>
      <ol>
        <li>運営会社情報（法人格・所在地）を公式サイトで確認した</li>
        <li>公益社団法人日本しろあり対策協会の加盟有無を確認した</li>
        <li>現地調査を実施した上で、書面で見積もりを取得した</li>
        <li>使用する薬剤の名称・濃度・使用量と、施工方法の説明を受けた</li>
        <li>保証期間と再発時の無償対応範囲が書面で確認できる</li>
        <li>最終的にかかる費用と、追加費用が発生する条件を確認した</li>
        <li>キャンセル時の費用負担を確認した</li>
      </ol>

      <h2>まとめ：状況に応じた業者の選び方</h2>
      <p>
        本記事で紹介した6社は、シロアリ防除の施工会社（アサンテ）、害獣駆除が中心の業者（ハウスプロテクト・シロアリは施工事例に掲載）、加盟店や出店・登録事業者が施工するサービス（シロアリ110番・害獣駆除110番・くらしのマーケット・ミツモア）に分けられます。<strong>複数の事業者を比べたい場合はくらしのマーケットやミツモア</strong>、<strong>年1回の無料点検がつく5年間の保証を重視する場合はアサンテ</strong>、<strong>ネズミなどの害獣とあわせて相談したい場合はハウスプロテクト</strong>が候補になります。
      </p>
      <p>
        いずれのタイプを選ぶ場合も、現地調査・書面での見積もり・保証範囲の確認を行ってください。協会の会員かどうかは、協会が公開している会員名簿で確認できます。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
